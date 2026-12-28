import { solveLinearSystem } from './matrix';

export type LoadCase = 'tip' | 'distributed';

export interface BarElement {
  id: number;
  nodeA: number;
  nodeB: number;
  L: number;
  EA: number;
}

export interface BarModel {
  name: string;
  length: number;
  E: number;
  A: number;
  elements: BarElement[];
  nodes: number[];
  fixedNode: number;
  loadCase: LoadCase;
  tipLoad?: number;
  distributedLoad?: number;
}

export interface Fem1DResult {
  nodes: number[];
  K: number[][];
  F: number[];
  freeDofs: number[];
  u: number[];
  elementForces: number[];
  elementStresses: number[];
  reactions: number[];
  exactAtNodes: number[];
  tipExact: number;
  tipFem: number;
  maxError: number;
  relativeError: number;
}

export function createBarModel(params: {
  length: number;
  E: number;
  A: number;
  elements: number;
  fixedNode?: number;
  loadCase?: LoadCase;
  tipLoad?: number;
  distributedLoad?: number;
  name?: string;
}): BarModel {
  const { length, E, A, elements: nElements } = params;
  if (!(length > 0)) throw new Error('Chiều dài phải lớn hơn 0.');
  if (!(E > 0) || !(A > 0)) throw new Error('E và diện tích A phải lớn hơn 0.');
  if (!Number.isInteger(nElements) || nElements < 1) throw new Error('Số phần tử phải là số nguyên dương.');
  const fixedNode = params.fixedNode ?? 0;
  if (!Number.isInteger(fixedNode) || fixedNode < 0 || fixedNode > nElements) throw new Error('Nút cố định phải là chỉ số nguyên trong [0, số phần tử].');
  const loadCase = params.loadCase ?? 'tip';
  if (loadCase === 'tip' && !(params.tipLoad && params.tipLoad > 0)) {
    throw new Error('Với tải trọng đầu đề, cần tải trọng P > 0.');
  }
  if (loadCase === 'distributed' && !(params.distributedLoad && params.distributedLoad > 0)) {
    throw new Error('Với tải phân bố, cần cường độ p > 0.');
  }

  const elements: BarElement[] = Array.from({ length: nElements }, (_, i) => ({
    id: i + 1,
    nodeA: i,
    nodeB: i + 1,
    L: length / nElements,
    EA: E * A,
  }));

  return {
    name: params.name ?? `Cantilever ${nElements} element${nElements > 1 ? 's' : ''}`,
    length,
    E,
    A,
    elements,
    nodes: Array.from({ length: nElements + 1 }, (_, i) => i * (length / nElements)),
    fixedNode,
    loadCase,
    tipLoad: params.tipLoad,
    distributedLoad: params.distributedLoad,
  };
}

export function solveFem1D(model: BarModel): Fem1DResult {
  const nNodes = model.elements.length + 1;
  const K: number[][] = Array.from({ length: nNodes }, () => new Array<number>(nNodes).fill(0));
  const loads = new Array<number>(nNodes).fill(0);

  for (const el of model.elements) {
    const k = el.EA / el.L;
    K[el.nodeA][el.nodeA] += k;
    K[el.nodeB][el.nodeB] += k;
    K[el.nodeA][el.nodeB] -= k;
    K[el.nodeB][el.nodeA] -= k;
  }

  if (model.loadCase === 'tip') {
    loads[nNodes - 1] = model.tipLoad ?? 0;
  } else {
    const p = model.distributedLoad ?? 0;
    for (const el of model.elements) {
      loads[el.nodeA] += (p * el.L) / 2;
      loads[el.nodeB] += (p * el.L) / 2;
    }
  }
  const F = loads;

  const fixed = new Set([model.fixedNode]);
  const freeDofs = Array.from({ length: nNodes }, (_, i) => i).filter((i) => !fixed.has(i));
  if (freeDofs.length === 0) throw new Error('Mô hình không có tự do tự do; không thể giải.');

  const Kff = freeDofs.map((i) => freeDofs.map((j) => K[i][j]));
  const Ff = freeDofs.map((i) => F[i]);
  const solved = solveLinearSystem(Kff, Ff);
  const u = new Array<number>(nNodes).fill(0);
  freeDofs.forEach((dof, idx) => {
    u[dof] = solved.x[idx];
  });

  const elementForces = model.elements.map((el) => (el.EA * (u[el.nodeB] - u[el.nodeA])) / el.L);
  const elementStresses = elementForces.map((N) => N / model.A);
  const reactions = K.map((row, i) => row.reduce((sum, v, j) => sum + v * u[j], 0) - F[i]);

  const exactAtNodes = model.nodes.map((x) => {
    if (model.loadCase === 'tip') {
      return x < model.nodes[model.fixedNode] ? 0 : ((model.tipLoad ?? 0) * (x - model.nodes[model.fixedNode])) / (model.E * model.A);
    }
    const p = model.distributedLoad ?? 0;
    const fixedX = model.nodes[model.fixedNode];
    const exact = x <= fixedX
      ? (p * (fixedX * fixedX - x * x)) / (2 * model.E * model.A)
      : (p / (model.E * model.A)) * (model.length * (x - fixedX) - (x * x - fixedX * fixedX) / 2);
    return exact;
  });
  const maxError = Math.max(...model.nodes.map((x, i) => Math.abs(u[i] - exactAtNodes[i])));
  const tipExact = exactAtNodes[nNodes - 1];
  const tipFem = u[nNodes - 1];
  const relativeError = tipExact === 0 ? 0 : Math.abs(tipFem - tipExact) / Math.abs(tipExact);

  return {
    nodes: model.nodes,
    K,
    F,
    freeDofs,
    u,
    elementForces,
    elementStresses,
    reactions,
    exactAtNodes,
    tipExact,
    tipFem,
    maxError,
    relativeError,
  };
}