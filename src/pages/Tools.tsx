import { useMemo, useState, type ReactNode } from 'react';
import {
  deviatoric3,
  hydrostaticStress,
  invariants3,
  mohrCircle2D,
  principal2D,
  principalStress3D,
  transformStress2D,
  type Matrix3,
} from '../lib/math';
import {
  planeStrainFromStrain,
  planeStrainFromStress,
  planeStressFromStrain,
  planeStressFromStress,
  stressFromStrain3D,
  strainFromStress3D,
  energyDensityPlaneStress,
  energyDensityPlaneStrain,
} from '../lib/constitutive';
import { solveLinearSystem, SingularMatrixError } from '../lib/matrix';
import { Badge, Button, Card, Field, PageHeader } from '../components/ui';
import { MathView } from '../components/Math';
import { fmt } from '../lib/format';

type Tab = 'tensor' | 'constitutive' | 'matrix';

function ToolShell({ title, en, intro, children, formula, conditions, verification }: {
  title: string; en: string; intro: string; children: ReactNode;
  formula: string; conditions: string; verification: string;
}) {
  return (
    <div className="page">
      <PageHeader kicker="Calculation Tools" title={title} titleEn={en} intro={intro} />
      <Card className="tool-spec">
        <h3>Công thức và điều kiện áp dụng</h3>
        <MathView tex={formula} display />
        <div className="spec-grid">
          <div><strong>Điều kiện</strong><span>{conditions}</span></div>
          <div><strong>Kiểm chứng</strong><span>{verification}</span></div>
        </div>
      </Card>
      {children}
    </div>
  );
}

function MatrixOutput({ value, label }: { value: number[][]; label: string }) {
  return (
    <div>
      <strong>{label}</strong>
      <div className="matrix-output">{value.map((row) => row.map((v) => fmt(v)).join(' ')).join('\n')}</div>
    </div>
  );
}

function TensorTool() {
  const [matrix, setMatrix] = useState<number[][]>([
    [100, 30, 0],
    [30, 50, 0],
    [0, 0, -20],
  ]);
  const [theta, setTheta] = useState(15);

  const set = (i: number, j: number, value: string) => {
    const next = matrix.map((row) => [...row]);
    next[i][j] = Number(value);
    setMatrix(next);
  };

  const valid = matrix.every((row) => row.every((v) => Number.isFinite(v)));
  const symmetric = valid && matrix.every((row, i) => row.every((v, j) => Math.abs(v - matrix[j][i]) < 1e-9));
  const p = valid ? principalStress3D(matrix) : null;
  const plane: [number, number, number] = valid ? [matrix[0][0], matrix[1][1], matrix[0][1]] : [0, 0, 0];
  const rotated = valid ? transformStress2D(plane, theta) : [0, 0, 0];
  const mohr = valid ? mohrCircle2D(plane) : { center: 0, radius: 0, points: [] };
  const planePrincipal = valid ? principal2D(plane) : { s1: 0, s2: 0, thetaP: 0, radius: 0, center: 0 };
  const dev = valid ? deviatoric3(matrix) : null;
  const hydro = valid ? hydrostaticStress(matrix) : 0;

  const preset = (m: number[][]) => setMatrix(m);

  return (
    <ToolShell
      title="Tensor ứng suất"
      en="Stress tensor invariants, principal stresses and Mohr's circle"
      intro="Nhập tensor ứng suất 3×3 (MPa). Công cụ tính bất biến, stresses chính, shear lớn, ứng suất trung bình và phần deviator; kèm phân tích mặt phẳng 2D và đường tròn Mohr."
      formula="I_1=\\sigma_{ii},\\quad I_2=\\frac{1}{2}[(\\sigma_{ii})^2-\\sigma_{ij}\\sigma_{ji}],\\quad I_3=\\det(\\sigma)"
      conditions="Tensor đối xứng 3×3, đơn vị MPa (đồng nhất); trạng thái tĩnh, không đàn hồi/phi tuyến."
      verification="Với σ=diag(100,50,-20) MPa: I1=130, I3=-100000, s1=100, s2=50, s3=-20, τmax=60 MPa."
    >
      <div className="tool-grid">
        <Card>
          <h3>Ma trận σ (MPa)</h3>
          <div className="matrix-input">
            {matrix.map((row, i) => (
              <div className="matrix-row" key={i}>
                {row.map((v, j) => (
                  <input key={j} type="number" step="any" value={v} aria-label={`sigma ${i + 1}${j + 1}`} onChange={(e) => set(i, j, e.target.value)} />
                ))}
              </div>
            ))}
          </div>
          <div className="row">
            <Button variant="secondary" onClick={() => preset([[100, 30, 0], [30, 50, 0], [0, 0, -20]])}>Ví dụ 1</Button>
            <Button variant="secondary" onClick={() => preset([[10, 0, 0], [0, 10, 0], [0, 0, 10]])}>Hydrostatic</Button>
            <Button variant="secondary" onClick={() => preset([[0, 50, 0], [50, 0, 0], [0, 0, 0]])}>Shear</Button>
          </div>
          {!symmetric ? <p className="warn">Ma trận không đối xứng; công cụ sẽ dùng phần đối xứng khi tính trị riêng.</p> : null}
          {!valid ? <p className="warn">Có ô không hợp lệ (NaN/trống).</p> : null}
          <label className="field"><span>Góc quay 2D (độ)</span>
            <input type="range" min="-90" max="90" value={theta} onChange={(e) => setTheta(Number(e.target.value))} />
            <span className="muted small">{theta}°</span>
          </label>
        </Card>

        <Card>
          <h3>Kết quả 3D</h3>
          {p ? (
            <>
              <div className="result-list">
                <div><span>I1 = tr σ</span><strong>{fmt(p.invariants.I1)} MPa</strong></div>
                <div><span>I2</span><strong>{fmt(p.invariants.I2)} MPa²</strong></div>
                <div><span>I3 = det σ</span><strong>{fmt(p.invariants.I3)} MPa³</strong></div>
                <div><span>σ1 ≥ σ2 ≥ σ3</span><strong>{p.principalStresses.map((v) => fmt(v)).join(' · ')} MPa</strong></div>
                <div><span>τmax = (σ1-σ3)/2</span><strong>{fmt(p.maxShear)} MPa</strong></div>
                <div><span>σm = I1/3</span><strong>{fmt(p.meanStress)} MPa</strong></div>
              </div>
              <div className="principal-bars">
                {p.principalStresses.map((v, i) => {
                  const max = Math.max(...p.principalStresses.map(Math.abs), 1);
                  return <div key={i}><span>σ{i + 1}</span><div className="track"><div className="fill fill-accent" style={{ width: `${Math.abs(v) / max * 100}%` }} /></div><strong>{fmt(v)}</strong></div>;
                })}
              </div>
              <div><strong>Phần deviator</strong><div className="matrix-output">{dev?.map((row) => row.map((v) => fmt(v)).join(' ')).join('\n')}</div></div>
              <div><strong>Ứng suất thủy tĩnh</strong><strong>{fmt(hydro)} MPa</strong></div>
            </>
          ) : <p className="muted">Nhập dữ liệu hợp lệ.</p>}
        </Card>
      </div>

      <Card>
        <h3>Phân tích mặt phẳng và Mohr circle</h3>
        <div className="grid-2">
          <div>
            <MathView tex="\\\\sigma_x'=\\\\frac{\\\\sigma_x+\\\\sigma_y}{2}+\\\\frac{\\\\sigma_x-\\\\sigma_y}{2}\\\\cos2\theta+\\\\tau_{xy}\\\\sin2\theta" display />
            <div className="result-list">
              <div><span>σx'</span><strong>{fmt(rotated[0])} MPa</strong></div>
              <div><span>σy'</span><strong>{fmt(rotated[1])} MPa</strong></div>
              <div><span>τxy'</span><strong>{fmt(rotated[2])} MPa</strong></div>
            </div>
          </div>
          <div>
            <div className="mohr-svg">
              <svg viewBox="0 0 320 240" role="img" aria-label="Mohr circle">
                <line x1="20" y1="190" x2="310" y2="190" className="axis" />
                <line x1="160" y1="20" x2="160" y2="210" className="axis" />
                <circle cx="160" cy="190" r={Math.max(2, Math.min(130, mohr.radius * 1.6))} className="mohr-circle" />
                <line x1="160" y1="190" x2={160 + Math.max(2, Math.min(130, mohr.radius * 1.6))} y2="190" className="mohr-diameter" />
                <text x="150" y="180" className="label small">σ2</text>
                <text x="250" y="180" className="label small">σ1</text>
              </svg>
            </div>
            <div className="result-list">
              <div><span>C (σx+σy)/2</span><strong>{fmt(mohr.center)} MPa</strong></div>
              <div><span>R = τmax</span><strong>{fmt(mohr.radius)} MPa</strong></div>
              <div><span>σ1, σ2</span><strong>{fmt(planePrincipal.s1)} · {fmt(planePrincipal.s2)} MPa</strong></div>
              <div><span>θp</span><strong>{((planePrincipal.thetaP * 180) / Math.PI).toFixed(2)}°</strong></div>
            </div>
          </div>
        </div>
      </Card>
    </ToolShell>
  );
}

function ConstitutiveTool() {
  const [direction, setDirection] = useState<'strain' | 'stress'>('strain');
  const [assumption, setAssumption] = useState<'plane-stress' | 'plane-strain' | '3d'>('plane-stress');
  const [E, setE] = useState(200); // GPa
  const [nu, setNu] = useState(0.3);
  const [ex, setEx] = useState(200); // microstrain
  const [ey, setEy] = useState(-100);
  const [ez, setEz] = useState(0);
  const [gxy, setGxy] = useState(50);
  const [sx, setSx] = useState(350); // MPa
  const [sy, setSy] = useState(-80);
  const [sz, setSz] = useState(0);
  const [txy, setTxy] = useState(40);

  const EMpa = E * 1000;
  const valid = E > 0 && nu > -1 && nu < 0.5 && [ex, ey, ez, gxy, sx, sy, sz, txy].every(Number.isFinite);

  const out = useMemo(() => {
    if (!valid) return null;
    const strain = { ex: ex * 1e-6, ey: ey * 1e-6, gxy: gxy * 1e-6 };
    const stress = { sx: sx * 1e6, sy: sy * 1e6, txy: txy * 1e6 };
    if (assumption === '3d') {
      if (direction === 'strain') {
        const eps: Matrix3 = [
          [strain.ex, strain.gxy / 2, 0],
          [strain.gxy / 2, strain.ey, 0],
          [0, 0, ez * 1e-6],
        ];
        const sig = stressFromStrain3D(eps, EMpa, nu);
        return { kind: '3d-strain' as const, sigma: sig, energy: 0.5 * (sig[0][0] * eps[0][0] + sig[1][1] * eps[1][1] + sig[2][2] * eps[2][2] + 2 * sig[0][1] * eps[0][1]) };
      }
      const sig: Matrix3 = [
        [stress.sx, stress.txy / 2, 0],
        [stress.txy / 2, stress.sy, 0],
        [0, 0, sz],
      ];
      const eps = strainFromStress3D(sig, EMpa, nu);
      return { kind: '3d-stress' as const, epsilon: eps, energy: 0.5 * (sig[0][0] * eps[0][0] + sig[1][1] * eps[1][1] + sig[2][2] * eps[2][2] + 2 * sig[0][1] * eps[0][1]) };
    }
    if (assumption === 'plane-stress') {
      if (direction === 'strain') {
        const r = planeStressFromStrain(strain, EMpa, nu);
        return { kind: 'ps-strain' as const, sigma: r.sigma, sigmaZ: r.sigmaZ, epsilon: strain, energy: energyDensityPlaneStress(r.sigma[0], r.sigma[1], r.sigma[2], strain.ex, strain.ey, strain.gxy) };
      }
      const r = planeStressFromStress(stress, EMpa, nu);
      return { kind: 'ps-stress' as const, sigma: stress, epsilon: r.epsilon, epsilonZ: r.epsilonZ, energy: energyDensityPlaneStress(stress.sx / 1e6, stress.sy / 1e6, stress.txy / 1e6, r.epsilon[0], r.epsilon[1], r.epsilon[2]) };
    }
    if (direction === 'strain') {
      const r = planeStrainFromStrain(strain, EMpa, nu);
      return { kind: 'pe-strain' as const, sigma: r.sigma, epsilonZ: r.epsilonZ, epsilon: strain, energy: energyDensityPlaneStrain(r.sigma[0], r.sigma[1], r.sigma[2], strain.ex, strain.ey, strain.gxy) };
    }
    const r = planeStrainFromStress(stress, EMpa, nu);
    return { kind: 'pe-stress' as const, sigma: stress, epsilon: r.epsilon, epsilonZ: r.epsilonZ, energy: energyDensityPlaneStrain(stress.sx / 1e6, stress.sy / 1e6, stress.txy / 1e6, r.epsilon[0], r.epsilon[1], r.epsilon[2]) };
  }, [valid, direction, assumption, E, nu, ex, ey, ez, gxy, sx, sy, sz, txy, EMpa]);

    const is3D = out?.kind.startsWith('3d') ?? false;
    const matrixOut = out as unknown as ({ kind: string; sigma?: Matrix3; epsilon?: Matrix3; energy: number } | null);
    const planarOut = out as unknown as ({ sigma: [number, number, number]; epsilon: [number, number, number]; energy: number } | null);

    return (
    <ToolShell
      title="Stress–Strain"
      en="Plane stress, plane strain and 3D Hooke's law"
      intro="Chọn chiều (biến dạng → ứng suất hoặc ngược lại) và giả thiết (plane stress, plane strain, 3D). Kết quả tính bằng E, ν và thành phần đầu vào; hiển thị năng lượng biến dạng."
      formula="\\\\sigma_{ij}= \\\\frac{E+\\\\nu E}{(1+\\\\nu)(1-2\\\\nu)}\\\\varepsilon_{kk}\\\\delta_{ij} + \\\\frac{E}{1+\\\\nu}\\\\varepsilon_{ij} \\\\quad (3D)"
      conditions="Vật liệu đàn hồi tỷ lệ, isotróp; E>0, -1<ν<0.5; biến dạng nhỏ. Plane stress: σz=0; plane strain: εz=0."
      verification="E=200 GPa, ν=0.3, εx=200 με, εy=-100 με, γxy=50 με, plane stress: σx≈37.36 GPa, σy≈-18.66 GPa (kiểm tra bằng công thức Hooke 2D)."
    >
      <div className="tool-grid">
        <Card>
          <h3>Đầu vào</h3>
          <div className="segmented">
            <button className={direction === 'strain' ? 'active' : ''} onClick={() => setDirection('strain')}>Biến dạng → ứng suất</button>
            <button className={direction === 'stress' ? 'active' : ''} onClick={() => setDirection('stress')}>Ứng suất → biến dạng</button>
          </div>
          <div className="segmented">
            <button className={assumption === 'plane-stress' ? 'active' : ''} onClick={() => setAssumption('plane-stress')}>Plane stress</button>
            <button className={assumption === 'plane-strain' ? 'active' : ''} onClick={() => setAssumption('plane-strain')}>Plane strain</button>
            <button className={assumption === '3d' ? 'active' : ''} onClick={() => setAssumption('3d')}>3D</button>
          </div>
          <div className="grid-2">
            <Field label="E (GPa)"><input className="input" type="number" step="any" value={E} onChange={(e) => setE(Number(e.target.value))} /></Field>
            <Field label="ν"><input className="input" type="number" step="any" value={nu} onChange={(e) => setNu(Number(e.target.value))} /></Field>
            {direction === 'strain' ? (
              <>
                <Field label="εx (με)"><input className="input" type="number" step="any" value={ex} onChange={(e) => setEx(Number(e.target.value))} /></Field>
                <Field label="εy (με)"><input className="input" type="number" step="any" value={ey} onChange={(e) => setEy(Number(e.target.value))} /></Field>
                {assumption === '3d' ? <Field label="εz (με)"><input className="input" type="number" step="any" value={ez} onChange={(e) => setEz(Number(e.target.value))} /></Field> : null}
                <Field label="γxy (με)"><input className="input" type="number" step="any" value={gxy} onChange={(e) => setGxy(Number(e.target.value))} /></Field>
              </>
            ) : (
              <>
                <Field label="σx (MPa)"><input className="input" type="number" step="any" value={sx} onChange={(e) => setSx(Number(e.target.value))} /></Field>
                <Field label="σy (MPa)"><input className="input" type="number" step="any" value={sy} onChange={(e) => setSy(Number(e.target.value))} /></Field>
                {assumption === '3d' ? <Field label="σz (MPa)"><input className="input" type="number" step="any" value={sz} onChange={(e) => setSz(Number(e.target.value))} /></Field> : null}
                <Field label="τxy (MPa)"><input className="input" type="number" step="any" value={txy} onChange={(e) => setTxy(Number(e.target.value))} /></Field>
              </>
            )}
          </div>
          {!valid ? <p className="warn">E phải lớn hơn 0 và -1 nhỏ hơn ν nhỏ hơn 0.5; kiểm tra các ô đầu vào.</p> : null}
        </Card>

        <Card>
          <h3>Kết quả</h3>
          {out ? (
            <>
              <div className="result-list">
                              {is3D && matrixOut ? (
                                matrixOut.kind === '3d-strain'
                                  ? <MatrixOutput value={matrixOut.sigma!} label="σ (MPa)" />
                                  : <MatrixOutput value={matrixOut.epsilon!} label="ε" />
                              ) : planarOut ? (
                                <>
                                  <div><span>σx</span><strong>{fmt(planarOut.sigma[0])} MPa</strong></div>
                                  <div><span>σy</span><strong>{fmt(planarOut.sigma[1])} MPa</strong></div>
                                  <div><span>τxy</span><strong>{fmt(planarOut.sigma[2])} MPa</strong></div>
                                  <div><span>εx</span><strong>{fmt(planarOut.epsilon[0] * 1e6)} με</strong></div>
                                  <div><span>εy</span><strong>{fmt(planarOut.epsilon[1] * 1e6)} με</strong></div>
                                  <div><span>γxy</span><strong>{fmt(planarOut.epsilon[2] * 1e6)} με</strong></div>
                                </>
                              ) : null}
                              <div><span>Năng lượng mật</span><strong>{fmt(out.energy)} MPa</strong></div>
                            </div>
              <p className="muted small">Đơn vị năng lượng: MPa = MJ/m³. Với 3D, εz/σz được tính theo giả thiết.</p>
            </>
          ) : <p className="muted">Điều kiện không hợp lệ.</p>}
        </Card>
      </div>

      <Card>
        <h3>Cách kiểm chứng tay</h3>
        <ol className="prose">
          <li>Với plane stress, σx = E(εx+νεy)/(1-ν²), σy = E(εy+νεx)/(1-ν²), τxy = Gγxy.</li>
          <li>Với plane strain, thay E và ν bằng E' = E(1-ν²)/(1+ν) và ν' = ν/(1+ν).</li>
          <li>So sánh với kết quả trên; sai số chỉ do làm tròn.</li>
        </ol>
      </Card>
    </ToolShell>
  );
}

function MatrixTool() {
  const [size, setSize] = useState<2 | 3>(3);
  const [A, setA] = useState<number[][]>([
    [2, 1, 0],
    [1, 3, 1],
    [0, 1, 2],
  ]);
  const [b, setB] = useState<number[]>([1, 2, 3]);

  const setAEntry = (i: number, j: number, value: string) => setA((prev) => prev.map((row, r) => r === i ? row.map((v, c) => c === j ? Number(value) : v) : row));
  const setBEntry = (i: number, value: string) => setB((prev) => prev.map((v, r) => (r === i ? Number(value) : v)));

  const valid = A.every((row) => row.length === size && row.every(Number.isFinite)) && b.length === size && b.every(Number.isFinite);
  const result = useMemo(() => {
    if (!valid) return null;
    try {
      return solveLinearSystem(A, b);
    } catch (error) {
      return error instanceof SingularMatrixError ? { error: error.message } : { error: 'Không giải được hệ.' };
    }
  }, [valid, A, b]);

  return (
    <ToolShell
      title="Ma trận - Hệ phương trình"
      en="Gaussian elimination with partial pivoting"
      intro="Giải A x = b với A vuông 2×2 hoặc 3×3. Công cụ dùng khử Gauss có chọn hàng trôi nổi, phát hiện ma trận suy biến và báo residual."
      formula="A x = b \\\\quad \\\\Rightarrow \\\\ x = A^{-1}b \\\\text{ (nếu A khả nghịch)}"
      conditions="A vuông, khả nghịch; b có đúng n phần tử; số học double. Ma trận gần suy biến có thể mất ổn định số."
      verification="A=[[2,1,0],[1,3,1],[0,1,2]], b=[1,2,3] cho x=[0.8,0.2,0.6] (kiểm tra 2x1+x2=1, x0+3x1+x2=2, 2x0+x1+2x2=3)."
    >
      <div className="tool-grid">
        <Card>
          <h3>Ma trận A và vector b</h3>
          <div className="segmented">
            <button className={size === 2 ? 'active' : ''} onClick={() => { setSize(2); setA([[2, 1], [1, 3]]); setB([5, 10]); }}>2×2</button>
            <button className={size === 3 ? 'active' : ''} onClick={() => { setSize(3); setA([[2, 1, 0], [1, 3, 1], [0, 1, 2]]); setB([1, 2, 3]); }}>3×3</button>
          </div>
          <div className="matrix-input">
            {A.map((row, i) => (
              <div className="matrix-row" key={i}>
                {row.map((v, j) => <input key={j} type="number" step="any" value={v} aria-label={`A ${i + 1}${j + 1}`} onChange={(e) => setAEntry(i, j, e.target.value)} />)}
              </div>
            ))}
          </div>
          <div className="vector-input">
            {b.map((v, i) => <div key={i}><span>b{i + 1}</span><input type="number" step="any" value={v} aria-label={`b ${i + 1}`} onChange={(e) => setBEntry(i, e.target.value)} /></div>)}
          </div>
          <div className="row">
            <Button variant="secondary" onClick={() => { setA([[1, 2], [2, 4]]); setB([1, 2]); }}>Thử suy biến</Button>
            <Button variant="secondary" onClick={() => { setA([[2, 1, 0], [1, 3, 1], [0, 1, 2]]); setB([1, 2, 3]); }}>Ví dụ</Button>
          </div>
          {!valid ? <p className="warn">Kích thước/giá trị không hợp lệ.</p> : null}
        </Card>

        <Card>
          <h3>Kết quả</h3>
          {result && 'error' in result ? (
            <p className="warn">{result.error}</p>
          ) : result ? (
            <>
              <div className="result-list">
                <div><span>x</span><strong>{result.x.map(fmt).join(', ')}</strong></div>
                <div><span>residual</span><strong>{result.residual.map(fmt).join(', ')}</strong></div>
                <div><span>||residual||</span><strong>{fmt(result.residualNorm)}</strong></div>
                <div><span>pivoted</span><strong>{String(result.pivoted)}</strong></div>
                <div><span>iterations</span><strong>{result.iterations}</strong></div>
              </div>
              <div className="matrix-output">x = {result.x.map((v) => fmt(v)).join('  ')}</div>
            </>
          ) : <p className="muted">Nhập A, b hợp lệ.</p>}
        </Card>
      </div>
    </ToolShell>
  );
}

export default function ToolsPage() {
  const [tab, setTab] = useState<Tab>('tensor');
  return (
    <div className="page">
      <PageHeader kicker="Calculation Tools" title="Công cụ tính toán" titleEn="Tensor, Hooke and linear algebra" intro="Các công cụ chỉ hỗ trợ hiểu lý thuyết và kiểm tra bài tập trong phạm vi môn; không thay thế solver CAE quy mô lớn." />
      <div className="segmented tool-tabs">
        <button className={tab === 'tensor' ? 'active' : ''} onClick={() => setTab('tensor')}>Tensor ứng suất</button>
        <button className={tab === 'constitutive' ? 'active' : ''} onClick={() => setTab('constitutive')}>Stress–Strain</button>
        <button className={tab === 'matrix' ? 'active' : ''} onClick={() => setTab('matrix')}>Ma trận</button>
      </div>
      {tab === 'tensor' ? <TensorTool /> : null}
      {tab === 'constitutive' ? <ConstitutiveTool /> : null}
      {tab === 'matrix' ? <MatrixTool /> : null}
    </div>
  );
}
