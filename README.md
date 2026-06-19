# 🚀 Сэвжид Цэрэндондов — Portfolio

Junior Full-Stack хөгжүүлэгчийн хувийн portfolio вэбсайт.
**Next.js 16 (App Router) + TypeScript + Tailwind CSS + Framer Motion** дээр бүтээсэн,
bold / editorial хэв маягтай, animation ихтэй сайт.

## ✨ Онцлог

- 🎬 Framer Motion: scroll reveal (blur-in), word-by-word гарчиг, 3D tilt карт
- 🔠 Editorial typography — Montserrat display фонт, дугаарласан section (01–05), аварга ghost дугаар
- 🖱️ Custom magnetic cursor, scroll progress bar, scroll-хурдны marquee skew
- 🌌 Animated aurora + grid background, gradient shimmer текст
- ⏳ Том хувьтай loading scene
- 📱 Бүрэн responsive (mobile menu-тэй)
- ♿ `prefers-reduced-motion` дэмжсэн, SEO meta + favicon-той

## 🛠️ Ажиллуулах

```bash
npm install      # сан суулгах
npm run dev      # хөгжүүлэлтийн server → http://localhost:3000
npm run build    # production build
npm run start    # build-ээ ажиллуулах
npm run lint     # eslint
npm run typecheck # tsc шалгалт
```

> Node.js **20+** шаардлагатай.

## ✏️ Хэрхэн засах вэ?

Бараг бүх контент **нэг файлд** байгаа:

### `lib/data.ts`
- `profile` — нэр, мэргэжил, имэйл, утас, GitHub холбоос, байршил
- `stats` — тоон үзүүлэлтүүд
- `skills` — ур чадварын бүлгүүд
- `marquee` — урсдаг технологийн жагсаалт
- `projects` — төслүүд (нэр, тайлбар, tag, live link, repo, өнгө)
- `experience` — туршлага / сургалтын замнал

### Бусад
- `app/globals.css` — өнгө, background болон gradient animation
- `tailwind.config.ts` — accent өнгө (`accent`, `accent2`), display фонт
- `app/layout.tsx` — title, SEO meta, фонт
- `app/icon.svg` — favicon (брэнд монограм)

## 📁 Бүтэц

```
app/            layout, page, globals.css, icon.svg
components/     Hero, Navbar, Projects, Skills, ...
lib/data.ts    ← бүх контент энд
```

## 🚢 Deploy (Vercel)

1. Энэ кодыг GitHub repo-д push хийнэ.
2. [vercel.com](https://vercel.com) → **Add New → Project** → GitHub repo-гоо сонгоно.
3. Vercel Next.js-ийг автоматаар таних тул нэмэлт тохиргоо **шаардахгүй** — **Deploy** дарна.

---
Next.js + Framer Motion-оор ☕ & ❤️-ээр бүтээв.
