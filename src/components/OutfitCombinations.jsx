import { Link } from 'react-router-dom';
import { products } from './product.js';

const money = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
const combinations = [
  { id: 'city', title: 'The Modern Muse', mood: 'POLISHED · WORKWEAR', story: 'Sharp tailoring softened with cream tones and considered accessories.', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85', ids: [1, 12, 2, 5, 3] },
  { id: 'evening', title: 'After Hours', mood: 'EVENING · STATEMENT', story: 'A rich, occasion-ready palette made for dinner plans and memorable entrances.', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1100&q=85', ids: [11, 34, 36, 40, 38] },
  { id: 'off-duty', title: 'Off-Duty, Elevated', mood: 'CASUAL · EFFORTLESS', story: 'Easy proportions, confident accessories, and pieces that work beyond one occasion.', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85', ids: [6, 13, 37, 41, 7] },
];
export default function OutfitCombinations() {
  function addCombination(look) {
    let bag = [];
    try { bag = JSON.parse(localStorage.getItem('stilora-bag') || '[]'); } catch { bag = []; }
    look.ids.map((id) => products.find((product) => product.id === id)).filter(Boolean).forEach((product) => {
      const size = product.sizes?.[0] || 'One Size';
      const existing = bag.find((entry) => entry.id === product.id && entry.size === size);
      if (existing) existing.quantity += 1; else bag.push({ id: product.id, size, quantity: 1 });
    });
    localStorage.setItem('stilora-bag', JSON.stringify(bag));
    window.dispatchEvent(new Event('stilora-bag-updated'));
    window.location.href = '/bag';
  }
  return <main className="combos-page"><section className="combos-intro"><div className="container"><span className="eyebrow">THE STILORA LOOKBOOK</span><h1>Considered pieces.<br/><em>Beautifully together.</em></h1><p>Explore complete outfit combinations curated by mood, occasion and colour. Shop the pieces individually, or take a look into Outfit Studio and make it yours.</p><Link to="/outfit-studio" className="btn btn-wine">CREATE YOUR OWN LOOK ↗</Link></div></section><section className="container combos-grid-section"><div className="combos-section-heading"><div><span className="eyebrow">THE COMPLETE LOOK EDIT</span><h2>Three ways to <em>make an entrance.</em></h2></div><span>CURATED BY STILORA · 01—03</span></div><div className="combos-grid">{combinations.map((look, index) => { const pieces = look.ids.map((id) => products.find((product) => product.id === id)).filter(Boolean); const total = pieces.reduce((sum, product) => sum + product.price, 0); return <article className="combo-card" key={look.id}><Link className="combo-card-image" to={`/outfit-studio?product=${pieces[0]?.id || ''}`}><img src={look.image} alt={`${look.title} fashion combination`} loading="lazy"/><span className="combo-index">0{index + 1}</span><span className="combo-image-cta">STYLE THIS LOOK ↗</span></Link><div className="combo-card-copy"><span className="eyebrow">{look.mood}</span><h3>{look.title}</h3><p>{look.story}</p><div className="combo-piece-list">{pieces.map((product) => <Link to={`/product/${product.id}`} key={product.id}><img src={product.image} alt="" onError={(event) => { event.currentTarget.src = '/product-fallback.svg'; }}/><span>{product.name}</span><strong>{money(product.price)}</strong></Link>)}</div><div className="combo-card-bottom"><div><small>LOOK TOTAL</small><strong>{money(total)}</strong></div><button type="button" onClick={() => addCombination(look)}>ADD LOOK TO BAG ↗</button></div></div></article>; })}</div><div className="combos-studio-cta"><div><span className="eyebrow">YOUR TURN</span><h2>One piece can change <em>everything.</em></h2><p>Choose a favourite and build a combination around it in your personal styling canvas.</p></div><Link to="/outfit-studio" className="btn btn-cream">OPEN OUTFIT STUDIO ↗</Link></div></section></main>;
}
