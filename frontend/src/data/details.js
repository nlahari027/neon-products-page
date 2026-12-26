import { products } from "./catalog";

// subcategory, indicative USD price, MOQ number, availability, lead days, material, packaging, weight
const rows = [
  ["Lathes", null, 1, "Made to order", 45, "Cast iron", "Wooden crate", "1,200 kg"],
  ["Power supplies", 18, 100, "In stock", 10, "Aluminium", "Carton", "0.6 kg"],
  ["Spices", null, 5, "In stock", 14, "Dried turmeric", "Jute bag", "50 kg"],
  ["Rice", null, 10, "In stock", 15, "Parboiled rice", "PP bag", "25 kg"],
  ["Consumables", 4, 500, "In stock", 12, "Nitrile", "Box of 100", "0.5 kg"],
  ["Brake parts", 14, 200, "Made to order", 30, "Ceramic", "Carton", "1.4 kg"],
  ["Industrial chemicals", null, 20, "In stock", 20, "Sodium carbonate", "PP bag", "25 kg"],
  ["Ingots", null, 25, "Made to order", 30, "Aluminium", "Strapped bundle", "20 kg"],
  ["T-shirts", 3, 1000, "Made to order", 35, "Cotton", "Polybag and carton", "0.18 kg"],
  ["Dining furniture", 160, 50, "Made to order", 40, "Rubberwood", "Flat pack", "55 kg"],
  ["Tiles", 7, 1000, "In stock", 18, "Ceramic", "Palletised box", "22 kg"],
  ["Cartons", 1, 5000, "Made to order", 15, "Kraft paper", "Bundle", "0.4 kg"],
  ["Drinkware", 4, 500, "In stock", 12, "Stainless steel", "Gift box", "0.3 kg"],
  ["Solar modules", 70, 50, "In stock", 21, "Silicon and glass", "Pallet", "28 kg"],
  ["Head protection", 3, 300, "In stock", 10, "ABS plastic", "Carton", "0.4 kg"],
  ["Lashing", 9, 200, "In stock", 14, "Polyester", "Carton", "2 kg"],
];

export const detailed = products.map((p, i) => {
  const [subcategory, price, moqNumber, availability, lead, material, packaging, weight] = rows[i];
  return { ...p, subcategory, price, moqNumber, availability, lead, material, packaging, weight, model: `SAMPLE-${p.id}` };
});
