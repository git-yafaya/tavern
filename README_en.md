<div align="center">

<img src="docs/public/favicon.png" width="52" alt="">

<h1>Yafaya Tavern</h1>

A portfolio of yafaya's SillyTavern work: overviews and features of scripts, extensions, worldbooks, and character cards.<br>
Downloads and updates are on each work's Discord release thread. The site itself is in Chinese.

[中文](README.md) · **English**

[Visit Site](https://git-yafaya.github.io/tavern/) · [Contributing Guide (ZH)](CONTRIBUTING.md)

<br>

<a href="https://git-yafaya.github.io/tavern/">
  <img src="assets/home.png" alt="Yafaya Tavern Home Page" width="100%">
</a>

</div>

## Terms of Use for the Works

- All works on this site are released for free. If you paid for one, it was resold to you.
- No commercial use, no redistribution outside the community, and no publishing modified versions without permission.
- When reposting or modifying, keep the original author's credit and the license text.

## Run Locally

Requires **Node.js 24**.

```bash
npm install
npm run docs:dev
```

Then open the address shown in the terminal.

| Command | Description |
| :--- | :--- |
| `npm run docs:dev` | Start the local dev server |
| `npm run docs:build` | Build the static site into `docs/.vitepress/dist` |
| `npm run docs:preview` | Preview the built static site |
| `npm test` | Run unit tests for the works data module |

## Adding a Work

Create a `.md` file under the matching category directory and fill in the title, kind, description, and other fields in its frontmatter:

| Directory | Category |
| :--- | :--- |
| `docs/plugins/` | Scripts & extensions |
| `docs/worldbooks/` | Worldbooks |
| `docs/characters/` | Character cards |

The sidebar, home page index, and related works are generated automatically. If a required field is missing or a reference points to a work that does not exist, the build fails and names the file.

> For the full field reference and template, see [CONTRIBUTING.md](CONTRIBUTING.md) (Chinese).

## Deployment

Pushing to `main` (or triggering the workflow manually) builds the site via [GitHub Actions](.github/workflows/deploy.yml) and publishes it to GitHub Pages.
