export const COLORS = ["#E34F55", "#2878E8", "#F2B705", "#1E7B46", "#FF9F43", "#8E5BD9"];   // felt-tip colours, visible on paper

export interface BurstSpec { x: number; y: number; size: number; delay: number; color: string }

/** Where and when each burst goes off: spread over the upper part of the screen, one after another. `rand` is injected for tests. */
export function burstSpecs(count: number, rand: () => number = Math.random): BurstSpec[] {
  return Array.from({ length: count }, (_, i) => ({
    x: 12 + rand() * 76,                                  // % of the screen width
    y: 12 + rand() * 50,                                  // % of the screen height (the upper part, where the sky is)
    size: 180 + rand() * 220,                             // px, final diameter of the biggest circle
    delay: i * 0.38 + rand() * 0.25,                      // s, staggered so they go off one after another
    color: COLORS[Math.floor(rand() * COLORS.length)],
  }));
}
