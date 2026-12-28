import { Link } from 'react-router-dom';
import { Card, PageHeader } from '../components/ui';
import { download } from '../lib/format';

const PY = `import numpy as np

E = 200e9      # Pa
A = 0.01       # m^2
L = 2.0        # m
P = 10000.0    # N
n = 4          # number of elements
Le = L / n

k = (E * A / Le) * np.array([[1.0, -1.0], [-1.0, 1.0]])
K = np.zeros((n + 1, n + 1))
F = np.zeros(n + 1)
for e in range(n):
    i, j = e, e + 1
    K[i:i+2, i:j+2] += k
F[-1] = P

fixed = np.array([0])
free = np.arange(1, n + 1)
Kff = K[np.ix_(free, free)]
Ff = F[free]
u = np.zeros(n + 1)
u[free] = np.linalg.solve(Kff, Ff)

sigma = E * A / Le * (u[1] - u[0])
exact = P * L / (E * A)
print(f"u(L) = {u[-1]:.6e} m")
print(f"exact = {exact:.6e} m")
print(f"sigma = {sigma:.3f} Pa")
print(f"error = {abs(u[-1] - exact):.3e} m")
`;

const MATLAB = `function u = fem1d_bar(E, A, L, P, n)
% 1D linear bar element: fixed at node 1, point load P at node n+1.
Le = L / n;
k = (E * A / Le) * [1, -1; -1, 1];
K = zeros(n + 1);
for e = 1:n
    idx = e:[e+1];
    K(idx, idx) = K(idx, idx) + k;
end
F = zeros(n + 1, 1);
F(end) = P;
free = 2:n+1;
u = zeros(n + 1, 1);
u(free) = K(free, free) \\ F(free);
sigma = E * A / Le * (u(2) - u(1));
exact = P * L / (E * A);
fprintf('u(L) = %.6e m', u(end));
fprintf('exact = %.6e m', exact);
fprintf('sigma = %.3f Pa', sigma);
fprintf('error = %.3e m', abs(u(end) - exact));
end
`;

export default function CodeLab() {
  return (
    <div className="page">
      <PageHeader
        kicker="Code examples"
        title="Ví dụ Python và MATLAB"
        titleEn="Runnable 1D bar FEM source"
        intro="Mã dưới đây mô tả đúng phạm vi FEM 1D của môn học: phần tử tuyến tính, điều kiện biên, giải hệ, tính ứng suất và so sánh với nghiệm giải tích. Đây là mã nguồn để tải về chạy locally; phiên bản web không chạy Pyodide."
        actions={<Link className="btn btn-primary" to="/fem">Mở FEM Demonstrator</Link>}
      />

      <div className="grid-2">
        <Card>
          <h3>Python 3 (NumPy)</h3>
          <p className="muted">
            Lập trình ma trận độ cứng, vector tải, loại nút cố định, giải hệ và tính ứng suất. Chạy:
          </p>
          <pre className="code"><code>{PY}</code></pre>
          <div className="button-row">
            <button className="btn btn-secondary" onClick={() => download('fem1d_bar.py', PY, 'text/x-python')}>Tải fem1d_bar.py</button>
            <Link className="btn btn-ghost" to="/fem">So sánh với FEM 1D</Link>
          </div>
          <p className="muted small">Kết quả kỳ vọng: u(L) = 1.000000e-05 m, exact = 1.000000e-05 m, sigma = 1.000e+06 Pa, error ~ 0 (tùy điểm floating-point).</p>
        </Card>

        <Card>
          <h3>MATLAB</h3>
          <p className="muted">
            Hàm tương đương, dùng backslash để giải hệ rời rạc. Lưu thành <code>fem1d_bar.m</code> và gọi:
          </p>
          <pre className="code"><code>{MATLAB}</code></pre>
          <div className="button-row">
            <button className="btn btn-secondary" onClick={() => download('fem1d_bar.m', MATLAB, 'text/x-matlab')}>Tải fem1d_bar.m</button>
            <Link className="btn btn-ghost" to="/fem">Mở FEM 1D</Link>
          </div>
          <p className="muted small">Gọi: <code>u = fem1d_bar(200e9, 0.01, 2.0, 10000.0, 4);</code></p>
        </Card>
      </div>

      <Card>
        <h3>Cách đọc mã và kiểm chứng</h3>
        <ol className="steps">
          <li>Mỗi phần tử có 2 nút, 2 DOF; ma trận độ cứng <code>k = EA/Le * [[1,-1],[-1,1]]</code>.</li>
          <li>Ghép các phần tử vào K toàn cục; tải tại nút tự do cuối là <code>P</code>.</li>
          <li>Loại nút cố định (DOF 0), giải <code>Kff uf = Ff</code>.</li>
          <li>Tính <code>sigma = EA/Le * (u1 - u0)</code>; với tải đầu, <code>u(L)=PL/(EA)</code> là nghiệm giải tích.</li>
          <li>So sánh lỗi tuyệt đối; với phần tử thẳng và tải đầu, lỗi về nguyên tắc là 0 (chỉ sai số floating-point).</li>
        </ol>
        <p className="muted small">Phạm vi: 1D bar, vật liệu tuyến tính đàn hồi nhỏ, tĩnh, không phi tuyến/3D/contact. Các nội dung này nằm trong FEM được trình bày trong chương trình; không mở rộng thành solver CAE tổng quát.</p>
      </Card>
    </div>
  );
}
