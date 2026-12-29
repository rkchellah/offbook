/** Words per minute: a calm speaking pace, a little slower than conversation. */
export const DEFAULT_PACE = 120;

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function readingTime(text: string): string {
  const words = countWords(text);
  if (words === 0) return 'Empty';
  const minutes = words / DEFAULT_PACE;
  return minutes < 1 ? 'Under 1 min' : `About ${Math.round(minutes)} min`;
}

/** Uses the first line of the script when no title was typed. */
export function titleFor(title: string, text: string): string {
  const typed = title.trim();
  if (typed) return typed;
  const line = text.split('\n').find((part) => part.trim())?.trim() ?? '';
  if (!line) return 'Untitled script';
  return line.length > 40 ? `${line.slice(0, 40).trimEnd()}...` : line;
}
