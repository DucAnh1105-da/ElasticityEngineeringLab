import { useMemo } from 'react';
import katex from 'katex';

interface MathViewProps {
  tex: string;
  display?: boolean;
  caption?: string;
  className?: string;
}

export function MathView({ tex, display = false, caption, className = '' }: MathViewProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        output: 'htmlAndMathml',
      });
    } catch {
      return `<span class="math-fallback">${tex}</span>`;
    }
  }, [tex, display]);

  return (
    <figure className={`math-block ${display ? 'display' : 'inline'} ${className}`}>
      <div className="math-raw" dangerouslySetInnerHTML={{ __html: html }} />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function MathInline({ tex }: { tex: string }) {
  return <MathView tex={tex} />;
}