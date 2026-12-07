import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FashionSearch from "./components/FashionSearch.jsx";
import StyleExperience from "./components/StyleExperience.jsx";
import OutfitStudio from "./components/OutfitStudio.jsx";
import CompleteLook from "./components/CompleteLook.jsx";
import FavoritesPage from "./components/FavoritesPage.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import AuthPage from "./components/AuthPage.jsx";
import ShoppingBag from "./components/ShoppingBag.jsx";
import Checkout from "./components/Checkout.jsx";
import OutfitCombinations from "./components/OutfitCombinations.jsx";
import ProfileButton from "./components/ProfileButton.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import { products as productCatalogue } from "./components/product.js";

const categories = [
  {
    name: "Clothing",
    slug: "clothing",
    icon: "bi-person-standing",
    text: "Pieces that define you",
  },
  {
    name: "Handbags",
    slug: "handbags",
    icon: "bi-handbag",
    text: "Carry your signature",
  },
  {
    name: "Eyewear",
    slug: "eyewear",
    icon: "bi-sunglasses",
    text: "See style differently",
  },
  {
    name: "Footwear",
    slug: "footwear",
    icon: "bi-stars",
    text: "Every step, considered",
  },
  {
    name: "Jewellery",
    slug: "jewellery",
    icon: "bi-gem",
    text: "The finishing touch",
  },
];

const outfits = [
  {
    id: 1,
    name: "The City Muse",
    style: "Workwear",
    price: 22800,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85",
    pieces: "Blazer · Handbag · Eyewear · Heels",
  },
  {
    id: 2,
    name: "Soft Romance",
    style: "Minimal",
    price: 15840,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85",
    pieces: "Dress · Shoulder bag · Jewellery · Sandals",
  },
  {
    id: 3,
    name: "Off-Duty Icon",
    style: "Casual",
    price: 13120,
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85",
    pieces: "Denim · Top · Crossbody bag · Sneakers",
  },
  {
    id: 4,
    name: "After Dark",
    style: "Evening",
    price: 27200,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85",
    pieces: "Statement outfit · Clutch · Earrings · Heels",
  },
];

const lookFilters = ["All Looks", "Workwear", "Minimal", "Casual", "Evening"];

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=90",
    eyebrow: "THE EVENING EDIT",
    title: "Elegance in every detail.",
    link: "/shop/clothing?style=Evening",
    action: "DISCOVER THE EDIT",
  },
  {
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=90",
    eyebrow: "THE EVERYDAY EDIT",
    title: "Everyday, elevated.",
    link: "/shop/clothing?style=Casual",
    action: "FIND YOUR EVERYDAY",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=90",
    eyebrow: "THE SIGNATURE EDIT",
    title: "Wear your own story.",
    link: "/outfit-combinations",
    action: "EXPLORE THE LOOKS",
  },
];

const heroCaptionOverride = `
  .hero-carousel .hero-image-caption {
    background: transparent !important;
    background-color: transparent !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    box-shadow: none !important;
    border: none !important;
  }
  .hero-carousel .hero-image-caption span,
  .hero-carousel .hero-image-caption h2,
  .hero-carousel .hero-image-caption a {
    color: #fff !important;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
  }
  .hero-carousel .hero-image-shade {
    background: linear-gradient(to top, rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0) 60%) !important;
  }
`;

function BackBar() {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="back-bar">
      <button
        type="button"
        className="back-btn"
        onClick={goBack}
        aria-label="Go back"
      >
        <span aria-hidden="true">←</span> Back
      </button>
    </div>
  );
}

function withBackBar(page) {
  return (
    <>
      <SiteHeader />
      <BackBar />
      {page}
    </>
  );
}

function HeroEditorialCarousel() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % heroSlides.length),
      5200,
    );
    return () => window.clearInterval(timer);
  }, []);
  const current = heroSlides[slide];
  return (
    <div
      className="hero-image-wrap hero-carousel"
      aria-roledescription="carousel"
      aria-label="Stilora fashion edits"
    >
      <style>{heroCaptionOverride}</style>
      {heroSlides.map((item, index) => (
        <img
          key={item.eyebrow}
          src={item.image}
          alt={item.title}
          className={`hero-image hero-slide ${index === slide ? "is-active" : ""}`}
          loading={index === 0 ? "eager" : "lazy"}
          onError={(event) => {
            event.currentTarget.src = "/product-fallback.svg";
            event.currentTarget.onerror = null;
          }}
        />
      ))}
      <div className="hero-image-shade" />
      <div className="hero-image-caption" key={current.eyebrow}>
        <span>
          {current.eyebrow} · 00{slide + 1}
        </span>
        <h2>{current.title}</h2>
        <Link to={current.link}>{current.action} ↗</Link>
      </div>
      <div className="hero-carousel-controls">
        <button
          type="button"
          aria-label="Previous hero slide"
          onClick={() =>
            setSlide((slide + heroSlides.length - 1) % heroSlides.length)
          }
        >
          ‹
        </button>
        <div className="hero-carousel-dots">
          {heroSlides.map((item, index) => (
            <button
              key={item.eyebrow}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              aria-pressed={slide === index}
              className={slide === index ? "active" : ""}
              onClick={() => setSlide(index)}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next hero slide"
          onClick={() => setSlide((slide + 1) % heroSlides.length)}
        >
          ›
        </button>
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  const [activeFilter, setActiveFilter] = useState("All Looks");
  const [saved, setSaved] = useState([]);
  const readBagCount = () => {
    try {
      return JSON.parse(localStorage.getItem("stilora-bag") || "[]")
        .reduce((sum, item) => sum + item.quantity, 0);
    } catch {
      return 0;
    }
  };
  const [bagCount, setBagCount] = useState(readBagCount);

  useEffect(() => {
    const refresh = () => setBagCount(readBagCount());
    refresh();
    window.addEventListener("stilora-bag-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("stilora-bag-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [location.pathname]);
  const [favoriteCount, setFavoriteCount] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stilora-favorites") || "[]")
        .length;
    } catch {
      return 0;
    }
  });
  useEffect(() => {
    const steps = Array.from(document.querySelectorAll(".how-stilora-step"));
    const preview = document.querySelector(".how-stilora-preview img");
    const captions = [
      {
        image:
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
        alt: "A considered everyday fashion look",
      },
      {
        image:
          "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
        alt: "An elegant evening outfit",
      },
      {
        image:
          "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85",
        alt: "A complete modern street style look",
      },
    ];
    const activate = (event) => {
      const step = event.currentTarget;
      steps.forEach((item) =>
        item.classList.toggle("is-active", item === step),
      );
      const content = captions[Number(step.dataset.step)] || captions[0];
      if (preview) {
        preview.src = content.image;
        preview.alt = content.alt;
      }
    };
    steps.forEach((step) => {
      step.addEventListener("mouseenter", activate);
      step.addEventListener("focus", activate);
    });
    return () =>
      steps.forEach((step) => {
        step.removeEventListener("mouseenter", activate);
        step.removeEventListener("focus", activate);
      });
  }, []);

  useEffect(() => {
    const refreshFavorites = () => {
      try {
        setFavoriteCount(
          JSON.parse(localStorage.getItem("stilora-favorites") || "[]").length,
        );
      } catch {
        setFavoriteCount(0);
      }
    };
    window.addEventListener("stilora-favorites-updated", refreshFavorites);
    window.addEventListener("storage", refreshFavorites);
    return () => {
      window.removeEventListener("stilora-favorites-updated", refreshFavorites);
      window.removeEventListener("storage", refreshFavorites);
    };
  }, []);
  const [search, setSearch] = useState("");

  // Dedicated Complete the Look detail page.
  const completeLookMatch = location.pathname.match(
    /^\/the-stilora-edit\/(\d+)\/?$/,
  );
  if (completeLookMatch)
    return withBackBar(<CompleteLook id={completeLookMatch[1]} />);

  const productMatch = location.pathname.match(/^\/product\/(\d+)\/?$/);
  if (productMatch)
    return withBackBar(<ProductDetail productId={productMatch[1]} />);
  if (
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/account"
  )
    return withBackBar(<AuthPage />);
  if (location.pathname === "/bag") return withBackBar(<ShoppingBag />);
  if (location.pathname === "/checkout") return withBackBar(<Checkout />);
  if (
    location.pathname === "/outfit-combinations" ||
    location.pathname === "/combinations"
  )
    return withBackBar(<OutfitCombinations />);

  if (location.pathname === "/favorites") return withBackBar(<FavoritesPage />);

  // Dedicated Outfit Studio page; homepage remains unchanged.
  if (location.pathname === "/outfit-studio") {
    return withBackBar(<OutfitStudio />);
  }

  // Shop pages are separate from the homepage.
  if (location.pathname.startsWith("/shop")) {
    const categorySlug =
      location.pathname.split("/").filter(Boolean)[1] || "all";

    return withBackBar(
      <FashionSearch key={categorySlug} categorySlug={categorySlug} />,
    );
  }

  const filteredOutfits = outfits.filter((outfit) => {
    const matchesFilter =
      activeFilter === "All Looks" || outfit.style === activeFilter;

    const searchable =
      `${outfit.name} ${outfit.style} ${outfit.pieces}`.toLowerCase();

    return matchesFilter && searchable.includes(search.toLowerCase());
  });

  function toggleSaved(id) {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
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
            data-bs-target="#stiloraMenu"
            aria-controls="stiloraMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="stiloraMenu">
            <ul className="navbar-nav mx-auto gap-lg-3">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#style-experience">
                  Discover
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#looks">
                  Style Inspiration
                </a>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/shop">
                  Shop All
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/outfit-combinations">
                  Outfit Combos
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/outfit-studio">
                  Outfit Studio
                </Link>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0 stilora-header-actions">
              <Link
                to="/shop"
                className="header-icon-link"
                aria-label="Search products"
              >
                <i className="bi bi-search" />
              </Link>
              <Link
                className="header-icon-link saved-link"
                to="/favorites"
                aria-label={`View favorites, ${favoriteCount} items saved`}
              >
                <i className="bi bi-heart" />
                <span>{favoriteCount}</span>
              </Link>
              <ProfileButton />
              <Link
                to="/bag"
                className="header-icon-link saved-link"
                aria-label="Shopping bag"
              >
                <i className="bi bi-bag" />
                <span>{bagCount}</span>
              </Link>
              <Link to="/outfit-studio" className="btn btn-wine">
                Create a look <i className="bi bi-arrow-up-right ms-2" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="home">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <span className="eyebrow hero-eyebrow">
                  <span /> STYLE, REIMAGINED
                </span>

                <h1 className="hero-title">
                  Not just an outfit.
                  <br />
                  Your own kind of <em>iconic.</em>
                </h1>

                <p className="hero-description">
                  Discover pieces you love. Pair every detail. From the perfect
                  silhouette to the final accessory, create a look that feels
                  entirely, unapologetically you.
                </p>

                <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
                  <a href="#style-experience" className="btn btn-cream">
                    Discover your style
                    <i className="bi bi-arrow-right ms-3" />
                  </a>
                  <Link to="/outfit-studio" className="hero-text-link">
                    Explore the studio ↗
                  </Link>
                </div>

                {/* <div className="hero-note d-flex align-items-center gap-3">
                  <i className="bi bi-stars hero-note-icon" />
                  <div>
                    <strong>Every detail, thoughtfully styled.</strong>
                    <p className="mb-0">
                      Clothing · Bags · Eyewear · Shoes · More
                    </p>
                  </div>
                </div> */}
              </div>

              <div className="col-lg-6">
                <HeroEditorialCarousel />
              </div>
            </div>
          </div>
        </section>

        <section className="stilora-film">
          <video
            className="stilora-film__video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/stilora-film-poster.jpg"
          >
            <source src="/stilora-film.mp4" type="video/mp4" />
            Your browser does not support HTML video.
          </video>

          <div className="stilora-film__overlay">
            <span className="stilora-film__eyebrow">THE STILORA EDIT</span>

            <h2>
              Style is a <em>feeling.</em>
            </h2>

            <p>Discover the pieces that make your look your own.</p>

            <div className="stilora-film__actions">
              <a href="/shop/women" className="stilora-film__button">
                Unveil Your Elegance <span>↗</span>
              </a>
            </div>
          </div>

          <span className="stilora-film__caption">YOUR STYLE. YOUR STORY.</span>
        </section>
        <StyleExperience />

        <section
          className="home-product-edit py-5"
          aria-labelledby="home-product-edit-title"
        >
          <div className="container py-lg-3">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
              <div>
                <span className="eyebrow">JUST ARRIVED · THE WOMEN'S EDIT</span>
                <h2 className="section-title mt-2" id="home-product-edit-title">
                  New pieces, <em>new possibilities.</em>
                </h2>
                <p className="text-secondary mb-0">
                  Discover the latest pieces curated for your signature style.
                </p>
              </div>
              <Link to="/shop" className="home-edit-link">
                VIEW ALL PIECES ↗
              </Link>
            </div>
            <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-lg-4">
              {productCatalogue
                .filter(
                  (item) =>
                    item.department === "Women" &&
                    [34, 35, 36, 37, 38, 39, 40, 41].includes(item.id),
                )
                .slice(0, 8)
                .map((product) => (
                  <div className="col" key={product.id}>
                    <article className="home-edit-card h-100">
                      <Link
                        to={`/product/${product.id}`}
                        className="home-edit-image-link"
                        aria-label={`View ${product.name}`}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.src = "/product-fallback.svg";
                            event.currentTarget.onerror = null;
                          }}
                        />
                      </Link>
                      <div className="p-3">
                        <span className="home-edit-category">
                          {product.category} · {product.color}
                        </span>
                        <Link
                          to={`/product/${product.id}`}
                          className="home-edit-product-name"
                        >
                          {product.name}
                        </Link>
                        <div className="d-flex justify-content-between align-items-center gap-2 mt-3">
                          <strong>
                            {new Intl.NumberFormat("en-IN", {
                              style: "currency",
                              currency: "INR",
                              maximumFractionDigits: 0,
                            }).format(product.price)}
                          </strong>
                          <Link
                            to={`/product/${product.id}`}
                            className="home-edit-view"
                          >
                            VIEW ↗
                          </Link>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section className="looks-section py-5" id="looks">
          <div className="container py-lg-3">
            <div className="row align-items-end g-3">
              <div className="col-md-8">
                <span className="eyebrow">THE EDIT, BY STILORA</span>
                <h2 className="section-title mt-2">
                  Looks worth <em>saving.</em>
                </h2>
              </div>
              <div className="col-md-4 text-md-end">
                <span className="saved-counter">
                  <i className="bi bi-heart me-2" />
                  {saved.length} saved
                </span>
              </div>
            </div>

            <div className="row mt-3 mb-4 align-items-center g-3">
              <div className="col-lg-8">
                <div className="d-flex flex-wrap gap-2">
                  {lookFilters.map((filter) => (
                    <button
                      key={filter}
                      className={`filter-chip ${activeFilter === filter ? "active" : ""}`}
                      onClick={() => setActiveFilter(filter)}
                      aria-pressed={activeFilter === filter}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-lg-4">
                <div className="input-group">
                  <span className="input-group-text search-addon">
                    <i className="bi bi-search" />
                  </span>
                  <input
                    type="search"
                    className="form-control search-field"
                    placeholder="Search your style..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    aria-label="Search outfits"
                  />
                </div>
              </div>
            </div>

            <div className="row g-3 g-lg-4">
              {filteredOutfits.map((outfit) => (
                <div className="col-6 col-lg-3" key={outfit.id}>
                  <article className="look-card h-100 p-2">
                    <div className="look-image-wrap">
                      <Link
                        to={`/the-stilora-edit/${outfit.id}`}
                        aria-label={`Open ${outfit.name}`}
                      >
                        <img
                          src={outfit.image}
                          alt={`${outfit.name} complete model-worn look`}
                          className="look-image"
                          loading="lazy"
                        />
                      </Link>
                      <span className="look-tag">{outfit.style}</span>
                      <button
                        className={`save-button ${saved.includes(outfit.id) ? "is-saved" : ""}`}
                        onClick={() => toggleSaved(outfit.id)}
                        aria-label={`${saved.includes(outfit.id) ? "Unsave" : "Save"} ${outfit.name}`}
                      >
                        <i
                          className={`bi ${saved.includes(outfit.id) ? "bi-heart-fill" : "bi-heart"}`}
                        />
                      </button>
                    </div>

                    <div className="p-2">
                      <span className="look-occasion">
                        {outfit.style.toUpperCase()} EDIT
                      </span>
                      <div className="d-flex justify-content-between align-items-start gap-2">
                        <h3 className="look-title">{outfit.name}</h3>
                        <span className="look-price">
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: "INR",
                            maximumFractionDigits: 0,
                          }).format(outfit.price)}
                        </span>
                      </div>
                      <p className="look-pieces">{outfit.pieces}</p>
                      <div className="look-card-actions">
                        <button
                          className="save-text-button"
                          onClick={() => toggleSaved(outfit.id)}
                        >
                          {saved.includes(outfit.id)
                            ? "Saved to your edit"
                            : "Save this look"}
                          <i
                            className={`bi ms-2 ${saved.includes(outfit.id) ? "bi-check2" : "bi-heart"}`}
                          />
                        </button>
                        <Link
                          className="look-details-link"
                          to={`/the-stilora-edit/${outfit.id}`}
                        >
                          Complete the look <span>↗</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              ))}

              {filteredOutfits.length === 0 && (
                <div className="col-12 py-5 text-center">
                  <h3>No looks found</h3>
                  <p className="text-secondary">
                    Try a different search or filter.
                  </p>
                  <button
                    className="btn btn-wine"
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("All Looks");
                    }}
                  >
                    Show all looks
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section
          className="combo-feature-section py-5"
          aria-labelledby="combo-feature-title"
        >
          <div className="container py-lg-3">
            <div className="combo-feature-copy">
              <span className="eyebrow">THE ART OF PUTTING IT TOGETHER</span>
              <h2 className="section-title mt-3" id="combo-feature-title">
                The perfect pieces.
                <br />
                <em>One unforgettable look.</em>
              </h2>
              <p>
                Explore thoughtfully styled combinations, discover how each
                piece works together, and make the look your own in Outfit
                Studio.
              </p>
              <Link to="/outfit-combinations" className="btn btn-wine mt-2">
                EXPLORE OUTFIT COMBINATIONS{" "}
                <i className="bi bi-arrow-up-right ms-2" />
              </Link>
            </div>
            <div
              className="combo-feature-images"
              aria-label="Curated outfit combinations"
            >
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85"
                alt="Curated everyday fashion look"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85"
                alt="Elegant evening fashion look"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85"
                alt="Modern street style look"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="editorial-banner" aria-label="Evenings elevated">
          <img
            src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=2200&q=90"
            alt="Model wearing an elegant evening dress"
            loading="lazy"
          />
          <div className="editorial-banner-copy">
            <span className="eyebrow">THE OCCASION EDIT</span>
            <h2>
              Evenings
              <br />
              <em>elevated.</em>
            </h2>
            <Link to="/shop/clothing?style=Evening">
              SHOP NOW <span>↗</span>
            </Link>
          </div>
        </section>

        {/* <section className="studio-section py-5" id="studio">
          <div className="container py-lg-3">
            <div className="studio-banner p-4 p-md-5">
              <div className="row align-items-center g-4">
                <div className="col-lg-8">
                  <span className="eyebrow studio-eyebrow">
                    YOUR STYLE, YOUR RULES
                  </span>
                  <h2 className="studio-title mt-3">
                    Every piece has a place.
                    <br />
                    <em>Let's find yours.</em>
                  </h2>
                  <p className="studio-description">
                    Bring together clothing, bags, eyewear, jewellery and
                    footwear to create your own signature look.
                  </p>
                  <Link to="/shop" className="btn btn-cream mt-2">
                    Explore the boutique
                    <i className="bi bi-arrow-right ms-3" />
                  </Link>
                </div>
                <div className="col-lg-4 text-lg-center">
                  <div className="studio-seal mx-auto">
                    <i className="bi bi-stars fs-2" />
                    <span>STYLE IS<br />PERSONAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        <section
          className="how-stilora-works"
          aria-labelledby="how-stilora-title"
        >
          <div className="how-stilora-inner">
            <div className="how-stilora-intro">
              <span className="eyebrow">A LITTLE STYLING MAGIC</span>
              <h2 id="how-stilora-title">
                Your style. <em>Your story.</em>
              </h2>
              <p>
                Stilora is more than finding a beautiful piece. It is
                discovering how it fits your life, pairing it with pieces you
                already love, and making every look your own.
              </p>
              <Link to="/outfit-studio" className="btn btn-wine mt-3">
                DISCOVER OUTFIT STUDIO ↗
              </Link>
            </div>
            <div className="how-stilora-demo">
              <div className="how-stilora-list" role="list">
                <a
                  href="#how-stilora-preview"
                  className="how-stilora-step is-active"
                  data-step="0"
                  role="listitem"
                >
                  <span>01</span>
                  <strong>Find your piece</strong>
                  <i className="bi bi-arrow-up-right" />
                  <small>
                    Explore thoughtful essentials and statement pieces that feel
                    like you.
                  </small>
                </a>
                <a
                  href="#how-stilora-preview"
                  className="how-stilora-step"
                  data-step="1"
                  role="listitem"
                >
                  <span>02</span>
                  <strong>Style it your way</strong>
                  <i className="bi bi-arrow-up-right" />
                  <small>
                    Send any favourite into Outfit Studio and build a look
                    around it.
                  </small>
                </a>
                <a
                  href="#how-stilora-preview"
                  className="how-stilora-step"
                  data-step="2"
                  role="listitem"
                >
                  <span>03</span>
                  <strong>Discover your match</strong>
                  <i className="bi bi-arrow-up-right" />
                  <small>
                    Mix clothing, bags, footwear and finishing touches into one
                    considered outfit.
                  </small>
                </a>
              </div>
              <div className="how-stilora-preview" id="how-stilora-preview">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
                  alt="A considered everyday fashion look"
                  loading="lazy"
                />
                <div className="how-stilora-preview-copy">
                  <span className="eyebrow">THE STILORA METHOD</span>
                  <h3>
                    Made to go <em>together.</em>
                  </h3>
                  <p>One favourite piece. A world of possibilities.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="stilora-footer py-5">
        <div className="container">
          <div className="row g-4 g-lg-5 footer-main">
            <div className="col-lg-4 col-md-6">
              <Link to="/" className="footer-logo">
                stilora<span>.</span>
              </Link>
              <p className="footer-manifesto mt-3">
                Personal style, thoughtfully considered.
                <br />
                Pieces that feel like <em>you.</em>
              </p>
              <div className="footer-socials mt-4">
                <a
                  href="https://www.instagram.com/"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-instagram" />
                </a>
                <a
                  href="https://www.pinterest.com/"
                  aria-label="Pinterest"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-pinterest" />
                </a>
                <a
                  href="mailto:hello@stilora.example"
                  aria-label="Email Stilora"
                >
                  <i className="bi bi-envelope" />
                </a>
              </div>
            </div>
            <div className="col-6 col-lg-2 col-md-3">
              <h3>DISCOVER</h3>
              <Link to="/shop">Shop all</Link>
              <Link to="/shop/clothing">Clothing</Link>
              <Link to="/shop/handbags">Handbags</Link>
              <Link to="/outfit-combinations">Outfit combinations</Link>
            </div>
            <div className="col-6 col-lg-2 col-md-3">
              <h3>YOUR STUDIO</h3>
              <Link to="/outfit-studio">Outfit Studio</Link>
              <Link to="/favorites">Wishlist</Link>
              <Link to="/bag">Shopping bag</Link>
              <Link to="/login">My account</Link>
            </div>
            <div className="col-lg-3 col-md-6">
              <h3>THE STILORA NOTE</h3>
              <p className="footer-note">
                A considered wardrobe starts with pieces you love and the
                confidence to style them your way.
              </p>
              <Link to="/register" className="footer-join-link">
                JOIN THE STILORA EDIT ↗
              </Link>
            </div>
          </div>
          <hr className="footer-divider" />
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <span className="small">© 2026 Stilora Studio</span>
            <span className="small">Made for your kind of iconic.</span>
            <a href="#home" className="footer-top">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
