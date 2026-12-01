import type { EditorialProject, LayoutElement, TextStyle } from '@bookdesigner/model';
import { assertProjectInvariant } from '@bookdesigner/model';

export interface LayoutDiagnostic {
  severity: 'error' | 'warning';
  code: 'TEXT_OVERFLOW' | 'INVALID_GEOMETRY';
  message: string;
  blockId?: string;
}

export interface LayoutResult {
  elements: LayoutElement[];
  pageCount: number;
  diagnostics: LayoutDiagnostic[];
}

const DEFAULT_STYLE: TextStyle = {
  fontFamily: 'Arial',
  fontSizePt: 10.5,
  lineHeightPt: 15,
  color: '#111111',
  align: 'justify',
};

function estimateLines(text: string, widthMm: number, style: TextStyle): number {
  const charsPerLine = Math.max(8, Math.floor((widthMm * 2.2) / (style.fontSizePt / 10)));
  return Math.max(1, Math.ceil(text.length / charsPerLine));
}

/** Compose content blocks into editable text frames using a deterministic first-fit paginator. */
export function composeProject(project: EditorialProject): LayoutResult {
  assertProjectInvariant(project);
  const { pageFormat } = project;
  const contentWidth = pageFormat.widthMm - pageFormat.marginLeftMm - pageFormat.marginRightMm;
  const contentHeight = pageFormat.heightMm - pageFormat.marginTopMm - pageFormat.marginBottomMm;
  const style = { ...DEFAULT_STYLE };
  const lineMm = style.lineHeightPt * 0.3528;
  let pageIndex = 0;
  let cursorY = pageFormat.marginTopMm;
  const elements: LayoutElement[] = [];
  const diagnostics: LayoutDiagnostic[] = [];

  for (const block of [...project.contentBlocks].sort((a, b) => a.order - b.order)) {
    const lines = estimateLines(block.sourceText, contentWidth, style);
    const height = Math.max(lineMm, lines * lineMm);
    if (height > contentHeight) {
      diagnostics.push({
        severity: 'error',
        code: 'TEXT_OVERFLOW',
        blockId: block.id,
        message: `Block ${block.id} is taller than a page.`,
      });
      continue;
    }
    if (cursorY + height > pageFormat.heightMm - pageFormat.marginBottomMm) {
      pageIndex += 1;
      cursorY = pageFormat.marginTopMm;
    }
    elements.push({
      id: `${block.id}-frame`,
      pageIndex,
      type: 'text',
      sourceBlockId: block.id,
      text: block.sourceText,
      bounds: { x: pageFormat.marginLeftMm, y: cursorY, width: contentWidth, height },
      style,
    });
    cursorY += height + lineMm;
  }

  return { elements, pageCount: elements.length === 0 ? 0 : pageIndex + 1, diagnostics };
}
