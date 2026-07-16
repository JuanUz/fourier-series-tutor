/**
 * Serie de Fourier en senos de medio intervalo para f(x) = x, 0 < x < π.
 *
 * Deducción:
 *   bn = (2/π) ∫[0,π] x·sin(nx) dx
 *      = (2/π) · [ π·(-1)^(n+1) / n ]   (integración por partes)
 *      = 2·(-1)^(n+1) / n
 *
 *   f(x) ~ Σ_{n=1}^∞ bn·sin(nx)
 */

export function bn(n: number): number {
  return (2 * Math.pow(-1, n + 1)) / n;
}

/** Suma parcial de la serie con N términos, evaluada en x. */
export function fourierApprox(x: number, N: number): number {
  let sum = 0;
  for (let n = 1; n <= N; n++) {
    sum += bn(n) * Math.sin(n * x);
  }
  return sum;
}

/**
 * Extensión periódica impar de f(x) = x (diente de sierra), período 2π.
 * Es la función a la que realmente converge la serie fuera de (0, π).
 */
export function targetFunction(x: number): number {
  const twoPi = 2 * Math.PI;
  let r = ((x + Math.PI) % twoPi + twoPi) % twoPi; // en [0, 2π)
  return r - Math.PI; // en [-π, π)
}

export interface ChartPoint {
  x: number;
  original: number;
  approx: number;
}

export function generateChartData(
  a: number,
  b: number,
  points: number,
  N: number
): ChartPoint[] {
  const data: ChartPoint[] = [];
  const step = (b - a) / Math.max(points - 1, 1);
  for (let i = 0; i < points; i++) {
    const x = a + i * step;
    data.push({
      x: Number(x.toFixed(4)),
      original: Number(targetFunction(x).toFixed(6)),
      approx: Number(fourierApprox(x, N).toFixed(6)),
    });
  }
  return data;
}

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

/** Reduce la fracción 2·(-1)^(n+1) / n a su forma mínima [numerador, denominador]. */
function reducedCoefficient(n: number): [number, number] {
  const num = 2 * Math.pow(-1, n + 1);
  const den = n;
  const g = gcd(num, den);
  return [num / g, den / g];
}

/** Término n-ésimo de la serie en LaTeX, p. ej. "+\\frac{2}{3}\\sin(3x)". */
export function termLatex(n: number): string {
  const [num, den] = reducedCoefficient(n);
  const sign = num >= 0 ? "+" : "-";
  const absNum = Math.abs(num);
  let coeffStr: string;
  if (den === 1) {
    coeffStr = absNum === 1 ? "" : `${absNum}`;
  } else {
    coeffStr = `\\frac{${absNum}}{${den}}`;
  }
  return `${sign} ${coeffStr}\\sin(${n}x)`;
}

/** Término n-ésimo de la serie en texto plano, p. ej. "+ 2/3 sin(3x)". */
export function termPlain(n: number): string {
  const [num, den] = reducedCoefficient(n);
  const sign = num >= 0 ? "+" : "-";
  const absNum = Math.abs(num);
  const coeffStr =
    den === 1 ? (absNum === 1 ? "" : `${absNum} `) : `${absNum}/${den} `;
  return `${sign} ${coeffStr}sin(${n}x)`;
}

/** Construye la suma parcial S_N(x) completa en LaTeX. */
export function partialSumLatex(N: number): string {
  const terms: string[] = [];
  for (let n = 1; n <= N; n++) {
    terms.push(termLatex(n));
  }
  // Quita el signo "+" inicial redundante
  const joined = terms.join(" ");
  return joined.replace(/^\+ /, "");
}

export interface CoefficientRow {
  n: number;
  bn: number;
  plain: string;
}

export function coefficientTable(N: number): CoefficientRow[] {
  const rows: CoefficientRow[] = [];
  for (let n = 1; n <= N; n++) {
    rows.push({ n, bn: bn(n), plain: termPlain(n) });
  }
  return rows;
}
