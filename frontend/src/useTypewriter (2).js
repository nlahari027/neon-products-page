const LINKS = [["categories", "Categories"], ["featured", "Products"], ["suppliers", "Suppliers"], ["export", "Export & import"], ["filters", "Filter & compare"], ["rfq", "Get a quote"], ["shipping", "Shipping"], ["about", "Why NEON"], ["ai-discovery", "Smart tools"], ["buyer-dashboard", "Dashboards"], ["faq", "FAQ"]];

export default function QuickNav() {
  return (
    <nav className="quicknav" aria-label="Page sections">
      {LINKS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
    </nav>
  );
}
