# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Vite dev server
npm run build    # production build to dist/, then pre-renders the Spanish HTML into it
npm run preview  # serve the production build
```

There is no test runner, linter, or formatter configured.

## Architecture

Single-page freelance landing for local businesses (goal: get a WhatsApp message): Vue 3 (`<script setup>`, plain JavaScript, no TypeScript), Vite 5, Tailwind CSS 3, deployed on Vercel at https://leonelrosado.dev. Analytics uses `inject()` from `@vercel/analytics` in `main.js` (not the `/vue` component, which imports `vue-router` and breaks the build). There is no router or state store: `App.vue` stacks the sections in order (Hero → Projects → Services → Process → About → Contact), and navigation uses anchor links (`#projects`, `#services`, `#process`, `#contact`) with CSS smooth scrolling. `section[id]` has `scroll-margin-top` so headings clear the fixed nav.

### SEO

- `npm run build` also builds `src/entry-server.js`, and `scripts/prerender.mjs` injects the rendered HTML into `dist/index.html`. The client still uses `createApp` (no hydration). Code that runs in `setup` must not touch `window`, `document` or `localStorage` without a guard, or the build fails.
- Title, description, social tags and the `ProfessionalService` JSON-LD are static in `index.html`; keep phone, services and city in step with the page. `public/robots.txt` and `public/sitemap.xml` are hand-written.

### i18n (all user-facing copy)

- All visible text lives in `src/i18n/lang/en.json` and `es.json`. Components don't hardcode copy. Any key you add or rename must be changed in **both** files.
- `vue-i18n` runs in Composition mode (`legacy: false`), with `es` as the default locale and `en` as the fallback. Copy is written for business owners: no tech jargon.
- The language toggle in `TheNav.vue` writes the chosen locale to `localStorage` under the `lang` key, restores it on mount, and keeps `<html lang>` in sync. The nav shows desktop links from `lg` and a hamburger menu below.
- Lists are JS arrays inside each component: services, steps and facts are arrays of i18n keys; projects carry translatable fields as **functions** (`desc: () => t('projects.featured.torque.desc')`), so they re-evaluate when the locale changes. Follow this pattern when adding items.

### Styling and animation

- Design tokens are CSS variables: `tailwind.config.js` maps each color to `rgb(var(--x) / <alpha-value>)` (so opacity modifiers like `border-ink/10` work), and `src/assets/css/style.css` defines the values in `:root` (light) and `.dark` (dark), outside `@layer` so Tailwind doesn't purge `.dark`. Tokens: `accent` / `accent-dark` / `accent-fill` (primary button background; darker than `accent` in dark mode so white labels pass AA), `sign` / `sign-ink` (sign yellow and the text on it), `ink` / `ink-2` / `ink-3`, `paper` / `paper-2`, `surface` / `surface-2` / `surface-3` / `on-surface` (stay dark in both themes: Projects and footer), and `pv-*`, set by the `.pv-<type>` classes for the sample sites in the hero phone. Never use raw hex values or `bg-[#…]`; add a token instead. Fonts: `font-display` is Bricolage Grotesque, `font-body` is Instrument Sans.
- Dark mode: `darkMode: 'class'`. `src/composables/useTheme.js` owns the state (`localStorage.theme`, falls back to `prefers-color-scheme` and follows OS changes until the user picks a theme). An inline script in `index.html` applies the class before first paint and must stay in sync with `useTheme.js`. All `localStorage` access is wrapped in try/catch.
- Scroll effects are CSS in `style.css`: painted headline, nav progress bar, drawn lines (services, process), popping step numbers and project cards that each reveal on their own.
- `prefers-reduced-motion` is handled globally at the end of `style.css`.
- `style.css` defines `.sign-mark` (headline highlight), `.animate-fade-up` and the stagger delays `.delay-100`, `.delay-220`, `.delay-350`. Section headings use `SectionHeading.vue`.
- Scroll reveal: `useReveal()` returns `sectionRef` and `isVisible` (`threshold: 0` + `rootMargin`, because a ratio threshold is never reached by tall sections on mobile). List items use `opacity-0` until visible plus an inline `animationDelay`.
- Icons come from Google Material Symbols. `index.html` loads only the icons listed in its `icon_names=` parameter (currently `close,dark_mode,g_translate,light_mode,menu`, which must be alphabetical), so a new icon has to be added to that URL.

### Hero preview, WhatsApp, projects, CV and contact form

- The hero shows the photo sticker (`src/assets/img/hero/sticker.webp`, cut-out with the white border baked in) to the right of the text. `HeroPhoto.vue` animates it (CSS only): spin on load, then a short shake; hover repeats the shake.
- `SitePreview.vue` (currently not used by any section) is a live mockup: business name + type → phone sketch → prefilled WhatsApp link. A new type needs an entry in `TYPES`, `preview.types.<id>` in both locales and a `.pv-<id>` theme.
- The WhatsApp number lives in `composables/useWhatsApp.js`.
- `ProjectsSection.vue` holds the project data (rendered with `FeaturedProject.vue`; shape: `id, title, wip?, desc(), highlights[], images[{ src, alt(), width, height }], demo`). `wip` shows the "in development" badge; Torque has it until it is finished. Screenshots live in `src/assets/img/projects/<project>/`. No invented clients or testimonials: fictional demos are labelled as such.
- CVs are static files in `public/cv/leonel-rosado-cv-{en,es}.pdf`; `useCvLink()` picks one by locale.
- `ContactForm.vue` posts to Web3Forms with `import.meta.env.VITE_WEB3FORMS_KEY` (see `.env.example`). Without the key it shows the error state. In i18n messages a literal `@` must be written `{'@'}`.
