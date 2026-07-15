// Extracted from https://shreedevratna.com (footer + policy pages)
export const siteInfo = {
  brand: "Shree Dev Ratna",
  domain: "shreedevratna.com",
  effectiveDate: "14 May 2026",
  phone: "+91 96645 93780",
  phoneRaw: "919664593780",
  emailSupport: "support@shreedevratna.com",
  emailHelp: "Help.shreedevratna@Gmail.com",
  whatsapp: "https://wa.me/919664593780",
  instagram: "https://instagram.com/shreedevratna",
  facebook: "https://facebook.com/shreedevratna",
  address: {
    line1: "Shop-9, 3rd Floor, Yogi Arced",
    line2: "Opp. Gruham Empayar, Kosad",
    city: "Amroli, Surat",
    state: "Gujarat",
    pincode: "394107",
    country: "India",
  },
  hours: "Mon – Sat · 10:00 AM – 8:00 PM IST",
} as const;

export const addressLine = () => {
  const a = siteInfo.address;
  return `${a.line1}, ${a.line2}, ${a.city} ${a.pincode}, ${a.country}`;
};
