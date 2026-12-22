"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GlassButton } from "./GlassButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#0B0D12]/82 backdrop-blur-xl shadow-[0_12px_32px_-16px_rgba(0,0,0,0.85)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-heading text-lg font-bold tracking-[0.14em] text-[#F5F5F5] transition-colors hover:text-[#A6E3D0] sm:text-xl"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Desktop Links + CTA */}
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-[#A3AAB5] transition-colors duration-200 hover:text-[#F5F5F5]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <GlassButton href="#contact" variant="primary" size="sm">
            Let&apos;s Work Together
          </GlassButton>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F5F5] transition-colors hover:border-[#A6E3D0]/50 hover:text-[#A6E3D0] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={cn(
          "overflow-hidden border-t border-white/10 bg-[#0B0D12]/96 backdrop-blur-2xl transition-all duration-300 lg:hidden",
          mobileOpen ? "max-h-[420px] opacity-100" : "pointer-events-none max-h-0 opacity-0 border-t-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 sm:px-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="rounded-xl px-3 py-3 text-base font-medium text-[#A3AAB5] transition-colors hover:bg-white/[0.04] hover:text-[#F5F5F5]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <GlassButton
              href="#contact"
              variant="primary"
              size="md"
              onClick={handleLinkClick}
              className="w-full"
            >
              Let&apos;s Work Together
            </GlassButton>
          </div>
        </div>
      </div>
    </header>
  );
}
