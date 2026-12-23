<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:convex-agent-rules -->

## This is NOT the Convex you know

<!-- prettier-ignore -->
This version of Convex may differ from your training data: APIs, conventions and
recommended components may all have changed. Before writing any Convex code,
read `node_modules/convex/docs/what-to-use-when.md` first, then the relevant
guide in `node_modules/convex/docs/`. They match the installed version.

<!-- prettier-ignore -->
If your user has no Convex account, `npx convex dev` runs a backend on this
machine only. To put the app online without an account, follow
`node_modules/convex/docs/auth.md`.

`npx convex dev` adds this block back if it's removed, so commit it with your
work.

<!-- To turn this off, run npx convex ai-files disable. -->
<!-- END:convex-agent-rules -->

## Project conventions

### Vendored UI components — change as little as possible

`components/ui/**` is the full shadcn/ui set (style `base-nova`, built on
[Base UI](https://base-ui.com), installed with `shadcn add --all`), together
with `hooks/use-mobile.ts`, `hooks/use-highlighted-code.ts` and
`lib/highlighter.tsx`. Treat these files as **vendored**:

- Don't restyle or refactor them. Style at the call site with `className`, or
  wrap them in a component under `components/site/` or a feature folder.
- Change the look globally through the theme tokens in `app/globals.css`,
  not by editing component files.
- If a change is unavoidable (a real bug, an accessibility fix), keep it small
  and add a `// local change:` comment so it survives an update with
  `pnpm dlx shadcn@latest add <name> --overwrite` (diff before overwriting).
- They are excluded from Oxlint and Oxfmt on purpose (see `.oxlintrc.json` and `.oxfmtrc.json`).

### Content and i18n

- Ukrainian is the default locale at unprefixed URLs; English lives under `/en`
  (next-intl, `localePrefix: "as-needed"`, see `i18n/routing.ts` and `proxy.ts`).
- UI strings live in `messages/{uk,en}.json`. Page content lives in
  `lib/content/*.ts` as `{ uk, en }` pairs. Add both languages together.
- Link with `Link` from `@/i18n/navigation`, not `next/link`, so the locale
  prefix is handled for you.
- `/admin` is the editors' area: its own root layout, not localized, never
  indexed. News, galleries, museum and staff are stored in Convex.

### Design language

The look: uppercase Montserrat Black section titles in `text-brand-blue` under a short
green `.title-bar` (use `SectionHeading` / `PageHeader`), grey body copy,
green (`brand` / `primary`) accents, crimson inline links (`.prose-copy a`),
square corners, and a dark `ink` footer. Keep new pages in that language
rather than adding rounded cards or new accent colours.

## Code style

Oxfmt owns formatting (`.oxfmtrc.json`): 160 columns, no semicolons, double quotes, objects collapsed onto one line when they fit. It keeps files short for agents to read and edit, so don't wrap lines by hand. Run `pnpm fix` after editing and `pnpm check` before committing.
