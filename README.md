# Settlement layout

Research and planning for the layout of a compact town of 10,000 people, with a 3D website that illustrates the plan.

## Repository structure

- **`docs/`**: the research program, findings, and layout plan. These documents describe the current state of the plan; the site follows them.
- **`src/`**: the website, built with React and [React Three Fiber](https://r3f.docs.pmnd.rs/).
  - **`src/layout/`**: the town's dimensions and the pure functions that derive geometry from them.
  - **`src/scene/`**: the 3D scene components.
- **`e2e/`**: end-to-end tests run with Playwright.
- **`.github/workflows/ci.yml`**: checks every pull request and deploys `main` to GitHub Pages.

## Development

The Node version is pinned in `mise.toml` and `package.json`.

```bash
npm install
```

```bash
npm run dev
```

### Testing, linting, and formatting

```bash
npm test
```

```bash
npm run test:e2e
```

```bash
npm run lint
```

```bash
npm run format
```

A pre-commit hook lints and formats staged files.

## Releases

Every push to `main` that passes CI is built and deployed to GitHub Pages. In the repository's settings, under **Pages**, set the source to **GitHub Actions**.
