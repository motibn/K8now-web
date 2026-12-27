import { useEffect, useState } from 'react';
import { Briefcase, Home, Play, Sun, Users, Smile } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { setPageSEO } from '../utils/seo';
import { CALCULATOR_URL, CARDS, FAQ, MEETUPS, PARTNER_LOGOS, PENDING_ANSWER } from './content';
import './lp2.css';

const ICONS = { home: Home, kids: Smile, career: Briefcase, time: Sun, community: Users };

const LP2_SEO = {
  title: 'יותר מקום למשפחה, יותר זמן לחיים | קריית שמונה',
  description: 'גלו איך יכולים להיראות החיים שלכם בקריית שמונה, בלב הגליל.',
  canonical: 'https://www.k8now.com/lp2/',
  // טיוטה: לא לאינדקס עד שהדף מאושר
  robots: 'noindex, nofollow',
} as const;

const VIDEO_SRC =
  'https://www.facebook.com/plugins/video.php?height=304&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F802159462564263%2F&show_text=false&width=560&t=0';

/** כפתורי ההרשמה שחוזרים לאורך הדף */
const MeetupCta = () => (
  <div className="lp2-cta-row">
    <a className="lp2-btn lp2-btn-primary" href="#contact">להרשמה למפגש</a>
    <a className="lp2-btn lp2-btn-outline" href="#meetups">מה קורה במפגשים?</a>
  </div>
);

export function Lp2Page() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPageSEO(LP2_SEO);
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
            יותר מקום למשפחה,
            <span>יותר זמן לחיים.</span>
          </h1>
          <p className="lp2-hero-sub">בואו איתנו לקריית שמונה.</p>
          <p className="lp2-hero-body">
            גלו איך יכולים להיראות החיים שלכם בעיר שמחברת בין הזדמנות כלכלית, חינוך איכותי, קהילה מדהימה
            וטבע עוצר נשימה בלב הגליל.
          </p>
          <div className="lp2-cta-row">
            <a className="lp2-btn lp2-btn-primary" href="#contact">בואו נבדוק אם זה מתאים לכם</a>
            <a className="lp2-btn lp2-btn-outline" href="#life">גלו איך ייראו החיים שלכם כאן</a>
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
                  </div>
                </article>
              );
            })}
          </div>
          <MeetupCta />
        </div>
      </section>

      <section id="tax" className="lp2-section">
        <div className="lp2-wrap">
          <div className="lp2-tax">
            <div>
              <h2>ההזדמנות הכלכלית</h2>
              <p>לתושבי קריית שמונה יש הטבות מס. בדקו במחשבון כמה זה יכול להיות אצלכם.</p>
              <small>המחשבון נותן הערכה בלבד, לפי כללי 2026, ואינו ייעוץ מס.</small>
            </div>
            <a className="lp2-btn lp2-btn-cream" href={CALCULATOR_URL} target="_blank" rel="noopener noreferrer">
              גלו כמה אתם יכולים לחסוך
            </a>
          </div>
        </div>
      </section>

      <section id="stories" className="lp2-section lp2-dark">
        <div className="lp2-wrap">
          <h2>סיפורי מעבר אמיתיים</h2>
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
            משפחות שכבר עשו את המעבר משתפות איך זה נראה באמת: מההתלבטות, דרך ההחלטה ועד החיים עצמם.
          </p>
          <MeetupCta />
        </div>
      </section>

      <section id="faq" className="lp2-section lp2-light">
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

      <section id="meetups" className="lp2-section">
        <div className="lp2-wrap">
          <h2>בואו להכיר מקרוב</h2>
          <div className="lp2-meetups">
            {MEETUPS.map((meetup) => (
              <article key={meetup.title}>
                <span>המועדים יפורסמו בקרוב</span>
                <h3>{meetup.title}</h3>
                <p>{meetup.text}</p>
                <a className="lp2-btn lp2-btn-primary" href="#contact">עדכנו אותי</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactForm
        thankYouPath="/lp2/thank-you/"
        headline="בואו נבדוק אם זה מתאים לכם"
        subheadline="השאירו פרטים ונחזור אליכם לשיחה אישית, ללא התחייבות, עם המועדים הקרובים למפגשים."
      />
    </div>
  );
}
