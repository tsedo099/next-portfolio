// ⚙️  Энд бүх контентоо засна — нэр, төсөл, ур чадвар, холбоо барих.
// Edit everything here: name, projects, skills, contact links.

export const profile = {
  name: "Сэвжид Цэрэндондов",
  role: "Junior Full-Stack хөгжүүлэгч",
  tagline:
    "React, Next.js, Node.js ашиглан full-stack вэб аппликейшн бүтээдэг. Frontend, backend хоёр талыг хослуулан, бодит төсөл дээр ажилладаг дөнгөж төгссөн junior developer.",
  taglineEn: "I build full-stack web apps with React, Next.js & Node.js.",
  location: "Улаанбаатар, Монгол",
  email: "yyuri4622@gmail.com",
  phone: "86869955",
  socials: {
    github: "https://github.com/tsedo099",
  },
  resumeUrl: "#",
};

export const stats = [
  { label: "Бодит төсөл", value: "5" },
  { label: "Ашигласан технологи", value: "25+" },
  { label: "Багийн төсөл", value: "2" },
  { label: "Solo төсөл", value: "1" },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Fastify", "GraphQL", "REST API", "Python (basic)"],
  },
  {
    group: "Database & DevOps",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Docker"],
  },
  {
    group: "Tools & UI/UX",
    items: ["Git", "GitHub", "Figma", "Socket.IO", "Stripe", "Kubernetes"],
  },
];

// Marquee-д урсах технологиуд
export const marquee = [
  "React", "Next.js", "TypeScript", "Node.js", "Express", "Fastify",
  "PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "GraphQL",
  "Tailwind", "Docker", "Socket.IO", "Stripe", "Figma", "Git",
];

export const services = [
  {
    icon: "Layout",
    title: "Frontend хөгжүүлэлт",
    desc: "React, Next.js, TypeScript дээр responsive, хурдан интерфэйс. Tailwind CSS-ээр цэвэрхэн, орчин үеийн UI.",
  },
  {
    icon: "Server",
    title: "Backend & API",
    desc: "Node.js, Express, Fastify дээр REST болон GraphQL API. JWT/OAuth authentication, Socket.IO real-time.",
  },
  {
    icon: "Database",
    title: "Өгөгдлийн сан",
    desc: "PostgreSQL, MySQL, MongoDB загварчлал. Prisma ORM, Redis cache, migration, query оновчлол.",
  },
  {
    icon: "Rocket",
    title: "Deploy & DevOps",
    desc: "Docker, Kubernetes, Vercel дээр deploy. CI/CD, Git workflow, production-ready дэд бүтэц.",
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  repo: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Linksy",
    description:
      "Профайл, feed, пост, story, чат, follow/hashtag бүхий full-stack social media платформ. E2E шифрлэлттэй мессеж, WebRTC дуут/видео дуудлага, Stripe монетизаци, Gemini AI туслахыг ганцаараа хөгжүүлсэн.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Redis", "WebRTC", "Stripe"],
    link: "https://linksy-pied.vercel.app",
    repo: "https://github.com/tsedo099/linksy",
    accent: "#7c5cff",
  },
  {
    title: "Nulmis (Tears)",
    description:
      "Real-time messaging, дуудлага, AI chatbot, subscription бүхий чат платформ. Багийн төсөлд Fastify, Prisma, PostgreSQL backend болон Socket.IO real-time логик дээр голчлон ажилласан.",
    tags: ["React", "Fastify", "PostgreSQL", "Prisma", "Socket.IO", "Redis"],
    link: "",
    repo: "https://github.com/tsedo099/nulmis",
    accent: "#22d3ee",
  },
  {
    title: "Dragon Dance Restaurant",
    description:
      "Захиалга, POS касс, хүргэлтийн жолооч, admin удирдлага бүхий ресторан & хүргэлтийн систем. Express, MySQL дээр REST/GraphQL API, multi-role auth болон Recharts аналитик dashboard хийсэн.",
    tags: ["React", "Express", "GraphQL", "MySQL", "JWT", "Recharts"],
    link: "",
    repo: "https://github.com/tsedo099/DRAGON-DANCE-RESTAURANT",
    accent: "#f472b6",
  },
  {
    title: "Object Recognition System",
    description:
      "Өнгө болон объект таних Python дээр суурилсан компьютер хараа (computer vision) систем. Одоо идэвхтэй хөгжүүлж байгаа.",
    tags: ["Python", "Computer Vision"],
    link: "",
    repo: "https://github.com/tsedo099/project",
    accent: "#34d399",
  },
  {
    title: "Portfolio",
    description:
      "JavaScript ашиглан бүтээсэн анхны хувийн портфолио вэбсайт.",
    tags: ["JavaScript", "HTML", "CSS"],
    link: "",
    repo: "https://github.com/tsedo099/portfolio",
    accent: "#f59e0b",
  },
];

export const experience = [
  {
    period: "2025 — 2026",
    title: "Full-Stack Web Development диплом",
    org: "Indra Cyber Institute",
    points: [
      "Frontend болон backend хослуулсан full-stack хөгжүүлэлтийн чиглэлээр суралцаж диплом авсан.",
      "React, Next.js, Node.js, өгөгдлийн сан болон Git workflow-г бодит дадлагаар эзэмшсэн.",
      "Сургалтын хүрээнд хэд хэдэн бодит төсөл хийж гүйцэтгэсэн.",
    ],
  },
  {
    period: "2025",
    title: "Бодит төслүүд — Solo & багаар",
    org: "Linksy · Nulmis · Dragon Dance",
    points: [
      "Linksy social media платформыг ганцаараа full-stack хөгжүүлсэн.",
      "Nulmis чат платформын backend (Fastify, Socket.IO) дээр багаар ажилласан.",
      "Dragon Dance ресторан системийн API болон admin dashboard хийсэн.",
    ],
  },
  {
    period: "2025",
    title: "IBM сертификат (Coursera)",
    org: "IBM — Coursera",
    points: [
      "Програм хөгжүүлэлтийн чиглэлээр IBM-ийн онлайн сургалт төгсөж сертификат авсан.",
    ],
  },
];
