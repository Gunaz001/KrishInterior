"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SPECIALTIES = [
  "Modular Kitchen",
  "Pooja Room",
  "Wardrobes",
  "WPC Kitchen",
  "Loft Covering",
  "WPC Door",
  "False Ceiling",
  "Staircase Lift",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-fade", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".about-image-mask", {
        clipPath: "inset(10% 0% 10% 0%)",
        scale: 1.06,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-image-mask",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-spacing bg-ivory text-charcoal"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Left Column: Architectural Photography */}
          <div className="lg:col-span-5">
            <div className="about-image-mask relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
              <Image
                src="/images/about-studio.jpg"
                alt="Curated residential dining and living transition with fluted walnut and travertine"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="about-fade mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-stone">
              <span>Studio Perspective</span>
              <span>Material &amp; Proportion</span>
            </div>
          </div>

          {/* Editorial Right Column: Studio Narrative, Specialties & 5-Year Warranty */}
          <div className="lg:col-span-7 lg:pl-6 lg:pt-4">
            <p className="about-fade mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-bronze">
              <span className="inline-block h-[1px] w-8 bg-bronze" />
              <span>About the Studio</span>
            </p>

            <h2 className="about-fade font-display text-[clamp(2.25rem,4.5vw,4.1rem)] font-light leading-[1.08] tracking-[-0.015em] text-charcoal">
              Designing Beyond Expectations
            </h2>

            <div className="about-fade mt-7 space-y-5 text-base font-light leading-[1.8] text-charcoal/80 sm:text-[17px]">
              <p>
                At{" "}
                <strong className="font-medium text-charcoal">
                  KRISH INTERIOR &amp; DESIGNER
                </strong>
                , we approach every interior as an architectural composition —
                balancing refined aesthetics with purposeful, enduring
                functionality. Based in Porur, Chennai, our studio specializes
                in bespoke modular kitchens and complete residential and
                commercial interiors.
              </p>
              <p>
                We believe great design is felt in quiet details: the alignment
                of joinery, the warmth of natural light across stone, and the
                ease with which a space adapts to daily life. Each project is
                crafted collaboratively, translating your vision into an
                environment that feels distinctly yours.
              </p>
            </div>

            {/* Verified Core Specialties */}
            <div className="about-fade mt-10 border-t border-charcoal/12 pt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-bronze">
                Core Specialties
              </p>
              <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {SPECIALTIES.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border-b border-charcoal/10 pb-2.5 text-sm font-normal text-charcoal sm:text-[15px]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-bronze" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5 Year Warranty & Anti-Termite Wood Assurance */}
            <div className="about-fade mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-4 border border-bronze/40 bg-[#FAF8F4] px-5 py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-charcoal text-sand">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-2xl font-medium tracking-tight text-charcoal">
                    5 Year Warranty*
                  </p>
                  <p className="text-xs font-light text-charcoal/70">
                    Assured craftsmanship &amp; hardware durability
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 border border-charcoal/15 bg-[#FAF8F4] px-5 py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-bronze text-ivory">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-2xl font-medium tracking-tight text-charcoal">
                    Anti-Termite Wood
                  </p>
                  <p className="text-xs font-light text-charcoal/70">
                    Moisture-resistant WPC &amp; treated timber
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
