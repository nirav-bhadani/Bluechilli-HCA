"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { articles } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function News() {
  return (
    <section id="news" className="section-y relative bg-white">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Latest news"
            title="Insights from our experts"
            description="The latest breakthroughs, health advice and stories from across HCA Healthcare UK."
          />
          <Button asChild variant="outline" className="shrink-0">
            <a href={siteConfig.official} target="_blank" rel="noreferrer">
              View all articles
            </a>
          </Button>
        </div>

        <Stagger className="mt-14 grid gap-6 min-[992px]:grid-cols-3">
          {articles.map((a) => (
            <StaggerItem key={a.title}>
              <motion.a
                href={siteConfig.official}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-shadow hover:shadow-elevated"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand shadow-soft backdrop-blur">
                    {a.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-mute">
                    <span>{a.date}</span>
                    <span className="size-1 rounded-full bg-line" />
                    <span>{a.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
                    {a.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
                    {a.excerpt}
                  </p>
                  <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-brand">
                    Read article
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
