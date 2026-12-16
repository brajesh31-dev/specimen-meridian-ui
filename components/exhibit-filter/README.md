# Exhibit Filter

Use grouped curator tags to narrow a small local collection. The accession tray tracks draft selections and a preview count. The results change only after Apply.

## Contents

- [Install](#install)
- [Supply facets and records](#supply-facets-and-records)
- [Selection and matching](#selection-and-matching)
- [State and event](#state-and-event)
- [Limits and testing](#limits-and-testing)

## Install

Configure authorized access for GitHub Packages. Keep registry credentials outside tracked source files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/exhibit-filter
```

Bundle the bare import or resolve it through an import map. For a static page, serve the released standalone `index.js` and load it as a relative module.

## Supply facets and records

```html
<sm-exhibit-filter id="collection"></sm-exhibit-filter>
<script type="module">
  import '@brajesh31-dev/exhibit-filter';
  const filter = document.querySelector('#collection');
  filter.facets = [
    { id: 'material', label: 'Material', options: [
      { id: 'porcelain', label: 'Porcelain' }, { id: 'stoneware', label: 'Stoneware' }
    ] },
    { id: 'finish', label: 'Finish', options: [{ id: 'glazed', label: 'Glazed' }] }
  ];
  filter.records = [
    { id: 'tide-bowl', title: 'Tide bowl', tags: ['porcelain', 'glazed'], note: 'Glazed rim.' },
    { id: 'weight', title: 'Kiln weight', tags: ['stoneware'] }
  ];
  filter.addEventListener('exhibitfilterchange', ({ detail }) => {
    console.log(detail.selection, detail.results.map(record => record.id));
  });
</script>
```

Use IDs that remain stable even when text labels are translated. Tag IDs are globally unique across facets. Records use those same tag IDs to express membership. The group and tag names are literal text, not HTML.

## Selection and matching

Native grouped checkboxes allow multiple picks. Within a facet any selected tag may match (OR), while every selected facet must match (AND). For example, Porcelain + Stoneware + Glazed retrieves a Glazed exhibit in either material. With no tags, all source records are shown in source order.

**Apply filters** replaces the displayed collection with the draft matches. **Clear all** clears only the draft; Apply is still required to clear the displayed filters. **Cancel preview** or Escape while inside the component restores the applied choices. The result count changes while drafting, but display cards stay on the committed selection. Zero matches produce a text message in the results region.

Use the native controls with Tab, Space, Enter and touch. The chips in the slot are supplementary visuals rather than additional controls. They briefly settle when inserted, and reduced motion disables that effect. No animation runs between interactions.

## State and event

| API | Meaning |
|---|---|
| `facets` | Source groups and options; setting preserves still-valid applied IDs and clears any draft. |
| `records` | Source exhibit records; setting refreshes counts and committed display. |
| `selection` | Frozen applied IDs. Host assignment validates IDs, applies immediately and clears draft without dispatch. |
| `value` / `preview` | Frozen snapshots `{ selection, results }` for the applied and draft filters. Arrays, records and their tag arrays are frozen. |
| `exhibitfilterchange` | Frozen, bubbling and composed event carrying the newly applied snapshot on changed Apply only. |

## Limits and testing

The first eight input facets, 12 options per group, and 80 exhibit records are considered. Per-record tags are bounded to the first 36 entries. Option and record IDs retain their first valid occurrence. Records may include unknown tags; those tags have no matching effect and are not shown as applied labels. Empty facets or records can be assigned explicitly. The module does not fetch, store, or upload collection data.

Pure helpers `normalizeExhibitFacets`, `normalizeExhibitRecords`, `normalizeExhibitSelection`, and `matchExhibitRecords` are available without a DOM. Run `node --test components/exhibit-filter/test/*.test.js` and serve the demo to inspect draft logic, keyboard and touch operation, and the reduced-motion alternative.

Original material is licensed under [MIT](LICENSE).
