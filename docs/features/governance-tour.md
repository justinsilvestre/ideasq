# Governance tour

The governance tour presents the buildings that the governance group needs in town, one at a time, during a talk. It opens on the overview of the whole settlement. After that it has one stop for each building in the group's tables, in this order: the distribution centres, the administration, the central storage, the vehicle workshop, the specialist stores, the court, the parliament and the police department.

## Moving through the tour

A presenter giving the talk,

- when they press the right arrow key or PageDown, or the clicker sends it,
  - [x] sees the next stop.
- when they press the left arrow key or PageUp,
  - [x] sees the previous stop.
- when they are at the last stop and press for the next one,
  - [x] stays at the last stop.
- when they are at the overview and press for the previous one,
  - [x] stays at the overview.

A visitor to the site,

- when they press the next or previous button below the view,
  - [x] sees the next or previous stop.
  - [x] sees the counter beside the buttons show which stop they are at, out of how many.
- when they press the "All buildings" button,
  - [x] sees a menu listing every stop, with the stop they are at marked out from the rest.
- when they choose a stop from that menu,
  - [x] sees that stop.
  - [x] sees the menu close.
- when the menu is open and they press the button again, press Escape, or tap or click anywhere outside it,
  - [x] sees the menu close.
- when the menu is open and the tour moves to another stop by other means,
  - [x] sees the menu close.

## Arriving at a stop

A viewer,

- when the tour moves to a building's stop,
  - [x] sees the camera glide smoothly from where it was to a view of that building.
  - [x] sees the featured building, or every one of them where the town has several, under a clear dome, with the rest of the scene gently veiled.
- when the tour moves back to the overview,
  - [x] sees the camera glide back to the opening view.
  - [x] sees the whole settlement without any veil.
- when the camera has finished gliding,
  - [x] can orbit and zoom freely again.

## Reading the caption

A viewer at a building's stop,

- when they look at the caption card,
  - [x] reads the building's name.
  - [x] reads how many of the building there are in town, as the governance group's table gives it.
  - [x] reads the governance group's comment on the building.
  - [x] reads figures measured from the layout, such as the building's floor area.
- when the site is shown on a projector,
  - [x] can read the caption from the back of the room.
  - [x] sees the featured building beside the card rather than behind it.

A viewer at the overview,

- when they look at the caption card,
  - [x] reads a short description of the settlement.

## Linking to a stop

A visitor to the site,

- when they open a link to a stop, such as one ending in `#tour/court`,
  - [x] sees that stop.
- when they move to a stop,
  - [x] sees the address change to that stop's link.
- when they press the browser's back button,
  - [x] returns to the stop they saw before.
- when they open the site without a stop in the address,
  - [x] sees the overview.

## Soundness criteria

### Presentation

- [x] The caption's title and comment are large enough to read on a projector.
- [x] Pressing the tour's keys never scrolls the page or triggers the browser's own shortcuts.
- [x] Keys pressed while typing in a text field, or together with Ctrl, Alt or Cmd, do not move the tour.
- [ ] Each stop's camera view shows the whole of the featured buildings, unobstructed by taller neighbours.

### Phones

- [x] The buttons are large enough to tap.
- [x] On a narrow screen, the caption sits above the controls at the bottom of the screen.
- [x] Viewers who ask their device for reduced motion jump to each stop instead of gliding.

### Data

- [x] Every stop's position comes from the layout itself, so the tour follows any change to where the buildings stand.
- [x] The amounts and comments match the governance group's tables in `docs/governance-buildings.md`.
