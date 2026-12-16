"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal, SplitHeading } from "./Reveal";
import type { Project } from "@/data/content";

const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");
// Live preview image generated from the public URL. Falls back to a gradient if it fails.
const shot = (u: string) => `https://image.thum.io/get/width/900/crop/620/noanimate/${u}`;

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [failed, setFailed] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current!;
    el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <a ref={ref} href={p.url} target="_blank" rel="noopener noreferrer" className="pcard"
         onMouseMove={onMove} onMouseLeave={onLeave} aria-label={`${p.name} — open ${host(p.url)} in a new tab`}>
        <div className="pshot">
          {failed ? (
            <div className="pfallback"><span>{host(p.url)}</span></div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shot(p.url)} alt={`Preview of ${p.name}`} loading="lazy" onError={() => setFailed(true)} />
          )}
          {p.fullstack && <span className="badge-fs">Full-stack</span>}
        </div>
        <div className="pbody">
          <div className="ptop">
            <h3>{p.name}</h3>
            <span className="arrow" aria-hidden>↗</span>
          </div>
          <p>{p.description}</p>
          <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </a>
    </motion.div>
  );
}

export function Projects({ id, kicker, title, items, intro }: {
  id: string; kicker: string; title: string; items: Project[]; intro?: string;
}) {
  return (
    <section id={id} className="section">
      <div className="container">
        <p className="kicker">{kicker}</p>
        <SplitHeading className="h2" text={title} />
        {intro && <Reveal><p className="intro">{intro}</p></Reveal>}
        <div className="pgrid">
          {items.map((p, i) => <Card key={p.url} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
