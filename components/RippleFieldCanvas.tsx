"use client";

import { useEffect, useRef } from "react";

interface Ring {
  cx: number;
  cy: number;
  r: number;
  maxR: number;
  speed: number;
  alpha: number;
}

export function RippleFieldCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;

    const rings: Ring[] = Array.from({ length: 12 }, (_, i) => ({
      cx: i % 2 === 0 ? 0.72 : 0.24,
      cy: i % 2 === 0 ? 0.48 : 0.74,
      r: (i * 55) % 420,
      maxR: 380 + (i % 3) * 90,
      speed: 0.45 + (i % 4) * 0.14,
      alpha: 0.16,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const ring of rings) {
        ring.r += ring.speed;
        if (ring.r > ring.maxR) ring.r = 12;
        const progress = ring.r / ring.maxR;
        const opacity = (1 - progress) * ring.alpha;
        ctx.beginPath();
        ctx.arc(ring.cx * w, ring.cy * h, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle =
          ring.cx > 0.5
            ? `rgba(90, 228, 236, ${opacity})`
            : `rgba(223, 67, 83, ${opacity * 0.85})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="ripple-canvas" aria-hidden="true" />;
}
