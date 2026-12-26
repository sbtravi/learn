import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Navbar({ active = "" }) {
  const links = [['/','Home'], ['/about','About'], ['/career','Careers'], ['/chat','Community']];
  const renderLinks = (className) => links.map(([href, label]) => (
    <Link
      key={href}
      href={href}
      className={`${className} ${active === href ? 'active' : ''}`}
      aria-current={active === href ? 'page' : undefined}
    >
      {label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="brand" href="/" aria-label="Northstar home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3z" fill="currentColor"/></svg>
          </span>
          Northstar
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          {renderLinks('nav-link')}
        </nav>
        <div className="nav-actions">
          <Button as={Link} href="/swagger" variant="outline">API</Button>
          <Button as={Link} href="/login">Sign in</Button>
        </div>
        <details className="mobile-menu">
          <summary className="mobile-menu-trigger">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span>Menu</span>
          </summary>
          <div className="mobile-menu-panel">
            <nav className="mobile-menu-links" aria-label="Mobile navigation">
              {renderLinks('mobile-menu-link')}
            </nav>
            <div className="mobile-menu-actions">
              <Button as={Link} href="/swagger" variant="outline">API reference</Button>
              <Button as={Link} href="/login">Sign in</Button>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}