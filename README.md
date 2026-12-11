# Mini Met Museum

A small virtual gallery built on [The Met Collection API](https://metmuseum.github.io/).

- **Browse by category**: each Met department is a category at `/departments/[id]` (paginated gallery of highlights).
- **Artwork modal**: clicking an artwork opens it in a modal. This uses a parallel route (`app/@modal`) that intercepts `/artwork/[id]`.
- **Shareable URLs**: `/artwork/[id]` is also a full page with dynamic metadata (title, description, Open Graph image) when opened directly or refreshed.
- **Artwork of the day**: a highlight picked by UTC date on the home page.
- **Caching / ISR**: API reads in `app/lib/met.ts` use `'use cache'` with `cacheLife`. Departments and a few artworks are prerendered via `generateStaticParams`; other artworks are generated on first visit and cached.

## Development

```bash
pnpm dev     # start the dev server
pnpm build   # production build
pnpm lint
```

No API key is needed. `pnpm build` prerenders pages from live API data, so the Met API must be reachable when you build; runtime failures are handled with error states.
