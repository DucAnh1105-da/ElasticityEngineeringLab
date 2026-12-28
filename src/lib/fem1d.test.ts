import { describe, expect, it } from 'vitest';
import { createBarModel, solveFem1D } from './fem1d';

const EA = 2e9; // N
const L = 2; // m
const A = 0.01;
const E = EA / A;

describe('1D bar FEM', () => {
  it('matches the exact tip deflection for a tip load with one element', () => {
    const model = createBarModel({ length: L, E, A, elements: 1, loadCase: 'tip', tipLoad: 10000 });
    const r = solveFem1D(model);
    expect(r.tipFem).toBeCloseTo(10000 * L / EA, 12);
    expect(r.relativeError).toBeLessThan(1e-12);
    expect(r.elementStresses[0]).toBeCloseTo(10000 / A, 10);
  });

  it('converges for a distributed axial load', () => {
    const p = 10000; // N/m
    const errors: number[] = [];
    for (const n of [1, 2, 4, 8, 16, 32, 64]) {
      const model = createBarModel({ length: L, E, A, elements: n, loadCase: 'distributed', distributedLoad: p });
      const r = solveFem1D(model);
      expect(r.reactions[0]).toBeCloseTo(-p * L, 6);
      expect(r.reactions.slice(1).every((v) => Math.abs(v) < 1e-6)).toBe(true);
      // Constant axial load: nodal displacements are exact for linear elements.
      expect(r.relativeError).toBeLessThan(1e-12);
      // Element stress vs exact stress at the right endpoint decreases with refinement.
      let maxErr = 0;
      r.elementStresses.forEach((stress, idx) => {
        const xRight = (idx + 1) * (L / n);
        const exact = (p * (L - xRight)) / A;
        maxErr = Math.max(maxErr, Math.abs(stress - exact));
      });
      errors.push(maxErr / (p * L / A));
    }
    for (let i = 1; i < errors.length; i += 1) {
      expect(errors[i]).toBeLessThan(errors[i - 1]);
    }
    expect(errors[errors.length - 1]).toBeLessThan(0.01);
    expect(errors[errors.length - 1]).toBeLessThan(errors[0] / 8);
  });

  it('computes element forces and exact nodal values', () => {
    const model = createBarModel({ length: L, E, A, elements: 2, loadCase: 'distributed', distributedLoad: 5000 });
    const r = solveFem1D(model);
    expect(r.u[0]).toBe(0);
    expect(r.exactAtNodes[0]).toBe(0);
    expect(r.elementForces).toHaveLength(2);
    expect(r.elementStresses).toHaveLength(2);
    expect(Number.isFinite(r.maxError)).toBe(true);
  });

  it('uses the correct piecewise exact solution for an interior fixed node', () => {
    const tipModel = createBarModel({ length: L, E, A, elements: 4, fixedNode: 2, loadCase: 'tip', tipLoad: 10000 });
    const tip = solveFem1D(tipModel);
    expect(tip.u[0]).toBeCloseTo(0, 12);
    expect(tip.u[1]).toBeCloseTo(0, 12);
    expect(tip.u[2]).toBeCloseTo(0, 12);
    expect(tip.tipFem).toBeCloseTo(10000 * (L / 2) / EA, 12);
    expect(tip.maxError).toBeLessThan(1e-12);

    const p = 10000;
    const distributedModel = createBarModel({ length: L, E, A, elements: 4, fixedNode: 2, loadCase: 'distributed', distributedLoad: p });
    const distributed = solveFem1D(distributedModel);
    expect(distributed.u[2]).toBeCloseTo(0, 12);
    expect(distributed.maxError).toBeLessThan(1e-12);
    expect(distributed.tipFem).toBeCloseTo((p / EA) * 0.5, 12);
  });

  it('rejects invalid geometry/load', () => {
    expect(() => createBarModel({ length: 0, E, A, elements: 1, loadCase: 'tip', tipLoad: 1 })).toThrow();
    expect(() => createBarModel({ length: L, E, A: 0, elements: 1, loadCase: 'tip', tipLoad: 1 })).toThrow();
    expect(() => createBarModel({ length: L, E, A, elements: 1, loadCase: 'tip', tipLoad: 0 })).toThrow();
  });
});