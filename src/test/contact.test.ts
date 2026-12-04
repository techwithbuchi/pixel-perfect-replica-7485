import { describe, expect, it } from "vitest";

import { businessContact, createWhatsAppUrl, socialLinks } from "@/lib/contact";

describe("P.D. Interior Concepts contact links", () => {
  it("opens the supplied WhatsApp number with the supplied enquiry message", () => {
    expect(createWhatsAppUrl()).toBe(
      "https://wa.me/2347012385163?text=Hello%20P.D.%20Interior%20Concepts%2C%20I%20am%20interested%20in%20your%20interior%20decoration%20and%20furnishing%20services.%20I%20would%20like%20to%20make%20an%20enquiry.",
    );
  });

  it("uses the supplied Instagram and Facebook pages", () => {
    expect(socialLinks).toEqual({
      instagram: "https://www.instagram.com/pdinteriorsconcepts?utm_source=qr&hvrq=MTBrbXY4MjBnY3UxYw==",
      facebook: "https://www.facebook.com/share/1FGwZWefyR/",
    });
  });

  it("opens a new-home enquiry with its tailored message", () => {
    expect(createWhatsAppUrl(businessContact.newHomeWhatsAppMessage)).toBe(
      "https://wa.me/2347012385163?text=Hello%20P.D.%20Interior%20Concepts%2C%20I%20have%20just%20moved%20into%20a%20new%20home%20and%20would%20like%20help%20with%20furniture%20sourcing%20and%20complete%20interior%20furnishing.%20I%20would%20like%20to%20discuss%20my%20space.",
    );
  });
});