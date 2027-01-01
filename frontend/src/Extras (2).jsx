import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export default function ProductModal({ product, mode, onClose, onQuote, onSubmit }) {
  const ref = useRef(null);
  const [sent, setSent] = useState(false);

  useEffect(() => { ref.current.showModal(); }, []);
  useEffect(() => {
    if (mode === "view") window.dispatchEvent(new CustomEvent("neon-viewed", { detail: product.id }));
  }, [mode, product.id]);

  function submit(e) {
    e.preventDefault();
    onSubmit(product, Object.fromEntries(new FormData(e.currentTarget)));
    setSent(true);
  }

  return (
    <dialog ref={ref} className="modal" onClose={onClose}>
      <button className="close" aria-label="Close" onClick={onClose}><X /></button>
      <h2>{product.name}</h2>
      {mode === "view" ? (
        <>
          <p>{product.description}</p>
          <p>Category: {product.category}</p>
          <p>Specifications: {product.spec}</p>
          <p>Origin: {product.origin}. Supplier: {product.supplier}. MOQ: {product.moq}.</p>
          <p>Listed on {product.listed}</p>
          <button className="btn solid" onClick={() => onQuote(product)}>Request a Quote</button>
        </>
      ) : sent ? (
        <p role="status">Your quote request is saved on this device. It will reach suppliers once the backend is connected.</p>
      ) : (
        <form onSubmit={submit}>
          <label>Your name<input name="name" required minLength={2} /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Quantity<input name="quantity" type="number" min="1" required /></label>
          <label>Destination country<input name="country" required /></label>
          <button className="btn solid">Send request</button>
        </form>
      )}
    </dialog>
  );
}
