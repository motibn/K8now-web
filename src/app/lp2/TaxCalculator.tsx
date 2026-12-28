import { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { estimate, TOP } from './taxCalc';

const fmt = new Intl.NumberFormat('he-IL', { maximumFractionDigits: 0 });
const range = (vals: number[]) => {
  const lo = Math.min(...vals), hi = Math.max(...vals);
  return (lo === hi ? fmt.format(lo) : `${fmt.format(lo)}–${fmt.format(hi)}`) + ' ₪';
};
const MAX_CHILDREN = 20;

export function TaxCalculator() {
  const [isNet, setIsNet] = useState(false);
  const [pay, setPay] = useState('');
  const [ages, setAges] = useState<string[]>([]);
  const tracked = useRef(false);

  const amount = Number(pay);
  const agesReady = ages.every((a) => /^\d{1,2}$/.test(a));
  const tooHigh = amount > TOP;
  const vals = amount >= 1 && !tooHigh && agesReady ? estimate(amount, isNet, ages.map(Number)) : null;
  const outOfRange = tooHigh || Boolean(vals?.includes(null));
  const result = vals && !outOfRange ? (vals as number[]) : null;
  const monthly = result?.map((v) => Math.round(v));
  const noSaving = monthly?.every((v) => v === 0);

  // אירוע אנליטיקה אחד, בלי שום נתון שהוקלד
  useEffect(() => {
    if (!result || tracked.current) return;
    const timer = window.setTimeout(() => {
      tracked.current = true;
      const w = window as unknown as { dataLayer?: object[] };
      (w.dataLayer ??= []).push({ event: 'lp2_calculator_result' });
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [result]);

  const setCount = (n: number) =>
    setAges((prev) => Array.from({ length: Math.max(0, Math.min(MAX_CHILDREN, n)) }, (_, i) => prev[i] ?? ''));

  const hint = outOfRange
    ? 'המחשבון מחשב שכר של עד 60,000 ₪ ברוטו בחודש.'
    : amount >= 1 && !agesReady
      ? 'מלאו את גילי הילדים כדי לראות את התוצאה.'
      : 'הקלידו שכר חודשי, והאומדן יופיע כאן.';

  return (
    <div className="lp2-calc">
      <form onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>שכר חודשי</legend>
          <div className="lp2-seg">
            {[['ברוטו', false], ['נטו', true]].map(([label, value]) => (
              <label key={String(label)}>
                <input type="radio" name="lp2-mode" checked={isNet === value} onChange={() => setIsNet(value as boolean)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div className="lp2-money">
            <input
              type="number" inputMode="decimal" min="1" max={TOP} step="any" placeholder="למשל 18,000"
              aria-label="סכום השכר החודשי בשקלים" value={pay} onChange={(e) => setPay(e.target.value)}
            />
            <span aria-hidden="true">₪</span>
          </div>
        </fieldset>

        <fieldset>
          <legend>כמה ילדים?</legend>
          <div className="lp2-stepper">
            <button type="button" onClick={() => setCount(ages.length + 1)} disabled={ages.length >= MAX_CHILDREN} aria-label="הוספת ילד"><Plus size={20} /></button>
            <output aria-live="polite">{ages.length}</output>
            <button type="button" onClick={() => setCount(ages.length - 1)} disabled={ages.length === 0} aria-label="הפחתת ילד"><Minus size={20} /></button>
          </div>
          {ages.length > 0 && (
            <div className="lp2-ages">
              {ages.map((age, i) => (
                <label key={i}>
                  גיל ילד {i + 1}
                  <input
                    type="number" inputMode="numeric" min="0" max="99" step="1" value={age}
                    onChange={(e) => setAges(ages.map((a, j) => (j === i ? e.target.value.slice(0, 2) : a)))}
                  />
                </label>
              ))}
              <small>הגיל בשנת המס. נולד השנה: 0.</small>
            </div>
          )}
        </fieldset>
      </form>

      <div className="lp2-slip" aria-live="polite">
        <h3>חיסכון משוער במס הכנסה</h3>
        {monthly && result ? (
          <>
            <p className="lp2-slip-main"><bdi>{range(monthly)}</bdi><span>בחודש</span></p>
            <p className="lp2-slip-line">
              <span>בשנה מלאה, אחרי עמידה בתנאי הזכאות</span>
              <bdi>{range(result.map((v) => Math.round(v * 12)))}</bdi>
            </p>
            {noSaving && <p className="lp2-slip-note">לפי הנתונים שהוזנו אין מס הכנסה לשלם, ולכן אין חיסכון נוסף.</p>}
            {isNet && <p className="lp2-slip-note">הזנתם נטו, ולכן גם הברוטו חושב לפי הנחות ולא לפי תלוש.</p>}
            <a className="lp2-btn lp2-btn-primary" href="#contact">רוצים לבדוק איך נראה המעבר שלכם? דברו איתנו</a>
          </>
        ) : (
          <p className={outOfRange ? 'lp2-slip-empty lp2-slip-error' : 'lp2-slip-empty'}>{hint}</p>
        )}
      </div>

      <div className="lp2-calc-terms">
        <p>זהו אומדן לפי כללי 2026, לא סכום מובטח. לפני קבלת החלטה יש לבדוק את הזכאות והסכום מול יועץ מס.</p>
        <details>
          <summary>על מה האומדן מבוסס?</summary>
          <p>החישוב הוא לאדם אחד בשכר חודשי קבוע כשכיר, ללא הטבת יישוב כיום, בהנחה שהברוטו כולו חייב במס. הוא מביא בחשבון שני מצבי זיכוי נפוצים לפי גיל הילדים. הטווח משקף את ההבדל ביניהם בלבד, ולא את כל המצבים האישיים. הנטו משוער לפי הפרשת עובד לפנסיה בשיעור 6% מכל הברוטו, ללא ניכויים חריגים או הכנסות נוספות. אינו מחשב את שנת המעבר החלקית. הנתונים שהוזנו אינם נשלחים או נשמרים.</p>
          <p>
            <a href="https://www.gov.il/BlobFolder/generalpage/income-tax-monthly-deductions-booklet/he/generalInformation_income-tax-monthly-deductions-booklet_monthly-deductions-booklet-2026.pdf#page=30" target="_blank" rel="noopener noreferrer">לוח ניכויים והטבות יישובים של רשות המסים</a>
            {' | '}
            <a href="https://www.gov.il/he/service/itc1312" target="_blank" rel="noopener noreferrer">בקשת אישור תושבות</a>
            {' | '}
            <a href="https://www.btl.gov.il/INSURANCE/RATES/Pages/%D7%9C%D7%A2%D7%95%D7%91%D7%93%D7%99%D7%9D%20%D7%A9%D7%9B%D7%99%D7%A8%D7%99%D7%9D.aspx" target="_blank" rel="noopener noreferrer">שיעורי ביטוח לאומי ובריאות</a>
          </p>
        </details>
      </div>
    </div>
  );
}
