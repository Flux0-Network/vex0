'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import './navbar.css';

type ThemePref = 'light' | 'dark' | 'system';

interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

interface NavbarProps {
  logo?: React.ReactNode;
  links?: NavLink[];
  cta?: { label: string; href: string };
}

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none" />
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
    const resolved = p === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : p;
    document.documentElement.setAttribute('data-theme', resolved);
  }

  return (
    <div className="vex0-theme-toggle" role="group" aria-label="Color scheme">
      <button className={`vex0-theme-btn${pref === 'light' ? ' active' : ''}`} onClick={() => apply('light')} aria-label="Light"><SunIcon /></button>
      <button className={`vex0-theme-btn${pref === 'dark' ? ' active' : ''}`} onClick={() => apply('dark')} aria-label="Dark"><MoonIcon /></button>
      <button className={`vex0-theme-btn${pref === 'system' ? ' active' : ''}`} onClick={() => apply('system')} aria-label="System"><SystemIcon /></button>
    </div>
  );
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

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header ref={headerRef} className={`vex0-navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="vex0-navbar-inner">
        <Link href="/" className="vex0-navbar-logo">
          {logo ?? <span className="vex0-navbar-wordmark">Logo</span>}
        </Link>

        {links.length > 0 && (
          <nav className="vex0-navbar-nav">
            {links.map(link =>
              link.external ? (
                <a key={link.href} href={link.href} target="_blank" rel="noopener" className="vex0-navbar-link">{link.label}</a>
              ) : (
                <Link key={link.href} href={link.href} className="vex0-navbar-link">{link.label}</Link>
              )
            )}
          </nav>
        )}

        <div className="vex0-navbar-right">
          <ThemeToggle />
          {cta && (
            <Link href={cta.href} className="vex0-navbar-cta">{cta.label}</Link>
          )}
          {links.length > 0 && (
            <button
              className="vex0-navbar-burger"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(o => !o)}
            >
              <svg width="17" height="9" viewBox="0 0 17 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="0" y1="1" x2="17" y2="1" />
                <line x1="0" y1="8" x2="17" y2="8" />
              </svg>
            </button>
          )}
        </div>

        {menuOpen && (
          <div className="vex0-navbar-mobile">
            {links.map(link =>
              link.external ? (
                <a key={link.href} href={link.href} target="_blank" rel="noopener" className="vex0-mobile-link" onClick={() => setMenuOpen(false)}>{link.label}</a>
              ) : (
                <Link key={link.href} href={link.href} className="vex0-mobile-link" onClick={() => setMenuOpen(false)}>{link.label}</Link>
              )
            )}
            {cta && (
              <div className="vex0-mobile-footer">
                <Link href={cta.href} className="vex0-mobile-cta" onClick={() => setMenuOpen(false)}>{cta.label}</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
