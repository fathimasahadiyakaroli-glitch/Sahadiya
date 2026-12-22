import { MapPin } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE_CONFIG } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0B0D12] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-heading text-xl font-bold tracking-[0.14em] text-[#F5F5F5]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A3AAB5]">
              Fathima Sahadiya — Digital Marketing Strategist, SEO Specialist,
              Content Creator, and Copywriter helping businesses build meaningful
              visibility and sustainable growth.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#A3AAB5]">
              <MapPin className="h-4 w-4 text-[#A6E3D0]" aria-hidden="true" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xs font-semibold tracking-[0.16em] text-[#F5F5F5] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#A3AAB5] transition-colors hover:text-[#A6E3D0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold tracking-[0.16em] text-[#F5F5F5] uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#A3AAB5] transition-colors hover:text-[#A6E3D0]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold tracking-[0.16em] text-[#F5F5F5] uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all text-[#A3AAB5] transition-colors hover:text-[#A6E3D0]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A3AAB5] transition-colors hover:text-[#A6E3D0]"
                >
                  WhatsApp ({SITE_CONFIG.phoneDisplay})
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A3AAB5] transition-colors hover:text-[#A6E3D0]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A3AAB5] transition-colors hover:text-[#A6E3D0]"
                >
                  Instagram ({SITE_CONFIG.instagramHandle})
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A3AAB5] transition-colors hover:text-[#A6E3D0]"
                >
                  Blog · fathimasahadiya.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A3AAB5] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.fullName}. All rights reserved.
          </p>
          <p>
            Digital Marketing Strategist in Malappuram, Kerala, India.
          </p>
        </div>
      </div>
    </footer>
  );
}
