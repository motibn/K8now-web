import { withAttribution } from '../utils/origamiAttribution';
import { MEETUP_GROUPS } from './content';

/** היום לפי שעון ישראל, בפורמט YYYY-MM-DD */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());
const part = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('he-IL', { timeZone: 'UTC', ...options }).format(new Date(`${iso}T12:00:00Z`));

const track = (date: string, city: string) => {
  const w = window as unknown as { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ event: 'lp2_meetup_click', meetup_date: date, meetup_city: city });
};

export function Meetups() {
  const now = today();
  const groups = MEETUP_GROUPS.map((g) => ({ ...g, upcoming: g.dates.filter((m) => m.date >= now) })).filter(
    (g) => g.upcoming.length > 0,
  );
  const next = groups.flatMap((g) => g.upcoming.map((m) => m.date)).sort()[0];

  return (
    <section id="meetups" className="lp2-section lp2-light">
      <div className="lp2-wrap">
        <h2>בואו להכיר מקרוב</h2>
        {groups.length > 0 ? (
          <>
            <p className="lp2-lead">בחרו איפה נוח לכם להיפגש, לחצו על תאריך והירשמו.</p>
            {groups.map((g) => (
              <div key={g.city} className={`lp2-meet-group lp2-meet-${g.city}`}>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <ul className="lp2-dates">
                  {g.upcoming.map((m) => (
                    <li key={m.date}>
                      <a href={withAttribution(m.url)} target="_blank" rel="noopener noreferrer" onClick={() => track(m.date, g.city)}
                        aria-label={`הרשמה ל${g.title}, ${part(m.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, נפתח בחלון חדש`}>
                        <span className="lp2-date-month">{part(m.date, { month: 'long' })}</span>
                        <strong>{part(m.date, { day: 'numeric' })}</strong>
                        <span>{part(m.date, { weekday: 'long' })}</span>
                        {m.date === next && <em>המפגש הקרוב</em>}
                        <span className="lp2-date-go">להרשמה</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="lp2-lead lp2-dates-alt">אף תאריך לא מתאים? <a href="#contact">השאירו פרטים ונחזור אליכם</a>.</p>
          </>
        ) : (
          <p className="lp2-lead">מועדים חדשים יפורסמו בקרוב. <a href="#contact">השאירו פרטים ונעדכן אתכם</a>.</p>
        )}
      </div>
    </section>
  );
}
