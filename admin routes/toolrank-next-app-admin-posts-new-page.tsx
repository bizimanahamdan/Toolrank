import { RichEditor } from '@/components/rich-editor';
import { savePostAction } from '@/lib/actions';

export default function NewPostPage() {
  return (
    <section className="panel">
      <h1>Add New Blog Post</h1>
      <form action={savePostAction} className="admin-form two-col">
        <div className="full"><label>Post Title</label><input name="title" required /></div>
        <div><label>Slug</label><input name="slug" required /></div>
        <div><label>Status</label><select name="status"><option value="draft">Draft</option><option value="publish">Publish</option></select></div>
        <div><label>SEO Title</label><input name="seo_title" required /></div>
        <div><label>Meta Description</label><input name="meta_description" required /></div>
        <div className="full"><label>Featured Image</label><input name="featured_image" type="file" /></div>
        <div className="full"><label>Content</label><RichEditor name="content" /></div>
        <div className="full"><button className="btn" type="submit">Save Post</button></div>
      </form>
    </section>
  );
}
