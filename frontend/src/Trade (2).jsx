import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { categories } from "../data/catalog";
import "./Extras.css";

export function CategoryTicker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {categories.map(({ name, Icon }) => <li key={name}><Icon size={18} /> {name}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function ScrollTools() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      {progress > 0.1 && (
        <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}><ArrowUp /></button>
      )}
    </>
  );
}
