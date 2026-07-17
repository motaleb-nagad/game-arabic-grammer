import type { Section } from './types';

// Loaded lazily (code-split) so the map paints immediately and we can show the
// "LOADING 53 SECTIONS…" state, exactly like the prototype.
export async function loadSections(): Promise<Section[]> {
  const [a, b] = await Promise.all([
    import('./lessons-1'),
    import('./lessons-2'),
  ]);
  return [...(a.SECTIONS as Section[]), ...(b.SECTIONS as Section[])];
}
