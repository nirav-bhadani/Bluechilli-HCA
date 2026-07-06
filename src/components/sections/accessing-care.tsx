"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, CreditCard, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { insurers } from "@/lib/data";
import { siteConfig } from "@/lib/site";

const routes = [
  {
    icon: ShieldCheck,
    eyebrow: "With insurance",
    title: "Use your private medical insurance",
    description:
      "We work with all major UK insurers. Get pre-authorisation from your provider and we'll handle the rest.",
    points: [
      "Recognised by all leading insurers",
      "Direct billing to your provider",
      "Dedicated pre-authorisation support",
    ],
    cta: "Check your cover",
    href: siteConfig.links.patients,
  },
  {
    icon: CreditCard,
    eyebrow: "Paying for yourself",
    title: "Self-pay with clear, fixed pricing",
    description:
      "No insurance? No problem. Access the same world-class care with transparent, all-inclusive package prices.",
    points: [
      "Fixed-price treatment packages",
      "No hidden costs or surprises",
      "Flexible payment options available",
    ],
    cta: "See self-pay options",
    href: siteConfig.links.patients,
  },
];

export function AccessingCare() {
  return (
    <section id="accessing" className="section-y relative bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Accessing care"
          title="Two simple ways to get started"
          description="Whether you're insured or paying for yourself, accessing our care is straightforward - and our team is here to guide you."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {routes.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08} direction={i === 0 ? "right" : "left"}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="flex h-full flex-col rounded-[2rem] border border-line bg-surface p-8 shadow-soft transition-shadow hover:shadow-card lg:p-10"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-brand text-white shadow-brand">
                  <r.icon className="size-6" />
                </span>
                <span className="eyebrow mt-6 w-fit self-center px-4 lg:self-start">{r.eyebrow}</span>
                <h3 className="mt-3 text-2xl font-bold text-ink">{r.title}</h3>
                <p className="mt-3 text-slate">{r.description}</p>
                <ul className="mt-6 flex flex-col gap-3">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-sm text-slate">{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-2">
                  <Button asChild variant="outline">
                    <a href={r.href} target="_blank" rel="noreferrer">
                      {r.cta} <ArrowRight className="size-4" />
                    </a>
                  </Button>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* insurer logo marquee */}
        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-line bg-gradient-to-b from-white to-surface px-5 py-8 shadow-soft sm:px-8">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand shadow-soft">
                <ShieldCheck className="size-3.5" /> Trusted partners
              </span>
              <p className="text-sm font-medium text-slate">
                Recognised by all major insurers
              </p>
            </div>

            <div className="marquee-mask relative mt-7 flex overflow-hidden">
              <div className="flex w-max shrink-0 animate-marquee-x gap-4 pr-4 [animation-play-state:running] hover:[animation-play-state:paused]">
                {[...insurers, ...insurers].map((ins, i) => (
                  <a
                    key={`${ins.name}-${i}`}
                    href={ins.source}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={ins.name}
                    className="group flex h-[84px] w-[190px] shrink-0 items-center justify-center rounded-2xl border border-line bg-white px-6 shadow-soft ring-hairline"
                  >
                    <div
                      className="relative h-10 w-full opacity-70 grayscale transition-all duration-300 group-hover:scale-[1.05] group-hover:opacity-100 group-hover:grayscale-0"
                      style={{
                        maxWidth:
                          ins.name === "Aviva"
                            ? "148px"
                            : ins.name === "Vitality"
                              ? "142px"
                              : "132px",
                      }}
                    >
                      <Image
                        src={ins.logo}
                        alt={`${ins.name} logo`}
                        fill
                        sizes="132px"
                        className="object-contain object-center"
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
