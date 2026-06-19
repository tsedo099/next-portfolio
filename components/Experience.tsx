"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-28">
      <SectionHeading index="05" eyebrow="Замнал" title="Туршлага & сургалт" />

      <div className="relative ml-2 border-l border-white/10 pl-8">
        {experience.map((exp, i) => (
          <Reveal key={exp.title} delay={i * 0.1} className="relative mb-12 last:mb-0">
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.2, type: "spring" }}
              className="absolute -left-[41px] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-accent to-accent2 ring-4 ring-bg"
            />
            <span className="text-sm font-medium text-accent2">{exp.period}</span>
            <h3 className="mt-1 text-xl font-semibold">{exp.title}</h3>
            <p className="text-white/50">{exp.org}</p>
            <ul className="mt-3 space-y-1.5">
              {exp.points.map((pt) => (
                <li key={pt} className="flex gap-2 text-white/65">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent2" />
                  {pt}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
