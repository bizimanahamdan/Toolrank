import { saveToolAction } from '@/lib/actions';

export default function NewToolPage() {
  return (
    <section className="panel">
      <h1>Add New Tool</h1>
      <form action={saveToolAction} className="admin-form two-col">
        <div><label>Tool Name</label><input name="name" required /></div>
        <div><label>Slug</label><input name="slug" required /></div>
        <div><label>Category</label><select name="category"><option>Writing</option><option>Image</option><option>Video</option><option>Coding</option><option>Productivity</option></select></div>
        <div><label>Rating</label><input name="rating" type="number" min="1" max="5" step="0.1" required /></div>
        <div className="full"><label>Description</label><textarea name="description" rows={4} required /></div>
        <div><label>Pros</label><textarea name="pros" rows={4} placeholder="One per line" /></div>
        <div><label>Cons</label><textarea name="cons" rows={4} placeholder="One per line" /></div>
        <div><label>Pricing</label><textarea name="pricing" rows={4} placeholder="One per line" /></div>
        <div><label>Affiliate Link</label><input name="affiliate_link" type="url" required /></div>
        <div><label>Best For</label><input name="best_for" required /></div>
        <div><label><input name="sponsored" type="checkbox" /> Sponsored</label></div>
        <div className="full"><button className="btn" type="submit">Save Tool</button></div>
      </form>
    </section>
  );
}
