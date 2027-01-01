import { useEffect, useState } from "react";
import { load, save } from "./store";
import { toggleSaved } from "./saved";
import { detailed } from "../data/details";

const write = (list) => { save("neon-cart", list); window.dispatchEvent(new Event("neon-cart")); };
export const toast = (detail) => window.dispatchEvent(new CustomEvent("neon-toast", { detail }));
export const removeFromCart = (id) => write(load("neon-cart").filter((i) => i.id !== id));
export const setQty = (id, qty) => write(load("neon-cart").map((i) => (i.id === id ? { id, qty } : i)));
export function addToCart(id) {
  if (load("neon-wishlist").includes(id)) toggleSaved(id);
  if (!load("neon-cart").some((i) => i.id === id)) write([...load("neon-cart"), { id, qty: detailed[id - 1].moqNumber }]);
  toast("Added to cart");
}
export function useCart() {
  const [list, setList] = useState(() => load("neon-cart"));
  useEffect(() => {
    const sync = () => setList(load("neon-cart"));
    window.addEventListener("neon-cart", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("neon-cart", sync); window.removeEventListener("storage", sync); };
  }, []);
  return list.filter((i) => detailed[i.id - 1]);
}
