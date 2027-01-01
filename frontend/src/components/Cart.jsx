import { useState } from "react";
import { detailed } from "../data/details";
import { addToCart, removeFromCart, setQty, useCart } from "../lib/cart";
import { toggleSaved, useSaved } from "../lib/saved";

function Quantity({ item, min }) {
  const [value, setValue] = useState(String(item.qty));
  const valid = Number.isInteger(Number(value)) && Number(value) >= min;
  return (
    <label>Quantity
      <input type="number" min={min} value={value} aria-invalid={!valid}
        onChange={(e) => { setValue(e.target.value); const n = Number(e.target.value); if (Number.isInteger(n) && n >= min) setQty(item.id, n); }} />
      {!valid && <span className="error">Enter a whole number, at least {min}.</span>}
    </label>
  );
}

function Row({ p, children }) {
  return (
    <li className="cart-row">
      <img src={p.image} alt={p.name} />
      <div><a href={`#/product/${p.id}`}><strong>{p.name}</strong></a><p>{p.origin}, MOQ {p.moq}</p></div>
      {children}
    </li>
  );
}

export default function Cart() {
  const cart = useCart();
  const saved = useSaved().map((id) => detailed[id - 1]).filter(Boolean);
  return (
    <>
      {!cart.length && <p>Your cart is empty. <a href="#featured">Browse products</a></p>}
      <ul className="cart-list">{cart.map((item) => {
        const p = detailed[item.id - 1];
        return (
          <Row p={p} key={p.id}>
            <Quantity item={item} min={p.moqNumber} />
            <a className="btn solid" href={`#/quote/${p.id}`}>Request a Quote</a>
            <button className="btn" onClick={() => toggleSaved(p.id)}>Save for later</button>
            <button className="btn" onClick={() => removeFromCart(p.id)}>Remove</button>
          </Row>
        );
      })}</ul>
      <h2>Saved for later ({saved.length})</h2>
      {!saved.length && <p>Nothing saved yet.</p>}
      <ul className="cart-list">{saved.map((p) => (
        <Row p={p} key={p.id}>
          <button className="btn solid" onClick={() => addToCart(p.id)}>Move to cart</button>
          <button className="btn" onClick={() => toggleSaved(p.id)}>Remove</button>
        </Row>
      ))}</ul>
    </>
  );
}
