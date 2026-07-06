"use client";

import Image from "next/image";
import { Check, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const points = [
  "Over 30 hospitals, outpatient and diagnostic centres across the UK",
  "More than £500m invested in facilities and pioneering technology",
  "Personalised care built entirely around you and your family",
];

export function Welcome() {
  return (
    <section id="welcome" className="section-y relative overflow-hidden bg-white">
      <div className="container-x grid items-center gap-12 min-[1200px]:grid-cols-2 min-[1200px]:gap-16">
        <Reveal direction="right">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-elevated ring-1 ring-line">
              <Image
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
                alt="An HCA Healthcare UK hospital"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 rounded-2xl border border-line bg-white p-5 shadow-card sm:-right-6">
              <p className="text-3xl font-bold text-brand">£500m+</p>
              <p className="text-sm text-slate">invested in our facilities</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">Welcome to HCA Healthcare UK</span>
          </Reveal>
          <Reveal delay={0.05}>
              <h2 className="mt-6 text-3xl font-bold leading-[1.16] text-ink sm:text-4xl md:text-[2.6rem]">
              Care that&apos;s built entirely around{" "}
              <span className="text-brand-gradient">you</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              For over 50 years we&apos;ve combined clinical excellence with
              genuine compassion. From your first consultation to your recovery,
              our teams take the time to understand what matters most to you.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-8 flex flex-col gap-4">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-slate">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={siteConfig.links.about} target="_blank" rel="noreferrer">
                  About HCA UK
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={siteConfig.links.locations} target="_blank" rel="noreferrer">
                  <MapPin className="size-4" /> Find a location
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
