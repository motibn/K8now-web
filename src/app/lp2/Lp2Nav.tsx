import './lp2.css';

const LINKS = [
  { href: '#life', label: 'החיים כאן' },
  { href: '#tax', label: 'הטבות מס' },
  { href: '#stories', label: 'משפחות' },
  { href: '#faq', label: 'שאלות' },
];

export const Lp2Nav = () => (
  <nav className="lp2-nav" aria-label="ניווט ראשי">
    <div className="lp2-wrap">
      <a href="#top" className="lp2-nav-logo">
        <picture>
          <source srcSet="/brand-logo.webp" type="image/webp" />
          <img src="/brand-logo.png" alt="הבחירה הצפונית - קריית שמונה" width={612} height={175} />
        </picture>
      </a>
      <ul>
        {LINKS.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>
      <a className="lp2-btn lp2-btn-primary" href="#meetups">להרשמה למפגש</a>
    </div>
  </nav>
);
