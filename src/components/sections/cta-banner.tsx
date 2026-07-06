"use client";

import { motion } from "framer-motion";
import { MessageCircle, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";
import { openChat } from "@/components/chat/chat-store";

export function CtaBanner() {
  return (
    <section id="book" className="section-y relative bg-white">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy-light via-navy to-navy p-10 text-center text-white shadow-premium sm:p-16">
            <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-brand/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-brand/20 blur-3xl" />

            <div className="relative">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl"
              >
                Ready to take the next step in{" "}
                <span className="text-brand-300">your care?</span>
              </motion.h2>
              <p className="mx-auto mt-5 max-w-xl text-base text-white/70 sm:text-lg">
                Speak to our team, or ask our AI assistant anything - day or
                night.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button size="lg" onClick={() => openChat()}>
                  <MessageCircle className="size-4" /> Ask HCA Assistant
                </Button>
                <Button asChild size="lg" variant="white">
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                    <PhoneCall className="size-4" /> Call {siteConfig.phone}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
