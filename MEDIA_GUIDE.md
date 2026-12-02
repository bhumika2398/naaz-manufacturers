# Media Guide — Naaz Manufacturers

The site uses **no stock photos and no external image links**. Visuals come from:

1. **Live 3D renders** (hero roll, Product Explorer, sheet-to-box) — procedural, nothing to download.
2. **Flat SVG product illustrations** (`src/components/ui/ProductArt.tsx`) drawn on the surface colour.
3. **Large typography.**

Real photos from the owner are always preferred. Every slot below shows a tasteful illustrated
fallback until a photo is added, so nothing ever appears broken.

## Photo treatment

- Photos are displayed **high-contrast black & white** with an orange tint on hover (CSS — no editing needed).
- Warm, natural light; plain paper-toned background; shallow depth of field.
- Crops: **4:5** portraits, **3:2** cards, **1:1** product page. JPG or WebP, ~80 quality, ≥ 1600 px on the long edge.
- Don't bake in rounded corners or borders — CSS adds a 3px radius. Next.js serves AVIF/WebP automatically.

## 1 · Owner photos (highest priority)

Save to `public/images/real/`, then set the path in `src/lib/media.ts` → `REAL_PHOTOS`.

| Slot | File | Ratio | What to shoot | Shown on |
| --- | --- | --- | --- | --- |
| `shop` | `shop.jpg` | 4:5 and 3:2 | Shop front or counter with stock on shelves | Home "About", About page |
| `signboard` | `signboard.jpg` | 3:2 / 4:5 | Signboard, straight-on, daylight | Home "About", About page |
| `team` | `team-at-work.jpg` | 4:5 | Hands packing rolls or printing labels (faces optional) | About page |

## 2 · Product photos (optional)

Save to `public/images/products/` and add `photo: "/images/products/<file>"` to the product in
`src/data/products.ts`. The photo then replaces both the illustration and the 3D viewer on that product.

| Product (slug) | Suggested file | Ratio | Shoot |
| --- | --- | --- | --- |
| barcode-labels | `barcode-labels.jpg` | 3:2 | A label roll on the counter, a few labels peeled |
| custom-stickers | `custom-stickers.jpg` | 3:2 | Sheet/roll of a real customer sticker (with permission) |
| paper-tags | `paper-tags.jpg` | 3:2 | Hang tags with strings |
| luggage-tags | `luggage-tags.jpg` | 3:2 | Luggage tag on a bag handle |
| thermal-paper-rolls | `thermal-paper-rolls.jpg` | 3:2 | Stack of receipt rolls |
| ttr-ribbon-rolls | `ttr-ribbon-rolls.jpg` | 3:2 | Ribbon rolls standing on end |
| printer-ribbons | `printer-ribbons.jpg` | 3:2 | Ribbon cartridges |
| barcode-printers | `barcode-printers.jpg` | 3:2 | A printer feeding a label |
| barcode-solutions | `barcode-solutions.jpg` | 3:2 | Printer + labels + ribbon together |
| custom-boxes | `custom-boxes.jpg` | 3:2 | Printed box, closed, three-quarter view |
| offset-printing | `offset-printing.jpg` | 3:2 | Printed board sheet |
| foiling | `foiling.jpg` | 3:2 | Close-up of a foiled logo |
| punching | `punching.jpg` | 3:2 | Die-cut sheet with the net popped out |

## 3 · Optional video

None is used. If added later (e.g. a label printer at work), keep it silent, ≤ 6 MB, with a poster
image, and place it inside a section — never behind text.

## Hero image (optional)

The hero shows live 3D metal gears (desktop) or a static metal illustration. To use a real photo instead, save a
dark, high-contrast machinery or label-printing shot as `public/images/hero/hero.jpg` (2400×1400, subject on the
right, ≤ 400 KB) and set `HERO_IMAGE = "/images/hero/hero.jpg"` in `src/lib/media.ts`.
