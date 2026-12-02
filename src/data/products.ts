import type { Product } from "@/types";

/**
 * Catalogue. No prices — every product is quote-only.
 * TODO: verify with client — every spec row marked `example` (sizes, materials, compatibility).
 * To show a real photo, add the file to /public/images/products and set `photo`.
 */
const ex = (label: string, value: string) => ({ label, value, example: true });

export const PRODUCTS: Product[] = [
  {
    slug: "barcode-labels",
    sku: "BL-2040",
    name: "Barcode Labels",
    category: "labels-tags",
    art: "label-roll",
    model: "label-roll",
    summary: "Blank or pre-printed barcode labels, sold per roll.",
    description:
      "Labels on rolls for desktop and industrial barcode printers. Tell us your printer, label size and what you are labelling — we match material, adhesive and core.",
    specs: [
      { label: "Sold as", value: "Per roll" },
      ex("Label sizes", "e.g. 50 × 25 mm, 75 × 50 mm, 100 × 150 mm, custom"),
      ex("Core size", "e.g. 1 inch (25 mm) or 3 inch (76 mm)"),
      ex("Material", "e.g. chromo paper, direct thermal, polyester"),
      ex("Adhesive", "e.g. permanent, removable, freezer-grade"),
      ex("Print method", "Direct thermal or thermal transfer"),
    ],
    suitableFor: ["Retail & supermarkets", "Warehouses & logistics", "E-commerce sellers"],
  },
  {
    slug: "custom-stickers",
    sku: "ST-1100",
    name: "Custom Printed Stickers",
    category: "labels-tags",
    art: "stickers",
    model: "label-roll",
    summary: "Stickers printed with your logo, artwork or product information.",
    description:
      "Branded and informational stickers in the shape, size and finish you need. Send artwork or a rough idea and we'll advise on material and finish.",
    specs: [
      ex("Shapes", "Rectangle, round, oval, custom die-cut"),
      ex("Material", "Paper, vinyl, polyester"),
      ex("Finish", "Matte, gloss, foil accents"),
      ex("Supply", "On rolls or sheets"),
    ],
    suitableFor: ["Retail & supermarkets", "E-commerce sellers", "Hospitality"],
  },
  {
    slug: "paper-tags",
    sku: "TG-3020",
    name: "Paper Tags",
    category: "labels-tags",
    art: "tag",
    summary: "Printed paper tags for garments, products and pricing.",
    description: "Hang tags and price tags printed on board, with optional holes and strings.",
    specs: [ex("Material", "Art card, kraft board"), ex("Options", "Punched hole, string, eyelet"), ex("Printing", "Single or double side")],
    suitableFor: ["Garments & textiles", "Retail & supermarkets"],
  },
  {
    slug: "luggage-tags",
    sku: "TG-3150",
    name: "Luggage Tags",
    category: "labels-tags",
    art: "tag",
    summary: "Durable tags for bags, parcels and baggage handling.",
    description: "Tags made to survive handling, with space for barcodes or handwritten details.",
    specs: [ex("Material", "Thick board, synthetic paper"), ex("Attachment", "Loop, string, self-adhesive strap"), ex("Printing", "Printed, or blank for barcode printing")],
    suitableFor: ["Hospitality", "Warehouses & logistics"],
  },
  {
    slug: "thermal-paper-rolls",
    sku: "TP-7980",
    name: "Thermal Paper Rolls",
    category: "thermal-consumables",
    art: "thermal-roll",
    model: "thermal-roll",
    summary: "Receipt and billing rolls for POS and billing printers.",
    description: "Thermal rolls for billing machines, POS terminals and card machines. Tell us your printer width and roll diameter.",
    specs: [ex("Widths", "57 mm, 79/80 mm"), ex("Length / diameter", "As required by your printer"), ex("Core", "12 mm paper core"), ex("Paper grade", "48–55 gsm thermal")],
    suitableFor: ["Retail & supermarkets", "Hospitality", "Pharma & healthcare"],
  },
  {
    slug: "ttr-ribbon-rolls",
    sku: "RB-1100",
    name: "TTR Ribbon Rolls",
    category: "thermal-consumables",
    art: "ribbon",
    model: "thermal-roll",
    summary: "Thermal transfer ribbons for barcode label printers.",
    description: "Wax, wax-resin and resin ribbons matched to your label material and printer, so barcodes print sharp and last.",
    specs: [ex("Types", "Wax, wax-resin, resin"), ex("Widths", "40 mm to 110 mm"), ex("Lengths", "74 m, 300 m, 450 m"), ex("Ink side", "Inside or outside — match to printer"), ex("Core", "0.5 inch or 1 inch")],
    suitableFor: ["Warehouses & logistics", "Manufacturing units", "Garments & textiles"],
  },
  {
    slug: "printer-ribbons",
    sku: "RB-2200",
    name: "Printer Ribbons",
    category: "thermal-consumables",
    art: "ribbon",
    summary: "Replacement ribbons for billing and dot-matrix printers.",
    description: "Ribbon cartridges and refills for common billing and dot-matrix printers. Share your printer model to confirm compatibility.",
    specs: [ex("Compatibility", "By printer model — confirm before ordering"), ex("Colour", "Black, black/red")],
    suitableFor: ["Retail & supermarkets", "Manufacturing units"],
  },
  {
    slug: "barcode-printers",
    sku: "PR-4200",
    name: "Barcode Printers",
    category: "barcode-hardware",
    art: "printer",
    model: "printer",
    summary: "Desktop barcode printers, supplied with the right labels and ribbon.",
    description: "We help you choose a printer for your volume and label size, and supply the labels and ribbon to go with it.",
    specs: [
      ex("Print method", "Direct thermal / thermal transfer"),
      ex("Print width", "Up to 104 mm (4 inch)"),
      ex("Resolution", "203 or 300 dpi"),
      ex("Connectivity", "USB, Ethernet"),
      { label: "Brands", value: "To be confirmed", example: true }, // TODO: verify with client — brands stocked
    ],
    suitableFor: ["Retail & supermarkets", "Warehouses & logistics", "E-commerce sellers"],
  },
  {
    slug: "barcode-solutions",
    sku: "BS-0001",
    name: "Barcode Solutions",
    category: "barcode-hardware",
    art: "printer",
    model: "printer",
    summary: "Labels, ribbon and printer matched as one working set-up.",
    description: "Starting with barcodes, or fixing a set-up that prints badly? We match label, ribbon and printer settings so it all works together.",
    specs: [{ label: "Includes", value: "Labels + ribbon + printer (as needed)" }, ex("Help with", "Label size, ribbon choice, printer settings")],
    suitableFor: ["Retail & supermarkets", "Manufacturing units", "Pharma & healthcare"],
  },
  {
    slug: "custom-boxes",
    sku: "BX-5010",
    name: "Custom Boxes & Cartons",
    category: "packaging-printing",
    art: "box",
    model: "box",
    summary: "Boxes made to your size and printed with your design.",
    description: "Custom boxes and cartons made to your dimensions, with offset printing, foiling and punching.",
    specs: [ex("Board", "Duplex, kraft, corrugated"), ex("Style", "Tuck-end, crash-lock, sleeve"), ex("Finishes", "Offset print, foiling, lamination"), { label: "Size", value: "Made to your dimensions" }],
    suitableFor: ["E-commerce sellers", "Pharma & healthcare", "Manufacturing units"],
  },
  {
    slug: "offset-printing",
    sku: "OP-6000",
    name: "Offset Printing on Boards",
    category: "packaging-printing",
    art: "sheet",
    model: "box",
    summary: "Sharp, consistent colour printing on board.",
    description: "Offset printing on board sheets for boxes, tags and inserts.",
    specs: [ex("Colours", "Up to 4-colour CMYK"), ex("Board", "Duplex, art card")],
    suitableFor: ["Retail & supermarkets", "Garments & textiles"],
  },
  {
    slug: "foiling",
    sku: "FL-6100",
    name: "Foiling",
    category: "packaging-printing",
    art: "foil",
    model: "box",
    summary: "Metallic foil accents for logos and highlights.",
    description: "Hot-foil stamping on boxes, tags and labels to make logos and details stand out.",
    specs: [ex("Foil colours", "Gold, silver, others on request")],
    suitableFor: ["Hospitality", "Garments & textiles", "Retail & supermarkets"],
  },
  {
    slug: "punching",
    sku: "PC-6200",
    name: "Punching (Die-cutting)",
    category: "packaging-printing",
    art: "die",
    model: "box",
    summary: "Clean die-cut shapes for boxes, tags and labels.",
    description: "Die-cutting printed sheets into box nets, tags and custom shapes.",
    specs: [ex("Shapes", "Box nets, tags, custom outlines")],
    suitableFor: ["Manufacturing units", "E-commerce sellers"],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export function filterProducts(category?: string | null, q?: string | null): Product[] {
  const query = q?.trim().toLowerCase() ?? "";
  return PRODUCTS.filter((p) => {
    if (category && category !== "all" && p.category !== category) return false;
    if (!query) return true;
    return [p.name, p.sku, p.summary, ...p.suitableFor].join(" ").toLowerCase().includes(query);
  });
}
