import { useState } from "react";
import Reveal from "./Reveal";
import { load, save } from "../lib/store";
import { categories } from "../data/catalog";
import CountrySelect, { COUNTRY_FIELDS } from "./CountrySelect";
import "./Join.css";

const person = [["name", "Your name"], ["email", "Email", "email"], ["company", "Company name"]];
export const forms = [
  { id: "buyer", title: "Become a buyer", action: "Create buyer account", fields: [...person, ["country", "Country"]] },
  { id: "supplier", title: "Become a supplier", action: "Register as supplier", fields: [...person, ["country", "Country of operation"], ["products", "Products you make or trade"]] },
  { id: "sell", title: "Sell your products on NEON", action: "Submit product for approval", fields: [["name", "Product name"], ["stock", "Stock quantity", "number"], ["company", "Company name"], ["email", "Email", "email"]] },
  { id: "partner", title: "Partner with NEON", action: "Send partnership enquiry", fields: [...person, ["message", "Partnership proposal"]] },
  { id: "assistance", title: "Product sourcing assistance", action: "Ask the sourcing team", fields: [["name", "Your name"], ["email", "Email", "email"], ["message", "What do you need to source?"]] },
  { id: "contact", title: "Contact our trade team", action: "Request consultation", fields: [...person, ["message", "Your enquiry"]] },
];

export const faqs = [
  ["How do I source a product?", "Search or browse the catalogue, or send a product sourcing request."],
  ["How does a supplier register?", "Fill in the supplier form. Profiles must be checked before they are shown as verified."],
  ["What are the export and import steps?", "Enquiry, quotation, order confirmation, documentation, shipping and delivery."],
  ["How do I get a quotation?", "Use the request for quotation form with your quantity and destination."],
  ["What does MOQ mean?", "Minimum order quantity: the smallest order a supplier accepts."],
  ["How are goods shipped?", "By ocean, air, road or rail, depending on the cargo and agreed Incoterm."],
  ["Which documents are needed?", "Usually a commercial invoice, packing list and transport document, plus any required certificates."],
  ["How do payments work?", "Payment terms are agreed with the supplier and confirmed in writing."],
];

export function JoinForm({ form }) {
  const [message, setMessage] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const key = form.id === "sell" ? "neon-listings" : `neon-${form.id}`;
    if (form.id === "buyer" && load(key).some((u) => u.email.toLowerCase() === data.email.toLowerCase())) return setMessage("An account with this email already exists. Sign in instead.");
    save(key, [...load(key), { ...data, id: Date.now() }]);
    e.currentTarget.reset();
    setMessage("Your request is saved in this browser.");
  }
  return (
    <form className="form-card" onSubmit={submit}>
      {form.fields.map(([name, label, type = "text"]) => (
        <label key={name}>{label}
          {COUNTRY_FIELDS.includes(name) ? <CountrySelect name={name} />
            : name === "message" ? <textarea name={name} rows="3" required />
              : <input name={name} type={type} required min={type === "number" ? 0 : undefined} />}
        </label>
      ))}
      <button className="btn solid full">{form.action}</button>
      <p className="full" role="status">{message}</p>
    </form>
  );
}

const columns = [
  ["About NEON", [["#about", "Why NEON"], ["#categories", "Product categories"]]],
  ["Services", [["#export", "Export services"], ["#import", "Import services"], ["#shipping", "Shipping & logistics"]]],
  ["Support", [["#faq", "Buyer support"], ["#supplier", "Supplier registration"], ["#contact", "Contact our team"]]],
];
const policies = {
  "Privacy policy": "This demo stores form entries and preferences only in your browser. Nothing you type is sent to NEON yet. Clearing your browser data removes it. Currency rates are requested from Frankfurter, and the image model is downloaded from an external host.",
  "Terms & conditions": "This is a demonstration site with sample products and suppliers. Prices are indicative and nothing shown is an offer or a confirmed quotation.",
};

export default function Join() {
  const [policy, setPolicy] = useState("");
  return (
    <>
      {forms.map((form) => (
        <Reveal id={form.id} key={form.id}><h2>{form.title}</h2><JoinForm form={form} /></Reveal>
      ))}
      <Reveal id="faq">
        <h2>Frequently asked questions</h2>
        {faqs.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </Reveal>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div><h3>NEON</h3><p>International export and import marketplace covering {categories.length} product categories.</p></div>
          {columns.map(([title, links]) => (
            <div key={title}><h3>{title}</h3>{links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</div>
          ))}
        </div>
        <div className="wrap footer-base">
          <span>© {new Date().getFullYear()} NEON</span>
          {Object.keys(policies).map((p) => <button key={p} aria-expanded={policy === p} onClick={() => setPolicy(policy === p ? "" : p)}>{p}</button>)}
        </div>
        {policy && <p className="wrap policy">{policies[policy]}</p>}
      </footer>
    </>
  );
}
