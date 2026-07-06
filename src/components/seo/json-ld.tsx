import { siteConfig } from "@/lib/site";
import { hospitals } from "@/lib/data";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logos/hca-color.svg`,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    medicalSpecialty: [
      "Oncologic",
      "Cardiovascular",
      "Orthopedic",
      "Obstetric",
      "Neurologic",
    ],
    department: hospitals.map((h) => ({
      "@type": "Hospital",
      name: h.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: h.location,
        addressCountry: "GB",
      },
    })),
    address: {
      "@type": "PostalAddress",
      addressCountry: "GB",
      addressLocality: "London",
    },
    sameAs: [
      siteConfig.socials.facebook,
      siteConfig.socials.instagram,
      siteConfig.socials.linkedin,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
