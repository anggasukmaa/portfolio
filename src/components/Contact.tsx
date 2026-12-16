"use client";
import { motion } from "framer-motion";
import { SplitHeading, Reveal } from "./Reveal";
import { profile } from "@/data/content";

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <p className="kicker">Contact</p>
        <SplitHeading className="h2 big" text="Let’s build something great together." />
        <Reveal>
          <p className="intro">Have a project in mind? Send me a message — I usually reply within a day.</p>
          <div className="hero-cta">
            <motion.a whileHover={{ y: -3 }} className="btn" href={`mailto:${profile.email}`}>Email me</motion.a>
            <motion.a whileHover={{ y: -3 }} className="btn btn-ghost" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</motion.a>
          </div>
          <p className="muted small">{profile.email} · {profile.location}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#">Back to top ↑</a>
      </div>
    </footer>
  );
}
