"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HcaMark } from "@/components/brand/hca-mark";
import { ChatPreview } from "@/components/chat/chat-preview";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-[104px] sm:pt-[112px] lg:pt-[128px]">
      <div className="absolute inset-0 bg-brand-fade" />
      <div className="pointer-events-none absolute -right-40 top-0 -z-0 hidden h-[520px] w-[520px] rounded-full bg-brand-50 blur-3xl lg:block" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-0 hidden h-[420px] w-[420px] rounded-full bg-brand-100/50 blur-3xl lg:block" />

      <div className="container-x relative grid items-center gap-10 pb-14 pt-6 sm:pt-8 min-[1200px]:grid-cols-[1.02fr_0.98fr] min-[1200px]:gap-12 lg:pb-24 lg:pt-10">
        {/* copy */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <HcaMark className="size-3.5 text-brand" />
            The UK&apos;s largest private healthcare provider
          </motion.span>

          <h1 className="mt-5 text-[2.1rem] font-bold leading-[1.13] text-ink xs:text-[2.4rem] sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]">
            {["For", "expert", "treatment,"].map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.7, ease }}
                className="mr-2.5 inline-block"
              >
                {w}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.7, ease }}
              className="text-brand-gradient inline-block"
            >
              focused on you.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg lg:mx-0"
          >
            From rapid diagnosis to complex surgery, HCA Healthcare UK brings
            together the finest hospitals, leading consultants and advanced
            technology - all focused on your care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-7 flex flex-col gap-3 sm:flex-row lg:justify-start justify-center"
          >
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="#get-started">
                Book an appointment <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <a href="#specialist">
                <Stethoscope className="size-4" /> Find a consultant
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 lg:justify-start"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm text-slate">
                <strong className="font-semibold text-ink">32,000+</strong>{" "}
                verified reviews
              </span>
            </div>
            <div className="hidden h-8 w-px bg-line sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-brand">
                <HcaMark className="size-4" />
              </span>
              <span className="text-sm text-slate">
                CQC-rated{" "}
                <strong className="font-semibold text-ink">Outstanding</strong>
              </span>
            </div>
          </motion.div>
        </div>

        {/* integrated chat preview */}
        <ChatPreview />
      </div>
    </section>
  );
}
