"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Counter from "./Counter";
import { profile, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-28">
      <SectionHeading index="01" eyebrow="Миний тухай" title="Код бичих дуртай хүн" />

      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="space-y-5 text-lg leading-relaxed text-white/70">
            <p>
              Би{" "}
              <span className="text-white">{profile.role.toLowerCase()}</span> бөгөөд
              хэрэглэгчдэд таатай, хурдан, гоё интерфэйс бүтээхэд дуртай. Frontend-ээс
              backend хүртэл бүх давхаргад ажиллахыг хүсдэг.
            </p>
            <p>
              Шинэ технологи сурах, цэвэрхэн код бичих, нарийн animation хийх миний хүсэл
              тэмүүлэл. Одоо бодит төсөл дээр ажиллаж, багаар хамтран ажиллах боломж хайж
              байна.
            </p>
            <p className="text-white/50">
              📍 {profile.location} · ☕ Кофе + код = аз жаргал
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:col-span-2">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass h-full rounded-2xl p-5"
              >
                <div className="bg-gradient-to-br from-white to-accent2 bg-clip-text font-display text-4xl font-extrabold text-transparent">
                  <Counter value={s.value} />
                </div>
                <div className="mt-1 text-sm text-white/50">{s.label}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
