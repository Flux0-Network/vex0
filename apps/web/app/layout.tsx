import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'vex0 — Next.js Components',
  description: 'Open-source components for Next.js. Copy-paste or install with npx vex0@latest add.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
