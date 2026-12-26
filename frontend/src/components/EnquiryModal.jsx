import { useEffect } from "react";

export default function EnquiryModal({ subject, onClose }) {
  useEffect(() => {
    window.location.hash = `#/enquiry/${encodeURIComponent(subject)}`;
    onClose();
  }, [subject, onClose]);
  return null;
}
