# yatshunlee.github.io

Personal portfolio built with React, Vite, and Tailwind CSS.

## Run locally

```sh
npm ci
npm run dev
```

Create and verify the production site with:

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when
changes are pushed to `main`, or when started manually from the Actions tab.
In the repository's **Settings → Pages**, set the build and deployment source
to **GitHub Actions**. The production files are generated in `dist/` and
uploaded as a Pages artifact.
