'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import DiscordAvatar from './DiscordAvatar';

interface Me {
  id: string;
  username: string;
  global_name?: string;
  avatar: string | null;
}

export default function AccountButton() {
  const [me, setMe] = useState<Me | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/me', { credentials: 'include' })
      .then(r => (r.ok ? r.json() : null))
      .then((d: Me | null) => { if (d && d.id) setMe(d); })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!open) return;
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, [open]);

  // Before we know, render nothing to avoid a flash of the wrong state
  if (!loaded) return null;

  if (!me) {
    return <Link href="/login" className="site-header-account">Anmelden</Link>;
  }

  const name = me.global_name || me.username || 'Account';

  return (
    <div className="site-header-account-wrap" ref={ref}>
      <button
        className="site-header-account-btn"
        onClick={() => setOpen(v => !v)}
        aria-label="Account"
        aria-expanded={open}
      >
        <span className="site-header-account-avatar">
          <DiscordAvatar id={me.id} avatar={me.avatar} username={name} size={56}
            style={{ width: '100%', height: '100%', fontSize: '0.78rem' }} />
        </span>
      </button>
      {open && (
        <div className="site-header-account-menu" role="menu">
          <div className="site-header-account-name">{name}</div>
          <a href="/api/logout" className="site-header-account-logout" role="menuitem">Abmelden</a>
        </div>
      )}
    </div>
  );
}
