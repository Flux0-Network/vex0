'use client';

import { use, useState } from 'react';
import SiteNavbar from '../../../../components/SiteNavbar';
import { SiteButton } from '../../../../components/SiteButton';
import { AsciiBackground } from '../../../../components/AsciiBackground';

function Sun() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}
function Sys() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function TogglePreview() {
  const [active, setActive] = useState(0);
  const icons = [<Sun key="s"/>, <Moon key="m"/>, <Sys key="sy"/>];
  return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
      <div style={{ display: 'flex', gap: 2, background: '#fff', border: '1px solid #d4d4d4', borderRadius: 999, padding: 3 }}>
        {icons.map((icon, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              width: 28, height: 28, border: 'none', borderRadius: 999, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: active === i ? '#ebebeb' : 'transparent',
              color: active === i ? '#000' : 'rgba(0,0,0,0.38)',
              transition: 'background 0.15s, color 0.15s',
            }}
          >{icon}</button>
        ))}
      </div>
    </div>
  );
}

function ButtonPreview() {
  const [loading, setLoading] = useState(false);
  return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center' }}>
        {/* Row 1: variants */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          <SiteButton variant="primary">Primary</SiteButton>
          <SiteButton variant="secondary">Secondary</SiteButton>
          <SiteButton variant="outline">Outline</SiteButton>
          <SiteButton variant="ghost">Ghost</SiteButton>
          <SiteButton variant="destructive">Destructive</SiteButton>
        </div>
        {/* Row 2: sizes */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <SiteButton size="sm">Small</SiteButton>
          <SiteButton size="md">Medium</SiteButton>
          <SiteButton size="lg">Large</SiteButton>
        </div>
        {/* Row 3: states */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <SiteButton loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>
            {loading ? 'Loading...' : 'Click to load'}
          </SiteButton>
          <SiteButton disabled>Disabled</SiteButton>
        </div>
      </div>
    </div>
  );
}

function AsciiPreview() {
  return (
    <div style={{ height: '100vh', background: '#0a0a0a', color: '#e6e6e6' }}>
      <AsciiBackground
        variant="waves"
        size={14}
        speed={1}
        clearing={0.55}
        style={{ position: 'absolute', inset: 0 }}
      >
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center' }}>
          <div style={{ fontSize: 13, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.6 }}>Vex0</div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.03em' }}>ASCII Background</div>
          <div style={{ fontSize: 14, opacity: 0.6 }}>Beweg die Maus über den Hintergrund.</div>
        </div>
      </AsciiBackground>
    </div>
  );
}

export default function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  if (slug === 'theme-toggle') return <TogglePreview />;
  if (slug === 'button') return <ButtonPreview />;
  if (slug === 'ascii-background') return <AsciiPreview />;

  return (
    <div style={{ background: '#fff', minHeight: '100%' }}>
      <SiteNavbar />
      <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[75, 55, 68, 42, 60, 50].map((w, i) => (
          <div key={i} style={{ height: 8, width: `${w}%`, background: '#e4e4e7', borderRadius: 4 }} />
        ))}
      </div>
    </div>
  );
}
