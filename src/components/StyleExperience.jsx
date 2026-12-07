import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const shopCategories = [
  {
    name: "Clothing",
    slug: "clothing",
    image:
      "https://images.unsplash.com/photo-1660827915351-56b260b17a09?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHd3b21lbiUyMHN0eWxlJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Handbags",
    slug: "handbags",
    image:
      "https://images.unsplash.com/photo-1746880223690-359948154c53?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
  },
  {
    name: "Eyewear",
    slug: "eyewear",
    image:
      "https://images.unsplash.com/photo-1642439048981-8d679ad5f843?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDU5fHx8ZW58MHx8fHx8",
  },
  {
    name: "Footwear",
    slug: "footwear",
    image:
      "https://images.unsplash.com/photo-1770576568723-c557b096394b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBvaW50ZWQlMjBoZWVsc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Jewellery",
    slug: "jewellery",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=400&q=80",
  },
];

const popularProducts = [
  {
    id: 101,
    name: "The Everyday Blazer",
    category: "Clothing",
    slug: "clothing",
    price: 65,
    color: "Oatmeal",
    styles: ["Classy", "Office Wear", "Minimal"],
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 102,
    name: "The City Shoulder Bag",
    category: "Handbags",
    slug: "handbags",
    price: 58,
    color: "Black",
    styles: ["Classy", "Office Wear", "Evening"],
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 103,
    name: "Golden Sculpted Hoops",
    category: "Jewellery",
    slug: "jewellery",
    price: 24,
    color: "Gold",
    styles: ["Classy", "Evening", "Minimal"],
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 104,
    name: "Classic Cat-Eye Frames",
    category: "Eyewear",
    slug: "eyewear",
    price: 28,
    color: "Black",
    styles: ["Classy", "Everyday", "Office Wear"],
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 105,
    name: "Pointed Evening Heels",
    category: "Footwear",
    slug: "footwear",
    price: 48,
    color: "Black",
    styles: ["Evening", "Classy"],
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 106,
    name: "The Soft Knit",
    category: "Clothing",
    slug: "clothing",
    price: 44,
    color: "Cream",
    styles: ["Casual", "Minimal", "Everyday"],
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 107,
    name: "Everyday Sneakers",
    category: "Footwear",
    slug: "footwear",
    price: 42,
    color: "White",
    styles: ["Casual", "Everyday"],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 108,
    name: "Layered Gold Necklace",
    category: "Jewellery",
    slug: "jewellery",
    price: 35,
    color: "Gold",
    styles: ["Classy", "Everyday", "Minimal"],
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80",
  },
];

const styleEdits = [
  {
    title: "Head to Toe",
    subtitle: "The coordinated edit",
    style: "Minimal",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Knit Pick",
    subtitle: "Soft layers, strong style",
    style: "Casual",
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Date Night Glam",
    subtitle: "Made for after hours",
    style: "Evening",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Retro Remix",
    subtitle: "A modern vintage mood",
    style: "Classy",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80",
  },
];

const occasions = [
  {
    title: "Everyday Essential",
    description: "Easy pieces, endless possibilities",
    style: "Everyday",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Workwear",
    description: "Polished from nine to five",
    style: "Office Wear",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Dinner & Drinks",
    description: "Your after-dark signature",
    style: "Evening",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",
  },
];

function StyleExperience() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [draggingId, setDraggingId] = useState(null);

  const visibleProducts = useMemo(() => {
    if (activeCategory === "All") return popularProducts;
    return popularProducts.filter(
      (product) => product.category === activeCategory,
    );
  }, [activeCategory]);

  const recommendations = useMemo(() => {
    if (selectedProducts.length === 0) return [];

    const selectedIds = selectedProducts.map((product) => product.id);
    const selectedStyles = [
      ...new Set(selectedProducts.flatMap((product) => product.styles)),
    ];
    const selectedCategories = selectedProducts.map(
      (product) => product.category,
    );

    return popularProducts
      .filter(
        (product) =>
          !selectedIds.includes(product.id) &&
          !selectedCategories.includes(product.category),
      )
      .map((product) => ({
        ...product,
        matchCount: product.styles.filter((style) =>
          selectedStyles.includes(style),
        ).length,
      }))
      .filter((product) => product.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount)
      .slice(0, 4);
  }, [selectedProducts]);

  function addToLook(product) {
    setSelectedProducts((current) =>
      current.some((item) => item.id === product.id)
        ? current
        : [...current, product],
    );
  }

  function removeFromLook(productId) {
    setSelectedProducts((current) =>
      current.filter((product) => product.id !== productId),
    );
  }

  function handleDrop(event) {
    event.preventDefault();

    const productId = Number(event.dataTransfer.getData("text/plain"));

    const product = popularProducts.find((item) => item.id === productId);

    if (product) addToLook(product);
    setDraggingId(null);
  }

  return (
    <div className="style-experience">
      {/* Editorial sale banner */}
      <section className="stilora-sale container">
        <div className="sale-copy">
          <span>THE STILORA PRIVATE EDIT</span>
          <h2>
            A little something
            <br />
            <em>worth discovering.</em>
          </h2>
          <p>Considered pieces. Unexpected combinations. Your kind of style.</p>
        </div>

        <div className="sale-visual">
          <span className="sale-side-note">THE NEW SEASON · STILORA</span>
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
            alt="The new season fashion edit"
            loading="lazy"
          />
          <div className="sale-image-label">
            <span>01 / THE NEW EDIT</span>
            <strong>Wear what feels like you.</strong>
          </div>
        </div>
      </section>

      {/* Hot categories */}
      <section className="experience-section container" id="style-experience">
        <div className="experience-heading">
          <div>
            <span className="eyebrow">FIND YOUR STARTING POINT</span>
            <h2 className="section-title">
              Your style, <em>your way.</em>
            </h2>
          </div>
          <Link to="/shop" className="experience-text-link">
            Explore everything ↗
          </Link>
        </div>

        <div className="hot-category-grid">
          {shopCategories.map((category, index) => (
            <Link
              to={`/shop/${category.slug}`}
              className="hot-category"
              key={category.slug}
            >
              <div className="hot-category-image">
                <img src={category.image} alt={category.name} loading="lazy" />
                <span>0{index + 1}</span>
              </div>
              <h3>{category.name}</h3>
              <span className="hot-category-link">Explore ↗</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Curated style edits */}
      <section className="experience-section style-edits-section">
        <div className="container">
          <div className="experience-heading">
            <div>
              <span className="eyebrow">THE MOODBOARD</span>
              <h2 className="section-title">
                Meet your next <em>style era.</em>
              </h2>
            </div>
            <Link to="/shop" className="experience-text-link">
              Find your pieces ↗
            </Link>
          </div>

          <div className="style-edit-grid">
            {styleEdits.map((edit, index) => (
              <Link
                to={`/shop?style=${encodeURIComponent(edit.style)}`}
                className="style-edit-card"
                key={edit.title}
              >
                <div className="style-edit-image">
                  <img src={edit.image} alt={edit.title} loading="lazy" />
                  <span className="style-edit-number">0{index + 1}</span>
                  <span className="style-edit-open">
                    <i className="bi bi-arrow-up-right" />
                  </span>
                </div>
                <div className="style-edit-copy">
                  <div>
                    <h3>{edit.title}</h3>
                    <p>{edit.subtitle}</p>
                  </div>
                  {/* <span className="style-edit-arrow">↗</span> */}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by occasion */}
      <section className="experience-section container">
        <div className="experience-heading">
          <div>
            <span className="eyebrow">DRESS FOR THE MOMENT</span>
            <h2 className="section-title">
              Whatever the plan, <em>we have a look.</em>
            </h2>
          </div>
        </div>

        <div className="occasion-grid">
          {occasions.map((occasion) => (
            <Link
              to={`/shop?style=${encodeURIComponent(occasion.style)}`}
              className="occasion-card"
              key={occasion.title}
            >
              <img src={occasion.image} alt={occasion.title} loading="lazy" />
              <div className="occasion-overlay">
                <span>{occasion.description}</span>
                <h3>{occasion.title}</h3>
                <span className="occasion-cta">DISCOVER THE EDIT ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular products from all categories */}
      <section className="experience-section popular-section" id="popular">
        <div className="container">
          <div className="experience-heading">
            <div>
              <span className="eyebrow">THE PIECES EVERYONE NEEDS</span>
              <h2 className="section-title">
                The <em>popular edit.</em>
              </h2>
              <p className="text-secondary mb-0">
                A little something for every part of your look.
              </p>
            </div>
            <Link to="/shop" className="experience-text-link">
              Shop all products ↗
            </Link>
          </div>

          <div className="popular-category-filters">
            {[
              "All",
              "Clothing",
              "Handbags",
              "Eyewear",
              "Footwear",
              "Jewellery",
            ].map((category) => (
              <button
                type="button"
                key={category}
                className={`popular-filter ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="popular-product-grid">
            {visibleProducts.map((product) => {
              const isSelected = selectedProducts.some(
                (item) => item.id === product.id,
              );

              return (
                <article
                  className={`popular-product ${draggingId === product.id ? "is-dragging" : ""}`}
                  key={product.id}
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.setData(
                      "text/plain",
                      String(product.id),
                    );
                    event.dataTransfer.effectAllowed = "copy";
                    setDraggingId(product.id);
                  }}
                  onDragEnd={() => setDraggingId(null)}
                >
                  <Link
                    to={`/shop/${product.slug}`}
                    className="popular-product-image"
                    aria-label={`Browse ${product.category}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                    <span className="popular-product-category">
                      {product.category}
                    </span>
                  </Link>

                  <div className="popular-product-info">
                    <p>
                      {product.color} · {product.styles[0]}
                    </p>
                    <h3>{product.name}</h3>
                    <div className="popular-product-bottom">
                      <strong>${product.price.toFixed(2)}</strong>
                      <button
                        type="button"
                        className="add-to-look"
                        onClick={() => addToLook(product)}
                      >
                        {isSelected ? "Added ✓" : "+ Style it"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="drag-hint">
            <i className="bi bi-arrows-move me-2" />
            Drag a product into your Style Match board below, or tap “+ Style
            it”.
          </p>
        </div>
      </section>

      {/* Interactive drag-and-drop outfit builder */}
      <section className="style-match-section">
        <div className="container">
          <div className="style-match-heading">
            <span className="eyebrow">A LITTLE STYLING MAGIC</span>
            <h2 className="section-title">
              Build your look. <em>Find your match.</em>
            </h2>
            <p>
              Add a piece and we'll find complementary items from other
              categories that share its style.
            </p>
          </div>

          <div className="style-match-layout">
            <div
              className={`style-drop-board ${draggingId ? "drop-ready" : ""}`}
              onDragOver={(event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "copy";
              }}
              onDrop={handleDrop}
            >
              <div className="drop-board-top">
                <span>YOUR LOOKBOARD</span>
                <span>{selectedProducts.length} PIECES</span>
              </div>

              {selectedProducts.length === 0 ? (
                <div className="empty-lookboard">
                  <i className="bi bi-stars" />
                  <h3>Your next favourite look starts here.</h3>
                  <p>Drag a product here, or tap “+ Style it” above.</p>
                </div>
              ) : (
                <div className="selected-product-grid">
                  {selectedProducts.map((product) => (
                    <div className="selected-look-product" key={product.id}>
                      <img src={product.image} alt={product.name} />
                      <button
                        type="button"
                        onClick={() => removeFromLook(product.id)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <i className="bi bi-x-lg" />
                      </button>
                      <div>
                        <span>{product.category}</span>
                        <strong>{product.name}</strong>
                        <small>${product.price.toFixed(2)}</small>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedProducts.length > 0 && (
                <div className="lookboard-total">
                  <span>LOOKBOARD TOTAL</span>
                  <strong>
                    $
                    {selectedProducts
                      .reduce((total, item) => total + item.price, 0)
                      .toFixed(2)}
                  </strong>
                  <button
                    type="button"
                    className="clear-lookboard"
                    onClick={() => setSelectedProducts([])}
                  >
                    Clear look
                  </button>
                </div>
              )}
            </div>

            <aside className="style-recommendations">
              <span className="eyebrow">STILORA SUGGESTS</span>
              <h3>Made to go together.</h3>

              {selectedProducts.length === 0 ? (
                <p className="text-secondary">
                  Your recommendations will appear here when you add your first
                  product.
                </p>
              ) : recommendations.length === 0 ? (
                <p className="text-secondary">
                  Your look is coming together. Browse the shop to discover more
                  pieces.
                </p>
              ) : (
                <div className="recommendation-list">
                  {recommendations.map((product) => (
                    <article className="recommendation-item" key={product.id}>
                      <img src={product.image} alt={product.name} />
                      <div>
                        <span>{product.category}</span>
                        <h4>{product.name}</h4>
                        <strong>${product.price.toFixed(2)}</strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToLook(product)}
                        aria-label={`Add ${product.name} to your look`}
                      >
                        <i className="bi bi-plus-lg" />
                      </button>
                    </article>
                  ))}
                </div>
              )}

              <Link to="/shop" className="btn btn-wine w-100 mt-3">
                Explore more pieces <i className="bi bi-arrow-right ms-2" />
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StyleExperience;
