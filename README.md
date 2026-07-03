# Course Detail Landing Page — Next.js App Router

Migrating the Course Detail page from Pages Router (`getServerSideProps`) to App
Router, optimized for high traffic, fast loads, and SEO.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The course list on the home
page links to the pages below.

## Routes

| Route | Description |
|---|---|
| `/courses/[id]` | Course detail page |
| `/api/courses/[id]` | Mock REST endpoint returning `{ id, title, description, instructorId, price }` |

Ids `1–10` are pre-rendered at build time (`generateStaticParams`). Any other id
in `1–50` is treated as a valid course and rendered on first request, then
cached. Ids outside `1–50` return a 404 via `not-found.tsx`.

## Key decisions

- **`revalidate = 3600`** — course detail data changes infrequently but needs to
  serve heavy traffic, so pages are cached and regenerated in the background at
  most once an hour (ISR) instead of re-fetching on every request.
- **`dynamicParams = true`** — only the 10 "popular" ids are pre-built; any other
  valid id still renders on-demand instead of 404ing, so the catalog isn't
  limited to what was known at build time.
- **`generateMetadata()`** — title/description/Open Graph tags are derived from
  the actual course data (not hardcoded), and fall back to a "not found" state
  instead of throwing.
- Data is read directly from `lib/courses.ts` inside the Server Component rather
  than via `fetch()` against the local `/api/courses/[id]` route — this follows
  Next.js's own guidance against a page self-fetching its own API route during
  static generation. The API route still exists as a standalone mock endpoint.

## Stack

Next.js 16 (App Router) · TypeScript (strict) · CSS Modules · `next/image`
