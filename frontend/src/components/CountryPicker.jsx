import { useState } from "react";
import { ChevronDown } from "lucide-react";

const box = (children) => <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">{children}</svg>;
const bands = (a, b, c) => <><rect width="30" height="20" fill={b} /><rect width="30" height="6.67" fill={a} /><rect y="13.33" width="30" height="6.67" fill={c} /></>;

const FLAGS = {
  IN: box(<>{bands("#ff9933", "#fff", "#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" /></>),
  US: box(<><rect width="30" height="20" fill="#b22234" /><path d="M0 4.5h30M0 10h30M0 15.5h30" stroke="#fff" strokeWidth="2.5" /><rect width="14" height="10" fill="#3c3b6e" /></>),
  AE: box(<>{bands("#00732f", "#fff", "#000")}<rect width="8" height="20" fill="#f00" /></>),
  GB: box(<><rect width="30" height="20" fill="#012169" /><path d="M0 0l30 20M30 0L0 20" stroke="#fff" strokeWidth="4" /><path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="7" /><path d="M15 0v20M0 10h30" stroke="#c8102e" strokeWidth="4" /></>),
  DE: box(bands("#000", "#dd0000", "#ffce00")),
  CN: box(<><rect width="30" height="20" fill="#de2910" /><path d="M6 2l1.5 4.5L3.5 4h5l-4 2.500z" fill="#ffde00" /></>),
  JP: box(<><rect width="30" height="20" fill="#fff" /><circle cx="15" cy="10" r="6" fill="#bc002d" /></>),
};
const NAMES = { IN: "India", US: "United States", AE: "UAE", GB: "United Kingdom", DE: "Germany", CN: "China", JP: "Japan" };

export default function CountryPicker() {
  const [code, setCode] = useState(() => { try { const c = localStorage.getItem("neon-country"); return FLAGS[c] ? c : "IN"; } catch { return "IN"; } });
  const [open, setOpen] = useState(false);
  return (
    <div className="country" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button className="pill" aria-expanded={open} onClick={() => setOpen(!open)}>
        <small>Deliver to</small> {FLAGS[code]} {code} <ChevronDown size={14} />
      </button>
      {open && (
        <ul>{Object.keys(FLAGS).map((c) => (
          <li key={c}><button onClick={() => { setCode(c); setOpen(false); try { localStorage.setItem("neon-country", c); } catch { /* storage unavailable */ } }}>{FLAGS[c]} {NAMES[c]}</button></li>
        ))}</ul>
      )}
    </div>
  );
}
