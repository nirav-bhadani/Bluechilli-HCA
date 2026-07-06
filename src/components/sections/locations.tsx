"use client";

import { useMemo, useState } from "react";
import type { ComponentType } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Compass,
  MapPin,
  Phone,
  Stethoscope,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { hospitals } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Region = "All" | "London" | "Manchester";
type Point = {
  lat: number;
  lon: number;
  city: string;
};

const pointByHospital: Record<string, Point> = {
  "The Wellington Hospital": { lat: 51.5356, lon: -0.1745, city: "St John's Wood" },
  "The Harley Street Clinic": { lat: 51.5197, lon: -0.1498, city: "Marylebone" },
  "The Portland Hospital": { lat: 51.5205, lon: -0.1443, city: "Marylebone" },
  "London Bridge Hospital": { lat: 51.5057, lon: -0.0873, city: "London Bridge" },
  "The Princess Grace Hospital": { lat: 51.5208, lon: -0.1558, city: "Marylebone" },
  "The Christie Private Care": { lat: 53.4382, lon: -2.2288, city: "Manchester" },
};

const regionFilters: Region[] = ["All", "London", "Manchester"];

function buildMapUrl({ lat, lon }: Point) {
  const delta = 0.016;
  const left = lon - delta;
  const right = lon + delta;
  const top = lat + delta;
  const bottom = lat - delta;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${lat}%2C${lon}`;
}

function getRegion(location: string): Region {
  if (location.toLowerCase().includes("manchester")) return "Manchester";
  return "London";
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Locations() {
  const [active, setActive] = useState(0);
  const [region, setRegion] = useState<Region>("All");

  const filtered = useMemo(() => {
    const base = hospitals.filter((hospital) => {
      const hospitalRegion = getRegion(hospital.location);
      return region === "All" ? true : hospitalRegion === region;
    });
    return base.slice(0, 6);
  }, [region]);

  const safeIndex = Math.min(active, Math.max(filtered.length - 1, 0));
  const selected = filtered[safeIndex] ?? hospitals[0];
  const point =
    pointByHospital[selected.name] ?? { lat: 51.5073, lon: -0.1276, city: "London" };
  const mapUrl = useMemo(() => buildMapUrl(point), [point]);
  const directionsUrl = `https://www.openstreetmap.org/?mlat=${point.lat}&mlon=${point.lon}#map=16/${point.lat}/${point.lon}`;

  const networkStats = [
    {
      icon: Building2,
      value: "63",
      label: "Locations across the UK",
      caption: "Hospitals & specialist clinics",
    },
    {
      icon: MapPin,
      value: "55",
      label: "In and around London",
      caption: "Our largest care network",
    },
    {
      icon: Compass,
      value: "5",
      label: "In and around Manchester",
      caption: "A growing northern presence",
    },
  ];

  return (
    <section
      id="locations"
      className="section-y relative overflow-hidden bg-gradient-to-b from-white to-surface"
    >
      <div className="pointer-events-none absolute -left-28 top-10 size-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-brand-100/50 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Our locations"
          title="The widest range of locations in the UK"
          description="A world-class network of leading private hospitals and specialist clinics across London, Birmingham and Manchester, with rapid access to diagnostics and consultant-led care."
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
          {networkStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <NetworkStat {...stat} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-mute sm:inline">
              Filter by region
            </span>
            <div className="flex w-full gap-1 rounded-full border border-line bg-white p-1 shadow-soft sm:w-auto sm:gap-1.5">
              {regionFilters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setRegion(item);
                    setActive(0);
                  }}
                  className={cn(
                    "flex-1 whitespace-nowrap rounded-full px-3 py-2 text-center text-xs font-semibold transition-all sm:flex-none sm:px-4 sm:text-sm",
                    region === item
                      ? "bg-brand text-white shadow-brand"
                      : "text-slate hover:text-ink"
                  )}
                >
                  {item === "All" ? "All regions" : item}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* premium featured showcase */}
          <Reveal direction="right" className="min-w-0 lg:col-span-7">
            <div className="group relative h-full min-h-[540px] overflow-hidden rounded-[1.6rem] bg-navy shadow-elevated ring-1 ring-black/5 min-[481px]:min-h-[520px] min-[481px]:rounded-[2.2rem] lg:min-h-[640px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.name}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease }}
                  className="absolute inset-0"
                >
                  <Image
                    src={selected.image}
                    alt={selected.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/5" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/40 to-transparent" />

              {/* top meta row */}
              <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand shadow-card backdrop-blur sm:gap-2 sm:px-3.5 sm:text-[11px]">
                  <MapPin className="size-3.5 shrink-0" /> {point.city}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-white shadow-card backdrop-blur-md sm:px-3.5 sm:text-[11px]">
                  <Award className="size-3.5 shrink-0 text-brand-200 sm:size-4" /> CQC Outstanding
                </span>
              </div>

              {/* glass info panel */}
              <div className="absolute inset-x-3 bottom-3 sm:inset-x-6 sm:bottom-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selected.name}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.5, ease }}
                    className="rounded-[1.3rem] border border-white/15 bg-white/10 p-5 backdrop-blur-xl sm:rounded-[1.6rem] sm:p-8"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-200 sm:text-[11px]">
                      Featured location · {String(safeIndex + 1).padStart(2, "0")} /{" "}
                      {String(filtered.length).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold leading-tight text-white sm:mt-2.5 sm:text-4xl">
                      {selected.name}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-white/80">
                      <MapPin className="size-4 text-brand-200" />
                      {selected.location}
                    </p>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-[15px]">
                      {selected.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {selected.specialties.slice(0, 4).map((specialty) => (
                        <span
                          key={specialty}
                          className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur"
                        >
                          <Stethoscope className="size-3 text-brand-200" /> {specialty}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Button asChild size="sm">
                        <a href={siteConfig.links.locations} target="_blank" rel="noreferrer">
                          View hospital <ArrowRight className="size-4" />
                        </a>
                      </Button>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
                      >
                        <Phone className="size-4" /> {siteConfig.phone}
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          {/* selectable list + map */}
          <Reveal direction="left" delay={0.06} className="min-w-0 lg:col-span-5">
            <div className="flex h-full min-w-0 flex-col gap-4">
              <div className="min-w-0 rounded-[1.8rem] border border-line bg-white p-3 shadow-card sm:p-4">
                <div className="flex items-center justify-between px-2 pb-2 pt-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mute">
                    Explore the network
                  </p>
                  <span className="text-xs font-semibold text-brand">
                    {filtered.length} hospitals
                  </span>
                </div>
                <div className="flex flex-col">
                  {filtered.map((hospital, index) => {
                    const city =
                      pointByHospital[hospital.name]?.city ?? hospital.location;
                    const isActive = index === safeIndex;
                    return (
                      <button
                        key={hospital.name}
                        type="button"
                        onClick={() => setActive(index)}
                        className={cn(
                          "group relative flex items-center gap-3.5 rounded-2xl p-2.5 text-left transition-all",
                          isActive ? "bg-brand-50/70" : "hover:bg-surface"
                        )}
                      >
                        <span
                          className={cn(
                            "absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-brand transition-all",
                            isActive ? "opacity-100" : "opacity-0"
                          )}
                        />
                        <span
                          className={cn(
                            "ml-1 w-6 shrink-0 text-center text-sm font-bold tabular-nums transition-colors",
                            isActive ? "text-brand" : "text-mute"
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div
                          className={cn(
                            "relative h-14 w-16 shrink-0 overflow-hidden rounded-xl ring-1 transition-all",
                            isActive ? "ring-brand/40" : "ring-line"
                          )}
                        >
                          <Image
                            src={hospital.image}
                            alt={hospital.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p
                            className={cn(
                              "truncate text-sm font-semibold transition-colors",
                              isActive ? "text-brand" : "text-ink"
                            )}
                          >
                            {hospital.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 text-xs text-slate">
                            <MapPin className="size-3 text-brand-300" /> {city}
                          </p>
                        </div>
                        <ArrowRight
                          className={cn(
                            "size-4 shrink-0 transition-all",
                            isActive
                              ? "text-brand"
                              : "text-mute group-hover:translate-x-0.5 group-hover:text-brand"
                          )}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* live map */}
              <div className="min-w-0 overflow-hidden rounded-[1.8rem] border border-line bg-white shadow-card">
                <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-mute">
                    Live map · {point.city}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-brand transition-colors hover:border-brand-300 hover:bg-brand-50"
                  >
                    Directions <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
                <div className="map-dots relative h-[220px] overflow-hidden">
                  <iframe
                    title={`Map for ${selected.name}`}
                    src={mapUrl}
                    className="h-full w-full grayscale-[0.15]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="pin-pulse absolute inset-0 -z-0 m-auto size-8 rounded-full bg-brand/40" />
                    <span
                      className="pin-pulse absolute inset-0 -z-0 m-auto size-8 rounded-full bg-brand/30"
                      style={{ animationDelay: "1.2s" }}
                    />
                    <span className="relative flex size-8 items-center justify-center rounded-full bg-brand text-white shadow-brand ring-4 ring-white/70">
                      <MapPin className="size-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function NetworkStat({
  icon: Icon,
  value,
  label,
  caption,
  index,
}: {
  icon: ComponentType<{ className?: string }>;
  value: string;
  label: string;
  caption: string;
  index: number;
}) {
  return (
    <div className="group relative h-full overflow-hidden rounded-[1.5rem] border border-line bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
      <div className="pointer-events-none absolute -right-10 -top-10 size-24 rounded-full bg-brand/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-3 select-none text-[4.25rem] font-bold leading-none text-line/70 transition-colors duration-300 group-hover:text-brand-50"
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="relative">
        <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
          <Icon className="size-5" />
        </span>
        <p className="mt-5 bg-gradient-to-br from-brand to-navy bg-clip-text text-4xl font-bold leading-none tracking-tight text-transparent">
          {value}
        </p>
        <p className="mt-2.5 text-sm font-bold text-ink">{label}</p>
        <p className="mt-0.5 text-xs text-slate">{caption}</p>
      </div>
    </div>
  );
}
