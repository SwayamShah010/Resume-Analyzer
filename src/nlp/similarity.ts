import { tokenize, removeStopwords } from './preprocessing';

export function textSimilarity(textA: string, textB: string): number {
  const tokensA = new Set(removeStopwords(tokenize(textA)));
  const tokensB = new Set(removeStopwords(tokenize(textB)));

  if (tokensA.size === 0 || tokensB.size === 0) return 0;

  let intersection = 0;
  for (const t of tokensA) {
    if (tokensB.has(t)) intersection++;
  }

  const union = tokensA.size + tokensB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export function phraseOverlap(jdText: string, resumeText: string): number {
  return textSimilarity(jdText, resumeText);
}
