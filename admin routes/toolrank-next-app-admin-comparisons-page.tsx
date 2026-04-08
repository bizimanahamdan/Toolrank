import { getTools } from '@/lib/queries';

export default async function ComparisonsPage() {
  const tools = await getTools();
  return (
    <section className="panel">
      <h1>Comparisons Manager</h1>
      <form className="admin-form two-col">
        <div><label>Tool A</label><select>{tools.map(tool => <option key={tool.id}>{tool.name}</option>)}</select></div>
        <div><label>Tool B</label><select>{tools.map(tool => <option key={tool.id}>{tool.name}</option>)}</select></div>
        <div className="full"><button className="btn" type="button">Create Comparison</button></div>
      </form>
    </section>
  );
}
