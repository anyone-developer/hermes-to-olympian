# Hermes to Olympian — Achievements Guide

A comprehensive guide to unlock all achievements in Hermes Agent: from Copper to Olympian.

🔗 **Live:** [hermes.any-ape.com](https://hermes.any-ape.com)

## Features

- **Achievement Overview** — All 57+ achievements organized by tier (Copper → Silver → Gold → Diamond → Olympian)
- **My Progress** — Connect to your local Hermes Dashboard to view unlock status in real time
- **Speedrun Guide** — Recommended routes for efficient achievement farming
- **Multi-language** — Chinese, English, Japanese, Korean, Traditional Chinese
- **Multi-theme** — 8 color schemes
- **3D Trophy** — Interactive Three.js metallic trophy model (drag to rotate)

## Pages

| Page | Description |
|------|-------------|
| `/` | Home overview, 8 category entry points |
| `/my-progress` | Connect Dashboard for personal progress |
| `/speedrun` | Speedrun strategies |
| `/agent-autonomy` | Agent Autonomy achievements |
| `/debugging` | Debugging Chaos achievements |
| `/vibe-coding` | Vibe Coding achievements |
| `/hermes-native` | Hermes Native achievements |
| `/research` | Research/Web achievements |
| `/tool-mastery` | Tool Mastery achievements |
| `/model-lore` | Model Lore achievements |
| `/lifestyle` | Lifestyle achievements |

## Quick Start

```bash
git clone https://github.com/anyone-developer/hermes-to-olympian.git
cd hermes-to-olympian
npm install
npm run dev
```

Open http://localhost:3010

## Connecting to Dashboard

The "My Progress" page supports two connection modes:

### 1. Same-server deployment

Deploy this project on the same machine as Hermes Dashboard. The server-side API Route proxies requests to the local Dashboard — no public exposure needed.

```bash
# Start Dashboard
hermes dashboard

# Start the website (same machine)
npm run dev
```

### 2. Public tunnel

Expose Dashboard to the public internet via ngrok / Cloudflare Tunnel, then connect from the browser.

```bash
# Start Dashboard
hermes dashboard --insecure --host 0.0.0.0

# Create tunnel
ngrok http 9119
# or
cloudflared tunnel --url http://localhost:9119
```

Enter the tunnel URL in the input field on the page.

> ⚠ Exposing Dashboard to the public internet has security risks. Consider pairing with ngrok Basic Auth.

## Tech Stack

- **Next.js 16** — App Router + static export
- **React 19** + **TypeScript**
- **Three.js** + **@react-three/fiber** — 3D trophy model
- **Tailwind CSS 4** — Styling
- **Vercel** — Hosting + Analytics

## Deploy

```bash
vercel deploy --prod --yes
```

Uses `output: "export"` for static export — compatible with any static hosting platform.

## License

MIT
