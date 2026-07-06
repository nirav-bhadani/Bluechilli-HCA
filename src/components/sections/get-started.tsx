"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { pathways } from "@/lib/data";
import { focusHeroChat, openChat } from "@/components/chat/chat-store";

const targets: Record<string, string> = {
  book: "#specialist",
  consultant: "#specialist",
  gp: "#hero-chat",
  location: "#locations",
};

function scrollToHash(hash: string) {
  const id = hash.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function GetStarted() {
  return (
    <section id="get-started" className="section-y relative bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Getting started"
          title={
            <span className="block leading-[1.2] sm:leading-[1.15]">
              How can we help get you started?
            </span>
          }
          description="Whether you need a specialist, a scan or simply some advice, we'll help you take the next step in minutes."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 min-[1200px]:grid-cols-4">
          {pathways.map((p, i) => (
            <StaggerItem key={p.title}>
              <motion.button
                onClick={() => {
                  if (p.action === "book") {
                    openChat();
                    return;
                  }

                  if (p.action === "gp") {
                    scrollToHash(targets[p.action]);
                    focusHeroChat("I'd like to book a GP appointment.");
                    return;
                  }

                  scrollToHash(targets[p.action]);
                }}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group relative flex h-full w-full flex-col items-start gap-4 overflow-hidden rounded-3xl border border-line bg-white p-6 text-left shadow-soft transition-shadow hover:shadow-card"
              >
                <span className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-125" />
                <span className="relative flex size-14 items-center justify-center rounded-2xl bg-brand text-white shadow-brand">
                  <p.icon className="size-6" />
                </span>
                <div className="relative">
                  <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate">
                    {p.description}
                  </p>
                </div>
                <span className="relative mt-auto flex items-center gap-1.5 text-sm font-semibold text-brand">
                  {p.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
                {i === 0 && (
                  <span className="absolute right-5 top-5 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                    Popular
                  </span>
                )}
              </motion.button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
