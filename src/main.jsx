import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "./index.css";
import "./App.css";

import { products } from "./components/product.js";

async function start() {
  try {
    const res = await fetch("http://localhost:8000/api/products");
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json();
    products.splice(0, products.length, ...data); // use database products
  } catch {
    console.warn("Backend unavailable, using local products.");
  }

  // load App only after the products are ready
  const { default: App } = await import("./App.jsx");

  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>,
  );
}

start();