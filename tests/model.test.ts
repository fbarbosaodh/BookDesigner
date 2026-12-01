import { describe, expect, it } from 'vitest';
import { assertProjectInvariant, createPageFormat, createProject } from '@bookdesigner/model';

describe('editorial model', () => {
  it('creates the supported physical formats in millimetres', () => {
    expect(createPageFormat('A4')).toMatchObject({ widthMm: 210, heightMm: 297 });
    expect(createPageFormat('BOOK_155x230')).toMatchObject({ widthMm: 155, heightMm: 230 });
  });

  it('preserves source text as an invariant', () => {
    const project = createProject('p-1', 'Livro de teste', 'A4');
    project.contentBlocks.push({
      id: 'b-1',
      sourceText: 'Texto original integral.',
      kind: 'paragraph',
      level: 0,
      order: 0,
      template: 'A',
    });
    expect(() => assertProjectInvariant(project)).not.toThrow();
    expect(project.contentBlocks[0]?.sourceText).toBe('Texto original integral.');
  });

  it('rejects duplicate block ids', () => {
    const project = createProject('p-1', 'Livro de teste', 'A4');
    project.contentBlocks.push(
      { id: 'b-1', sourceText: 'Um', kind: 'paragraph', level: 0, order: 0, template: 'A' },
      { id: 'b-1', sourceText: 'Dois', kind: 'paragraph', level: 0, order: 1, template: 'A' },
    );
    expect(() => assertProjectInvariant(project)).toThrow('Duplicate content block id');
  });
});
