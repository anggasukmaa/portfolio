"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/data/content";

const links = [
  { href: "#about", label: "About" },
  { href: "#websites", label: "Websites" },
  { href: "#landing", label: "Landing pages" },
  { href: "#contact", label: "Contact" },
];

/** Navbar that morphs from a full-width bar into a compact floating pill on scroll. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="nav-wrap">
      <motion.nav
        className={`nav ${scrolled ? "is-pill" : ""}`}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Main"
      >
        <a href="#" className="brand" aria-label="Back to top">
          <span className="brand-dot" /> {profile.shortName}
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <div className="nav-right">
          <ThemeToggle />
          <a className="btn btn-sm" href="#contact">Let’s talk</a>
        </div>
      </motion.nav>
    </header>
  );
}
