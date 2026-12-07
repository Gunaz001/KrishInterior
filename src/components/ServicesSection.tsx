"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".service-row", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-list",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-spacing bg-ivory text-charcoal"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-bronze">
              <span className="inline-block h-[1px] w-8 bg-bronze" />
              <span>Our Expertise</span>
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4.1rem)] font-light leading-[1.08] tracking-[-0.015em] text-charcoal">
              Comprehensive Interior &amp; Kitchen Services
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-bronze hover:text-bronze"
            >
              <span>Discuss Your Requirements</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Clean Editorial Index List */}
        <div className="services-list mt-14 border-t border-charcoal/15">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="service-row group grid grid-cols-1 gap-4 border-b border-charcoal/12 py-8 transition-colors duration-300 hover:bg-sand/15 sm:px-3 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-9"
            >
              <div className="flex items-baseline gap-5 lg:col-span-5">
                <span className="font-sans text-xs font-medium tracking-[0.22em] text-bronze">
                  {service.number}
                </span>
                <h3 className="font-display text-2xl font-normal text-charcoal transition-colors duration-300 group-hover:text-bronze sm:text-3xl">
                  {service.title}
                </h3>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm font-light leading-relaxed text-charcoal/80 sm:text-[15px]">
                  {service.summary}
                </p>
              </div>

              <div className="lg:col-span-3 lg:text-right">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-stone">
                  {service.deliverables}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
