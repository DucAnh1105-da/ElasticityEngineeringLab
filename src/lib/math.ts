export type Vec3 = number[];
export type Matrix3 = number[][];

export const zero3 = (): Matrix3 => [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];

export const identity3 = (): Matrix3 => [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

export const clone3 = (a: Matrix3): Matrix3 => a.map((row) => [...row]);

export const add3 = (a: Matrix3, b: Matrix3): Matrix3 =>
  a.map((row, i) => row.map((v, j) => v + b[i][j]));

export const scale3 = (a: Matrix3, s: number): Matrix3 =>
  a.map((row) => row.map((v) => v * s));

export const transpose3 = (a: Matrix3): Matrix3 =>
  a.map((row, i) => a.map((r) => r[i]));

export const multiply3 = (a: Matrix3, b: Matrix3): Matrix3 =>
  a.map((row, i) =>
    row.map((_, k) => a[i].reduce((sum, v, j) => sum + v * b[j][k], 0)),
  );

export const trace3 = (a: Matrix3): number => a[0][0] + a[1][1] + a[2][2];

export const determinant3 = (a: Matrix3): number => {
  const [a00, a01, a02] = a[0];
  const [a10, a11, a12] = a[1];
  const [a20, a21, a22] = a[2];
  return (
    a00 * (a11 * a22 - a12 * a21) -
    a01 * (a10 * a22 - a12 * a20) +
    a02 * (a10 * a21 - a11 * a20)
  );
};

export const doubleContract3 = (a: Matrix3, b: Matrix3): number =>
  a.reduce((sum, row, i) => sum + row.reduce((s2, v, j) => s2 + v * b[i][j], 0), 0);

/** Symmetric 3x3 invariants I1, I2, I3 (principal invariants). */
export function invariants3(a: Matrix3): { I1: number; I2: number; I3: number } {
  const I1 = trace3(a);
  const I2 =
    a[0][0] * a[1][1] +
    a[1][1] * a[2][2] +
    a[2][2] * a[0][0] -
    a[0][1] ** 2 -
    a[0][2] ** 2 -
    a[1][2] ** 2;
  const I3 = determinant3(a);
  return { I1, I2, I3 };
}

function jacobiEigen(a0: Matrix3): { values: number[]; vectors: Matrix3 } {
  const a = clone3(a0);
  const v: Matrix3 = identity3();
  const tolerance = 1e-14;

  for (let iter = 0; iter < 100; iter += 1) {
    let p = 0;
    let q = 1;
    let largest = Math.abs(a[0][1]);
    for (let i = 0; i < 3; i += 1) {
      for (let j = i + 1; j < 3; j += 1) {
        if (Math.abs(a[i][j]) > largest) {
          largest = Math.abs(a[i][j]);
          p = i;
          q = j;
        }
      }
    }
    if (largest < tolerance) break;

    const theta = 0.5 * Math.atan2(2 * a[p][q], a[q][q] - a[p][p]);
    const c = Math.cos(theta);
    const s = Math.sin(theta);

    // A' = J^T A J with J = [[c, s], [-s, c]] on the (p,q) plane.
    for (let k = 0; k < 3; k += 1) {
      if (k === p || k === q) continue;
      const akp = a[k][p];
      const akq = a[k][q];
      a[k][p] = c * akp - s * akq;
      a[p][k] = a[k][p];
      a[k][q] = s * akp + c * akq;
      a[q][k] = a[k][q];
    }

    const app = a[p][p];
    const aqq = a[q][q];
    const apq = a[p][q];
    a[p][p] = c * c * app - 2 * s * c * apq + s * s * aqq;
    a[q][q] = s * s * app + 2 * s * c * apq + c * c * aqq;
    a[p][q] = 0;
    a[q][p] = 0;

    // V <- V J
    const vcp = v[0][p];
    const vcq = v[0][q];
    v[0][p] = c * vcp - s * vcq;
    v[0][q] = s * vcp + c * vcq;
    for (let k = 1; k < 3; k += 1) {
      const vkp = v[k][p];
      const vkq = v[k][q];
      v[k][p] = c * vkp - s * vkq;
      v[k][q] = s * vkp + c * vkq;
    }
  }

  return { values: [a[0][0], a[1][1], a[2][2]], vectors: v };
}

export interface Eigensystem {
  eigenvalues: number[];
  eigenvectors: Matrix3;
}

/** Eigen-decomposition of a symmetric 3x3 matrix via cyclic Jacobi rotations. */
export function eigenSymmetric3(a: Matrix3): Eigensystem {
  const sym: Matrix3 = clone3(a);
  for (let i = 0; i < 3; i += 1) {
    for (let j = 0; j < 3; j += 1) {
      const avg = 0.5 * (sym[i][j] + sym[j][i]);
      sym[i][j] = avg;
      sym[j][i] = avg;
    }
  }
  const { values, vectors } = jacobiEigen(sym);
  // Sort descending.
  const order = values.map((_, i) => i).sort((i, j) => values[j] - values[i]);
  return {
    eigenvalues: order.map((i) => values[i]),
    eigenvectors: vectors.map((row) => order.map((i) => row[i])),
  };
}

export interface Principal3D {
  principalStresses: number[];
  principalDirections: Matrix3;
  maxShear: number;
  meanStress: number;
  invariants: { I1: number; I2: number; I3: number };
}

export function principalStress3D(sigma: Matrix3): Principal3D {
  const { eigenvalues, eigenvectors } = eigenSymmetric3(sigma);
  const [s1, s2, s3] = eigenvalues;
  return {
    principalStresses: [s1, s2, s3],
    principalDirections: eigenvectors,
    maxShear: (s1 - s3) / 2,
    meanStress: (s1 + s2 + s3) / 3,
    invariants: invariants3(sigma),
  };
}

export function rotation2(theta: number): Matrix3 {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  // 3x3 embedding: columns are e1' = (c, s, 0), e2' = (-s, c, 0), e3' = (0, 0, 1).
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1],
  ];
}

/** 2D stress transformation: sigma' = Q sigma Q^T, Q built from theta. */
export function transformStress2D(sigma2: [number, number, number], theta: number): [number, number, number] {
  const [sx, sy, txy] = sigma2;
  const q = rotation2(theta);
  const full: Matrix3 = [
    [sx, txy, 0],
    [txy, sy, 0],
    [0, 0, 0],
  ];
  const out = multiply3(multiply3(q, full), transpose3(q));
  return [out[0][0], out[1][1], out[0][1]];
}

export function principal2D(sigma2: [number, number, number]): {
  s1: number;
  s2: number;
  thetaP: number;
  radius: number;
  center: number;
} {
  const [sx, sy, txy] = sigma2;
  const center = (sx + sy) / 2;
  const radius = Math.sqrt(((sx - sy) / 2) ** 2 + txy ** 2);
  const thetaP = 0.5 * Math.atan2(2 * txy, sx - sy);
  return { s1: center + radius, s2: center - radius, thetaP, radius, center };
}

export interface MohrCircle {
  center: number;
  radius: number;
  points: { label: string; x: number; y: number }[];
}

export function mohrCircle2D(sigma2: [number, number, number]): MohrCircle {
  const [sx, sy, txy] = sigma2;
  const center = (sx + sy) / 2;
  const radius = Math.sqrt(((sx - sy) / 2) ** 2 + txy ** 2);
  return {
    center,
    radius,
    points: [
      { label: 'σx', x: sx, y: txy },
      { label: 'σy', x: sy, y: -txy },
      { label: 'σ1', x: center + radius, y: 0 },
      { label: 'σ2', x: center - radius, y: 0 },
    ],
  };
}

export function strainEnergyDensity3D(sigma: Matrix3, epsilon: Matrix3): number {
  return 0.5 * doubleContract3(sigma, epsilon);
}

export function volumetricStrain(epsilon: Matrix3): number {
  return epsilon[0][0] + epsilon[1][1] + epsilon[2][2];
}

export function hydrostaticStress(sigma: Matrix3): number {
  return trace3(sigma) / 3;
}

export function deviatoric3(sigma: Matrix3): Matrix3 {
  const p = hydrostaticStress(sigma);
  return sigma.map((row, i) => row.map((v, j) => v - (i === j ? p : 0)));
}