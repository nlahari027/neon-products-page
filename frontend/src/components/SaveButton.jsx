import { Heart, ShoppingCart } from "lucide-react";
import { addToCart, useCart } from "../lib/cart";
import { toggleSaved, useSaved } from "../lib/saved";

export default function SaveButton({ id }) {
  const on = useSaved().includes(id);
  const inCart = useCart().some((i) => i.id === id);
  return (
    <div className="buy">
      <button type="button" className="btn add" data-fx={inCart ? undefined : "cart"} onClick={() => (inCart ? (window.location.hash = "#/cart") : addToCart(id))}>
        <ShoppingCart size={16} /> <span>{inCart ? "View cart" : "Add to cart"}</span>
      </button>
      <button type="button" className={on ? "btn save on" : "btn save"} data-fx={on ? undefined : "save"} aria-pressed={on} onClick={() => toggleSaved(id)}>
        <Heart size={16} fill={on ? "currentColor" : "none"} /> <span>{on ? "Saved" : "Save for later"}</span>
      </button>
    </div>
  );
}
