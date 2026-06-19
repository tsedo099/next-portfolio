"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "./TextReveal";

export default function SectionHeading({
  eyebrow,
  title,
  index,
}: {
  eyebrow: string;
  title: string;
  index?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Scroll дагуу аажуухан хөвдөг аварга "ghost" дугаар
  const ghostY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <div ref={ref} className="relative mb-14">
      {index && (
        <motion.span
          aria-hidden
          style={{ y: ghostY }}
          className="text-outline pointer-events-none absolute -top-20 right-0 -z-10 select-none font-display text-[110px] font-extrabold leading-none opacity-[0.08] sm:text-[150px]"
        >
          {index}
        </motion.span>
      )}

      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-5 flex items-center gap-4"
      >
        {index && (
          <span className="font-display text-sm font-extrabold tabular-nums text-accent2">
            {index}
          </span>
        )}
        <span className="h-px w-10 bg-white/25" />
        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">
          {eyebrow}
        </span>
      </motion.div>
      <TextReveal
        as="h2"
        text={title}
        className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl"
      />
    </div>
  );
}
