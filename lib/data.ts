export type ServiceItem = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  iconName:
    | "Search"
    | "Sparkles"
    | "Share2"
    | "PenTool"
    | "BookOpen"
    | "Layout";
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  focus: string;
};

export type ProjectCategory =
  | "All"
  | "SEO Projects"
  | "Social Media Campaigns"
  | "Content Creation"
  | "Website Development"
  | "Copywriting";

export type ProjectItem = {
  id: string;
  category: Exclude<ProjectCategory, "All">;
  title: string;
  summary: string;
  role: string;
  tools: string[];
  image: string;
  imageAlt: string;
  isPlaceholder: true;
  placeholderNote: string;
  scopeHighlights: string[];
};

export type WhyCard = {
  title: string;
  description: string;
  tag: string;
};

export type ToolGroup = {
  category: string;
  tools: {
    name: string;
    role: string;
    id:
      | "ga4"
      | "gsc"
      | "gads"
      | "meta"
      | "wordpress"
      | "canva"
      | "chatgpt"
      | "trends";
  }[];
};

export type TestimonialItem = {
  id: string;
  clientName: string;
  businessName: string;
  clientUrl?: string;
  initials: string;
  serviceProvided: string;
  feedback: string;
  isPlaceholder: boolean;
};

export type BlogPostLink = {
  title: string;
  category: string;
  href: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const SITE_CONFIG = {
  brandName: "SAHADIYA.",
  fullName: "Fathima Sahadiya",
  title: "Digital Marketing Strategist | SEO Specialist | Content Creator | Copywriter",
  location: "Malappuram, Kerala, India",
  availability: "Available for Freelance Projects & Collaborations",
  email: "fathimasahadiyakaroli@gmail.com",
  phoneDisplay: "+91 97783 43451",
  whatsappUrl:
    "https://wa.me/919778343451?text=Hi%20Fathima%20Sahadiya%2C%20I%20would%20like%20to%20discuss%20a%20digital%20marketing%20project.",
  linkedinUrl: "https://www.linkedin.com/in/fathima-sahadiya-65126641b",
  instagramHandle: "@wordedbysahadiya",
  instagramUrl: "https://www.instagram.com/wordedbysahadiya",
  youtubePlaceholderUrl: "",
  blogUrl: "https://fathimasahadiya.com/blog/",
  legacySiteUrl: "https://fathimasahadiya.com/",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://fathimasahadiya.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const FOCUS_STRIP_ITEMS = [
  "SEO",
  "Content Strategy",
  "Social Media Marketing",
  "Copywriting",
  "Web Development",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "seo",
    number: "01",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    description:
      "Improve your website's search visibility, attract relevant traffic, and build sustainable organic growth through strategic SEO.",
    deliverables: [
      "Technical & on-page SEO audits",
      "Keyword research aligned with buyer intent",
      "Local SEO positioning for Kerala & regional markets",
      "Search Console monitoring & content optimization",
    ],
    idealFor: "Businesses seeking consistent organic leads without relying solely on ad spend.",
    iconName: "Search",
  },
  {
    id: "content-creation",
    number: "02",
    title: "Content Creation",
    shortTitle: "Content Creation",
    description:
      "Create engaging, valuable, and audience-focused content that communicates your brand message and builds connections.",
    deliverables: [
      "Brand-aligned visual & editorial concepts",
      "Short-form scripts, reels & carousel frameworks",
      "Campaign storytelling tailored to audience stages",
      "Consistent visual direction and brand voice",
    ],
    idealFor: "Founders and brands wanting memorable, cohesive storytelling across digital touchpoints.",
    iconName: "Sparkles",
  },
  {
    id: "social-media-marketing",
    number: "03",
    title: "Social Media Marketing",
    shortTitle: "Social Media Marketing",
    description:
      "Build a strong social media presence through strategic planning, creative campaigns, and consistent brand communication.",
    deliverables: [
      "Monthly content calendars & platform positioning",
      "Campaign planning for launches & brand awareness",
      "Audience engagement & community messaging",
      "Performance review via Meta & platform insights",
    ],
    idealFor: "Growing brands looking to turn passive followers into engaged business prospects.",
    iconName: "Share2",
  },
  {
    id: "seo-copywriting",
    number: "04",
    title: "SEO Copywriting",
    shortTitle: "SEO Copywriting",
    description:
      "Combine search intent, persuasive writing, and strategic messaging to create content that attracts and converts.",
    deliverables: [
      "High-converting website & landing page copy",
      "Search-structured service pages & blog articles",
      "Clear value propositions and CTA messaging",
      "Tone-of-voice refinement for brand trust",
    ],
    idealFor: "Companies whose websites receive traffic but struggle to convert visitors into enquiries.",
    iconName: "PenTool",
  },
  {
    id: "content-marketing",
    number: "05",
    title: "Content Marketing",
    shortTitle: "Content Marketing",
    description:
      "Develop meaningful content strategies that educate audiences, establish brand authority, and support business growth.",
    deliverables: [
      "Full-funnel editorial & topic cluster planning",
      "Authority-building guides & educational assets",
      "Distribution alignment across search and social",
      "Editorial calendars built around business goals",
    ],
    idealFor: "Startups and service businesses building long-term credibility and category trust.",
    iconName: "BookOpen",
  },
  {
    id: "web-development",
    number: "06",
    title: "Web Development",
    shortTitle: "Web Development",
    description:
      "Create modern, responsive, user-friendly websites designed to strengthen your brand and generate business enquiries.",
    deliverables: [
      "Conversion-focused responsive landing pages & sites",
      "Clean SEO-ready structure & semantic markup",
      "WordPress & modern Next.js implementations",
      "Mobile-first UX & speed-conscious builds",
    ],
    idealFor: "Business owners needing a fast, credible web presence built to capture leads.",
    iconName: "Layout",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Research",
    description: "Understand the business, competitors, audience, and market.",
    focus: "Discovery & Audit",
  },
  {
    number: "02",
    title: "Strategy",
    description: "Develop a clear marketing strategy aligned with business objectives.",
    focus: "Roadmap & Positioning",
  },
  {
    number: "03",
    title: "Execution",
    description: "Create and implement content, SEO, and digital campaigns.",
    focus: "Creation & Launch",
  },
  {
    number: "04",
    title: "Optimization",
    description: "Analyse performance, identify opportunities, and improve results.",
    focus: "Review & Refinement",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "SEO Projects",
  "Social Media Campaigns",
  "Content Creation",
  "Website Development",
  "Copywriting",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "seo-architecture-placeholder",
    category: "SEO Projects",
    title: "Regional Search Visibility & Content Architecture",
    summary:
      "Structured keyword mapping, on-page optimization framework, and local search architecture designed for service businesses targeting Kerala markets.",
    role: "SEO Strategist & Copywriter",
    tools: ["Google Search Console", "Google Analytics 4", "Google Trends"],
    image: "/images/project-seo.svg",
    imageAlt:
      "Abstract obsidian and mint architectural search growth visualization representing SEO project placeholder",
    isPlaceholder: true,
    placeholderNote:
      "Illustrative placeholder project — replace with verified client scope and live case study details.",
    scopeHighlights: [
      "Search intent segmentation across core service pages",
      "On-page heading hierarchy, internal linking, and metadata blueprint",
      "Local search positioning structure for Malappuram and Kerala queries",
    ],
  },
  {
    id: "social-campaign-placeholder",
    category: "Social Media Campaigns",
    title: "Brand Launch & Social Storytelling Framework",
    summary:
      "End-to-end social campaign concept combining audience-first content pillars, cohesive visual direction, and structured engagement messaging.",
    role: "Digital Marketing Strategist",
    tools: ["Meta Ads Manager", "Canva", "Google Trends"],
    image: "/images/project-social.jpg",
    imageAlt:
      "Minimalist dark smartphone surrounded by frosted glass cards representing social media campaign placeholder",
    isPlaceholder: true,
    placeholderNote:
      "Illustrative placeholder project — replace with verified campaign briefs and approved brand visuals.",
    scopeHighlights: [
      "Content pillar definition (education, trust, conversion)",
      "Monthly editorial calendar and campaign rollout cadence",
      "Audience-aligned caption hooks and call-to-action flows",
    ],
  },
  {
    id: "content-creation-placeholder",
    category: "Content Creation",
    title: "Editorial Brand Content & Visual Direction System",
    summary:
      "Cohesive visual templates, content guidelines, and storytelling assets built to help growing brands communicate with clarity and consistency.",
    role: "Content Creator & Strategist",
    tools: ["Canva", "ChatGPT", "Google Analytics 4"],
    image: "/images/project-content.jpg",
    imageAlt:
      "Dark slate stationery and fluted glass flat-lay representing editorial content creation placeholder",
    isPlaceholder: true,
    placeholderNote:
      "Illustrative placeholder project — replace with published content deliverables and brand assets.",
    scopeHighlights: [
      "Reusable editorial layout system for digital channels",
      "Audience research translated into educational content formats",
      "Consistent brand tone across short-form and long-form formats",
    ],
  },
  {
    id: "web-development-placeholder",
    category: "Website Development",
    title: "Conversion-Focused Business Website Concept",
    summary:
      "Responsive, SEO-structured business website design engineered to establish immediate credibility and guide visitors toward enquiry actions.",
    role: "Web Developer & UX Copywriter",
    tools: ["WordPress", "Google Search Console", "Google Analytics 4"],
    image: "/images/project-web.jpg",
    imageAlt:
      "Floating smoked-glass wireframe layers representing website development placeholder",
    isPlaceholder: true,
    placeholderNote:
      "Illustrative placeholder project — replace with live website URL, build notes, and client brief.",
    scopeHighlights: [
      "Clear above-the-fold value proposition and mobile-first UX",
      "Technical SEO fundamentals: clean semantic HTML and fast asset delivery",
      "Frictionless enquiry funnel with clear service selection",
    ],
  },
  {
    id: "copywriting-placeholder",
    category: "Copywriting",
    title: "Persuasive Website & Landing Page Messaging",
    summary:
      "Conversion-oriented copywriting framework pairing customer pain points, clear positioning, and search-friendly page structure.",
    role: "SEO Copywriter",
    tools: ["Google Trends", "ChatGPT", "Google Search Console"],
    image: "/images/project-copywriting.jpg",
    imageAlt:
      "Sculptural dark fountain pen and tactile keycaps beside fluted glass representing copywriting placeholder",
    isPlaceholder: true,
    placeholderNote:
      "Illustrative placeholder project — replace with approved website copy samples and client context.",
    scopeHighlights: [
      "Audience objection mapping and value-first headline hierarchy",
      "Search-aware service descriptions written for human decision-makers",
      "Cohesive microcopy for CTAs, forms, and trust sections",
    ],
  },
];

export const WHY_CARDS: WhyCard[] = [
  {
    tag: "01 / CLARITY",
    title: "Strategy Before Execution",
    description:
      "Every campaign, piece of content, and webpage begins with understanding your market, offer, and audience—never random posting.",
  },
  {
    tag: "02 / CONNECTION",
    title: "Creative and Audience-Focused Thinking",
    description:
      "Ideas are crafted to resonate with real buyers, translating complex business value into clear, memorable brand communication.",
  },
  {
    tag: "03 / PRECISION",
    title: "Data-Driven Decisions",
    description:
      "Search insights, analytics, and audience behaviour guide what gets refined, scaled, and prioritized for meaningful return.",
  },
  {
    tag: "04 / PARTNERSHIP",
    title: "Consistent Communication",
    description:
      "Transparent timelines, structured updates, and collaborative alignment so business owners always know what is happening and why.",
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: "SEO & Analytics",
    tools: [
      {
        name: "Google Analytics 4",
        role: "Audience & behaviour tracking",
        id: "ga4",
      },
      {
        name: "Google Search Console",
        role: "Search indexing & query insights",
        id: "gsc",
      },
      {
        name: "Google Trends",
        role: "Search demand & topic timing",
        id: "trends",
      },
    ],
  },
  {
    category: "Marketing & Advertising",
    tools: [
      {
        name: "Google Ads",
        role: "Search intent & paid campaigns",
        id: "gads",
      },
      {
        name: "Meta Ads Manager",
        role: "Social campaign targeting",
        id: "meta",
      },
    ],
  },
  {
    category: "Content & Design",
    tools: [
      {
        name: "Canva",
        role: "Campaign visuals & brand assets",
        id: "canva",
      },
    ],
  },
  {
    category: "Web Development & AI",
    tools: [
      {
        name: "WordPress",
        role: "Flexible business websites & CMS",
        id: "wordpress",
      },
      {
        name: "ChatGPT",
        role: "Research & ideation workflow",
        id: "chatgpt",
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "fathima-nishida",
    clientName: "Fathima Nishida",
    businessName: "Designer · nishidanazer.com",
    clientUrl: "http://nishidanazer.com",
    initials: "FN",
    serviceProvided: "Creative & Digital Project Collaboration",
    feedback:
      "Very creative and professional work. I really loved the way the project was handled.",
    isPlaceholder: false,
  },
  {
    id: "testimonial-placeholder-2",
    clientName: "Founder Name (Placeholder)",
    businessName: "Company Name (Placeholder)",
    initials: "C2",
    serviceProvided: "SEO & Content Strategy",
    feedback:
      "Placeholder slot reserved for verified client feedback. Only authentic reviews from completed collaborations are published here.",
    isPlaceholder: true,
  },
  {
    id: "testimonial-placeholder-3",
    clientName: "Business Owner (Placeholder)",
    businessName: "Enterprise / Local Brand (Placeholder)",
    initials: "C3",
    serviceProvided: "Web Development & SEO Copy",
    feedback:
      "Placeholder slot reserved for verified client feedback. Replace with an approved client testimonial, role, and company name upon project completion.",
    isPlaceholder: true,
  },
];

export const BLOG_POSTS: BlogPostLink[] = [
  {
    title: "What SEO strategy has actually improved your traffic in 2026?",
    category: "SEO Strategy",
    href: "https://fathimasahadiya.com/what-seo-strategy-has-actually-improved-your-traffic-in-2026/",
  },
  {
    title:
      "What Comes After Web Development in the AI Era? Career and Business Options in 2026",
    category: "Web & AI",
    href: "https://fathimasahadiya.com/what-comes-after-web-development-in-the-ai-era-career-and-business-options-in-2026/",
  },
  {
    title:
      "If you're a beginner copywriter, please read this to save yourself a whole lot of time.",
    category: "Copywriting",
    href: "https://fathimasahadiya.com/if-youre-a-beginner-copywriter-please-read-this-to-save-yourself-a-whole-lot-of-time/",
  },
  {
    title: "What are the best AI marketing tools every marketer should know about?",
    category: "AI Marketing",
    href: "https://fathimasahadiya.com/what-are-the-best-ai-marketing-tools-every-marketer-should-know-about/",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What digital marketing services do you offer?",
    answer:
      "I offer Search Engine Optimization (SEO), Content Creation, Social Media Marketing, SEO Copywriting, Content Marketing, and responsive Web Development. Services can be engaged individually or combined into a cohesive growth strategy tailored to your business stage.",
  },
  {
    question: "Do you work with small businesses?",
    answer:
      "Yes. I work with small businesses, local enterprises, startups, and founders who want a practical, structured digital presence without agency bloat. Every plan is scoped around realistic priorities and measurable business goals.",
  },
  {
    question: "Can you help improve my website's Google ranking?",
    answer:
      "Yes. Through technical and on-page SEO audits, search-intent keyword mapping, structured content optimization, and Google Search Console tracking, I help build a healthier search foundation designed for sustainable organic visibility.",
  },
  {
    question: "Do you provide social media content creation?",
    answer:
      "Yes. Beyond scheduling posts, I handle content strategy, messaging angles, visual direction, copywriting, and campaign planning so your social channels reflect your brand clearly and speak directly to your audience.",
  },
  {
    question: "Do you work with businesses outside Kerala?",
    answer:
      "Yes. While I am based in Malappuram, Kerala, I collaborate remotely with founders, startups, and growing companies across India as well as international teams.",
  },
  {
    question: "How can I start working with you?",
    answer:
      "You can submit your project details through the contact form below, message me on WhatsApp (+91 97783 43451), or email fathimasahadiyakaroli@gmail.com. We will start with a focused discovery conversation to understand your goals and next steps.",
  },
];
