"use client";
import { Reveal, SplitHeading } from "./Reveal";

const steps = [
  ["UI / UX design", "Wireframes to polished interface"],
  ["Front end", "React & Next.js, responsive and animated"],
  ["Back end", "Node.js logic, data and auth"],
  ["Payments", "Payment gateway wired up through its API"],
  ["Deploy", "Shipped and monitored on the web"],
];

export function Fullstack() {
  return (
    <section className="section">
      <div className="container">
        <p className="kicker">Beyond the front end</p>
        <SplitHeading className="h2" text="From first sketch to a working payment flow." />
        <Reveal>
          <p className="intro">
            Front end is my craft, but several projects — like MAZ Global Travel — were delivered end to end.
          </p>
        </Reveal>
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <li><span className="num">0{i + 1}</span><h4>{t}</h4><p>{d}</p></li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
