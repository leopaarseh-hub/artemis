# Artemis Website

The official multilingual (EN / DE / FA) website for **Artemis** — painter,
designer, art educator, and founder of **Cafe Artists** in Düsseldorf.

Built with **Next.js 14 (App Router)**. Ready to deploy on **Vercel**.

---

## ✨ Deploys and runs out of the box

You can deploy this **right now** with zero configuration. The Artworks and
Portfolio pages ship with built-in sample data, so the whole site renders
immediately. Connecting Sanity (optional, below) swaps that sample data for
real, editable content.

---

## 🚀 Deploy to Vercel (fastest path)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). Click **Deploy**.
4. Done — your site is live.

*(Optional)* To enable the CMS, add the two environment variables from the
Sanity section below under **Project Settings → Environment Variables**, then
redeploy.

---

## 💻 Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build   # production build
npm run start   # serve the production build
```

---

## 🎨 What's connected to the CMS

Only **two** parts of the site are CMS-managed:

| Page          | Source                         |
|---------------|--------------------------------|
| **Artworks**  | Sanity `artwork` documents     |
| **Portfolio** | Sanity `portfolioProject` docs |
| Everything else | Static content in the app    |

---

## 🛠 Optional: connect Sanity CMS

So Artemis can add / edit / delete artworks and projects, upload images, set
prices, availability, categories, and more.

### 1. Create a Sanity project

```bash
npm create sanity@latest
```

- Dataset: `production`
- Template: **Clean project**
- Note your **Project ID**.

### 2. Add the schemas

Copy the files from this repo's `sanity/schemas/` folder
(`artwork.js`, `portfolioProject.js`, `index.js`) into your Sanity Studio's
`schemas/` folder, and register them in `sanity.config.js`:

```js
import { schemaTypes } from "./schemas";
// ...
schema: { types: schemaTypes }
```

### 3. Add environment variables

Copy `.env.local.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

Add the same two variables in Vercel → **Project Settings → Environment
Variables**, then redeploy.

### 4. Done

Artemis logs into Sanity Studio, adds artworks and portfolio projects, and the
website updates automatically (revalidates every 60 seconds).

---

## 📁 Project structure

```
artemis-website/
├── app/
│   ├── layout.jsx        # Root layout, fonts, SEO metadata
│   ├── page.jsx          # Server component — fetches Sanity, renders the app
│   ├── ArtemisApp.jsx    # The full website (client component)
│   └── globals.css       # Base reset
├── sanity/
│   ├── client.js         # Sanity client + GROQ queries (with fallback)
│   └── schemas/
│       ├── artwork.js
│       ├── portfolioProject.js
│       └── index.js
├── package.json
├── next.config.mjs
├── jsconfig.json
└── .env.local.example
```

---

## 🌍 Features

- Trilingual: English / Deutsch / فارسی (with full RTL support)
- Smart booking inquiry wizard → WhatsApp
- Animated "living canvas" art background (Artemis's signature eyes, dots, lines)
- Fully responsive
- Cafe Artists links out to the official site

---

Design & development by [Parnil Studios](https://parnil.co).
