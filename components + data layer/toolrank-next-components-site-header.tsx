import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="site-header container">
      <Link className="brand" href="/"><span className="brand-mark">T</span><span>ToolRank</span></Link>
      <nav>
        <Link href="/directory">Directory</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/compare/chatgpt/claude">Comparisons</Link>
        <Link href="/about">About</Link>
        <Link className="btn btn-sm" href="/newsletter">Newsletter</Link>
      </nav>
    </header>
  );
}
