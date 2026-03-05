export const SITE_CONFIG = {
  name: "Millionaire Doctors",
  tagline: "India's Leading Growth Agency for Medspas & Aesthetic Clinics",
  description:
    "We help Medspas and aesthetic clinics in India 3X their revenue with AI-powered ads, video content, lead management, and sales training.",
  url: "https://millionairedoctors.in",
  email: "contact@millionairedoctors.in",
  phone: "+91-7605828874",
  whatsappNumber: "917605828874",
  whatsappMessage:
    "Hi, I'm interested in growing my clinic's revenue. Can we talk?",
  calendlyUrl: "https://calendly.com/millionairedoctors/strategy-call",
  social: {
    instagram: "https://instagram.com/millionairedoctors.in",
    youtube: "https://youtube.com/@millionairedoctors",
    linkedin: "https://linkedin.com/company/millionairedoctors",
    facebook: "https://facebook.com/millionairedoctors",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
