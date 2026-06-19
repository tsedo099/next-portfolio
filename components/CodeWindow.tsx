"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type Tok = { t: string; c?: string };

const colors: Record<string, string> = {
  kw: "text-[#c792ea]",
  str: "text-[#c3e88d]",
  prop: "text-[#82aaff]",
  fn: "text-[#82aaff]",
  num: "text-[#f78c6c]",
  op: "text-[#89ddff]",
  com: "text-white/30 italic",
  punc: "text-white/50",
};

const lines: Tok[][] = [
  [{ t: "const", c: "kw" }, { t: " developer " }, { t: "=", c: "op" }, { t: " {", c: "punc" }],
  [{ t: "  name", c: "prop" }, { t: ": ", c: "punc" }, { t: "'Sevjid'", c: "str" }, { t: ",", c: "punc" }],
  [{ t: "  role", c: "prop" }, { t: ": ", c: "punc" }, { t: "'Junior Full-Stack'", c: "str" }, { t: ",", c: "punc" }],
  [{ t: "  stack", c: "prop" }, { t: ": [", c: "punc" }, { t: "'React'", c: "str" }, { t: ", ", c: "punc" }, { t: "'Node'", c: "str" }, { t: "],", c: "punc" }],
  [{ t: "  coffee", c: "prop" }, { t: ": ", c: "punc" }, { t: "Infinity", c: "num" }, { t: ",", c: "punc" }],
  [{ t: "  ship", c: "fn" }, { t: ": () ", c: "punc" }, { t: "=>", c: "op" }, { t: " ", c: "punc" }, { t: "'🚀'", c: "str" }, { t: ",", c: "punc" }],
  [{ t: "}", c: "punc" }],
  [],
  [{ t: "// бэлэн, ажилд оръё ✨", c: "com" }],
];

export default function CodeWindow() {
  // Бүх тэмдэгтийг нэг дараалал болгож, нэг бүрчлэн "бичнэ"
  const flat = useMemo(() => {
    const arr: { ch: string; c?: string; line: number }[] = [];
    lines.forEach((line, li) => {
      line.forEach((tok) => {
        for (const ch of tok.t) arr.push({ ch, c: tok.c, line: li });
      });
    });
    return arr;
  }, []);

  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    const id = setInterval(() => {
      // reduced-motion үед нэг алхамаар бүгдийг шууд харуулна
      i = reduce ? flat.length : i + 1;
      setCount(i);
      if (i >= flat.length) clearInterval(id);
    }, reduce ? 0 : 38);
    return () => clearInterval(id);
  }, [flat.length]);

  const done = count >= flat.length;
  const shown = flat.slice(0, count);
  const byLine: Record<number, { ch: string; c?: string }[]> = {};
  shown.forEach((s) => {
    (byLine[s.line] ??= []).push(s);
  });
  const visibleLines = Math.max(0, ...shown.map((s) => s.line));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      style={{ transformPerspective: 1000 }}
      className="glass relative w-full max-w-md overflow-hidden rounded-2xl shadow-2xl shadow-black/50"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-white/40">developer.ts</span>
      </div>

      {/* Code */}
      <div className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
        {lines.map((_, li) => (
          <div key={li} className="flex">
            <span className="mr-4 w-4 select-none text-right text-white/20">
              {li + 1}
            </span>
            <code className="whitespace-pre">
              {(byLine[li] ?? []).map((s, i) => (
                <span key={i} className={s.c ? colors[s.c] : "text-white/80"}>
                  {s.ch}
                </span>
              ))}
              {li === visibleLines && (
                <span
                  className={`ml-0.5 inline-block h-4 w-[2px] -translate-y-px bg-accent2 align-middle ${
                    done ? "animate-pulse" : ""
                  }`}
                />
              )}
            </code>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
