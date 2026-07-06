"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

const AUTO_MS = 6200;

function visibleIndexes(total: number, current: number) {
  if (total <= 8) return Array.from({ length: total }, (_, i) => i);
  const start = Math.max(0, Math.min(current - 3, total - 8));
  return Array.from({ length: 8 }, (_, i) => start + i);
}

export function Stories() {
  const items = useMemo(() => testimonials, []);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const current = items[index];
  const pageIndexes = visibleIndexes(items.length, index);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  function next() {
    setIndex((prev) => (prev + 1) % items.length);
  }

  function prev() {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  }

  function goTo(i: number) {
    setIndex(i);
  }

  function onDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: { offset: { x: number } }) {
    if (Math.abs(info.offset.x) < 70) return;
    if (info.offset.x < 0) next();
    else prev();
  }

  return (
    <section id="stories" className="section-y relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute -left-20 top-16 size-72 rounded-full bg-brand/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 size-72 rounded-full bg-brand-100/60 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Patient stories"
          title="Real people, real outcomes"
          description="From fertility journeys to knee-surgery, read the personal accounts from some of our patients whose experiences may help others undergoing medical treatment."
        />

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-12 rounded-[2rem] border border-line bg-white p-4 shadow-elevated sm:p-6"
        >
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragStart={() => setPaused(true)}
              onDragEnd={onDragEnd}
              className="relative h-[360px] overflow-hidden rounded-[1.6rem] bg-surface sm:h-[460px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.href}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={`${current.name} patient story`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/20 to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white sm:bottom-5 sm:left-5 sm:right-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-white/70">
                    Featured story
                  </p>
                  <p className="line-clamp-2 text-lg font-semibold">{current.title}</p>
                </div>
                <Quote className="size-7 text-brand-200" />
              </div>
            </motion.div>

            <div className="flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.href}-copy`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 rounded-[1.6rem] border border-line bg-surface p-6 sm:p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Patient story</p>
                  <h3 className="mt-3 text-3xl font-bold leading-[1.16] text-ink sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-5 line-clamp-5 text-base leading-relaxed text-slate">{current.excerpt}</p>

                  <div className="mt-6 rounded-2xl border border-line bg-white px-4 py-3.5">
                    <p className="font-semibold text-ink">{current.name}</p>
                    <p className="text-sm text-brand">{current.treatment}</p>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button asChild>
                      <a href={current.href} target="_blank" rel="noreferrer">
                        Read More <ArrowRight className="size-4" />
                      </a>
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="shrink-0 rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-semibold text-mute">
                    {index + 1} / {items.length}
                  </span>
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    {pageIndexes.map((i) => (
                    <button
                      key={items[i].href}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to story ${i + 1}`}
                      className={cn(
                        "h-2.5 rounded-full transition-all",
                        i === index ? "w-8 bg-brand" : "w-2.5 bg-line hover:bg-brand-200"
                      )}
                    />
                  ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous story"
                    className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-slate transition-colors hover:border-brand-300 hover:text-brand"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next story"
                    className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-slate transition-colors hover:border-brand-300 hover:text-brand"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
