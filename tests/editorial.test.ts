import { describe, expect, it } from 'vitest';
import { classifyContent } from '@bookdesigner/editorial';

describe('editorial intelligence', () => {
  it('classifies a chapter opening as template B', () => {
    expect(classifyContent({ id: 'h', text: 'Capítulo 1', level: 1, order: 0 })).toMatchObject({
      template: 'B',
      kind: 'heading',
    });
  });

  it('classifies structured markers as template D', () => {
    expect(classifyContent({ id: 'l', text: '- Primeiro passo', order: 1 })).toMatchObject({
      template: 'D',
      kind: 'list',
    });
  });

  it('keeps explicit user classification authoritative', () => {
    expect(
      classifyContent({ id: 'q', text: 'Texto longo', kind: 'quote', order: 2 }),
    ).toMatchObject({ template: 'C', confidence: 0.95 });
  });
});
