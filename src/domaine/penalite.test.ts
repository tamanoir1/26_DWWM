import { describe, expect, it } from 'vitest';

import { joursOuvresEntre } from './penalite.js';

describe('joursOuvresEntre', () => {
  it('f1 · du lundi 2026-11-02 au mercredi 2026-11-04 → 1 jour ouvré (le mardi)', () => {
    expect(joursOuvresEntre('2026-11-02', '2026-11-04')).toBe(1);
  });

  it('f1 · du jeudi 2026-11-05 au lundi 2026-11-09 → 1 jour ouvré (le vendredi)', () => {
    expect(joursOuvresEntre('2026-11-05', '2026-11-09')).toBe(1);
  });

  it('f2 · du vendredi 2026-11-06 au lundi 2026-11-09 → 0 jour ouvré', () => {
    expect(joursOuvresEntre('2026-11-06', '2026-11-09')).toBe(0);
  });
});
