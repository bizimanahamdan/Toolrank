import Link from 'next/link';
import { getPosts } from '@/lib/queries';

export default async function AdminPostsPage() {
  const posts = await getPosts();
  return (
    <section className="panel">
      <div className="hero-actions" style={{ justifyContent: 'space-between' }}><h1>Manage Posts</h1><Link className="btn btn-sm" href="/admin/posts/new">Add New Blog Post</Link></div>
      <div className="table-wrap"><table><thead><tr><th>Title</th><th>Status</th><th>SEO Title</th><th>Actions</th></tr></thead><tbody>{posts.map(post => <tr key={post.id}><td>{post.title}</td><td>{post.status}</td><td>{post.seo_title}</td><td><div className="hero-actions"><Link className="btn btn-secondary btn-sm" href={`/admin/posts/${post.slug}`}>Edit</Link><Link className="btn btn-secondary btn-sm" href={`/blog/${post.slug}`}>View</Link><button className="btn btn-secondary btn-sm">Delete</button></div></td></tr>)}</tbody></table></div>
    </section>
  );
}
