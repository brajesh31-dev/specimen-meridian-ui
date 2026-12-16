# Specimen Meridian architecture

Specimen Meridian UI turns a short sequence of original ceramic studies into an inspectable collection. Specimen Arc is the first control. Its curved presentation helps visitors follow an order, but that curve is not the data model or the only way to navigate.

## Contents

- [Source boundaries](#source-boundaries)
- [Navigation and inspection](#navigation-and-inspection)
- [What the host controls](#what-the-host-controls)
- [Extending the collection](#extending-the-collection)
- [Exhibit Filter decision state](#exhibit-filter-decision-state)
- [Fit gauge geometry](#fit-gauge-geometry)
- [Accession Timeline ordering](#accession-timeline-ordering)
- [Object Detail Map shared selection](#object-detail-map-shared-selection)
- [Loan Window civil dates and constraints](#loan-window-civil-dates-and-constraints)
- [Specimen Compare row states](#specimen-compare-row-states)
- [Archive drawer disclosure state](#archive-drawer-disclosure-state)
- [Shelf Pagination page and range state](#shelf-pagination-page-and-range-state)
- [Collection Bookmark Tray order and undo](#collection-bookmark-tray-order-and-undo)

## Source boundaries

| Layer | Owns | Boundary |
| --- | --- | --- |
| Specimen Arc | Registration of `<sm-specimen-arc>`, bounded navigation, visual settle, and detail focus | Must not depend on the gallery page or another UI component |
| Component demo | Original study images and specimen labels, the integration example, and an observable result | Imports the actual module; no second implementation of the interaction |
| Gallery | Discovery, meaningful image previews, and routes into independently usable demos | Does not decide whether an install artifact is published |
| Host integration | The meaning of records, labels, optional persistence, and application routing | Consumes the documented public contract instead of reading internal geometry |
| Build and release | Static output, integrity checks, version evidence, and channel verification | Does not infer package publication from a Pages deployment |

An asset can be needed by a demo without being needed by the module. Keep the demo images replaceable in an independent host. Ship only intentionally included artwork in a consumer archive and document its license and purpose.

## Navigation and inspection

```mermaid
flowchart LR
  P["Pointer movement"] --> A["Provisional arc position"]
  A --> D{"Accept or cancel?"}
  D -->|"Cancel"| C["Keep the previous selection"]
  D -->|"Accept or settle"| S["Committed specimen"]
  B["Keyboard or native navigation buttons"] --> S
  S --> R["Visible name and selected state"]
  R --> H["Optional host readout"]
  R --> O["Explicit detail action"]
  O --> F["Focus enters dialog"]
  F --> X["Dismiss and restore focus"]
```

Assign a `.specimens` collection and read the committed record through the frozen `.value` snapshot, or use the `.selectedId` getter and setter. A changed settled selection emits `specimenarcchange` with frozen `{id,specimen,source}` detail; the source distinguishes pointer, keyboard, and button input. Opening or closing local detail is separate from that selection event. In a pointer review, distinguish visual position under the hand from the committed specimen after release. On keyboard, movement and activation must remain predictable; selecting a piece is different from opening its detail.

Motion is feedback, not state storage. The bounded settle may make the physical continuation legible, but an unavailable or canceled effect must not strand a selection. Reduced motion can shorten or remove the settle while still delivering the intended result and focused controls. If the dialog is dismissed, restore focus to its opener where it still exists and verify a useful fallback when it does not.

## What the host controls

The host provides original or properly licensed specimen content and meaningful names. It owns any measurements, descriptions, storage, or application actions layered on the demo. Keep visitor-provided text out of arbitrary HTML. Where an integration shows counts or coordinates, render them as a readout from public state; don't watch transforms or depend on Shadow DOM class names.

Read the [integration guide](INTEGRATION.md) for persistence and data boundaries, and the [privacy guide](PRIVACY.md) before connecting analytics or remote imagery to a collection.

## Extending the collection

Add a component only when it gives a visitor a distinct useful task, with a coherent original visual language. Define committed behavior and cancellation before tuning animation. Provide a keyboard route, a touch route, reduced-motion behavior, and a standalone example. Include one stable integration contract and behavior tests that don't assume a particular transition duration. Review [accessibility](ACCESSIBILITY.md), [testing](TESTING.md), and [release evidence](RELEASE.md) separately.

## Exhibit Filter decision state

A facet is a labeled group of option IDs; records reference those IDs by tag. The component matches any selected option within each used facet and requires all used facets. Transient input changes update a preview snapshot so a visitor can see the impact before Apply. The record list uses the committed snapshot. Clear all clears only the preview and Cancel restores committed option IDs. No network query or host persistence occurs automatically.

## Fit gauge geometry

The display model compares a rectangular footprint to another rectangle. Add twice the requested per-side clearance to each dimension after applying the optional quarter turn, then subtract required dimensions from mount width and depth. Zero remaining space is accepted. Positive results on both axes evaluate geometry only; they say nothing about safe installation or object load. The draft is separate from the dimensions accepted by Apply.

## Accession Timeline ordering

Sort event records by the host’s explicit numeric order and preserve input position for ties. Keep date labels literal; an unknown date or a range is not parsed into an invented instant. A changed selection emits one immutable event. The selected note is a view of the supplied record and makes no independent assurance about provenance.

## Object Detail Map shared selection

Both the normalized spatial markers and the separate native index select the same stable ID. They derive the named note and status from that record. Position x/y belongs to the image coordinate space and is not a focus index. The display can change layout without changing the selected record or manufacturing a new event.

## Loan Window civil dates and constraints

Treat the inputs as ISO civil dates, not local-time instants. Compare normalized day positions, count both endpoints, and check the full interval for host-supplied blackout dates. Invalid drafts leave the applied snapshot alone. The explicit Apply confirms only an in-memory planning state; use host-side rules for real scheduling.

## Specimen Compare row states

The comparison derives row status from the two selected host records. Equal known values produce a same row, distinct known values a different row, and an absent value an unknown row. Filtering hides known equal rows only. It never treats unknowns as equal or estimates a missing trait. Selection and filter changes emit one immutable snapshot.

## Archive drawer disclosure state

The cabinet keeps ordered stable drawer IDs separate from the labels and notes shown to visitors. Single mode resolves at most one open ID; multiple mode resolves only known IDs in drawer order. Host changes restore or normalize the open state without producing a user event. A changed user toggle shares a frozen snapshot and the affected ID.

## Shelf Pagination page and range state

The host supplies ordered records and a bounded page size. The component derives page count and clamps requested pages against the available list. Item positions are inclusive and one based when records exist; an empty collection has page, total, and range zero. Only changed visitor navigation emits the immutable snapshot.

## Collection Bookmark Tray order and undo

Stable record IDs are kept in the order in which the visitor selected them, independent of the host catalogue order. Changing the host record list removes invalid IDs. A full tray does not silently replace a record. Undo restores the most recent prior selection for the current catalogue model. The frozen snapshot contains selected records in display order.
