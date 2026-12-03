# View menu

The site has several views, and one menu reaches all of them. It serves the presenters during the talk and the audience exploring on their own afterwards. The views are:

- **The overview** of the whole settlement, where the site opens (see [the opening view](opening-view.md)).
- **The tour stops**, one for each governance building (see [the governance tour](governance-tour.md)).
- **The places to explore**, from the central square out to the rice terraces (see [exploring the settlement's places](exploring-places.md)).
- **Free exploration**, where the tour's caption and step buttons step aside so the viewer can roam the settlement.
- **A neighbourhood up close**, a separate page showing a slice of one neighbourhood in detail (see [a neighbourhood up close](neighbourhood-slice.md)).

## Opening and closing the menu

A visitor to the site,

- when they press the "Menu" button beside the tour's step buttons,
  - [x] sees a list of every view, grouped under "Tour of the governance buildings", "Places in the settlement" and "Explore on your own".
  - [x] sees the view they are in marked out from the rest.
  - [x] sees the list at the side of the screen, clear of the building being presented.
- when they choose a view from the list,
  - [x] sees that view.
  - [x] sees the menu close.
- when the menu is open and they press the button again, press Escape, or tap or click anywhere outside it,
  - [x] sees the menu close.
- when the menu is open and the view changes by other means, such as the arrow keys,
  - [x] sees the menu close.

## Exploring freely

A visitor to the site,

- when they choose "Explore the settlement freely",
  - [x] sees the camera return to the overview.
  - [x] sees the tour's caption and step buttons give way, leaving only the menu and the reset button.
  - [x] can orbit and zoom anywhere.
- when they are exploring and press the right or left arrow key,
  - [x] rejoins the tour, at the first building or at the overview.
- when they choose a tour stop from the menu,
  - [x] rejoins the tour at that stop.

## Visiting the neighbourhood up close

A visitor to the site,

- when they choose "A neighbourhood up close",
  - [x] sees the neighbourhood page.
- when they are on the neighbourhood page,
  - [x] sees a link back to the whole settlement at the bottom of the screen.
  - [x] finds the same menu beside that link, reaching every other view.

## Sharing a view

A visitor to the site,

- when they move to any view,
  - [x] sees the address change to that view's link, such as one ending in `#tour/court`, `#explore` or `neighbourhood-slice.html`.
- when they open such a link,
  - [x] sees that view.
- when they press the browser's back button,
  - [x] returns to the view they saw before.

## Soundness criteria

### Presentation

- [x] The menu's entries are named in plain words that a newcomer understands, rather than by the site's internal names.
- [x] On a 16:9 projector the open list sits beneath the tour's caption, so neither covers the featured building.
- [ ] The menu's entries are large enough to read from the back of a room.

### Keyboard and touch

- [x] The button and every entry can be reached with the Tab key and chosen with Enter.
- [x] Escape closes the menu and returns focus to its button.
- [x] The button and entries are large enough to tap.
- [x] On a narrow screen the list spans the width of the screen above the controls, and scrolls when it is taller than the screen.

### Deployment

- [x] The neighbourhood page is built and published alongside the main page.
