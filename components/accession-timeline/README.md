# Accession Timeline

Read a curator’s accession notes in the order explicitly supplied by the host. Dates can be exact, approximate, ranges, or unknown. The component preserves the labels and does not infer chronology from them or establish provenance.

## Contents

- [Installation](#installation)
- [Supply accession records](#supply-accession-records)
- [Navigation and motion](#navigation-and-motion)
- [State and event](#state-and-event)
- [Limits and verification](#limits-and-verification)

## Installation

Install the scoped package from GitHub Packages with authorized registry access. Store authentication outside tracked files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/accession-timeline
```

Use a bundler or import map for the bare package import. For a plain browser page, serve the released standalone `index.js` alongside your project and import it by relative URL.

## Supply accession records

```html
<sm-accession-timeline id="register"></sm-accession-timeline>
<script type="module">
  import '@brajesh31-dev/accession-timeline';
  const timeline = document.querySelector('#register');
  timeline.events = [
    { id: 'inventory', dateLabel: 'c. 1902', order: 10,
      title: 'Field inventory', confidence: 'estimated' },
    { id: 'arrived', dateLabel: '1908–1910', order: 20,
      title: 'Collection arrival', note: 'Recorded in correspondence.' },
    { id: 'store', dateLabel: 'Date unknown', order: 30,
      title: 'Store transfer', confidence: 'unknown' }
  ];
  timeline.addEventListener('accessiontimelinechange', ({ detail }) => {
    console.log(detail.id, detail.event.dateLabel);
  });
</script>
```

A finite `order` field is required and sorted ascending; source order breaks ties. `dateLabel` and `title` are required text. Date labels are never parsed, reformatted, or treated as evidence. Optional confidence is the host’s label: `documented`, `estimated`, or `unknown`, with unknown as the fallback.

## Navigation and motion

The **Accession events** navigation uses native buttons and marks the current button as the current step. Each button exposes its date stamp as a description. Tab reaches all actions; Enter and Space choose event buttons. In the event list, Arrow Up/Left and Arrow Down/Right move to neighbors; Home and End select the first and last and move focus accordingly. Separate **Previous event** and **Next event** buttons keep their own focus.

The **Accession event details** region stays in one position. On selection, the note moves briefly from the edge of its slot; reduced motion removes that transition. A live position/date description is available without relying on the animation or current-step color.

## State and event

| API | Meaning |
|---|---|
| `events` | Host source arrays; getter copies normalized, sorted records. Assigning a new list retains a still-present selected ID, otherwise picks first or none. |
| `selectedId` | Current stable ID, or `null`; setting a known ID changes selection without event. |
| `value` | Frozen selected normalized event, or `null`. |
| `accessiontimelinechange` | Frozen bubbling, composed `{ id, event, source }` snapshot on changed user selection only. Source is `keyboard` for arrow/Home/End commands, `button` for button activation using any input method. |

## Limits and verification

The first 48 records are considered. Invalid records and later duplicates are skipped. Text is rendered literally, and no network requests or persistence are performed. The timeline does not verify ownership history, dates, authenticity or accuracy. Demo notes are synthetic.

Use the pure browser-independent `normalizeAccessionEvents` and `resolveAccessionEvent` helpers in integration code, and run `node --test components/accession-timeline/test/*.test.js` from the repository root. Serve the demo locally to verify keyboard, touch and reduced motion.

Original component and art are licensed under [MIT](LICENSE).
