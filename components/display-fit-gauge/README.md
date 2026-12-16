# Display Fit Gauge

Compare a specimen’s rectangular footprint with a rectangular display mount. The gauge tests the original and 90-degree-turned orientations against a required clearance on each side, then lets you apply the orientation and dimensions that you previewed.

## Contents

- [Installation](#installation)
- [Configure a footprint](#configure-a-footprint)
- [Input and comparison](#input-and-comparison)
- [State and event](#state-and-event)
- [Geometry, limits, and tests](#geometry-limits-and-tests)

## Installation

Configure authenticated scoped registry access outside tracked files, then install:

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/display-fit-gauge
```

Resolve the package through a bundler or an import map. For a static page, serve the released `index.js` beside the application and import the module by relative URL.

## Configure a footprint

```html
<sm-display-fit-gauge id="mount"></sm-display-fit-gauge>
<script type="module">
  import '@brajesh31-dev/display-fit-gauge';
  const fit = document.querySelector('#mount');
  fit.settings = {
    specimenWidth: 160, specimenDepth: 100,
    mountWidth: 135, mountDepth: 200,
    clearance: 10, turned: false
  };
  fit.addEventListener('displayfitgaugechange', ({ detail }) => {
    console.log('Applied rectangular fit inputs:', detail);
  });
</script>
```

The sample needs 180 × 120 mm as drawn, which is 45 mm more width than available, and 120 × 180 mm when turned, which fits the sample mount. Neither result approves the mount.

## Input and comparison

Edit the labelled native spinbuttons, all in millimeters. **Turn 90 degrees** switches the visual draft and highlights the corresponding text comparison. Both orientations remain measured in text. The footprint rectangle, required clearance outline, and mount outline share a single drawing scale, so an overhang appears as the dashed outline extending beyond the mount.

**Apply fit** commits a valid draft. **Cancel preview** or Escape inside the component restores the applied dimensions. A temporary invalid entry leaves the most recent valid geometry on screen and cannot be applied. A geometrically out-of-bounds draft can still be applied as a local record; the component is not a safety gate. Reduced motion changes the illustrated orientation immediately.

## State and event

| API | Meaning |
|---|---|
| `settings` | Applies host dimensions and orientation immediately, replacing the draft without dispatching. |
| `value` | Frozen snapshot of last applied settings. |
| `preview` | Frozen snapshot of the last valid preview settings. |
| `assessment` | Frozen result for the preview orientation: `requiredWidth`, `requiredDepth`, `widthRemaining`, `depthRemaining`, and `fits`. |
| `displayfitgaugechange` | Frozen, bubbling, composed event carrying the new applied settings only when changed inputs are applied. |

## Geometry, limits, and tests

Width is horizontal; depth is the other in-plane axis. Let `c` be the chosen clearance per side. Required dimensions are `(specimenWidth + 2c, specimenDepth + 2c)`, swapping the specimen axes first for a turn. Remaining space is the mount dimension minus the required dimension. A zero difference counts as fit; any negative difference does not.

Dimensions are whole numbers between 1 and 2000 mm and clearance is between 0 and 250 mm. Host-defined numbers are rounded and bounded, with component defaults for malformed values. Native fields reject invalid input before Apply. The picture does not measure irregular objects, weight, strength, center of gravity, material interaction, climate or installation risk. It does not control or recommend any hardware.

Run `node --test components/display-fit-gauge/test/*.test.js` from the repository root. Use the demo for keyboard and touch inspection of equal boundaries, rotated fit, cancellation and reduced motion. The pure assessor and normalizer work without a browser.

Original component and artwork use the [MIT License](LICENSE).
