## Architecture

```
                                                   ┌─> /            (homepage)
Notion ──> lib/ (fetch + map to slim types) ───────┼─> /blog        (post list)
             at build/revalidate time              ├─> /blog/[slug] (post)
                                                   └─> /sitemap.xml
```

- **Content lives in Notion.** One parent page (`NOTION_PAGE_ID`) holds three pages: `Frontpage` (the homepage code snippets), `Blog` and `Projects` (a database each). The site finds them by name, so renaming them breaks the lookup. Posts go live when their status is `Done`, projects when `Published` is ticked. Ticking `Featured` as well shows a project large, above the rest.
- **Everything is static with incremental regeneration.** Pages are built ahead of time and regenerated in the background at most once a minute (`revalidate: 60`). Visitors never wait on Notion, and edits still show up within about a minute.
- **Only what the page renders is sent to the browser.** `lib/notion.ts` maps the raw API responses to small types (`Project`, `PostSummary`) before they become page props.
- **Uploaded images get a permanent address.** Notion's own file links expire after an hour, which breaks them on cached pages. Pages link to `/api/notion-image` instead, which resizes the image to WebP and is cached at the edge. It only serves images from published content.
- **Tool icons are matched by name.** A tool tagged in Notion gets its icon from `lib/site.ts` or `lib/tools.ts`; one without an icon shows as text.
- **Code is highlighted at build time.** Code blocks are rendered with [Shiki](https://shiki.style) during data fetching (`lib/highlightCode.ts`), so no highlighting JavaScript ships to the browser.

## Development

1. Create a `.env` file at the root:

   ```
   NOTION_API_KEY=
   NOTION_PAGE_ID=
   ```

2. Install and run:

   ```bash
   npm install
   npm run dev
   ```

## Scripts

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Development server                  |
| `npm run build`     | Production build                    |
| `npm run lint`      | ESLint                              |
| `npm run typecheck` | TypeScript check                    |
| `npm test`          | Unit tests (Vitest) for `lib/`      |
