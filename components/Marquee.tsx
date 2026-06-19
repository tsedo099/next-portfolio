"use client";

import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
} from "framer-motion";
import { marquee } from "@/lib/data";

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...marquee, ...marquee];
  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex shrink-0 animate-marquee items-center gap-12 pr-12 ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {items.map((tech, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-2xl font-extrabold uppercase tracking-tight text-white/15 transition-colors hover:text-white/60 sm:text-3xl"
          >
            {tech}
            <span className="h-1.5 w-1.5 rounded-full bg-accent/40" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 300,
  });
  // Гүйлгэх хурдаас хамаарч row-уудыг бага зэрэг хазайлгана
  const skew = useTransform(
    smoothVelocity,
    [-1500, 0, 1500],
    [-6, 0, 6],
    { clamp: true }
  );

  return (
    <div className="relative border-y border-white/5 py-8">
      <motion.div style={{ skewX: skew }}>
        <Row />
      </motion.div>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg to-transparent"
        aria-hidden
      />
    </div>
  );
}
