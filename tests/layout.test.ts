import { describe, expect, it } from 'vitest';
import { createProject } from '@bookdesigner/model';
import { composeProject } from '@bookdesigner/layout';

describe('layout engine', () => {
  it('creates editable text elements and keeps their source text', () => {
    const project = createProject('p-1', 'Capítulo', 'BOOK_155x230');
    project.contentBlocks.push({
      id: 'b-1',
      sourceText: 'Um parágrafo editorial.',
      kind: 'paragraph',
      level: 0,
      order: 0,
      template: 'A',
    });
    const result = composeProject(project);
    expect(result.diagnostics).toEqual([]);
    expect(result.pageCount).toBe(1);
    expect(result.elements[0]).toMatchObject({
      type: 'text',
      sourceBlockId: 'b-1',
      text: 'Um parágrafo editorial.',
    });
  });

  it('starts a new page when the current page has no remaining space', () => {
    const project = createProject('p-1', 'Livro', 'BOOK_155x230');
    for (let index = 0; index < 30; index += 1) {
      project.contentBlocks.push({
        id: `b-${index}`,
        sourceText: 'Conteúdo '.repeat(100),
        kind: 'paragraph',
        level: 0,
        order: index,
        template: 'A',
      });
    }
    const result = composeProject(project);
    expect(result.pageCount).toBeGreaterThan(1);
    expect(result.elements.every((element) => element.text)).toBe(true);
  });
});
