# Exploring on a phone

After the talk, the audience opens the site on their own phones, by scanning a QR code on the last slide, and explores the settlement on their own. The site must be easy to move around with one hand and must run smoothly on an ordinary phone.

Moving the view takes three touch gestures:

- **Turning** the view around the point it looks at, by dragging with one finger.
- **Moving** the view sideways across the land, by dragging with two fingers.
- **Zooming** in and out, by pinching.

A viewer who would rather not use gestures can reach every view from the menu (see [the view menu](view-menu.md)) and return to the current one with the reset button.

## Opening the site

A member of the audience,

- when they scan the QR code on the slide, or the one the presenter shows from the title panel,
  - [x] opens the site at its published address.
- while the scene is still being prepared,
  - [x] sees a notice that the settlement is loading, rather than an empty screen.
- when the site first appears on a phone held upright,
  - [x] sees the whole town, with no structure label cut off at the sides.
  - [x] sees the site's title, a one-line description of the settlement, and how to turn, move and zoom the view with their fingers.
- when they touch the view, or press the button beside the title,
  - [x] sees the description fold away, leaving only the title and the button.
- when they press the button again,
  - [x] sees the description again.

## Moving the view

A viewer on a phone,

- when they drag with one finger,
  - [x] sees the view turn around the point it looks at.
- when they drag with two fingers,
  - [x] sees the view move sideways across the land.
- when they pinch,
  - [x] sees the view zoom in or out.
- when they make any of these gestures,
  - [x] sees the page itself stay still, without scrolling, bouncing or zooming.
- when they press the reset button beside the menu,
  - [x] sees the camera glide back to the view they were in: the current tour stop, or the opening view while exploring.

## Finding the names of places

A viewer exploring the settlement,

- when they tap anywhere on a building, ground, spaceship or tram stop whose name is hidden because it is far away,
  - [x] sees its name above it, in a dark label that stands out from the others.
- when they tap a place whose name is already showing,
  - [x] sees no second copy of the name.
- when they tap somewhere with no named place, such as a house, the land or the lake,
  - [x] sees the revealed name disappear.
- when they drag or pinch to move the view,
  - [x] sees no name appear or disappear.
- when they rest the mouse pointer on such a place, on a computer,
  - [x] sees its name until the pointer moves off it.

## Soundness criteria

### Layout

- [x] On a phone held upright, the views widen so that the buildings framed by the tour are not cut off at the sides.
- [x] On small screens, the structure labels and neighbourhood markers are small enough not to crowd one another.
- [x] The title, the tour's controls and the reset button leave the middle of the screen clear.
- [x] Every button is large enough to tap.

### Performance on phones

These targets are measured in headless Chromium at a phone's screen size (390 × 844 at three device pixels per CSS pixel) with the processor slowed fourfold, which stands in for a mid-range phone.

- [x] The view turns at 30 frames per second or more.
- [ ] The first frame of the scene appears within 5 seconds of opening the site.
- [x] The site's script downloads at under 600 kB compressed.
- [x] The scene is drawn at no more than one and a half device pixels per CSS pixel, however sharp the phone's screen.
- [x] If the frame rate falls below 30 per second, the phone stops drawing shadows and draws at one device pixel per CSS pixel.
- [x] Computers and tablets keep the full drawing quality, so that the presentation never changes its look partway through.

### Sharing

- [x] The QR code is kept in the repository as an image, at `docs/site-qr-code.png` and `docs/site-qr-code.svg`, and was made without a third-party web service.
- [x] A small button beside the site's title shows the same QR code large in the middle of the screen, so that the presenter can put it on the projected site itself. It closes with a click or tap anywhere else, or the Escape key.
