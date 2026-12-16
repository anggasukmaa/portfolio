"use client";
import { useEffect, useRef } from "react";

/** Lightweight canvas star/dot field that drifts and reacts to the mouse. */
export function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    const mouse = { x: -9999, y: -9999 };
    type S = { x: number; y: number; r: number; vx: number; vy: number; a: number; p: number };
    let stars: S[] = [];

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(140, Math.floor((w * h) / 9000));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12,
        a: Math.random() * 0.6 + 0.2, p: Math.random() * Math.PI * 2,
      }));
    };

    const color = () => getComputedStyle(document.documentElement).getPropertyValue("--star").trim() || "255,255,255";

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const c = color();
      for (const s of stars) {
        if (!reduce) {
          s.x += s.vx; s.y += s.vy;
          if (s.x < 0) s.x = w; if (s.x > w) s.x = 0;
          if (s.y < 0) s.y = h; if (s.y > h) s.y = 0;
        }
        const dx = s.x - mouse.x, dy = s.y - mouse.y, d = Math.hypot(dx, dy);
        let ox = 0, oy = 0;
        if (d < 140) { const f = (140 - d) / 140; ox = (dx / d) * f * 22; oy = (dy / d) * f * 22; }
        const tw = reduce ? 1 : 0.65 + 0.35 * Math.sin(t / 900 + s.p);
        ctx.beginPath();
        ctx.arc(s.x + ox, s.y + oy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c},${s.a * tw})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const move = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    resize(); raf = requestAnimationFrame(draw);
    addEventListener("resize", resize); addEventListener("mousemove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("mousemove", move); };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden />;
}
