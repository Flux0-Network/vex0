export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '0 auto', padding: '80px 24px' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 12 }}>vex0</h1>
      <p style={{ color: '#666', marginBottom: 32 }}>
        Open-source components for Next.js. Copy-paste or install via CLI.
      </p>
      <pre style={{ background: '#f4f4f4', borderRadius: 10, padding: '14px 18px', fontSize: '0.9rem' }}>
        npx vex0@latest add navbar
      </pre>
    </main>
  );
}
