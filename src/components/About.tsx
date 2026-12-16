"use client";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal, SplitHeading } from "./Reveal";
import { education, profile, services, stats } from "@/data/content";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{to > 1000 ? to : v}{suffix}</span>;
}

export function About() {
  // scroll-zoom reveal for the statement block
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 28]);

  return (
    <section id="about" className="section">
      <div className="container">
        <p className="kicker">About</p>
        <SplitHeading className="h2" text="Clean interfaces, thoughtful motion, solid engineering." />

        <motion.div ref={ref} className="statement" style={{ scale, borderRadius: radius }}>
          <p>{profile.about}</p>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <strong><Counter to={s.value} suffix={s.suffix} /></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="cols">
          <Reveal>
            <h3 className="h3">What I do</h3>
            <ul className="service-list">
              {services.map((s, i) => (
                <li key={s.title}>
                  <span className="num">0{i + 1}</span>
                  <div><h4>{s.title}</h4><p>{s.text}</p></div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="h3">Education</h3>
            {education.map((e) => (
              <div key={e.title} className="edu card">
                <span className="period">{e.period}</span>
                <h4>{e.title}</h4>
                <p>{e.school}</p>
                <p className="muted">{e.degree} · {e.place}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
