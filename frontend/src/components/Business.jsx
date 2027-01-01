import { useState } from "react";
import Reveal from "./Reveal";
import { forms, hsCodes, incoterms, infoSections } from "../data/business";
import CountrySelect, { COUNTRY_FIELDS } from "./CountrySelect";
import "./Business.css";

export function EnquiryForm({ form, product }) {
  const [message, setMessage] = useState("");

  function submit(e) {
    e.preventDefault();
    const element = e.currentTarget;
    const data = Object.fromEntries(new FormData(element));
    if (data.document) data.document = data.document.name;
    try {
      const saved = JSON.parse(localStorage.getItem("neon-trade-enquiries")) || [];
      localStorage.setItem("neon-trade-enquiries", JSON.stringify([...saved, { ...data, subject: form.title, date: new Date().toISOString() }]));
      setMessage("Your request is saved in this browser.");
      element.reset();
    } catch {
      setMessage("Could not save your request. Check your browser storage settings.");
    }
  }

  const control = ({ name, type }) => {
    const required = type !== "file" && name !== "requirements";
    const value = name === "product" ? product?.name : name === "category" ? product?.category : undefined;
    if (COUNTRY_FIELDS.includes(name)) return <CountrySelect name={name} />;
    if (type === "area") return <textarea name={name} rows="3" required={required} />;
    if (type === "terms") return (
      <select name={name} required defaultValue="">
        <option value="" disabled>Select</option>
        {incoterms.map(([code]) => <option key={code}>{code}</option>)}
      </select>
    );
    return <input name={name} defaultValue={value} type={type} required={required} min={type === "number" ? 1 : undefined}
      pattern={type === "tel" ? "[0-9+\\- ]{7,15}" : undefined} accept={type === "file" ? ".pdf,.doc,.docx,.jpg,.png" : undefined} />;
  };

  return (
    <form className="form-card" onSubmit={submit}>
      {form.fields.map((field) => (
        <label key={field.name} className={field.type === "area" ? "full" : ""}>{field.label}{control(field)}</label>
      ))}
      <button className="btn solid full">Submit request</button>
      <p className="full" role="status">{message}</p>
    </form>
  );
}

export default function Business() {
  const [code, setCode] = useState("");
  const matches = hsCodes.filter(([name, hs]) => `${name} ${hs}`.toLowerCase().includes(code.toLowerCase()));
  const info = (s) => (
    <Reveal id={s.id} key={s.id}>
      <h2>{s.title}</h2>
      <div className="info-grid">{s.items.map(([t, d]) => <div className="info" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
    </Reveal>
  );

  return (
    <>
      {forms.map((form) => (
        <Reveal id={form.id} key={form.id}><h2>{form.title}</h2><EnquiryForm form={form} /></Reveal>
      ))}
      {info(infoSections[0])}
      <Reveal id="hs-code">
        <h2>HS code & product classification</h2>
        <input className="hs-search" aria-label="Search HS codes" placeholder="Search product or code" value={code} onChange={(e) => setCode(e.target.value)} />
        <div className="info-grid">{matches.map(([name, hs]) => <div className="info" key={hs}><h3>HS {hs}</h3><p>{name}</p></div>)}</div>
        <p className="filter">Four-digit headings for guidance only. Confirm the full code with a customs broker.</p>
      </Reveal>
      <Reveal id="incoterms">
        <h2>Incoterms 2020</h2>
        <div className="info-grid">{incoterms.map(([c, name, d]) => <div className="info" key={c}><h3>{c}: {name}</h3><p>{d}</p></div>)}</div>
        <p className="filter">State the edition and named place in every contract.</p>
      </Reveal>
      {infoSections.slice(1).map(info)}
    </>
  );
}
