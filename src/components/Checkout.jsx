import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from './product.js';

const money = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function Checkout() {
  const navigate = useNavigate();
  const [method, setMethod] = useState('upi');
  const [upi, setUpi] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [message, setMessage] = useState('');
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem('stilora-bag') || '[]'); } catch { bag = []; }
  const items = bag.map((entry) => ({ ...entry, product: products.find((item) => String(item.id) === String(entry.id)) })).filter((entry) => entry.product);
  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const shipping = subtotal > 0 ? 0 : 0;

  async function placeDemoOrder(event) {
    event.preventDefault();
    if (!items.length) { setMessage('Your bag is empty. Add a piece before checkout.'); return; }
    if (method === 'upi' && !/^[\w.-]+@[\w.-]+$/.test(upi.trim())) { setMessage('Enter a valid UPI ID, for example name@bank.'); return; }
    if (method === 'card' && (cardName.trim().length < 2 || cardNumber.replace(/\s/g, '').length < 12 || !/^\d{2}\/\d{2}$/.test(expiry) || cvv.length < 3)) { setMessage('Please check the card details you entered.'); return; }
    let order;
    try {
      const session = JSON.parse(localStorage.getItem('stilora-demo-session') || 'null');
      const res = await fetch('http://localhost:8000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.token}` },
        body: JSON.stringify({ items: items.map(({ id, size, quantity }) => ({ id, size: String(size), quantity })), payment_method: method }),
      });
      if (!res.ok) { setMessage(res.status === 401 ? 'Please log in to place your order.' : 'Could not place the order.'); return; }
      order = await res.json();
    } catch { setMessage('Cannot reach the server. Is the backend running?'); return; }
    localStorage.removeItem('stilora-bag');
    window.dispatchEvent(new Event('stilora-bag-updated'));
    setMessage(`Demo order ${order.id} created. No payment was charged; connect a payment gateway for real payments.`);
  }

  return <main className="checkout-page"><div className="container py-5"><Link to="/bag" className="checkout-back">← Back to your bag</Link><div className="checkout-heading mt-4"><span className="eyebrow">THE FINAL DETAIL</span><h1>Checkout, <em>your way.</em></h1><p>Choose a payment option to continue with your Stilora order.</p></div><div className="row g-4 g-xl-5 align-items-start"><div className="col-lg-7"><form className="checkout-panel" onSubmit={placeDemoOrder}><h2>Payment method</h2><div className="payment-methods"><button type="button" className={`payment-method ${method === 'upi' ? 'selected' : ''}`} onClick={() => { setMethod('upi'); setMessage(''); }}><i className="bi bi-qr-code-scan"/><span><strong>UPI</strong><small>Google Pay · PhonePe · BHIM</small></span><span className="payment-radio"/></button><button type="button" className={`payment-method ${method === 'card' ? 'selected' : ''}`} onClick={() => { setMethod('card'); setMessage(''); }}><i className="bi bi-credit-card-2-front"/><span><strong>Credit or debit card</strong><small>Visa · Mastercard · RuPay</small></span><span className="payment-radio"/></button><button type="button" className={`payment-method ${method === 'cod' ? 'selected' : ''}`} onClick={() => { setMethod('cod'); setMessage(''); }}><i className="bi bi-box-seam"/><span><strong>Cash on delivery</strong><small>Pay when your order arrives</small></span><span className="payment-radio"/></button></div>{method === 'upi' && <div className="payment-fields"><label htmlFor="upi-id">UPI ID</label><input id="upi-id" className="form-control" placeholder="yourname@bank" value={upi} onChange={(event) => setUpi(event.target.value)} required/><small>Demo only: no UPI app will be opened and no payment will be collected.</small></div>}{method === 'card' && <div className="payment-fields"><label htmlFor="card-name">Name on card</label><input id="card-name" className="form-control mb-3" autoComplete="cc-name" value={cardName} onChange={(event) => setCardName(event.target.value)} required/><label htmlFor="card-number">Card number</label><input id="card-number" className="form-control mb-3" inputMode="numeric" autoComplete="cc-number" maxLength={23} placeholder="1234 5678 9012 3456" value={cardNumber} onChange={(event) => setCardNumber(event.target.value.replace(/[^\d ]/g, ''))} required/><div className="row g-3"><div className="col-6"><label htmlFor="card-expiry">Expiry (MM/YY)</label><input id="card-expiry" className="form-control" placeholder="MM/YY" autoComplete="cc-exp" maxLength={5} value={expiry} onChange={(event) => setExpiry(event.target.value.replace(/[^\d/]/g, '').slice(0, 5))} required/></div><div className="col-6"><label htmlFor="card-cvv">CVV</label><input id="card-cvv" className="form-control" inputMode="numeric" autoComplete="cc-csc" maxLength={4} value={cvv} onChange={(event) => setCvv(event.target.value.replace(/\D/g, ''))} required/><small>Do not enter real card details in this demo.</small></div></div></div>}{method === 'cod' && <p className="cod-note">Cash on delivery selected. This is a frontend demo and does not dispatch a real order.</p>}<button className="btn btn-wine w-100 checkout-submit" type="submit">PLACE DEMO ORDER · {money(subtotal + shipping)}</button>{message && <p className="checkout-message" role="status">{message}</p>}{message.startsWith('Demo order') && <button type="button" className="btn btn-outline-dark w-100 mt-2" onClick={() => navigate('/')}>RETURN TO STILORA</button>}<p className="checkout-disclaimer"><i className="bi bi-shield-lock me-2"/>Demo checkout only. No real payment is processed. A secure payment gateway and backend are required for production.</p></form></div><div className="col-lg-5"><aside className="checkout-summary"><h2>Order summary</h2>{items.length ? items.map(({ product, size, quantity }) => <div className="checkout-line" key={`${product.id}-${size}`}><img src={product.image} alt={product.name} onError={(event) => { event.currentTarget.src = '/product-fallback.svg'; }}/><div><strong>{product.name}</strong><small>Size: {size} · Qty: {quantity}</small></div><span>{money(product.price * quantity)}</span></div>) : <p className="text-secondary">Your bag is empty.</p>}<div className="checkout-total-row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="checkout-total-row"><span>Shipping</span><strong>{shipping ? money(shipping) : 'Complimentary'}</strong></div><div className="checkout-grand-total"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div><Link to="/shop" className="checkout-continue">CONTINUE SHOPPING ↗</Link></aside></div></div></div></main>;
}
