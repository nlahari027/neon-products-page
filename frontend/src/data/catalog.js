import { Cog, Cpu, Wheat, Apple, HeartPulse, Car, FlaskConical, Pickaxe, Shirt, Sofa, HardHat, Package, ShoppingBag, SunMedium, ShieldCheck, Ship } from "lucide-react";

// name, icon, product, spec, origin, MOQ, listed date
const rows = [
  ["Machinery, Tools & Industrial Equipment", Cog, "CNC lathe machine", "7.5 kW motor, 500 mm swing", "India", "1 unit", "2026-12-20"],
  ["Electronics & Electrical Equipment", Cpu, "Industrial power supply", "24 V DC, 10 A, DIN rail", "Taiwan", "100 units", "2026-12-18"],
  ["Agriculture & Agricultural Commodities", Wheat, "Turmeric fingers", "Sun dried, 50 kg bags", "India", "5 tonnes", "2026-12-02"],
  ["Food, Fruits & Beverages", Apple, "Basmati rice", "1121 variety, parboiled", "India", "10 tonnes", "2026-12-15"],
  ["Medical, Healthcare & Pharmaceuticals", HeartPulse, "Nitrile examination gloves", "Powder free, sizes S to XL", "Malaysia", "500 boxes", "2026-11-28"],
  ["Automobiles & Automotive Components", Car, "Brake pad set", "Ceramic, front axle", "Germany", "200 sets", "2026-12-10"],
  ["Chemicals & Petrochemical Products", FlaskConical, "Soda ash light", "Industrial grade, 25 kg bags", "Turkey", "20 tonnes", "2026-11-20"],
  ["Metals, Minerals & Raw Materials", Pickaxe, "Aluminium ingots", "99.7% purity", "United Arab Emirates", "25 tonnes", "2026-12-08"],
  ["Textiles, Apparel & Garments", Shirt, "Cotton T-shirts", "180 GSM, combed cotton", "Bangladesh", "1,000 pieces", "2026-12-21"],
  ["Furniture, Home & Interior Products", Sofa, "Wooden dining set", "Six seats, rubberwood", "Vietnam", "50 sets", "2026-11-30"],
  ["Construction & Building Materials", HardHat, "Ceramic floor tiles", "600 × 600 mm, matte", "India", "1,000 m²", "2026-12-05"],
  ["Packaging & Paper Products", Package, "Corrugated cartons", "5 ply, custom print", "China", "5,000 pieces", "2026-12-12"],
  ["Consumer Goods & General Merchandise", ShoppingBag, "Steel water bottles", "750 ml, food-grade steel", "China", "500 pieces", "2026-11-25"],
  ["Renewable Energy & Power Equipment", SunMedium, "Solar panel module", "540 W, monocrystalline", "China", "50 panels", "2026-12-22"],
  ["Safety & Protective Equipment", ShieldCheck, "Safety helmets", "ABS shell, adjustable strap", "India", "300 pieces", "2026-12-01"],
  ["Marine, Shipping & Logistics Equipment", Ship, "Cargo lashing straps", "5 tonne capacity, 9 m", "South Korea", "200 pieces", "2026-12-17"],
];

export const categories = rows.map(([name, Icon]) => ({ name, Icon }));

export const products = rows.map(([category, Icon, name, spec, origin, moq, listed], i) => ({
  id: i + 1, category, Icon, name, spec, origin, moq, listed,
  supplier: `Demo Supplier ${String.fromCharCode(65 + i)}`,
  description: `Sample listing for ${name.toLowerCase()}, available for export enquiries.`,
  image: "", // e.g. "/products/cnc-lathe.jpg" after adding the photo to public/products
}));
