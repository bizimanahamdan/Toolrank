export default function SettingsPage() {
  return (
    <section className="panel">
      <h1>Settings</h1>
      <form className="admin-form">
        <div><label>Site Name</label><input defaultValue="ToolRank" /></div>
        <div><label>Affiliate Disclosure Text</label><textarea rows={4} defaultValue="Affiliate disclosure: Some links may be affiliate links." /></div>
        <div><label>Banner Ad Code Slot</label><textarea rows={5} defaultValue="<!-- ad code here -->" /></div>
        <div><button className="btn" type="button">Save Settings</button></div>
      </form>
    </section>
  );
}
