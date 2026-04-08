import { getPosts, getTools } from '@/lib/queries';

export default async function AdminDashboardPage() {
  const tools = await getTools();
  const posts = await getPosts();
  return (
    <>
      <section className="admin-topbar"><div><span className="eyebrow">Admin panel</span><h1>Dashboard</h1></div></section>
      <section className="admin-stats">
        <article className="kpi"><strong>{tools.length}</strong><span>Total tools listed</span></article>
        <article className="kpi"><strong>{posts.length}</strong><span>Total blog posts</span></article>
        <article className="kpi"><strong>12,480</strong><span>Total page views</span></article>
        <article className="kpi"><strong>324</strong><span>Newsletter subscribers</span></article>
      </section>
    </>
  );
}
