"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { primaryNav, siteConfig, utilityNav } from "@/lib/site";
import { openChat } from "@/components/chat/chat-store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (y > 24) return true;
        if (y < 6) return false;
        return prev;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* utility bar */}
      <div
        className={cn(
          "hidden overflow-hidden border-b border-line bg-white/80 backdrop-blur transition-[max-height,opacity,transform] duration-300 ease-out min-[1200px]:block",
          scrolled ? "max-h-0 -translate-y-2 opacity-0" : "max-h-10 translate-y-0 opacity-100"
        )}
      >
        <div className="container-x flex h-10 items-center justify-between text-[13px]">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 font-medium text-brand transition-colors hover:text-brand-700"
          >
            <Phone className="size-3.5" />
            {siteConfig.phone}
            <span className="text-mute">· {siteConfig.phoneHours}</span>
          </a>
          <nav className="flex items-center gap-5 text-mute">
            {utilityNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="font-normal transition-all duration-200 hover:font-semibold hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* main nav */}
      <div
        className={cn(
          "glass-nav border-b transition-all duration-300",
          scrolled ? "border-line shadow-soft" : "border-transparent"
        )}
      >
        <div className="container-x flex h-[68px] items-center justify-between gap-4">
          <Logo variant="color" width={128} />

          <nav className="hidden items-center gap-0.5 min-[1200px]:flex">
            {primaryNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative rounded-full px-4 py-2 text-[15px] font-medium text-slate transition-all duration-200 hover:font-semibold hover:text-ink"
              >
                {item.label}
                <span className="absolute inset-x-4 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 min-[1200px]:flex">
            <Button variant="secondary" size="sm" onClick={() => openChat()}>
              Ask Me Anything
            </Button>
            <Button asChild size="sm">
              <a href="#get-started">Book an appointment</a>
            </Button>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink shadow-xs min-[1200px]:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-3 top-[76px] rounded-3xl border border-line bg-white p-4 shadow-elevated min-[1200px]:hidden"
          >
            <div className="flex flex-col gap-1">
              {primaryNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-surface"
                >
                  <span className="flex flex-col">
                    <span className="font-semibold text-ink">{item.label}</span>
                    {item.description && (
                      <span className="text-xs text-mute">{item.description}</span>
                    )}
                  </span>
                  <ChevronRight className="size-4 text-mute" />
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 px-2 text-sm font-medium text-brand"
              >
                <Phone className="size-4" /> {siteConfig.phone}
              </a>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setOpen(false);
                  openChat();
                }}
              >
                Ask Me Anything
              </Button>
              <Button asChild size="sm">
                <a href="#get-started" onClick={() => setOpen(false)}>
                  Book an appointment
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
