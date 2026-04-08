import Link from 'next/link';
import { getTools } from '@/lib/queries';

export default async function AdminToolsPage() {
  const tools = await getTools();
  return (
    <section className="panel">
      <div className="hero-actions" style={{ justifyContent: 'space-between' }}><h1>Manage Tools</h1><Link className="btn btn-sm" href="/admin/tools/new">Add New Tool</Link></div>
      <div className="table-wrap"><table><thead><tr><th>Name</th><th>Category</th><th>Rating</th><th>Actions</th></tr></thead><tbody>{tools.map(tool => <tr key={tool.id}><td>{tool.name}</td><td>{tool.category}</td><td>{tool.rating}</td><td><div className="hero-actions"><Link className="btn btn-secondary btn-sm" href={`/admin/tools/${tool.slug}`}>Edit</Link><button className="btn btn-secondary btn-sm">Delete</button></div></td></tr>)}</tbody></table></div>
    </section>
  );
}
