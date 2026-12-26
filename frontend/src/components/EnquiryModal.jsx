import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export default function EnquiryModal({ subject, onClose }) {
  const ref = useRef(null);
  const [sent, setSent] = useState(false);

  useEffect(() => { ref.current.showModal(); }, []);

  function submit(e) {
    e.preventDefault();
    const entry = { subject, ...Object.fromEntries(new FormData(e.currentTarget)), date: new Date().toISOString() };
    try {
      const saved = JSON.parse(localStorage.getItem("neon-trade-enquiries")) || [];
      localStorage.setItem("neon-trade-enquiries", JSON.stringify([...saved, entry]));
    } catch { /* storage unavailable */ }
    setSent(true);
  }

  return (
    <dialog ref={ref} className="modal" onClose={onClose}>
      <button className="close" aria-label="Close" onClick={onClose}><X /></button>
      <h2>Enquiry: {subject}</h2>
      {sent ? (
        <p role="status">Your enquiry is saved on this device. It will be sent once the backend is connected.</p>
      ) : (
        <form onSubmit={submit}>
          <label>Your name<input name="name" required minLength={2} /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Quantity and requirements<input name="details" required minLength={5} /></label>
          <button className="btn solid">Send enquiry</button>
        </form>
      )}
    </dialog>
  );
}
