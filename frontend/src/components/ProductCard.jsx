import SaveButton from "./SaveButton";

export default function ProductCard({ product, note, onView, onQuote }) {
  const { Icon, image, name } = product;
  return (
    <article className="card">
      <div className="card-media">
        {image ? <img src={image} alt={name} loading="lazy" /> : <Icon size={52} strokeWidth={1.4} />}
      </div>
      <div className="card-body">
        {note && <p className="note">{note}</p>}
        <h3>{name}</h3>
        <p>{product.description}</p>
        <dl>
          <dt>Specs</dt><dd>{product.spec}</dd>
          <dt>Origin</dt><dd>{product.origin}</dd>
          <dt>Supplier</dt><dd>{product.supplier}</dd>
          <dt>MOQ</dt><dd>{product.moq}</dd>
        </dl>
        <div className="card-actions">
          <button className="btn solid" onClick={() => onQuote(product)}>Request a Quote</button>
          <button className="btn" onClick={() => onView(product)}>View Details</button>
          <SaveButton id={product.id} />
        </div>
      </div>
    </article>
  );
}
