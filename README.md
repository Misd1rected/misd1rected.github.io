# Misd1rected

Personal developer site built with Astro.

Run `npm ci` and `npm run dev` locally. Run `npm run build` for the production site in `dist/`.

Write posts in `src/content/blog/` with `title`, `description`, `date`, and `authors: [misd1rected]` frontmatter. A folder with an `index.md` can also contain related posts. Set `draft: true` to exclude a post from the public site.

Write notes in `src/content/notes/` using the same frontmatter. Notes appear under `/notes/` and on the homepage.

To show a thumbnail in the Posts listing, place an image beside the Markdown file and add `image: ./cover.png` to the frontmatter. Notes previews use the title and description.

Projects shows the public repository most recently pushed to on the GitHub profile configured in `src/consts.ts`, excluding the profile and GitHub Pages repositories.

## GitHub Pages deployment

The site is configured for `https://misd1rected.github.io/`. Use the `Misd1rected/misd1rected.github.io` repository and select **Settings → Pages → Build and deployment → Source → GitHub Actions**.

Push the source and `package-lock.json` to `main`. The [deployment workflow](.github/workflows/deploy.yml) installs dependencies, builds the site, and uploads `dist/` to GitHub Pages. Check the repository’s **Actions** tab for the deployment result.

See [LICENSE](LICENSE) for the original software notice and [public/licenses](public/licenses) for notices distributed with the site.
