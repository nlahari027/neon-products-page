import { useState } from "react";
import { Factory, MapPin, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import EnquiryModal from "./EnquiryModal";
import { detailed as products } from "../data/details";
import { showcases, about } from "../data/trade";
import "./Trade.css";

const countries = [...new Set(products.map((p) => p.origin))];
const exportsList = products.filter((p) => p.origin === "India").slice(0, 4);
const importsList = products.filter((p) => p.origin !== "India").slice(0, 4);

export default function Trade() {
  const [country, setCountry] = useState("India");
  const [subject, setSubject] = useState(null);
  const [destination, setDestination] = useState("United Arab Emirates");
  const local = products.filter((p) => p.origin === country);

  const tradeCard = (p, rows, action) => (
    <article className="card" key={p.id}>
      <div className="card-body">
        <h3>{p.name}</h3>
        <dl>{rows.map(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={`${k}-v`}>{v}</dd>])}</dl>
        <div className="card-actions">
          <button className="btn solid" onClick={() => setSubject(`${p.name} (${action})`)}>{action}</button>
        </div>
      </div>
    </article>
  );

  return (
    <>
      <Reveal id="suppliers">
        <h2>Manufacturers & suppliers</h2>
        <p className="filter">A verified status appears only after checks are completed.</p>
        <div className="grid">
          {products.slice(0, 4).map((p) => tradeCard(p, [
            ["Company", <><Factory size={14} /> {p.supplier}</>],
            ["Country", p.origin],
            ["Status", "Verification pending"],
            ["Capability", p.category],
            ["Portfolio", p.name],
          ], "Business enquiry"))}
        </div>
      </Reveal>

      <Reveal id="worldwide">
        <h2>Worldwide product sourcing</h2>
        <div className="chips">
          {countries.map((c) => (
            <button key={c} className={c === country ? "btn solid" : "btn"} onClick={() => setCountry(c)}><MapPin size={13} /> {c}</button>
          ))}
        </div>
        <label className="destination">Export destination
          <select value={destination} onChange={(e) => setDestination(e.target.value)}>
            {["United Arab Emirates", "United States", "United Kingdom", "Germany", "Japan", "India", "Other"].map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <ul className="rows" key={country}>
          {local.map((p) => (
            <li key={p.id}>
              <span><strong>{p.name}</strong> from {p.supplier}, {p.origin}</span>
              <button className="btn" onClick={() => setSubject(`${p.name} from ${country} to ${destination}`)}>Source this product</button>
            </li>
          ))}
        </ul>
        <p className="filter">Each supplier confirms whether it can ship to your destination.</p>
      </Reveal>

      <Reveal id="export">
        <h2>Export products</h2>
        <div className="grid">
          {exportsList.map((p) => tradeCard(p, [
            ["Category", p.category], ["Origin", p.origin], ["Availability", p.availability], ["MOQ", p.moq],
            ["Packaging", `${p.packaging}, export packing confirmed in quotation`], ["Documents", "Commercial invoice, packing list, certificate of origin"],
          ], "Request export enquiry"))}
        </div>
      </Reveal>

      <Reveal id="import">
        <h2>Import products</h2>
        <div className="grid">
          {importsList.map((p) => tradeCard(p, [
            ["Category", p.category], ["Origin", p.origin], ["Destination", "India"], ["Specs", p.spec], ["Supplier", p.supplier],
            ["Requirements", "Importer Exporter Code, customs declaration, any product-specific permits"],
          ], "Import sourcing enquiry"))}
        </div>
      </Reveal>

      {showcases.map((s) => (
        <Reveal id={s.id} key={s.id}>
          <h2>{s.title}</h2>
          <div className="tiles">
            {s.items.map((item) => (
              <button className="tile" key={item} onClick={() => setSubject(item)}><span>{item}<small>{about[item]}</small></span><ArrowRight size={18} /></button>
            ))}
          </div>
          {s.note && <p className="filter">{s.note}</p>}
        </Reveal>
      ))}

      {subject && <EnquiryModal key={subject} subject={subject} onClose={() => setSubject(null)} />}
    </>
  );
}
