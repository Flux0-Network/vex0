'use client';

import { useRef, useEffect } from 'react';
import './ascii-background.css';

type Variant = 'waves' | 'clouds' | 'rings';

interface AsciiBackgroundProps {
  /** Glyph ramp from dim → bright. */
  glyphs?: string;
  /** Animation field. */
  variant?: Variant;
  /** Glyph color (any CSS color). Defaults to the inherited text color. */
  color?: string;
  /** Cell height in px (8–32). Controls density. */
  size?: number;
  /** Animation speed multiplier. 0 holds a single frame. */
  speed?: number;
  /** Wave direction in degrees (waves variant). */
  angle?: number;
  /** Pointer brightens nearby glyphs. */
  interactive?: boolean;
  /** 0–1: fade the center so overlaid content stays readable. */
  clearing?: number;
  /** Layer opacity. */
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

// Cheap, deterministic value noise + fbm (no deps).
function hash(x: number, y: number, z: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return n - Math.floor(n);
}
function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}
function valueNoise(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = smooth(xf), v = smooth(yf), w = smooth(zf);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
  const x00 = lerp(c(0, 0, 0), c(1, 0, 0), u);
  const x10 = lerp(c(0, 1, 0), c(1, 1, 0), u);
  const x01 = lerp(c(0, 0, 1), c(1, 0, 1), u);
  const x11 = lerp(c(0, 1, 1), c(1, 1, 1), u);
  const y0 = lerp(x00, x10, v);
  const y1 = lerp(x01, x11, v);
  return lerp(y0, y1, w);
}
function fbm(x: number, y: number, z: number): number {
  let sum = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < 3; i++) {
    sum += amp * valueNoise(x * freq, y * freq, z * freq);
    freq *= 2;
    amp *= 0.5;
  }
  return sum / 0.875;
}

export function AsciiBackground({
  glyphs = ' .:-=+*#%@',
  variant = 'waves',
  color,
  size = 14,
  speed = 1,
  angle = -24,
  interactive = true,
  clearing = 0,
  opacity = 1,
  className = '',
  style,
  children,
}: AsciiBackgroundProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef<{ x: number; y: number; on: boolean }>({ x: 0, y: 0, on: false });

  useEffect(() => {
    const hostEl = hostRef.current;
    const canvasEl = canvasRef.current;
    if (!hostEl || !canvasEl) return;
    const context = canvasEl.getContext('2d');
    if (!context) return;
    const host: HTMLDivElement = hostEl;
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = context;

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: no-preference)') &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cellH = Math.max(8, Math.min(32, size));
    const cellW = cellH * 0.6;
    const ramp = glyphs.length > 0 ? glyphs : ' .:-=+*#%@';
    const rad = (angle * Math.PI) / 180;
    const ca = Math.cos(rad);
    const sa = Math.sin(rad);

    let W = 0, H = 0, cols = 0, rows = 0, dpr = 1;

    function resize() {
      const r = host.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      cols = Math.ceil(W / cellW) + 1;
      rows = Math.ceil(H / cellH) + 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.textBaseline = 'top';
      ctx.font = `${cellH}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    }

    function field(cx: number, cy: number, t: number): number {
      // normalized coords
      const nx = cx * cellW / cellH;
      const ny = cy;
      let v: number;
      if (variant === 'clouds') {
        v = fbm(nx * 0.08, ny * 0.08, t * 0.25);
      } else if (variant === 'rings') {
        const dx = cx - cols / 2;
        const dy = cy - rows / 2;
        const d = Math.sqrt(dx * dx + dy * dy);
        v = 0.5 + 0.5 * Math.sin(d * 0.35 - t * 2);
      } else {
        const proj = (nx * ca + ny * sa) * 0.28;
        const wobble = valueNoise(nx * 0.05, ny * 0.05, t * 0.2) * 1.4;
        v = 0.5 + 0.5 * Math.sin(proj - t * 1.6 + wobble);
      }
      if (interactive && pointer.current.on) {
        const px = pointer.current.x / cellW;
        const py = pointer.current.y / cellH;
        const dx = cx - px;
        const dy = cy - py;
        const d2 = dx * dx + dy * dy;
        v += Math.max(0, 1 - d2 / 120) * 0.6;
      }
      if (clearing > 0) {
        const dx = (cx - cols / 2) / (cols / 2);
        const dy = (cy - rows / 2) / (rows / 2);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const mask = Math.min(1, Math.max(0, (dist - (1 - clearing)) / Math.max(0.0001, clearing)));
        v *= mask;
      }
      return Math.max(0, Math.min(1, v));
    }

    function render(t: number) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = color || getComputedStyle(host).color || '#000';
      for (let cy = 0; cy < rows; cy++) {
        for (let cx = 0; cx < cols; cx++) {
          const v = field(cx, cy, t);
          const idx = Math.min(ramp.length - 1, Math.floor(v * ramp.length));
          const ch = ramp[idx];
          if (ch === ' ') continue;
          ctx.globalAlpha = 0.35 + v * 0.65;
          ctx.fillText(ch, cx * cellW, cy * cellH);
        }
      }
      ctx.globalAlpha = 1;
    }

    resize();

    let raf = 0;
    let last = 0;
    const frameMs = 1000 / 30;
    const start = performance.now();

    function loop(now: number) {
      raf = requestAnimationFrame(loop);
      if (now - last < frameMs) return;
      last = now;
      render(((now - start) / 1000) * speed);
    }

    if (reduce || speed === 0) {
      render(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce || speed === 0) render(0);
    });
    ro.observe(host);

    function onMove(e: PointerEvent) {
      const r = host.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top, on: true };
    }
    function onLeave() {
      pointer.current.on = false;
    }
    if (interactive) {
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (interactive) {
        host.removeEventListener('pointermove', onMove);
        host.removeEventListener('pointerleave', onLeave);
      }
    };
  }, [glyphs, variant, color, size, speed, angle, interactive, clearing]);

  return (
    <div
      ref={hostRef}
      className={`vex0-ascii${className ? ' ' + className : ''}`}
      style={{ ...style, ['--vex0-ascii-opacity' as string]: String(opacity) }}
    >
      <canvas ref={canvasRef} className="vex0-ascii-canvas" aria-hidden="true" />
      {children != null && <div className="vex0-ascii-content">{children}</div>}
    </div>
  );
}
