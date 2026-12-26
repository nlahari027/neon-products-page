import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { load, save } from "../lib/store";
import { detailed } from "../data/details";

const allEnquiries = () => [...load("neon-enquiries"), ...load("neon-trade-enquiries")].map((e) => ({
  ...e, label: e.subject || detailed.find((p) => p.id === e.productId)?.name || "Enquiry",
}));

export default function Dashboards() {
  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);
  useEffect(() => {
    const timer = setInterval(refresh, 2000);
    return () => clearInterval(timer);
  }, []);

  const enquiries = allEnquiries();
  const quotes = load("neon-quotes");
  const listings = load("neon-listings");
  const saved = detailed.filter((p) => load("neon-wishlist").includes(p.id));
  const history = load("neon-compare-history");
  const status = (e) => quotes.some((q) => q.date === e.date) ? "Quoted (demo)" : "Saved, not yet sent";

  function addListing(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    save("neon-listings", [...listings, { ...data, id: Date.now() }]);
    e.currentTarget.reset();
    refresh();
  }
  function quote(e, enquiry) {
    e.preventDefault();
    const price = new FormData(e.currentTarget).get("price");
    save("neon-quotes", [...quotes, { date: enquiry.date, label: enquiry.label, price }]);
    refresh();
  }
  const update = (id, stock) => { save("neon-listings", listings.map((l) => l.id === id ? { ...l, stock } : l)); refresh(); };
  const remove = (id) => { save("neon-listings", listings.filter((l) => l.id !== id)); refresh(); };

  return (
    <>
      <Reveal id="tracking">
        <h2>Enquiry tracking</h2>
        {enquiries.length === 0 ? <p>No enquiries yet.</p> : (
          <ul className="rows">{enquiries.map((e) => <li key={e.date}><span>{e.label}</span><strong>{status(e)}</strong></li>)}</ul>
        )}
      </Reveal>
      <Reveal id="buyer-dashboard">
        <h2>Buyer dashboard</h2>
        <div className="info-grid">
          <div className="info"><h3>Saved products</h3><p>{saved.map((p) => p.name).join(", ") || "None yet"}</p></div>
          <div className="info"><h3>Submitted enquiries</h3><p>{enquiries.length}</p></div>
          <div className="info"><h3>Received quotations</h3>{quotes.length ? quotes.map((q) => <p key={q.date}>{q.label}: USD {q.price}</p>) : <p>None yet</p>}</div>
          <div className="info"><h3>Comparison history</h3>{history.length ? history.map((h) => <p key={h}>{h}</p>) : <p>None yet</p>}</div>
        </div>
      </Reveal>
      <Reveal id="supplier-dashboard">
        <h2>Supplier dashboard</h2>
        <p className="filter">Demo view. Login and approval will come with the backend.</p>
        <form className="form-card" onSubmit={addListing}>
          <label>Product name<input name="name" required /></label>
          <label>Stock quantity<input name="stock" type="number" min="0" required /></label>
          <button className="btn solid">Add listing</button>
        </form>
        <ul className="rows">
          {listings.map((l) => (
            <li key={l.id}>
              <span><strong>{l.name}</strong> Pending approval</span>
              <label>Stock <input type="number" min="0" value={l.stock} onChange={(e) => update(l.id, e.target.value)} /></label>
              <button className="btn" onClick={() => remove(l.id)}>Remove</button>
            </li>
          ))}
        </ul>
        <h3>Buyer enquiries and quotations</h3>
        <ul className="rows">
          {enquiries.filter((x) => status(x) !== "Quoted (demo)").map((x) => (
            <li key={x.date}>
              <span>{x.label}</span>
              <form className="chips" onSubmit={(e) => quote(e, x)}>
                <input name="price" type="number" min="1" placeholder="Price in USD" aria-label="Quote price in USD" required />
                <button className="btn">Send demo quote</button>
              </form>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
