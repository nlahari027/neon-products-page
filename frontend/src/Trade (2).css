import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function Toast() {
  const [toast, setToast] = useState(null);
  useEffect(() => {
    let timer;
    const show = (e) => {
      clearTimeout(timer);
      setToast({ text: e.detail, id: Date.now() });
      timer = setTimeout(() => setToast(null), 2600);
    };
    window.addEventListener("neon-toast", show);
    return () => window.removeEventListener("neon-toast", show);
  }, []);
  return <div className="toast-area" role="status">{toast && <div className="toast" key={toast.id}><CheckCircle2 size={18} /> {toast.text}</div>}</div>;
}
