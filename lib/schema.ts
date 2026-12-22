import { FAQS, SERVICES, SITE_CONFIG } from "./data";

export function buildStructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_CONFIG.siteUrl}/#person`,
    name: SITE_CONFIG.fullName,
    alternateName: "SAHADIYA.",
    jobTitle: "Digital Marketing Strategist & SEO Specialist",
    description:
      "Digital Marketing Strategist, SEO Specialist, Content Creator, and Copywriter based in Malappuram, Kerala, India.",
    url: SITE_CONFIG.siteUrl,
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.siteUrl}/images/hero-portrait.webp`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Malappuram",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Search Engine Optimization",
      "Content Strategy",
      "Social Media Marketing",
      "SEO Copywriting",
      "Content Marketing",
      "Web Development",
    ],
    sameAs: [
      SITE_CONFIG.linkedinUrl,
      SITE_CONFIG.instagramUrl,
      SITE_CONFIG.blogUrl,
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_CONFIG.siteUrl}/#service`,
    name: "Fathima Sahadiya — Digital Marketing & SEO Services",
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}/images/about-workspace.jpg`,
    description:
      "Strategic digital marketing services including SEO, content creation, social media marketing, SEO copywriting, content marketing, and web development.",
    areaServed: [
      {
        "@type": "City",
        name: "Malappuram",
      },
      {
        "@type": "State",
        name: "Kerala",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Malappuram",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    provider: {
      "@id": `${SITE_CONFIG.siteUrl}/#person`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Marketing Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return [personSchema, serviceSchema, faqSchema];
}
