"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  AlertCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import ScrollReveal from "@/components/ScrollReveal";

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  description: string;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  phone: "",
  email: "",
  projectType: "Modular Kitchen Design",
  location: "",
  description: "",
};

const PROJECT_TYPES = [
  "Modular Kitchen Design",
  "Complete Residential Interior",
  "Living Room & Bedroom Design",
  "Commercial Interior Design",
  "Office Space Planning",
  "Custom Interior Solutions",
];

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const cleanPhone = form.phone.replace(/[\s\-()+]/g, "");
    if (!cleanPhone || cleanPhone.length < 10 || !/^\d+$/.test(cleanPhone)) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.location.trim()) {
      nextErrors.location = "Please specify your project location.";
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      nextErrors.description =
        "Please share a brief overview of your project (at least 15 characters).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setForm(INITIAL_STATE);
      setErrors({});
    }, 650);
  };

  return (
    <section
      id="contact"
      className="section-spacing bg-ivory text-charcoal"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Studio Contact Details */}
          <ScrollReveal className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-bronze">
              <span className="inline-block h-[1px] w-8 bg-bronze" />
              <span>Project Enquiry</span>
            </p>

            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4.1rem)] font-light leading-[1.08] tracking-[-0.015em] text-charcoal">
              Let&apos;s Create Something Exceptional.
            </h2>

            <p className="mt-6 text-base font-light leading-relaxed text-charcoal/80">
              Whether you are planning a bespoke modular kitchen, a complete
              residence, or a refined commercial space, we welcome you to begin
              a conversation with our studio.
            </p>

            <div className="mt-10 space-y-6 border-t border-charcoal/12 pt-8">
              <a
                href={SITE_CONFIG.phoneHref}
                className="group flex items-start gap-4 text-charcoal transition-colors hover:text-bronze"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/15 transition-colors group-hover:border-bronze group-hover:bg-bronze group-hover:text-ivory">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone">
                    Direct Telephone
                  </p>
                  <p className="mt-1 text-base font-medium">
                    {SITE_CONFIG.phone}
                  </p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.emailHref}
                className="group flex items-start gap-4 text-charcoal transition-colors hover:text-bronze"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/15 transition-colors group-hover:border-bronze group-hover:bg-bronze group-hover:text-ivory">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone">
                    Email Studio
                  </p>
                  <p className="mt-1 text-base font-medium">
                    {SITE_CONFIG.email}
                  </p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 text-charcoal transition-colors hover:text-bronze"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/15 transition-colors group-hover:border-bronze group-hover:bg-bronze group-hover:text-ivory">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone">
                    Studio Address
                  </p>
                  <p className="mt-1 text-sm font-light leading-relaxed text-charcoal/85 sm:text-base">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 text-charcoal transition-colors hover:text-bronze"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/15 transition-colors group-hover:border-bronze group-hover:bg-bronze group-hover:text-ivory">
                  <Globe className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone">
                    Website
                  </p>
                  <p className="mt-1 text-base font-medium">
                    {SITE_CONFIG.website}
                  </p>
                </div>
              </a>
            </div>
          </ScrollReveal>

          {/* Right Column: Validated Enquiry Form */}
          <ScrollReveal delay={0.12} className="lg:col-span-7">
            <div className="border border-charcoal/12 bg-[#FAF8F4] p-7 sm:p-10 lg:p-12">
              {status === "success" ? (
                <div
                  role="status"
                  className="flex flex-col items-start py-10 text-left"
                >
                  <CheckCircle2 className="h-11 w-11 text-bronze" />
                  <h3 className="mt-5 font-display text-3xl font-normal text-charcoal">
                    Thank You for Your Enquiry
                  </h3>
                  <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-charcoal/80">
                    Your project brief has been received by{" "}
                    <strong className="font-medium text-charcoal">
                      {SITE_CONFIG.name}
                    </strong>
                    . Our design team will review your requirements and reach
                    out shortly. For immediate assistance, call{" "}
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="underline decoration-bronze underline-offset-4 hover:text-bronze"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 border border-charcoal px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/80"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Your full name"
                        className="mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 text-sm text-charcoal placeholder:text-stone focus:border-bronze focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/80"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 text-sm text-charcoal placeholder:text-stone focus:border-bronze focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/80"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 text-sm text-charcoal placeholder:text-stone focus:border-bronze focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/80"
                      >
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm({ ...form, projectType: e.target.value })
                        }
                        className="mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 text-sm text-charcoal focus:border-bronze focus:outline-none"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-ivory">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/80"
                    >
                      Project Location *
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      placeholder="e.g., Porur, Anna Nagar, Adyar, Chennai"
                      className="mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 text-sm text-charcoal placeholder:text-stone focus:border-bronze focus:outline-none"
                    />
                    {errors.location && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/80"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      required
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      placeholder="Tell us about your space, approximate area, timeline, and design aspirations..."
                      className="mt-2 w-full resize-none border-b border-charcoal/25 bg-transparent py-3 text-sm text-charcoal placeholder:text-stone focus:border-bronze focus:outline-none"
                    />
                    {errors.description && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex w-full items-center justify-center gap-3 border border-charcoal bg-charcoal px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-all duration-300 hover:border-bronze hover:bg-bronze disabled:opacity-60 sm:w-auto"
                    >
                      <span>
                        {status === "submitting"
                          ? "Sending Enquiry..."
                          : "Send Project Enquiry"}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
