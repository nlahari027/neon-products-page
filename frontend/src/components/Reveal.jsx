import { useEffect, useRef, useState } from "react";

export default function Reveal({ children, id }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.05 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <section ref={ref} id={id} className={`section wrap reveal ${shown ? "shown" : ""}`}>{children}</section>;
}
