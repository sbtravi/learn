import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} Northstar</span>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/about">About</Link>
          <Link href="/career">Careers</Link>
          <Link href="/chat">Community</Link>
        </nav>
      </div>
    </footer>
  );
}