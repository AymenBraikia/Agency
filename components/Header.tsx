"use client";
import Image from "next/image";
import { useState } from "react";
import { contact, reviews } from "@/lib/content";

const links = [
  "Services",
  "Process",
  ...(reviews.length ? ["Reviews"] : []),
  "FAQ",
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-gold/15 bg-ink/85 backdrop-blur">
      <nav className="wrap flex h-20 items-center justify-between">
        <a href="#top">
          <Image
            src="/logo.png"
            alt="Corlane"
            width={142}
            height={37}
            preload
          />
        </a>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
        <div
          className={`absolute inset-x-0 top-20 flex flex-col items-center gap-6 bg-ink py-6 transition-all duration-300 md:visible md:static md:flex-row md:bg-transparent md:py-0 md:opacity-100 ${open ? "" : "invisible -translate-y-2 opacity-0 md:translate-y-0"}`}
        >
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-cream/70 transition hover:text-gold"
            >
              {l}
            </a>
          ))}
          <a
            href={contact.dm}
            target="_blank"
            rel="noreferrer"
            className="btn bg-gold-clr-ink"
          >
            Get a free demo
          </a>
        </div>
      </nav>
    </header>
  );
}
