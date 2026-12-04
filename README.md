# Settlement layout

Research and planning for the layout of a compact town of 10,000 people, with a 3D website that illustrates the plan.

## Concept

We are tasked with planning the _governance_ of a settlement on a new Earth-like planet. (The other topics out of our scope are education, healthcare, agricultre and art/culture. We are coordinating with the other groups responsible for those areas to the extent that our mutual decisions impact each other's planning and operations.) We have arrived from Earth as a group of 10,000 people, with the same demographic distribution in terms of age, gender, ethnicity, religion, health, and skills as the current European population. We are landing at the equator, where there are equal day and night cycles, abundant sunlight, fertile soil, navigable rivers, and lakes. The planet has similar flora to Earth, but no animal life.

Our goal is to create a society that prioritizes sustainability, equality, and community well-being. We've decided to aim for a communal living system with collective land ownership and a social system encouraging shared childcare responsibilities rather than traditional nuclear family structures. We have settled on a basic governance structure, legal framework, and social policies that will support this vision.

This is the plan for the physical layout of the settlement, including housing, communal spaces, and essential infrastructure. We aim to inform our layout decisions are based on the best available knowledge and practices, and to back everything up with numbers wherever possible.

## Input from the agriculture group

The settlement will be located at a spot where forested mountains meet a river and a lake. We will have terraced community-wide farms, and smaller plots for smaller-scale agriculture throughout the settlement. Livestock such as buffaloes will be raised around the river.

Farming follows the traditional systems of humid Southeast Asia: irrigated rice terraces under shared water management, homegardens beside the houses, and buffalo, poultry and fish kept alongside the crops. Where irrigation allows, rice is grown twice a year and followed by a dry-season crop such as maize, soybean or peanut.

## Input from the healthcare group

We will have community kitchens as meeting places, where people can be served en masse something in the style of a soup kitchen.

There will be hospitals and hospices for those who need specialized care. Every building of a certain size will also have a small clinic.

## Input from the education group

There will be two buildings for youth education:

- kindergartens, for ages 0-5. 45 caretakers will be employed there.
- schools, for ages 6-15. 100 teachers will be employed there.

## Input from the art/culture group

Wir brauchen ein House of Spirit, in dem Raum für alle Religion etc. ist und dachten uns, dass wir die 5 Spaceships als 5 Kulturhäuser / Archive verwenden, die einfach irgendwo rumstehen

We will have a House of Spirits to serve as a space for all religions and spiritual practices. Additionally, we plan to repurpose the five spaceships as cultural houses or archives, which will be strategically placed throughout the settlement.

![house of spirits](docs/house-of-spirits.png)

## Governance infrastructure

Goods reach residents through a central warehouse and transport depot, and a distribution centre in each of 10 neighbourhoods of about 1,000 people. Each distribution centre sells groceries and everyday necessities and includes a pharmacy. Two to four specialist stores sell furniture and hardware and rent out tools, each with a repair workshop attached. The community also has an administration building, and a repair workshop for trucks, buses and train carriages. Home delivery serves older and disabled residents. Their staffing model is in [`docs/planet_y_distribution_staffing.xlsx`](docs/planet_y_distribution_staffing.xlsx).

## Repository structure

- **`docs/`**: the research program, findings, and layout plan. These documents describe the current state of the plan; the site follows them.
- **`src/`**: the website, built with React and [React Three Fiber](https://r3f.docs.pmnd.rs/).
  - **`src/layout/`**: the town's dimensions and the pure functions that derive geometry from them.
  - **`src/measurement/`**: pure functions that measure the layout, such as its land shares and the capacities of its buildings. Their tests compare each figure with the plan's.
  - **`src/scene/`**: the 3D scene components.
  - **`src/viewMenu/`**: the menu that reaches every view of the site, including free exploration (`#explore`) and the neighbourhood page.
  - **`src/neighbourhoodSlice/`**: a separate page, `neighbourhood-slice.html`, showing one neighbourhood up close.
  - **`src/tour/`**: the guided tour of the governance buildings, with its stops, camera glide, highlight and controls. Each stop has its own link, such as `#tour/court`.
- **`e2e/`**: end-to-end tests run with Playwright, on a desktop screen and, in `phone.spec.ts`, on a phone's.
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

The site is published at <https://justinsilvestre.github.io/ideasq/>. A QR code linking there, for the presentation's slides, is in `docs/site-qr-code.png` and `docs/site-qr-code.svg`, and the site shows a copy of it, `src/assets/siteQrCode.svg`, from a button beside its title. If the address changes, make new ones, and copy the new SVG over the site's copy with [`qrencode`](https://fukuchi.org/works/qrencode/):

```bash
qrencode -t PNG -l M -m 4 -s 24 -o docs/site-qr-code.png "https://justinsilvestre.github.io/ideasq/"
```

```bash
qrencode -t SVG -l M -m 2 -o docs/site-qr-code.svg "https://justinsilvestre.github.io/ideasq/"
```

Captions in the tour and among the places offer a folded list of the research behind their figures. To present without it, add `?sources=off` to the address, before any `#`, as in <https://justinsilvestre.github.io/ideasq/?sources=off#tour/court>.
