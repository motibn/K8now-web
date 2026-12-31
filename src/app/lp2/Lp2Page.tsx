import { useEffect, useState } from 'react';
import { Briefcase, Home, Play, Sun, Users, Smile, Wallet } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { setPageSEO } from '../utils/seo';
import { CARDS, FAQ, PARTNER_LOGOS, PENDING_ANSWER } from './content';
import { Meetups } from './Meetups';
import { TaxCalculator } from './TaxCalculator';
import './lp2.css';

const ICONS = { home: Home, kids: Smile, career: Briefcase, time: Sun, community: Users, money: Wallet };

const LP2_SEO = {
  title: 'הבחירה הצפונית | יותר מקום למשפחה, יותר זמן לחיים בקריית שמונה',
  description: 'הבחירה הצפונית: גלו איך יכולים להיראות החיים שלכם בקריית שמונה, בלב הגליל. דיור, חינוך, קריירה, קהילה ומפגשי משפחות.',
  canonical: 'https://www.k8now.com/',
  robots: 'index, follow',
} as const;

const VIDEO_SRC =
  'https://www.facebook.com/plugins/video.php?height=304&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F802159462564263%2F&show_text=false&width=560&t=0';

/** כפתור ההרשמה שחוזר לאורך הדף */
const MeetupCta = () => (
  <div className="lp2-cta-row">
    <a className="lp2-btn lp2-btn-primary" href="#meetups">לבחירת תאריך למפגש</a>
  </div>
);

export function Lp2Page() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPageSEO(LP2_SEO);
    // הגעה מעמוד כתבה עם עוגן (/lp2#tax): הדף נבנה אחרי שהדפדפן כבר ניסה לגלול
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView();
  }, []);

  return (
    <div id="top" className="lp2">
      <div className="lp2-logos lp2-wrap">
        {PARTNER_LOGOS.map((logo) => (
          <img key={logo.img} src={logo.img} alt={logo.alt} />
        ))}
      </div>

      <header className="lp2-hero lp2-wrap">
        <div className="lp2-hero-text">
          <h1>
            יותר מקום למשפחה.
            <span>יותר זמן לחיים.</span>
          </h1>
          <p className="lp2-hero-body">
            בית מרווח יותר, חינוך שמעניק לילדים הזדמנות לגדול ולגלות, קריירה מתפתחת, טבע ליד הבית וקהילה
            שאתם חלק ממנה. בקריית שמונה אפשר לבנות חיים חדשים, ולצד זה לקחת חלק בצמיחתו של הגליל.
          </p>
          <div className="lp2-cta-row">
            <a className="lp2-btn lp2-btn-primary" href="#meetups">בואו נבדוק מה מחכה לכם כאן</a>
            <a className="lp2-btn lp2-btn-outline" href="#life">הכירו את החיים בקריית שמונה</a>
          </div>
        </div>
        <img className="lp2-hero-img" src="/lp2/hero.webp" alt="משפחה צעירה עם שני ילדים קטנים בטיול" fetchPriority="high" />
      </header>

      <section id="life" className="lp2-section lp2-light">
        <div className="lp2-wrap">
          <h2>איך ייראו החיים שלכם כאן</h2>
          <div className="lp2-cards">
            {CARDS.map((card) => {
              const Icon = ICONS[card.icon];
              return (
                <article key={card.title} className="lp2-card">
                  {card.image ? (
                    <img src={card.image} alt={card.alt} loading="lazy" />
                  ) : (
                    <div className="lp2-card-art" aria-hidden="true"><Icon size={56} strokeWidth={1.4} /></div>
                  )}
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                    {'article' in card && (
                      <a className="lp2-card-more" href={card.article} aria-label={`קראו עוד: ${card.title}`}>קראו עוד</a>
                    )}
                    {'cta' in card && (
                      <a className="lp2-btn lp2-btn-outline lp2-card-cta" href={card.cta.href}>{card.cta.label}</a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <MeetupCta />
        </div>
      </section>

      <section id="tax" className="lp2-section lp2-dark">
        <div className="lp2-wrap">
          <h2>כמה כסף תוכלו להשאיר אצלכם בכל חודש?</h2>
          <p className="lp2-lead">הזינו את השכר וגילאי הילדים וגלו מהו החיסכון המשוער במס הכנסה בעקבות מעבר לקריית שמונה.</p>
          <TaxCalculator />
        </div>
      </section>

      <section id="stories" className="lp2-section">
        <div className="lp2-wrap">
          <h2>גם הם שאלו את עצמם את אותן שאלות</h2>
          <div className="lp2-video">
            {playing ? (
              <iframe
                src={VIDEO_SRC}
                title="סרטון: משפחות מספרות על המעבר"
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} aria-label="הפעלת הסרטון">
                <Play size={34} fill="currentColor" />
              </button>
            )}
          </div>
          <p className="lp2-story-text">
            מה עושים עם העבודה? איפה הילדים ילמדו? איך מוצאים בית ומתחילים מחדש? הכירו את המשפחות שכבר בחרו בקריית שמונה, ושמעו מה באמת השתנה בחיים שלהן.
          </p>
          <MeetupCta />
        </div>
      </section>

      <section id="faq" className="lp2-section">
        <div className="lp2-wrap lp2-narrow">
          <h2>מה שחשוב לדעת לפני שמחליטים</h2>
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a ?? PENDING_ANSWER}</p>
            </details>
          ))}
        </div>
      </section>

      <Meetups />

      <ContactForm
        thankYouPath="/lp2/thank-you/"
        headline="עוד לא בטוחים?"
        subheadline="השאירו פרטים ונחזור אליכם לשיחה אישית, ללא התחייבות."
      />
    </div>
  );
}
