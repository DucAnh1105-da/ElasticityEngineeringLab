export class SingularMatrixError extends Error {
  constructor(message = 'Ma trận suy biến hoặc gần suy biến; hệ phương trình không có nghiệm duy nhất.') {
    super(message);
    this.name = 'SingularMatrixError';
  }
}

export interface LinearSystemResult {
  x: number[];
  residual: number[];
  residualNorm: number;
  iterations: number;
  pivoted: boolean;
}

/**
 * Solve A x = b with Gaussian elimination and partial pivoting.
 * A must be square and non-singular. The original matrices are not modified.
 */
export function solveLinearSystem(
  Ain: number[][],
  bin: number[],
  tolerance = 1e-12,
): LinearSystemResult {
  const n = bin.length;
  if (Ain.length !== n || Ain.some((row) => row.length !== n)) {
    throw new Error('Ma trận A phải là ma trận vuông cỡ n x n và b phải có n phần tử.');
  }

  const a = Ain.map((row) => [...row]);
  const b = [...bin];
  let pivoted = false;

  for (let col = 0; col < n; col += 1) {
    let pivotRow = col;
    let pivot = Math.abs(a[col][col]);
    for (let r = col + 1; r < n; r += 1) {
      if (Math.abs(a[r][col]) > pivot) {
        pivot = Math.abs(a[r][col]);
        pivotRow = r;
      }
    }
    const scale = Math.max(...a.map((row) => Math.abs(row[col])), 1e-300);
    if (pivot <= tolerance * scale) {
      throw new SingularMatrixError();
    }
    if (pivotRow !== col) {
      [a[col], a[pivotRow]] = [a[pivotRow], a[col]];
      [b[col], b[pivotRow]] = [b[pivotRow], b[col]];
      pivoted = true;
    }
    for (let r = col + 1; r < n; r += 1) {
      const factor = a[r][col] / a[col][col];
      if (factor === 0) continue;
      for (let c = col; c < n; c += 1) a[r][c] -= factor * a[col][c];
      b[r] -= factor * b[col];
    }
  }

  const x = new Array<number>(n).fill(0);
  for (let r = n - 1; r >= 0; r -= 1) {
    let sum = b[r];
    for (let c = r + 1; c < n; c += 1) sum -= a[r][c] * x[c];
    x[r] = sum / a[r][r];
  }

  // Report the residual of the original system, not the eliminated triangular system.\n  const residual = Ain.map((row, i) => row.reduce((sum, v, j) => sum + v * x[j], 0) - bin[i]);
  return {
    x,
    residual,
    residualNorm: Math.hypot(...residual),
    iterations: n,
    pivoted,
  };
}

export function residualNorm(A: number[][], x: number[], b: number[]): number {
  return Math.hypot(...A.map((row, i) => row.reduce((sum, v, j) => sum + v * x[j], 0) - b[i]));
}