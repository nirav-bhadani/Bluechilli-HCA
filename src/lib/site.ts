export const siteConfig = {
  name: "HCA Healthcare UK",
  shortName: "HCA UK",
  description:
    "The largest private healthcare provider in the UK. World-class hospitals, over 3,000 leading consultants and advanced treatments - expert care, focused on you.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og.png",
  twitter: "@HCAHealthcareUK",
  // Real HCA Healthcare UK details (from hcahealthcare.co.uk)
  phone: "020 7079 4344",
  phoneHours: "Mon–Fri, 8am–6pm",
  pressPhone: "020 3794 3624",
  address: {
    company: "HCA International Limited",
    line1: "2 Cavendish Square",
    city: "London",
    postcode: "W1G 0PU",
    country: "England",
  },
  official: "https://www.hcahealthcare.co.uk",
  socials: {
    facebook: "https://www.facebook.com/HCAHealthcareUK",
    instagram: "https://www.instagram.com/hcahealthcareuk/",
    linkedin: "https://www.linkedin.com/company/hca-international-ltd/",
  },
  // Verified against the live hcahealthcare.co.uk navigation & footer.
  links: {
    departments: "https://www.hcahealthcare.co.uk/services/treatments",
    services: "https://www.hcahealthcare.co.uk/services",
    tests: "https://www.hcahealthcare.co.uk/tests-and-scans",
    consultants: "https://www.hcahealthcare.co.uk/finder/step-intro",
    locations: "https://www.hcahealthcare.co.uk/locations/find-a-hospital-or-clinic",
    patients: "https://www.hcahealthcare.co.uk/patient-and-visitor-information",
    contact: "https://www.hcahealthcare.co.uk/contact-us",
    about: "https://www.hcahealthcare.co.uk/about-us",
    careers: "https://www.hcahealthcare.co.uk/careers",
    payBill: "https://www.hcahealthcare.co.uk/payment",
    business: "https://www.hcahealthcare.co.uk/healthcare-for-business",
    professionals: "https://www.hcahealthcare.co.uk/for-healthcare-professionals",
    gp: "https://www.hcahealthcare.co.uk/services/gp-and-urgent-care",
    privacy: "https://www.hcahealthcare.co.uk/legal/privacy-policy",
    terms: "https://www.hcahealthcare.co.uk/legal",
    cookies: "https://www.hcahealthcare.co.uk/legal",
    accessibility: "https://www.hcahealthcare.co.uk/legal",
    complaints: "https://www.hcahealthcare.co.uk/contact-us/feedback-and-complaints",
  },
};

export type NavItem = {
  label: string;
  href: string;
  section?: string;
  description?: string;
};

// In-page anchors to the redesigned homepage sections (single-page demo).
export const primaryNav: NavItem[] = [
  { label: "Departments", href: "#departments", description: "Clinical specialties" },
  { label: "Services", href: "#services", description: "How we care for you" },
  { label: "Find a Consultant", href: "#specialist", description: "3,000+ specialists" },
  { label: "Locations", href: "#locations", description: "Hospitals & clinics" },
  { label: "Patients", href: "#accessing", description: "Insurance & self-pay" },
];

// External links to the official HCA site, used in the utility bar / footer.
export const utilityNav: NavItem[] = [
  { label: "For Business", href: siteConfig.links.business },
  { label: "For Healthcare Professionals", href: siteConfig.links.professionals },
  { label: "Pay My Bill", href: siteConfig.links.payBill },
  { label: "About HCA UK", href: siteConfig.links.about },
  { label: "Careers", href: siteConfig.links.careers },
];
