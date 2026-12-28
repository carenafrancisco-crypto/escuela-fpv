// Escuela FPV: a pilot who flies the short course in Spanish must not meet English sentences.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { spanish } from '../src/core/es';
import { L, lang, t } from '../src/core/i18n';
import { TAPS } from '../src/game/lessons/digital';
import { FAILS, VIOLATIONS } from '../src/game/lessons/goals';
import { CHAPTERS, LESSONS, lessonById } from '../src/game/lessons/index';
import { inSchool, SCHOOL } from '../src/game/lessons/school';
import { FAIL_TIPS } from '../src/game/lessons/tips';

const texts = (x: unknown, out: string[] = []): string[] => {
  if (x && typeof x === 'object') { const o = x as Record<string, unknown>; if (typeof o.en === 'string') out.push(o.en); else for (const v of Object.values(o)) texts(v, out); }
  return out;
};
describe('castellano', () => {
  beforeAll(() => { lang.value = 'es'; });
  afterAll(() => { lang.value = 'en'; });
  it('covers the lessons of the school, their stars and chapters', () => {
    const school = inSchool(LESSONS);
    expect(school.map((l) => l.id)).toEqual(SCHOOL);
    const all = [...texts(SCHOOL.map(lessonById)), ...texts(school.map((l) => l.stars)), ...texts(CHAPTERS.filter((c) => school.some((l) => l.category === c.id)))];
    expect(all.length).toBeGreaterThan(50);
    expect(all.filter((s) => spanish(s) === null)).toEqual([]);
  });
  it('has every step for on-off sticks, and each of them belongs to a lesson', () => {
    const used = texts(SCHOOL.map(lessonById));
    expect(Object.keys(TAPS).filter((k) => !used.includes(k))).toEqual([]);
    expect(texts(TAPS).filter((s) => spanish(s) === null)).toEqual([]);
  });
  it('covers what can go wrong on the way', () => { expect([...texts(FAILS), ...texts(VIOLATIONS), ...texts(FAIL_TIPS)].filter((s) => spanish(s) === null)).toEqual([]); });
  it('finds texts that the program puts together', () => {
    expect(spanish('Average skid 16° or less')).toBe('derrape 16° o menos');
    expect(spanish('Next: Turning')).toBe('Sigue: Doblar');
    expect(spanish('You came down with 2.4 m/s. In the last metre add a little throttle until the drone almost floats.')).toContain('2,4 m/s');
    expect(spanish('Crash. You sank in the turn. A leaning drone needs more throttle: add it at the moment you bank.')).toMatch(/^Choque\. Caíste en la curva/);
    expect(t(L("Use the lesson's drone", 'x'))).toBe('Usar el drone de la lección');
    expect(t(L('Step {n} of {m}', 'x'), { n: 2, m: 3 })).toBe('Paso 2 de 3');
    expect(t(L('A text nobody has translated', 'x'))).toBe('A text nobody has translated');
  });
});
