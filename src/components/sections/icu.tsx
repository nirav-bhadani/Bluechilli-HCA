"use client";

import Image from "next/image";
import { Activity, ArrowRight, Clock, HeartPulse, ShieldCheck } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const features = [
  {
    icon: HeartPulse,
    title: "Consultant-led critical care",
    description: "Intensivists on site 24/7, supported by specialist critical care nurses.",
  },
  {
    icon: Clock,
    title: "Rapid transfer",
    description: "Seamless, safe transfer from any hospital when higher-level care is needed.",
  },
  {
    icon: ShieldCheck,
    title: "Advanced technology",
    description: "State-of-the-art monitoring and life-support in private, dedicated units.",
  },
];

export function Icu() {
  return (
    <section className="section-y relative bg-surface">
      <div className="container-x grid items-center gap-12 min-[1200px]:grid-cols-2 min-[1200px]:gap-16">
        <Reveal direction="right">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-elevated ring-1 ring-line">
              <Image
                src="https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1200&q=80"
                alt="Private critical care unit at HCA Healthcare UK"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-card sm:-left-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-white">
                <Activity className="size-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">24/7 intensivist cover</p>
                <p className="text-xs text-slate">The UK's largest private ICU network</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">Private critical care</span>
          </Reveal>
          <Reveal delay={0.05}>
              <h2 className="mt-6 text-3xl font-bold leading-[1.16] text-ink sm:text-4xl">
              The highest level of care, when it matters most
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              HCA UK operates one of the largest private critical care networks in
              the country - so if your condition requires intensive support, you're
              in the safest possible hands.
            </p>
          </Reveal>

          <Stagger className="mt-8 flex flex-col gap-5">
            {features.map((f) => (
              <StaggerItem key={f.title} className="flex items-start gap-4">
                <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-soft ring-1 ring-line">
                  <f.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1 text-sm text-slate">{f.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.2}>
            <div className="mt-9">
              <Button asChild size="lg">
                <a href={siteConfig.links.services} target="_blank" rel="noreferrer">
                  Learn about critical care <ArrowRight className="size-4" />
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
