import Link from 'next/link';
import type { Tool } from '@/lib/data';

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <article className="tool-card">
      <div className="badges">
        <span className="badge">{tool.category}</span>
        <span className="badge best">{tool.best_for}</span>
        {tool.sponsored ? <span className="badge sponsored">Sponsored</span> : null}
      </div>
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
      <div className="small-muted">{tool.rating}/5</div>
      <div className="hero-actions" style={{ marginTop: 14 }}>
        <Link className="btn btn-sm" href={`/review/${tool.slug}`}>Read review</Link>
        <a className="btn btn-secondary btn-sm" href={tool.affiliate_link} target="_blank" rel="nofollow sponsored">Visit Tool</a>
      </div>
    </article>
  );
}
