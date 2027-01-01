# Pratyush Sahu — Portfolio

SvelteKit + TypeScript portfolio deployed to https://ppsahu.github.io/ with GitHub Actions.

## Development

Requires Node.js 22.12+.

```sh
npm ci
npm run dev
npm run check
npm run build
npm test
npm run preview
```

The static adapter prerenders the portfolio to `dist/`, including readable HTML before client JavaScript loads. GitHub Actions checks and builds pull requests; pushes to `main` publish the production output.

- `src/routes/+page.svelte`: portfolio sections and interactive state.
- `src/lib/Art.svelte`: project illustrations.
- `src/lib/scrollReveal.ts`: accessible, one-time scroll reveals.
- `src/data.ts`: typed project, experience, and skills content.
- `src/style.css`: responsive layout, typography, and four themes.
- `public/`: resume, favicon, and university logos.

Themes persist locally. Native dialogs provide keyboard dismissal and focus handling. Motion can be paused and respects reduced-motion preferences. Scroll progress updates are coalesced per animation frame.

The interactive system atlas explains five backend responsibilities. The engineering lab traces four project-inspired scenarios with happy paths, guardrails, and inspectable example contracts. These are local, scripted illustrations, not live backend integrations. Timers reset when scenarios change and are cleaned up on teardown; paused or reduced motion completes the trace immediately.

The notebook layout uses a desktop navigation rail and a keyboard-accessible project explorer. Only the selected project illustration is mounted. Project and lab panels use container queries so they adapt to their available space, including the narrower desktop content area beside the rail.

The engineering workspace adds project search, field filters, brief/architecture/decision views, a comparison matrix, and a connected technology map. Space Grotesk and Manrope are served as local variable WOFF2 files (about 49 KB combined) with their licenses in `public/fonts/`; there are no external font stylesheet requests.
