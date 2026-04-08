'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const toolSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  category: z.string().min(2),
  description: z.string().min(10),
  pros: z.string(),
  cons: z.string(),
  pricing: z.string(),
  affiliate_link: z.string().url(),
  rating: z.coerce.number().min(1).max(5),
  best_for: z.string().min(2),
  sponsored: z.coerce.boolean().optional()
});

const postSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(2),
  seo_title: z.string().min(3),
  meta_description: z.string().min(10),
  content: z.string().min(10),
  status: z.enum(['draft', 'publish'])
});

export async function saveToolAction(formData: FormData) {
  toolSchema.parse({
    name: formData.get('name'),
    slug: formData.get('slug'),
    category: formData.get('category'),
    description: formData.get('description'),
    pros: formData.get('pros'),
    cons: formData.get('cons'),
    pricing: formData.get('pricing'),
    affiliate_link: formData.get('affiliate_link'),
    rating: formData.get('rating'),
    best_for: formData.get('best_for'),
    sponsored: formData.get('sponsored') === 'on'
  });
  revalidatePath('/admin');
}

export async function savePostAction(formData: FormData) {
  postSchema.parse({
    title: formData.get('title'),
    slug: formData.get('slug'),
    seo_title: formData.get('seo_title'),
    meta_description: formData.get('meta_description'),
    content: formData.get('content'),
    status: formData.get('status')
  });
  revalidatePath('/admin');
}
