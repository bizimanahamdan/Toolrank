import Link from 'next/link';
import { ReactNode } from 'react';

const links = [
  ['Dashboard', '/admin'],
  ['Add Tool', '/admin/tools/new'],
  ['Manage Tools', '/admin/tools'],
  ['Add Post', '/admin/posts/new'],
  ['Manage Posts', '/admin/posts'],
  ['Comparisons', '/admin/comparisons'],
  ['Subscribers', '/admin/subscribers'],
  ['Settings', '/admin/settings']
];

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar glass">
        <Link className="brand" href="/"><span className="brand-mark">T</span><span>ToolRank</span></Link>
        <nav className="admin-nav">
          {links.map(([label, href]) => <Link key={href} className="admin-link" href={href}>{label}</Link>)}
        </nav>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
