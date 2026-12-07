"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".process-step", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".process-timeline",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-spacing bg-[#EDE8DD] text-charcoal"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-bronze">
              <span className="inline-block h-[1px] w-8 bg-bronze" />
              <span>Our Process</span>
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4.1rem)] font-light leading-[1.08] tracking-[-0.015em] text-charcoal">
              From Vision to Handover
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm font-light leading-relaxed text-charcoal/75 sm:text-base">
              A transparent, structured five-stage workflow designed to bring
              clarity, precision, and calm to every interior project.
            </p>
          </div>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="process-timeline relative mt-16">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block lg:absolute lg:left-0 lg:right-0 lg:top-[19px] lg:h-[1px] lg:bg-charcoal/20"
          />

          {/* Mobile Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[19px] top-4 w-[1px] bg-charcoal/20 lg:hidden"
          />

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-8">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="process-step relative pl-14 lg:pl-0 lg:pt-14"
              >
                {/* Node Marker */}
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center border border-charcoal/30 bg-[#EDE8DD] font-sans text-xs font-medium tracking-[0.15em] text-charcoal transition-colors duration-300">
                  {step.number}
                </div>

                <h3 className="font-display text-2xl font-normal text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-charcoal/75">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
