"use client";

import { motion } from "framer-motion";
import { Github, Phone, Mail, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-surface to-bg p-10 text-center sm:p-16">
          <div
            className="pointer-events-none absolute -top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]"
            aria-hidden
          />
          <div className="relative">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent2">
              Холбоо барих
            </p>
            <h2 className="mx-auto max-w-2xl text-balance font-display text-4xl font-extrabold leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl">
              Хамтдаа ямар нэг гоё юм бүтээх үү?
            </h2>
            <p className="mx-auto mt-5 max-w-md text-white/60">
              Шинэ боломж, төсөл, эсвэл зүгээр л сайхан сэтгэгдэлд үргэлж нээлттэй.
            </p>

            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-medium text-bg"
            >
              <Mail size={18} />
              {profile.email}
            </motion.a>

            <div className="mt-8 flex items-center justify-center gap-3">
              {[
                { Icon: Github, href: profile.socials.github, label: "GitHub" },
                { Icon: Phone, href: `tel:${profile.phone}`, label: "Phone" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="glass grid h-11 w-11 place-items-center rounded-xl text-white/70 transition-all hover:scale-110 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            <p className="mt-8 flex items-center justify-center gap-1.5 text-sm text-white/40">
              <MapPin size={14} /> {profile.location}
            </p>
          </div>
        </div>
      </Reveal>

      <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-8 text-sm text-white/40 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.name}. Next.js + Framer Motion-оор бүтээв.
        </span>
        <span>Made with ☕ &amp; ❤️</span>
      </footer>
    </section>
  );
}
