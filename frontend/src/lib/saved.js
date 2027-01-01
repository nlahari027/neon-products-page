import { useEffect, useState } from "react";
import { load, save } from "./store";

export function toggleSaved(id) {
  const list = load("neon-wishlist");
  const had = list.includes(id);
  save("neon-wishlist", had ? list.filter((x) => x !== id) : [...list, id]);
  if (!had) {
    save("neon-cart", load("neon-cart").filter((i) => i.id !== id));
    window.dispatchEvent(new Event("neon-cart"));
  }
  window.dispatchEvent(new Event("neon-saved"));
  window.dispatchEvent(new CustomEvent("neon-toast", { detail: had ? "Removed from your saved list" : "Saved for later" }));
}

export function useSaved() {
  const [list, setList] = useState(() => load("neon-wishlist"));
  useEffect(() => {
    const sync = () => setList(load("neon-wishlist"));
    window.addEventListener("neon-saved", sync);
    return () => window.removeEventListener("neon-saved", sync);
  }, []);
  return list;
}
