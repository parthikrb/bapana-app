// Cents-based money math. Floats lie.
export function addCents(a: number, b: number): number {
  return Math.round(a) + Math.round(b);
}

export function splitEvenly(totalCents: number, ways: number): number[] {
  if (ways <= 0) throw new Error("ways must be > 0");
  const base = Math.floor(totalCents / ways);
  const remainder = totalCents - base * ways;
  return Array.from({ length: ways }, (_, i) => base + (i < remainder ? 1 : 0));
}
