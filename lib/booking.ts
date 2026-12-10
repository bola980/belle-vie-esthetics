/**
 * Booking links for Belle Vie Esthetics.
 * Today the studio books through one GlossGenius page. The array shape
 * below is deliberate: when the studio launches dual-specialist booking,
 * add a second entry here (for example Christiane Bertelli on Vagaro)
 * and the header, menu and focus band will offer both without rework.
 */
export const BOOKING_URL =
  "https://belleviebyandreiamiranda.glossgenius.com/";

export const BOOKING_LINKS = [
  { label: "Book on GlossGenius", href: BOOKING_URL },
] as const;

export const PHONE_DISPLAY = "(508) 330-1303";
export const PHONE_HREF = "tel:+15083301303";
export const ADDRESS = "182 W Central St, Suite 203, Natick, MA 01760";
export const INSTAGRAM_HANDLE = "@bellevienatick";
export const INSTAGRAM_URL = "https://www.instagram.com/bellevienatick/";
