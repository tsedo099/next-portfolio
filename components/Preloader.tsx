"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/lib/data";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1600;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-bg p-8 sm:p-12"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Дээд мөр: нэр + Loading */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between"
          >
            <span className="font-display text-sm font-bold uppercase tracking-[0.25em] text-white/60">
              {profile.name}
            </span>
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-white/40">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent2" />
              </span>
              Loading
            </span>
          </motion.div>

          {/* Дунд: асар том хувь */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-end"
          >
            <span className="font-display text-[24vw] font-extrabold leading-none tabular-nums tracking-tighter text-white sm:text-[18vw] lg:text-[14vw]">
              {count}
              <span className="text-accent2">%</span>
            </span>
          </motion.div>

          {/* Доод: прогресс шугам */}
          <div className="h-px w-full overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-accent2"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
