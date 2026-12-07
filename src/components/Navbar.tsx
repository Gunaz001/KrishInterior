"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const heroEl = document.getElementById("home");
      const threshold = heroEl
        ? Math.max(heroEl.offsetHeight - 110, window.innerHeight * 0.78)
        : window.innerHeight * 0.82;
      setVisible(window.scrollY >= threshold);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        aria-hidden={!visible}
        className={`fixed inset-x-0 top-0 z-50 border-b border-charcoal/10 bg-ivory/95 py-3.5 shadow-[0_4px_24px_rgba(23,23,23,0.06)] backdrop-blur-md transition-all duration-500 ease-out ${
          visible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="editorial-container flex items-center justify-between gap-6">
          {/* Original Brand Logo (Transparent PNG) */}
          <Link
            href="#home"
            aria-label="KRISH INTERIOR & DESIGNER Home"
            tabIndex={visible ? 0 : -1}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <Image
              src="/images/krish-logo.png"
              alt="KRISH INTERIOR & DESIGNER Logo"
              width={180}
              height={54}
              priority
              className="h-9 w-auto object-contain sm:h-11"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={visible ? 0 : -1}
                className="relative text-[13px] font-medium uppercase tracking-[0.16em] text-charcoal/85 transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-bronze after:transition-all after:duration-300 hover:text-charcoal hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <Link
              href="#contact"
              tabIndex={visible ? 0 : -1}
              className="hidden items-center gap-2 border border-charcoal bg-charcoal px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:border-bronze hover:bg-bronze lg:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              tabIndex={visible ? 0 : -1}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-ivory lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Refined Fullscreen Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-matte text-ivory"
          >
            <div className="editorial-container flex items-center justify-between py-5">
              <Image
                src="/images/krish-logo.png"
                alt="KRISH INTERIOR & DESIGNER Logo"
                width={168}
                height={50}
                className="h-9 w-auto object-contain drop-shadow-[0_1px_6px_rgba(255,255,255,0.35)]"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-matte"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="editorial-container flex flex-col gap-5 py-8"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + idx * 0.06,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline justify-between border-b border-ivory/10 pb-4 font-display text-4xl font-light tracking-tight text-ivory transition-colors hover:text-sand sm:text-5xl"
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-stone">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="editorial-container border-t border-ivory/10 py-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1 text-sm text-stone">
                  <p className="text-ivory/90">{SITE_CONFIG.addressShort}</p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 text-sand hover:text-ivory"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {SITE_CONFIG.phone}
                  </a>
                </div>
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 border border-bronze bg-bronze px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-matte"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
