# Madana Spandana — Personal Portfolio

A responsive, accessible personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, ready for zero-configuration deployment on **Vercel**.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with light & dark theme support
- **Deployment:** Vercel (standard Next.js build)

## Project Structure

- `src/data/portfolio.ts` — Single source of truth for all editable personal details, education, skills, experience, projects, and social links.
- `src/components/` — Reusable UI components (`Navbar`, `Hero`, `AboutSection`, `ProjectsSection`, `ExperienceSection`, `ContactSection`, `Footer`, `ThemeToggle`, `SectionHeading`, `Icons`).
- `src/app/layout.tsx` — Root layout, font setup, metadata, social sharing (Open Graph / Twitter), and theme initialization.
- `src/app/page.tsx` — Main portfolio page composing all sections.
- `src/app/loading.tsx`, `src/app/error.tsx`, `src/app/not-found.tsx` — Loading, error recovery, and 404 states.
- `src/app/icon.svg` & `public/og-image.svg` — Custom SVG favicon and social preview image.

## Customizing Your Content

Open `src/data/portfolio.ts` and update the `portfolioData` object:

1. **Profile & Contact:** Update `profile` (name, role, location, phone, email, career objective).
2. **Skills & Strengths:** Edit `skills.technical`, `skills.languages`, and `skills.strengths`.
3. **Education & Experience:** Update `education` and add internships or work history under `experience`.
4. **Projects:** Replace the entries marked `isPlaceholder: true` in `projectsSection.items` with your real SQL and Data Science projects, changing `status` to `"Completed"` and adding `liveUrl` / `repoUrl` when ready.
5. **Social Links:** Add your LinkedIn and GitHub URLs in `socialLinks[].href`. Leaving `href` empty (`""`) keeps the UI safe without broken links.

No environment variables are required to run or deploy this project.

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build Verification

```bash
# Run ESLint
npm run lint

# Run TypeScript type check
npx tsc --noEmit

# Build for production
npm run build

# Start production server locally
npm run start
```

## Deploying to Vercel

### Option 1: Vercel Dashboard (Recommended)

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Log in to [vercel.com](https://vercel.com) and click **Add New... → Project**.
3. Import your repository — Vercel automatically detects **Next.js** and configures `npm run build`.
4. Leave environment variables empty (none are required) and click **Deploy**.

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
# For production deployment:
vercel --prod
```
