import { useEffect, useRef, useState } from "react";
import { Camera, FileText, Search, X, Sparkles } from "lucide-react";
import { products } from "../data/catalog";
import { currentLanguage } from "../lib/language";
import useTypewriter from "./useTypewriter";
import readDocument from "../lib/readDocument";
import "./Hero.css";

const COPY = ["Discover products from suppliers worldwide", "Source, compare and enquire across export and import categories.", "Explore Products", "Request a Quote"];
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
  const [title, lead, explore, request] = COPY;
  const [lang, setLang] = useState(currentLanguage);
  useEffect(() => {
    const change = () => setLang(currentLanguage());
    window.addEventListener("neon-lang", change);
    return () => window.removeEventListener("neon-lang", change);
  }, []);
  const imageInput = useRef(null);
  const fileInput = useRef(null);
  const typed = useTypewriter(WORDS);

  function runSearch(text) {
    const term = text.trim();
    if (!term) return setStatus("Type a product, category or keyword to search.");
    if (term.length < 2) return setStatus("Enter at least 2 characters.");
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
    setRecent(next);
    try { localStorage.setItem("neon-recent", JSON.stringify(next)); } catch { /* storage unavailable */ }
    setQuery(term);
    setOpen(false);
    window.dispatchEvent(new CustomEvent("neon-search", { detail: term }));
    setStatus(`Searching ${tab.toLowerCase()} for “${term}”${aiMode ? " with AI Mode" : ""}`);
  }

  function pickFile(e) {
    const file = e.target.files[0];
    if (file && (!file.size || file.size > 5 * 1024 * 1024)) {
      setStatus("Choose a file that is not empty and is under 5 MB.");
    } else if (file?.type.startsWith("image/")) {
      window.dispatchEvent(new CustomEvent("neon-image", { detail: file }));
    } else if (file) {
      setStatus(`Reading ${file.name}…`);
      readDocument(file)
        .then((text) => {
          if (!text.trim()) return setStatus("No readable text was found in this file.");
          setStatus(`Showing matches for ${file.name}`);
          window.dispatchEvent(new CustomEvent("neon-search", { detail: text.slice(0, 2000) }));
        })
        .catch(() => setStatus("Could not read this file. Use a PDF, DOCX or TXT file."));
    }
    e.target.value = "";
  }

  const matches = query
    ? SUGGESTIONS.filter((s) => s.toLowerCase().includes(query.toLowerCase()))
    : [...new Set([...recent, ...SUGGESTIONS])].slice(0, 6);

  const term = query.trim().toLowerCase();
  const live = term ? products.filter((p) => `${p.name} ${p.category} ${p.spec}`.toLowerCase().includes(term)).slice(0, 5) : [];

  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="tabs">
          <button className={`ai ${aiMode ? "on" : ""}`} aria-pressed={aiMode} onClick={() => setAiMode(!aiMode)}>
            AI Mode <sup><Sparkles size={12} /> AI</sup>
          </button>
          {TABS.map((t) => (
            <button key={t} className={tab === t ? "tab active" : "tab"} onClick={() => {
              setTab(t);
              if (t === "Manufacturers") window.location.hash = "suppliers";
              if (t === "Worldwide") window.location.hash = "worldwide";
            }}>{t}</button>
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
              placeholder={lang === "en" ? typed : "Search products"}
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
          <input ref={fileInput} type="file" accept=".pdf,.docx,.txt" hidden onChange={pickFile} />

          {open && matches.length + live.length > 0 && (
            <ul className="suggestions">
              {live.map((p) => (
                <li key={p.id}>
                  <button type="button" className="live" onClick={() => { setOpen(false); window.location.hash = `#/product/${p.id}`; }}>
                    <img src={p.image} alt="" /> <span>{p.name}<small>{p.origin}</small></span>
                  </button>
                </li>
              ))}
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

        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="ctas">
          <a href="#categories" className="cta solid">{explore}</a>
          <a href="#/quote" className="cta">{request}</a>
        </div>
      </div>
    </section>
  );
}
