# Stilora

A fashion shopping and styling web app.

## Features
- Product catalogue with search and filters
- Favourites, shopping bag and Outfit Studio
- Registration and login with hashed passwords and JWT
- Demo checkout with server-side order totals

## Tech stack
React, Vite, FastAPI, SQLAlchemy, MySQL

## Run locally
Backend (uses SQLite unless DATABASE_URL is set):

    cd backend
    pip install -r requirements.txt
    uvicorn main:app --reload

Frontend, from the project folder:

    npm install
    npm run dev
