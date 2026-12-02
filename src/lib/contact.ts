export const businessContact = {
  displayPhone: "+234 70123385163",
  phoneE164: "+2347012385163",
  whatsappNumber: "2347012385163",
  whatsappMessage:
    "Hello P.D. Interior Concepts, I am interested in your interior decoration and furnishing services. I would like to make an enquiry.",
  email: "pdinteriorconcepts@gmail.com",
  address: "MB 105, Abraham Adesanya Housing Estate, Ajah, Lagos, Nigeria.",
} as const;

export function createWhatsAppUrl(): string {
  return `https://wa.me/${businessContact.whatsappNumber}?text=${encodeURIComponent(businessContact.whatsappMessage)}`;
}