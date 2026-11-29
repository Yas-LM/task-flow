import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskFlow",
  description: "Gestion de projets et de tâches",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <Link className="brand" href="/">TaskFlow</Link>
            <nav className="main-nav" aria-label="Navigation principale">
              <Link href="/">Projets</Link>
              <Link href="/about">À propos</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
