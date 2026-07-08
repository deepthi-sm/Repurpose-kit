<div align="center">

# RepurposeKit

### One idea, rewritten for every platform.

Paste a script, a blog draft, or a raw transcript. Get back native-feeling posts for Instagram, YouTube Shorts, X, LinkedIn, and your newsletter, each with its own hook, caption, hashtags, and call to action.

**[Open the live app](https://deepthi-sm.github.io/Repurpose-kit/)**

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Live_on-GitHub_Pages-222?style=for-the-badge&logo=githubpages&logoColor=white)

</div>

---

## Why it exists

Every creator knows the tax: you have one good idea, and then you rewrite it five different ways for five different feeds. Same message, five formats, five sets of rules, one very boring hour.

RepurposeKit collapses that hour into one click. You bring the idea once. It hands back a full set of platform-native posts, ready to copy, tweak, and ship.

## The refraction moment

Hit **Repurpose** and your single input splits into a spectrum of platform-native cards, each glowing in its own platform hue. One beam of light in, a full rainbow out.

## What makes it good

- 🎯 **Native to every platform.** Each post respects that platform's length, tone, hook style, and hashtag conventions. Instagram reads like Instagram. X reads like X.
- ✍️ **Brand voice, applied everywhere.** Describe how you sound once, for example "warm, plain-spoken, no hype." It flavors the tone of every card.
- 🎛️ **Goal aware.** Choose Grow, Educate, or Drive clicks, and every call to action adapts to match the mission.
- 🔁 **Per-platform regenerate.** Not feeling one card? Reroll just that one for a fresh angle, and leave the rest untouched.
- 📏 **Live character counters.** Know instantly when you are over the X limit or under your newsletter sweet spot, before you paste anywhere.
- 📋 **One-click copy.** Grab the whole assembled post, or click any single field to copy just the hook, the body, or the hashtags.
- 🔒 **Runs entirely in your browser.** No account, no backend, no data leaving your device.
- ⚡ **Instant and free.** Everything happens on-device and ships to GitHub Pages at zero cost.

## Five platforms, five voices

| Platform | What you get | Character budget |
| :--- | :--- | ---: |
| Instagram | Scroll-stopping hook, caption, hashtags, CTA | 2,200 |
| YouTube Short | Click-worthy title, spoken hook, tight script | 900 |
| X | One punchy self-contained post, minimal hashtags | 280 |
| LinkedIn | Strong opener, key point, bullets, takeaway | 3,000 |
| Newsletter | Subject line, warm hook, short blurb | 600 |

## How it works

Everything runs client-side. When you hit Repurpose, an on-device engine in `src/lib/repurpose.ts` reshapes your text per platform using lightweight heuristics (sentence splitting, keyword extraction, per-platform shaping), then layers in your brand voice and goal. No servers to call, no keys to manage, no spinner waiting on an API.

The freemium meter (five free repurposes, then a friendly upgrade screen) is a demo of the model, stored in `localStorage`. Use **Reset demo credits** to keep experimenting.

## Tech

Built with React 18, Vite, TypeScript, Tailwind CSS, and lucide-react. No runtime dependencies beyond React and icons.

## Quick start

```bash
git clone https://github.com/deepthi-sm/Repurpose-kit.git
cd Repurpose-kit
npm install
npm run dev
```

Then open the printed local URL. To build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`. The Vite `base` is set to `/Repurpose-kit/` to match the Pages sub-path, so the live app stays in sync with the repo automatically.

## Project structure

```
src/
├── App.tsx                 # composition, freemium gate, generation flow
├── config/platforms.ts     # platform meta: label, hue, icon, char limit
├── context/AppContext.tsx  # brand voice, usage credits, toasts
├── lib/repurpose.ts        # the on-device repurpose engine
├── lib/clipboard.ts        # copy helpers and post formatting
└── components/             # Header, InputPanel, OutputCard, modals, ui/...
```

<div align="center">

Built for makers who would rather create than reformat.

</div>
