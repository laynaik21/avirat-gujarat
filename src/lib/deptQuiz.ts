import type { T } from "@/lib/i18n";
import { DEPARTMENTS, type Department } from "@/content/departments";
import { MILESTONES } from "@/content/timeMachine";

/**
 * Each department's passport quiz, built from that department's own verified content:
 * a figure, a scheme and a milestone. The right answer is always the sourced fact;
 * the other options are plainly quiz choices.
 */
export type QuizQ = { q: T; options: T[]; answer: number; explain: T };

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 100003;
  return h;
}
/** put the right option at a stable, slug-dependent position */
function place(right: T, wrong: T[], key: string): { options: T[]; answer: number } {
  const pos = hash(key) % (wrong.length + 1);
  const options = [...wrong];
  options.splice(pos, 0, right);
  return { options, answer: pos };
}

function niceNumber(v: number, dec: number) {
  return v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
/** round a decoy to a similar look as the real figure */
function decoy(v: number, f: number, dec: number) {
  const x = v * f;
  if (dec > 0) return Number(x.toFixed(dec));
  if (x >= 1000) return Math.round(x / 100) * 100;
  if (x >= 100) return Math.round(x / 10) * 10;
  return Math.max(1, Math.round(x));
}

function indicatorQ(d: Department): QuizQ | null {
  const c = d.indicators.find((x) => x.points.some((p) => p.value > 0));
  if (!c) return null;
  const p = c.points[c.points.length - 1];
  const unit = c.unit;
  const fmt = (v: number): T => ({ gu: `${c.prefix ?? ""}${niceNumber(v, c.dec)} ${unit.gu}`, en: `${c.prefix ?? ""}${niceNumber(v, c.dec)} ${unit.en}` });
  const wrongs = [decoy(p.value, 0.45, c.dec), decoy(p.value, 1.9, c.dec)].filter((v) => v !== p.value);
  const { options, answer } = place(fmt(p.value), wrongs.map(fmt), `${d.slug}-ind`);
  return {
    q: { gu: `${p.year}માં: ${c.label.gu}?`, en: `${c.label.en}, ${p.year}?` },
    options,
    answer,
    explain: { gu: `${p.year}નો સત્તાવાર આંકડો: ${fmt(p.value).gu}.`, en: `The official figure for ${p.year}: ${fmt(p.value).en}.` },
  };
}

function schemeQ(d: Department, n: number): QuizQ | null {
  const s = d.schemes[n];
  if (!s) return null;
  // wrong options: who other departments' schemes are for
  const others = DEPARTMENTS.filter((x) => x.slug !== d.slug && x.schemes.length).map((x) => x.schemes[0].who);
  const start = hash(d.slug + n) % Math.max(1, others.length);
  const wrong = [others[start % others.length], others[(start + 5) % others.length]].filter((w) => w && w.en !== s.who.en);
  const { options, answer } = place(s.who, wrong, `${d.slug}-sch-${n}`);
  return {
    q: { gu: `${s.name.gu} કોના માટે છે?`, en: `Who is ${s.name.en} for?` },
    options,
    answer,
    explain: { gu: `${s.name.gu}: ${s.what.gu}.`, en: `${s.name.en}: ${s.what.en}.` },
  };
}

function milestoneQ(d: Department): QuizQ | null {
  const m = MILESTONES.find((x) => x.dept === d.slug);
  if (!m) return null;
  const y = m.year;
  const alts = [y - 5, y + 4, y - 3, y + 6].filter((v) => v >= 2001 && v <= 2026 && v !== y).slice(0, 2);
  const yr = (v: number): T => ({ gu: String(v), en: String(v) });
  const { options, answer } = place(yr(y), alts.map(yr), `${d.slug}-ms`);
  return {
    q: { gu: `આ કયા વર્ષે થયું? ${m.title.gu}`, en: `In which year? ${m.title.en}` },
    options,
    answer,
    explain: { gu: `${m.when.gu}.`, en: `${m.when.en}.` },
  };
}

export function quizFor(d: Department): QuizQ[] {
  const qs = [indicatorQ(d), schemeQ(d, 0), milestoneQ(d)].filter(Boolean) as QuizQ[];
  if (qs.length < 3) {
    const extra = schemeQ(d, 1);
    if (extra) qs.push(extra);
  }
  if (qs.length < 3) {
    const extra = schemeQ(d, 2);
    if (extra) qs.push(extra);
  }
  return qs.slice(0, 3);
}

/** how many right answers earn the stamp */
export const passMark = (n: number) => Math.max(1, Math.ceil((n * 2) / 3));
