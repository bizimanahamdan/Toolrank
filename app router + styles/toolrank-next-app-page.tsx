import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { ToolCard } from '@/components/tool-card';
import { getTools } from '@/lib/queries';

export default async function HomePage() {
  const tools = await getTools();
  const top = [...tools].sort((a,b) => b.rating - a.rating).slice(0,3);

  return (
    <>
      <div className="topbar container">Sponsored placement available • Advertise on ToolRank</div>
      <SiteHeader />
      <main className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">AI tools ranked for buyers</span>
            <h1>Find the right AI tool before you pay for it.</h1>
            <p>Reviews, comparisons, and buyer-focused guides built to rank and convert.</p>
            <div className="hero-actions">
              <Link className="btn" href="/directory">Browse tools</Link>
              <Link className="btn btn-secondary" href="/blog">Read guides</Link>
            </div>
          </div>
          <div className="panel"><p>Dark-mode-first niche affiliate site with real admin routes, review pages, comparison pages, and scalable data structure.</p></div>
        </section>
        <section className="section">
          <div className="tool-grid">{top.map(tool => <ToolCard key={tool.id} tool={tool} />)}</div>
        </section>
      </main>
    </>
  );
}
