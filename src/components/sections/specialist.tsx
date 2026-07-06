"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin, Search, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { consultants, hospitals, regions, specialties } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Specialist() {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All specialties");
  const [hospital, setHospital] = useState("All hospitals");
  const [region, setRegion] = useState("London");

  const filtered = useMemo(() => {
    return consultants.filter((c) => {
      const q =
        !query ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.specialty.toLowerCase().includes(query.toLowerCase());
      const s = specialty === "All specialties" || c.specialty === specialty;
      const h = hospital === "All hospitals" || c.hospital === hospital;
      return q && s && h;
    });
  }, [query, specialty, hospital]);

  return (
    <section id="specialist" className="section-y relative bg-surface">
      <div className="container-x">
        <SectionHeading
          eyebrow="Find a consultant"
          title="Need a specialist?"
          description="Search over 3,000 of the UK's leading consultants by name, specialty, hospital or region - then book directly."
        />

        {/* region tabs */}
        <div className="mx-auto mt-8 flex w-full max-w-md items-center gap-1 rounded-full border border-line bg-white p-1 shadow-soft sm:w-fit sm:max-w-none">
          {regions.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={cn(
                "relative min-w-0 flex-1 rounded-full px-2 py-2 text-xs font-medium transition-colors sm:flex-none sm:px-5 sm:text-sm",
                region === r ? "text-white" : "text-slate hover:text-ink"
              )}
            >
              {region === r && (
                <motion.span
                  layoutId="region-pill"
                  className="absolute inset-0 rounded-full bg-brand"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative flex items-center justify-center gap-1.5">
                <MapPin className="size-3.5 shrink-0" />
                {r}
              </span>
            </button>
          ))}
        </div>

        {/* search bar */}
        <div className="mx-auto mt-6 max-w-4xl">
          <div className="flex flex-col gap-3 rounded-3xl border border-line bg-white p-3 shadow-card sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-2xl bg-surface px-4">
              <Search className="size-5 shrink-0 text-mute" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or specialty…"
                className="h-12 w-full bg-transparent text-sm text-ink placeholder:text-mute focus:outline-none"
              />
            </div>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="select-x h-12 rounded-2xl border border-line bg-white pl-4 text-sm font-medium text-ink shadow-soft transition-all focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
            >
              {specialties.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              className="select-x h-12 rounded-2xl border border-line bg-white pl-4 text-sm font-medium text-ink shadow-soft transition-all focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
            >
              <option>All hospitals</option>
              {hospitals.map((h) => (
                <option key={h.name}>{h.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* results */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((c) => (
              <motion.article
                key={c.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex items-center gap-4 rounded-3xl border border-line bg-white p-5 shadow-soft transition-shadow hover:shadow-card"
              >
                <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl ring-1 ring-line">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-ink">{c.name}</h3>
                  <p className="text-sm font-medium text-brand">{c.specialty}</p>
                  <p className="truncate text-xs text-mute">{c.hospital}</p>
                  <div className="mt-1.5 flex items-center gap-3 text-xs text-mute">
                    <span className="flex items-center gap-1">
                      <Star className="size-3.5 fill-amber-400 text-amber-400" />
                      {c.rating.toFixed(1)}
                    </span>
                    <span>{c.experience} exp.</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-sm text-mute">
            No consultants match your search. Try broadening your filters.
          </p>
        )}

        <div className="mt-12 flex justify-center">
          <Button variant="outline" size="lg">
            View all consultants <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
