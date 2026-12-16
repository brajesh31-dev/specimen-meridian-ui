# Object Detail Map

Locate descriptive marks on an object plate and read their curatorial notes. This is a read-only viewer, not a pin editor, draggable canvas, or conservation assessment.

## Contents

- [Installation](#installation)
- [Set an object plate](#set-an-object-plate)
- [Read the plate and index](#read-the-plate-and-index)
- [State and events](#state-and-events)
- [Limits and testing](#limits-and-testing)

## Installation

Install the scoped release from GitHub Packages. Keep credentials out of tracked files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/object-detail-map
```

Resolve the package through a bundler or import map. For build-free use, serve the released standalone `index.js` next to your page and import it relatively.

## Set an object plate

```html
<sm-object-detail-map id="relief"></sm-object-detail-map>
<script type="module">
  import '@brajesh31-dev/object-detail-map';
  const map = document.querySelector('#relief');
  map.details = [
    { id: 'rim', label: 'Rim nick', x: 46, y: 24,
      note: 'A small notch interrupts the top ridge.' },
    { id: 'stamp', label: 'Maker’s stamp', x: 60, y: 59,
      note: 'A shallow rectangular impression below the centerline.' }
  ];

  // Optional, request only artwork you intend to display.
  // map.image = { src: './media/relief.webp', alt: 'Carved clay tablet.' };

  map.addEventListener('objectdetailmapchange', ({ detail }) => {
    console.log(detail.id, detail.source);
  });
</script>
```

Coordinate percentages are measured from the left and top of the drawing area: x 0 is left, y 0 is top, and 100 is the opposite edge. External artwork is stretched to occupy the full plate coordinate area, so prepare it at the intended plate proportions if distortion matters. The default inline illustrated clay relief makes no image request. Invalid host artwork or a failed load restores that relief.

## Read the plate and index

The plate buttons use names such as **Locate Rim nick**. The always-visible **Object detail index** reproduces every action with its full label. Use the index when spatial buttons overlap or are hard to distinguish; identical coordinates remain valid when their IDs differ. Buttons work with keyboard and touch, and both sets expose the selected detail using pressed state. The selected mark also changes from a circular marker to a double-bordered square and acquires a hairline leader. The note rises briefly; reduced motion shows it immediately.

## State and events

| API | Meaning |
|---|---|
| `details` | Host records `{ id, label, x, y, note? }`; getter copies normalized data. Setting retains a still-present selection or chooses the first record. |
| `image` | Optional `{ src, alt }` or `null`. Relative and HTTP(S) URLs without credentials are allowed; other schemes are refused. |
| `selectedId` | Current stable ID or `null`, with host assignment of a known ID supported. |
| `value` | Frozen normalized detail snapshot or `null`. |
| `objectdetailmapchange` | Frozen, bubbling and composed `{ id, detail, source }` on a changed user selection; source is `plate` or `index`. |

Host assignments, initial state and repeated activation of the selected detail do not emit a change. All labels and notes render as text.

## Limits and testing

The first 24 records are considered. IDs and labels must be nonempty and coordinates must be finite numbers between 0 and 100 inclusive. Later duplicate IDs are ignored. Images are never loaded unless a host assigns a valid image URL; the module does not edit, upload, or persist anything.

The pure helpers `normalizeObjectDetails` and `normalizeObjectImage` work without a DOM. Run `node --test components/object-detail-map/test/*.test.js` from the repository root. Serve the demo to verify both paths, overlapping landmarks, touch, literal data, and reduced motion.

Original component and art are licensed under [MIT](LICENSE).
