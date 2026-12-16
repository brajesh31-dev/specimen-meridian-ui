# Archive Drawer List

Open labelled drawers to read curator notes without searching, filtering, or changing record order. Preserve a specific set of open notes when the host updates the collection.

## Contents

- [Install](#install)
- [Set up a cabinet](#set-up-a-cabinet)
- [Use the drawers](#use-the-drawers)
- [State and events](#state-and-events)
- [Limits and verification](#limits-and-verification)

## Install

Install through the scoped GitHub Packages registry. Keep authentication in normal user or CI configuration, not tracked files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/archive-drawer-list
```

Resolve the package import through a bundler or import map. To serve it without bundling, download the released standalone `index.js`, host it alongside the application and import it relatively.

## Set up a cabinet

```html
<sm-archive-drawer-list id="cabinet"></sm-archive-drawer-list>
<script type="module">
  import '@brajesh31-dev/archive-drawer-list';
  const cabinet = document.querySelector('#cabinet');
  cabinet.drawers = [
    { id: 'field', label: 'Field notes', code: 'FN-02', note: 'Recorded on the north shelf.' },
    { id: 'housing', label: 'Housing notes', code: 'HN-03', note: 'Use the numbered tray insert.' }
  ];
  cabinet.mode = 'multiple';
  cabinet.openIds = ['field'];
  cabinet.addEventListener('archivedrawerchange', ({ detail }) => {
    console.log(detail.changedId, detail.expanded, detail.openIds);
  });
</script>
```

Supply a stable unique ID and meaningful label per drawer. Notes and optional code stamps are literal text; line breaks in notes are preserved. An omitted note displays “No note recorded.”

## Use the drawers

Each drawer uses a native button with an expanded state and an association to its named note region. Tab reaches each label, and Enter, Space or a touch opens or closes it. The plus/minus stamp mirrors that state visually. In single mode, opening a drawer closes the previous one; clicking the open drawer can leave all closed. In multiple mode, drawers open and close independently. Button focus stays on the activated drawer.

The note unfolds briefly when opened. It appears immediately if reduced motion is preferred. There is no animation while a drawer waits open.

## State and events

| API | Meaning |
|---|---|
| `drawers` | Host array `{ id, label, note?, code? }`. Getter copies normalized records. Setting preserves still-valid open IDs and their current mode. |
| `mode` | `single` (default) or `multiple`. Moving from multiple to single retains the first open drawer in cabinet order. |
| `openIds` | Frozen open IDs in cabinet order. Setter discards unknowns and duplicates; in single mode the first valid requested ID wins. |
| `value` | Frozen `{ mode, openIds }` snapshot. |
| `archivedrawerchange` | A frozen, bubbling and composed value snapshot extended with `changedId` and `expanded`, emitted only for a user toggle. |

Host assignments and automatic companion closures in single mode do not generate separate events. The one toggle event contains the final full open list.

## Limits and verification

The first 24 source entries are considered. Empty IDs/labels and later duplicate IDs are ignored. Notes are bounded to 2800 characters, labels to 150, and reference codes to 64. The component does not request network content or persist open state.

Pure helpers `normalizeArchiveDrawers`, `resolveOpenDrawers` and `toggleArchiveDrawer` can run without browser globals. Run `node --test components/archive-drawer-list/test/*.test.js` and serve the demo to verify keyboard, touch, focus retention, mode changes and reduced motion.

Original component and artwork use the [MIT License](LICENSE).
