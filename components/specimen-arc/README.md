# Specimen Arc

Browse independent pieces in a shallow, curved specimen strip. Movement follows a horizontal pull, release settles near a piece, and a keyboard-accessible close-up lets readers pause over its artwork and notes. There is no idle rendering.

## Contents

- [Installation](#installation)
- [Supply specimens](#supply-specimens)
- [Navigation and focus](#navigation-and-focus)
- [State and selection](#state-and-selection)
- [Artwork and verification](#artwork-and-verification)

## Installation

Configure registry access in your normal user or CI environment. Do not commit registry credentials.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/specimen-arc
```

Use a bundler or import map to resolve the package. For a static browser installation, host the standalone released `index.js` alongside the application and import it relatively. Demo images are not included in the package and are not necessary to run the control.

## Supply specimens

```html
<sm-specimen-arc id="archive"></sm-specimen-arc>
<script type="module">
  import '@brajesh31-dev/specimen-arc';
  const arc = document.querySelector('#archive');
  arc.specimens = [
    {
      id: 'sm-01',
      title: 'Celadon knot',
      description: 'Jade slip and pooled glaze.',
      image: './media/celadon.webp',
      alt: 'A sea-green folded ceramic knot.',
      tint: 'jade'
    },
    { id: 'sm-02', title: 'Ochre shell', description: 'Iron wash along fluted clay.', tint: 'ochre' }
  ];
  arc.addEventListener('specimenarcchange', ({ detail }) => {
    console.log(detail.id, detail.source);
  });
</script>
```

Each item requires a stable ID and a title. Optional descriptions and alternative text are literal. Tint may be `jade`, `ochre`, `cobalt`, or `chalk`; unknown values rotate through those presets. There is a local stylized fallback when no image is supplied or it fails to load.

## Navigation and focus

- Drag sideways with a mouse, pen, or touch. A vertical touch keeps native page scrolling, not an intercepted gesture. Horizontal capture begins only after intentional movement. Release uses bounded inertia, capped at two positions from the start; cancel or Escape rolls back an active drag.
- Focus **Specimen strip** and use Left/Right for neighbors, Home/End for the ends, or Enter/Space to open a close-up. The same navigation is available via **Previous specimen**, **Next specimen**, and **View specimen**.
- Click or tap a neighboring visible card to select it, or the centered card to open it. The enlarged view uses a native modal, with Escape or **Close details** returning focus to the opening control.
- Position and title are available in text as well as on the curved strip. Reduced motion removes post-release settling animation but preserves drag tracking and navigation.

## State and selection

| API | Meaning |
|---|---|
| `specimens` | Host records. Getter copies records. Replacing the list retains the selected ID when available, otherwise moves to the first or none. |
| `selectedId` | Gets the selected ID or `null`. Setting an existing ID moves selection directly without sending an event. |
| `value` | Frozen selected record with normalized fields, or `null`. |
| `specimenarcchange` | Frozen bubbling, composed detail `{ id, specimen, source }` after user-selected index changes. `source` is `pointer`, `keyboard`, or `button`; nested specimen is frozen. |

Dragging between positions and opening or closing the modal do not emit events. Programmatic host assignments do not emit selection events.

## Artwork and verification

For each element the first 24 records are considered. Empty IDs/titles and duplicate IDs are skipped. Image URLs may be HTTP(S) or relative to the containing document; blocked schemes render a fallback. Supply only image URLs you intend the browser to request. The gallery begins image loads near the active area and uses no WebGL. The close-up uses the same source asset, so a normal browser cache can reuse it.

The four demo ceramics were independently modeled and rendered in Blender and exported as optimized WebP. Original component and illustrations are [MIT licensed](LICENSE).

Run `node --test components/specimen-arc/test/*.test.js` from the repository root. The browser-independent pure exports `normalizeSpecimens` and `settleSpecimenIndex` cover record validation and bounded release. Serve the demo locally to test pointer, touch, keyboard, focus, modal and reduced motion.
