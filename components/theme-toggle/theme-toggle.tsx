'use client';

import { useState, useEffect } from 'react';
import './theme-toggle.css';

type ThemePref = 'light' | 'dark' | 'system';

interface ThemeToggleProps {
  storageKey?: string;
}

export function ThemeToggle({ storageKey = 'theme' }: ThemeToggleProps) {
  const [pref, setPref] = useState<ThemePref>('system');

  useEffect(() => {
    const stored = (localStorage.getItem(storageKey) as ThemePref) || 'system';
    setPref(stored);
  }, [storageKey]);

  function apply(p: ThemePref) {
    setPref(p);
    localStorage.setItem(storageKey, p);
    const resolved = p === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : p;
    document.documentElement.setAttribute('data-theme', resolved);
  }

  return (
    <div className="vex0-theme-toggle" role="group" aria-label="Color scheme">
      <button className={`vex0-theme-btn${pref === 'light' ? ' active' : ''}`} onClick={() => apply('light')} aria-label="Light">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" />
          <line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      </button>
      <button className={`vex0-theme-btn${pref === 'dark' ? ' active' : ''}`} onClick={() => apply('dark')} aria-label="Dark">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>
      <button className={`vex0-theme-btn${pref === 'system' ? ' active' : ''}`} onClick={() => apply('system')} aria-label="System">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none" />
        </svg>
      </button>
    </div>
  );
}
