import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import ScrollReveal from "@/components/ScrollReveal";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Pinterest", href: "https://pinterest.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-matte text-ivory">
      <div className="editorial-container py-16 sm:py-20">
        <ScrollReveal className="grid grid-cols-1 gap-12 border-b border-ivory/12 pb-14 lg:grid-cols-12">
          {/* Brand Column with Original Logo */}
          <div className="lg:col-span-5">
            <Link href="#home" className="inline-block">
              <Image
                src="/images/krish-logo.png"
                alt="KRISH INTERIOR & DESIGNER Logo"
                width={200}
                height={60}
                className="h-11 w-auto object-contain drop-shadow-[0_1px_8px_rgba(255,255,255,0.3)]"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-stone">
              {SITE_CONFIG.tagline}. Crafting refined residential, commercial,
              and modular kitchen environments with architectural precision in
              Chennai.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sand">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-light text-ivory/80 transition-colors hover:text-sand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sand">
              Studio Contact
            </p>
            <div className="mt-5 space-y-3 text-sm font-light text-ivory/80">
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block space-y-0.5 leading-relaxed transition-colors hover:text-sand"
              >
                {SITE_CONFIG.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="pt-1 text-xs text-sand/90">
                  {SITE_CONFIG.landmark}
                </p>
              </a>
              <p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="transition-colors hover:text-sand"
                >
                  {SITE_CONFIG.phone}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="transition-colors hover:text-sand"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sand">
              Connect
            </p>
            <ul className="mt-5 space-y-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-light text-ivory/80 transition-colors hover:text-sand"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs font-light text-stone sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Porur, Chennai — Modular Kitchen &amp; Interior Design</p>
        </div>
      </div>
    </footer>
  );
}
