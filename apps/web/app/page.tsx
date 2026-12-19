'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteNavbar from '../components/SiteNavbar';
import { AsciiBackground } from '../components/AsciiBackground';
import styles from './page.module.css';

const COMPONENTS = [
  {
    name: 'ASCII Background',
    slug: 'ascii-background',
    description: 'Animated ASCII character background — waves, clouds or rings, pointer-reactive.',
    tags: ['background', 'canvas'],
  },
  {
    name: 'Navbar',
    slug: 'navbar',
    description: 'Sticky nav with theme toggle, links, CTA, and an animated mobile menu.',
    tags: ['layout', 'navigation'],
  },
  {
    name: 'Theme Toggle',
    slug: 'theme-toggle',
    description: 'Three-way light / dark / system toggle pill that syncs with prefers-color-scheme.',
    tags: ['ui', 'theme'],
  },
  {
    name: 'Button',
    slug: 'button',
    description: 'Flexible button with 5 variants, 3 sizes, loading state, and dark mode support.',
    tags: ['ui', 'input'],
  },
];

function AsciiCardPreview() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#0a0a0a', color: '#dcdcdc' }}>
      <AsciiBackground variant="waves" size={11} speed={1} style={{ position: 'absolute', inset: 0 }} />
    </div>
  );
}

function NavbarPreview() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 5 }}>
      {/* Navbar bar */}
      <div style={{ background: '#fff', border: '1px solid #e4e4e7', borderRadius: 8, padding: '0 10px', height: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxSizing: 'border-box' }}>
        <span style={{ fontWeight: 800, fontSize: 11, letterSpacing: '-0.04em', color: '#000' }}>Logo</span>
        <div style={{ display: 'flex' }}>
          {['Docs','Blog'].map(l => <span key={l} style={{ fontSize: 9, color: 'rgba(0,0,0,0.4)', fontWeight: 500, padding: '2px 5px' }}>{l}</span>)}
        </div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 1, background: '#fff', border: '1px solid #d4d4d4', borderRadius: 999, padding: 2 }}>
            {[<Sun key="s"/>, <Moon key="m"/>, <Sys key="sy"/>].map((ic, i) => (
              <span key={i} style={{ width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999, background: i===0?'#ebebeb':'transparent', color: i===0?'#000':'rgba(0,0,0,0.38)' }}>{ic}</span>
            ))}
          </div>
          {/* hamburger */}
          <div style={{ width: 22, height: 22, borderRadius: 999, background: '#f0f0f0', border: '1px solid #d4d4d4', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>
            <svg width="10" height="6" viewBox="0 0 17 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="0" y1="1" x2="17" y2="1"/><line x1="0" y1="8" x2="17" y2="8"/>
            </svg>
          </div>
        </div>
      </div>
      {/* Dropdown card (open state) */}
      <div style={{ alignSelf: 'flex-end', background: '#2a2a2a', borderRadius: 12, overflow: 'hidden', minWidth: 110, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
        {['Components', 'GitHub'].map(l => (
          <div key={l} style={{ padding: '8px 14px', fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.88)' }}>{l}</div>
        ))}
        <div style={{ margin: '2px 8px 7px', background: 'rgba(255,255,255,0.12)', borderRadius: 8, padding: '5px 12px', fontSize: 9.5, fontWeight: 600, color: '#fff', textAlign: 'center' }}>Get started</div>
      </div>
    </div>
  );
}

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

function ButtonPreview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', width: '100%' }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{ height: 34, padding: '0 16px', background: '#000', color: '#fff', borderRadius: 9999, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center' }}>Primary</div>
        <div style={{ height: 34, padding: '0 16px', background: '#f4f4f5', color: '#000', borderRadius: 9999, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center' }}>Secondary</div>
        <div style={{ height: 34, padding: '0 16px', background: '#ef4444', color: '#fff', borderRadius: 9999, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center' }}>Danger</div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{ height: 34, padding: '0 16px', background: 'transparent', color: '#000', borderRadius: 9999, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', border: '1.5px solid #d4d4d4' }}>Outline</div>
        <div style={{ height: 34, padding: '0 16px', background: 'transparent', color: '#000', borderRadius: 9999, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center' }}>Ghost</div>
        <div style={{ height: 26, padding: '0 12px', background: '#000', color: '#fff', borderRadius: 9999, fontSize: 10, fontWeight: 600, display: 'flex', alignItems: 'center' }}>Small</div>
        <div style={{ height: 42, padding: '0 20px', background: '#000', color: '#fff', borderRadius: 9999, fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center' }}>Large</div>
      </div>
    </div>
  );
}

function TogglePreview() {
  const [a, setA] = useState<0|1|2>(0);
  const icons = [<Sun key="s"/>, <Moon key="m"/>, <Sys key="sy"/>];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, background: '#fff', border: '1px solid #d4d4d4', borderRadius: 999, padding: 3 }}>
      {icons.map((icon, i) => (
        <button key={i} onClick={() => setA(i as 0|1|2)} style={{ width: 26, height: 26, border: 'none', borderRadius: 999, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', background: a === i ? '#ebebeb' : 'transparent', color: a === i ? '#000' : 'rgba(0,0,0,0.38)', transition: 'background 0.15s, color 0.15s' }}>
          {icon}
        </button>
      ))}
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className={styles.copyBtn + (copied ? ' ' + styles.copied : '')}
      onClick={() => {
        navigator.clipboard.writeText(text).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

export default function Home() {
  return (
    <>
      <SiteNavbar />

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.badge}>Open Source · MIT</div>
          <h1 className={styles.h1}>
            Components for<br />your Next.js app.
          </h1>
          <p className={styles.lead}>
            Copy-paste ready. Install in seconds with the CLI.<br />
            No config, no wrapping providers — just drop it in.
          </p>
          <div className={styles.install}>
            <code className={styles.installCode}>npx vex0@latest add navbar</code>
            <CopyButton text="npx vex0@latest add navbar" />
          </div>
        </div>
      </section>

      {/* ── Components ── */}
      <section className={styles.section} id="components">
        <div className={styles.sectionInner}>
          <h2 className={styles.h2}>Components</h2>
          <div className={styles.grid}>
            {COMPONENTS.map((c) => (
              <Link key={c.slug} href={`/components/${c.slug}`} className={styles.card}>
                <div className={styles.cardPreview}>
                  {c.slug === 'ascii-background' ? <AsciiCardPreview /> : c.slug === 'navbar' ? <NavbarPreview /> : c.slug === 'button' ? <ButtonPreview /> : <TogglePreview />}
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardName}>{c.name}</span>
                    <div className={styles.tags}>
                      {c.tags.map((t) => (
                        <span key={t} className={styles.tag}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <p className={styles.cardDesc}>{c.description}</p>
                  <div className={styles.cardActions} onClick={(e) => e.preventDefault()}>
                    <code className={styles.addCmd}>npx vex0@latest add {c.slug}</code>
                    <CopyButton text={`npx vex0@latest add ${c.slug}`} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className={styles.howSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.h2}>How it works</h2>
          <div className={styles.steps}>
            {[
              { n: '01', title: 'Pick a component', body: 'Browse the list and find what you need.' },
              { n: '02', title: 'Run the CLI', body: 'npx vex0@latest add <component> copies the files into your project.' },
              { n: '03', title: 'Make it yours', body: 'The code lives in your repo. Edit freely.' },
            ].map((s) => (
              <div key={s.n} className={styles.step}>
                <span className={styles.stepN}>{s.n}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepBody}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <div className={styles.sectionInner}>
          <span className={styles.footerLogo}>vex0</span>
          <span className={styles.footerText}>MIT License · Built by <a href="https://flux0.dev" target="_blank" rel="noopener" className={styles.footerLink}>Flux0 Network</a></span>
        </div>
      </footer>
    </>
  );
}
