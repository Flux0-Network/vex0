import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'vex0 — Next.js Components',
  description: 'Open-source components for Next.js. Install with npx vex0@latest add.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
