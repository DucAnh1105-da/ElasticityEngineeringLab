import type { ReactNode } from 'react';
import type { FigureType } from '../content/types';

function Panel({ children, title, desc }: { children: ReactNode; title: string; desc: string }) {
  return (
    <figure className="figure">
      <svg viewBox="0 0 640 360" role="img" aria-labelledby="fig-title fig-desc">
        <title id="fig-title">{title}</title>
        <desc id="fig-desc">{desc}</desc>
        {children}
      </svg>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

const axis = (
  <>
    <line x1="40" y1="320" x2="610" y2="320" className="axis" />
    <line x1="40" y1="60" x2="40" y2="320" className="axis" />
  </>
);

export function Figure({ type, props, caption }: { type: FigureType; props: Record<string, unknown>; caption: string }) {
  if (type === 'cantilever') {
    const distributed = Boolean(props.distributed);
    return (
      <Panel title={caption} desc="Cantilever beam with a fixed support and an end or distributed load.">
        {axis}
        <rect x="70" y="150" width="510" height="26" className="beam" />
        <rect x="52" y="138" width="24" height="70" className="wall" />
        <line x1="70" y1="140" x2="70" y2="182" className="support" />
        <line x1="580" y1="150" x2="580" y2="182" className="support" />
        <text x="60" y="130" className="label">Fixed</text>
        <text x="560" y="130" className="label">x</text>
        <text x="300" y="205" className="label">L</text>
        <line x1="470" y1="150" x2="470" y2="250" className="load" />
        <polygon points="462,250 478,250 470,270" className="load-head" />
        <text x="485" y="245" className="label">P</text>
        {distributed ? (
          <g>
            {[120, 210, 300, 390, 480].map((x) => (
              <g key={x}>
                <line x1={x} y1="150" x2={x} y2="196" className="load" />
                <polygon points={`${x - 6},196 ${x + 6},196 ${x},210`} className="load-head" />
              </g>
            ))}
            <text x="330" y="235" className="label">q</text>
          </g>
        ) : null}
        <text x="330" y="335" className="label small">Cantilever / giá đỡ một đầu</text>
      </Panel>
    );
  }

  if (type === 'plate') {
    return (
      <Panel title={caption} desc="Thin plate with supports and a distributed transverse load.">
        {axis}
        <rect x="130" y="90" width="380" height="200" className="plate" />
        <rect x="110" y="86" width="22" height="10" className="support" />
        <rect x="510" y="86" width="22" height="10" className="support" />
        <rect x="120" y="286" width="16" height="24" className="support" />
        <rect x="508" y="286" width="16" height="24" className="support" />
        {[190, 320, 450].map((x) => (
          <g key={x}>
            <line x1={x} y1="90" x2={x} y2="50" className="load" />
            <polygon points={`${x - 7},50 ${x + 7},50 ${x},34`} className="load-head" />
          </g>
        ))}
        <text x="320" y="72" className="label">q</text>
        <text x="112" y="180" className="label small">a</text>
        <text x="450" y="180" className="label small">b</text>
        <text x="320" y="320" className="label small">Kirchhoff plate, w(x,y)</text>
      </Panel>
    );
  }

  if (type === 'mesh') {
    const n = Math.min(24, Math.max(2, Number(props.elements ?? 8)));
    const cols = Math.ceil(Math.sqrt(n));
    const rows = Math.ceil(n / cols);
    return (
      <Panel title={caption} desc="Finite element mesh with nodes, boundary conditions and load.">
        {axis}
        <rect x="90" y="80" width="460" height="200" className="domain" />
        {Array.from({ length: rows + 1 }).map((_, r) =>
          Array.from({ length: cols + 1 }).map((_, c) => (
            <line
              key={`${r}-${c}`}
              x1={100 + c * 55}
              y1={90 + r * 40}
              x2={100 + (c + 1) * 55}
              y2={90 + r * 40}
              className="element"
            />
          )),
        )}
        {Array.from({ length: rows + 1 }).map((_, r) =>
          Array.from({ length: cols + 1 }).map((_, c) => (
            <line
              key={`v-${r}-${c}`}
              x1={100 + c * 55}
              y1={90 + r * 40}
              x2={100 + c * 55}
              y2={90 + (r + 1) * 40}
              className="element"
            />
          )),
        )}
        {Array.from({ length: cols + 1 }).map((_, c) => (
          <circle key={`n-${c}`} cx={100 + c * 55} cy={90} r="4" className="node" />
        ))}
        {Array.from({ length: rows + 1 }).map((_, r) => (
          <circle key={`n2-${r}`} cx={100} cy={90 + r * 40} r="4" className="node" />
        ))}
        <text x="70" y="80" className="label small">fixed</text>
        {[150, 280, 410].map((x) => (
          <g key={x}>
            <line x1={x} y1="90" x2={x} y2="50" className="load" />
            <polygon points={`${x - 6},50 ${x + 6},50 ${x},34`} className="load-head" />
          </g>
        ))}
        <text x="320" y="320" className="label small">1D bar / lưới phần tử</text>
      </Panel>
    );
  }

  if (type === 'mohr') {
    return (
      <Panel title={caption} desc="Mohr circle for a plane stress state.">
        <line x1="80" y1="210" x2="600" y2="210" className="axis" />
        <line x1="320" y1="70" x2="320" y2="330" className="axis" />
        <circle cx="320" cy="210" r="120" className="mohr-circle" />
        <line x1="200" y1="210" x2="440" y2="210" className="mohr-diameter" />
        <circle cx="200" cy="210" r="6" className="point" />
        <circle cx="440" cy="210" r="6" className="point" />
        <text x="175" y="195" className="label small">σ2</text>
        <text x="450" y="195" className="label small">σ1</text>
        <text x="330" y="225" className="label small">c</text>
        <text x="320" y="345" className="label small">Trục ứng suất pháp tuyến σ</text>
      </Panel>
    );
  }

  return (
    <Panel title={caption} desc="Isometric cube showing stress tensor components.">
      <polygon points="320,90 470,150 320,210 170,150" className="cube-face top" />
      <polygon points="170,150 320,210 320,330 170,270" className="cube-face left" />
      <polygon points="470,150 320,210 320,330 470,270" className="cube-face right" />
      <text x="250" y="140" className="label small">σx</text>
      <text x="350" y="140" className="label small">σy</text>
      <text x="300" y="250" className="label small">τxy</text>
      <text x="320" y="350" className="label small">Tensor ứng suất 3×3</text>
    </Panel>
  );
}