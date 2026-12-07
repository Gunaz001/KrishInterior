"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (imageRef.current && sectionRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.from(".philosophy-text", {
        y: 28,
        opacity: 0,
        duration: 1,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Design Philosophy"
      className="relative flex min-h-[70vh] w-full items-center overflow-hidden bg-matte py-24 sm:min-h-[78vh]"
    >
      {/* Full-Width Architectural Background with Parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 -top-16 -bottom-16 will-change-transform"
      >
        <Image
          src="/images/philosophy-banner.jpg"
          alt="Warm architectural sunlight casting geometric shadows across travertine stone and oak louvers"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Editorial Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-matte/62"
      />

      <div className="editorial-container relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="philosophy-text mb-6 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-sand">
            <span className="inline-block h-[1px] w-8 bg-bronze" />
            <span>Design Philosophy</span>
            <span className="inline-block h-[1px] w-8 bg-bronze" />
          </p>

          <h2 className="philosophy-text font-display text-[clamp(2.5rem,5.8vw,5.25rem)] font-light leading-[1.06] tracking-[-0.015em] text-ivory">
            &ldquo;Every Detail Has a Purpose.&rdquo;
          </h2>

          <p className="philosophy-text mx-auto mt-7 max-w-2xl text-base font-light leading-relaxed text-ivory/85 sm:text-lg">
            True luxury is never excess. It lives in the quiet discipline of
            proportion, the tactile honesty of natural materials, and spaces
            engineered to elevate the rhythm of everyday life.
          </p>
        </div>
      </div>
    </section>
  );
}
