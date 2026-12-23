# vijay.seas.harvard.edu

Source for the homepage of Vijay Janapa Reddi at Harvard SEAS: research, publications, teaching, and the blog. The site is a React and TypeScript app built with Vite and Tailwind, and GitHub Pages serves it from the `main` branch.

## Working on the site

```bash
npm ci             # install the exact dependency versions in package-lock.json
npm run dev        # local server with live reload
npm run build      # the production build CI runs, written to dist/
npm run typecheck  # TypeScript on the app and the Vite config
npm run lint       # ESLint
```

`npm run build` runs these steps in order:

1. `scripts/generateBlogIndex.js` builds the blog index, the RSS feed, the sitemap, and a link-preview page for each post.
2. `scripts/makeWebp.js` makes WebP copies of blog images and records every image's size.
3. `scripts/fetchPublications.js` fetches the publication list from DBLP. If DBLP is down, the build keeps the committed list.
4. `scripts/applyPublicationTags.js` merges the research-area tags into that list.
5. `npm run typecheck`, then `vite build`.
6. `scripts/prerenderRouteHtml.js` writes one HTML entry point per page and per blog post, each with its own title, description, link-preview tags, and canonical URL.

## Where the content lives

| Content | File |
|---|---|
| Blog posts | `public/content/blog/*.md` (see [BLOG_WORKFLOW.md](BLOG_WORKFLOW.md)) |
| Home page "Latest Updates" | `public/content/updates.yaml` |
| Research area of each paper | `public/content/publication-tags.yaml` (field guide at the top of the file) |
| Page titles and descriptions | `src/data/routeMeta.json` |
| Research map regions | `src/data/researchMap.ts` |

## What runs on its own

| Workflow | When | What it does |
|---|---|---|
| `deploy.yml` | every push to `main` | Builds the site and publishes it to GitHub Pages. Pull requests build without deploying. |
| `update-publication-cache.yml` | Sundays | Refreshes the DBLP list and the Google Scholar citation counts, commits them, and deploys. Fails if either source has gone stale. New papers appear on the site right away, without a research area. The workflow also opens a pull request suggesting tags for them in `publication-tags.yaml`; the tags take effect when it is merged. |
| `link-check.yml` | weekly | Builds the site, then checks the links in its source and content: full URLs and Markdown links. A page path in a React `to=` prop or a YAML `link:` field is not checked. Settings and exclusions are in `lychee.toml`. |

The CV at `/documents/cv.pdf` is published from the CV repository whenever the CV is rebuilt.

The refresh workflow needs two repository secrets: `SERPAPI_KEY` for Google Scholar, and `ANTHROPIC_API_KEY` for the tag suggestions.

### Preprints and published papers

DBLP lists an arXiv preprint and its published version as separate records. `fetchPublications.js` folds a preprint into its published version when the titles match, or when the author lists match and the titles mostly overlap, and keeps the preprint's link as the paper's arXiv link. When a paper's title and authors both changed before publication, mark the preprint in `publication-tags.yaml`:

```yaml
journals/corr/abs-2405-00892: {regions: [efficient-ml], benchmark: true, superseded_by: journals/dmlr/BanburyNGMWKJFR26}
```
