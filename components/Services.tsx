"use client";

import { motion } from "framer-motion";
import { Layout, Server, Database, Rocket, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/data";

const icons: Record<string, LucideIcon> = { Layout, Server, Database, Rocket };

export default function Services() {
  return (
    <section className="mx-auto max-w-5xl scroll-mt-24 px-6 py-28">
      <SectionHeading index="02" eyebrow="Үйлчилгээ" title="Юу хийж чадах вэ?" />

      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s, i) => {
          const Icon = icons[s.icon] ?? Layout;
          return (
            <Reveal key={s.title} delay={(i % 2) * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-surface/50 p-7"
              >
                <div
                  className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden
                />
                <div className="relative">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent2 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
                  <p className="text-white/60">{s.desc}</p>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
