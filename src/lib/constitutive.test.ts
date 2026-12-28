import { describe, expect, it } from 'vitest';
import {
  energyDensityPlaneStress,
  planeStrainFromStrain,
  planeStrainFromStress,
  planeStressFromStrain,
  planeStressFromStress,
  stressFromStrain3D,
  strainFromStress3D,
} from './constitutive';

const E = 200e9;
const nu = 0.3;

describe('isotropic constitutive laws', () => {
  it('round-trips 3D stress/strain', () => {
    const eps: any = [
      [200e-6, 50e-6, 0],
      [50e-6, -100e-6, 0],
      [0, 0, 30e-6],
    ];
    const sigma = stressFromStrain3D(eps, E, nu);
    const eps2 = strainFromStress3D(sigma, E, nu);
    for (let i = 0; i < 3; i += 1) {
      for (let j = 0; j < 3; j += 1) {
        expect(eps2[i][j]).toBeCloseTo(eps[i][j], 12);
      }
    }
  });

  it('plane stress/strain are inverses in their respective assumptions', () => {
    const strain = { ex: 200e-6, ey: -100e-6, gxy: 50e-6 };
    const ps = planeStressFromStrain(strain, E, nu);
    const back = planeStressFromStress({ sx: ps.sigma[0], sy: ps.sigma[1], txy: ps.sigma[2] }, E, nu);
    expect(back.epsilon[0]).toBeCloseTo(strain.ex, 14);
    expect(back.epsilon[1]).toBeCloseTo(strain.ey, 14);
    expect(back.epsilon[2]).toBeCloseTo(strain.gxy, 14);
    expect(ps.sigmaZ).toBe(0);\n    expect(ps.sigma[0]).toBeCloseTo(37.362637363e6, 3);\n    expect(ps.sigma[1]).toBeCloseTo(-8.791208791e6, 3);\n    expect(ps.sigma[2]).toBeCloseTo(3.846153846e6, 3);

    const pe = planeStrainFromStrain(strain, E, nu);
    const backPe = planeStrainFromStress({ sx: pe.sigma[0], sy: pe.sigma[1], txy: pe.sigma[2] }, E, nu);
    expect(backPe.epsilon[0]).toBeCloseTo(strain.ex, 12);
    expect(backPe.epsilon[1]).toBeCloseTo(strain.ey, 12);
    expect(backPe.epsilon[2]).toBeCloseTo(strain.gxy, 12);
    expect(pe.epsilonZ).toBe(0);\n    expect(pe.sigma[0]).toBeCloseTo(44.423076923e6, 3);\n    expect(pe.sigma[1]).toBeCloseTo(-4.038461538e6, 3);\n    expect(pe.sigmaZ).toBeCloseTo(12.115384615e6, 3);\n    expect(backPe.sigmaZ).toBeCloseTo(pe.sigmaZ, 3);
  });

  it('plane-stress energy matches the 2D work formula', () => {
    const sx = 100e6;
    const sy = 50e6;
    const txy = 20e6;
    const ex = 200e-6;
    const ey = 100e-6;
    const gxy = 100e-6;
    expect(energyDensityPlaneStress(sx, sy, txy, ex, ey, gxy)).toBeCloseTo(
      0.5 * (sx * ex + sy * ey + txy * gxy),
      6,
    );
  });

  it('rejects invalid elastic constants', () => {
    expect(() => planeStressFromStrain({ ex: 0, ey: 0, gxy: 0 }, -1, 0.3)).toThrow(/E/);
    expect(() => planeStressFromStrain({ ex: 0, ey: 0, gxy: 0 }, E, 0.6)).toThrow(/Poisson/);
  });
});