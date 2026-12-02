/**
 * Owner's real photos — preferred over anything else wherever supplied.
 * Put files in /public/images/real/ and set the path here, e.g. "/images/real/shop.jpg".
 * Empty = an illustrated placeholder is shown. See MEDIA_GUIDE.md.
 * TODO: verify with client — request shop, signboard and team photos.
 */
export const REAL_PHOTOS = {
  shop: "",
  signboard: "",
  team: "",
} as const satisfies Record<string, string>;

export type RealPhotoSlot = keyof typeof REAL_PHOTOS;

/**
 * Optional real hero photo (dark, high-contrast machinery / label-printing shot).
 * Set e.g. "/images/hero/hero.jpg" to replace the 3D / SVG artwork in the hero. See MEDIA_GUIDE.md.
 */
export const HERO_IMAGE: string = "";
