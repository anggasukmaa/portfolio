"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { StarField } from "./StarField";
import { profile } from "@/data/content";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-8, 8]);
  const rotX = useTransform(sy, [-1, 1], [6, -6]);
  const glowX = useTransform(sx, [-1, 1], ["-8%", "8%"]);
  const glowY = useTransform(sy, [-1, 1], ["-8%", "8%"]);
  const tx = useTransform(sx, [-1, 1], [-14, 14]);

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const first = "Crafting calm,".split(" ");
  const second = "fast websites.".split(" ");

  return (
    <section ref={ref} className="hero" onMouseMove={onMove} aria-labelledby="hero-title">
      <StarField />
      <motion.div className="hero-glow" style={{ x: glowX, y: glowY }} aria-hidden />
      <div className="container hero-grid">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            <span className="pulse" /> Available for new projects
          </motion.p>
          <h1 id="hero-title" className="hero-title">
            {[...first, "|", ...second].map((w, i) =>
              w === "|" ? <br key={i} /> : (
                <span key={i} className="word-mask">
                  <motion.span
                    style={{ display: "inline-block" }}
                    className={i > 3 ? "grad" : undefined}
                    initial={{ y: "115%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.95, delay: 0.3 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {w}&nbsp;
                  </motion.span>
                </span>
              )
            )}
          </h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 0.8 }}>
            Hi, I’m <strong>{profile.shortName}</strong> — a {profile.role.toLowerCase()}. {profile.tagline}
          </motion.p>
          <motion.div className="hero-cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }}>
            <a className="btn" href="#websites">View my work</a>
            <a className="btn btn-ghost" href="#contact">Contact me</a>
          </motion.div>
        </div>

        <motion.div
          className="photo-wrap"
          style={{ rotateX: rotX, rotateY: rotY, x: tx }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="photo-ring" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt={`Portrait of ${profile.name}`} className="photo" width={409} height={610} />
          <div className="chip chip-a">React · Next.js</div>
          <div className="chip chip-b">Full-stack ready</div>
        </motion.div>
      </div>
      <div className="scroll-hint" aria-hidden><span /></div>
    </section>
  );
}
