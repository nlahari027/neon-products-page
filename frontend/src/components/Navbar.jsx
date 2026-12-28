import { useState } from "react";
import { House, Globe, ShoppingCart, User, Menu } from "lucide-react";
import CountryPicker from "./CountryPicker";
import "./Navbar.css";

export default function Navbar() {
  const [locale, setLocale] = useState("English-INR");

  return (
    <header>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <a href="#home" className="home" aria-label="Home" title="Home" onClick={() => window.scrollTo({ top: 0 })}><House size={22} /></a>
          <CountryPicker />
          <label className="locale">
            <Globe size={20} />
            <select aria-label="Language and currency" value={locale} onChange={(e) => {
              setLocale(e.target.value);
              window.dispatchEvent(new CustomEvent("neon-lang", { detail: e.target.value.split("-")[0] }));
            }}>
              {["English-INR", "English-USD", "Hindi-INR"].map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
          <a href="#/saved" className="cart" aria-label="Saved products"><ShoppingCart size={21} /></a>
          <a href="#/signin" className="signin"><User size={20} /> Sign In</a>
          <a href="#/register" className="create">Create account</a>
        </div>
      </div>
      <nav className="subnav">
        <div className="wrap subnav-inner">
          <div className="subnav-group left">
            <a href="#/categories"><Menu size={18} /> All categories</a>
            <a href="#/manufacturers">Verified manufacturers</a>
            <a href="#/dropshipping">Dropshipping</a>
          </div>
          <div className="subnav-group">
            <a href="#/about">About Neon</a>
            <a href="#/help">Help Center</a>
            <a href="#/quote">Get Quote</a>
            <a href="#/sell">Sell on Neon</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
