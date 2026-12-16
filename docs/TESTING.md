# Verify Specimen Meridian

Test the real component from the standalone demo, in addition to the gallery route. A Canvas or screenshot that looks like the gallery is not evidence that the published custom element accepts input.

## Contents

- [Run a local preview](#run-a-local-preview)
- [Check the navigation contract](#check-the-navigation-contract)
- [Check requests and presentation](#check-requests-and-presentation)
- [Record evidence by channel](#record-evidence-by-channel)
- [Exercise Exhibit Filter](#exercise-exhibit-filter)
- [Exercise Display Fit Gauge](#exercise-display-fit-gauge)
- [Exercise Accession Timeline](#exercise-accession-timeline)
- [Exercise Object Detail Map](#exercise-object-detail-map)
- [Exercise Loan Window](#exercise-loan-window)
- [Exercise Specimen Compare](#exercise-specimen-compare)
- [Exercise Archive Drawer List](#exercise-archive-drawer-list)
- [Exercise Shelf Pagination](#exercise-shelf-pagination)
- [Exercise Collection Bookmark Tray](#exercise-collection-bookmark-tray)

## Run a local preview

Use the runtime stated by the final checkout. The static review is:

```sh
npm test
npm run build
npm run test:browser
npm run serve -- dist
```

Use the printed loopback address, follow the gallery's Specimen Arc link, and open the component demo directly in a separate tab. Serving the staged output catches missing files that a source-only preview would hide. With installed development tools and a browser already available, local checks do not need a deployed site. If setup is missing, label the tests as unrun instead of treating dependency installation as evidence.

## Check the navigation contract

| Scenario | Input | Assert |
| --- | --- | --- |
| Initial selection | Load and reload the demo in a fresh context | One valid initial specimen, matching caption, and no missing local assets or page errors |
| Traverse in both directions | Use Previous specimen, Next specimen, or Left/Right/Home/End on Specimen strip | The committed specimen, count, and visible state agree; bounds behave as documented |
| Provisional movement | Drag along the rail and inspect the value before accepting | Visual feedback does not masquerade as a committed action |
| Accepted movement | Release a deliberate drag or otherwise accept the documented gesture | Bounded settle ends at the intended specimen and commits once |
| Interrupted movement | Cancel a gesture or interrupt capture where applicable | No stale offset or `specimenarcchange` from a canceled interaction; a subsequent action still works |
| Inspect the selection | Use View specimen, tab in Specimen details, then dismiss with Close details or Escape | Detail title matches the specimen; focus returns to the expected opener |
| Reduced motion | Repeat selection and inspection after enabling reduced motion | The same selected piece, focus destination, and dismissal work without requiring animation |
| Phone-width layout | Repeat at 390 px and use touch where available | Controls and labels stay readable; the page can scroll normally outside the interaction |

Drive browser coverage through native controls and actual pointer paths. Compare focus and selected state directly, rather than waiting an arbitrary time or relying on screenshots. A demo intentionally caps a sequence; test the first and last paths instead of asserting only from the middle.

## Check requests and presentation

- Compare gallery and individual demo requests. Check that expected local media loads and that the module is independent of gallery artwork and routing.
- Check wide and narrow layouts with changing image sizes, page zoom, and text enlargement. Reopen detail after a layout change and check that close remains reachable.
- Record the browser engine/version, viewport, reduced-motion state, and whether touch was emulated or physical. Do not generalize one runner to another engine or a named screen reader without a corresponding result.
- Compare idle and interaction traces if modifying movement. Check that a canceled drag or closed dialog does not keep scheduling unnecessary work.

## Record evidence by channel

Record the exact revision, path, environment, observed state, and check status. Separate local execution, matching hosted SHA, archive bytes, and package registries. A GitHub Pages check does not validate an install command. See [Release verification](RELEASE.md) and [Accessibility](ACCESSIBILITY.md).

## Exercise Exhibit Filter

Run `node scripts/exhibit-filter-browser.mjs` on a staged gallery. Use real keyboard input on a named checkbox, check the preview count without changing the result list, then Apply once. Verify Cancel restores the applied selection, empty results are readable, and a 390px touch interaction works with reduced motion.

## Exercise Display Fit Gauge

On a built gallery, run `node scripts/display-fit-browser.mjs`. The fixture fails as drawn and fits when turned. Check both dimensions, then confirm a canceled change restores prior settings without an event. Test the inclusive zero-remainder case with millimeter inputs and the turn interaction at 390px with reduced motion.

## Exercise Accession Timeline

Run `node scripts/accession-timeline-browser.mjs` after building. Verify keyboard navigation, the literal date range and unknown label, immutable event payloads, previous and next behavior, and the 390px reduced-motion touch route.

## Exercise Object Detail Map

Run `node scripts/object-detail-browser.mjs` after the site build. Activate a callout by keyboard from the index and confirm the note and plate agree. Select a different callout on the plate and check the same note region and immutable event. Repeat with actual narrow touch and reduced motion.

## Exercise Loan Window

Run `node scripts/loan-window-browser.mjs` after building. Check inclusive endpoints and an internal blackout, restoring the latest applied dates on Cancel, keyboard application, and the narrow reduced-motion touch route.

## Exercise Specimen Compare

Run `node scripts/specimen-compare-browser.mjs` after building. Verify that swapping changes both selected IDs together, known equal rows disappear from differences-only mode, and unknown values remain visible. Confirm that repeated records are allowed and the 390px reduced-motion touch route works.

## Exercise Archive Drawer List

Run `node scripts/archive-drawer-browser.mjs` after the build. Verify initial state, a keyboard toggle with retained focus, single mode closing the previous panel, multiple mode retaining multiple rows, an immutable event, and 390px reduced-motion touch.

## Exercise Shelf Pagination

Run `node scripts/shelf-pagination-browser.mjs` after building. Check the first, second and partial last page; verify bounded navigation, a direct jump, only changed events, and zero state for an empty catalogue. Check the 390px reduced-motion touch route.

## Exercise Collection Bookmark Tray

Run `node scripts/bookmark-tray-browser.mjs` after the build. Select items out of catalogue order, check literal selected order, remove and undo, then fill the tray to its capacity. Verify focus and immutable events, and repeat a true touch path at 390px in reduced-motion mode.
