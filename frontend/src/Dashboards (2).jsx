import { useState } from "react";

const VIEWS = ["Full view", "Close-up left", "Close-up right"];

export default function Gallery({ product }) {
  const [view, setView] = useState(0);
  return (
    <div className="gallery">
      <div className="gallery-main"><img className={`view-${view}`} src={product.image} alt={`${product.name}, ${VIEWS[view]}`} /></div>
      <div className="thumbs">
        {VIEWS.map((label, i) => (
          <button key={label} aria-label={label} aria-pressed={view === i} onClick={() => setView(i)}>
            <img className={`view-${i}`} src={product.image} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
