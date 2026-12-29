import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import Reveal from "./Reveal";
import EnquiryModal from "./EnquiryModal";
import { detailed } from "../data/details";
import Gallery from "./Gallery";
import { hsCodes } from "../data/business";
import "./Explorer.css";

const unique = (key) => [...new Set(detailed.map((p) => p[key]))];
const empty = { category: "", subcategory: "", origin: "", supplierCountry: "", availability: "", status: "", price: "", moq: "", spec: "" };

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

const Facts = ({ rows }) => (
  <dl className="facts">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);

export default function Explorer() {
  const [filters, setFilters] = useState(empty);
  const [sort, setSort] = useState("name");
  const [id, setId] = useState(1);
  const [compare, setCompare] = useState([]);
  const [wish, setWish] = useState(() => load("neon-wishlist"));
  const [recent, setRecent] = useState(() => load("neon-recent-products"));
  const [subject, setSubject] = useState(null);

  const remember = (productId) => setRecent((old) => {
    const next = [productId, ...old.filter((x) => x !== productId)].slice(0, 6);
    save("neon-recent-products", next);
    return next;
  });
  useEffect(() => {
    const listen = (e) => { setId(e.detail); remember(e.detail); };
    window.addEventListener("neon-viewed", listen);
    return () => window.removeEventListener("neon-viewed", listen);
  }, []);

  useEffect(() => {
    if (compare.length < 2) return;
    const entry = detailed.filter((p) => compare.includes(p.id)).map((p) => p.name).join(" vs ");
    save("neon-compare-history", [entry, ...load("neon-compare-history").filter((h) => h !== entry)].slice(0, 5));
  }, [compare]);

  const toggleWish = (productId) => {
    const next = wish.includes(productId) ? wish.filter((x) => x !== productId) : [...wish, productId];
    setWish(next); save("neon-wishlist", next);
  };
  const preview = (productId) => {
    setId(productId); remember(productId);
    document.getElementById("preview").scrollIntoView();
  };

  const f = filters;
  const results = detailed.filter((p) =>
    (!f.category || p.category === f.category) && (!f.subcategory || p.subcategory === f.subcategory) &&
    (!f.origin || p.origin === f.origin) && (!f.supplierCountry || p.origin === f.supplierCountry) &&
    (!f.availability || p.availability === f.availability) && f.status !== "Verified" &&
    (!f.price || (p.price !== null && p.price <= Number(f.price))) && (!f.moq || p.moqNumber <= Number(f.moq)) &&
    `${p.spec} ${p.material}`.toLowerCase().includes(f.spec.toLowerCase()))
    .sort((a, b) => sort === "moq" ? a.moqNumber - b.moqNumber : sort === "price" ? (a.price ?? 1e9) - (b.price ?? 1e9) : a.name.localeCompare(b.name));

  const set = (key) => (e) => setFilters({ ...f, [key]: e.target.value });
  const select = (key, label, options) => (
    <label key={key}>{label}
      <select value={f[key]} onChange={set(key)}>
        <option value="">All</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
  const input = (key, label, type) => (
    <label key={key}>{label}<input type={type} min="0" value={f[key]} onChange={set(key)} /></label>
  );

  const p = detailed.find((x) => x.id === id);
  const compared = detailed.filter((x) => compare.includes(x.id));
  const saved = detailed.filter((x) => wish.includes(x.id));
  const compareRows = [["Specifications", "spec"], ["Material", "material"], ["Grade", null], ["Origin", "origin"], ["MOQ", "moq"], ["Packaging", "packaging"], ["Supplier", "supplier"], ["Availability", "availability"], ["Lead time (days)", "lead"], ["HS heading", "hs"], ["Delivery terms", "terms"]];

  return (
    <>
      <Reveal id="filters">
        <h2>Advanced product filters</h2>
        <div className="filters">
          {select("category", "Category", unique("category"))}
          {select("subcategory", "Subcategory", unique("subcategory"))}
          {select("origin", "Country of origin", unique("origin"))}
          {select("supplierCountry", "Supplier country", unique("origin"))}
          {select("availability", "Availability", unique("availability"))}
          {select("status", "Supplier status", ["Verified", "Not verified"])}
          {input("price", "Max price (USD)", "number")}
          {input("moq", "Max MOQ", "number")}
          {input("spec", "Specification or material", "text")}
          <label>Sort by<select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name">Name</option><option value="price">Lowest price</option><option value="moq">Lowest MOQ</option>
          </select></label>
          <button className="btn" onClick={() => setFilters(empty)}>Clear filters</button>
        </div>
        <p className="filter">{results.length} products. Prices are indicative, not quotations.</p>
        <ul className="results">
          {results.map((x) => (
            <li key={x.id}>
              <img className="thumb" src={x.image} alt={x.name} loading="lazy" />
              <span className="meta"><span>{x.origin}</span><span>MOQ {x.moq}</span><span>{x.availability}</span></span>
              <span><strong>{x.name}</strong><br />{x.price === null ? "Price on request" : `Indicative USD ${x.price}`}</span>
              <label><input type="checkbox" checked={compare.includes(x.id)} disabled={!compare.includes(x.id) && compare.length === 4}
                onChange={() => setCompare(compare.includes(x.id) ? compare.filter((c) => c !== x.id) : [...compare, x.id])} /> Compare</label>
              <button className="btn" onClick={() => preview(x.id)}>Preview</button>
              <button className="heart" aria-label={`Save ${x.name}`} aria-pressed={wish.includes(x.id)} onClick={() => toggleWish(x.id)}>
                <Heart size={20} fill={wish.includes(x.id) ? "currentColor" : "none"} />
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal id="compare">
        <h2>Product comparison</h2>
        {compared.length < 2 ? <p>Tick “Compare” on two to four products above.</p> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Detail</th>{compared.map((x) => <th key={x.id}><img src={x.image} alt="" />{x.name}</th>)}</tr></thead>
              <tbody>{compareRows.map(([label, key]) => (
                <tr key={label}><th>{label}</th>{compared.map((x) => <td key={x.id}>{key === "hs" ? hsCodes[x.id - 1][1] : key === "terms" ? "Incoterms 2020, agreed per quotation" : key ? x[key] : "On request"}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Reveal>

      <Reveal id="preview">
        <h2>Product details preview</h2>
        <div className="preview" key={p.id}>
          <Gallery key={p.id} product={p} />
          <div>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <Facts rows={[["Specifications", p.spec], ["Origin", p.origin], ["Supplier", p.supplier], ["Packaging", p.packaging], ["Availability", p.availability]]} />
            <button className="btn solid" onClick={() => setSubject(`Quotation for ${p.name}`)}>Request quotation</button>
          </div>
        </div>
      </Reveal>

      <Reveal id="specifications">
        <h2>Product specifications</h2>
        <Facts rows={[["Dimensions", "On request"], ["Weight (unit or pack)", p.weight], ["Material", p.material], ["Grade", "On request"], ["Capacity or rating", p.spec], ["Model number", p.model], ["Packaging type", p.packaging], ["Technical standards", "Confirm with supplier"]]} />
      </Reveal>

      <Reveal id="certifications">
        <h2>Certifications & compliance</h2>
        <Facts rows={[["Quality certificates", "Not yet submitted"], ["Test reports", "Not yet submitted"], ["Safety standards", "Confirm with supplier"], ["Country compliance", "Depends on destination market"]]} />
        <button className="btn" onClick={() => setSubject(`Documents for ${p.name}`)}>Request supporting documents</button>
      </Reveal>

      <Reveal id="moq">
        <h2>Minimum order quantity</h2>
        <Facts rows={[["Minimum order", p.moq], ["Bulk purchase", "Available on enquiry"], ["Order requirement", "At or above the minimum order"]]} />
        <button className="btn" onClick={() => setSubject(`Custom quantity of ${p.name}`)}>Ask for a custom quantity</button>
      </Reveal>

      <Reveal id="packaging">
        <h2>Packaging & customization</h2>
        <Facts rows={[["Packaging type", p.packaging], ["Bulk packaging", "Confirmed in quotation"], ["Private labelling", "Ask the supplier"], ["Product customization", "Ask the supplier"], ["Pack weight and dimensions", `${p.weight}, dimensions on request`]]} />
        <button className="btn" onClick={() => setSubject(`Customization of ${p.name}`)}>Ask about customization</button>
      </Reveal>

      <Reveal id="availability">
        <h2>Product availability</h2>
        <Facts rows={[["Status", p.availability], ["Production lead time", `About ${p.lead} days`], ["Estimated dispatch", "Confirmed after order"]]} />
      </Reveal>

      <Reveal id="wishlist">
        <h2>Wishlist</h2>
        {saved.length === 0 ? <p>Tap a heart in the filter results to save a product.</p> : (
          <>
            <ul className="results">{saved.map((x) => (
              <li key={x.id}><strong>{x.name}</strong><button className="btn" onClick={() => preview(x.id)}>Preview</button><button className="btn" onClick={() => toggleWish(x.id)}>Remove</button></li>
            ))}</ul>
            <button className="btn solid" onClick={() => setSubject(saved.map((x) => x.name).join(", "))}>Enquire about saved products</button>
          </>
        )}
      </Reveal>

      <Reveal id="recent">
        <h2>Recently viewed</h2>
        {recent.length === 0 ? <p>Products you preview will appear here.</p> : (
          <div className="chips">{recent.map((r) => <button key={r} className="btn" onClick={() => preview(r)}>{detailed[r - 1].name}</button>)}</div>
        )}
      </Reveal>

      {subject && <EnquiryModal key={subject} subject={subject} onClose={() => setSubject(null)} />}
    </>
  );
}
