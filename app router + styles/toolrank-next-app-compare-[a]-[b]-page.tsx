import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site-header';
import { getToolBySlug } from '@/lib/queries';

export default async function ComparePage({ params }: { params: Promise<{ a: string; b: string }> }) {
  const { a, b } = await params;
  const toolA = await getToolBySlug(a);
  const toolB = await getToolBySlug(b);
  if (!toolA || !toolB) return notFound();

  return (
    <>
      <SiteHeader />
      <main className="container section">
        <article className="compare-shell">
          <span className="eyebrow">Comparison</span>
          <h1>{toolA.name} vs {toolB.name}</h1>
          <div className="table-wrap"><table><thead><tr><th>Criteria</th><th>{toolA.name}</th><th>{toolB.name}</th></tr></thead><tbody><tr><td>Rating</td><td>{toolA.rating}/5</td><td>{toolB.rating}/5</td></tr><tr><td>Best for</td><td>{toolA.best_for}</td><td>{toolB.best_for}</td></tr><tr><td>Category</td><td>{toolA.category}</td><td>{toolB.category}</td></tr></tbody></table></div>
        </article>
      </main>
    </>
  );
}
