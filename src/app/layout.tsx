import type { Metadata } from "next";
import SkyLayer from "@/components/pixel/SkyLayer";
import { quicksand, silkscreen, pressStart2p, spaceMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Norman Enricko B. Bautista — Fullstack Developer",
  description:
    "Portfolio of Norman Enricko B. Bautista, a 4th-year BSIT student and fullstack developer shipping secure, production-ready web apps.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${silkscreen.variable} ${pressStart2p.variable} ${quicksand.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-sky-100 text-ink-800">
        <SkyLayer />
        {children}
      </body>
    </html>
  );
}
