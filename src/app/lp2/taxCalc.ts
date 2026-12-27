/**
 * לוגיקת מחשבון הטבת המס — הועתקה מקוד המקור שהתקבל, ללא שינוי בחישוב (כללי 2026).
 * לעדכון שנתי: מדרגות, שווי נקודה, תקרה ושיעור הזיכוי.
 */
const CAP = 259920, RATE = 0.2, POINT = 242;
export const TOP = 60000;

const BRACKETS = [[7010, 0.1], [10060, 0.14], [19000, 0.2], [25100, 0.31], [46690, 0.35], [Infinity, 0.47]];

function ordinary(g: number) {
  let prev = 0, tax = 0;
  for (const [end, rate] of BRACKETS) {
    tax += Math.max(0, Math.min(g, end) - prev) * rate;
    prev = end;
  }
  return tax;
}

const childPoints = (age: number, primary: boolean) =>
  age === 0 ? 2.5 : age <= 2 ? 4.5 : age === 3 ? 3.5 : age <= 5 ? 2.5 : age <= 17 ? (primary ? 2 : 1) : age === 18 ? (primary ? 0.5 : 0) : 0;
const pension = (g: number) => g * 0.06;
const insurance = (g: number) => Math.min(g, 7703) * 0.0427 + Math.max(0, Math.min(g, 51910) - 7703) * 0.1217;
const incomeTax = (g: number, points: number) => Math.max(0, ordinary(g) - points * POINT - 0.35 * Math.min(679, pension(g)));
const net = (g: number, points: number) => g - pension(g) - insurance(g) - incomeTax(g, points);

function grossFromNet(target: number, points: number) {
  if (target > net(TOP, points) + 0.001) return null;
  let lo = 0, hi = TOP;
  for (let i = 0; i < 45; i++) {
    const mid = (lo + hi) / 2;
    if (net(mid, points) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** שני ערכים (לפי שני מצבי זיכוי); null = השכר מחוץ לטווח */
export function estimate(pay: number, isNet: boolean, ages: number[]) {
  return [false, true].map((primary) => {
    const pts = (primary ? 2.75 : 2.25) + ages.reduce((a, b) => a + childPoints(b, primary), 0);
    const gross = isNet ? grossFromNet(pay, pts) : pay;
    return gross === null ? null : Math.min(incomeTax(gross, pts), Math.min(gross, CAP / 12) * RATE);
  });
}
