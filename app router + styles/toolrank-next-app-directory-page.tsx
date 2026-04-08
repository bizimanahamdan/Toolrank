import { SiteHeader } from '@/components/site-header';
import { ToolCard } from '@/components/tool-card';
import { getTools } from '@/lib/queries';

export default async function DirectoryPage() {
  const tools = await getTools();
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <span className="eyebrow">Directory</span>
        <h1>AI Tools Directory</h1>
        <p>Filter UI can be added client-side on top of this dataset.</p>
        <div className="tool-grid">{tools.map(tool => <ToolCard key={tool.id} tool={tool} />)}</div>
      </main>
    </>
  );
}
