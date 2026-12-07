import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "./product.js";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function ProductDetail({ productId }) {
  const { id: routeId } = useParams();
  const id = productId ?? routeId;
  const product = products.find((item) => String(item.id) === String(id));
  const [size, setSize] = useState(product?.sizes?.[0] || "One Size");
  const [notice, setNotice] = useState("");
  if (!product || product.department !== "Women")
    return (
      <main className="container py-5">
        <h1>We couldn't find that piece.</h1>
        <p className="text-secondary">It may have moved from this edit.</p>
        <Link className="btn btn-wine" to="/shop">
          Back to the boutique
        </Link>
      </main>
    );
  const sizes = product.sizes?.length ? product.sizes : ["One Size"];
  function addToBag() {
    let bag = [];
    try {
      bag = JSON.parse(localStorage.getItem("stilora-bag") || "[]");
    } catch {
      bag = [];
    }
    const existing = bag.find(
      (entry) => entry.id === product.id && entry.size === size,
    );
    if (existing) existing.quantity += 1;
    else bag.push({ id: product.id, size, quantity: 1 });
    localStorage.setItem("stilora-bag", JSON.stringify(bag));
    window.dispatchEvent(new Event("stilora-bag-updated"));
    setNotice("Added to your bag.");
  }
  function readBag() {
    try {
      return JSON.parse(localStorage.getItem("stilora-bag") || "[]");
    } catch {
      return [];
    }
  }
  const inBag = readBag().find((e) => e.id === product.id && e.size === size);
  function changeQuantity(quantity) {
    const bag = readBag()
      .map((e) => (e.id === product.id && e.size === size ? { ...e, quantity } : e))
      .filter((e) => e.quantity > 0);
    localStorage.setItem("stilora-bag", JSON.stringify(bag));
    window.dispatchEvent(new Event("stilora-bag-updated"));
    setNotice(quantity ? "Bag updated." : "Removed from your bag.");
  }
  function toggleFavorite() {
    let ids = [];
    try {
      ids = JSON.parse(localStorage.getItem("stilora-favorites") || "[]");
    } catch {
      ids = [];
    }
    const next = ids.includes(product.id)
      ? ids.filter((value) => value !== product.id)
      : [...ids, product.id];
    localStorage.setItem("stilora-favorites", JSON.stringify(next));
    window.dispatchEvent(new Event("stilora-favorites-updated"));
    setNotice(
      next.includes(product.id)
        ? "Saved to favourites."
        : "Removed from favourites.",
    );
  }
  return (
    <main className="product-detail-page">
      <div className="container py-4 py-lg-5">
        <div className="row g-4 g-lg-5 mt-1 align-items-start">
          <div className="col-md-6">
            <div className="product-detail-image">
              <img
                src={product.image}
                alt={product.name}
                onError={(event) => {
                  event.currentTarget.src = "/product-fallback.svg";
                  event.currentTarget.onerror = null;
                }}
              />
            </div>
          </div>
          <div className="col-md-6 product-detail-copy">
            <span className="eyebrow">STILORA · THE WOMEN'S EDIT</span>
            <p className="text-secondary mt-4 mb-2">
              {product.category} / {product.subcategory}
            </p>
            <h1>{product.name}</h1>
            <p className="product-detail-price">{money(product.price)}</p>
            <p className="product-detail-description">
              {product.description ||
                `A considered ${product.category?.toLowerCase()} piece designed to bring a little more intention to your wardrobe.`}
            </p>
            <div className="detail-meta">
              <span>COLOUR</span>
              <strong>{product.color || "As shown"}</strong>
            </div>
            <div className="mt-4">
              <label
                className="form-label small fw-semibold"
                htmlFor="product-size"
              >
                SELECT SIZE
              </label>
              <div className="d-flex flex-wrap gap-2">
                {sizes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`size-choice ${size === item ? "selected" : ""}`}
                    onClick={() => setSize(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="d-grid gap-2 mt-4">
              {inBag ? (
                <>
                  <div className="d-flex align-items-center gap-3">
                    <button type="button" className="size-choice" aria-label="Decrease quantity"
                      onClick={() => changeQuantity(inBag.quantity - 1)}>−</button>
                    <strong>{inBag.quantity} in bag</strong>
                    <button type="button" className="size-choice" aria-label="Increase quantity"
                      disabled={inBag.quantity >= 10}
                      onClick={() => changeQuantity(inBag.quantity + 1)}>+</button>
                    <button type="button" className="btn btn-link text-dark ms-auto"
                      onClick={() => changeQuantity(0)}>Remove</button>
                  </div>
                  <Link className="btn btn-wine btn-lg" to="/bag">GO TO BAG →</Link>
                </>
              ) : (
                <button className="btn btn-wine btn-lg" onClick={addToBag}>
                  ADD TO BAG — {money(product.price)}
                </button>
              )}
              <button
                className="btn btn-outline-dark rounded-0"
                onClick={toggleFavorite}
              >
                <i className="bi bi-heart me-2" />
                SAVE TO FAVOURITES
              </button>
              <Link
                className="btn btn-cream"
                to={`/outfit-studio?product=${product.id}`}
              >
                STYLE IT IN OUTFIT STUDIO ↗
              </Link>
            </div>
            {notice && (
              <p className="small mt-3" role="status">
                {notice}
              </p>
            )}
            <div className="product-detail-note mt-4">
              <strong>THE STILORA PROMISE</strong>
              <p className="mb-0 mt-2">
                Thoughtfully curated pieces. Style them your way, and make every
                detail your own.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
