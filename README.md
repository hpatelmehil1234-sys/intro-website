# Personal Introduction Website (Vercel Ready)

A sleek, dark-first personal portfolio and introduction website with zero build dependencies—ready to customize and deploy directly to Vercel.

## Project Structure

- `index.html` — Semantic page layout and OpenGraph metadata
- `styles.css` — Modern dark theme, responsive grid, and subtle spotlight effects
- `profile.js` — Single configuration file for your name, bio, projects, stack, experience, and contact info
- `main.js` — Dynamic rendering, project category filtering, clipboard copy, and scroll reveal
- `favicon.svg` — Custom geometric SVG favicon
- `vercel.json` — Clean URLs and security headers for Vercel

## Customize Your Details

Open `profile.js` and edit `window.SITE_PROFILE` with your own:

- `name`, `monogram`, `role`, and `availability`
- `hero` headline, summary, and CTA links
- `about` paragraphs and highlight cards
- `projects` list (categories automatically generate filter tabs)
- `stack` groups and `experience` timeline
- `contact.email` and `socials`

Update the `<title>` and `<meta name="description">` in `index.html` as well if you want custom SEO tags before JavaScript runs.

## Preview Locally

Run any static server in this folder, for example with Node.js:

```bash
npx serve .
```

Or with Python:

```bash
python -m http.server 3000
```

Then open `http://localhost:3000` in your browser.

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
npx vercel
```

Follow the prompts, then deploy to production:

```bash
npx vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

1. Push this folder to a GitHub repository.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Leave the **Framework Preset** as `Other` and **Build Command** empty, then click **Deploy**.
