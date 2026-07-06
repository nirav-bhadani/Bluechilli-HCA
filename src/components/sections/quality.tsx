"use client";

import { Award, ShieldCheck, Star } from "lucide-react";
import { Counter } from "@/components/ui/counter";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { stats } from "@/lib/data";

export function Quality() {
  return (
    <section className="section-y relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-200">
              <span className="size-1.5 rounded-full bg-brand-300" />
              Trusted &amp; recognised
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
              Quality you can measure
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-white/70">
              Independently rated and reviewed by the people who matter most -
              our patients and regulators.
            </p>
          </Reveal>
        </div>

        {/* badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5">
            <Award className="size-6 text-brand-300" />
            <div className="text-left">
              <p className="text-sm font-semibold text-white">CQC Rated</p>
              <p className="text-xs text-white/60">Outstanding &amp; Good</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5">
            <div className="flex flex-col items-start">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-0.5 text-xs text-white/60">
                <strong className="text-white">4.8/5</strong> on Doctify · 32,000+ reviews
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5">
            <ShieldCheck className="size-6 text-brand-300" />
            <div className="text-left">
              <p className="text-sm font-semibold text-white">All major insurers</p>
              <p className="text-xs text-white/60">Recognised &amp; approved</p>
            </div>
          </div>
        </div>

        {/* stats */}
        <Stagger className="mt-14 grid grid-cols-1 gap-8 border-t border-white/10 pt-12 min-[390px]:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <div className="text-4xl font-bold text-white sm:text-5xl">
                <Counter
                  to={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  decimals={s.decimals}
                />
              </div>
              <p className="mt-2 text-sm text-white/60">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
