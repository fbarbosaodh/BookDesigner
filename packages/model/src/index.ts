export const PROJECT_SCHEMA_VERSION = 1 as const;

export type PageFormatId = 'A4' | 'BOOK_155x230';
export type ContentKind =
  'paragraph' | 'heading' | 'subheading' | 'quote' | 'list' | 'illustration';
export type PageTemplateId = 'A' | 'B' | 'C' | 'D' | 'E1' | 'E2';
export type DetectedValueOrigin = 'detected' | 'suggested' | 'manual';

export interface PageFormat {
  id: PageFormatId;
  widthMm: number;
  heightMm: number;
  marginTopMm: number;
  marginRightMm: number;
  marginBottomMm: number;
  marginLeftMm: number;
  gutterMm: number;
  bleedMm: number;
  safeAreaMm: number;
}

export interface ContentBlock {
  id: string;
  sourceText: string;
  kind: ContentKind;
  level: number;
  order: number;
  template: PageTemplateId;
}

export interface RectMm {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextStyle {
  fontFamily: string;
  fontSizePt: number;
  lineHeightPt: number;
  color: string;
  align: 'left' | 'center' | 'right' | 'justify';
}

export interface ReferenceProfile {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
  dominantColors: string[];
  estimatedTextAreaRatio: number;
  suggestedFontFamily: string;
  fontConfidence: number;
  origin: DetectedValueOrigin;
  approved: boolean;
}

export interface LayoutElement {
  id: string;
  pageIndex: number;
  type: 'text' | 'image' | 'shape';
  bounds: RectMm;
  sourceBlockId?: string;
  text?: string;
  style?: TextStyle;
}

export interface EditorialProject {
  schemaVersion: typeof PROJECT_SCHEMA_VERSION;
  projectId: string;
  title: string;
  pageFormat: PageFormat;
  contentBlocks: ContentBlock[];
  elements: LayoutElement[];
}

const FORMATS: Record<PageFormatId, PageFormat> = {
  A4: {
    id: 'A4',
    widthMm: 210,
    heightMm: 297,
    marginTopMm: 20,
    marginRightMm: 18,
    marginBottomMm: 20,
    marginLeftMm: 22,
    gutterMm: 0,
    bleedMm: 3,
    safeAreaMm: 5,
  },
  BOOK_155x230: {
    id: 'BOOK_155x230',
    widthMm: 155,
    heightMm: 230,
    marginTopMm: 18,
    marginRightMm: 16,
    marginBottomMm: 18,
    marginLeftMm: 20,
    gutterMm: 5,
    bleedMm: 3,
    safeAreaMm: 5,
  },
};

export function createPageFormat(id: PageFormatId): PageFormat {
  return { ...FORMATS[id] };
}

export function createProject(
  projectId: string,
  title: string,
  format: PageFormatId,
): EditorialProject {
  if (!projectId.trim()) throw new Error('projectId is required');
  if (!title.trim()) throw new Error('title is required');
  return {
    schemaVersion: PROJECT_SCHEMA_VERSION,
    projectId,
    title,
    pageFormat: createPageFormat(format),
    contentBlocks: [],
    elements: [],
  };
}

export function assertProjectInvariant(project: EditorialProject): void {
  if (project.schemaVersion !== PROJECT_SCHEMA_VERSION)
    throw new Error('Unsupported project schema');
  if (project.pageFormat.widthMm <= 0 || project.pageFormat.heightMm <= 0)
    throw new Error('Invalid page size');
  const ids = new Set<string>();
  for (const block of project.contentBlocks) {
    if (ids.has(block.id)) throw new Error(`Duplicate content block id: ${block.id}`);
    ids.add(block.id);
    if (block.sourceText.length === 0) throw new Error(`Empty source text: ${block.id}`);
  }
}

export function sourceTextByBlock(project: EditorialProject): Map<string, string> {
  return new Map(project.contentBlocks.map((block) => [block.id, block.sourceText]));
}
