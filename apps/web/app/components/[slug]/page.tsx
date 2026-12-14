'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

const COMPONENTS: Record<string, {
  name: string;
  description: string;
  install: string;
  tsxCode: string;
  cssCode: string;
  props: { name: string; type: string; default: string; desc: string }[];
  preview: React.ReactNode;
}> = {
  navbar: {
    name: 'Navbar',
    description: 'A sticky, responsive navigation bar with three-way theme toggle, desktop links, CTA button, and an animated mobile menu.',
    install: 'npx vex0@latest add navbar',
    tsxCode: `'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import './navbar.css';

interface NavLink { href: string; label: string; external?: boolean; }
interface NavbarProps {
  logo?: React.ReactNode;
  links?: NavLink[];
  cta?: { label: string; href: string };
}

export function Navbar({ logo, links = [], cta }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header ref={headerRef} className={\`vex0-navbar\${scrolled ? ' scrolled' : ''}\`}>
      <div className="vex0-navbar-inner">
        <Link href="/" className="vex0-navbar-logo">
          {logo ?? <span className="vex0-navbar-wordmark">Logo</span>}
        </Link>
        <nav className="vex0-navbar-nav">
          {links.map(link => (
            <Link key={link.href} href={link.href} className="vex0-navbar-link">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="vex0-navbar-right">
          {cta && <Link href={cta.href} className="vex0-navbar-cta">{cta.label}</Link>}
        </div>
      </div>
    </header>
  );
}`,
    cssCode: `.vex0-navbar {
  position: sticky; top: 0; z-index: 100;
  background: #fff; border-bottom: 1px solid transparent;
  transition: border-color 0.25s;
}
.vex0-navbar.scrolled { border-bottom-color: #e8e8e8; }
.vex0-navbar-inner {
  max-width: 1200px; margin-inline: auto; padding-inline: 24px;
  height: 62px; display: flex; align-items: center;
  justify-content: space-between; gap: 12px;
}
.vex0-navbar-cta {
  height: 32px; padding: 0 14px; border-radius: 9999px;
  border: 1px solid #d4d4d4; font-size: 0.82rem; font-weight: 500;
}`,
    props: [
      { name: 'logo', type: 'ReactNode', default: '"Logo"', desc: 'Custom logo element — an image, SVG, or any React node.' },
      { name: 'links', type: 'NavLink[]', default: '[]', desc: 'Nav links. Each needs href and label; external: true opens in new tab.' },
      { name: 'cta', type: '{ label, href }', default: '—', desc: 'Optional CTA pill button in the right section.' },
    ],
    preview: null,
  },
  'theme-toggle': {
    name: 'Theme Toggle',
    description: 'A three-way light / dark / system toggle pill that syncs with prefers-color-scheme.',
    install: 'npx vex0@latest add theme-toggle',
    tsxCode: `'use client';

import { useState, useEffect } from 'react';
import './theme-toggle.css';

type ThemePref = 'light' | 'dark' | 'system';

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
    <div className="vex0-theme-toggle" role="group" aria-label="Color scheme">
      <button className={\`vex0-theme-btn\${pref==='light'?' active':''}\`} onClick={()=>apply('light')}>☀️</button>
      <button className={\`vex0-theme-btn\${pref==='dark'?' active':''}\`} onClick={()=>apply('dark')}>🌙</button>
      <button className={\`vex0-theme-btn\${pref==='system'?' active':''}\`} onClick={()=>apply('system')}>⚙</button>
    </div>
  );
}`,
    cssCode: `.vex0-theme-toggle {
  display: flex; align-items: center; gap: 2px;
  background: #fff; border: 1px solid #d4d4d4;
  border-radius: 9999px; padding: 3px; box-sizing: border-box;
}
.vex0-theme-btn {
  width: 24px; height: 24px; border-radius: 9999px; border: none;
  background: transparent; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  color: rgba(0,0,0,0.38); transition: background 0.15s, color 0.15s;
}
.vex0-theme-btn.active { background: #ebebeb; color: #000; }`,
    props: [
      { name: '—', type: '—', default: '—', desc: 'No props. Reads and writes localStorage key "theme". Applies data-theme to <html>.' },
    ],
    preview: null,
  },
};

function NavbarPreview() {
  return (
    <div style={{ background: '#fff', borderBottom: '1px solid #e4e4e7', padding: '0 16px', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 10, border: '1px solid #e4e4e7' }}>
      <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: '-0.03em' }}>vex0</span>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: '#71717a', fontWeight: 500 }}>Docs</span>
        <span style={{ fontSize: 12, color: '#71717a', fontWeight: 500 }}>Components</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#000', border: '1px solid #d4d4d4', borderRadius: 999, padding: '3px 10px' }}>Get started</span>
      </div>
    </div>
  );
}

function TogglePreview() {
  const [active, setActive] = useState<'light'|'dark'|'system'>('light');
  const opts = [
    { k: 'light' as const, icon: '☀' },
    { k: 'dark' as const, icon: '🌙' },
    { k: 'system' as const, icon: '⚙' },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, background: '#fff', border: '1px solid #d4d4d4', borderRadius: 9999, padding: 3 }}>
      {opts.map(o => (
        <button key={o.k} onClick={() => setActive(o.k)} style={{ width: 28, height: 28, border: 'none', borderRadius: 999, cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', background: active === o.k ? '#ebebeb' : 'transparent', transition: 'background 0.15s' }}>{o.icon}</button>
      ))}
    </div>
  );
}

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button className={styles.copyBtn + (ok ? ' ' + styles.ok : '')} onClick={() => { navigator.clipboard.writeText(text).catch(() => {}); setOk(true); setTimeout(() => setOk(false), 1500); }}>
      {ok ? 'Copied!' : 'Copy'}
    </button>
  );
}

export default function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [tab, setTab] = useState<'preview'|'code'>('preview');
  const [file, setFile] = useState<'tsx'|'css'>('tsx');
  const comp = COMPONENTS[slug];

  if (!comp) {
    return (
      <div style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: 12 }}>Component not found</h1>
        <Link href="/" style={{ color: '#71717a', fontSize: 14 }}>← Back to home</Link>
      </div>
    );
  }

  const preview = slug === 'navbar' ? <NavbarPreview /> : <TogglePreview />;

  return (
    <div className={styles.root}>
      {/* nav */}
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.logo}>vex0</Link>
          <nav className={styles.navLinks}>
            <Link href="/#components" className={styles.navLink}>Components</Link>
            <a href="https://github.com/Flux0-Network/vex0" target="_blank" rel="noopener" className={styles.navLink}>GitHub</a>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {/* breadcrumb */}
        <div className={styles.bc}>
          <Link href="/" className={styles.bcLink}>Components</Link>
          <span className={styles.bcSep}>/</span>
          <span>{comp.name}</span>
        </div>

        <h1 className={styles.h1}>{comp.name}</h1>
        <p className={styles.desc}>{comp.description}</p>

        {/* install */}
        <div className={styles.install}>
          <code className={styles.installCode}>{comp.install}</code>
          <CopyBtn text={comp.install} />
        </div>

        {/* tabs */}
        <div className={styles.tabs}>
          <button className={styles.tab + (tab === 'preview' ? ' ' + styles.tabOn : '')} onClick={() => setTab('preview')}>Preview</button>
          <button className={styles.tab + (tab === 'code' ? ' ' + styles.tabOn : '')} onClick={() => setTab('code')}>Code</button>
        </div>

        {tab === 'preview' && (
          <div className={styles.previewBox}>
            <div className={styles.previewInner}>{preview}</div>
            <div className={styles.pvLines}>
              {[58,82,46,70,55,66].map((w,i) => <div key={i} className={styles.pvLine} style={{ width: `${w}%` }} />)}
            </div>
          </div>
        )}

        {tab === 'code' && (
          <div className={styles.codeBox}>
            <div className={styles.fileTabs}>
              <button className={styles.ftab + (file === 'tsx' ? ' ' + styles.ftabOn : '')} onClick={() => setFile('tsx')}>{slug}.tsx</button>
              <button className={styles.ftab + (file === 'css' ? ' ' + styles.ftabOn : '')} onClick={() => setFile('css')}>{slug}.css</button>
            </div>
            <div className={styles.codeWrap}>
              <CopyBtn text={file === 'tsx' ? comp.tsxCode : comp.cssCode} />
              <pre className={styles.pre}><code>{file === 'tsx' ? comp.tsxCode : comp.cssCode}</code></pre>
            </div>
          </div>
        )}

        {/* props */}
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
