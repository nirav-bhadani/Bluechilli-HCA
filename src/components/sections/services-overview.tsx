"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { careWays } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function ServicesOverview() {
  return (
    <section id="services" className="section-y relative bg-surface">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our services"
          title="Every kind of care, under one roof"
          description="From a single scan to complex surgery, our teams support you at each step - with rapid access and a seamless experience throughout."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 min-[1200px]:grid-cols-3">
          {careWays.map((c) => (
            <StaggerItem key={c.title}>
              <motion.a
                href={siteConfig.links.services}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group flex h-full flex-col gap-4 rounded-3xl border border-line bg-white p-7 shadow-soft transition-shadow hover:shadow-card"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <c.icon className="size-6" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {c.description}
                  </p>
                </div>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Learn more
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </motion.a>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-12 flex justify-center">
          <Button asChild variant="outline" size="lg">
            <a href={siteConfig.links.services} target="_blank" rel="noreferrer">
              Explore all services <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
