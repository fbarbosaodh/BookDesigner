import type { ReferenceProfile } from '@bookdesigner/model';

export interface ReferenceInput {
  id: string;
  label: string;
  widthPx: number;
  heightPx: number;
  /** Optional sampled colors in #RRGGBB form, supplied by an image/PDF adapter. */
  sampledColors?: string[];
  /** Optional dark-pixel ratio from an OCR/image adapter. */
  darkPixelRatio?: number;
}

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** Build an auditable profile; values are suggestions until a user approves them. */
export function analyzeReference(input: ReferenceInput): ReferenceProfile {
  if (input.widthPx <= 0 || input.heightPx <= 0)
    throw new Error('Reference dimensions must be positive');
  const ratio = input.widthPx / input.heightPx;
  const widthMm = ratio >= 0.9 ? 210 : 155;
  const heightMm = ratio >= 0.9 ? 297 : 230;
  const textAreaRatio = clamp(input.darkPixelRatio ?? 0.55);
  const fontConfidence = input.sampledColors?.length ? 0.45 : 0.2;
  return {
    id: input.id,
    label: input.label,
    widthMm,
    heightMm,
    dominantColors: [...(input.sampledColors ?? ['#111111', '#FFFFFF'])],
    estimatedTextAreaRatio: textAreaRatio,
    suggestedFontFamily: 'Arial',
    fontConfidence,
    origin: 'suggested',
    approved: false,
  };
}
