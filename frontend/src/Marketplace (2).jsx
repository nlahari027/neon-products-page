import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { categories } from "../data/catalog";
import { detailed } from "../data/details";
import { forms as tradeForms } from "../data/business";
import { load, save } from "../lib/store";
import { EnquiryForm } from "./Business";
import { JoinForm, forms, faqs } from "./Join";
import Gallery from "./Gallery";
import SaveButton from "./SaveButton";
import { useSaved } from "../lib/saved";
import "./Pages.css";

const join = (id) => <JoinForm form={forms.find((f) => f.id === id)} />;
const go = (path) => { window.location.hash = path; };

function Cards({ list, empty }) {
  if (!list.length) return <p>{empty}</p>;
  return (
    <div className="grid">{list.map((p) => (
      <article className="card" key={p.id}>
        <div className="card-media">{p.image ? <img src={p.image} alt={p.name} /> : <p.Icon size={52} strokeWidth={1.4} />}</div>
        <div className="card-body">
          <h3>{p.name}</h3><p>{p.supplier}, {p.origin}</p><p>MOQ: {p.moq}</p>
          <div className="card-actions">
            <button className="btn solid" onClick={() => go(`#/quote/${p.id}`)}>Request a Quote</button>
            <button className="btn" onClick={() => go(`#/product/${p.id}`)}>View Details</button>
            <SaveButton id={p.id} />
          </div>
        </div>
      </article>
    ))}</div>
  );
}

function SignIn() {
  const [message, setMessage] = useState("");
  function submit(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email").toLowerCase();
    const user = load("neon-buyer").find((u) => u.email.toLowerCase() === email);
    setMessage(user ? `Welcome back, ${user.name}.` : "No account found for this email. Create one first.");
  }
  return (
    <form className="form-card" onSubmit={submit}>
      <label className="full">Email<input name="email" type="email" required /></label>
      <button className="btn solid">Sign in</button>
      <a className="btn" href="#/register">Create account</a>
      <p className="full" role="status">{message}</p>
    </form>
  );
}

function Product({ p }) {
  useEffect(() => { window.dispatchEvent(new CustomEvent("neon-viewed", { detail: p.id })); }, [p.id]);
  return (
    <div className="preview">
      <Gallery product={p} />
      <div>
        <p>{p.description}</p>
        <dl className="facts">
          {[["Category", p.category], ["Specifications", p.spec], ["Material", p.material], ["Origin", p.origin], ["Supplier", p.supplier], ["MOQ", p.moq], ["Packaging", p.packaging], ["Availability", p.availability]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="card-actions">
          <button className="btn solid" onClick={() => go(`#/quote/${p.id}`)}>Request a Quote</button>
          <SaveButton id={p.id} />
        </div>
      </div>
    </div>
  );
}

export default function Pages({ route }) {
  const savedIds = useSaved();
  const [, name, arg] = route.split("/");
  const product = detailed[Number(arg) - 1];
  const category = categories[Number(arg)];
  const quoteForm = product && { ...tradeForms[0], title: `Quotation: ${product.name}` };

  const views = {
    product: product && [product.name, <Product p={product} />],
    quote: [product ? `Request a quote: ${product.name}` : "Request a quote", <EnquiryForm form={quoteForm || tradeForms[0]} product={product} />],
    enquiry: [`Enquiry: ${decodeURIComponent(arg || "")}`, <EnquiryForm form={{ ...tradeForms[1], title: decodeURIComponent(arg || "") }} product={{ name: decodeURIComponent(arg || "") }} />],
    category: category && [category.name, <Cards list={detailed.filter((p) => p.category === category.name)} empty="No products listed yet." />],
    categories: ["All categories", <div className="cats">{categories.map(({ name: n, Icon }, i) => <a className="cat" key={n} href={`#/category/${i}`}><Icon size={28} />{n}</a>)}</div>],
    manufacturers: ["Manufacturers and suppliers", <Cards list={detailed} />],
    dropshipping: ["Dropshipping", <><p className="intro">Tell us what you sell and where your customers are. Suppliers confirm whether they can ship single orders.</p>{join("assistance")}</>],
    saved: ["Saved products", <Cards list={detailed.filter((p) => savedIds.includes(p.id))} empty="Nothing saved yet. Use “Save for later” on any product." />],
    signin: ["Sign in", <SignIn />],
    register: ["Create account", join("buyer")],
    about: ["About NEON", <><p className="intro">NEON is an international export and import marketplace where buyers discover products, compare suppliers and send enquiries.</p>{join("partner")}</>],
    help: ["Help center", <>{faqs.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}{join("contact")}</>],
    sell: ["Sell on NEON", <>{join("supplier")}<h2>Add a product</h2>{join("sell")}</>],
  };
  const [title, body] = views[name] || ["Page not found", <a className="btn solid" href="#home">Go to products</a>];

  return (
    <div className="page wrap" key={route}>
      <button className="btn back" onClick={() => (window.history.length > 1 ? window.history.back() : go("#home"))}><ArrowLeft size={15} /> Back</button>
      <h1>{title}</h1>
      {body}
    </div>
  );
}
