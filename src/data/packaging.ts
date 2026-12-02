/**
 * Packaging page content. Box styles and options are common industry examples.
 * TODO: verify with client — which styles, boards, sizes and finishes are actually offered.
 */
export const BOX_STYLES = [
  { id: "tuck-end", label: "Tuck-end carton", use: "Cosmetics, pharma, small retail products", note: "Top and bottom flaps tuck in. Flat-packed for storage." },
  { id: "crash-lock", label: "Crash-lock bottom", use: "Heavier items, quick assembly", note: "Bottom locks automatically when the box is opened out." },
  { id: "sleeve", label: "Sleeve box", use: "Gifting, premium presentation", note: "A printed sleeve slides over an inner tray." },
  { id: "mailer", label: "Mailer box", use: "E-commerce shipping", note: "Self-locking, sturdy, opens from the top." },
] as const;

export const BOARDS = [
  { name: "Duplex board", detail: "Smooth printable face — typical for retail cartons." },
  { name: "Kraft board", detail: "Natural brown, uncoated — for an honest, eco look." },
  { name: "Corrugated", detail: "Fluted board for shipping and heavier products." },
] as const;

export const FINISHES_INFO = [
  { name: "Offset print", detail: "Full-colour printing for logos, photos and detail." },
  { name: "Matt / gloss lamination", detail: "Protects the print and sets the look." },
  { name: "Foil stamping", detail: "Metallic accents on logos and borders." },
  { name: "Die-cut & punching", detail: "Cut and creased to the exact box shape." },
] as const;

export const ARTWORK_CHECKLIST = [
  "Vector files (PDF, AI, EPS or CDR) with fonts converted to outlines",
  "Add 3 mm bleed beyond the cut line",
  "Keep important text at least 3 mm inside the fold lines",
  "Colours as CMYK or Pantone references",
  "No dieline yet? Send the box size and we'll prepare one for approval",
] as const;

export const PACKAGING_FAQ = [
  { q: "Can you make a box in a custom size?", a: "Yes. Send the length, width and height — or the product itself — and we will prepare a dieline for you to approve." },
  { q: "Do you do small runs?", a: "Tell us the quantity you need and we will confirm what is practical. Ask about both small and large runs." },
  { q: "Can I see a sample first?", a: "Ask when you request your quote. We will confirm what sampling or proofing is possible for your job." },
  { q: "What if I don't have artwork?", a: "Send your logo and details, or a reference, and we will advise on the next step." },
] as const;
