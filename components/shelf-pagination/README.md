# Shelf Pagination

View a bounded list of local catalogue records in readable pages with exact record intervals. The component neither fetches more records nor invents a count for unseen items.

## Contents

- [Installation](#installation)
- [Populate a shelf](#populate-a-shelf)
- [Use pagination controls](#use-pagination-controls)
- [State and events](#state-and-events)
- [Limits and verification](#limits-and-verification)

## Installation

Configure authorized scoped registry access outside tracked project files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/shelf-pagination
```

Use a bundler or an import map for a bare import. For build-free browser use, download the released standalone `index.js`, serve it beside your page and import it relatively.

## Populate a shelf

```html
<sm-shelf-pagination id="shelf"></sm-shelf-pagination>
<script type="module">
  import '@brajesh31-dev/shelf-pagination';
  const shelf = document.querySelector('#shelf');
  shelf.records = [
    { id: 'tide', title: 'Tide cup', code: 'S-001', note: 'Narrow blue rim.' },
    { id: 'index', title: 'Index shard', code: 'S-003' }
  ];
  shelf.pageSize = 1;
  shelf.page = 1;
  shelf.addEventListener('shelfpaginationchange', ({ detail }) => {
    console.log(detail.page, detail.start, detail.end);
  });
</script>
```

Supply stable IDs and literal record text. Optional code and note are omitted when absent rather than replaced with guessed metadata.

## Use pagination controls

Use **Previous page**, **Next page**, or the native **Go to page** selector. The buttons expose an unavailable state at their respective bounds. The current interval and exact page count are displayed and announced. When a page changes, focus stays on the initiating control, and the set of cards briefly settles; reduced motion removes the animation. An empty collection has zero pages and a visible empty message.

## State and events

| API | Meaning |
|---|---|
| `records` | Ordered local source records; setting a shorter list clamps the current page. Getter returns copies. |
| `pageSize` | Whole records per page, from 1 to 12; defaults to 3. A new size clamps the current page number, not the earlier first item's position. |
| `page` | One-based current page (zero with no records). Assigning an out-of-range value clamps it. |
| `value` | Frozen `{ page, pageSize, pageCount, total, start, end, records }` snapshot. Start/end are inclusive 1-based intervals (zero when empty), and records are a frozen array of frozen page items. |
| `shelfpaginationchange` | Frozen, bubbling, composed snapshot with `source: 'previous' | 'next' | 'jump'` after changed user navigation only. |

Host property assignments and boundary attempts do not dispatch a page change. No parameters are persisted or passed to an external service.

## Limits and verification

The first 144 records are considered and later duplicate IDs skipped. Plain text titles and notes stay literal. The module does not fetch, persist, or synchronize the catalogue. Pure `normalizeShelfRecords` and `paginateShelfRecords` helpers work without a browser. Run `node --test components/shelf-pagination/test/*.test.js` and serve the demo to check native controls, exact bounds, partial pages, and reduced motion.

Original component and artwork are licensed under [MIT](LICENSE).
