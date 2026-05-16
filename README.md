# Victoria Enebeli — Portfolio Website

> Web3 Educator. KOL. Founder. Built with Next.js 14 & deployed on Vercel.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Onchain**: wagmi + viem (Base network)
- **Deployment**: Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Images

Place the following images in `public/images/`:

| Filename | Source |
|---|---|
| `pfp.jpg` | PFP from X (Veek_PFP.jpg) |
| `headshot1.jpg` | HEADSHOT-1 (veektoria__pfp.webp) |
| `headshot2.jpg` | HEADSHOT-2 (face3.jpg) |
| `casual-headshot.jpg` | Casual Headshot (face.jpg) |
| `casual-shot.jpg` | face2.jpg |
| `lifestyle-london.jpg` | lifestyle2.jpg |
| `working.jpg` | Photo.jpg |
| `basetv-banner.jpg` | BaseTV_banner.jpg |
| `basetv-logo.png` | BaseTV_logo.jpg |
| `growth-banner.jpg` | GROWTH_banner.jpg |
| `growth-logo.png` | GROWTH_logo.jpg |
| `pot-flyer.jpg` | POT_flyer.jpg |
| `random.jpg` | random.jpg |
| `lifestyle2.jpg` | lifestyle.jpg |

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import the GitHub repository
4. Deploy — it works automatically with Next.js

## Customize

All site data (bio, projects, experience, etc.) lives in:
```
src/lib/data.ts
```

Edit that file to update any content without touching components.
