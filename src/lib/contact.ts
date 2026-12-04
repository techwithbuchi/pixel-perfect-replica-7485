export const businessContact = {
  displayPhone: "+234 70123385163",
  phoneE164: "+2347012385163",
  whatsappNumber: "2347012385163",
  whatsappMessage:
    "Hello P.D. Interior Concepts, I am interested in your interior decoration and furnishing services. I would like to make an enquiry.",
  newHomeWhatsAppMessage:
    "Hello P.D. Interior Concepts, I have just moved into a new home and would like help with furniture sourcing and complete interior furnishing. I would like to discuss my space.",
  email: "pdinteriorconcepts@gmail.com",
  address: "MB 105, Abraham Adesanya Housing Estate, Ajah, Lagos, Nigeria.",
} as const;

export const socialLinks = {
  instagram: "https://www.instagram.com/pdinteriorsconcepts?utm_source=qr&hvrq=MTBrbXY4MjBnY3UxYw==",
  facebook: "https://www.facebook.com/share/1FGwZWefyR/",
} as const;

export function createWhatsAppUrl(message = businessContact.whatsappMessage): string {
  return `https://wa.me/${businessContact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}