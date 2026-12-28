import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Block } from '../content/types';
import { MathView } from './Math';
import { Figure } from './Figures';
import { Badge } from './ui';

function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

function BlockView({ block, index }: { block: Block; index: number }) {
  switch (block.t) {
    case 'p':
      return <p className="prose"><RichText text={block.x} /></p>;
    case 'ul':
      return <ul className="prose list">{block.items.map((item, i) => <li key={i}><RichText text={item} /></li>)}</ul>;
    case 'ol':
      return <ol className="prose list">{block.items.map((item, i) => <li key={i}><RichText text={item} /></li>)}</ol>;
    case 'math':
      return <MathView tex={block.tex} display={block.display} caption={block.caption} />;
    case 'callout':
      return (
        <aside className={`callout callout-${block.tone}`}>
          <h3>{block.title}</h3>
          <p><RichText text={block.x} /></p>
        </aside>
      );
    case 'example':
      return (
        <div className="example">
          <div className="example-head">
            <h3>{block.title}</h3>
            {block.result ? <Badge>Kết quả</Badge> : null}
          </div>
          <p className="example-problem"><strong>Bài toán:</strong> <RichText text={block.problem} /></p>
          <div className="example-solution">
            {block.solution.map((b, i) => <BlockView key={i} block={b} index={i} />)}
          </div>
          {block.result ? <div className="example-result">{block.result}</div> : null}
        </div>
      );
    case 'figure':
      return <Figure type={block.type} props={block.props} caption={block.caption} />;
    case 'exids':
      return (
        <div className="exids">
          <div className="exids-title">Bài tập tự luyện</div>
          <div className="chips">
            {block.ids.map((id) => (
              <Link key={id} to={`/luyen-tap?ids=${encodeURIComponent(id)}`} className="chip chip-link">
                {id}
              </Link>
            ))}
          </div>
        </div>
      );
    case 'formulaIds':
      return (
        <div className="formula-links">
          <span className="muted">Công thức trong bài:</span>
          <div className="chips">
            {block.ids.map((id) => (
              <Link key={id} to={`/cong-thuc?focus=${encodeURIComponent(id)}`} className="chip">
                {id}
              </Link>
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="blocks">
      {blocks.map((block, i) => (
        <div id={`block-${i}`} className="block-wrap" key={i}>
          <BlockView block={block} index={i} />
        </div>
      ))}
    </div>
  );
}