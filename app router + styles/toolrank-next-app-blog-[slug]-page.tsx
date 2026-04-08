import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site-header';
import { getPostBySlug } from '@/lib/queries';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return notFound();

  return (
    <>
      <SiteHeader />
      <main className="container section">
        <article className="prose">
          <span className="eyebrow">Article</span>
          <h1>{post.title}</h1>
          <p>{post.meta_description}</p>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
      </main>
    </>
  );
}
