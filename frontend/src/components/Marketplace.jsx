import { useState } from "react";
import Reveal from "./Reveal";
import ProductCard from "./ProductCard";
import { categories, products } from "../data/catalog";
import "./Marketplace.css";

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

export default function Marketplace() {
  const [category, setCategory] = useState("");
  const [views, setViews] = useState(() => load("neon-views", {}));
  
  const [lastId, setLastId] = useState(() => load("neon-last", null));

  const view = (product) => {
    const next = { ...views, [product.id]: (views[product.id] || 0) + 1 };
    setViews(next); save("neon-views", next);
    setLastId(product.id); save("neon-last", product.id);
    window.location.hash = `#/product/${product.id}`;
  };
  const quote = (product) => { window.location.hash = `#/quote/${product.id}`; };
  const asked = (p) => load("neon-trade-enquiries", []).filter((e) => e.subject === `Quotation: ${p.name}`).length;
  const seen = (p) => views[p.id] || 0;
  const score = (p) => seen(p) + asked(p) * 3;
  const active = products.filter((p) => score(p) > 0).sort((a, b) => score(b) - score(a));
  const last = products.find((p) => p.id === lastId);
  const viewedCats = new Set(active.map((p) => p.category));
  const popularCats = [...viewedCats].slice(0, 5);
  const newest = [...products].sort((a, b) => b.listed.localeCompare(a.listed)).slice(0, 4);
  const recommended = [
    ...products.filter((p) => last && p.id !== last.id && (p.origin === last.origin || p.category === last.category)),
    ...products.filter((p) => p.id !== lastId),
  ].filter((p, i, all) => all.indexOf(p) === i).slice(0, 4);

  const grid = (list, note) => (
    <div className="grid">
      {list.map((p) => <ProductCard key={p.id} product={p} note={note?.(p)} onView={view} onQuote={quote} />)}
    </div>
  );
  const pick = (name) => {
    window.location.hash = `#/category/${categories.findIndex((c) => c.name === name)}`;
  };

  return (
    <>
      <Reveal id="categories">
        <h2>Product categories</h2>
        <div className="cats">
          {categories.map(({ name, Icon }) => (
            <button key={name} className={name === category ? "cat on" : "cat"} aria-pressed={name === category} onClick={() => pick(name)}>
              <Icon size={28} /> <span>{name}</span>
            </button>
          ))}
        </div>
      </Reveal>
      <Reveal id="featured">
        <h2>Featured products</h2>
        {category && <p className="filter">{category} <button className="btn" onClick={() => setCategory("")}>Show all</button></p>}
        {grid(category ? products.filter((p) => p.category === category) : products.slice(0, 4))}
      </Reveal>
      <Reveal id="popular">
        <h2>Popular products</h2>
        {active.length ? grid(active.slice(0, 4), (p) => `${seen(p)} views, ${asked(p)} enquiries`)
          : <p>View or enquire about a product and it will appear here.</p>}
        <p className="filter">Discover next: {recommended.slice(0, 3).map((p) => <button key={p.id} className="btn" onClick={() => view(p)}>{p.name}</button>)}</p>
        {popularCats.length > 0 && <p className="filter">Popular categories: {popularCats.map((c) => <button key={c} className="btn" onClick={() => pick(c)}>{c}</button>)}</p>}
      </Reveal>
      <Reveal id="trending">
        <h2>Trending products</h2>
        {active.length ? grid(active.slice(0, 4), (p) => `Trending in ${p.category}`)
          : <p>Trends are based on activity on this device. There is none yet.</p>}
      </Reveal>
      <Reveal id="new">
        <h2>New arrivals</h2>
        {grid(newest, (p) => `Listed on ${p.listed} by ${p.supplier}`)}
      </Reveal>
      <Reveal id="recommended">
        <h2>Recommended products</h2>
        <p className="filter">{last ? `Because you viewed ${last.name}` : "A starting selection for you"}</p>
        {grid(recommended)}
      </Reveal>
    </>
  );
}
