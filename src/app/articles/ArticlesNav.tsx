import '../lp2/lp2.css';

export const ArticlesNav = () => (
  <nav className="lp2-nav" aria-label="ניווט ראשי">
    <div className="lp2-wrap">
      <a href="/lp2" className="lp2-nav-logo">
        <picture>
          <source srcSet="/brand-logo.webp" type="image/webp" />
          <img src="/brand-logo.png" alt="הבחירה הצפונית - קריית שמונה" width={612} height={175} />
        </picture>
      </a>
      <ul>
        <li><a href="/lp2">לדף הראשי</a></li>
        <li><a href="/articles">כל הכתבות</a></li>
      </ul>
      <a className="lp2-btn lp2-btn-primary" href="#contact">השארת פרטים</a>
    </div>
  </nav>
);
