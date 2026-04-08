import { cache } from 'react';
import { seedPosts, seedTools } from '@/lib/data';

export const getTools = cache(async () => seedTools);
export const getToolBySlug = cache(async (slug: string) => seedTools.find(t => t.slug === slug));
export const getPosts = cache(async () => seedPosts);
export const getPublishedPosts = cache(async () => seedPosts.filter(p => p.status === 'publish'));
export const getPostBySlug = cache(async (slug: string) => seedPosts.find(p => p.slug === slug));
