import { useState } from "react";
import { Globe, Link2, Truck, Headphones, Users, FileCheck } from "lucide-react";
import Reveal from "./Reveal";
import EnquiryModal from "./EnquiryModal";
import { categories, products } from "../data/catalog";
import "./Trust.css";

const reasons = [
  [Globe, "International sourcing support", "Help finding products across countries."],
  [Link2, "Global business connectivity", "One place for buyers and suppliers to connect."],
  [Users, "Supplier coordination", "Requirements and questions passed to suppliers."],
  [FileCheck, "Export-import assistance", "Guidance on documents and trade terms."],
  [Truck, "Logistics coordination", "Freight options discussed for each shipment."],
  [Headphones, "Dedicated customer support", "A contact point for your enquiry."],
];
const origins = [...new Set(products.map((p) => p.origin))];
const quality = ["Agree specifications", "Request samples", "Arrange inspection", "Review reports", "Approve dispatch"];
const process = ["Product discovery", "Buyer enquiry", "Supplier coordination", "Quotation", "Order confirmation", "Documentation", "Shipping coordination", "Delivery"];

const Steps = ({ items }) => <ol className="steps">{items.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol>;

export default function Trust() {
  const [subject, setSubject] = useState(null);
  const empty = (id, title, message, action) => (
    <Reveal id={id}>
      <h2>{title}</h2>
      <div className="empty">
        <p>{message}</p>
        <button className="btn solid" onClick={() => setSubject(action)}>{action}</button>
      </div>
    </Reveal>
  );

  return (
    <>
      <Reveal id="about">
        <h2>Why choose NEON?</h2>
        <div className="info-grid">
          {reasons.map(([Icon, title, text]) => <div className="info" key={title}><Icon size={28} /><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </Reveal>
      <Reveal id="network">
        <h2>NEON global network</h2>
        <p>Sourcing countries in the current sample catalogue:</p>
        <div className="chips">{origins.map((c) => <span className="tag" key={c}><Globe size={14} /> {c}</span>)}</div>
        <p>Target export markets and business connections are discussed for each enquiry.</p>
      </Reveal>
      {empty("partners", "Trusted business partners", "Partners will be listed here after they are verified and give permission.", "Apply to be a partner")}
      <Reveal id="quality"><h2>Quality assurance</h2><p className="filter">Inspection is coordinated with the supplier in these steps.</p><Steps items={quality} /></Reveal>
      <Reveal id="process"><h2>Secure trade process</h2><Steps items={process} /></Reveal>
      {empty("testimonials", "Client testimonials", "No reviews have been published yet. Only genuine, approved feedback will appear here.", "Share your feedback")}
      <Reveal id="industries">
        <h2>Industries we serve</h2>
        <div className="chips">{categories.map(({ name, Icon }) => <span className="tag" key={name}><Icon size={15} /> {name}</span>)}</div>
      </Reveal>
      {empty("stories", "Trade success stories", "Case studies will be published when completed projects are approved for sharing.", "Submit a trade story")}
      {subject && <EnquiryModal key={subject} subject={subject} onClose={() => setSubject(null)} />}
    </>
  );
}
