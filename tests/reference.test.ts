import { describe, expect, it } from 'vitest';
import { analyzeReference } from '@bookdesigner/reference';

describe('reference analysis', () => {
  it('creates a revisable profile without external services', () => {
    const profile = analyzeReference({
      id: 'ref-1',
      label: 'Página de abertura',
      widthPx: 1550,
      heightPx: 2300,
      sampledColors: ['#111111', '#F8F5EF'],
      darkPixelRatio: 0.42,
    });
    expect(profile).toMatchObject({
      widthMm: 155,
      heightMm: 230,
      origin: 'suggested',
      approved: false,
    });
    expect(profile.estimatedTextAreaRatio).toBe(0.42);
  });

  it('rejects invalid dimensions instead of guessing', () => {
    expect(() =>
      analyzeReference({ id: 'bad', label: 'Inválida', widthPx: 0, heightPx: 10 }),
    ).toThrow('Reference dimensions must be positive');
  });
});
