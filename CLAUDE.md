# Modern Portfolio Showcase

A responsive single-page portfolio for Alex Morgan, with filterable case studies, dark mode, resume download, testimonials, and a contact form that emails and persists messages.

## Masterplan

- Present Alex Morgan as a product designer and frontend developer who bridges strategy, visual systems, and implementation.
- Help prospective clients quickly understand services, credibility, selected work, and availability.
- Convert visitors into project inquiries through prominent “Start a project” and contact-form calls to action.
- Provide concise, individually routable project case studies without requiring a CMS.
- Keep all portfolio content lightweight and code-managed while saving inbound messages through GenMB capabilities.

## Tech Stack & Architecture

- **React + TypeScript** mounted in `src/main.tsx`.
- **Vite** build tooling configured in `vite.config.ts`.
- **Tailwind CSS v4** via `@tailwindcss/vite`; design tokens and global styles live in `src/styles/main.css`.
- **React Router DOM** with a `HashRouter` in `src/App.tsx`.
  - Home route: `#/`
  - Project route: `#/projects/:projectId`
  - Hash routing is intentional for static hosting compatibility; do not switch to browser routing without server rewrite support.
- **Lucide React** supplies all interface icons.
- **`clsx` + `tailwind-merge`** are wrapped by `cn()` in `src/lib/utils.ts` for safely combining Tailwind class strings.
- **GenMB Contact Form SDK** is injected directly by `index.html` as `window.genmb.contactForm`.
- **GenMB KV SDK** is also injected in `index.html` as `window.genmb.kv`; TypeScript declarations are in `src/types/genmb.d.ts`.
- No application backend source exists in this repository. The generated SDKs call platform APIs:
  - `POST /api/contact/submit` for emailed contact messages.
  - KV API under `/api/kv/{appId}` for persisted records and counters.

### State and UI patterns

- Page-local React state is used for project filtering (`HomePage.tsx`) and contact fields/errors/submission (`ContactForm.tsx`).
- Theme preference is stored in browser `localStorage` under `portfolio-theme`; `Header.tsx` applies/removes the `.dark` class on `<html>`.
- Toast state is shared through `ToastProvider` context in `src/components/ToastProvider.tsx`.
- Portfolio projects and testimonials are static typed data from `src/data/projects.ts`; project detail pages resolve the route param against this array.
- `setPageMeta()` in `src/lib/utils.ts` updates document title and description per page.

## File Structure

```text
index.html                         # HTML shell, SEO defaults, GenMB contact/KV SDK injection.
public/
└── alex-morgan-resume.txt         # Downloadable plain-text resume linked from the portfolio.
src/
├── main.tsx                       # React entry point; imports global Tailwind styles.
├── App.tsx                        # HashRouter, shared Header/Footer, route definitions, toast provider.
├── styles/
│   └── main.css                   # Tailwind import, light/dark OKLCH tokens, global base styles.
├── data/
│   └── projects.ts                # Typed project catalog, category options, testimonial content.
├── lib/
│   └── utils.ts                   # cn() Tailwind utility and setPageMeta() helper.
├── types/
│   └── genmb.d.ts                 # Type definitions for injected window.genmb SDKs.
├── components/
│   ├── Header.tsx                 # Sticky navigation, active section observer, theme toggle.
│   ├── ProjectCard.tsx            # Reusable work-gallery card linking to a case study.
│   ├── ContactForm.tsx            # Validated inquiry form; contact email + KV persistence.
│   ├── ToastProvider.tsx          # Global timed, dismissible success/error/info toast system.
│   └── ui/
│       └── button.tsx             # Shared button variants and accessible focus behavior.
└── pages/
    ├── HomePage.tsx               # Hero, about, skills, work filtering, testimonials, contact/social content.
    └── ProjectDetailPage.tsx      # Individual project case-study route and project-specific metadata.
vite.config.ts                     # React and Tailwind Vite plugins.
package.json                       # Frontend dependencies and scripts.
```

## Key Features

### Portfolio home page

`src/pages/HomePage.tsx` provides the primary marketing flow:

- Hero with availability status, positioning statement, experience/launch metrics, and CTAs to work/contact.
- About section with portrait, overview, and three capability cards:
  - Product thinking
  - Visual systems
  - Front-end craft
- Selected-work gallery backed by `projects` from `src/data/projects.ts`.
- Category filtering with the fixed options exported as `projectCategories`:
  - `All work`
  - `Product design`
  - `Web development`
  - `Brand systems`
- Testimonials sourced from the exported `testimonials` array.
- Resume download from `/alex-morgan-resume.txt`.
- Social/contact links and contact form.

Do not introduce a CMS or remote portfolio-data fetch unless static `projects.ts` is deliberately replaced. The current gallery and detail pages depend on stable project `id` values.

### Project case studies

Each `Project` in `src/data/projects.ts` has:

```ts
type Project = {
  id: string
  title: string
  category: 'Product design' | 'Web development' | 'Brand systems'
  year: string
  summary: string
  description: string
  role: string
  impact: string
  services: string[]
  cover: string
  images: { src: string; alt: string }[]
  accent: string
}
```

Requirements:

- `id` must be URL-safe and unique because it forms `/projects/:projectId`.
- Every image requires meaningful `alt` text.
- `accent` is a Tailwind gradient fragment used as a visual fallback/overlay.
- The current images use external Picsum/Pexels URLs. Images intentionally hide on load failure; retain the colored gradient so cards do not become visually empty.
- Add a project by extending `projects`; it should automatically appear in the gallery if its category is included in `projectCategories`.

### Theme toggle and section navigation

`src/components/Header.tsx`:

- Uses `localStorage` and the root `.dark` class; default is light unless `portfolio-theme === 'dark'`.
- Tracks the most visible home-page section with `IntersectionObserver`.
- Navigation buttons scroll to `#about`, `#work`, and `#contact`.
- When activated from a detail page, section navigation returns to `/?section=<id>`. `HomePage.tsx` reads this query value and scrolls after navigation.
- Desktop nav is hidden below `md`; the “Start a project” button is hidden below `sm`. Keep key actions reachable through page CTAs on narrow screens.

### Contact form and persistence

`src/components/ContactForm.tsx` validates client-side before submission:

| Field | Requirement |
|---|---|
| `name` | Required, 1–200 characters |
| `email` | Required, valid email syntax |
| `subject` | Optional, maximum 500 characters |
| `message` | Required, 1–5,000 characters |

Submission sequence:

1. Submit to `window.genmb.contactForm.submit(...)`, which emails the app owner.
2. Create a UUID-backed message record.
3. Persist it through `window.genmb.kv.set()` with key `portfolio:message:<uuid>`.
4. Increment `portfolio:message-count`.
5. Reset the form and show a success toast.

Stored message shape:

```ts
{
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string // ISO timestamp
}
```

**Important gotcha:** email delivery may succeed while KV persistence fails, because both occur in one `try` block. In that case the UI reports failure even though the recipient may have received the email. If changing this behavior, distinguish partial success clearly rather than resubmitting the email automatically.

The GenMB SDK is globally injected by `index.html`; do not remove those scripts or `src/types/genmb.d.ts` unless replacing the integration entirely.

### Toasts and accessibility

- `ToastProvider` must wrap any component using `useToast()`.
- Toasts auto-dismiss after five seconds and can be dismissed manually.
- Forms expose invalid fields with `aria-invalid` and error descriptions.
- Interactive controls use visible keyboard focus rings.
- Shared `Button` defaults to `type="button"`; explicitly pass `type="submit"` for form submissions.

## Design Guidelines

- **Visual character:** clean editorial/product-design portfolio; generous whitespace, muted surfaces, rounded cards, restrained shadows, and subtle hover elevation.
- **Typography:** `Inter` when available, then system sans-serif fallbacks. Large hero headings use tight negative tracking; metadata uses uppercase letter spacing.
- **Color system:** semantic OKLCH CSS variables in `src/styles/main.css`, exposed to Tailwind via `@theme inline`.
  - Warm off-white background in light mode.
  - Deep blue-gray background in dark mode.
  - Blue/violet primary accent.
  - Green, yellow, and orange chart tones distinguish project overlays.
  - Red destructive token for validation and error states.
- **Layout:** content is generally constrained to `max-w-6xl`, with horizontal padding `px-5` and `lg:px-8`.
- **Responsive behavior:** single-column-first layouts expand into grids at `sm`/`lg`; avoid fixed widths that break the `320px` minimum viewport.
- **Motion:** use short `duration-200` transitions, small card lifts, and modest image scaling. Preserve existing hover/focus distinctions.

## App Flow

1. Visitor lands at `#/` and sees the hero with paths to selected work or contact.
2. Header navigation smooth-scrolls through About, Work, and Contact; active desktop nav state follows visible sections.
3. Visitor filters work by category, then selects “View case study.”
4. The app opens `#/projects/:projectId`; project content is resolved from the static catalog.
5. From a case study, header navigation can return to a requested home-page section through `?section=`.
6. Visitor can download `/alex-morgan-resume.txt`, use social links, email directly, or send an inquiry.
7. Form errors appear on blur and submit; successful or failed submissions produce both inline feedback and a toast.
8. Theme selection persists across future visits in the same browser.

## Conventions

- Use PascalCase for React components and page files; use camelCase for functions, variables, and data properties.
- Keep reusable visual primitives in `src/components/`; page composition belongs in `src/pages/`.
- Use `Button` from `src/components/ui/button.tsx` rather than reproducing button interaction, focus, disabled, and transition styles.
- Use `cn()` from `src/lib/utils.ts` whenever conditional Tailwind classes are needed.
- Prefer semantic Tailwind tokens (`bg-card`, `text-muted-foreground`, `border-input`) over hardcoded colors so both themes remain correct.
- Preserve `scroll-mt-20` on navigable home sections to account for the sticky header.
- Update metadata with `setPageMeta()` in new route-level pages.
- To add a page:
  1. Create it in `src/pages/`.
  2. Add its route in `src/App.tsx`.
  3. Add route-aware navigation only where needed.
  4. Set page metadata on mount.
  5. Verify direct hash navigation and both light/dark themes.

## Platform (GenMB)

This app is built and hosted on GenMB.

**Runtime:** Browser sandbox (iframe) or Cloud Run. No Node.js server — all code runs client-side unless `backend/` exists.

**Dependencies:** CDN-only (esm.sh, cdn.tailwindcss.com, unpkg). Use ES module imports with full CDN URLs. No `npm install` at runtime.

**Entry point:** `index.html` must include all CDN script tags. Tailwind via CDN with inline config.

**Built-in services (relative API paths only, never hardcode domains):**
- `/api/ai/completion` — AI proxy | `/api/data/{appId}/*` — PostgreSQL (DataConnect SDK)
- `/api/storage/{appId}/*` — File uploads (GCS) | `/api/auth/google/*` — Google OAuth
- `/api/contact/submit` — Contact form | SDKs: `window.genmb.db`, `.storage`, `.auth`

**File structure:** `index.html` (entry), `src/` (source), `styles/` (CSS), `backend/` (optional FastAPI), `CLAUDE.md` (this file).

**Cannot:** Install npm packages at runtime, access filesystem, make direct server-side calls from frontend, modify infra.
