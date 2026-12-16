# Integrate a specimen rail

Use a verified standalone module or an install artifact once that artifact is available. The example below assumes a copy served beside the page; it does not assume a specific package registry or a published package.

## Contents

- [Use a standalone module](#use-a-standalone-module)
- [Prepare specimen content](#prepare-specimen-content)
- [Listen to committed state](#listen-to-committed-state)
- [When not to use an arc](#when-not-to-use-an-arc)
- [Integrate Exhibit Filter](#integrate-exhibit-filter)
- [Use Display Fit Gauge](#use-display-fit-gauge)
- [Use Accession Timeline](#use-accession-timeline)
- [Use Object Detail Map](#use-object-detail-map)
- [Use Loan Window](#use-loan-window)
- [Use Specimen Compare](#use-specimen-compare)
- [Use Archive Drawer List](#use-archive-drawer-list)
- [Use Shelf Pagination](#use-shelf-pagination)
- [Use Collection Bookmark Tray](#use-collection-bookmark-tray)

## Use a standalone module

Copy the documented browser entry point from the Specimen Arc component folder, then serve it over HTTP during development or HTTPS in production. Adjust the import path if you give it a different filename. Follow the actual component instructions for its properties and setup.

```html
<section aria-labelledby="collection-title">
  <h2 id="collection-title">Ceramic studies</h2>
  <p>Use the specimen controls to choose a piece and inspect its detail.</p>
  <sm-specimen-arc id="specimens"></sm-specimen-arc>
</section>
<script type="module">
  import './specimen-arc.js';

  const arc = document.querySelector('#specimens');
  arc.specimens = [
    { id: 'bowl', title: 'Ivory bowl',
      description: 'A shallow form with an unglazed foot.',
      image: './ivory-bowl.webp', alt: 'Shallow ivory bowl with a bare clay foot' },
    { id: 'vase', title: 'Blue vase', description: 'A tall form with an uneven rim.' },
  ];
  arc.addEventListener('specimenarcchange', ({ detail }) => {
    console.log(detail.id, detail.source);
  });
</script>
```

Image and alternative text are optional; the first example image must be supplied by the host. Keep the component isolated from the gallery stylesheet and avoid assigning state before the element has registered unless the component documents that path.

## Prepare specimen content

| Input | Provide | Avoid |
| --- | --- | --- |
| Collection order | A deliberate sequence that makes sense without movement | Relying on position or color to distinguish two pieces |
| Labels | Short names with enough information to select the intended specimen | Internal IDs or model filenames as the only label |
| Art | Distinct original or appropriately licensed images; stable aspect ratios and meaningful alternatives | Linking confidential files or forcing a large detail image as every thumbnail |
| Detail | A heading, a concise description, and any significant context available as text | Presenting essential dimensions or provenance in the photograph alone |

Give the control room to wrap or compact at narrow widths. Keep surrounding page navigation separate from the presentation and check that the dialog is not clipped by an embedding container. Source artwork and its display conversion should be reviewable without a package registry.

## Listen to committed state

Use the frozen `.value` snapshot (or `null` when no specimen is selected), `.selectedId`, or the changed-settled `specimenarcchange` event to synchronize other interface content. The event detail is frozen; use `source` to distinguish pointer, keyboard, and button actions. Rapid drags can produce many visual positions before a result is accepted, so avoid writing progress to storage or updating the router at pointer frequency. Render incoming descriptive text with text content rather than interpolating it as markup.

If the application changes collection records while detail is open, decide what happens to the now-missing opener or selected specimen; test that case instead of assuming the browser chooses a good focus target. See [architecture](ARCHITECTURE.md) and [accessibility](ACCESSIBILITY.md).

## When not to use an arc

For a long sortable catalog, search results, or content the visitor needs to compare side by side, a list, grid, or table may be a better baseline. Do not hide essential content inside a decorative drag path. Document any host-side data collection as described in [Privacy](PRIVACY.md).

## Integrate Exhibit Filter

Pass stable globally unique option IDs and each record’s matching tags to `<sm-exhibit-filter>`. Read `.preview` only to give feedback while a visitor edits; use `.value` or `exhibitfilterchange` to render applied results. Persist stable IDs in the host only if your application needs persistence. Treat literal labels as text and use the record ID for navigation if you expose a separate detail route.

## Use Display Fit Gauge

Set the host `.settings` property with a specimen rectangle, a mount rectangle, per-side clearance in millimeters, and the turn flag. Read `.assessment` for the current draft, or use `.value` and `displayfitgaugechange` for the applied planning state. Do not persist a draft as if it were accepted or use the component to approve physical installations.

## Use Accession Timeline

Pass ordered records to `<sm-accession-timeline>` through `.events`. Stable IDs can restore a view using `.selectedId`. An explicitly shown date label is a human record, not a machine-sortable date; supply separate ordering. Consume `accessiontimelinechange` only for a visitor’s changed selection.

## Use Object Detail Map

Pass descriptive records to `<sm-object-detail-map>` through `.details` and supply a host image and alternative text only when needed. Keep positions from zero to one hundred percent. The host can restore `.selectedId`; subscribe to `objectdetailmapchange` for changed visitor selection from the index or plate. Do not put confidential records in public demo fixtures.

## Use Loan Window

Set `.bounds` to allowed ISO civil dates, and `.blackouts` to individual unavailable days. Use `.preview` to inspect validation but listen to `loanwindowchange` for a changed valid applied range. Never infer an external reservation from this event. When necessary, validate and save the selected date range in the host.

## Use Specimen Compare

Pass records to `<sm-specimen-compare>` through `.specimens`, with stable IDs and independently sourced characteristics. Read `.value` or the changed `specimencomparechange` snapshot for table rows. Do not insert fabricated zeros or placeholder origin titles for unknown fields. The host can set `.leftId`, `.rightId`, and `.differencesOnly` without simulating a user event.

## Use Archive Drawer List

Pass stable records to `<sm-archive-drawer-list>` through `.drawers`, set `.mode` to single or multiple, and use `.openIds` for initial state. Listen for `archivedrawerchange` only for visitor toggles. Notes are literal text; keep formatting or secret handling in the host instead of injecting markup into note content.

## Use Shelf Pagination

Pass literal ordered records to `<sm-shelf-pagination>` through `.records`, set `.pageSize`, and restore `.page` if useful. Consume `shelfpaginationchange` after changed visitor navigation. The host should handle any persistence, external requests or data that is not included in the local record list.

## Use Collection Bookmark Tray

Pass stable records through `.records`, set an optional `.capacity`, and restore selected IDs with `.selectedIds` if the host supports persistence. Listen to `collectionbookmarkchange` for changes made by the visitor, not for storage or account synchronization. Keep a separate store for saved preferences if you need one.
