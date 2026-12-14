'use client';

import { useState } from 'react';
import styles from './page.module.css';

const COMPONENTS = [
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
];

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
      {/* ── Navbar ── */}
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.logo}>vex0</span>
          <nav className={styles.navLinks}>
            <a href="#components" className={styles.navLink}>Components</a>
            <a href="https://github.com/Flux0-Network/vex0" target="_blank" rel="noopener" className={styles.navLink}>GitHub</a>
          </nav>
          <a href="#components" className={styles.cta}>Get started</a>
        </div>
      </header>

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
              <div key={c.slug} className={styles.card}>
                <div className={styles.cardPreview} />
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
                  <div className={styles.cardActions}>
                    <code className={styles.addCmd}>npx vex0@latest add {c.slug}</code>
                    <CopyButton text={`npx vex0@latest add ${c.slug}`} />
                  </div>
                </div>
              </div>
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
          <span className={styles.footerText}>MIT License · Built by <a href="https://github.com/Prodbybezo" target="_blank" rel="noopener" className={styles.footerLink}>Prodbybezo</a></span>
        </div>
      </footer>
    </>
  );
}
