import { useState } from "react";
import { Globe, ShoppingCart, User, Menu } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [country, setCountry] = useState("IN");
  const [locale, setLocale] = useState("English-INR");

  return (
    <header>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <label className="deliver">
            <span>Deliver to:</span>
            <span className="deliver-row">
              {country === "IN" && <i className="flag-in" aria-hidden="true" />}
              <select value={country} onChange={(e) => setCountry(e.target.value)}>
                {["IN", "US", "AE", "GB", "DE"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </span>
          </label>
          <label className="locale">
            <Globe size={20} />
            <select aria-label="Language and currency" value={locale} onChange={(e) => {
              setLocale(e.target.value);
              window.dispatchEvent(new CustomEvent("neon-lang", { detail: e.target.value.split("-")[0] }));
            }}>
              {["English-INR", "English-USD", "Hindi-INR"].map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
          <a href="#wishlist" className="cart" aria-label="Saved products"><ShoppingCart size={21} /></a>
          <a href="#buyer" className="signin"><User size={20} /> Sign In</a>
          <a href="#buyer" className="create">Create account</a>
        </div>
      </div>
      <nav className="subnav">
        <div className="wrap subnav-inner">
          <div className="subnav-group left">
            <a href="#categories"><Menu size={18} /> All categories</a>
            <a href="#suppliers">Verified manufacturers</a>
            <a href="#dropshipping">Dropshipping</a>
          </div>
          <div className="subnav-group">
            <a href="#about">About Neon</a>
            <a href="#faq">Help Center</a>
            <a href="#rfq">Get Quote</a>
            <a href="#sell">Sell on Neon</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
