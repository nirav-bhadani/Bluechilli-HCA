"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { hospitals } from "@/lib/data";
import { siteConfig } from "@/lib/site";

const columns = [
  {
    title: "Care & Treatment",
    links: [
      { label: "Departments", href: siteConfig.links.departments },
      { label: "Services at HCA UK", href: siteConfig.links.services },
      { label: "Tests & Scans", href: siteConfig.links.tests },
      { label: "Find a Consultant", href: siteConfig.links.consultants },
      { label: "Find a Location", href: siteConfig.links.locations },
    ],
  },
  {
    title: "For Patients",
    links: [
      { label: "Patient & Visitor Info", href: siteConfig.links.patients },
      { label: "Insurance & Self-Pay", href: siteConfig.links.patients },
      { label: "Book a GP Appointment", href: siteConfig.links.gp },
      { label: "Pay My Bill", href: siteConfig.links.payBill },
      { label: "Contact Us", href: siteConfig.links.contact },
    ],
  },
  {
    title: "About HCA UK",
    links: [
      { label: "About HCA Healthcare UK", href: siteConfig.links.about },
      { label: "For Business", href: siteConfig.links.business },
      { label: "For Professionals", href: siteConfig.links.professionals },
      { label: "Careers", href: siteConfig.links.careers },
    ],
  },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: siteConfig.socials.facebook },
  { icon: Instagram, label: "Instagram", href: siteConfig.socials.instagram },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.socials.linkedin },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Please enter your email address.");
      setSent(false);
      return;
    }
    if (!emailPattern.test(value)) {
      setError("Please enter a valid email address, for example name@email.com.");
      setSent(false);
      return;
    }
    setError(null);
    setSent(true);
    setEmail("");
  }

  return (
    <footer className="relative overflow-hidden bg-navy text-white/70">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" />

      <div className="container-x relative py-16 lg:py-20">
        <div className="mb-14 grid gap-5 lg:grid-cols-2">
          {/* CQC trust card */}
          <a
            href="https://www.cqc.org.uk/provider/1-101728688"
            target="_blank"
            rel="noreferrer"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-6 shadow-card backdrop-blur-md transition-all duration-300 hover:border-brand-300/50 hover:bg-white/[0.09] sm:p-8"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-200/70 to-transparent" />
            <span className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-brand/20 blur-3xl" />

            <div className="relative flex items-start justify-between gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/95 px-3 py-2 shadow-soft">
                <img
                  src="https://hcil-p-001.sitecorecontenthub.cloud/api/public/content/876e50ac21aa424f83a8175f6166f5f9?v=d2e01032"
                  alt="Care Quality Commission logo"
                  width={120}
                  height={37}
                  loading="lazy"
                  className="h-[37px] w-[120px] object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/80">
                <CheckCircle2 className="size-3.5 text-brand-200" />
                CQC profile
              </span>
            </div>

            <div className="relative mt-6">
              <p className="inline-flex items-center gap-1 rounded-full border border-brand-300/35 bg-brand-200/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-100">
                Verified quality
              </p>
              <p className="mt-3 text-lg font-semibold text-white">
                Care Quality Commission verified
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                Every HCA UK hospital is independently rated Good or Outstanding
                by the CQC — the regulator for health and social care in England.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-200 transition-all group-hover:gap-1.5">
                View our CQC profile
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>

          {/* newsletter */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-card sm:p-8">
            <span className="pointer-events-none absolute -left-16 -bottom-16 h-44 w-44 rounded-full bg-brand/15 blur-3xl" />
            <div className="relative">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-100">
                <Mail className="size-3" /> Newsletter
              </p>
              <h4 className="mt-3 text-xl font-semibold text-white">
                Health insights, straight to your inbox
              </h4>
              <p className="mt-1.5 text-sm text-white/60">
                Expert articles and health tips from our consultants. No spam,
                unsubscribe anytime.
              </p>
              <form onSubmit={onSubmit} noValidate className="mt-5">
                <div className="flex flex-col gap-2.5 min-[768px]:flex-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                      if (sent) setSent(false);
                    }}
                    placeholder="Enter your email"
                    aria-invalid={Boolean(error)}
                    aria-describedby="newsletter-feedback"
                    className="h-12 w-full rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm text-white placeholder:text-white/40 focus:border-brand-300 focus:outline-none min-[768px]:flex-1"
                  />
                  <Button type="submit" className="w-full min-[768px]:w-auto">
                    {sent ? "Subscribed" : "Subscribe"}
                  </Button>
                </div>
                <div id="newsletter-feedback" aria-live="polite" className="min-h-6 px-2 pt-2">
                  <AnimatePresence mode="wait">
                    {error ? (
                      <motion.p
                        key="newsletter-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="text-xs font-medium text-red-400"
                        role="alert"
                      >
                        {error}
                      </motion.p>
                    ) : sent ? (
                      <motion.p
                        key="newsletter-success"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="text-xs font-medium text-emerald-300"
                      >
                        Thanks. You&apos;re subscribed to HCA updates.
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="flex flex-col gap-6">
            <Logo variant="white" width={150} />
            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              The UK&apos;s largest private healthcare provider - expert
              treatment, focused on you, across more than 30 hospitals and
              clinics.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-white/80 transition-colors hover:text-brand-200"
              >
                <Phone className="size-4 text-brand-300" /> {siteConfig.phone}
                <span className="text-white/40">· {siteConfig.phoneHours}</span>
              </a>
              <span className="flex items-start gap-3 text-white/70">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" />
                <span>
                  {siteConfig.address.company}, {siteConfig.address.line1},{" "}
                  {siteConfig.address.city}, {siteConfig.address.postcode}
                </span>
              </span>
            </div>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-brand-300 hover:bg-white/5 hover:text-brand-200"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h4 className="text-sm font-semibold text-white">{col.title}</h4>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-normal text-white/60 transition-all duration-200 hover:font-semibold hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold text-white">Our Hospitals</h4>
              <ul className="flex flex-col gap-2.5">
                {hospitals.slice(0, 5).map((h) => (
                  <li key={h.name}>
                    <a
                      href={siteConfig.links.locations}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-normal text-white/60 transition-all duration-200 hover:font-semibold hover:text-white"
                    >
                      {h.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 min-[1200px]:flex-row min-[1200px]:items-center">
          <div className="space-y-1 leading-relaxed">
            <p className="text-white/70">
              &copy; {new Date().getFullYear()} HCA Healthcare UK. All rights
              reserved.
            </p>
            <p className="whitespace-normal min-[1200px]:whitespace-nowrap">
              HCA International Limited &middot; Registered in England &amp;
              Wales, company no.&nbsp;03020522 &middot; Registered office:{" "}
              {siteConfig.address.line1}, {siteConfig.address.city}&nbsp;
              {siteConfig.address.postcode}
            </p>
          </div>
          <a
            href="https://bluechilli.agency/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-sm font-medium text-white/75 transition-colors hover:text-brand-200"
          >
            Designed by
            <span className="text-brand-200 underline-offset-4 transition-all group-hover:underline group-hover:decoration-brand-300">
              Bluechilli
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
