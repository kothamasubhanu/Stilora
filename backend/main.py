import hashlib, hmac, json, os, secrets
from datetime import datetime, timedelta, timezone
from pathlib import Path

import jwt
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field
from sqlalchemy import JSON, ForeignKey, String, create_engine, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column

# SQLite by default. For MySQL set DATABASE_URL=mysql+pymysql://root:PASSWORD@localhost/stilora
engine = create_engine(os.getenv("DATABASE_URL", "sqlite:///stilora.db"))
SECRET = os.getenv("SECRET_KEY") or secrets.token_hex(32)  # unset: logins reset on restart

class Base(DeclarativeBase): pass

class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(200), unique=True)
    password_hash: Mapped[str] = mapped_column(String(200))

class Product(Base):
    __tablename__ = "products"
    id: Mapped[int] = mapped_column(primary_key=True)
    price: Mapped[int]
    data: Mapped[dict] = mapped_column(JSON)

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    items: Mapped[list] = mapped_column(JSON)
    total: Mapped[int]
    payment_method: Mapped[str] = mapped_column(String(10))

Base.metadata.create_all(engine)
with Session(engine) as db:
    if not db.scalar(select(Product).limit(1)):
        rows = json.loads((Path(__file__).parent / "products.json").read_text(encoding="utf-8"))
        db.add_all(Product(id=p["id"], price=p["price"], data=p) for p in rows)
        db.commit()

app = FastAPI(title="Stilora API")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"],
                   allow_methods=["*"], allow_headers=["*"])

def get_db():
    with Session(engine) as db:
        yield db

def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 600_000)
    return f"{salt}${digest.hex()}"

def session_for(user):
    exp = datetime.now(timezone.utc) + timedelta(days=1)
    token = jwt.encode({"sub": str(user.id), "exp": exp}, SECRET, algorithm="HS256")
    return {"name": user.name, "email": user.email, "token": token}

def current_user_id(cred: HTTPAuthorizationCredentials = Depends(HTTPBearer())):
    try:
        return int(jwt.decode(cred.credentials, SECRET, algorithms=["HS256"])["sub"])
    except jwt.PyJWTError:
        raise HTTPException(401, "Please log in again.")

class Credentials(BaseModel):
    email: str
    password: str = Field(min_length=6)

class Registration(Credentials):
    name: str = Field(min_length=1)

class Item(BaseModel):
    id: int
    size: str
    quantity: int = Field(ge=1, le=10)

class NewOrder(BaseModel):
    items: list[Item] = Field(min_length=1)
    payment_method: str

@app.post("/api/register")
def register(body: Registration, db: Session = Depends(get_db)):
    user = User(name=body.name.strip(), email=body.email.strip().lower(),
                password_hash=hash_password(body.password))
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        raise HTTPException(409, "An account with this email already exists.")
    return session_for(user)

@app.post("/api/login")
def login(body: Credentials, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == body.email.strip().lower()))
    if not user or not hmac.compare_digest(
            user.password_hash, hash_password(body.password, user.password_hash.split("$")[0])):
        raise HTTPException(401, "Wrong email or password.")
    return session_for(user)

@app.get("/api/products")
def list_products(db: Session = Depends(get_db)):
    return [p.data for p in db.scalars(select(Product))]

@app.post("/api/orders")
def create_order(body: NewOrder, user_id: int = Depends(current_user_id), db: Session = Depends(get_db)):
    items, total = [], 0
    for item in body.items:
        product = db.get(Product, item.id)
        if not product:
            raise HTTPException(404, "Product not found.")
        total += product.price * item.quantity  # price comes from the DB, not the browser
        items.append({**item.model_dump(), "price": product.price})
    order = Order(user_id=user_id, items=items, total=total, payment_method=body.payment_method)
    db.add(order)
    db.commit()
    return {"id": f"ST-{order.id}", "total": total}
