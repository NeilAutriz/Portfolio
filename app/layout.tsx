import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import ChatLauncher from '@/components/chat/ChatLauncher';
import { Backdrop, CursorGlow, ScrollProgress } from '@/components/ui/Ambient';
import IntroBlink from '@/components/ui/IntroBlink';
import { profile } from '@/lib/data';
import { introScript, themeScript } from '@/lib/scripts';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = `${profile.name} | ${profile.role}`;
const description =
  'AI product builder and full-stack engineer who turns rough business requirements into working internal tools, fast. AI Engineer Lead at Homebuyers Bundle; previously IT Manager Lead at Procter & Gamble.';

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  keywords: [
    'Mark Neil Autriz',
    'AI Product Builder',
    'AI Engineer',
    'Full-Stack Engineer',
    'LLM',
    'RAG',
    'AI agents',
    'Claude',
    'Manila',
    'Philippines',
  ],
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  openGraph: {
    type: 'website',
    url: profile.website,
    siteName: profile.name,
    title,
    description,
    images: [{ url: '/images/portrait-professional.jpg', width: 1024, height: 1536, alt: profile.name }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/portrait-professional.jpg'] },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  viewport: { width: 'device-width', initialScale: 1, viewportFit: 'cover' },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f5' },
    { media: '(prefers-color-scheme: dark)', color: '#08080a' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + introScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-fg px-4 py-2 text-sm font-semibold text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <IntroBlink />
        <Backdrop />
        <CursorGlow />
        <ScrollProgress />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <ChatLauncher />
      </body>
    </html>
  );
}
