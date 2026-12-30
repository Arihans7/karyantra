/** Business details. Change them here and every page, link and search tag follows. */

// Once you buy a domain, set NEXT_PUBLIC_SITE_URL in Vercel (for example https://karyantra.com).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://karyantra.vercel.app")
).replace(/\/$/, "");

export const SITE = {
  name: "Karyantra",
  phone: "+919022153449",
  phoneDisplay: "+91 90221 53449",
  email: "b.17vansh@gmail.com",
  whatsapp: "919022153449",
  city: "Amravati",
  state: "Maharashtra",
  founders: ["Arihans Khot", "Vansh Bhagat"],
} as const;
