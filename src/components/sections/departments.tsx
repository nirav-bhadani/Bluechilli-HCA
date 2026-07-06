"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { departments } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function Departments() {
  return (
    <section id="departments" className="section-y relative bg-white">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Our departments"
            title="Expert care across every specialty"
            description="Explore our featured clinical departments, each led by specialist teams and supported by the latest technology."
          />
          <Button asChild variant="outline" className="shrink-0">
            <a href={siteConfig.links.departments} target="_blank" rel="noreferrer">
              View all departments
            </a>
          </Button>
        </div>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 min-[1200px]:grid-cols-3">
          {departments.map((d) => (
            <StaggerItem key={d.title}>
              <motion.a
                href={siteConfig.links.departments}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-shadow hover:shadow-elevated"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={d.image}
                    alt={d.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent opacity-70" />
                  <span className="absolute left-4 top-4 flex size-11 items-center justify-center rounded-xl bg-white/95 text-brand shadow-soft backdrop-blur">
                    <d.icon className="size-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-ink">{d.title}</h3>
                    <ArrowUpRight className="size-5 text-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                  </div>
                  <p className="text-sm leading-relaxed text-slate">
                    {d.description}
                  </p>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
