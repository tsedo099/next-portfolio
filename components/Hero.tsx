"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowDown, Github, Mail, Phone } from "lucide-react";
import Magnetic from "./Magnetic";
import CodeWindow from "./CodeWindow";
import { profile } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const floatBadges = [
  { label: "React", top: "-6%", left: "-8%", delay: 0 },
  { label: "Next.js", top: "12%", right: "-12%", delay: 0.4 },
  { label: "Node.js", bottom: "8%", left: "-12%", delay: 0.8 },
  { label: "TypeScript", bottom: "-6%", right: "-6%", delay: 1.2 },
];

export default function Hero() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const bgX = useTransform(mx, (v) => `${v * 100}%`);
  const bgY = useTransform(my, (v) => `${v * 100}%`);

  return (
    <section
      id="top"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: useTransform(
            [bgX, bgY],
            ([px, py]) =>
              `radial-gradient(650px circle at ${px} ${py}, rgba(124,92,255,0.16), transparent 70%)`
          ),
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: текст */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.div
            variants={item}
            className="mb-6 flex justify-center lg:justify-start"
          >
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-white/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Ажилд бэлэн · {profile.location}
            </span>
          </motion.div>

          <motion.span
            variants={item}
            className="mb-4 block text-base font-medium text-white/50 sm:text-lg"
          >
            Сайн уу, би 👋
          </motion.span>

          <h1 className="font-display font-extrabold leading-[0.92] tracking-tight">
            <motion.span
              variants={item}
              className="block text-5xl text-white sm:text-6xl lg:text-[5.5rem]"
            >
              {profile.name}
            </motion.span>
            <motion.span
              variants={item}
              className="mt-4 block gradient-text text-2xl font-bold sm:text-3xl"
            >
              {profile.role}
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="mx-auto mt-7 max-w-md text-balance text-lg text-white/60 lg:mx-0"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <Magnetic strength={0.4}>
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3 font-medium text-bg active:scale-95"
              >
                Төслүүдийг үзэх
                <ArrowDown
                  size={18}
                  className="transition-transform group-hover:translate-y-0.5"
                />
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a
                href="#contact"
                className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-medium text-white active:scale-95"
              >
                Холбоо барих
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex items-center justify-center gap-3 lg:justify-start"
          >
            {[
              { Icon: Github, href: profile.socials.github, label: "GitHub" },
              { Icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
              { Icon: Phone, href: `tel:${profile.phone}`, label: "Phone" },
            ].map(({ Icon, href, label }) => (
              <Magnetic key={label} strength={0.5}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="glass grid h-11 w-11 place-items-center rounded-xl text-white/70 transition-colors hover:text-white"
                >
                  <Icon size={18} />
                </a>
              </Magnetic>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: код цонх + хөвөгч badge */}
        <div className="relative hidden justify-center lg:flex">
          <CodeWindow />
          {floatBadges.map((b) => (
            <motion.span
              key={b.label}
              className="glass absolute rounded-lg px-3 py-1.5 text-sm font-medium text-white/80 shadow-lg shadow-black/30"
              style={{
                top: b.top,
                left: b.left,
                right: b.right,
                bottom: b.bottom,
              }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={{
                opacity: { delay: 1 + b.delay, duration: 0.5 },
                scale: { delay: 1 + b.delay, duration: 0.5 },
                y: {
                  delay: 1 + b.delay,
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              {b.label}
            </motion.span>
          ))}
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Доош гүйлгэх"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-10 w-6 place-items-start rounded-full border border-white/20 p-1.5"
        >
          <span className="h-2 w-1 rounded-full bg-white/50" />
        </motion.div>
      </motion.a>
    </section>
  );
}
