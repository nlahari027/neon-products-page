export const hsCodes = [
  ["CNC lathe machine", "8458"], ["Industrial power supply", "8504"], ["Turmeric fingers", "0910"], ["Basmati rice", "1006"],
  ["Nitrile examination gloves", "4015"], ["Brake pad set", "8708"], ["Soda ash light", "2836"], ["Aluminium ingots", "7601"],
  ["Cotton T-shirts", "6109"], ["Wooden dining set", "9403"], ["Ceramic floor tiles", "6907"], ["Corrugated cartons", "4819"],
  ["Steel water bottles (not insulated)", "7323"], ["Solar panel module", "8541"], ["Safety helmets", "6506"], ["Cargo lashing straps", "6307"],
];

export const incoterms = [
  ["EXW", "Ex Works", "Buyer collects at the seller’s premises."],
  ["FCA", "Free Carrier", "Seller hands goods to the buyer’s carrier."],
  ["FAS", "Free Alongside Ship", "Seller places goods beside the ship. Sea only."],
  ["FOB", "Free On Board", "Seller loads goods on the ship. Sea only."],
  ["CFR", "Cost and Freight", "Seller pays sea freight; risk passes on loading."],
  ["CIF", "Cost, Insurance and Freight", "As CFR, plus seller buys insurance."],
  ["CPT", "Carriage Paid To", "Seller pays carriage; risk passes at first carrier."],
  ["CIP", "Carriage and Insurance Paid To", "As CPT, plus seller buys insurance."],
  ["DAP", "Delivered at Place", "Seller delivers, ready for unloading."],
  ["DPU", "Delivered at Place Unloaded", "Seller delivers and unloads."],
  ["DDP", "Delivered Duty Paid", "Seller delivers with import duties paid."],
];

export const infoSections = [
  { id: "trade-info", title: "International trade information", items: [["Origin and destination", "Stated in every quotation."], ["Classification", "Based on the Harmonized System."], ["Trade requirements", "Licences and restrictions depend on the product and both countries."], ["Market information", "Check destination-market standards before ordering."]] },
  { id: "shipping", title: "Shipping & logistics", items: [["Ocean freight", "For full or shared containers and bulk cargo."], ["Air freight", "For urgent or high-value shipments."], ["Road and rail", "For overland and inland movement."], ["Shipment coordination", "Booking and handover are agreed with the supplier."], ["Transit time", "Estimated in the quotation for your route."], ["Cargo handling and delivery", "Options depend on cargo type and Incoterm."]] },
  { id: "customs", title: "Customs & documentation", items: [["Commercial invoice", "Records the value and terms of sale."], ["Packing list", "Lists packages, weights and contents."], ["Certificate of origin", "States where goods were made."], ["Bill of lading or air waybill", "Transport document from the carrier."], ["Customs declarations", "Filed in exporting and importing countries."], ["Permits and certificates", "Required for some products."]] },
  { id: "payment", title: "Payment & trade terms", items: [["Payment methods", "Agreed with the supplier, usually bank transfer."], ["Advance payment", "Share and timing are set in the quotation."], ["Letter of credit", "Where the supplier and bank support it."], ["Documentary collection", "Where supported by both banks."], ["Transaction terms", "Binding only once confirmed in writing."]] },
  { id: "inspection", title: "Quality inspection & compliance", items: [["Product inspection", "Checks against agreed specifications."], ["Pre-shipment inspection", "Carried out before goods are dispatched."], ["Product testing", "Request testing for regulated goods."], ["Quality documentation", "Ask for reports with your quotation."], ["Destination requirements", "Confirm local standards before shipping."]] },
];

const text = (name, label, type = "text") => ({ name, label, type });

export const forms = [
  { id: "rfq", title: "Request for quotation", fields: [text("product", "Product name"), text("category", "Category"), text("quantity", "Required quantity", "number"), text("country", "Destination country"), text("terms", "Delivery terms", "terms"), text("requirements", "Additional requirements", "area"), text("document", "Upload a document (optional)", "file"), text("contactName", "Your name"), text("email", "Email", "email"), text("phone", "Phone", "tel")] },
  { id: "bulk", title: "Bulk purchase enquiry", fields: [text("product", "Required product"), text("quantity", "Bulk quantity", "number"), text("packaging", "Packaging requirements"), text("destination", "Delivery destination"), text("timeline", "Expected purchase date", "date"), text("requirements", "Additional specifications", "area"), text("email", "Email", "email")] },
  { id: "sourcing", title: "Product sourcing request", fields: [text("description", "Product description and specifications", "area"), text("quantity", "Quantity", "number"), text("source", "Preferred sourcing country"), text("destination", "Delivery destination"), text("document", "Supporting document (optional)", "file"), text("email", "Email", "email")] },
];
