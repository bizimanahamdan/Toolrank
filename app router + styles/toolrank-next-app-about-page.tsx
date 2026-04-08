import { SiteHeader } from '@/components/site-header';

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <article className="prose">
          <span className="eyebrow">About</span>
          <h1>ToolRank helps readers choose AI software with less hype.</h1>
          <p>We publish practical reviews, comparisons, and buying guides designed for high-intent search traffic.</p>
        </article>
      </main>
    </>
  );
}
