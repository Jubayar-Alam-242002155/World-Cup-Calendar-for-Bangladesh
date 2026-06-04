import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'World Cup 2026 Bangladesh Calendar',
  description: 'A Bangladesh-first World Cup 2026 schedule, calendar export, team pages, and countdown in Asia/Dhaka time.',
  openGraph: {
    title: 'World Cup 2026 Bangladesh Calendar',
    description: 'Follow FIFA World Cup 2026 in Bangladesh time with custom team calendars, countdowns, and match schedules.',
    siteName: 'World Cup 2026 Bangladesh Calendar',
    type: 'website'
  },
  metadataBase: new URL('https://example.com')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
