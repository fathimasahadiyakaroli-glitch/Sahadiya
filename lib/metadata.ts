import type { Metadata } from "next";
import { SITE_CONFIG } from "./data";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Fathima Sahadiya | Digital Marketing Strategist in Malappuram",
    template: "%s | Fathima Sahadiya",
  },
  description:
    "Explore Fathima Sahadiya's portfolio. A Digital Marketing Strategist in Malappuram, Kerala, specialising in SEO, content creation, social media marketing, and copywriting.",
  keywords: [
    "Digital Marketing Strategist in Malappuram",
    "Digital Marketing Strategist in Kerala",
    "SEO Specialist in Malappuram",
    "SEO Services in Kerala",
    "Content Creator in Malappuram",
    "Social Media Marketing",
    "SEO Copywriting",
    "Digital Marketing Services in Kerala",
    "Fathima Sahadiya",
  ],
  authors: [{ name: SITE_CONFIG.fullName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.fullName,
  publisher: SITE_CONFIG.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: "Fathima Sahadiya — Digital Marketing Portfolio",
    title: "Fathima Sahadiya | Digital Marketing Strategist in Malappuram",
    description:
      "Digital Marketing Strategist, SEO Specialist, Content Creator, and Copywriter in Malappuram, Kerala helping businesses grow through strategic digital experiences.",
    images: [
      {
        url: "/images/hero-portrait.webp",
        width: 800,
        height: 1200,
        alt: "Fathima Sahadiya — Digital Marketing Strategist in Malappuram, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fathima Sahadiya | Digital Marketing Strategist in Malappuram",
    description:
      "Digital Marketing Strategist in Malappuram, Kerala specialising in SEO, content creation, social media marketing, copywriting, and web development.",
    images: ["/images/hero-portrait.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
