export type Tool = {
  id: string;
  slug: string;
  name: string;
  category: 'Writing' | 'Image' | 'Video' | 'Coding' | 'Productivity';
  description: string;
  pros: string[];
  cons: string[];
  pricing: { plan: string; price: string; details: string }[];
  affiliate_link: string;
  rating: number;
  best_for: string;
  sponsored: boolean;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  seo_title: string;
  meta_description: string;
  content: string;
  status: 'draft' | 'publish';
  featured_image?: string;
};

export const seedTools: Tool[] = [
  { id: '1', slug: 'chatgpt', name: 'ChatGPT', category: 'Writing', description: 'General AI assistant for writing, research, and productivity.', pros: ['Flexible', 'Beginner-friendly', 'Large ecosystem'], cons: ['Prompt quality matters', 'Can feel broad rather than specialized'], pricing: [{ plan: 'Free', price: '$0', details: 'Basic usage' }, { plan: 'Plus', price: '$20/mo', details: 'Premium access' }], affiliate_link: 'https://example.com/chatgpt?ref=toolrank', rating: 4.8, best_for: 'Best for General AI Work', sponsored: false },
  { id: '2', slug: 'claude', name: 'Claude', category: 'Productivity', description: 'Strong for long-form analysis and document work.', pros: ['Long context', 'Clean writing', 'Great summaries'], cons: ['Smaller ecosystem', 'Feature rollout varies'], pricing: [{ plan: 'Free', price: '$0', details: 'Basic access' }, { plan: 'Pro', price: '$20/mo', details: 'Higher limits' }], affiliate_link: 'https://example.com/claude?ref=toolrank', rating: 4.7, best_for: 'Best for Long-Form Analysis', sponsored: false },
  { id: '3', slug: 'jasper', name: 'Jasper', category: 'Writing', description: 'Marketing-focused content platform for teams.', pros: ['Brand voice', 'Campaign workflows'], cons: ['Higher price', 'Less useful for general work'], pricing: [{ plan: 'Creator', price: '$39/mo', details: 'Solo content workflows' }], affiliate_link: 'https://example.com/jasper?ref=toolrank', rating: 4.3, best_for: 'Best for Marketing Teams', sponsored: true },
  { id: '4', slug: 'midjourney', name: 'Midjourney', category: 'Image', description: 'High-quality artistic image generation.', pros: ['Image quality', 'Creative styles'], cons: ['Less exact control'], pricing: [{ plan: 'Basic', price: '$10/mo', details: 'Entry-level usage' }], affiliate_link: 'https://example.com/midjourney?ref=toolrank', rating: 4.6, best_for: 'Best for Artistic Images', sponsored: false },
  { id: '5', slug: 'runway', name: 'Runway', category: 'Video', description: 'AI video generation and editing for creators.', pros: ['Video workflow', 'Editing tools'], cons: ['Credit-based limits'], pricing: [{ plan: 'Basic', price: '$0', details: 'Limited credits' }], affiliate_link: 'https://example.com/runway?ref=toolrank', rating: 4.4, best_for: 'Best for AI Video Editing', sponsored: false },
  { id: '6', slug: 'cursor', name: 'Cursor', category: 'Coding', description: 'AI-first editor for developers.', pros: ['Great developer UX', 'Fast edits'], cons: ['Mostly for engineers'], pricing: [{ plan: 'Pro', price: '$20/mo', details: 'Premium coding assistance' }], affiliate_link: 'https://example.com/cursor?ref=toolrank', rating: 4.7, best_for: 'Best for AI Coding', sponsored: false }
];

export const seedPosts: Post[] = [
  { id: '1', slug: 'best-ai-writing-tools', title: 'Best AI Writing Tools in 2026', seo_title: 'Best AI Writing Tools in 2026', meta_description: 'A buyer-focused guide to the best AI writing tools.', content: '<h2>What matters</h2><p>Choose based on workflow, output quality, and value.</p>', status: 'publish' },
  { id: '2', slug: 'cursor-vs-chatgpt-for-coding', title: 'Cursor vs ChatGPT for Coding', seo_title: 'Cursor vs ChatGPT for Coding', meta_description: 'Which coding AI tool is better?', content: '<h2>Quick take</h2><p>Cursor is stronger in-editor. ChatGPT is broader.</p>', status: 'publish' },
  { id: '3', slug: 'best-ai-image-generators', title: 'Best AI Image Generators', seo_title: 'Best AI Image Generators', meta_description: 'Top image tools for creators and marketers.', content: '<h2>Top picks</h2><p>Midjourney remains a standout for artistic output.</p>', status: 'draft' }
];
