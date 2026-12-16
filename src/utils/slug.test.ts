import { describe, it, expect } from 'vitest';
import { genderToSlug, slugify } from './slug';

describe('slugify', () => {
  it('replaces Turkish characters with ASCII equivalents', () => {
    expect(slugify('çşğüöı')).toBe('csguoi');
    expect(slugify('ÇŞĞÜÖ')).toBe('csguo');
  });

  it('turns dotted capital İ into a plain i (drops the combining dot)', () => {
    expect(slugify('İç Giyim')).toBe('ic-giyim');
  });

  it('replaces whitespace runs with a single dash', () => {
    expect(slugify('Erkek   Spor  Ayakkabı')).toBe('erkek-spor-ayakkabi');
  });

  it('removes punctuation and slashes so the URL keeps one path segment', () => {
    expect(slugify('T-Shirt, (Yeni)!')).toBe('t-shirt-yeni');
    expect(slugify('Ayakkabı/Çanta')).toBe('ayakkabicanta');
    expect(slugify('Işık & Ayakkabı')).toBe('isik--ayakkabi');
  });
});

describe('genderToSlug', () => {
  it('maps "k" to "kadin"', () => {
    expect(genderToSlug('k')).toBe('kadin');
  });

  it('maps any other value to "erkek"', () => {
    expect(genderToSlug('e')).toBe('erkek');
    expect(genderToSlug('')).toBe('erkek');
  });
});
