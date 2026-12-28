import { useMemo, useState } from 'react';
import { createBarModel, solveFem1D } from '../lib/fem1d';
import { Badge, Button, Card, Field, PageHeader } from '../components/ui';
import { downloadCsv, fmt } from '../lib/format';

export default function FemDemo() {
  const [length, setLength] = useState(2);
  const [E, setE] = useState(200); // GPa
  const [A, setA] = useState(0.01); // m^2
  const [elements, setElements] = useState(4);
  const [loadCase, setLoadCase] = useState<'tip' | 'distributed'>('tip');
  const [tipLoad, setTipLoad] = useState(10000);
  const [distributedLoad, setDistributedLoad] = useState(10000);

  const { model, result, error } = useMemo(() => {
    try {
      const m = createBarModel({
        length,
        E: E * 1e9,
        A,
        elements,
        loadCase,
        tipLoad,
        distributedLoad,
        name: `Cantilever ${elements} element${elements > 1 ? 's' : ''}`,
      });
      return { model: m, result: solveFem1D(m), error: '' };
    } catch (e) {
      return { model: undefined, result: undefined, error: e instanceof Error ? e.message : 'Mô hình không hợp lệ.' };
    }
  }, [length, E, A, elements, loadCase, tipLoad, distributedLoad]);

  const reduced = useMemo(() => {
    if (!result) return null;
    const Kff = result.freeDofs.map((i) => result.freeDofs.map((j) => result.K[i][j]));
    const Ff = result.freeDofs.map((i) => result.F[i]);
    return { Kff, Ff };
  }, [result]);

  const maxAbsU = result ? Math.max(...result.u.map(Math.abs), 1e-15) : 1;
  const visualScale = 24 / maxAbsU;

  const csv = result ? [
    ['node', 'x_m', 'u_fem_m', 'u_exact_m', 'abs_error_m'],
    ...result.nodes.map((x, i) => [i, x, result.u[i], result.exactAtNodes[i], Math.abs(result.u[i] - result.exactAtNodes[i])]),
    [],
    ['element', 'N_N', 'sigma_Pa'],
    ...result.elementForces.map((N, i) => [i + 1, N, N / (A || 1)]),
  ] : [];

  const kText = result ? result.K.map((row) => row.map((v) => fmt(v, 3)).join(' ')).join('\n') + '\n\nF = ' + result.F.map((v) => fmt(v, 3)).join(' ') : '';
  const ffText = reduced ? 'Kff = ' + reduced.Kff.map((row) => row.map((v) => fmt(v, 3)).join(' ')).join('\n') + '\n\nFf = ' + reduced.Ff.map((v) => fmt(v, 3)).join(' ') : '';
  const uText = result ? result.u.map((v) => fmt(v, 9)).join(' ') : '';

  return (
    <div className="page">
      <PageHeader
        kicker="FEM Demonstrator · 1D bar"
        title="Phần tử hữu hạn 1D"
        titleEn="Linear bar element: assembly, boundary conditions, solve, verification"
        intro="Mô hình giá đỡ một đầu, n phần tử trục thẳng, tải trọng đầu hoặc phân bố đều. Công cụ xây dựng K, vector tải, loại điều kiện biên, giải hệ, tính lực/áp suất và so sánh với nghiệm giải tích."
        actions={<Badge>{result ? `${result.freeDofs.length} DOF tự do` : 'Chờ đầu vào'}</Badge>}
      />

      <Card className="setup-card">
        <div className="setup-grid">
          <Field label="Chiều dài L (m)"><input className="input" type="number" step="any" min="0.01" value={length} onChange={(e) => setLength(Number(e.target.value))} /></Field>
          <Field label="E (GPa)"><input className="input" type="number" step="any" min="0.001" value={E} onChange={(e) => setE(Number(e.target.value))} /></Field>
          <Field label="A (m²)"><input className="input" type="number" step="any" min="1e-9" value={A} onChange={(e) => setA(Number(e.target.value))} /></Field>
          <Field label="Số phần tử"><input className="input" type="number" step="1" min="1" max="100" value={elements} onChange={(e) => setElements(Math.max(1, Number(e.target.value) || 1))} /></Field>
          <div className="field"><span>Tải trọng</span>
            <div className="segmented">
              <button className={loadCase === 'tip' ? 'active' : ''} onClick={() => setLoadCase('tip')}>Đầu đề</button>
              <button className={loadCase === 'distributed' ? 'active' : ''} onClick={() => setLoadCase('distributed')}>Phân bố</button>
            </div>
          </div>
          {loadCase === 'tip' ? (
            <Field label="P (N)"><input className="input" type="number" step="any" min="0" value={tipLoad} onChange={(e) => setTipLoad(Number(e.target.value))} /></Field>
          ) : (
            <Field label="p (N/m)"><input className="input" type="number" step="any" min="0" value={distributedLoad} onChange={(e) => setDistributedLoad(Number(e.target.value))} /></Field>
          )}
        </div>
        {error ? <p className="warn">{error}</p> : null}
      </Card>

      {result && model ? (
        <>
          <div className="grid-3">
            <Card><div className="stat-label">Vị trí tự do (FEM)</div><div className="stat-value">{fmt(result.tipFem * 1e6, 6)} µm</div><div className="stat-hint">Tiếp cận L: {fmt(result.tipExact * 1e6, 6)} µm</div></Card>
            <Card><div className="stat-label">Sai số tương đối</div><div className="stat-value">{fmt(result.relativeError * 100, 6)}%</div><div className="stat-hint">max nodal error: {fmt(result.maxError * 1e6, 6)} µm</div></Card>
            <Card><div className="stat-label">Phản lực tại cố định</div><div className="stat-value">{fmt(result.reactions[0], 3)} N</div><div className="stat-hint">Cân bằng: {fmt(loadCase === 'tip' ? tipLoad : distributedLoad * length, 3)} N</div></Card>
          </div>

          <div className="grid-2">
            <Card>
              <h3>Lưới phần tử và hình dạng biến dạng</h3>
              <svg viewBox="0 0 640 280" className="fem-svg" role="img" aria-label="FEM mesh and deformed shape">
                <line x1="40" y1="240" x2="620" y2="240" className="axis" />
                <rect x="50" y="150" width="26" height="110" className="wall" />
                <line x1="76" y1="150" x2="76" y2="260" className="support" />
                <line x1="76" y1="150" x2="600" y2="150" className="beam" />
                {result.nodes.map((x, i) => {
                  const px = 76 + (x / length) * 524;
                  const py = 150 - result.u[i] * visualScale;
                  return <g key={i}><line x1={px} y1="150" x2={px} y2={py} className="deform-line" /><circle cx={px} cy={py} r="4" className="node" /><text x={px + 6} y={py - 8} className="label small">{i}</text></g>;
                })}
                <polyline
                  fill="none"
                  points={result.nodes.map((x, i) => `${76 + (x / length) * 524},${150 - result.u[i] * visualScale}`).join(' ')}
                  className="deformed"
                />
                {loadCase === 'tip' ? (
                  <g>
                    <line x1="600" y1="150" x2="650" y2="150" className="load" />
                    <polygon points="650,144 650,156 664,150" className="load-head" />
                    <text x="610" y="140" className="label small">P</text>
                  </g>
                ) : (
                  result.nodes.map((_, i) => (
                    <line key={i} x1={76 + (i / result.nodes.length) * 524} y1="150" x2={76 + (i / result.nodes.length) * 524 + 30} y2="150" className="load" />
                  ))
                )}
                <text x="320" y="275" className="label small">Đường nét đứt: vị trí ban đầu; đường nét đậm: biến dạng (đã phóng đại).</text>
              </svg>
            </Card>

            <Card>
              <h3>Bảng phần tử</h3>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Phần tử</th><th>N (N)</th><th>σ (Pa)</th><th>σ (MPa)</th></tr></thead>
                  <tbody>
                    {result.elementForces.map((N, i) => (
                      <tr key={i}><td>{i + 1}</td><td>{fmt(N, 3)}</td><td>{fmt(N / (A || 1), 3)}</td><td>{fmt((N / (A || 1)) / 1e6, 6)}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          <Card>
            <h3>Bảng nút và kiểm chứng giải tích</h3>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Nút</th><th>x (m)</th><th>u FEM (µm)</th><th>u exact (µm)</th><th>Lỗi (µm)</th></tr></thead>
                <tbody>
                  {result.nodes.map((x, i) => (
                    <tr key={i}><td>{i}</td><td>{fmt(x, 6)}</td><td>{fmt(result.u[i] * 1e6, 6)}</td><td>{fmt(result.exactAtNodes[i] * 1e6, 6)}</td><td>{fmt(Math.abs(result.u[i] - result.exactAtNodes[i]) * 1e6, 6)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="callout callout-info small">
              <strong>Kiểm chứng:</strong> với tải đầu P, u(L)=PL/(EA); với tải phân bố p, u(L)=pL²/(2EA). Với tải phân bố đều và phần tử thẳng tuyến, chuyển vị tại các nút là chính xác; sai số độ co ngắn/áp suất giảm khi tăng số phần tử.
            </div>
          </Card>

          <Card>
            <h3>Từng bước: rút gọn K và F, giải hệ</h3>
            <div className="step-grid">
              <div><strong>Tất cả DOF (K, F)</strong><div className="matrix-output small">{kText}</div></div>
              <div><strong>K_ff, F_ff sau khi loại nút cố định</strong><div className="matrix-output small">{ffText}</div></div>
              <div><strong>Giải hệ, u tại DOF tự do</strong><div className="matrix-output small">u = {uText}</div></div>
            </div>
            <div className="row">
              <Button variant="secondary" onClick={() => downloadCsv(`fem1d-${elements}-elements.csv`, csv)}>Tải CSV</Button>
              <span className="muted small">CSV gồm nút (FEM/exact/lỗi) và phần tử (N/σ).</span>
            </div>
          </Card>
        </>
      ) : (
        <Card><p className="muted">Vui lòng kiểm tra các đầu vào: L lớn hơn 0, E lớn hơn 0, A lớn hơn 0, số phần tử nguyên dương, tải trọng lớn hơn 0.</p></Card>
      )}
    </div>
  );
}