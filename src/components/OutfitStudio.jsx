
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products as fullProductCatalogue } from './product.js';

const catalog = {
  Clothing: [
    {
      id: 'dress',
      name: 'Satin Evening Dress',
      price: 7120,
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=500&q=80',
      color: 'Burgundy',
    },
    {
      id: 'blazer',
      name: 'Tailored Blazer',
      price: 5200,
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80',
      color: 'Neutral',
    },
  ],
  Bags: [
    {
      id: 'shoulder-bag',
      name: 'Structured Shoulder Bag',
      price: 3360,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80',
      color: 'Black',
    },
    {
      id: 'tote',
      name: 'Everyday Tote',
      price: 4400,
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=500&q=80',
      color: 'Tan',
    },
  ],
  Eyewear: [
    {
      id: 'sunglasses',
      name: 'Cat-Eye Sunglasses',
      price: 1760,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80',
      color: 'Black',
    },
    {
      id: 'classic-glasses',
      name: 'Classic Frames',
      price: 2240,
      image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=500&q=80',
      color: 'Tortoise',
    },
  ],
  Footwear: [
    {
      id: 'heels',
      name: 'Pointed Evening Heels',
      price: 3840,
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80',
      color: 'Black',
    },
    {
      id: 'sneakers',
      name: 'Minimal Sneakers',
      price: 3040,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
      color: 'Red',
    },
  ],
  Jewellery: [
    {
      id: 'earrings',
      name: 'Gold Statement Earrings',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80',
      color: 'Gold',
    },
    {
      id: 'necklace',
      name: 'Delicate Gold Necklace',
      price: 2560,
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=500&q=80',
      color: 'Gold',
    },
  ],
};

const categories = Object.keys(catalog);

function OutfitStudio() {
  const [searchParams] = useSearchParams();
  const [selected, setSelected] = useState({
    Clothing: null,
    Bags: null,
    Eyewear: null,
    Footwear: null,
    Jewellery: null,
  });

  const [activeCategory, setActiveCategory] = useState('Clothing');
  const [savedLooks, setSavedLooks] = useState([]);
  const [lookName, setLookName] = useState('My Signature Look');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const productId = searchParams.get('product');
    if (!productId) return;
    const product = fullProductCatalogue.find((item) => String(item.id) === productId);
    if (!product) return;
    const rawCategory = String(product.category || product.subcategory || '').toLowerCase();
    const targetCategory = rawCategory.includes('bag') ? 'Bags'
      : rawCategory.includes('eye') || rawCategory.includes('glass') ? 'Eyewear'
      : rawCategory.includes('foot') || rawCategory.includes('shoe') || rawCategory.includes('heel') ? 'Footwear'
      : rawCategory.includes('jewel') || rawCategory.includes('earring') || rawCategory.includes('necklace') ? 'Jewellery'
      : 'Clothing';
    const studioItem = { id: product.id, name: product.name, price: product.price, image: product.image || '/product-fallback.svg', color: product.color || 'Signature' };
    setSelected((previous) => ({ ...previous, [targetCategory]: studioItem }));
    setActiveCategory(targetCategory);
    setMessage(`${product.name} has been added to your styling canvas. Now add complementary pieces below.`);
  }, [searchParams]);

  const selectedItems = categories
    .map((category) => ({
      category,
      item: selected[category],
    }))
    .filter((entry) => entry.item);

  const total = selectedItems.reduce(
    (sum, entry) => sum + entry.item.price,
    0
  );

  function chooseItem(category, item) {
    setSelected((previous) => ({
      ...previous,
      [category]: previous[category]?.id === item.id ? null : item,
    }));
    setMessage('');
  }

  function saveLook() {
    if (selectedItems.length === 0) {
      setMessage('Choose at least one item before saving your look.');
      return;
    }

    const look = {
      id: Date.now(),
      name: lookName.trim() || 'My Signature Look',
      items: selectedItems.map(({ category, item }) => ({
        category,
        ...item,
      })),
      total,
    };

    setSavedLooks((previous) => [look, ...previous]);
    setMessage('Your look has been saved to this session.');
  }

  function clearLook() {
    setSelected({
      Clothing: null,
      Bags: null,
      Eyewear: null,
      Footwear: null,
      Jewellery: null,
    });
    setMessage('');
  }

  return (
    <main className="studio-page-shell">
    <div className="studio-page-topline"><a href="/" className="studio-wordmark">stilora<span>.</span></a><a href="/shop" className="studio-back-link">BACK TO THE BOUTIQUE ↗</a></div>
    <section className="outfit-studio py-5" id="outfit-builder">
      <div className="container py-lg-4">
        <div className="text-center mb-5">
          <span className="eyebrow">YOUR PERSONAL STYLE STUDIO</span>
          <h2 className="section-title mt-3">
            Create a look that's <em>all you.</em>
          </h2>
          <p className="text-secondary">
            Choose your pieces. Mix your details. Make it yours.
          </p>
        </div>

        <div className="row g-4">
          {/* LEFT: Outfit preview */}
          <div className="col-lg-5">
            <div className="studio-preview p-3 p-md-4 h-100">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="eyebrow">YOUR CANVAS</span>
                <span className="small text-secondary">
                  {selectedItems.length} pieces selected
                </span>
              </div>

              <div className="preview-grid">
                {selectedItems.length === 0 ? (
                  <div className="preview-empty">
                    <i className="bi bi-stars fs-1" />
                    <p className="mt-3 mb-0">
                      Your next signature look starts here.
                    </p>
                  </div>
                ) : (
                  selectedItems.map(({ category, item }) => (
                    <div className="preview-item" key={category}>
                      <img src={item.image} alt={item.name} onError={(event)=>{event.currentTarget.src="/product-fallback.svg";}} />
                      <span>{category}</span>
                      <strong>{item.name}</strong>
                      <button
                        type="button"
                        className="preview-remove"
                        aria-label={`Remove ${item.name}`}
                        onClick={() =>
                          setSelected((previous) => ({
                            ...previous,
                            [category]: null,
                          }))
                        }
                      >
                        <i className="bi bi-x" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="lookName" className="form-label small">
                  Name your look
                </label>
                <input
                  id="lookName"
                  className="form-control studio-input"
                  value={lookName}
                  onChange={(event) => setLookName(event.target.value)}
                  placeholder="e.g. Burgundy After Dark"
                />
              </div>

              <div className="studio-total mt-4 pt-3">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="small">YOUR OUTFIT TOTAL</span>
                  <strong className="studio-total-price">
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(total)}
                  </strong>
                </div>
                <p className="text-secondary small mb-0 mt-1">
                  Illustrative prices, before taxes or shipping.
                </p>
              </div>

              <div className="d-grid gap-2 mt-4">
                <button
                  type="button"
                  className="btn btn-wine"
                  onClick={saveLook}
                >
                  <i className="bi bi-heart me-2" />
                  Save this look
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-0"
                  onClick={clearLook}
                >
                  Start over
                </button>
              </div>

              {message && (
                <div className="alert alert-light border small mt-3 mb-0" role="status">
                  {message}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Product selection */}
          <div className="col-lg-7">
            <div className="studio-picker p-3 p-md-4">
              <span className="eyebrow">THE WARDROBE EDIT</span>
              <h3 className="picker-title mt-2">
                Pick your pieces.
              </h3>

              <div className="d-flex flex-wrap gap-2 my-4">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`filter-chip ${
                      activeCategory === category ? 'active' : ''
                    }`}
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={activeCategory === category}
                  >
                    {category}
                    {selected[category] && (
                      <i className="bi bi-check2 ms-2" />
                    )}
                  </button>
                ))}
              </div>

              <div className="row row-cols-2 g-3">
                {catalog[activeCategory].map((item) => {
                  const isSelected =
                    selected[activeCategory]?.id === item.id;

                  return (
                    <div className="col" key={item.id}>
                      <article
                        className={`product-choice h-100 ${
                          isSelected ? 'product-choice-active' : ''
                        }`}
                      >
                        <div className="product-choice-image">
                          <img src={item.image} alt={item.name} onError={(event)=>{event.currentTarget.src="/product-fallback.svg";}} loading="lazy" />
                          {isSelected && (
                            <span className="product-selected-badge">
                              <i className="bi bi-check2" /> Selected
                            </span>
                          )}
                        </div>

                        <div className="p-3">
                          <span className="small text-secondary">
                            {item.color}
                          </span>
                          <h4 className="product-choice-title mt-1">
                            {item.name}
                          </h4>

                          <div className="d-flex justify-content-between align-items-center gap-2 mt-3">
                            <strong>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.price)}</strong>
                            <button
                              type="button"
                              className={`btn btn-sm ${
                                isSelected
                                  ? 'btn-wine'
                                  : 'btn-outline-dark rounded-0'
                              }`}
                              onClick={() =>
                                chooseItem(activeCategory, item)
                              }
                            >
                              {isSelected ? 'Remove' : 'Add +'}
                            </button>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>

              <p className="text-secondary small mt-4 mb-0">
                Select one piece per category. Add or remove items to
                create your own combination.
              </p>
            </div>
          </div>
        </div>

        {/* Saved looks */}
        {savedLooks.length > 0 && (
          <div className="mt-5">
            <span className="eyebrow">YOUR COLLECTION</span>
            <h3 className="section-title mt-2">Saved looks.</h3>

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 mt-2">
              {savedLooks.map((look) => (
                <div className="col" key={look.id}>
                  <article className="card h-100 border-0 shadow-sm">
                    <div className="card-body">
                      <h4 className="product-choice-title">{look.name}</h4>
                      <p className="small text-secondary">
                        {look.items.map((item) => item.name).join(' · ')}
                      </p>
                      <div className="d-flex justify-content-between align-items-center">
                        <strong>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(look.total)}</strong>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-dark rounded-0"
                          onClick={() => {
                            const restored = Object.fromEntries(
                              categories.map((category) => [
                                category,
                                look.items.find(
                                  (item) => item.category === category
                                ) || null,
                              ])
                            );

                            setSelected(restored);
                            setLookName(look.name);
                            setMessage('Saved look loaded into your canvas.');
                            document
                              .getElementById('outfit-builder')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          Edit look
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
    </main>
  );
}

export default OutfitStudio;