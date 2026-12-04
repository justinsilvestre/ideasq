# Governance tour

The governance tour presents the buildings that the governance group needs in town, one at a time, during a talk. It opens on the overview of the whole settlement. After that it has one stop for each building in the group's tables, in this order: the distribution centres, the administration, the central storage, the vehicle workshop, the specialist stores, the court, the parliament and the police department.

The distribution centres and the specialist stores stand at several places around the town. Each of them has one stop, which opens on a **wide view** of where all of them stand. During that stop, the viewer can **zoom in** on one of them to see it up close, and then go back to all of them.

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
- when they want to jump straight to a stop,
  - [x] finds every stop in the site's [view menu](view-menu.md).

## Arriving at a stop

A viewer,

- when the tour moves to a building's stop,
  - [x] sees the camera glide smoothly from where it was to a view of that building.
  - [x] sees everything but the featured building, or every one of them where the town has several, darken, while the featured buildings keep their normal brightness.
  - [x] sees the names of other buildings and places darken along with them, while the featured buildings' own names stay bright.
  - [x] sees the featured buildings' own names in front of any other names they overlap.
  - [x] sees the darkening fade out as the camera leaves one stop and fade back in as it arrives at the next.
- when the stop shows buildings spread across the town,
  - [x] sees the whole town, with every one of the buildings standing out from the darkened rest.
- when the tour moves back to the overview, or they choose to explore freely,
  - [x] sees the camera glide back to the opening view.
  - [x] sees the whole settlement without any darkening.
- when the camera has finished gliding,
  - [x] can orbit and zoom freely again.

## Zooming in on one building

A viewer at a stop with buildings spread across the town,

- when they press the caption's button to zoom in on one,
  - [x] sees the camera glide close enough to the nearest of the buildings to make out its details.
  - [x] keeps reading the same caption as before, about all of them.
- when they tap or click one of the highlighted buildings in the view,
  - [x] sees the camera glide close to that building instead.
- when they have zoomed in,
  - [x] finds the others still standing out when they turn or zoom out the view.
  - [x] can tap or click another of the highlighted buildings to glide to it.
  - [x] can press the caption's button to go back to the view of all of them.
  - [x] returns to the same building when they reset the view.
- when they press for the next or previous stop, on the clicker, the arrow keys or the tour's buttons,
  - [x] moves on to that stop, rather than to another of the buildings.

## Reading the caption

A viewer at a building's stop,

- when they look at the caption card,
  - [x] reads the building's name.
  - [x] reads how many of the building there are in town, as the governance group's table gives it.
  - [x] reads the governance group's comment on the building.
  - [x] reads figures measured from the layout, such as the building's floor area.
- when the stop's figures rest on published research, and they press "Sources" at the foot of the caption,
  - [x] sees a list of that research, each item saying what it supports.
  - [x] can open each item's source in a new tab.
- when the site is shown on a projector,
  - [x] can read the caption from the back of the room.
  - [x] sees the featured building beside the card rather than behind it.

A viewer at the overview,

- when they look at the caption card,
  - [x] reads a short description of the settlement.

## Seeing the buildings

A viewer at a building's stop,

- when they look at the featured building,
  - [x] can tell it from its neighbours by its form, not only by the colour of its roof.
  - [x] sees windows on every storey and a door on the side that faces the public.
- when the stop is the administration,
  - [x] sees offices above a ground-floor arcade, where residents come in under cover from the square.
- when the stop is the court,
  - [x] sees a stone building on a podium, entered through a columned portico up broad steps.
- when the stop is the police department,
  - [x] sees a white building with blue bands, an entrance canopy with a blue lamp, and a radio mast.
- when the stop is the parliament,
  - [x] sees its domed chamber on a podium, with a pedimented porch, steps and flags facing the square.
- when the stop is the central storage,
  - [x] sees a long hall with roller doors, a platform where it loads onto the tram, and its office joined to it by a covered link.
- when the stop is the vehicle workshop,
  - [x] sees a hall under a sawtooth roof, with tall bay doors and the tram siding entering its west end.
- when they zoom in on a specialist store,
  - [x] sees shopfronts under striped awnings, each beside a small repair workshop with a roller door.
- when they zoom in on a distribution centre,
  - [x] sees each one marked by a glazed lantern on its roof, with a veranda over market stalls toward the tram stop.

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

Links to the site's other views are described with the [view menu](view-menu.md).

## Soundness criteria

### Presentation

- [x] The caption's title and comment are large enough to read on a projector.
- [x] The list of sources stays folded until someone opens it, and folds again at the next stop, so that it never crowds the caption during the presentation.
- [x] Opening the site with `?sources=off` in its address, as in `/?sources=off#tour/court`, leaves the list of sources out of every caption.
- [x] Pressing the tour's keys never scrolls the page or triggers the browser's own shortcuts.
- [x] The darkening follows the exact outline of the featured buildings, whatever their shape and however many there are, and leaves their neighbours dark.
- [x] The caption and controls stay at full brightness above the darkening.
- [x] The scene's labels darken exactly as much as the scene around them, and fade with it, so that they still help viewers find their way without drawing the eye from the featured buildings.
- [x] Once the darkening ends, the featured buildings' names return to their usual place among the other names, the nearer in front.
- [x] Keys pressed while typing in a text field, or together with Ctrl, Alt or Cmd, do not move the tour.
- [ ] Each stop's camera view shows the whole of the featured buildings, unobstructed by taller neighbours.

### Phones

- [x] Each kind of building, with all its details, is drawn in one draw call, so the detail costs phones little.
- [x] The buttons are large enough to tap.
- [x] On a narrow screen, the caption sits above the controls at the bottom of the screen.
- [x] A frame that the device is slow to draw pauses the camera's glide and the darkening's fade rather than skipping part of them.
- [x] The first stop to darken the scene does not stall while the graphics card prepares the darkening.
- [x] Viewers who ask their device for reduced motion jump to each stop instead of gliding, and see the darkening switch at once instead of fading.
- [x] The darkening costs phones one extra draw call for each kind of featured building and one screen-wide layer, with no extra pass over the scene.
- [x] On a phone held upright, the wide views show every one of the featured buildings.

### Data

- [x] Every stop's position comes from the layout itself, so the tour follows any change to where the buildings stand.
- [x] The amounts and comments match the governance group's tables in `docs/governance-buildings.md`.
- [x] Every source a caption cites is one of the numbered sources in `docs/research-findings.md`, with a web address.
- [x] A caption cites a source only for a figure the source supports. Figures that come from another group, from our own design or from measuring the layout cite none.
