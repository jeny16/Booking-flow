import React from 'react';
import Link from 'next/link';
import StoreProvider from '../store/StoreProvider';
import './globals.css';

export const metadata = {
  title: 'Tickete - Premium Booking Experience',
  description: 'Book skip-the-line tours, tickets and top attractions globally with instant confirmation.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <StoreProvider>
          <div className="layoutContainer">
            {/* Glassmorphic Navbar */}
            <nav className="navbar">
              <div className="navInner">
                <Link href="/" className="logo">
                  <span className="logoDot" />
                  Tickete
                </Link>
                <div className="navLinks">
                  <span className="badge">Candidate Demo</span>
                </div>
              </div>
            </nav>

            {/* Main content viewport */}
            <main className="mainContent">{children}</main>

            {/* Clean Footer */}
            <footer className="footer">
              <div className="footerInner">
                <p>&copy; {new Date().getFullYear()} Tickete. All rights reserved.</p>
                <div className="footerLinks">
                  <span>Next.js App Router Demo</span>
                </div>
              </div>
            </footer>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}

