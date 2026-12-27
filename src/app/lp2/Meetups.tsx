import { MEETUPS } from './content';

/** היום לפי שעון ישראל, בפורמט YYYY-MM-DD */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());
const part = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('he-IL', { timeZone: 'UTC', ...options }).format(new Date(`${iso}T12:00:00Z`));

const track = (date: string) => {
  const w = window as unknown as { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ event: 'lp2_meetup_click', meetup_date: date });
};

export function Meetups() {
  const upcoming = MEETUPS.filter((m) => m.date >= today());

  return (
    <section id="meetups" className="lp2-section lp2-light">
      <div className="lp2-wrap">
        <h2>בואו להכיר מקרוב</h2>
        {upcoming.length > 0 ? (
          <>
            <p className="lp2-lead">מפגשי משפחות מתעניינות. בחרו תאריך והירשמו.</p>
            <ul className="lp2-dates">
              {upcoming.map((m, i) => (
                <li key={m.date}>
                  <a href={m.url} target="_blank" rel="noopener noreferrer" onClick={() => track(m.date)}
                    aria-label={`הרשמה למפגש ביום ${part(m.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, נפתח בחלון חדש`}>
                    <span className="lp2-date-month">{part(m.date, { month: 'long' })}</span>
                    <strong>{part(m.date, { day: 'numeric' })}</strong>
                    <span>{part(m.date, { weekday: 'long' })}</span>
                    {i === 0 && <em>המפגש הקרוב</em>}
                    <span className="lp2-date-go">להרשמה</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="lp2-lead lp2-dates-alt">אף תאריך לא מתאים? <a href="#contact">השאירו פרטים ונחזור אליכם</a>.</p>
          </>
        ) : (
          <p className="lp2-lead">מועדים חדשים יפורסמו בקרוב. <a href="#contact">השאירו פרטים ונעדכן אתכם</a>.</p>
        )}
      </div>
    </section>
  );
}
