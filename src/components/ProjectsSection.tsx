"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/data/site";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * Responsive Hierarchical Editorial Grid layout pattern (repeats cleanly for any count):
 * - Index 0: Lead hero tile (8 cols, 2 rows on desktop)
 * - Index 1, 2: Stacked secondary tiles beside hero (4 cols each on desktop)
 * - Index 3, 4: Editorial duo (6 cols each)
 * - Index 5, 6, 7: Architectural trio (4 cols each)
 * - Index 8, 9: Asymmetric feature pair (7 cols + 5 cols)
 * - Index 10+: Balanced duo (6 cols each)
 */
function getHierarchicalClasses(index: number): {
  gridSpan: string;
  aspect: string;
} {
  const slot = index % 11;
  switch (slot) {
    case 0:
      return {
        gridSpan: "md:col-span-2 lg:col-span-8 lg:row-span-2",
        aspect: "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[540px]",
      };
    case 1:
    case 2:
      return {
        gridSpan: "md:col-span-1 lg:col-span-4",
        aspect: "aspect-[4/3] lg:aspect-[16/11]",
      };
    case 3:
    case 4:
      return {
        gridSpan: "md:col-span-1 lg:col-span-6",
        aspect: "aspect-[16/10]",
      };
    case 5:
    case 6:
    case 7:
      return {
        gridSpan: "md:col-span-1 lg:col-span-4",
        aspect: "aspect-[4/3]",
      };
    case 8:
      return {
        gridSpan: "md:col-span-2 lg:col-span-7",
        aspect: "aspect-[16/10]",
      };
    case 9:
      return {
        gridSpan: "md:col-span-1 lg:col-span-5",
        aspect: "aspect-[4/3] lg:aspect-[5/4]",
      };
    default:
      return {
        gridSpan: "md:col-span-1 lg:col-span-6",
        aspect: "aspect-[16/10]",
      };
  }
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      // Curated 12-item Indian luxury highlight across all categories
      const categories = PROJECT_CATEGORIES.filter((c) => c !== "All");
      const picks: typeof FEATURED_PROJECTS = [];
      for (let round = 0; round < 2; round++) {
        for (const cat of categories) {
          const match = FEATURED_PROJECTS.filter((p) => p.category === cat)[
            round
          ];
          if (match) picks.push(match);
        }
      }
      return picks;
    }
    return FEATURED_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const selectedProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  // Keyboard navigation & body scroll lock when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  // Reset lightbox if category changes
  const onSelectCategory = (category: ProjectCategory) => {
    setSelectedIndex(null);
    setActiveCategory(category);
  };

  return (
    <section
      id="projects"
      className="section-spacing border-t border-charcoal/10 bg-[#EDE8DD] text-charcoal"
    >
      <div className="editorial-container">
        {/* Section Header */}
        <ScrollReveal className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-bronze">
              <span className="inline-block h-[1px] w-8 bg-bronze" />
              <span>Featured Portfolio</span>
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4.1rem)] font-light leading-[1.08] tracking-[-0.015em] text-charcoal">
              Curated Architectural Spaces
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm font-light leading-relaxed text-charcoal/75 sm:text-base">
              Explore our Indian luxury interior showcase across modular
              kitchens, pooja rooms, bedrooms, living spaces, and commercial
              environments — click any image to browse in full view.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-charcoal/12 py-4"
        >
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? "bg-charcoal text-ivory"
                      : "bg-transparent text-charcoal/70 hover:bg-charcoal/8 hover:text-charcoal"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone">
            {filteredProjects.length} Curated Views
          </span>
        </div>

        {/* Responsive Hierarchical Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {filteredProjects.map((project, index) => {
            const { gridSpan, aspect } = getHierarchicalClasses(index);
            const isHeroTile = index % 11 === 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.7,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col ${gridSpan}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Preview ${project.title}`}
                  className={`relative w-full overflow-hidden bg-sand/40 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${aspect}`}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.category}`}
                    fill
                    sizes={
                      isHeroTile
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    style={
                      project.objectPosition
                        ? { objectPosition: project.objectPosition }
                        : undefined
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Subtle Architectural Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-matte/70 via-matte/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                  {/* Expand Icon */}
                  <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-ivory/90 text-charcoal opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </div>

                  {/* Hierarchical Caption Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-sand">
                      {project.category}
                    </p>
                    <h3
                      className={`mt-1 font-display font-light text-ivory ${
                        isHeroTile
                          ? "text-2xl sm:text-4xl"
                          : "text-xl sm:text-2xl"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-light text-ivory/80 sm:text-sm">
                      {project.subtitle}
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Viewport-Safe Architectural Lightbox with Prev / Next Navigation */}
      <AnimatePresence>
        {selectedProject && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-matte/92 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            {/* Left Arrow (Desktop) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous project image"
              className="hidden h-12 w-12 shrink-0 items-center justify-center border border-ivory/25 bg-matte/70 text-ivory transition-colors hover:border-bronze hover:bg-bronze md:mr-4 md:flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Lightbox Card (fits cleanly inside 92svh) */}
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden bg-ivory text-charcoal shadow-2xl"
            >
              {/* Top Bar: Counter + Close */}
              <div className="flex items-center justify-between border-b border-charcoal/10 bg-ivory px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
                  <span>
                    {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredProjects.length).padStart(2, "0")}
                  </span>
                  <span className="text-charcoal/30">|</span>
                  <span className="text-charcoal/80">
                    {selectedProject.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close preview"
                  className="flex h-9 w-9 items-center justify-center border border-charcoal/15 text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Main Image Container (flexible height, never clips modal) */}
              <div className="relative h-[48svh] min-h-[240px] w-full bg-matte sm:h-[58svh]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1024px"
                  style={
                    selectedProject.objectPosition
                      ? { objectPosition: selectedProject.objectPosition }
                      : undefined
                  }
                  className="object-cover"
                />

                {/* Mobile Overlay Prev/Next Controls */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-matte/75 text-ivory backdrop-blur-xs transition-colors hover:bg-bronze md:hidden"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-matte/75 text-ivory backdrop-blur-xs transition-colors hover:bg-bronze md:hidden"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Caption & Actions Footer */}
              <div className="flex flex-col gap-4 overflow-y-auto p-5 sm:p-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
                    {selectedProject.scope}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-light text-charcoal sm:text-3xl">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-charcoal/80">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <a
                    href="#contact"
                    onClick={handleClose}
                    className="inline-flex items-center gap-2 border border-charcoal bg-charcoal px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-bronze hover:bg-bronze"
                  >
                    <span>Enquire Design</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Arrow (Desktop) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next project image"
              className="hidden h-12 w-12 shrink-0 items-center justify-center border border-ivory/25 bg-matte/70 text-ivory transition-colors hover:border-bronze hover:bg-bronze md:ml-4 md:flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
