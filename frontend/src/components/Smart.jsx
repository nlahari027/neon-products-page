import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { detailed } from "../data/details";
import { match } from "../lib/store";
import "./Smart.css";

const Results = ({ list, empty }) => list.length === 0 ? <p className="filter">{empty}</p> : (
  <div className="info-grid">
    {list.slice(0, 4).map((p) => (
      <div className="info" key={p.id}><h3>{p.name}</h3><p>{p.supplier}, {p.origin}</p><p>Matched: {p.hits.join(", ")}</p></div>
    ))}
  </div>
);

export default function Smart() {
  const [query, setQuery] = useState("");
  const [need, setNeed] = useState("");
  const [place, setPlace] = useState("");
  const [preview, setPreview] = useState("");
  const [labels, setLabels] = useState("");
  const [imageState, setImageState] = useState("Choose a clear photo of one product.");
  const [currency, setCurrency] = useState("USD");
  const [rates, setRates] = useState({ USD: 1 });
  const [rateNote, setRateNote] = useState("Loading exchange rates…");
  const [sheet, setSheet] = useState(1);

  async function identify(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url); setLabels(""); setImageState("Analysing image…");
    try {
      await import("@tensorflow/tfjs");
      const mobilenet = await import("@tensorflow-models/mobilenet");
      const image = new Image();
      image.src = url;
      await image.decode();
      const model = await mobilenet.load();
      const found = await model.classify(image);
      const names = found.map((f) => f.className).join(", ");
      setLabels(names);
      setImageState(`The image looks like: ${names}`);
    } catch {
      setImageState("Image analysis failed. Check your connection and try again.");
    }
  }

  useEffect(() => {
    const go = () => document.getElementById("ai-discovery").scrollIntoView();
    const onSearch = (e) => { setQuery(e.detail); go(); };
    const onImage = (e) => { identify(e.detail); document.getElementById("image-search").scrollIntoView(); };
    window.addEventListener("neon-search", onSearch);
    window.addEventListener("neon-image", onImage);
    fetch("https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR,EUR,GBP")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((d) => { setRates({ USD: 1, ...d.rates }); setRateNote(`Reference rates dated ${d.date}.`); })
      .catch(() => setRateNote("Live rates are unavailable, so only USD is shown."));
    return () => {
      window.removeEventListener("neon-search", onSearch);
      window.removeEventListener("neon-image", onImage);
    };
  }, []);

  const suppliers = match(need, detailed).filter((p) => !place || p.origin === place);
  const item = detailed[sheet - 1];

  function download() {
    const body = [item.name, `Model: ${item.model}`, `Category: ${item.category}`, `Specification: ${item.spec}`, `Material: ${item.material}`, `Origin: ${item.origin}`, `MOQ: ${item.moq}`, `Packaging: ${item.packaging}`, "Sample data. Not a quotation."].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([body], { type: "text/plain" }));
    link.download = `${item.model}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <>
      <Reveal id="ai-discovery">
        <h2>AI product discovery</h2>
        <input className="hs-search" aria-label="Describe a product" placeholder="Describe what you need" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Results list={match(query, detailed)} empty="Try “cotton”, “solar” or “steel bottles”." />
        <p className="filter">Suggestions use keyword matching on the catalogue.</p>
      </Reveal>

      <Reveal id="image-search">
        <h2>Image-based product search</h2>
        <input type="file" accept="image/*" aria-label="Upload product image" onChange={(e) => identify(e.target.files[0])} />
        {preview && <img className="shot" src={preview} alt="Your upload" />}
        <p className="filter" role="status">{imageState}</p>
        {labels && <Results list={match(labels, detailed)} empty="No similar product found in the catalogue." />}
      </Reveal>

      <Reveal id="ai-matching">
        <h2>AI product matching</h2>
        <textarea className="need" rows="3" aria-label="Buyer requirements" placeholder="Example: ceramic tiles, matte, from India" value={need} onChange={(e) => setNeed(e.target.value)} />
        <Results list={match(need, detailed)} empty="Enter your requirements to see matches." />
      </Reveal>

      <Reveal id="supplier-matching">
        <h2>Smart supplier matching</h2>
        <p className="filter">Uses the requirements above, narrowed by sourcing location.</p>
        <select className="hs-search" aria-label="Sourcing location" value={place} onChange={(e) => setPlace(e.target.value)}>
          <option value="">Any country</option>
          {[...new Set(detailed.map((p) => p.origin))].map((c) => <option key={c}>{c}</option>)}
        </select>
        <Results list={suppliers} empty="No supplier matches yet." />
      </Reveal>

      <Reveal id="datasheets">
        <h2>Product data sheets</h2>
        <div className="chips">
          <select className="hs-search" aria-label="Product" value={sheet} onChange={(e) => setSheet(Number(e.target.value))}>
            {detailed.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <button className="btn solid" onClick={download}>Download data sheet</button>
        </div>
      </Reveal>

      <Reveal id="currency">
        <h2>Multi-currency prices</h2>
        <select className="hs-search" aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
          {Object.keys(rates).map((c) => <option key={c}>{c}</option>)}
        </select>
        <div className="info-grid">
          {detailed.filter((p) => p.price !== null).map((p) => (
            <div className="info" key={p.id}><h3>{p.name}</h3><p>Indicative {currency} {(p.price * (rates[currency] || 1)).toFixed(2)}</p></div>
          ))}
        </div>
        <p className="filter">{rateNote} Prices are samples, not confirmed quotations.</p>
      </Reveal>

      <Reveal id="language">
        <h2>Language support</h2>
        <div className="chips">
          {[["English", "English"], ["Hindi", "हिन्दी"], ["Telugu", "తెలుగు"]].map(([key, label]) => (
            <button className="btn" key={key} onClick={() => { window.dispatchEvent(new CustomEvent("neon-lang", { detail: key })); window.scrollTo({ top: 0 }); }}>{label}</button>
          ))}
        </div>
      </Reveal>
    </>
  );
}
