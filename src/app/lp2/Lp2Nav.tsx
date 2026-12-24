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
      <strong>הבחירה הצפונית</strong>
      <ul>
        {LINKS.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>
      <a className="lp2-btn lp2-btn-primary" href="#contact">להרשמה למפגש</a>
    </div>
  </nav>
);
