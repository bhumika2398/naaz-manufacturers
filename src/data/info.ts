import type { CategoryId } from "@/types";

/**
 * Helpful guidance shown on product pages. Written as how-to advice, not as claims about
 * Naaz Manufacturers. TODO: verify with client — lead times, minimums and sample policy.
 */
export interface CategoryInfo {
  highlights: string[];
  whatToSend: string[];
  faqs: { q: string; a: string }[];
}

export const CATEGORY_INFO: Record<CategoryId, CategoryInfo> = {
  "labels-tags": {
    highlights: ["Matched to your printer and application", "Roll or sheet supply, blank or pre-printed", "Material and adhesive chosen for the surface", "Small and large quantities"],
    whatToSend: ["Label size (width × height) and core size", "Your printer make and model", "What the label sticks to (carton, plastic, garment, freezer, etc.)", "Approximate quantity and how often you reorder", "Artwork, if the labels are pre-printed"],
    faqs: [
      { q: "How do I know which label size I need?", a: "Measure the space on your product or carton, or send us a photo or an existing label. We will suggest a size that fits your printer's width." },
      { q: "Direct thermal or thermal transfer?", a: "Direct thermal needs no ribbon and suits short-life labels such as shipping or weighing. Thermal transfer uses a ribbon and lasts longer — better for products, storage and handling." },
      { q: "Can you print my design on the labels?", a: "Yes. Send artwork or a description and we will confirm what is possible and what we need from you." },
      { q: "Is there a minimum order?", a: "Tell us your quantity and we will confirm what is practical. Small first orders are fine to ask about." },
    ],
  },
  "thermal-consumables": {
    highlights: ["Right width and diameter for your machine", "Ribbon type matched to the label material", "Core sizes for common printers", "Regular supply for busy counters and warehouses"],
    whatToSend: ["Printer or billing machine make and model", "Roll width and, if known, outer diameter", "For ribbons: label material, ribbon width and length, ink side", "Approximate monthly usage"],
    faqs: [
      { q: "Which ribbon should I choose?", a: "Wax suits paper labels, wax-resin suits coated paper and some synthetics, resin suits polyester and harsh conditions. Tell us your label and we will match it." },
      { q: "How do I choose the right thermal paper roll?", a: "Match the roll width and diameter to your machine. If unsure, send the model or the size printed on your current roll." },
      { q: "Will it fit my printer?", a: "Share your printer model and we will confirm compatibility before you order." },
    ],
  },
  "barcode-hardware": {
    highlights: ["Printer choice based on your volume and label size", "Supplied with matching labels and ribbon", "Help setting up so barcodes print clean and scan first time", "Support from a local supplier"],
    whatToSend: ["Where the printer will be used (counter, packing bench, warehouse)", "Label size you print", "How many labels per day (roughly)", "Connection you need (USB, network)", "Software or system it must work with"],
    faqs: [
      { q: "Which printer is right for me?", a: "It depends on label size, daily volume and where it sits. Tell us those three things and we will suggest suitable options." },
      { q: "Can you supply labels and ribbon together with the printer?", a: "Yes — that is the idea of a barcode solution: printer, labels and ribbon matched so everything works together." },
      { q: "My barcodes are faded or won't scan. Can you help?", a: "Usually it is a mismatch between label, ribbon and printer settings. Send details or a photo and we will advise." },
    ],
  },
  "packaging-printing": {
    highlights: ["Boxes made to your dimensions", "Offset printing, foiling and punching available", "Board and finish chosen for your product", "Artwork check before production"],
    whatToSend: ["Box size (length × width × height) or the product to be packed", "Box style (tuck-end, crash-lock, sleeve, etc.) if you have a preference", "Artwork or logo files (PDF, AI, EPS, CDR, PNG)", "Finish wanted (matt, gloss, foil)", "Approximate quantity"],
    faqs: [
      { q: "Can you make a box to my exact size?", a: "Yes. Send the dimensions or the product and we will prepare a dieline for approval." },
      { q: "What artwork files do you need?", a: "Vector files (PDF, AI, EPS, CDR) with fonts outlined are ideal. High-resolution images also work for simple designs." },
      { q: "Do I get a sample before the full order?", a: "Ask when you request the quote — we will confirm what sampling is possible." },
      { q: "What is foiling and punching?", a: "Foiling stamps a metallic accent on the box. Punching (die-cutting) cuts and creases the printed sheet into the box shape." },
    ],
  },
};

export const ORDER_STEPS = [
  { title: "Add to basket", body: "Add the products you need with quantity and size notes." },
  { title: "Send your request", body: "Review the basket and send one quote request." },
  { title: "We reply with a quote", body: "We confirm specs, advise on the right match and quote." },
  { title: "Approve and receive", body: "Confirm the proof or sample, and we produce and deliver." },
] as const;
