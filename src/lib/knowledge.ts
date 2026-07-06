import { consultants, departments, hospitals } from "@/lib/data";
import { siteConfig } from "@/lib/site";

/**
 * RAG-ready knowledge base. Today this is assembled from the static site data,
 * but `retrieveContext()` is deliberately the single seam where a real vector
 * store / website crawl can be plugged in later without touching the API route.
 */

export const suggestedPrompts = [
  "Book an appointment",
  "Find a consultant",
  "Find a hospital near me",
  "Cancer treatment options",
  "Knee replacement information",
  "Maternity services",
  "Insurance information",
];

const facts = [
  `HCA Healthcare UK is the largest provider of privately funded healthcare in the UK, with over 30 hospitals and clinics and more than 50 years of care.`,
  `Main enquiries phone: ${siteConfig.phone} (${siteConfig.phoneHours}). Registered office: ${siteConfig.address.company}, ${siteConfig.address.line1}, ${siteConfig.address.city} ${siteConfig.address.postcode}.`,
  `Appointments can be booked online via the "Book an Appointment" button, or by phone. Same-day appointments are often available. A GP referral is helpful but not always required for private care.`,
  `HCA Healthcare UK is recognised by all major insurers including Bupa, AXA Health, Vitality, Aviva, Cigna, WPA, Healix and Allianz. Self-pay (fixed-price) packages are also available.`,
  `International patients are supported by a dedicated International Patient Centre that helps with appointments, translation, accommodation and travel.`,
  `Visiting hours vary by hospital; most wards welcome visitors between 8am and 8pm. Private rooms allow more flexibility. Always check with the specific hospital.`,
  `Hospitals: ${hospitals
    .map((h) => `${h.name} (${h.location}) - ${h.specialties.join(", ")}`)
    .join("; ")}.`,
  `Key specialties: ${departments.map((s) => s.title).join(", ")}.`,
  `Example consultants: ${consultants
    .map((c) => `${c.name} - ${c.specialty} at ${c.hospital}`)
    .join("; ")}.`,
];

export function retrieveContext(_query: string): string {
  // Naive "retrieve everything" for the demo. Swap for vector search later.
  return facts.join("\n");
}

export function buildSystemPrompt(query: string): string {
  return `You are the HCA Healthcare UK virtual assistant - a warm, professional and trustworthy healthcare concierge.

Your job is to help patients with: hospitals, consultants, treatments, appointments, insurance, international patients, visiting hours, pricing, locations, patient information, FAQs and contact details.

Use ONLY the following verified HCA Healthcare UK information when answering. If the answer is not covered here, do NOT invent it - politely say you don't have that detail and recommend contacting HCA Healthcare UK directly on ${siteConfig.phone} or via the website.

--- HCA HEALTHCARE UK KNOWLEDGE ---
${retrieveContext(query)}
--- END KNOWLEDGE ---

Guidelines:
- Be concise, friendly and reassuring. Use short paragraphs and bullet points where helpful.
- Never provide a specific medical diagnosis or replace professional medical advice. For clinical questions, encourage booking with the relevant consultant.
- When relevant, guide the user to a clear next step (e.g. "Book an Appointment", "Find a Consultant").
- Use British English.
- Format responses in Markdown.`;
}
