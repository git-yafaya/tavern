# <img src="docs/public/favicon.png" width="32" height="32" alt=""> Yafaya Tavern

[中文](README.md) | English

A portfolio of yafaya's SillyTavern work: overviews and features of scripts, extensions, worldbooks and character cards. Downloads and updates are on each work's Discord release thread. The site itself is in Chinese.

Site: https://git-yafaya.github.io/tavern/

![Home page](assets/home.png)

## Run locally

Requires Node.js 24.

```bash
npm install
npm run docs:dev
```

Then open the address shown in the terminal.

| Command | What it does |
| --- | --- |
| `npm run docs:build` | Build the static site into `docs/.vitepress/dist` |
| `npm run docs:preview` | Preview the build |
| `npm test` | Run the unit tests for the works data module |

## Adding a work

Create a `.md` file under `docs/plugins`, `docs/worldbooks` or `docs/characters`, and fill in the title, kind, description and other fields in its frontmatter. The sidebar, the home page index and related works are generated from it. If a required field is missing or a reference points to a work that doesn't exist, the build fails and names the file.

Field reference and template: [CONTRIBUTING.md](CONTRIBUTING.md) (Chinese).

## Deploy

Pushing to `main` builds the site with GitHub Actions and publishes it to GitHub Pages.
