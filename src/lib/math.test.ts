import { describe, expect, it } from 'vitest';
import {
  doubleContract3,
  eigenSymmetric3,
  invariants3,
  mohrCircle2D,
  principal2D,
  principalStress3D,
  rotation2,
  transformStress2D,
  type Matrix3,
} from './math';

const diag: Matrix3 = [
  [100, 0, 0],
  [0, 50, 0],
  [0, 0, -20],
];

describe('tensor algebra', () => {
  it('computes invariants and principal stresses for a diagonal tensor', () => {
    const inv = invariants3(diag);
    expect(inv.I1).toBeCloseTo(130, 10);
    expect(inv.I2).toBeCloseTo(100 * 50 + 50 * -20 + -20 * 100, 10);
    expect(inv.I3).toBeCloseTo(-100000, 10);

    const p = principalStress3D(diag);
    expect(p.principalStresses[0]).toBeCloseTo(100, 10);
    expect(p.principalStresses[1]).toBeCloseTo(50, 10);
    expect(p.principalStresses[2]).toBeCloseTo(-20, 10);
    expect(p.maxShear).toBeCloseTo(60, 10);
    expect(p.meanStress).toBeCloseTo(130 / 3, 10);
  });

  it('diagonalizes a symmetric tensor with off-diagonal terms', () => {
    const a: Matrix3 = [
      [4, 1, 0],
      [1, 3, 0],
      [0, 0, 2],
    ];
    const { eigenvalues, eigenvectors } = eigenSymmetric3(a);
    expect(eigenvalues[0]).toBeCloseTo((7 + Math.sqrt(5)) / 2, 10);
    expect(eigenvalues[1]).toBeCloseTo((7 - Math.sqrt(5)) / 2, 10);
    expect(eigenvalues[2]).toBeCloseTo(2, 10);

    // Reconstruct A = V diag(λ) V^T.
    const reconstructed = eigenvectors.map((row, i) =>
      row.map((_, k) => eigenvectors[i].reduce((sum, v, j) => sum + v * eigenvalues[j] * eigenvectors[k][j], 0)),
    );
    for (let i = 0; i < 3; i += 1) {
      for (let j = 0; j < 3; j += 1) {
        expect(reconstructed[i][j]).toBeCloseTo(a[i][j], 9);
      }
    }
  });

  it('computes 2D principal stresses and Mohr circle', () => {
    const p = principal2D([100, 40, 30]);
    expect(p.s1).toBeCloseTo(112.4264, 4);
    expect(p.s2).toBeCloseTo(27.5736, 4);
    expect(p.thetaP).toBeCloseTo(Math.PI / 8, 10);
    const m = mohrCircle2D([100, 40, 30]);
    expect(m.center).toBe(70);
    expect(m.radius).toBeCloseTo(Math.sqrt(30 ** 2 + 30 ** 2), 10);
  });

  it('transforms a stress tensor and preserves invariants', () => {
    const sigma: Matrix3 = [
      [100, 30, 0],
      [30, 50, 0],
      [0, 0, -20],
    ];
    const before = invariants3(sigma);
    const rotated = transformStress2D([100, 50, 30], Math.PI / 6);
    const full: Matrix3 = [
      [rotated[0], rotated[2], 0],
      [rotated[2], rotated[1], 0],
      [0, 0, -20],
    ];
    const after = invariants3(full);
    expect(after.I1).toBeCloseTo(before.I1, 9);
    expect(after.I3).toBeCloseTo(before.I3, 9);
    // At theta = 0 the state is unchanged.
    const zero = transformStress2D([100, 50, 30], 0);
    expect(zero[0]).toBeCloseTo(100, 10);
    expect(zero[1]).toBeCloseTo(50, 10);
    expect(zero[2]).toBeCloseTo(30, 10);
    // rotation2 is a proper rotation in the xy-plane.
    const q = rotation2(Math.PI / 2);
    expect(q[0][0]).toBeCloseTo(0, 10);
    expect(q[1][1]).toBeCloseTo(0, 10);
    expect(q[0][1]).toBeCloseTo(-1, 10);
    expect(q[1][0]).toBeCloseTo(1, 10);
  });

  it('computes double contraction', () => {
    const a: Matrix3 = [
      [1, 2, 0],
      [2, 3, 0],
      [0, 0, 4],
    ];
    const b: Matrix3 = [
      [2, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ];
    expect(doubleContract3(a, b)).toBeCloseTo(2 + 3 + 4, 10);
  });
});