import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'I am das', template: '%s · I am das' },
  description: 'Learn German articles with patterns, crazy pictures and a race.',
};

// Barlow looks like the letters on road signs. The files are in the app, so nothing comes from another website.
const barlow = localFont({
  src: [
    { path: '../fonts/barlow-500.woff2', weight: '500' },
    { path: '../fonts/barlow-700.woff2', weight: '700' },
  ],
  variable: '--barlow',
});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={barlow.variable}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
