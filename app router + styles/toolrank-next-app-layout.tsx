import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ToolRank',
  description: 'AI tools reviews, comparisons, and buying guides.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
