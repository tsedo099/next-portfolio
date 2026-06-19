import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

const display = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Сэвжид Цэрэндондов — Junior Full-Stack Developer",
  description:
    "Сэвжид Цэрэндондов — Junior Full-Stack хөгжүүлэгчийн портфолио. React, Next.js, Node.js, TypeScript ашиглан full-stack вэб аппликейшн бүтээдэг.",
  openGraph: {
    title: "Сэвжид Цэрэндондов — Junior Full-Stack Developer",
    description: "React, Next.js, Node.js ашиглан full-stack вэб аппликейшн бүтээдэг junior developer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mn" className={`${inter.variable} ${display.variable}`}>
      <body>
        <div className="aurora" aria-hidden />
        <div className="grid-overlay" aria-hidden />
        <div className="noise" aria-hidden />
        {children}
      </body>
    </html>
  );
}
