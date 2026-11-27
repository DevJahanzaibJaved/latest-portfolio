# Content management setup

Services and blog posts are Markdown files in Git, and the site is hosted on Vercel. You can edit them in the Decap CMS dashboard at `/admin/`, or edit the files directly (by hand or with an AI agent). Both produce the same result.

```
src/content/services/*.md    -> /services/<slug>
src/content/blog/*.md        -> /blog/<slug>
public/images/uploads/       -> images uploaded through the CMS
public/admin/config.yml      -> CMS field definitions
site.config.json             -> site URL, name, default share image
```

## 1. Run the CMS locally

```bash
npm install
npm run dev          # terminal 1: site at http://localhost:5173
npx decap-server     # terminal 2: local CMS proxy on port 8081
```


Open **http://localhost:5173/admin/**. `local_backend: true` is set, so there is no login and every save writes straight to the files in `src/content/`. Review the changes with `git diff`, then commit.

## 2. Production login at `/admin/` (Vercel) - 

The site is hosted on Vercel. `config.yml` uses the GitHub backend (repo `DevJahanzaibJaved/latest-portfolio`, branch `master`; change `branch` if you rename it). Two small Vercel functions, `api/auth.js` and `api/callback.js`, do the GitHub sign-in handshake, so no third-party login service is needed.

One-time setup:
1. GitHub: Settings > Developer settings > OAuth Apps > New OAuth App.
   - Homepage URL: `https://jahanzaibjaved.com`
   - Authorization callback URL: `https://jahanzaibjaved.com/api/callback`
2. Copy the **Client ID**, then generate and copy a **Client secret**.
3. Vercel: Project > Settings > Environment Variables. Add `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` for Production. Then redeploy.
4. Open `https://jahanzaibjaved.com/admin/` and choose **Login with GitHub**.

Notes:
- The sign-in asks for the `repo` scope, which Decap needs to commit files. A GitHub user can only publish if they have write access to the repo.
- If you change the domain, update the callback URL in the GitHub OAuth app and `base_url` in `public/admin/config.yml`.
- Every save in the CMS is a commit to the repo. Vercel rebuilds on that commit, which regenerates the pre-rendered pages and the sitemap.

## 3. File format (for editors and AI agents)

Each file is YAML frontmatter, then a Markdown body. **Quote string values** (`"like this"`): an unquoted colon in a value breaks the whole file.

Service (`src/content/services/<slug>.md`):
`title, slug, metaTitle (50-60 chars), metaDescription (150-160 chars), targetKeyword, heroHeadline, heroSubheadline, ctaText, ctaLink, order (number), published (true/false), faqs (list of question/answer)`

Blog post (`src/content/blog/<slug>.md`):
`title, slug, metaTitle, metaDescription, targetKeyword, publishDate (YYYY-MM-DD), updatedDate (optional), excerpt, coverImage (optional), tags (list), relatedServiceSlug (optional), published (true/false)`

- A page only appears on the site, in the sitemap and in the pre-rendered output when `published: true`.
- **Service body headings:** `## The problem` and `## The solution` become the two side-by-side cards. `## Deliverables` and `## Tech stack` should be bullet lists (shown as a checklist and as tags). Any other `## heading` is a normal text section.
- Blog posts get a table of contents from their `##` and `###` headings, and a reading time from the word count.
- `ctaLink` must be an on-site path such as `/#projects`. Do not put emails, phone numbers or messaging links in any content: freelance platforms restrict them.
- `relatedServiceSlug` must match a service's `slug`. It adds an internal link on both pages.

## 4. SEO output

`npm run build` does three things:
1. `scripts/generate-seo.mjs` writes `public/sitemap.xml` and `public/robots.txt` from the static routes plus every published service and post.
2. `vite build` bundles the app into `dist/`.
3. `scripts/prerender.mjs` opens each route in headless Chromium and saves the rendered HTML (content, meta tags, JSON-LD) to `dist/<route>/index.html`, plus `dist/404.html`.

The pre-render step tries Playwright's own Chromium first (your laptop), then `@sparticuz/chromium`, a build made for serverless Linux, which is what runs on Vercel. If neither can start, step 3 prints a warning listing the reasons and the build still succeeds. The site then runs as a normal single-page app without static HTML per route. Look for `[prerender] 6/6 pages written` in the Vercel build log to confirm it worked. Locally, run `npx playwright install chromium` once.

`vercel.json` makes unknown URLs load the app (which shows its own 404 page) and leaves `/api/*` and real files alone. `package.json` pins Node 22.x, which the Vercel browser build needs.

**Domain:** `site.config.json` and `public/admin/config.yml` (`site_url`) are set to `https://jahanzaibjaved.com`. Canonical URLs, OpenGraph URLs, JSON-LD and the sitemap all use it. If the domain ever changes, update both files and rebuild.
