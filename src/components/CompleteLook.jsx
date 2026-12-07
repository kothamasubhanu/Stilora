import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { products } from './product.js';

const looks = {
  1: { name: 'The City Muse', style: 'Workwear', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85', description: 'Considered tailoring and understated accessories for days that move from desk to dinner.', ids: [1, 2, 3, 5, 31] },
  2: { name: 'Soft Romance', style: 'Minimal', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85', description: 'Soft textures and graceful details for a quietly memorable look.', ids: [11, 2, 3, 5, 32] },
  3: { name: 'Off-Duty Icon', style: 'Casual', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85', description: 'Easy everyday pieces with a polished finish.', ids: [6, 14, 2, 7, 32] },
  4: { name: 'After Dark', style: 'Evening', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85', description: 'A refined evening combination with rich colour and considered accessories.', ids: [11, 2, 3, 5, 31] },
};
const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
export default function CompleteLook() {
 const { id } = useParams(); const look = looks[id];
 const [selected, setSelected] = useState(look?.ids ?? []);
 const [notice, setNotice] = useState('');
 const items = useMemo(() => (look?.ids ?? []).map(pid => products.find(p => p.id === pid)).filter(Boolean), [look]);
 if (!look) return <main className="container py-5"><h1>Look not found</h1><Link to="/#looks">Back to The Stilora Edit</Link></main>;
 const chosen = items.filter(p => selected.includes(p.id)); const total = chosen.reduce((sum,p)=>sum+Number(p.price||0),0);
 return <main className="complete-look-page"><div className="container py-4 py-lg-5">
  <Link to="/#looks" className="complete-look-back">← Back to The Stilora Edit</Link>
  <div className="complete-look-heading"><span className="eyebrow">THE STILORA EDIT · {look.style.toUpperCase()}</span><h1>{look.name}</h1><p>{look.description}</p></div>
  <div className="row g-4 g-xl-5 align-items-start"><div className="col-lg-6"><div className="complete-look-model"><img src={look.image} alt={`${look.name} model-worn outfit`} onError={(event)=>{event.currentTarget.src="/product-fallback.svg";}} /><div className="complete-look-image-caption">THE LOOK, FROM HEAD TO TOE</div></div></div>
  <div className="col-lg-6"><div className="complete-look-products-head"><div><span className="eyebrow">SHOP THE OUTFIT</span><h2>Pieces in this look</h2></div><span>{chosen.length} selected</span></div>
  <div className="complete-look-products">{items.map(p=><article className={`complete-product ${selected.includes(p.id)?'is-selected':''}`} key={p.id}><img src={p.image} alt={p.name} onError={(event)=>{event.currentTarget.src="/product-fallback.svg";}}/><div className="complete-product-info"><span>{p.category} · {p.color}</span><h3>{p.name}</h3><strong>{money(p.price)}</strong></div><button type="button" className="complete-product-toggle" onClick={()=>setSelected(old=>old.includes(p.id)?old.filter(x=>x!==p.id):[...old,p.id])}>{selected.includes(p.id)?'✓ Selected':'Add +'}</button></article>)}</div>
  <div className="complete-look-total"><div><span>YOUR EDIT TOTAL</span><strong>{money(total)}</strong><small>Choose the pieces you want to include.</small></div><button type="button" className="btn btn-wine" onClick={()=>setNotice('Your selected look is ready. Shopping-bag checkout is not connected yet.')}>Shop selected pieces ↗</button></div>{notice&&<p className="complete-look-notice" role="status">{notice}</p>}
  </div></div></div></main>;
}
