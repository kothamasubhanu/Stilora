import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from './product.js';

const money = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function FavoritesPage() {
  const [ids, setIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('stilora-favorites') || '[]'); } catch { return []; }
  });
  useEffect(() => {
    const refresh = () => { try { setIds(JSON.parse(localStorage.getItem('stilora-favorites') || '[]')); } catch { setIds([]); } };
    window.addEventListener('stilora-favorites-updated', refresh);
    window.addEventListener('storage', refresh);
    return () => { window.removeEventListener('stilora-favorites-updated', refresh); window.removeEventListener('storage', refresh); };
  }, []);
  const savedProducts = products.filter((product) => ids.includes(product.id) && product.department === 'Women');
  function remove(id) {
    const next = ids.filter((item) => item !== id);
    localStorage.setItem('stilora-favorites', JSON.stringify(next));
    setIds(next);
    window.dispatchEvent(new Event('stilora-favorites-updated'));
  }
  return <main className="favorites-page py-5"><div className="container py-lg-4">
    <Link to="/shop" className="favorites-back">← Continue shopping</Link>
    <p className="eyebrow mt-4">YOUR PERSONAL EDIT</p>
    <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4"><div><h1 className="section-title mb-2">Your <em>favourites.</em></h1><p className="text-secondary mb-0">Pieces you loved, all in one place.</p></div><span className="text-secondary">{savedProducts.length} {savedProducts.length === 1 ? 'piece' : 'pieces'} saved</span></div>
    {savedProducts.length ? <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-lg-4">{savedProducts.map((product) => <div className="col" key={product.id}><article className="boutique-card h-100"><div className="boutique-image-wrap"><img src={product.image} alt={product.name} onError={(event)=>{event.currentTarget.src="/product-fallback.svg";}} className="boutique-image" loading="lazy"/><button className="boutique-heart is-saved" onClick={() => remove(product.id)} aria-label={`Remove ${product.name} from favourites`}><i className="bi bi-heart-fill"/></button><span className="boutique-category">{product.category}</span></div><div className="p-3"><p className="small text-secondary mb-1">{product.color}</p><h2 className="boutique-product-title">{product.name}</h2><div className="d-flex justify-content-between align-items-center gap-2 mt-3"><strong>{money(product.price)}</strong><Link className="btn btn-sm btn-outline-dark rounded-0" to={`/shop/${String(product.category).toLowerCase()}`}>View item</Link></div></div></article></div>)}</div> : <div className="favorites-empty text-center py-5"><i className="bi bi-heart display-4"/><h2 className="section-title mt-3">Nothing saved just yet</h2><p className="text-secondary">Tap the heart on anything you love and it will appear here.</p><Link to="/shop" className="btn btn-wine mt-2">Explore the collection <i className="bi bi-arrow-up-right ms-2"/></Link></div>}
  </div></main>;
}
