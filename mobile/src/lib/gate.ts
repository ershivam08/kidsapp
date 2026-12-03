/** Parental gate: an arithmetic question that requires adult reading/multiplication. */
export function makeGate(rnd: () => number = Math.random) {
  const a = 6 + Math.floor(rnd() * 7); // 6..12
  const b = 3 + Math.floor(rnd() * 7); // 3..9
  return { a, b, answer: a * b };
}
export const checkGate = (g: { answer: number }, input: string) => parseInt(input, 10) === g.answer;
