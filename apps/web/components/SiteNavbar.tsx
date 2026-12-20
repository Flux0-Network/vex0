'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AccountButton from './AccountButton';
import './SiteNavbar.css';

type ThemePref = 'light' | 'dark' | 'system';

const NAV_LINKS = [
  { href: '/#components', label: 'Components' },
  { href: 'https://github.com/Flux0-Network/vex0', label: 'GitHub', external: true },
];

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2"  x2="12" y2="4"  />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="4.22" y1="4.22"  x2="5.64" y2="5.64"  />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="2"  y1="12" x2="4"  y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>('light');

  useEffect(() => {
    const stored = (localStorage.getItem('vex0-theme') as ThemePref) || 'light';
    setPref(stored);
  }, []);

  function apply(p: ThemePref) {
    setPref(p);
    localStorage.setItem('vex0-theme', p);
    const effective =
      p === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        : p;
    document.documentElement.setAttribute('data-theme', effective);
  }

  return (
    <div className="site-header-toggle" role="group" aria-label="Color scheme">
      <button className={`site-header-toggle-btn${pref === 'light'  ? ' active' : ''}`}
        onClick={() => apply('light')}  aria-label="Light">
        <SunIcon />
      </button>
      <button className={`site-header-toggle-btn${pref === 'dark'   ? ' active' : ''}`}
        onClick={() => apply('dark')}   aria-label="Dark">
        <MoonIcon />
      </button>
      <button className={`site-header-toggle-btn${pref === 'system' ? ' active' : ''}`}
        onClick={() => apply('system')} aria-label="System">
        <SystemIcon />
      </button>
    </div>
  );
}

export default function SiteNavbar() {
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
    <header ref={headerRef} className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="site-header-inner">

        {/* Logo */}
        <Link href="/" className="site-header-logo" aria-label="vex0 — Home">
          <span className="site-header-wordmark">vex0</span>
        </Link>

        {/* Desktop nav */}
        <nav className="site-header-nav" aria-label="Primary">
          {NAV_LINKS.map(link =>
            link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener"
                className="site-header-link">
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className="site-header-link">
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Right */}
        <div className="site-header-right">
          <ThemeToggle />
          <a href="/#components" className="site-header-cta">Get started</a>
          <AccountButton />
          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
            className="site-header-burger"
          >
            {menuOpen ? (
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round">
                <line x1="1" y1="1" x2="13" y2="13" />
                <line x1="13" y1="1" x2="1" y2="13" />
              </svg>
            ) : (
              <svg width="17" height="9" viewBox="0 0 17 9" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round">
                <line x1="0" y1="1" x2="17" y2="1" />
                <line x1="0" y1="8" x2="17" y2="8" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Floating mobile menu */}
      <div
        className={`site-header-mobile${menuOpen ? ' site-header-mobile--open' : ''}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-label="Navigation"
      >
        <nav>
          {NAV_LINKS.map(link =>
            link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener"
                className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ) : (
              <a key={link.href} href={link.href}
                className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            )
          )}
        </nav>
        <div className="mobile-nav-footer">
          <a href="/login" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
            Anmelden
          </a>
          <a href="/#components" className="mobile-nav-cta" onClick={() => setMenuOpen(false)}>
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
