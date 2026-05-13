"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const sections = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#activities", label: "Activities" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: light)").matches
    ) {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-slate-950/70 border-b border-slate-800/60">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold text-lg">
          <span className="text-brand-400">GODFRED</span>{" "}
          <span className="text-slate-200">OKAI DARKO</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm">
          {sections.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="text-slate-300 hover:text-brand-300 transition-colors"
            >
              {s.label}
            </a>
          ))}
          <button
            onClick={() =>
              setTheme((t) => (t === "dark" ? "light" : "dark"))
            }
            className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-brand-400"
          >
            {theme === "dark" ? "Light" : "Dark"} mode
          </button>
        </div>
      </nav>
    </header>
  );
}