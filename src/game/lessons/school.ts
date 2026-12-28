// Escuela FPV: the short course of the Spanish edition, in this order. The other languages keep the whole curriculum of AIRMODE.
import { lang } from '../../core/i18n';

export const SCHOOL = ['first-arm', 'turning', 'coordinated-turn'];
export const schoolOnly = (): boolean => lang.value === 'es';
export const inSchool = <T extends { id: string }>(all: readonly T[]): T[] =>
  schoolOnly() ? SCHOOL.map((id) => all.find((l) => l.id === id)).filter((l): l is T => !!l) : [...all];
