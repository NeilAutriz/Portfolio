'use client';

import './globals.css';
import { ReactNode, useEffect } from 'react';
import Footer from '../components/layout/Footer';
import NavbarNew from '../components/layout/NavbarNew';
import { initAllScrollAnimations } from '../lib/scrollAnimations';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Initialize scroll animations when the component mounts
  useEffect(() => {
    // Initialize scroll reveal animations
    initAllScrollAnimations();
    
    if (typeof window === 'undefined') return;
    
    // Ensure native scrolling works
    document.body.style.overflow = 'auto';
    document.documentElement.style.overflow = 'auto';
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Preload key images
    const preloadLinks = [
      '/images/grid-pattern.svg',
      '/images/starry-night.avif'
    ];
    
    preloadLinks.forEach(link => {
      const preloadLink = document.createElement('link');
      preloadLink.href = link;
      preloadLink.rel = 'preload';
      preloadLink.as = 'image';
      document.head.appendChild(preloadLink);
    });
  }, []);

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body 
        className="antialiased" 
        style={{ 
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          overflow: 'auto'
        }}
      >
        <NavbarNew />
        <div className="min-h-screen flex flex-col">
          <main className="flex-grow pt-0">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
