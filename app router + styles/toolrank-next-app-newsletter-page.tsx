import { SiteHeader } from '@/components/site-header';

export default function NewsletterPage() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <article className="panel prose">
          <span className="eyebrow">Newsletter</span>
          <h1>Get weekly AI tool picks and pricing updates.</h1>
          <form className="admin-form"><input placeholder="Email address" /><button className="btn" type="button">Subscribe</button></form>
        </article>
      </main>
    </>
  );
}
