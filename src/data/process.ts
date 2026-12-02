/** "Flat sheet to box" scroll story. */
export const BOX_PROCESS = [
  { id: "artwork", number: "01", title: "Artwork", description: "You send the design and box size. We check the dieline." },
  { id: "print", number: "02", title: "Offset print", description: "The flat board sheet is printed in colour." },
  { id: "foil", number: "03", title: "Foiling", description: "Foil is stamped onto the logo or highlights." },
  { id: "punch", number: "04", title: "Punching", description: "A die cuts and creases the exact box net." },
  { id: "fold", number: "05", title: "Box", description: "The net is folded and glued into your box." },
] as const;

/** Thin-rule accordion on the home and services pages. */
export const CAPABILITIES = [
  { id: "offset", title: "Offset printing", body: "Colour printing on board sheets for boxes, tags and inserts — consistent colour across a run.", spec: "Board sheets · CMYK (example)" },
  { id: "foiling", title: "Foiling", body: "Hot-foil stamping for logos, borders and highlights on boxes, tags and labels.", spec: "Gold · silver · on request" },
  { id: "punching", title: "Punching (die-cutting)", body: "Cutting and creasing printed sheets into box nets, tags and custom shapes.", spec: "Box nets · tags · custom outlines" },
  { id: "boxes", title: "Box manufacturing", body: "Custom boxes and cartons made to your dimensions, printed and finished to brief.", spec: "Made to size · small & large runs" },
] as const;

export const BARCODE_STEPS = [
  { number: "01", title: "Label", body: "Size, material and adhesive chosen for what you're labelling — shelves, cartons, garments or freezers." },
  { number: "02", title: "Ribbon", body: "Wax, wax-resin or resin matched to the label so barcodes print sharp and don't smudge." },
  { number: "03", title: "Printer", body: "A printer for your volume — or help setting up the one you already have." },
] as const;
