# ToolRank Next.js Starter

A production-style affiliate site starter using Next.js App Router with a Supabase-ready data model.

## Includes
- Public site pages
- Dynamic review and comparison routes
- Blog and article routes
- Admin layout shell
- Server action stubs for saving tools and posts
- Supabase schema starter
- Seed data

## Suggested structure
Rename these files into a real project structure:
- `app/layout.tsx`
- `app/page.tsx`
- `app/directory/page.tsx`
- `app/review/[slug]/page.tsx`
- `app/compare/[a]/[b]/page.tsx`
- `app/blog/page.tsx`
- `app/blog/[slug]/page.tsx`
- `app/about/page.tsx`
- `app/newsletter/page.tsx`
- `app/globals.css`
- `components/*`
- `lib/*`
- `supabase/schema.sql`

## Next step to make it fully real
1. Create a Next.js repo
2. Paste files into the matching paths
3. Add Supabase auth and route protection middleware
4. Replace seed queries with real Supabase queries
5. Wire admin forms to insert/update database rows
6. Deploy to Vercel

## Env vars
Use the values in `toolrank-next-env-example.txt`.
