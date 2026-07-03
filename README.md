# RepurposeKit

**One idea, rewritten for every platform.**

Paste a script, blog draft, or transcript, pick the platforms you post to, and
get back a native-feeling caption, hook, hashtags and CTA for each one — with
character counts, copy buttons, and per-platform regenerate.

RepurposeKit kills the boring, repeated work of rewriting the same idea five
different ways for five different platforms.

**Live demo:** https://deepthi-sm.github.io/Repurpose-kit/

---

## What it does

- **Paste once, publish everywhere** — turn one piece of content into posts for
  Instagram, YouTube Shorts, X, LinkedIn, and your newsletter.
- **Native to each platform** — each output follows that platform's rules on
  length, tone, hooks, and hashtag count.
- **Brand voice** — describe how you sound once; it's applied to every post.
- **Made for makers** — live character counters, one-click copy, per-field copy,
  and per-platform regenerate.
- **The refraction moment** — hit Repurpose and your single input splits into a
  spectrum of platform-native cards, each in its own platform hue.

## Demo build

This is a self-contained, client-side build made to run on GitHub Pages:

- Everything runs **in the browser** — there is no backend and no account.
- Outputs are produced by an **on-device repurpose engine** that reshapes your
  pasted text per platform. The output shape matches a real generation API, so
  wiring in a hosted model later is a drop-in change to `src/lib/repurpose.ts`.
- The freemium meter (5 free repurposes, then an upgrade screen) is a demo of
  the model, stored in `localStorage`. Use **Reset demo credits** to keep testing.

## Tech

React 18 · Vite · TypeScript · Tailwind CSS · lucide-react. No runtime
dependencies beyond React and icons.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL.

To build the production bundle:

```bash
npm run build
npm run preview
```

## Deployment

Pushes to `main` build the site and publish it to GitHub Pages via
`.github/workflows/deploy.yml`. The Vite `base` is set to `/Repurpose-kit/` to
match the Pages sub-path.

## Project structure

```
src/
├── App.tsx                 # composition + freemium gate + generation flow
├── config/platforms.ts     # platform meta: label, hue, icon, char limit
├── context/AppContext.tsx  # brand voice, usage credits, toasts
├── lib/repurpose.ts        # the on-device repurpose engine
├── lib/clipboard.ts        # copy helpers + post formatting
└── components/             # Header, InputPanel, OutputCard, modals, ui/…
```
