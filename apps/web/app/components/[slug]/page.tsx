'use client';

import { useState, use, useMemo } from 'react';
import Link from 'next/link';
import Prism from 'prismjs';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-tsx';
import SiteNavbar from '../../../components/SiteNavbar';
import styles from './page.module.css';

const COMPONENTS: Record<string, {
  name: string;
  description: string;
  install: string;
  tsxCode: string;
  cssCode: string;
  props: { name: string; type: string; default: string; desc: string }[];
}> = {
  'ascii-background': {
    name: 'ASCII Background',
    description: 'An animated field of ASCII characters on a canvas — waves, clouds or rings, pointer-reactive, with a center-clearing option so overlaid headings stay readable. Respects reduced motion.',
    install: 'npx vex0@latest add ascii-background',
    tsxCode: "'use client';\n\nimport { useRef, useEffect } from 'react';\nimport './ascii-background.css';\n\ntype Variant = 'waves' | 'clouds' | 'rings';\n\ninterface AsciiBackgroundProps {\n  /** Glyph ramp from dim \u2192 bright. */\n  glyphs?: string;\n  /** Animation field. */\n  variant?: Variant;\n  /** Glyph color (any CSS color). Defaults to the inherited text color. */\n  color?: string;\n  /** Cell height in px (8\u201332). Controls density. */\n  size?: number;\n  /** Animation speed multiplier. 0 holds a single frame. */\n  speed?: number;\n  /** Wave direction in degrees (waves variant). */\n  angle?: number;\n  /** Pointer brightens nearby glyphs. */\n  interactive?: boolean;\n  /** 0\u20131: fade the center so overlaid content stays readable. */\n  clearing?: number;\n  /** Layer opacity. */\n  opacity?: number;\n  className?: string;\n  style?: React.CSSProperties;\n  children?: React.ReactNode;\n}\n\n// Cheap, deterministic value noise + fbm (no deps).\nfunction hash(x: number, y: number, z: number): number {\n  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;\n  return n - Math.floor(n);\n}\nfunction smooth(t: number): number {\n  return t * t * (3 - 2 * t);\n}\nfunction valueNoise(x: number, y: number, z: number): number {\n  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);\n  const xf = x - xi, yf = y - yi, zf = z - zi;\n  const u = smooth(xf), v = smooth(yf), w = smooth(zf);\n  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;\n  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);\n  const x00 = lerp(c(0, 0, 0), c(1, 0, 0), u);\n  const x10 = lerp(c(0, 1, 0), c(1, 1, 0), u);\n  const x01 = lerp(c(0, 0, 1), c(1, 0, 1), u);\n  const x11 = lerp(c(0, 1, 1), c(1, 1, 1), u);\n  const y0 = lerp(x00, x10, v);\n  const y1 = lerp(x01, x11, v);\n  return lerp(y0, y1, w);\n}\nfunction fbm(x: number, y: number, z: number): number {\n  let sum = 0, amp = 0.5, freq = 1;\n  for (let i = 0; i < 3; i++) {\n    sum += amp * valueNoise(x * freq, y * freq, z * freq);\n    freq *= 2;\n    amp *= 0.5;\n  }\n  return sum / 0.875;\n}\n\nexport function AsciiBackground({\n  glyphs = ' .:-=+*#%@',\n  variant = 'waves',\n  color,\n  size = 14,\n  speed = 1,\n  angle = -24,\n  interactive = true,\n  clearing = 0,\n  opacity = 1,\n  className = '',\n  style,\n  children,\n}: AsciiBackgroundProps) {\n  const hostRef = useRef<HTMLDivElement>(null);\n  const canvasRef = useRef<HTMLCanvasElement>(null);\n  const pointer = useRef<{ x: number; y: number; on: boolean }>({ x: 0, y: 0, on: false });\n\n  useEffect(() => {\n    const hostEl = hostRef.current;\n    const canvasEl = canvasRef.current;\n    if (!hostEl || !canvasEl) return;\n    const context = canvasEl.getContext('2d');\n    if (!context) return;\n    const host: HTMLDivElement = hostEl;\n    const canvas: HTMLCanvasElement = canvasEl;\n    const ctx: CanvasRenderingContext2D = context;\n\n    const reduce =\n      typeof window !== 'undefined' &&\n      window.matchMedia?.('(prefers-color-scheme: no-preference)') &&\n      window.matchMedia('(prefers-reduced-motion: reduce)').matches;\n\n    const cellH = Math.max(8, Math.min(32, size));\n    const cellW = cellH * 0.6;\n    const ramp = glyphs.length > 0 ? glyphs : ' .:-=+*#%@';\n    const rad = (angle * Math.PI) / 180;\n    const ca = Math.cos(rad);\n    const sa = Math.sin(rad);\n\n    let W = 0, H = 0, cols = 0, rows = 0, dpr = 1;\n\n    function resize() {\n      const r = host.getBoundingClientRect();\n      W = Math.max(1, r.width);\n      H = Math.max(1, r.height);\n      dpr = Math.min(1.5, window.devicePixelRatio || 1);\n      canvas.width = Math.round(W * dpr);\n      canvas.height = Math.round(H * dpr);\n      cols = Math.ceil(W / cellW) + 1;\n      rows = Math.ceil(H / cellH) + 1;\n      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\n      ctx.textBaseline = 'top';\n      ctx.font = `${cellH}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;\n    }\n\n    function field(cx: number, cy: number, t: number): number {\n      // normalized coords\n      const nx = cx * cellW / cellH;\n      const ny = cy;\n      let v: number;\n      if (variant === 'clouds') {\n        v = fbm(nx * 0.08, ny * 0.08, t * 0.25);\n      } else if (variant === 'rings') {\n        const dx = cx - cols / 2;\n        const dy = cy - rows / 2;\n        const d = Math.sqrt(dx * dx + dy * dy);\n        v = 0.5 + 0.5 * Math.sin(d * 0.35 - t * 2);\n      } else {\n        const proj = (nx * ca + ny * sa) * 0.28;\n        const wobble = valueNoise(nx * 0.05, ny * 0.05, t * 0.2) * 1.4;\n        v = 0.5 + 0.5 * Math.sin(proj - t * 1.6 + wobble);\n      }\n      if (interactive && pointer.current.on) {\n        const px = pointer.current.x / cellW;\n        const py = pointer.current.y / cellH;\n        const dx = cx - px;\n        const dy = cy - py;\n        const d2 = dx * dx + dy * dy;\n        v += Math.max(0, 1 - d2 / 120) * 0.6;\n      }\n      if (clearing > 0) {\n        const dx = (cx - cols / 2) / (cols / 2);\n        const dy = (cy - rows / 2) / (rows / 2);\n        const dist = Math.sqrt(dx * dx + dy * dy);\n        const mask = Math.min(1, Math.max(0, (dist - (1 - clearing)) / Math.max(0.0001, clearing)));\n        v *= mask;\n      }\n      return Math.max(0, Math.min(1, v));\n    }\n\n    function render(t: number) {\n      ctx.clearRect(0, 0, W, H);\n      ctx.fillStyle = color || getComputedStyle(host).color || '#000';\n      for (let cy = 0; cy < rows; cy++) {\n        for (let cx = 0; cx < cols; cx++) {\n          const v = field(cx, cy, t);\n          const idx = Math.min(ramp.length - 1, Math.floor(v * ramp.length));\n          const ch = ramp[idx];\n          if (ch === ' ') continue;\n          ctx.globalAlpha = 0.35 + v * 0.65;\n          ctx.fillText(ch, cx * cellW, cy * cellH);\n        }\n      }\n      ctx.globalAlpha = 1;\n    }\n\n    resize();\n\n    let raf = 0;\n    let last = 0;\n    const frameMs = 1000 / 30;\n    const start = performance.now();\n\n    function loop(now: number) {\n      raf = requestAnimationFrame(loop);\n      if (now - last < frameMs) return;\n      last = now;\n      render(((now - start) / 1000) * speed);\n    }\n\n    if (reduce || speed === 0) {\n      render(0);\n    } else {\n      raf = requestAnimationFrame(loop);\n    }\n\n    const ro = new ResizeObserver(() => {\n      resize();\n      if (reduce || speed === 0) render(0);\n    });\n    ro.observe(host);\n\n    function onMove(e: PointerEvent) {\n      const r = host.getBoundingClientRect();\n      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top, on: true };\n    }\n    function onLeave() {\n      pointer.current.on = false;\n    }\n    if (interactive) {\n      host.addEventListener('pointermove', onMove);\n      host.addEventListener('pointerleave', onLeave);\n    }\n\n    return () => {\n      cancelAnimationFrame(raf);\n      ro.disconnect();\n      if (interactive) {\n        host.removeEventListener('pointermove', onMove);\n        host.removeEventListener('pointerleave', onLeave);\n      }\n    };\n  }, [glyphs, variant, color, size, speed, angle, interactive, clearing]);\n\n  return (\n    <div\n      ref={hostRef}\n      className={`vex0-ascii${className ? ' ' + className : ''}`}\n      style={{ ...style, ['--vex0-ascii-opacity' as string]: String(opacity) }}\n    >\n      <canvas ref={canvasRef} className=\"vex0-ascii-canvas\" aria-hidden=\"true\" />\n      {children != null && <div className=\"vex0-ascii-content\">{children}</div>}\n    </div>\n  );\n}\n",
    cssCode: "/* vex0 \u00b7 ascii-background */\n.vex0-ascii {\n  position: relative;\n  overflow: hidden;\n  color: inherit;\n}\n.vex0-ascii-canvas {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  display: block;\n  pointer-events: none;\n  opacity: var(--vex0-ascii-opacity, 1);\n  z-index: 0;\n}\n.vex0-ascii-content {\n  position: relative;\n  z-index: 1;\n}\n",
    props: [
      { name: "glyphs", type: "string", default: "' .:-=+*#%@'", desc: "Glyph ramp from dim to bright." },
      { name: "variant", type: "'waves' | 'clouds' | 'rings'", default: "'waves'", desc: "Animation field." },
      { name: "color", type: "string", default: "inherited", desc: "Glyph color; defaults to the inherited text color." },
      { name: "size", type: "number", default: "14", desc: "Cell height in px (8-32). Controls density." },
      { name: "speed", type: "number", default: "1", desc: "Animation speed. 0 holds a single frame." },
      { name: "angle", type: "number", default: "-24", desc: "Wave direction in degrees (waves variant)." },
      { name: "interactive", type: "boolean", default: "true", desc: "Pointer brightens nearby glyphs." },
      { name: "clearing", type: "number", default: "0", desc: "0-1: fade the center so overlaid content stays readable." },
      { name: "opacity", type: "number", default: "1", desc: "Layer opacity." },
    ],
  },
  navbar: {
    name: 'Navbar',
    description: 'A sticky, responsive navigation bar with three-way theme toggle, desktop links, CTA button, and an animated mobile menu — identical to what ships on flux0.dev.',
    install: 'npx vex0@latest add navbar',
    tsxCode: `'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import './navbar.css';

type ThemePref = 'light' | 'dark' | 'system';

const NAV_LINKS = [
  { href: '/docs',    label: 'Docs'    },
  { href: '/blog',    label: 'Blog'    },
  { href: '/pricing', label: 'Pricing' },
];

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <line x1="12" y1="2"  x2="12" y2="4"/>
      <line x1="12" y1="20" x2="12" y2="22"/>
      <line x1="4.22" y1="4.22"  x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="2" y1="12" x2="4" y2="12"/>
      <line x1="20" y1="12" x2="22" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>('system');

  useEffect(() => {
    const stored = (localStorage.getItem('theme') as ThemePref) || 'system';
    setPref(stored);
  }, []);

  function apply(p: ThemePref) {
    setPref(p);
    localStorage.setItem('theme', p);
    const effective = p === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      : p;
    document.documentElement.setAttribute('data-theme', effective);
  }

  return (
    <div className="vex0-toggle" role="group" aria-label="Color scheme">
      <button className={\`vex0-toggle-btn\${pref==='light'?' active':''}\`} onClick={()=>apply('light')}>
        <SunIcon/>
      </button>
      <button className={\`vex0-toggle-btn\${pref==='dark'?' active':''}\`} onClick={()=>apply('dark')}>
        <MoonIcon/>
      </button>
      <button className={\`vex0-toggle-btn\${pref==='system'?' active':''}\`} onClick={()=>apply('system')}>
        <SystemIcon/>
      </button>
    </div>
  );
}

interface NavLink { href: string; label: string; external?: boolean }
interface NavbarProps {
  logo?: React.ReactNode;
  links?: NavLink[];
  cta?: { label: string; href: string };
}

export function Navbar({ logo, links = NAV_LINKS, cta }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const fn = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={\`vex0-navbar\${scrolled?' vex0-navbar--scrolled':''}\`}>
      <div className="vex0-navbar-inner">
        <Link href="/" className="vex0-navbar-logo">
          {logo ?? <span className="vex0-navbar-wordmark">Logo</span>}
        </Link>
        <nav className="vex0-navbar-nav">
          {links.map(link =>
            link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener"
                className="vex0-navbar-link">{link.label}</a>
            ) : (
              <Link key={link.href} href={link.href} className="vex0-navbar-link">
                {link.label}
              </Link>
            )
          )}
        </nav>
        <div className="vex0-navbar-right">
          <ThemeToggle/>
          {cta && <Link href={cta.href} className="vex0-navbar-cta">{cta.label}</Link>}
          <button
            className="vex0-navbar-burger"
            onClick={()=>setMenuOpen(v=>!v)}
            aria-label={menuOpen?'Close':'Menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round">
                <line x1="1" y1="1" x2="13" y2="13"/>
                <line x1="13" y1="1" x2="1" y2="13"/>
              </svg>
            ) : (
              <svg width="17" height="9" viewBox="0 0 17 9" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round">
                <line x1="0" y1="1" x2="17" y2="1"/>
                <line x1="0" y1="8" x2="17" y2="8"/>
              </svg>
            )}
          </button>
        </div>
      </div>
      <div className={\`vex0-navbar-mobile\${menuOpen?' open':''}\`}
        aria-hidden={!menuOpen} role="dialog">
        <nav>
          {links.map(link => (
            <a key={link.href} href={link.href}
              className="vex0-mobile-link" onClick={()=>setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        {cta && (
          <div className="vex0-mobile-footer">
            <a href={cta.href} className="vex0-mobile-cta"
              onClick={()=>setMenuOpen(false)}>{cta.label}</a>
          </div>
        )}
      </div>
    </header>
  );
}`,
    cssCode: `.vex0-navbar {
  position: sticky; top: 0; z-index: 100;
  background: #fff; border-bottom: 1px solid transparent;
  transition: border-color 0.25s, background 0.25s;
}
.vex0-navbar--scrolled { border-bottom-color: #e8e8e8; }
.vex0-navbar-inner {
  max-width: 1280px; margin-inline: auto;
  padding-inline: clamp(1.25rem, 5vw, 2.5rem);
  height: 62px; display: flex; align-items: center;
  justify-content: space-between; gap: 12px;
}
.vex0-navbar-logo {
  display: flex; align-items: center; gap: 8px;
  text-decoration: none; flex-shrink: 0;
}
.vex0-navbar-wordmark {
  font-size: 1rem; font-weight: 800;
  letter-spacing: -0.04em; color: #000;
}
.vex0-navbar-nav {
  display: none; align-items: center; gap: 2px;
}
@media (min-width: 1024px) { .vex0-navbar-nav { display: flex; } }
.vex0-navbar-link {
  font-size: 0.84rem; font-weight: 500;
  color: rgba(0,0,0,0.45); text-decoration: none;
  padding: 6px 12px; border-radius: 9999px;
  transition: color 0.15s, background 0.15s;
}
.vex0-navbar-link:hover { color: #000; background: rgba(0,0,0,0.05); }
.vex0-navbar-right {
  display: flex; align-items: center; gap: 10px; flex-shrink: 0;
}
.vex0-navbar-cta {
  display: inline-flex; align-items: center; text-decoration: none;
  font-size: 0.82rem; font-weight: 500; color: #000;
  height: 32px; padding: 0 14px; border-radius: 9999px;
  border: 1px solid #d4d4d4; box-sizing: border-box;
  transition: border-color 0.15s, background 0.15s;
}
.vex0-navbar-cta:hover { border-color: #aaa; background: rgba(0,0,0,0.03); }
.vex0-navbar-burger {
  width: 32px; height: 32px; box-sizing: border-box;
  border-radius: 9999px; background: #f0f0f0;
  border: 1px solid #d4d4d4; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  color: #000; transition: background 0.15s, border-color 0.15s;
}
.vex0-navbar-burger:hover { background: #e8e8e8; border-color: #aaa; }
.vex0-navbar-mobile {
  position: absolute; top: calc(100% + 8px);
  right: calc(max(0px, (100% - 1280px) / 2) + clamp(1.25rem, 5vw, 2.5rem)); min-width: 200px;
  background: #2a2a2a; border-radius: 20px; padding: 6px 0;
  display: none; flex-direction: column;
  box-shadow: 0 8px 40px rgba(0,0,0,0.18);
  animation: vex0MenuIn 0.18s cubic-bezier(0.16,1,0.3,1) both;
  transform-origin: top right;
}
.vex0-navbar-mobile.open { display: flex; }
@keyframes vex0MenuIn {
  from { opacity: 0; transform: scale(0.95) translateY(-6px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
.vex0-mobile-link {
  display: block; padding: 14px 24px;
  font-size: 1.05rem; font-weight: 500;
  color: rgba(255,255,255,0.88); text-decoration: none;
  transition: background 0.12s;
}
.vex0-mobile-link:hover { background: rgba(255,255,255,0.08); }
.vex0-mobile-footer { margin: 4px 12px 10px; }
.vex0-mobile-cta {
  display: block; text-align: center; padding: 11px 24px;
  border-radius: 12px; background: rgba(255,255,255,0.1);
  color: #fff; font-size: 0.95rem; font-weight: 600;
  text-decoration: none; transition: background 0.12s;
}
.vex0-mobile-cta:hover { background: rgba(255,255,255,0.16); }
/* Dark mode */
[data-theme="dark"] .vex0-navbar { background: #0a0a0a; }
[data-theme="dark"] .vex0-navbar--scrolled { border-bottom-color: #1f1f1f; }
[data-theme="dark"] .vex0-navbar-wordmark { color: #f0f0f0; }
[data-theme="dark"] .vex0-navbar-link { color: rgba(255,255,255,0.4); }
[data-theme="dark"] .vex0-navbar-link:hover {
  color: #fff; background: rgba(255,255,255,0.07);
}
[data-theme="dark"] .vex0-navbar-cta {
  color: rgba(255,255,255,0.88); border-color: rgba(255,255,255,0.15);
}
[data-theme="dark"] .vex0-navbar-burger {
  background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.15); color: #fff;
}
/* Theme toggle */
.vex0-toggle {
  display: flex; align-items: center; gap: 2px;
  background: #fff; border: 1px solid #d4d4d4;
  border-radius: 9999px; padding: 3px; box-sizing: border-box;
}
[data-theme="dark"] .vex0-toggle {
  background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.15);
}
.vex0-toggle-btn {
  width: 24px; height: 24px; border-radius: 9999px; border: none;
  background: transparent; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  color: rgba(0,0,0,0.38); transition: background 0.15s, color 0.15s;
}
.vex0-toggle-btn.active { background: #ebebeb; color: #000; }
[data-theme="dark"] .vex0-toggle-btn { color: rgba(255,255,255,0.3); }
[data-theme="dark"] .vex0-toggle-btn.active {
  background: rgba(255,255,255,0.18); color: #fff;
}`,
    props: [
      { name: 'logo', type: 'ReactNode', default: '"Logo"', desc: 'Custom logo — an image, SVG, or any React node.' },
      { name: 'links', type: 'NavLink[]', default: 'NAV_LINKS', desc: 'Desktop nav links. Each needs href and label; external: true opens in new tab.' },
      { name: 'cta', type: '{ label, href }', default: '—', desc: 'Optional CTA pill button in the right section.' },
    ],
  },
  'theme-toggle': {
    name: 'Theme Toggle',
    description: 'A three-way light / dark / system toggle pill that syncs with prefers-color-scheme. The same pill used in the Navbar component.',
    install: 'npx vex0@latest add theme-toggle',
    tsxCode: `'use client';

import { useState, useEffect } from 'react';
import './theme-toggle.css';

type ThemePref = 'light' | 'dark' | 'system';

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <line x1="12" y1="2" x2="12" y2="4"/>
      <line x1="12" y1="20" x2="12" y2="22"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="2" y1="12" x2="4" y2="12"/>
      <line x1="20" y1="12" x2="22" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none"/>
    </svg>
  );
}

export function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>('system');

  useEffect(() => {
    const stored = (localStorage.getItem('theme') as ThemePref) || 'system';
    setPref(stored);
  }, []);

  function apply(p: ThemePref) {
    setPref(p);
    localStorage.setItem('theme', p);
    const resolved = p === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      : p;
    document.documentElement.setAttribute('data-theme', resolved);
  }

  return (
    <div className="vex0-toggle" role="group" aria-label="Color scheme">
      <button className={\`vex0-toggle-btn\${pref==='light'?' active':''}\`}
        onClick={()=>apply('light')} aria-label="Light">
        <SunIcon/>
      </button>
      <button className={\`vex0-toggle-btn\${pref==='dark'?' active':''}\`}
        onClick={()=>apply('dark')} aria-label="Dark">
        <MoonIcon/>
      </button>
      <button className={\`vex0-toggle-btn\${pref==='system'?' active':''}\`}
        onClick={()=>apply('system')} aria-label="System">
        <SystemIcon/>
      </button>
    </div>
  );
}`,
    cssCode: `.vex0-toggle {
  display: flex; align-items: center; gap: 2px;
  background: #fff; border: 1px solid #d4d4d4;
  border-radius: 9999px; padding: 3px; box-sizing: border-box;
}
[data-theme="dark"] .vex0-toggle {
  background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.15);
}
.vex0-toggle-btn {
  width: 24px; height: 24px; border-radius: 9999px; border: none;
  background: transparent; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  color: rgba(0,0,0,0.38); transition: background 0.15s, color 0.15s, box-shadow 0.15s;
}
.vex0-toggle-btn.active {
  background: #ebebeb; color: #000; box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.vex0-toggle-btn:not(.active):hover { color: rgba(0,0,0,0.65); }
[data-theme="dark"] .vex0-toggle-btn { color: rgba(255,255,255,0.3); }
[data-theme="dark"] .vex0-toggle-btn.active {
  background: rgba(255,255,255,0.18); color: #fff; box-shadow: none;
}`,
    props: [
      { name: '—', type: '—', default: '—', desc: 'No props. Reads and writes localStorage key "theme". Applies data-theme to <html>.' },
    ],
  },
  button: {
    name: 'Button',
    description: 'A flexible, accessible button with 5 variants, 3 sizes, loading state, full-width mode, and built-in dark mode support.',
    install: 'npx vex0@latest add button',
    tsxCode: `'use client';

import React from 'react';
import './button.css';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'vex0-btn',
        \`vex0-btn--\${variant}\`,
        \`vex0-btn--\${size}\`,
        fullWidth ? 'vex0-btn--full' : '',
        className,
      ].filter(Boolean).join(' ')}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && <span className="vex0-btn-spinner" aria-hidden="true" />}
      <span className={loading ? 'vex0-btn-label--loading' : ''}>{children}</span>
    </button>
  );
}`,
    cssCode: `/* vex0 · button */
.vex0-btn {
  display: inline-flex; align-items: center; justify-content: center;
  gap: 6px; font-family: inherit; font-weight: 600;
  border-radius: 9999px; border: none; cursor: pointer;
  outline: none; white-space: nowrap; user-select: none; box-sizing: border-box;
  transition: background 0.15s, color 0.15s, border-color 0.15s, transform 0.1s;
}
.vex0-btn--full { width: 100%; }
.vex0-btn:active:not(:disabled) { transform: scale(0.97); }
.vex0-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.vex0-btn--sm { font-size: 11px; height: 28px; padding: 0 12px; }
.vex0-btn--md { font-size: 13px; height: 36px; padding: 0 18px; }
.vex0-btn--lg { font-size: 15px; height: 44px; padding: 0 24px; }

.vex0-btn--primary { background: #000; color: #fff; }
.vex0-btn--primary:hover:not(:disabled) { background: #222; }
[data-theme="dark"] .vex0-btn--primary { background: #fff; color: #000; }
[data-theme="dark"] .vex0-btn--primary:hover:not(:disabled) { background: #e4e4e7; }

.vex0-btn--secondary { background: #f4f4f5; color: #000; }
.vex0-btn--secondary:hover:not(:disabled) { background: #e4e4e7; }
[data-theme="dark"] .vex0-btn--secondary { background: rgba(255,255,255,0.08); color: #fff; }
[data-theme="dark"] .vex0-btn--secondary:hover:not(:disabled) { background: rgba(255,255,255,0.12); }

.vex0-btn--ghost { background: transparent; color: #000; }
.vex0-btn--ghost:hover:not(:disabled) { background: #f4f4f5; }
[data-theme="dark"] .vex0-btn--ghost { color: #fff; }
[data-theme="dark"] .vex0-btn--ghost:hover:not(:disabled) { background: rgba(255,255,255,0.08); }

.vex0-btn--outline { background: transparent; color: #000; border: 1.5px solid #d4d4d4; }
.vex0-btn--outline:hover:not(:disabled) { border-color: #a1a1aa; }
[data-theme="dark"] .vex0-btn--outline { color: #fff; border-color: rgba(255,255,255,0.18); }
[data-theme="dark"] .vex0-btn--outline:hover:not(:disabled) { border-color: rgba(255,255,255,0.4); }

.vex0-btn--destructive { background: #ef4444; color: #fff; }
.vex0-btn--destructive:hover:not(:disabled) { background: #dc2626; }

.vex0-btn-spinner {
  width: 13px; height: 13px;
  border: 2px solid currentColor; border-top-color: transparent;
  border-radius: 50%; animation: vex0-btn-spin 0.65s linear infinite; flex-shrink: 0;
}
.vex0-btn-label--loading { opacity: 0.65; }
@keyframes vex0-btn-spin { to { transform: rotate(360deg); } }`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive'", default: "'primary'", desc: 'Visual style of the button.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Height and font size.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Shows a spinner and disables the button.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretches button to fill its container.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables the button.' },
    ],
  },
};

function Sun() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}
function Moon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}
function Sys() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function NavbarPreview() {
  return (
    <div style={{ background: '#fff', border: '1px solid #e4e4e7', borderRadius: 10, padding: '0 14px', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', boxSizing: 'border-box' }}>
      <span style={{ fontWeight: 800, fontSize: 14, letterSpacing: '-0.04em', color: '#000' }}>Logo</span>
      <div style={{ display: 'flex', gap: 0, alignItems: 'center' }}>
        {['Docs','Blog','Pricing'].map(l => (
          <span key={l} style={{ fontSize: 11, color: 'rgba(0,0,0,0.45)', fontWeight: 500, padding: '5px 10px', borderRadius: 999 }}>{l}</span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 2, background: '#fff', border: '1px solid #d4d4d4', borderRadius: 999, padding: 2 }}>
          {[<Sun key="s"/>, <Moon key="m"/>, <Sys key="sy"/>].map((ic, i) => (
            <span key={i} style={{ width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999, background: i===0?'#ebebeb':'transparent', color: i===0?'#000':'rgba(0,0,0,0.38)' }}>{ic}</span>
          ))}
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, color: '#000', border: '1px solid #d4d4d4', borderRadius: 999, padding: '3px 10px' }}>Get started</span>
      </div>
    </div>
  );
}

function TogglePreview() {
  const [active, setActive] = useState(0);
  const icons = [<Sun key="s"/>, <Moon key="m"/>, <Sys key="sy"/>];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, background: '#fff', border: '1px solid #d4d4d4', borderRadius: 999, padding: 3 }}>
      {icons.map((icon, i) => (
        <button key={i} onClick={() => setActive(i)} style={{ width: 28, height: 28, border: 'none', borderRadius: 999, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', background: active === i ? '#ebebeb' : 'transparent', color: active === i ? '#000' : 'rgba(0,0,0,0.38)', transition: 'background 0.15s, color 0.15s' }}>{icon}</button>
      ))}
    </div>
  );
}

function CopyBtn({ text, inline }: { text: string; inline?: boolean }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      className={styles.copyBtn + (ok ? ' ' + styles.ok : '') + (inline ? ' ' + styles.copyInline : '')}
      onClick={() => { navigator.clipboard.writeText(text).catch(() => {}); setOk(true); setTimeout(() => setOk(false), 1500); }}
    >
      {ok ? 'Copied!' : 'Copy'}
    </button>
  );
}

function CodeBlock({ code, lang }: { code: string; lang: 'tsx' | 'css' }) {
  const html = useMemo(() => Prism.highlight(code, Prism.languages[lang], lang), [code, lang]);

  return (
    <pre className={styles.pre}>
      <code className={`language-${lang}`} dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  );
}

export default function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [tab, setTab] = useState<'preview'|'code'>('preview');
  const [file, setFile] = useState<'tsx'|'css'>('tsx');
  const comp = COMPONENTS[slug];

  if (!comp) {
    return (
      <>
        <SiteNavbar />
        <div style={{ padding: '80px 24px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 12 }}>Component not found</h1>
          <Link href="/" style={{ color: '#71717a', fontSize: 14 }}>← Back to home</Link>
        </div>
      </>
    );
  }

  const currentCode = file === 'tsx' ? comp.tsxCode : comp.cssCode;
  const currentLang = file;
  const preview = slug === 'navbar' ? <NavbarPreview /> : <TogglePreview />;

  return (
    <div className={styles.root}>
      <SiteNavbar />

      <main className={styles.main}>
        <div className={styles.bc}>
          <Link href="/" className={styles.bcLink}>Components</Link>
          <span className={styles.bcSep}>/</span>
          <span>{comp.name}</span>
        </div>

        <h1 className={styles.h1}>{comp.name}</h1>
        <p className={styles.desc}>{comp.description}</p>

        <div className={styles.install}>
          <code className={styles.installCode}>{comp.install}</code>
          <CopyBtn text={comp.install} />
        </div>

        <div className={styles.tabs}>
          <button className={styles.tab + (tab === 'preview' ? ' ' + styles.tabOn : '')} onClick={() => setTab('preview')}>Preview</button>
          <button className={styles.tab + (tab === 'code' ? ' ' + styles.tabOn : '')} onClick={() => setTab('code')}>Code</button>
        </div>

        {tab === 'preview' && (
          <div className={styles.previewBox}>
            <iframe
              src={`/components/${slug}/preview`}
              title={`${comp.name} preview`}
              className={styles.previewFrame}
              scrolling="no"
            />
          </div>
        )}

        {tab === 'code' && (
          <div className={styles.codeBox}>
            <div className={styles.fileTabs}>
              <button className={styles.ftab + (file === 'tsx' ? ' ' + styles.ftabOn : '')} onClick={() => setFile('tsx')}>{slug}.tsx</button>
              <button className={styles.ftab + (file === 'css' ? ' ' + styles.ftabOn : '')} onClick={() => setFile('css')}>{slug}.css</button>
              <div style={{ flex: 1 }} />
              <CopyBtn text={currentCode} inline />
            </div>
            <div className={styles.codeWrap}>
              <CodeBlock code={currentCode} lang={currentLang} />
            </div>
          </div>
        )}

        <h2 className={styles.h2}>Props</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
            <tbody>
              {comp.props.map(p => (
                <tr key={p.name}>
                  <td><code className={styles.mono}>{p.name}</code></td>
                  <td><code className={styles.type}>{p.type}</code></td>
                  <td><code className={styles.mono}>{p.default}</code></td>
                  <td className={styles.pdesc}>{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
