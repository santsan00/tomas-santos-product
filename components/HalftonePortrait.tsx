"use client";
import { useEffect, useRef } from "react";

/**
 * Figma: Home › "IMG" (2812:108) — a halftone shader over two blurred ellipses
 * (head + shoulders) with a "Retrato" placeholder label.
 * Rebuilt with Canvas 2D: dot size follows the brightness of the blurred shapes.
 * Swap `shapes` for a real photo later (sample its luminance instead).
 */
const DOT_STEP = 32; // px between dots in a row; rows are DOT_STEP/2 apart and staggered (as in Figma)
const MAX_R = 2.4;

type Ellipse = { cx: number; cy: number; rx: number; ry: number };

function brightness(x: number, y: number, shapes: Ellipse[]) {
  let b = 0;
  for (const s of shapes) {
    const d = Math.hypot((x - s.cx) / s.rx, (y - s.cy) / s.ry);
    b = Math.max(b, 1 - smooth(0.55, 1.35, d));
  }
  return b;
}
const smooth = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

export function HalftonePortrait({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let pointer = { x: -1e4, y: -1e4 };

    const draw = () => {
      const { width: w, height: h } = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // Shapes are placed relative to a 424px-high, right-aligned box as in Figma.
      const right = w;
      const shapes: Ellipse[] = [
        { cx: right - 252 - 117.5, cy: 72 + 102, rx: 117.5, ry: 102 },
        { cx: right - 196 - 173.5, cy: 220 + 119.5, rx: 173.5, ry: 119.5 },
      ];
      ctx.fillStyle = "#fff";
      for (let row = 0, y = DOT_STEP / 4; y < h; row++, y += DOT_STEP / 2) {
        const offset = row % 2 ? DOT_STEP / 2 : 0;
        for (let x = offset + DOT_STEP / 4; x < w; x += DOT_STEP) {
          let b = brightness(x, y, shapes);
          const near = Math.hypot(x - pointer.x, y - pointer.y);
          if (near < 60) b = Math.min(1, b + (1 - near / 60) * 0.6);
          const r = MAX_R * b;
          if (r < 0.3) continue;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      requestAnimationFrame(draw);
    };
    const onLeave = () => {
      pointer = { x: -1e4, y: -1e4 };
      requestAnimationFrame(draw);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    canvas.parentElement?.addEventListener("pointermove", onMove);
    canvas.parentElement?.addEventListener("pointerleave", onLeave);
    return () => {
      ro.disconnect();
      canvas.parentElement?.removeEventListener("pointermove", onMove);
      canvas.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
