'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import './login.css';

type EmailStatus = 'idle' | 'loading' | 'error';

const DISCORD_AUTH_URL = '/api/auth/discord';

const ERRORS: Record<string, string> = {
  cancelled: 'Login abgebrochen.',
  token: 'Discord hat keinen gültigen Token zurückgegeben.',
  server: 'Interner Fehler beim Login.',
};

export default function LoginPage() {
  const [emailVal, setEmailVal] = useState('');
  const [passVal, setPassVal] = useState('');
  const [emailStatus, setEmailStatus] = useState<EmailStatus>('idle');
  const [emailErr, setEmailErr] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    // Apply the saved Vex0 theme (no navbar on this page to do it)
    try {
      const pref = localStorage.getItem('vex0-theme') || 'light';
      const effective = pref === 'system'
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : pref;
      document.documentElement.setAttribute('data-theme', effective);
    } catch {}

    // OAuth error from the callback redirect
    const urlError = new URLSearchParams(window.location.search).get('error');
    if (urlError) setErrorMsg(ERRORS[urlError] || 'Unbekannter Fehler.');

    // Already logged in → go home
    fetch('/api/me', { credentials: 'include' })
      .then(r => { if (r.ok) window.location.replace('/'); })
      .catch(() => {});
  }, []);

  async function handleEmailLogin(e: React.FormEvent) {
    e.preventDefault();
    setEmailErr(null);
    setEmailStatus('loading');
    try {
      const res = await fetch('/api/auth/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: emailVal, password: passVal }),
      });
      const data = await res.json() as { ok?: boolean; error?: string };
      if (data.ok) {
        window.location.replace('/');
      } else {
        setEmailErr(data.error || 'Fehler beim Login.');
        setEmailStatus('error');
      }
    } catch {
      setEmailErr('Verbindungsfehler.');
      setEmailStatus('error');
    }
  }

  return (
    <div className="vx-login-wrap">
      {errorMsg && <div className="vx-login-error">{errorMsg}</div>}

      <div className="vx-login-card">
        <span className="vx-login-wordmark">vex0</span>
        <h2>Anmelden</h2>
        <p>Early Access &amp; Beta-Releases — ein Login für das ganze Flux Network.</p>

        <form onSubmit={handleEmailLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
          <input
            type="email"
            placeholder="Email"
            value={emailVal}
            onChange={e => setEmailVal(e.target.value)}
            required
            disabled={emailStatus === 'loading'}
            className="vx-login-input"
          />
          <input
            type="password"
            placeholder="Passwort (min. 6 Zeichen)"
            value={passVal}
            onChange={e => setPassVal(e.target.value)}
            required
            disabled={emailStatus === 'loading'}
            className="vx-login-input"
          />
          {emailErr && (
            <div style={{ fontSize: '0.78rem', color: '#f87171', textAlign: 'center' }}>{emailErr}</div>
          )}
          <button type="submit" className="vx-login-email-btn" disabled={emailStatus === 'loading'}>
            {emailStatus === 'loading' ? 'Wird geladen…' : 'Anmelden / Registrieren →'}
          </button>
        </form>

        <div className="vx-login-divider"><span>oder</span></div>

        <a href={DISCORD_AUTH_URL} className="vx-btn-discord">
          <DiscordIcon size={18} />
          Mit Discord einloggen
        </a>

        <p className="vx-login-note">Neue Email-Adresse? Konto wird automatisch erstellt.</p>
      </div>

      <Link href="/" className="vx-login-back">← Zurück zur Startseite</Link>
    </div>
  );
}

function DiscordIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 71 55" fill="currentColor">
      <path d="M60.1 4.9A58.5 58.5 0 0 0 45.5.7a.2.2 0 0 0-.2.1 40.7 40.7 0 0 0-1.8 3.7 54 54 0 0 0-16.2 0A37.7 37.7 0 0 0 25.5.8a.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 10.7 4.9a.2.2 0 0 0-.1.1C1.6 18.1-.9 31 .3 43.7a.2.2 0 0 0 .1.1 58.8 58.8 0 0 0 17.7 9 .2.2 0 0 0 .2-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.4l1.1-.8a.2.2 0 0 1 .2 0c11.6 5.3 24.1 5.3 35.5 0a.2.2 0 0 1 .2 0l1.1.8a.2.2 0 0 1 0 .4 36 36 0 0 1-5.5 2.6.2.2 0 0 0-.1.3 47.1 47.1 0 0 0 3.6 5.9.2.2 0 0 0 .2.1 58.6 58.6 0 0 0 17.8-9 .2.2 0 0 0 .1-.1c1.5-15.2-2.5-28-10.6-39.7a.2.2 0 0 0-.1-.1ZM23.7 36.1c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.3 6.4 7.2 0 4-2.8 7.2-6.4 7.2Zm23.7 0c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.3 6.4 7.2 0 4-2.8 7.2-6.4 7.2Z" />
    </svg>
  );
}
