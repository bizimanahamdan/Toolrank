import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { getPublishedPosts } from '@/lib/queries';

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <span className="eyebrow">Blog</span>
        <h1>Articles and buying guides</h1>
        <div className="post-grid">
          {posts.map(post => (
            <article className="panel" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.meta_description}</p>
              <Link className="btn btn-sm" href={`/blog/${post.slug}`}>Read article</Link>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
