import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  products as catalogProducts,
  styleOptions as catalogStyleOptions,
} from "./product.js";

// Use the shared 30-product catalogue. Normalize styles so the existing UI can
// continue to use product.style without changing the card markup.
const products = catalogProducts.map((product) => ({
  ...product,
  style: product.style ?? product.styles ?? [],
  category: product.category,
}));

const categories = [
  "All",
  "Clothing",
  "Handbags",
  "Footwear",
  "Jewellery",
  "Eyewear",
  "Accessories",
];

const categoryOptions = categories;
const styleOptions = catalogStyleOptions;

const routeCategories = {
  clothing: {
    title: "Clothing",
    categories: ["Clothing"],
  },
  handbags: {
    title: "Handbags",
    categories: ["Handbags"],
  },
  eyewear: {
    title: "Eyewear",
    categories: ["Eyewear"],
  },
  footwear: {
    title: "Footwear",
    categories: ["Footwear"],
  },
  jewellery: {
    title: "Jewellery",
    categories: ["Jewellery"],
  },
  accessories: {
    title: "Accessories",
    categories: ["Accessories"],
  },
};

function FashionSearch({ categorySlug = "all" }) {
  const [searchParams] = useSearchParams();
  const requestedStyle = searchParams.get("style");

  const page = routeCategories[categorySlug];
  const isCategoryPage = Boolean(page);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(
    page?.categories.length === 1 ? page.categories[0] : "All",
  );

  const [style, setStyle] = useState(
    requestedStyle &&
      [
        "Office Wear",
        "Classy",
        "Casual",
        "Evening",
        "Minimal",
        "Party Wear",
      ].includes(requestedStyle)
      ? requestedStyle
      : "All Styles",
  );
  const [maxPrice, setMaxPrice] = useState(16000);
  const [sort, setSort] = useState("featured");
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stilora-favorites") || "[]");
    } catch {
      return [];
    }
  });

  const title = page?.title || "Find your finishing touch";

  const results = useMemo(() => {
    const words = query.trim().toLowerCase();

    return products
      .filter((product) => {
        const searchableText = [
          product.name,
          product.category,
          product.subcategory,
          product.department,
          product.color,
          ...(product.style ?? []),
          ...(product.occasions ?? []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        const isWomenProduct = product.department === "Women";

        const matchesSearch = !words || searchableText.includes(words);

        const allowedCategories = page?.categories;

        const matchesPage =
          !allowedCategories || allowedCategories.includes(product.category);

        const matchesCategory =
          category === "All" || product.category === category;

        const matchesStyle =
          style === "All Styles" ||
          (product.style ?? []).some(
            (item) => item.toLowerCase() === style.toLowerCase(),
          );

        return (
          isWomenProduct &&
          matchesSearch &&
          matchesPage &&
          matchesCategory &&
          matchesStyle &&
          product.price <= maxPrice
        );
      })
      .sort((a, b) => {
        if (sort === "low") return a.price - b.price;
        if (sort === "high") return b.price - a.price;
        if (sort === "featured")
          return (
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            a.id - b.id
          );
        return a.id - b.id;
      });
  }, [query, category, style, maxPrice, sort, page]);

  function resetFilters() {
    setQuery("");
    setCategory(page?.categories.length === 1 ? page.categories[0] : "All");
    setStyle("All Styles");
    setMaxPrice(16000);
    setSort("featured");
  }

  function toggleFavorite(id) {
    setFavorites((previous) => {
      const next = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];
      localStorage.setItem("stilora-favorites", JSON.stringify(next));
      window.dispatchEvent(new Event("stilora-favorites-updated"));
      return next;
    });
  }

  return (
    <>
      <div className="announcement-bar text-center py-2">
        THE ART OF GETTING DRESSED <span className="mx-3">✦</span>
        MEET YOUR NEW PERSONAL STYLIST
      </div>

      <nav className="navbar navbar-expand-lg stilora-nav sticky-top">
        <div className="container">
          <Link className="navbar-brand stilora-logo" to="/">
            stilora<span>.</span>
            <small>YOUR PERSONAL STYLE STUDIO</small>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#shopMenu"
            aria-controls="shopMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="shopMenu">
            <ul className="navbar-nav mx-auto gap-lg-3">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/#categories">
                  Discover
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/#looks">
                  Style Inspiration
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/shop">
                  Shop All
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main>
        <section className="fashion-search py-5" id="fashion-search">
          <div className="container py-lg-4">
            <span className="eyebrow">THE STILORA BOUTIQUE</span>

            <div className="row align-items-end mt-2 mb-4 g-3">
              <div className="col-lg-7">
                <h1 className="section-title mb-2">
                  {isCategoryPage ? (
                    <>
                      Discover <em>{title}.</em>
                    </>
                  ) : (
                    <>
                      Find your <em>finishing touch.</em>
                    </>
                  )}
                </h1>
                <p className="text-secondary mb-0">
                  {isCategoryPage
                    ? `Explore our ${title.toLowerCase()} edit. Find pieces for every side of your style.`
                    : "Every piece, every detail, all in one place."}
                </p>
              </div>

              <div className="col-lg-5">
                <label htmlFor="fashion-query" className="visually-hidden">
                  Search products by name, color or style
                </label>
                <div className="input-group">
                  <span className="input-group-text search-addon">
                    <i className="bi bi-search" />
                  </span>
                  <input
                    id="fashion-query"
                    className="form-control search-field"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Try office wear, classy, casual..."
                  />
                  {query && (
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                    >
                      <i className="bi bi-x-lg" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="row g-4">
              <aside className="col-lg-3">
                <div className="fashion-filters p-3 p-lg-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="filter-heading mb-0">Refine your edit</h2>
                    <button
                      className="btn btn-sm btn-link text-dark"
                      onClick={resetFilters}
                    >
                      Reset
                    </button>
                  </div>

                  {!isCategoryPage && (
                    <>
                      <label className="form-label small fw-semibold">
                        SHOP BY CATEGORY
                      </label>
                      <div className="d-flex flex-wrap gap-2 mb-4">
                        {categoryOptions.map((item) => (
                          <button
                            key={item}
                            className={`filter-chip ${category === item ? "active" : ""}`}
                            onClick={() => setCategory(item)}
                            aria-pressed={category === item}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  <label
                    className="form-label small fw-semibold"
                    htmlFor="style-filter"
                  >
                    SHOP BY STYLE
                  </label>
                  <select
                    id="style-filter"
                    className="form-select rounded-0 mb-4"
                    value={style}
                    onChange={(event) => setStyle(event.target.value)}
                  >
                    {styleOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>

                  <label
                    htmlFor="price-limit"
                    className="form-label small fw-semibold"
                  >
                    MAXIMUM PRICE
                  </label>
                  <input
                    id="price-limit"
                    type="range"
                    className="form-range"
                    min="1000"
                    max="16000"
                    step="500"
                    value={maxPrice}
                    onChange={(event) =>
                      setMaxPrice(Number(event.target.value))
                    }
                  />
                  <div className="d-flex justify-content-between small">
                    <span>₹1,000</span>
                    <strong>
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      }).format(maxPrice)}
                    </strong>
                  </div>

                  <hr />
                  <p className="small text-secondary mb-0">
                    Curated pieces for your own signature style.
                  </p>
                </div>
              </aside>

              <div className="col-lg-9">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
                  <p className="small text-secondary mb-0">
                    <strong>{results.length}</strong> products found
                    {query.trim() && <> for "{query.trim()}"</>}
                  </p>

                  <div className="d-flex align-items-center gap-2">
                    <label htmlFor="sort-products" className="small">
                      Sort:
                    </label>
                    <select
                      id="sort-products"
                      className="form-select form-select-sm product-sort"
                      value={sort}
                      onChange={(event) => setSort(event.target.value)}
                    >
                      <option value="featured">Featured</option>
                      <option value="low">Price: low to high</option>
                      <option value="high">Price: high to low</option>
                    </select>
                  </div>
                </div>

                <div className="row row-cols-2 row-cols-md-3 g-3">
                  {results.map((product) => {
                    const favorite = favorites.includes(product.id);

                    return (
                      <div className="col" key={product.id}>
                        <article className="boutique-card h-100">
                          <div className="boutique-image-wrap">
                            <Link
                              to={`/product/${product.id}`}
                              className="boutique-image-link"
                              aria-label={`View ${product.name}`}
                            >
                              <img
                                src={product.image}
                                alt={product.name}
                                className="boutique-image"
                                loading="lazy"
                                onError={(event) => {
                                  event.currentTarget.src =
                                    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80";
                                  event.currentTarget.onerror = null;
                                }}
                              />
                            </Link>
                            <button
                              className={`boutique-heart ${favorite ? "is-saved" : ""}`}
                              onClick={() => toggleFavorite(product.id)}
                              aria-label={
                                favorite
                                  ? "Remove from favorites"
                                  : "Add to favorites"
                              }
                            >
                              <i
                                className={`bi ${favorite ? "bi-heart-fill" : "bi-heart"}`}
                              />
                            </button>
                            <span className="boutique-category">
                              {product.category}
                            </span>
                          </div>

                          <div className="p-3">
                            <p className="small text-secondary mb-1">
                              {product.color}
                            </p>
                            <Link
                              to={`/product/${product.id}`}
                              className="boutique-product-link"
                            >
                              <h3 className="boutique-product-title">
                                {product.name}
                              </h3>
                            </Link>
                            <div className="d-flex flex-wrap gap-1 mt-2">
                              {(product.style ?? []).slice(0, 2).map((tag) => (
                                <span
                                  className="badge bg-light text-dark border rounded-0"
                                  key={tag}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="d-flex justify-content-between align-items-center gap-2 mt-3">
                              <strong>
                                {new Intl.NumberFormat("en-IN", {
                                  style: "currency",
                                  currency: "INR",
                                  maximumFractionDigits: 0,
                                }).format(product.price)}
                              </strong>
                            </div>
                          </div>
                        </article>
                      </div>
                    );
                  })}
                </div>

                {results.length === 0 && (
                  <div className="text-center py-5">
                    <i className="bi bi-search fs-1 text-secondary" />
                    <h3 className="filter-heading mt-3">
                      Nothing in this edit yet.
                    </h3>
                    <p className="text-secondary">
                      Try another keyword or adjust your filters.
                    </p>
                    <button className="btn btn-wine" onClick={resetFilters}>
                      Reset filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="stilora-footer py-4">
        <div className="container">
          <div className="d-flex justify-content-between flex-wrap gap-3 align-items-center">
            <Link to="/" className="footer-logo">
              stilora<span>.</span>
            </Link>
            <Link to="/shop" className="footer-top">
              SHOP ALL PRODUCTS ↗
            </Link>
            <Link to="/#categories" className="footer-top">
              DISCOVER CATEGORIES ↑
            </Link>
          </div>
          <hr className="footer-divider" />
          <span className="small text-secondary">
            © 2026 Stilora Studio · Curated with intention.
          </span>
        </div>
      </footer>
    </>
  );
}

export default FashionSearch;
