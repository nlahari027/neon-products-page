import { House, Globe, ShoppingCart, User, Menu } from "lucide-react";
import CountryPicker from "./CountryPicker";
import { LANGUAGES, currentLanguage, setLanguage } from "../lib/language";
import { useSaved } from "../lib/saved";
import "./Navbar.css";

export default function Navbar() {
  const saved = useSaved();

  return (
    <header>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <a href="#home" className="home" aria-label="Home" title="Home" onClick={() => window.scrollTo({ top: 0 })}><House size={22} /></a>
          <CountryPicker />
          <label className="locale">
            <Globe size={20} />
            <select className="notranslate" aria-label="Language" value={currentLanguage()} onChange={(e) => setLanguage(e.target.value)}>
              {LANGUAGES.map(([code, label]) => <option key={code} value={code}>{label}-INR</option>)}
            </select>
          </label>
          <a href="#/saved" className="cart" aria-label="Saved products"><ShoppingCart size={21} />{saved.length > 0 && <b className="badge notranslate" key={saved.length}>{saved.length}</b>}</a>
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
