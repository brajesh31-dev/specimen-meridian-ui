# Collection Bookmark Tray

Keep a small, ordered shortlist of museum records. Bookmark and remove with native controls, respect the host’s capacity, and undo the most recent user change. The envelope does not persist selections.

## Contents

- [Installation](#installation)
- [Supply specimens](#supply-specimens)
- [Bookmark, remove, and undo](#bookmark-remove-and-undo)
- [State and events](#state-and-events)
- [Limits and verification](#limits-and-verification)

## Installation

Configure GitHub Packages scope access outside tracked files, then install the package.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/collection-bookmark-tray
```

Use a bundler or import map for a bare import, or serve the released standalone `index.js` and import it relatively.

## Supply specimens

```html
<sm-collection-bookmark-tray id="tray"></sm-collection-bookmark-tray>
<script type="module">
  import '@brajesh31-dev/collection-bookmark-tray';
  const tray = document.querySelector('#tray');
  tray.records = [
    { id: 'tide', title: 'Tide cup', code: 'M-01' },
    { id: 'fern', title: 'Fern tile', code: 'M-02' },
    { id: 'shell', title: 'Shell dish', code: 'M-04' }
  ];
  tray.capacity = 2;
  tray.selectedIds = ['shell'];
  tray.addEventListener('collectionbookmarkchange', ({ detail }) => {
    console.log(detail.action, detail.changedId, detail.selectedIds);
  });
</script>
```

Supply stable IDs and literal record names; an optional reference code displays as secondary text. The selected list follows the order in which records were added, not the order of the source list.

## Bookmark, remove, and undo

Use **Bookmark** in the available list to add a specimen. Use **Remove** in either region to unmark it. When the envelope is full, adding stops but removing remains possible. Empty and full states are also announced in text. **Undo last change** restores the previous order for the last successful user action and is consumed after use. A blocked addition does not replace the previous undo action.

Each button can be activated with Enter, Space or touch. If a removal takes a focused button out of the envelope, focus moves to the matching control in the available list. New labels briefly settle into the envelope, or appear immediately if reduced motion is preferred. Labels and status do not rely on color.

## State and events

| API | Meaning |
|---|---|
| `records` | Source records. Assignment removes stale bookmarked IDs, preserves surviving order and resets undo. |
| `capacity` | Host maximum, rounded and bounded to 1–12, default 3. Lowering it retains the first selections and resets undo. |
| `selectedIds` | Frozen ordered IDs. Host assignment filters unknown/duplicate IDs and applies the capacity. |
| `value` | Frozen `{ selectedIds, records, capacity }` snapshot. Records are the selected subset; array and individual records are frozen. |
| `collectionbookmarkchange` | Frozen, bubbling, composed value snapshot with `action: 'add' | 'remove' | 'undo'` and `changedId` after a successful user action. |

Host assignments are silent and never initiate external actions. No database, profile, file, or external network request is used. A host can listen to changes and elect to preserve state independently.

## Limits and verification

The module considers the first 72 source records. Invalid IDs and titles are ignored, as are later duplicate IDs. Unknown starting IDs and IDs above the configured capacity do not enter the envelope. Pure `normalizeBookmarkRecords`, `resolveBookmarkSelection`, and `toggleBookmark` helpers run without a browser. Run `node --test components/collection-bookmark-tray/test/*.test.js` and serve the demo to test native input, capacity, retained order, focus and reduced motion.

Original component and illustrations are licensed under [MIT](LICENSE).
