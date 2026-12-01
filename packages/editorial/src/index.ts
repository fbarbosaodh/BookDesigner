import type { ContentKind, PageTemplateId } from '@bookdesigner/model';

export interface EditorialInput {
  id: string;
  text: string;
  kind?: ContentKind;
  level?: number;
  order: number;
}

export interface EditorialDecision {
  blockId: string;
  template: PageTemplateId;
  kind: ContentKind;
  confidence: number;
  rationale: string;
  order: number;
}

/** Classify content with transparent, local rules; later providers can implement the same contract. */
export function classifyContent(input: EditorialInput): EditorialDecision {
  const text = input.text.trim();
  const level = input.level ?? 0;
  if (input.kind) {
    return {
      blockId: input.id,
      template: templateForKind(input.kind),
      kind: input.kind,
      confidence: 0.95,
      rationale: 'Classificação estrutural fornecida pelo utilizador.',
      order: input.order,
    };
  }
  if (level > 0 || (text.length < 90 && /^(capítulo|capitulo|[0-9]+[.)])\b/i.test(text))) {
    return {
      blockId: input.id,
      template: level === 1 ? 'B' : 'A',
      kind: 'heading',
      confidence: 0.8,
      rationale: 'Bloco curto com marcador de título ou nível hierárquico.',
      order: input.order,
    };
  }
  if (/^[-*•]\s|^\d+[.)]\s/.test(text)) {
    return {
      blockId: input.id,
      template: 'D',
      kind: 'list',
      confidence: 0.82,
      rationale: 'Marcadores indicam conteúdo estruturado.',
      order: input.order,
    };
  }
  if ((text.startsWith('“') || text.startsWith('"')) && text.length < 500) {
    return {
      blockId: input.id,
      template: 'C',
      kind: 'quote',
      confidence: 0.75,
      rationale: 'Texto delimitado e curto sugere citação de destaque.',
      order: input.order,
    };
  }
  return {
    blockId: input.id,
    template: 'A',
    kind: 'paragraph',
    confidence: 0.65,
    rationale: 'Texto contínuo sem sinais estruturais fortes.',
    order: input.order,
  };
}

function templateForKind(kind: ContentKind): PageTemplateId {
  if (kind === 'heading' || kind === 'subheading') return kind === 'heading' ? 'B' : 'A';
  if (kind === 'quote') return 'C';
  if (kind === 'list') return 'D';
  if (kind === 'illustration') return 'E1';
  return 'A';
}
