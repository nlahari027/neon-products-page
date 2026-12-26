import { useRef, useState } from "react";
import { Camera, FileText, Search, X, Sparkles } from "lucide-react";
import useTypewriter from "./useTypewriter";
import "./Hero.css";

const TABS = ["Products", "Manufacturers", "Worldwide"];
const SUGGESTIONS = ["Industrial machinery", "Basmati rice", "Solar panels", "Cotton garments", "Shipping containers"];
const WORDS = ["Shipping", "Basmati rice", "Solar panels", "CNC machines", "Cotton T-shirts", "Aluminium ingots"];

function loadRecent() {
  try { return JSON.parse(localStorage.getItem("neon-recent")) || []; }
  catch { return []; }
}

export default function Hero() {
  const [tab, setTab] = useState("Products");
  const [aiMode, setAiMode] = useState(false);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState(loadRecent);
  const [status, setStatus] = useState("");
  const imageInput = useRef(null);
  const fileInput = useRef(null);
  const typed = useTypewriter(WORDS);

  function runSearch(text) {
    const term = text.trim();
    if (!term) return setStatus("Type a product, category or keyword to search.");
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
    setRecent(next);
    try { localStorage.setItem("neon-recent", JSON.stringify(next)); } catch { /* storage unavailable */ }
    setQuery(term);
    setOpen(false);
    setStatus(`Searching ${tab.toLowerCase()} for “${term}”${aiMode ? " with AI Mode" : ""}`);
  }

  function pickFile(e) {
    const file = e.target.files[0];
    if (file) setStatus(`Selected file: ${file.name}`);
    e.target.value = "";
  }

  const matches = query
    ? SUGGESTIONS.filter((s) => s.toLowerCase().includes(query.toLowerCase()))
    : [...new Set([...recent, ...SUGGESTIONS])].slice(0, 6);

  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="tabs">
          <button className={`ai ${aiMode ? "on" : ""}`} aria-pressed={aiMode} onClick={() => setAiMode(!aiMode)}>
            AI Mode <sup><Sparkles size={12} /> AI</sup>
          </button>
          {TABS.map((t) => (
            <button key={t} className={tab === t ? "tab active" : "tab"} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        <form
          className="searchbox"
          onSubmit={(e) => { e.preventDefault(); runSearch(query); }}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
        >
          <div className="search-row">
            <input
              value={query}
              placeholder={typed}
              aria-label="Search products"
              onFocus={() => setOpen(true)}
              onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
              onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            />
            <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setStatus(""); }}><X size={20} /></button>
          </div>

          <div className="search-actions">
            <button type="button" onClick={() => imageInput.current.click()}><Camera size={19} /> Image Search</button>
            <button type="button" className="with-file" onClick={() => fileInput.current.click()}><FileText size={19} /> Search with File</button>
            <button type="submit" className="search-btn"><Search size={20} /> Search</button>
          </div>
          <input ref={imageInput} type="file" accept="image/*" hidden onChange={pickFile} />
          <input ref={fileInput} type="file" accept=".pdf,.doc,.docx,.txt" hidden onChange={pickFile} />

          {open && matches.length > 0 && (
            <ul className="suggestions">
              {matches.map((m) => (
                <li key={m}>
                  <button type="button" onClick={() => runSearch(m)}>
                    {m} {recent.includes(m) && <small>Recent</small>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </form>
        <p className="status" role="status">{status}</p>

        <h1>Discover products from suppliers worldwide</h1>
        <p className="lead">Source, compare and enquire across export and import categories.</p>
        <div className="ctas">
          <a href="#categories" className="cta solid">Explore Products</a>
          <a href="#rfq" className="cta">Request a Quote</a>
        </div>
      </div>
    </section>
  );
}
