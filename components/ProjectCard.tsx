"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Хулгана дагах spotlight (пиксел)
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${px}px ${py}px, ${project.accent}26, transparent 70%)`;

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  return (
    <motion.article
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
        px.set(e.clientX - r.left);
        py.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-surface/60 p-7"
    >
      {/* Хулгана дагах spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
        aria-hidden
      />
      <div
        className="absolute left-0 top-0 h-1 w-16 transition-all duration-500 ease-out group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
        aria-hidden
      />

      <div className="relative" style={{ transform: "translateZ(40px)" }}>
        <div className="mb-4 flex items-start justify-between">
          <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
            {project.title}
            <ArrowUpRight
              size={18}
              className="-translate-x-1 text-accent2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </h3>
          <div className="flex gap-1.5">
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              aria-label="Repo"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/60 transition-colors hover:text-white"
            >
              <Github size={16} />
            </a>
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label="Live"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/60 transition-colors hover:text-white"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        <p className="mb-6 text-white/60">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-white/60"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
