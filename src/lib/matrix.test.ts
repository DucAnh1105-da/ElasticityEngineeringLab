import { describe, expect, it } from 'vitest';
import { SingularMatrixError, solveLinearSystem } from './matrix';

describe('linear solver', () => {
  it('solves a 2x2 system', () => {
    const r = solveLinearSystem(
      [
        [2, 1],
        [1, 3],
      ],
      [5, 10],
    );
    expect(r.x[0]).toBeCloseTo(1, 12);
    expect(r.x[1]).toBeCloseTo(3, 12);
    expect(r.residualNorm).toBeLessThan(1e-12);
  });

  it('solves a 3x3 system with pivoting', () => {
    const r = solveLinearSystem(
      [
        [0, 2, 1],
        [1, 3, 1],
        [2, 1, 2],
      ],
      [1, 2, 3],
    );
    expect(r.pivoted).toBe(true);
    expect(r.residualNorm).toBeLessThan(1e-12);
    const [rx, ry, rz] = r.residual;
    const [x0, x1, x2] = r.x;
    expect(rx).toBeCloseTo(2 * x0 + x1 - 1, 12);
    expect(ry).toBeCloseTo(x0 + 3 * x1 + x2 - 2, 12);
    expect(rz).toBeCloseTo(2 * x0 + x1 + 2 * x2 - 3, 12);
    // Check by direct substitution.
    const [x0, x1, x2] = r.x;
    expect(2 * x1 + x2).toBeCloseTo(1, 10);
    expect(x0 + 3 * x1 + x2).toBeCloseTo(2, 10);
    expect(2 * x0 + x1 + 2 * x2).toBeCloseTo(3, 10);
    expect(x0).toBeCloseTo(0.8, 10);
    expect(x1).toBeCloseTo(0.2, 10);
    expect(x2).toBeCloseTo(0.6, 10);
  });

  it('throws for a singular matrix', () => {
    expect(() =>
      solveLinearSystem(
        [
          [1, 2],
          [2, 4],
        ],
        [1, 2],
      ),
    ).toThrow(SingularMatrixError);
  });

  it('rejects non-square systems', () => {
    expect(() => solveLinearSystem([[1, 2]], [1])).toThrow(/vuông/);
  });
});