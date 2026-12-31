import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Brand } from '@/components/fluxgate';

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link to="/" aria-label="Fluxgate Projects home"><Brand compact /></Link>
        <Link to="/" className="legal-back"><ArrowLeft size={16} /> Back to home</Link>
      </header>
      <main className="legal-main">
        <h1>{title}<span className="muted-heading">.</span></h1>
        <p className="legal-updated">Last updated: {updated}</p>
        {children}
      </main>
      <footer className="legal-footer">
        <span>© {new Date().getFullYear()} Fluxgate Projects.</span>
        <span className="footer-legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link></span>
      </footer>
    </div>
  );
}
