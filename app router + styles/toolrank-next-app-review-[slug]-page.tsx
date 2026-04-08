import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site-header';
import { getToolBySlug } from '@/lib/queries';

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = await getToolBySlug(slug);
  if (!tool) return notFound();

  return (
    <>
      <SiteHeader />
      <main className="container section">
        <div className="panel">Affiliate disclosure: Some links may be affiliate links.</div>
        <article className="review-shell" style={{ marginTop: 16 }}>
          <span className="eyebrow">{tool.category} review</span>
          <h1>{tool.name} Review</h1>
          <p>{tool.description}</p>
          <div className="review-grid">
            <div>
              <div className="panel"><h2>Pros</h2><ul>{tool.pros.map(item => <li key={item}>{item}</li>)}</ul></div>
              <div className="panel" style={{ marginTop: 16 }}><h2>Cons</h2><ul>{tool.cons.map(item => <li key={item}>{item}</li>)}</ul></div>
              <div className="panel" style={{ marginTop: 16 }}><h2>Pricing</h2><div className="table-wrap"><table><thead><tr><th>Plan</th><th>Price</th><th>Details</th></tr></thead><tbody>{tool.pricing.map(row => <tr key={row.plan}><td>{row.plan}</td><td>{row.price}</td><td>{row.details}</td></tr>)}</tbody></table></div></div>
            </div>
            <aside>
              <div className="panel"><div className="badges"><span className="badge best">{tool.best_for}</span>{tool.sponsored ? <span className="badge sponsored">Sponsored</span> : null}</div><p>{tool.rating}/5 overall rating</p><a className="btn" href={tool.affiliate_link} target="_blank" rel="nofollow sponsored">Visit Tool</a></div>
            </aside>
          </div>
        </article>
      </main>
    </>
  );
}
