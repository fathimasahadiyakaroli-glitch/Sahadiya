# Fathima Sahadiya — Digital Marketing Portfolio

A modern, high-performance Next.js portfolio built for **Fathima Sahadiya** (`SAHADIYA.`), Digital Marketing Strategist, SEO Specialist, Content Creator, and Copywriter based in Malappuram, Kerala, India.

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion + CSS transitions (with `prefers-reduced-motion` support)
- **Icons:** Lucide React + custom vector tool marks
- **SEO:** Dynamic `metadata`, Open Graph & Twitter cards, JSON-LD (`Person`, `ProfessionalService`, `FAQPage`), `sitemap.xml`, and `robots.txt`

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the example environment file and configure values as needed:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Contact Form & Email Delivery Configuration

The enquiry form (`POST /api/contact`) validates inputs, applies honeypot + timing + rate-limit spam checks, and supports two real delivery modes:

1. **Resend API (Recommended):**
   Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env.local`.
2. **Custom Webhook:**
   Set `CONTACT_WEBHOOK_URL` in `.env.local` to forward enquiries to Make, Zapier, Slack, or a CRM endpoint.

If neither is configured, the API returns an explicit configuration notice (`503`) rather than faking delivery, while visitors can still reach out via the direct Email and WhatsApp buttons.

## Replacing Placeholders

Update `lib/data.ts` (`SITE_CONFIG`, `PROJECTS`, and `TESTIMONIAL_PLACEHOLDERS`) to replace:
- Placeholder email, WhatsApp number, LinkedIn, Instagram, and YouTube links
- Placeholder case studies in `PROJECTS` with real client scopes and verified outcomes
- Placeholder testimonial slots in `TESTIMONIAL_PLACEHOLDERS` with approved client reviews

## Production Build & Deployment

```bash
npm run build
npm run start
```

Deploy seamlessly on **Vercel** by importing the repository and setting `NEXT_PUBLIC_SITE_URL` plus your chosen contact environment variables in Project Settings.
