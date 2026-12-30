# sumitparakh.github.io

Personal portfolio for **Sumit Parakh**: a static-exported Next.js single-page app with hash routing, designed for GitHub Pages.

- **Live site:** [https://sumit.abcl.ai/](https://sumit.abcl.ai/) (`sumitparakh.github.io` redirects here)
- **Repo:** [github.com/sumitparakh/sumitparakh.github.io](https://github.com/sumitparakh/sumitparakh.github.io)
- **Design identity:** "Signal workbench": a dark-first, chartreuse-accented engineer's instrument panel with a light theme, self-hosted type, an interactive oscilloscope, a real terminal, and an editorial work log.

## What is inside

- **Hash-routed SPA** so reloads, deep links, and back/forward never 404 on GitHub Pages.
- **Home** (`#/`): wide typography-led hero with an interactive domain router covering six business domains and concrete outcomes, selected work index, open-source preview, workbench with live oscilloscope + inline terminal, live GitHub readout with snapshot fallback, talk highlight, "Now", contact CTA.
- **Work explorer** (`#/work`): searchable, tag-filterable master-detail case-study index plus timeline view for professional work; filters, search, sort, and view sync to the URL.
- **Open source** (`#/open-source`): year-wise GitHub contribution activity heatmap, plus ledger of core contributions, merged fixes, documentation PRs, repo links, and technology icons.
- **Talks** (`#/talks`): public conference talks and company-internal trainings, split into Public talks and Internal talks & trainings with featured public talk styling.
- **Case studies** (`#/work/:slug`): sticky metadata rail, section deep links, outcome callout, prev/next navigation.
- **About** (`#/about`): bio, local avatar, profile facts, skills, experience, optional writing links, contact.
- **Command palette** (`Cmd/Ctrl+K`): keyboard-first navigation, project search, theme/motion/copy-email actions, external links.
- **Terminal overlay** (`Ctrl+``): a real command parser with history, tab completion, and commands wired to portfolio content.
- **Theme + motion controls**: dark/light/system theme persisted in `localStorage`; standard/reduced/off motion preference with a visible pause control for the signal animation.
- **AI-agent endpoints**: `/llms.txt`, `/llms-full.txt`, `/work.json`, `/.well-known/mcp/server-card.json`, and experimental in-browser WebMCP read-only tools.
- **Accessibility**: native `<dialog>` modals, skip link, route announcements and focus management, visible focus rings, 44px touch targets, reduced-motion handling, contrast-checked OKLCH tokens.

## Stack

- Next.js 16.5 (App Router) with `output: "export"` static export
- React 19, TypeScript strict, Tailwind CSS v4 (plus bespoke component CSS)
- Self-hosted Fontsource fonts: Bricolage Grotesque (display), Instrument Sans (body), IBM Plex Mono (terminal/metadata)
- Motion (`motion/react`) for the toast; CSS + Canvas for the rest
- `lucide-react` icons
- Vitest for unit tests; `tsx` for build scripts; `sharp` + headless Chrome for one-off asset generation
- GitHub Actions Pages deployment

## Local development

Requires Node 22 (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

> If your shell exports `NODE_ENV=production`, npm skips devDependencies. Use `NODE_ENV=development npm install` in that case.

Scripts:

| Script | What it does |
| --- | --- |
| `npm run dev` | Start Next.js dev server. `predev` validates content and generates agent files (drafts included for local review). |
| `npm run build` | Static export: validate content, generate agent files, `next build`, write `out/404.html` redirect shell and `out/.nojekyll`. |
| `npm run preview` | Serve `out/` locally on `http://127.0.0.1:4173` with GitHub Pages style `404.html` fallback. |
| `npm run lint` | ESLint. |
| `npm run typecheck` | `tsc --noEmit`. |
| `npm run test` | Vitest unit tests (hash router and project filters). |
| `npm run validate` | Validate `content/` (required fields, unique slugs, safe links, draft warnings). |
| `npm run sync:contributions` | Refresh `content/contributions.ts` from the GitHub contributions calendar (uses `GITHUB_TOKEN` or `gh` auth). |
| `npm run generate:assets` | Regenerate `public/og.png`, favicons, and `public/avatar.webp` (uses installed Google Chrome and `sharp`). |
| `npm run generate:agent-files` | Regenerate `public/llms.txt`, `llms-full.txt`, `work.json`, and the MCP card from content. |

## Hash routing contract

The site is one static `index.html`; all views live behind the hash.

| Hash URL | View |
| --- | --- |
| `#/` or `/` | Home |
| `#/work` | Project explorer |
| `#/work/:slug` | Case study |
| `#/open-source` | Open-source ledger |
| `#/talks` | Talks |
| `#/about` | About and contact |
| anything else | "Signal lost" not-found view |

Query state lives inside the hash for shareable URLs:

- `#/work?q=forge&tag=Platform&sort=newest&view=timeline`
- `#/work/gliffy-forge-native?section=approach`
- `#/about?to=contact`

Implementation:

- `src/lib/hash-router.ts` parses and builds hash routes, normalizes paths, and emits updates to a `useSyncExternalStore` hook (`src/hooks/useHashRoute.ts`).
- Internal links are plain `<a href="#/...">` anchors (`buildHash()`), never Next `<Link>` or raw `#id` anchors.
- Filter/search changes use `history.replaceState` (via `navigate(..., { replace: true })`) so typing does not spam history; route navigation pushes history entries.
- Route changes update `document.title`, announce the route, focus `<main>`, and scroll to top or to a `?section=` / `?to=` target.
- `scripts/postbuild.mjs` copies `out/index.html` to `out/404.html` and injects a tiny head script that redirects any non-hash pathname to `/#/<path><search>`. It also writes `.nojekyll`. This covers accidental non-hash links on GitHub Pages.

## Editing content

Everything visible comes from typed files in `content/`:

| File | Contents |
| --- | --- |
| `content/types.ts` | TypeScript data model. |
| `content/profile.ts` | Name, role, company, location, bios, socials, email, resume URL, avatar, stats snapshot, interests. |
| `content/projects.ts` | Work case studies only: slug, title, year, role, status, summary, outcome, tags, stack, links, optional GitHub snapshot, case-study sections/media. |
| `content/domains.ts` | Business-domain map: domain, company/products, period, summary, outcomes, related case-study slugs. |
| `content/openSource.ts` | Open-source ledger: repo, role, period, summary, metrics, technology keys, group. |
| `content/contributions.ts` | Snapshot of public GitHub contribution calendar data used by the Open source activity heatmap. |
| `content/experience.ts` | Experience timeline entries. |
| `content/talks.ts` | Talks with event, date, audience, featured flag, and links. |
| `content/writing.ts` | Optional external articles. The Writing section is hidden until non-empty. |
| `content/skills.ts` | Skill groups. |

### Drafts and placeholders

- Any item with `draft: true` renders in development with a visible **Draft** chip and is hidden from production builds unless `NEXT_PUBLIC_SHOW_DRAFTS=1` is set at build time.
- Agent files and production builds exclude drafts by default.
- `npm run validate` fails on duplicate slugs, missing required fields, invalid links, or internal links to unknown routes/projects. It warns about drafts and missing email/resume.
- Add project media under `public/` and reference it as a local path in `project.caseStudy.media` (with width, height, and alt text). Only add images you have verified.

### Content checklist

Content is populated from `docs/Sumit_Parakh_Resume.md` and `docs/career-evidence-public.md`. Keep these in sync when the source data changes:

1. **Profile**: `profile.email` is public and `profile.resumeUrl` points at `public/resume.pdf` (copied from `docs/Sumit_Parakh_Resume.pdf`). Refresh the PDF when the resume changes.
2. **Experience**: `content/experience.ts` holds the public career timeline; keep entries free of internal names, ticket IDs, and customer details.
3. **Projects**: the Work pages contain professional case studies only; personal open-source projects live in `content/openSource.ts`. Work case studies intentionally have empty `links` when no public URL exists.
4. **Domains**: `content/domains.ts` drives the hero domain router; each domain's `projectSlugs` must point at existing case studies.
5. **Open source**: `content/openSource.ts` drives the home preview and the Open source page (core, spotlight, fixes, docs, `also`). Every entry needs tech keys that map to `public/tech-icons/*.svg`. Verify PRs and metrics on GitHub before editing. The `angular/angular` entry is documentation PRs, not merged PRs; the Boa entry is a closed unmerged draft PR and is labeled as such.
6. **Contributions**: `content/contributions.ts` is a snapshot of the public GitHub contributions calendar; refresh it with `npm run sync:contributions` when you want new activity reflected.
7. **Talks**: `content/talks.ts` supports `audience` (`public`/`internal`) and `featured` for the Home On stage highlight; the Talks page splits public and internal talks. Internal talks have empty `links`; public talks should include a talk or repo link.
8. **Writing**: the section stays hidden until `content/writing.ts` has public external articles.
9. **Stats**: update the snapshot in `profile.ts` if you stop fetching live numbers; the site fetches GitHub public stats live with a 1-hour session cache and falls back to the snapshot.

### Generating agent files

`npm run generate:agent-files` (or the `predev` / `prebuild` hooks) reads `content/` and writes:

- `public/llms.txt`: concise profile, domains, selected work, open source, talks, routes, links to machine-readable files, and WebMCP tool list.
- `public/llms-full.txt`: full markdown archive of bio, projects, case studies, experience, talks, skills, and writing.
- `public/work.json`: structured JSON (`generatedAt`, `siteUrl`, `routes`, `profile`, `projects`, `domains`, `openSource`, `experience`, `talks`, `writing`, `skills`).
- `public/.well-known/mcp/server-card.json`: MCP discovery card describing the read-only tools and resource URLs.

These generated files are gitignored; they are rebuilt automatically before dev and build.

### WebMCP tools

`src/lib/webmcp.ts` feature-detects `document.modelContext` / `navigator.modelContext`. When present, it registers read-only tools from content: `get_profile_summary`, `get_work`, `get_case_study`, `search_portfolio`. Unsupported browsers get a silent no-op.

## Assets

```bash
npm run generate:assets
```

- Renders `public/og.png` (1200x630) with headless Chrome using the same self-hosted fonts.
- Renders `src/app/apple-icon.png`, `public/icon-192.png`, `public/icon-512.png` from `src/app/icon.svg`.
- Downloads the public GitHub avatar, resizes it to 320px, and writes `public/avatar.webp`.
- Requires Google Chrome installed at `/Applications/Google Chrome.app` on macOS and network access for the avatar.

Favicons use `src/app/icon.svg`; metadata, Open Graph, JSON-LD `Person`, robots, sitemap, and manifest live in `src/app/layout.tsx` and `public/`.

## Deployment

`.github/workflows/deploy.yml` builds and deploys `out/` to GitHub Pages on every push to `main` (and manual dispatch):

1. `npm ci`
2. `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`
3. `actions/configure-pages`, `actions/upload-pages-artifact` (`./out`), `actions/deploy-pages`

The repo is served from the custom domain `sumit.abcl.ai` with a `CNAME` file in `public/`. GitHub Pages serves the user-site root, so no `basePath` is needed. In GitHub, **Settings → Pages** is configured as **GitHub Actions** with custom domain `sumit.abcl.ai` and **Enforce HTTPS** enabled. The default `sumitparakh.github.io` domain redirects to the custom domain. If you also want `www.sumit.abcl.ai`, add a CNAME DNS record for `www` to `sumitparakh.github.io` and add `www.sumit.abcl.ai` in Pages settings.

Manual deploy check:

```bash
gh workflow run deploy.yml --ref main
gh run watch
curl -I https://sumit.abcl.ai/
```

Verify after deployment:

- `https://sumit.abcl.ai/#/work/gliffy-forge-native` loads and reloads correctly.
- `/llms.txt`, `/llms-full.txt`, `/work.json`, `/sitemap.xml`, `/robots.txt`, `/og.png` respond on the custom domain.
- `https://sumit.abcl.ai/work/gliffy-forge-native` returns the `404.html` shell that redirects to `/#/work/gliffy-forge-native`.
- `https://sumitparakh.github.io/` redirects to `https://sumit.abcl.ai/`.
- The repo is public.

## Structure

```
.github/workflows/deploy.yml     GitHub Pages deploy
content/                         Typed portfolio content
public/                          Static assets + generated agent files (gitignored)
scripts/                         Validate, generate, postbuild, preview, assets
src/app/                         App Router entry, layout metadata/theme script, global CSS
src/app/PortfolioApp.tsx         Client shell: routing, shortcuts, overlays, toast, WebMCP
src/components/                  Header, footer, terminal, palette, hero, sections, UI primitives
src/views/                       Home, Work, CaseStudy, OpenSource, Talks, About, NotFound
src/lib/                         Hash router, theme/motion stores, content selectors, filters, WebMCP
src/hooks/                       React hooks for route, theme, motion, GitHub stats, signal mode, copy
```

## Design and motion notes

- Tokens live in `src/app/globals.css` in OKLCH with a dark default and an authored light theme. Colors, type scale, spacing, radii, and dialog elevation are CSS custom properties; run `node <design-skill>/scripts/check.mjs .` to re-check contrast.
- `data-theme` and `data-motion` are applied by an inline pre-paint script in `src/app/layout.tsx` to avoid theme/motion flash and are re-applied in a layout effect for development Strict Mode.
- The signal canvas pauses when offscreen, hidden, muted by motion preference, or paused via the instrument control.
- Native `<dialog>` provides focus trapping and Escape handling for the palette, terminal overlay, and mobile menu. Dialog focus targets use `[data-dialog-autofocus]`.

## License

Personal portfolio content © Sumit Parakh. Code is available for reference and adaptation.
