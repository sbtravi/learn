import Link from 'next/link';

const defaultLinks = [
  { href: '/about', label: 'About' },
  { href: '/career', label: 'Careers' },
  { href: '/chat', label: 'Community' },
];

export default function Footer({
  brand = 'Northstar',
  links = defaultLinks,
  backgroundColor,
  textColor,
  linkColor,
}) {
  return (
    <footer className="site-footer" style={{ backgroundColor }}>
      <div className="footer-inner" style={{ color: textColor }}>
        <span>© {new Date().getFullYear()} {brand}</span>
        <nav className="footer-links" aria-label="Footer navigation">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} style={{ color: linkColor }}>{label}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}