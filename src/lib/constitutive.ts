import { Matrix3 } from './math';

export interface IsotropicConstants {
  E: number;
  nu: number;
  lambda: number;
  mu: number;
}

export function isotropicLamé(E: number, nu: number): IsotropicConstants {
  if (!(E > 0)) throw new Error('Mô đun đàn hồi E phải lớn hơn 0.');
  if (!(nu > -1 && nu < 0.5)) throw new Error('Hệ số Poisson nu phải nằm trong (-1, 0.5).');
  return {
    E,
    nu,
    lambda: (E * nu) / ((1 + nu) * (1 - 2 * nu)),
    mu: E / (2 * (1 + nu)),
  };
}

/** σ = λ tr(ε) I + 2μ ε, for an isotropic linear elastic material. */
export function stressFromStrain3D(eps: Matrix3, E: number, nu: number): Matrix3 {
  const { lambda, mu } = isotropicLamé(E, nu);
  const trace = eps[0][0] + eps[1][1] + eps[2][2];
  return eps.map((row, i) =>
    row.map((v, j) => lambda * trace * (i === j ? 1 : 0) + 2 * mu * v),
  );
}

/** ε = (1/(2μ)) σ - (ν/(2μ(1+ν))) tr(σ) I, for an isotropic linear elastic material. */
export function strainFromStress3D(sigma: Matrix3, E: number, nu: number): Matrix3 {
  const { mu } = isotropicLamé(E, nu);
  const trace = sigma[0][0] + sigma[1][1] + sigma[2][2];
  const coeff = nu / (2 * mu * (1 + nu));
  return sigma.map((row, i) =>
    row.map((v, j) => (i === j ? v / (2 * mu) - coeff * trace : v / (2 * mu))),
  );
}

export interface PlaneStressInputs {
  ex: number;
  ey: number;
  gxy: number;
}

export interface PlaneStressOutputs {
  sigma: [number, number, number];
  epsilon: [number, number, number];
  epsilonZ: number;
  sigmaZ: number;
}

/**
 * Plane stress: σz = τxz = τyz = 0. The out-of-plane strain follows from
 * εz = -ν/(E)(σx + σy). Engineering shear γxy is used for the in-plane input.
 */
export function planeStressFromStrain({ ex, ey, gxy }: PlaneStressInputs, E: number, nu: number): PlaneStressOutputs {
  const { mu } = isotropicLamé(E, nu);
  // Invert the 3D law with σz = 0: solve the 3x3 in-plane block.
  // σx = (E/(1-ν²))(εx + ν εy), σy = (E/(1-ν²))(εy + ν εx), τxy = G γxy.
  const factor = E / (1 - nu * nu);
  const sx = factor * (ex + nu * ey);
  const sy = factor * (ey + nu * ex);
  const txy = mu * gxy;
  const ez = -(nu / E) * (sx + sy);
  return {
    sigma: [sx, sy, txy],
    epsilon: [ex, ey, gxy],
    epsilonZ: ez,
    sigmaZ: 0,
  };
}

export interface PlaneStrainOutputs {
  sigma: [number, number, number];
  epsilon: [number, number, number];
  epsilonZ: number;
  sigmaZ: number;
}

/**
 * Plane strain: εz = γxz = γyz = 0. The in-plane law can be written
 * with E' = E/(1-ν²), ν' = ν/(1-ν). The out-of-plane stress is generally
 * nonzero: σz = λ(εx + εy).
 */
export function planeStrainFromStrain({ ex, ey, gxy }: PlaneStressInputs, E: number, nu: number): PlaneStrainOutputs {
  const { lambda, mu } = isotropicLamé(E, nu);
  const Eprime = E / (1 - nu * nu);
  const nuprime = nu / (1 - nu);
  const factor = Eprime / (1 - nuprime * nuprime);
  const sx = factor * (ex + nuprime * ey);
  const sy = factor * (ey + nuprime * ex);
  const txy = mu * gxy;
  const sz = lambda * (ex + ey);
  return {
    sigma: [sx, sy, txy],
    epsilon: [ex, ey, gxy],
    epsilonZ: 0,
    sigmaZ: sz,
  };
}

export interface PlaneStressFromStressInputs {
  sx: number;
  sy: number;
  txy: number;
}

export interface PlaneStressFromStressOutputs {
  epsilon: [number, number, number];
  epsilonZ: number;
}

export function planeStressFromStress({ sx, sy, txy }: PlaneStressFromStressInputs, E: number, nu: number): PlaneStressFromStressOutputs {
  const factor = 1 / E;
  const ex = factor * (sx - nu * sy);
  const ey = factor * (sy - nu * sx);
  const gxy = (2 * (1 + nu) * txy) / E;
  const ez = -(nu / E) * (sx + sy);
  return { epsilon: [ex, ey, gxy], epsilonZ: ez };
}

export interface PlaneStrainFromStressInputs {
  sx: number;
  sy: number;
  txy: number;
}

export interface PlaneStrainFromStressOutputs {
  epsilon: [number, number, number];
  epsilonZ: number;
  sigmaZ: number;
}

export function planeStrainFromStress({ sx, sy, txy }: PlaneStrainFromStressInputs, E: number, nu: number): PlaneStrainFromStressOutputs {
  const { mu } = isotropicLamé(E, nu);
  const Eprime = E / (1 - nu * nu);
  const nuprime = nu / (1 - nu);
  const ex = (sx - nuprime * sy) / Eprime;
  const ey = (sy - nuprime * sx) / Eprime;
  const gxy = txy / mu;
  const sz = nu * (sx + sy);
  return { epsilon: [ex, ey, gxy], epsilonZ: 0, sigmaZ: sz };
}

/** Strain energy density for a full 3D state, in consistent units. */
export function energyDensity3D(sigma: Matrix3, epsilon: Matrix3): number {
  let sum = 0;
  for (let i = 0; i < 3; i += 1) {
    for (let j = 0; j < 3; j += 1) sum += sigma[i][j] * epsilon[i][j];
  }
  return 0.5 * sum;
}

/** Plane-stress strain energy density (only in-plane terms; σz = 0). */
export function energyDensityPlaneStress(
  sx: number,
  sy: number,
  txy: number,
  ex: number,
  ey: number,
  gxy: number,
): number {
  return 0.5 * (sx * ex + sy * ey + txy * gxy);
}

/** Plane-strain strain energy density (εz = 0, σz nonzero but does no work). */
export function energyDensityPlaneStrain(
  sx: number,
  sy: number,
  txy: number,
  ex: number,
  ey: number,
  gxy: number,
): number {
  return 0.5 * (sx * ex + sy * ey + txy * gxy);
}