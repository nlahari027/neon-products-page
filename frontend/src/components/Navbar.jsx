import { useState } from "react";
import { House, Globe, ShoppingCart, User, Menu } from "lucide-react";
import CountryPicker from "./CountryPicker";
import { LANGUAGES, currentLanguage, setLanguage } from "../lib/language";
import { useCart } from "../lib/cart";
import "./Navbar.css";

export default function Navbar() {
  const cart = useCart();
  const [lang, setLang] = useState(currentLanguage);

  return (
    <header>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <a href="#home" className="home" aria-label="Home" title="Home" onClick={() => window.scrollTo({ top: 0 })}><House size={22} /></a>
          <CountryPicker />
          <label className="locale">
            <Globe size={20} />
            <select className="notranslate" aria-label="Language" value={lang} onChange={(e) => { setLang(e.target.value); setLanguage(e.target.value); }}>
              {LANGUAGES.map(([code, label]) => <option key={code} value={code}>{label}-INR</option>)}
            </select>
          </label>
          <a href="#/cart" className="cart" aria-label="Cart"><ShoppingCart size={21} />{cart.length > 0 && <b className="badge notranslate" key={cart.length}>{cart.length}</b>}</a>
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
