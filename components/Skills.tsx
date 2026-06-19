"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-28">
      <SectionHeading index="03" eyebrow="Ур чадвар" title="Юу хэрэглэдэг вэ?" />

      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group, gi) => (
          <Reveal key={group.group} delay={gi * 0.1}>
            <div className="glass h-full rounded-2xl p-6">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-accent2" />
                {group.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, ii) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.1 + ii * 0.05 }}
                    whileHover={{ scale: 1.08 }}
                    className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/80 transition-colors hover:border-accent/50 hover:text-white"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
