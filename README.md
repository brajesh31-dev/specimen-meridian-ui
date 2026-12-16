<div align="center">

# Specimen Meridian UI

**An interactive field museum for the browser.** Browse a short collection, settle on an object, and open its label without losing your place.

[Live gallery](https://brajesh31-dev.github.io/specimen-meridian-ui/) · [Gallery source](index.html) · [Try Specimen Arc](components/specimen-arc/demo.html) · [Component API](components/specimen-arc/README.md)

<img src="art/collection-plate.svg" width="900" alt="An indigo ceramic halo, a jade knot, and a rust shell displayed as three firing studies">

</div>

Specimen Meridian studies the space between a gallery overview and a close look. Its opening component, **Specimen Arc**, turns four fictional kiln studies into a browsable strip. The ceramic artwork is original to the project. The component accepts plain records so the same interaction can work for a different collection without importing the museum’s layout or imagery.

## Contents

- [🏺 Tour the first study](#tour-the-first-study)
- [📦 Bring your own specimens](#bring-your-own-specimens)
- [⌨️ Input and accessibility](#input-and-accessibility)
- [🧭 Architecture](#architecture)
- [🧪 Build and verify](#build-and-verify)
- [📚 Documentation and support](#documentation-and-support)
- [⚖️ License and artwork](#license-and-artwork)
- [🗂️ Explore Exhibit Filter](#explore-exhibit-filter)
- [📐 Explore Display Fit Gauge](#explore-display-fit-gauge)
- [🗓️ Explore Accession Timeline](#explore-accession-timeline)
- [🔍 Explore Object Detail Map](#explore-object-detail-map)
- [📅 Explore Loan Window](#explore-loan-window)
- [⚖️ Explore Specimen Compare](#explore-specimen-compare)
- [🗄️ Explore Archive Drawer List](#explore-archive-drawer-list)
- [📇 Explore Shelf Pagination](#explore-shelf-pagination)
- [🔖 Explore Collection Bookmark Tray](#explore-collection-bookmark-tray)

## Tour the first study

The demo pairs four forms with clear captions: a celadon knot, an ochre shell, a cobalt ring, and a chalk form. Bring one into the center of the strip and open its specimen details. Close the details to resume browsing the same collection.

| Goal | Use | Why |
| --- | --- | --- |
| Browse and examine a small, intentional set | Specimen Arc | A centered object and its neighbors keep the collection legible as a sequence. |
| Scan, search, or filter dozens of objects | A list or grid | Search and side-by-side comparisons are easier to orient on a stable surface. |
| Cite a particular specimen permanently | A dedicated detail page | A local details dialog is useful in context, but it is not a durable research link. |
| Preview a set of records without installing anything | [Demo document](components/specimen-arc/demo.html) served over HTTP | The demo owns its fixture. It does not require the gallery layout or a package registry. |

## Explore Exhibit Filter

[Try Exhibit Filter](https://brajesh31-dev.github.io/specimen-meridian-ui/components/exhibit-filter/demo.html) · [Read its API](components/exhibit-filter/README.md)

Exhibit Filter helps people combine options across a small catalog. A porcelain or stoneware selection broadens the materials that match. Adding a finish such as matte narrows the result set. The preview count changes before the record list; **Apply filters** publishes the draft to the local result state.

## Explore Display Fit Gauge

[Try Display Fit Gauge](https://brajesh31-dev.github.io/specimen-meridian-ui/components/display-fit-gauge/demo.html) · [Read its API](components/display-fit-gauge/README.md)

Display Fit Gauge compares rectangles in millimeters. The required footprint includes both sides of the requested clearance. A 90° turn swaps specimen width and depth, and the visual outline and readable remaining dimensions update together. Apply records the chosen geometry only; it does not assess the mount's strength, stability, or suitability for an actual object.

## Explore Accession Timeline

[Try Accession Timeline](https://brajesh31-dev.github.io/specimen-meridian-ui/components/accession-timeline/demo.html) · [Read its API](components/accession-timeline/README.md)

Accession Timeline presents an ordered series of collection records. Dates, including ranges and unknown dates, remain literal labels: the host controls the sequence explicitly. Selecting a record reveals its event notes and supplied confidence label. The component does not authenticate provenance or infer dates from a record.

## Explore Object Detail Map

[Try Object Detail Map](https://brajesh31-dev.github.io/specimen-meridian-ui/components/object-detail-map/demo.html) · [Read its API](components/object-detail-map/README.md)

Object Detail Map explains a specific feature on one object. Select a spatial mark or the same name in a separate index. Both controls reveal the same note and keep their selection in sync. This is for reading supplied details, not recording new marks or authenticating an object.

## Explore Loan Window

[Try Loan Window](https://brajesh31-dev.github.io/specimen-meridian-ui/components/loan-window/demo.html) · [Read its API](components/loan-window/README.md)

Loan Window edits a local range of calendar days. Both endpoints are included; the same start and end date is a one-day window. The host can limit dates and mark unavailable days. Apply changes only the local plan. It does not reserve dates, send a request or confer a right to borrow an object.

## Explore Specimen Compare

[Try Specimen Compare](https://brajesh31-dev.github.io/specimen-meridian-ui/components/specimen-compare/demo.html) · [Read its API](components/specimen-compare/README.md)

Specimen Compare reads two host records into a labeled table. Rows with matching values can be hidden without hiding differences or unknown values. The two selections can be swapped, and choosing the same specimen intentionally is allowed. Illustrations are descriptive shapes, not measurements or photographs of the supplied records.

## Explore Archive Drawer List

[Try Archive Drawer List](https://brajesh31-dev.github.io/specimen-meridian-ui/components/archive-drawer-list/demo.html) · [Read its API](components/archive-drawer-list/README.md)

Archive Drawer List gives curator notes a reliable disclosure UI. Choose a single-open mode when you want a compact reading view, or keep multiple drawers open for comparison. Native buttons indicate which note is expanded. The unfolding paper is decorative and not needed to reach the text.

## Explore Shelf Pagination

[Try Shelf Pagination](https://brajesh31-dev.github.io/specimen-meridian-ui/components/shelf-pagination/demo.html) · [Read its API](components/shelf-pagination/README.md)

Shelf Pagination displays one bounded slice of a catalogue. The page number and item range remain readable when a last page contains fewer entries. Unlike Specimen Arc, it is for moving between groups of index cards, not inspecting a single object. The host supplies all records; the element makes no fetch or persistence decisions.

## Explore Collection Bookmark Tray

[Try Collection Bookmark Tray](https://brajesh31-dev.github.io/specimen-meridian-ui/components/collection-bookmark-tray/demo.html) · [Read its API](components/collection-bookmark-tray/README.md)

Collection Bookmark Tray records a small shortlist without changing the source collection. Chosen items retain their selection order, the host can set the capacity, and an explicit undo restores the previous user edit. The component does not persist bookmarks or use an external service.

## Bring your own specimens

| Route | Status | How to use it |
| --- | --- | --- |
| Standalone JavaScript | Available in this source tree | Copy [the module](components/specimen-arc/index.js) as `specimen-arc.js` and load it with a module script. The gallery offers the same file as a download. |
| GitHub Pages | [Live Specimen Arc demo](https://brajesh31-dev.github.io/specimen-meridian-ui/components/specimen-arc/demo.html) | Try drag, keyboard, touch and the detail close-up. |
| GitHub Packages | [Specimen Arc 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/specimen-arc) | Set the scope registry to GitHub Packages. It is not a publication on npmjs.com. |
| Versioned archive | [Specimen Arc v1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/specimen-arc-v1.0.0) | Verify the published SHA-256, then install the local tarball. |

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

```sh
npm install @brajesh31-dev/specimen-arc@1.0.0
npm install @brajesh31-dev/exhibit-filter@1.0.0
npm install @brajesh31-dev/display-fit-gauge@1.0.0
npm install @brajesh31-dev/accession-timeline@1.0.0
npm install @brajesh31-dev/object-detail-map@1.0.0
npm install @brajesh31-dev/loan-window@1.0.0
npm install @brajesh31-dev/specimen-compare@1.0.0
npm install @brajesh31-dev/archive-drawer-list@1.0.0
npm install @brajesh31-dev/shelf-pagination@1.0.0
npm install @brajesh31-dev/collection-bookmark-tray@1.0.0
```

### Verified distributions

| Component | GitHub package | Versioned archive |
| --- | --- | --- |
| Specimen Arc | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/specimen-arc) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/specimen-arc-v1.0.0) |
| Exhibit Filter | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/exhibit-filter) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/exhibit-filter-v1.0.0) |
| Display Fit Gauge | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/display-fit-gauge) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/display-fit-gauge-v1.0.0) |
| Accession Timeline | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/accession-timeline) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/accession-timeline-v1.0.0) |
| Object Detail Map | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/object-detail-map) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/object-detail-map-v1.0.0) |
| Loan Window | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/loan-window) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/loan-window-v1.0.0) |
| Specimen Compare | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/specimen-compare) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/specimen-compare-v1.0.0) |
| Archive Drawer List | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/archive-drawer-list) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/archive-drawer-list-v1.0.0) |
| Shelf Pagination | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/shelf-pagination) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/shelf-pagination-v1.0.0) |
| Collection Bookmark Tray | [Package 1.0.0](https://github.com/brajesh31-dev/specimen-meridian-ui/pkgs/npm/collection-bookmark-tray) | [Archive and checksum](https://github.com/brajesh31-dev/specimen-meridian-ui/releases/tag/collection-bookmark-tray-v1.0.0) |

These are GitHub Packages, not public npm registry releases. Keep any GitHub Packages credentials out of the project. To create a new collection from the same source layout, use **Use this template** on the [repository](https://github.com/brajesh31-dev/specimen-meridian-ui) and follow the [starter guide](TEMPLATE.md). For an immutable snapshot, look for the starter ZIP in [GitHub Releases](https://github.com/brajesh31-dev/specimen-meridian-ui/releases).

### Minimal browser integration

Serve the module, your own images, and this HTML over HTTP. Use stable IDs: they let the host map a selection to its own records even when the presentation changes.

```html
<sm-specimen-arc id="collection"></sm-specimen-arc>

<script type="module">
  import "./specimen-arc.js";

  const collection = document.querySelector("#collection");
  collection.specimens = [
    {
      id: "ring",
      title: "Cobalt ring",
      description: "A blue glaze pooled in the shallow ridges.",
      image: "./cobalt-ring.webp",
      alt: "Blue ridged ceramic ring on a pale background",
    },
    {
      id: "knot",
      title: "Celadon knot",
      description: "Two glazed curves meet around an open center.",
      image: "./celadon-knot.webp",
      alt: "Green ceramic knot with an open loop",
    },
  ];
  collection.selectedId = "knot";
  collection.addEventListener("specimenarcchange", ({ detail }) => {
    console.log(detail.id, detail.specimen.title, detail.source);
  });
</script>
```

| Interface | Contract |
| --- | --- |
| `specimens` | Array of records with required `id` and `title`; optional `description`, `image`, and `alt`. Use relative or HTTP(S) artwork URLs. |
| `selectedId` | Read or set which record is selected from the host. |
| `value` | Frozen selected record, or `null` when no record is selected. |
| `specimenarcchange` | A committed user selection delivers frozen `{id, specimen, source}`; source is `pointer`, `keyboard`, or `button`. |

The component controls browsing and disclosure, not metadata validation for a real collection. Filenames in the example are consumer-provided assets, not files from the demo.

## Input and accessibility

| Method | What to do |
| --- | --- |
| Mouse or touch | Drag the specimen strip to browse. Use **View specimen** when you want the object label and full description. |
| Keyboard, switch, or button navigation | Focus **Specimen strip** and use Left/Right, Home, or End. You can also activate **Previous specimen**, **Next specimen**, and **View specimen** without dragging. |
| Details | Open **Specimen details** for the selected record. Use **Close details** (or Escape) to return without selecting a different record. |
| Reduced motion | Use the same controls and read the same selection. The path through the collection should not depend on decorative movement. |

Keep titles useful even when images are disabled, and describe a meaningful physical trait in alternative text. Avoid putting critical citations or retrieval steps only inside the interaction; document reference routes separately.

## Architecture

```mermaid
flowchart LR
    H["Host: specimen records and initial ID"] --> R["Specimen Arc runtime"]
    P["Drag on specimen strip"] --> T["Transient strip position"]
    T --> S["Commit specimen ID"]
    K["Arrow keys or native navigation"] --> S
    R --> S
    S --> V["Render selected object and label"]
    S --> E["specimenarcchange for user commits"]
    V --> D["View specimen opens local details"]
    D --> V
    E --> H
```

- **Component**: [the browser module](components/specimen-arc/index.js) registers one element and owns its selection and local details.
- **Study**: [the demo](components/specimen-arc/demo.html) supplies the ceramic fixture and demonstrates the controls.
- **Gallery**: [the gallery document](index.html), [styles](studio.css), and [collection plate](art/collection-plate.svg) make the study discoverable. They are not required to use the component.

## Build and verify

```sh
npm ci
npm test
npx playwright install chromium
npm run build
npm run test:browser
npm run serve
```

| Check | Expected |
| --- | --- |
| Previous/Next or Left/Right | Moves selection across the expected records with the correct navigation source. |
| Home/End | Selects the first or last available record. |
| Drag, cancel, and release | Preview is not an extra committed selection; the event describes the actual new selection. |
| Open and close details | The dialog describes the current record and does not change it. |
| Narrow viewport and reduced motion | Labels and buttons remain available. The page does not scroll sideways. |
| Public release | Verify the hosted revision and, if published, the versioned download and clean install separately. |

Use the gallery's **Try Specimen Arc** link to exercise the real entry point, not just an imported helper. Give browser checks the same fixture an end user can inspect.

## Documentation and support

| Need | Where to look |
| --- | --- |
| Install the module or inspect its API | [Specimen Arc component guide](components/specimen-arc/README.md) |
| Browse the ceramic fixture | [Specimen Arc demo](components/specimen-arc/demo.html) |
| Review the typography or visual presentation | [Gallery](index.html) · [Collection artwork](art/collection-plate.svg) |
| Understand state ownership and integration | [Architecture](docs/ARCHITECTURE.md) · [Integration](docs/INTEGRATION.md) |
| Review input and testing | [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md) |
| Understand what runs or loads in the browser | [Privacy](docs/PRIVACY.md) |
| Prepare or verify a release | [Release guide](docs/RELEASE.md) · [Template guide](TEMPLATE.md) |
| Ask for help or propose a change | [Support](SUPPORT.md) · [Contributing](CONTRIBUTING.md) |
| Report a security issue privately | [Security policy](SECURITY.md) |

Include the build revision, viewport, browser, input method, reduced-motion setting, and shortest steps to reproduce. Note whether the problem is with the rendered label, the selection state, or the emitted event.

## License and artwork

The original Specimen Meridian UI code is licensed under the [MIT License](LICENSE). The ceramic collection and field plate were created for this project. The gallery imagery illustrates one fixture and is not required by the component runtime.

Made by [Brajesh Kumar](https://github.com/brajesh31-dev) · `brajesh31` / `brajesh31-dev`
