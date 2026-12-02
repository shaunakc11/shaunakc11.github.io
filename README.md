# shaunakc11.github.io

My personal portfolio, hosted on GitHub Pages: **https://shaunakc11.github.io/**

It's a static version of [shaunakc.com](https://www.shaunakc.com/) with my projects, experience, and blog posts.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) with static export (`output: "export"`)
- Tailwind CSS
- MDX for blog posts (`data/blogs/`), with code highlighting by `rehype-pretty-code` and Shiki
- GitHub Actions + GitHub Pages for hosting

The original site has a server: a Prisma/Postgres view counter and Vercel Analytics. GitHub Pages only serves static files, so this version leaves those out and is pure HTML/CSS/JS.

## Running locally

```bash
npm install
npm run dev        # dev server at http://localhost:3000
npm run build      # static build into ./out
npx serve out      # preview the static build
```

## How it goes live

1. I push a commit to the `main` branch.
2. The push starts the GitHub Actions workflow in `.github/workflows/deploy.yml`. It runs `npm ci` and `npm run build` on a GitHub runner, and Next.js builds every page into static files in `out/`.
3. The workflow uploads `out/` as a Pages artifact and deploys it. GitHub Pages then serves it on GitHub's servers and CDN at `shaunakc11.github.io`.

GitHub builds and hosts the site. I only write the code and push it.

## Structure

```
src/app/          pages (home, writing, works, experience, now)
src/components/   UI components (raycaster demo, theme toggle, etc.)
data/blogs/       blog posts in MDX
public/           images and static assets
```
