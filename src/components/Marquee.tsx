import { techStack } from "@/data/content";

export function Marquee() {
  const items = [...techStack, ...techStack];
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i} className="marquee-item" aria-hidden={i >= techStack.length}>
            {t}<i />
          </span>
        ))}
      </div>
    </div>
  );
}
