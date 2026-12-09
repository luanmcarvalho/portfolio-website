# Luan Carvalho — Senior Motion Designer | Hover Studio

Portfolio website for **Luan Carvalho**, Senior Motion Designer & founder of **Hover Studio** (7+ years crafting 2D/3D animation, brand motion systems, and post-production).

Built upon the official **Hover Brand Guidelines** (`#242324`, `#A6A5A3`, `#E7E7E3`, `Organica` display typography, `Roboto` body copy, and orbital satellite visual language).

## Updating the Hero Demo Reel (45–60s)

Open `src/data/portfolio.ts` and update the `DEMO_REEL` object at the top of the file:

- `vimeoId` / `vimeoUrl` — your final Vimeo showreel link
- `duration` — e.g. `"00:54"`
- `title` / `subtitle` / `badge` — e.g. `"Demo Reel 2026"`
- `loopVideoUrl` *(optional)* — path to a short muted MP4 loop in `public/videos/` for instant background playback

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
