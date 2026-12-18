# Vercel Daily

A fictional news publication built with Next.js 16 (App Router, Cache Components) to demonstrate server rendering, `use cache`, Suspense streaming, Server Actions and `proxy.ts` access control.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm test         # unit tests (Vitest)
npm run lint && npm run typecheck
```

Content is served by this app's own Route Handlers under `/api` and fetched over HTTP by the repository (see [Content API](#content-api)). No extra setup is needed.

Optional: set `NEXT_PUBLIC_SITE_URL` to the deployed origin so Open Graph URLs resolve correctly. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically.

## Routes

| Route | Rendering |
| --- | --- |
| `/` | Static shell with cached featured articles. The breaking news banner and subscription button stream in behind Suspense. |
| `/articles/[slug]` | Fully cached full article for subscribers. Trending articles stream in behind Suspense. |
| `/articles/[slug]/preview` | Teaser and paywall. Served to non-subscribers through a `proxy.ts` rewrite. |
| `/search` | Server-rendered from `?q=` and `?category=`. A client panel handles debounced input and pending state. |
| `/api/*` | Route Handlers serving the content API (see below). |

## Architecture

```
src/
  app/                 Routes, layouts, metadata, Open Graph images
    api/               Content API Route Handlers (articles, trending, breaking news)
  components/
    ui/                Design-system primitives (button styles, skeleton, spinner, container)
    layout/            Header, navigation, footer
    home/              Hero, breaking news banner, featured grid
    article/           Cards, grid, header, body, paywall, trending
    search/            Search panel (client), results, skeleton
    subscription/      Subscribe / unsubscribe controls and status
  lib/
    articles/          Types, categories and the cached repository
    content/           API client, server-side store and query-param parsing
    search/            URL filter parsing and shared search constants
    subscription/      Cookie constants, session read, Server Actions
    metadata.ts        Shared Open Graph and article metadata builders
    og-image.tsx       Open Graph image renderer
  content/             Article and breaking news JSON (source of truth for the API)
  proxy.ts             Paywall access control
  **/*.test.ts         Unit tests, next to the code they cover
vitest.config.mts      Test configuration
```

Key decisions:

- **Repository boundary.** Pages only call `lib/articles/repository.ts`. Each function declares its own `cacheLife` and `cacheTag`, and content is fetched over HTTP from the content API through `lib/content/client.ts`, so the data source can change without touching pages.
- **Paywall in the proxy.** Non-subscribers requesting `/articles/[slug]` are rewritten to `/preview`, so the full body is never rendered for them. Subscribers requesting `/preview` are redirected back. Because the article page never reads cookies, it stays cacheable.
- **Subscription state.** An httpOnly session cookie set and cleared by Server Actions. Actions redirect back to the referring page so the proxy re-evaluates access.
- **Search state lives in the URL.** Refreshing or sharing a link restores the query and category. Auto-search starts at 3 characters with a 400 ms debounce; Enter or the Search button submits any non-empty query; clearing the input removes `q`.
- **Design tokens.** Colors, fonts and radii are defined once in `globals.css` and exposed to Tailwind through `@theme`, with light and dark schemes.

## Testing

Unit tests use [Vitest](https://vitest.dev) and are written as Given / When / Then. They cover the logic that does not need a browser:

| File | What it checks |
| --- | --- |
| `lib/search/filters.test.ts` | Parsing URL params, active-filter detection, building the shareable search URL |
| `lib/articles/categories.test.ts` | Category validation and labels |
| `lib/articles/repository.test.ts` | Request URLs and params sent to the API, 404 to `null`, error handling (with `fetch` stubbed) |
| `lib/content/store.test.ts` | Lookup by slug, featured/trending lists, search matching, filtering and limits |
| `app/api/api.test.ts` | Route Handler responses: status codes, filters, limits, validation |
| `lib/utils/format-date.test.ts` | Timezone-stable date formatting |
| `lib/metadata.test.ts` | Open Graph defaults and article metadata |
| `proxy.test.ts` | Paywall: rewrite for guests, pass-through and redirect for subscribers |

```bash
npm test
```

## Requirements checklist

| Requirement | Where it is met |
| --- | --- |
| Responsive app with shared layouts, navigation and detail pages | Root layout renders the header, navigation and footer for every route. `/articles/[slug]` is the detail page. Checked at 360 px, 390 px and desktop widths with no horizontal overflow. |
| Server rendering, data fetching, caching and streaming | Server Components read through the repository, which `fetch()`es JSON from the app's own content API. `use cache` with `cacheLife` and `cacheTag` caches the data. `cacheComponents` is enabled. The breaking banner, trending list, subscription state and search results stream behind Suspense. |
| Interactive search | Debounced search (3+ characters), category filter, Enter or button submit, loading state, empty state, and URL-persisted state. |
| Actions that change application state | `subscribe` and `unsubscribe` Server Actions set or clear a cookie, and the proxy then switches the article between preview and full. |
| Header, footer and layout | Persistent header with logo, navigation and subscription status. Footer with year and copyright. |
| Metadata | Root defaults with a title template, per-page metadata, and Open Graph tags with images for every page. |
| Repository and configuration | `package.json`, `next.config.ts`, `eslint.config.mjs`, `tsconfig.json`, `vitest.config.mts` and `.gitignore` are included. |

## Content API

The assignment's API reference points at a Swag Store API whose OpenAPI spec lists products, cart, categories, promotions and store config, but no articles, trending or breaking-news endpoints. The app therefore ships its own content API as Next.js Route Handlers, backed by `src/content/*.json`.

| Endpoint | Returns |
| --- | --- |
| `GET /api/articles?featured=true&category=ai&q=caching&limit=5` | Article summaries (no body), newest first. `400` for an unknown category. |
| `GET /api/articles/:slug` | The full article, or `404`. |
| `GET /api/trending?exclude=:slug&limit=4` | Summaries ordered by trending rank. |
| `GET /api/breaking-news` | Breaking news items, newest first. |

How it is consumed:

- Pages never touch the JSON. They call `lib/articles/repository.ts`, which `fetch()`es the endpoints above and wraps each call in `use cache` with its own `cacheLife` and `cacheTag`.
- The API base URL is `API_BASE_URL` if set, otherwise `https://$VERCEL_URL` on Vercel, otherwise `http://localhost:$PORT`. Set `API_BASE_URL` to point at an external API instead, or on Vercel deployments with Deployment Protection enabled, where a server-side request to the deployment's own URL would be rejected.
- `next build` prerenders before any server is listening, so during the build only, the client calls the same Route Handlers in-process (`NEXT_PHASE=phase-production-build`). Prerendered output is identical to what the HTTP API serves at runtime.
- A non-2xx response other than `404` throws, so a broken API fails loudly instead of rendering empty pages.
