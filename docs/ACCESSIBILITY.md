# Accessibility

The ceramic images explain the collection, but the specimen name, selected position, and detail controls must all work independently of the images, the curve, and motion.

## Contents

- [Equivalent inputs](#equivalent-inputs)
- [Detail dialog and focus](#detail-dialog-and-focus)
- [Motion, layout, and content](#motion-layout-and-content)
- [Check the final context](#check-the-final-context)
- [Keyboard-friendly exhibit filtering](#keyboard-friendly-exhibit-filtering)
- [Read geometry without color](#read-geometry-without-color)
- [Navigate a timeline by event name](#navigate-a-timeline-by-event-name)
- [Read the map without spatial input](#read-the-map-without-spatial-input)
- [Loan dates without reading the calendar plate](#loan-dates-without-reading-the-calendar-plate)
- [Compare specimens with a labeled table](#compare-specimens-with-a-labeled-table)
- [Reach every drawer by keyboard](#reach-every-drawer-by-keyboard)
- [Keep page position readable](#keep-page-position-readable)
- [Read the shortlist without relying on the envelope](#read-the-shortlist-without-relying-on-the-envelope)

## Equivalent inputs

| Task | Expected equivalent | Validate |
| --- | --- | --- |
| Browse adjacent specimens | Activate **Previous specimen** or **Next specimen**, or focus **Specimen strip** and use Left/Right or Home/End | The selected specimen agrees with the visible caption and collection position |
| Reach a specimen without dragging | Use keyboard navigation and activation | The task does not depend on sweeping along the exact arc |
| Inspect a piece | Activate **View specimen** | The selected specimen is the one represented by the detail heading |
| Dismiss detail | Use **Close details** or Escape in **Specimen details** | Focus returns to the source action, or a deliberate fallback if the original opener was removed |
| Continue reading | Use Tab and Shift+Tab | Closed detail does not intercept focus; the surrounding page remains usable |
| Use touch and scroll normally | Use visible buttons as well as direct movement | Nearby vertical scrolling does not get mistaken for selection |

Do not translate pointer effects into extra tab stops. Keep static illustration layers out of the focus order. Use meaningful names for Previous, Next, and the detail action, and ensure the rail's accessible structure represents the real interaction rather than styled shapes.

## Detail dialog and focus

Check focus in the browser, not just position on screen. Opening detail must give focus a meaningful target inside. The active dialog should have an accessible name that corresponds to the visible title, and its content should remain readable if the visitor zooms or the image is unavailable. While a modal detail is active, background controls must not take focus. Dismissal should restore a sensible operating position rather than jump to the top of the page.

Avoid competing announcements. A move in a pressed pointer gesture is provisional and does not need to be spoken at frame rate. The committed specimen and the visible detail should agree. If an embedding page adds its own status, test the pattern with assistive technology rather than speaking the same action twice.

## Motion, layout, and content

Enable reduced motion and exercise the complete task, including opening and closing detail. Check the resulting selection and focus, rather than the trajectory. At narrow widths and enlarged text, ensure that reachable names and controls do not overflow or disappear behind the curvature. Test focus contrast over the final light palette and both the darkest and brightest images. Preserve shape, text, or position cues in addition to color.

Choose image alternative text for what matters in the interaction. For example, describe the unglazed foot when it is the distinguishing feature of the piece being inspected. Avoid repeating the adjacent specimen name word-for-word. Decorative type or background flourishes need not be described again.

## Check the final context

1. With only a keyboard, enter the rail, change the selected specimen twice, open detail, dismiss it, and continue through the page.
2. Repeat with touch or clearly labeled emulation, including a deliberately abandoned input and an ordinary page scroll nearby.
3. Test at narrow widths, 200% zoom, and reduced motion. Where available, use forced-colors emulation and check visible focus.
4. Run a manual pass in a named screen reader and browser combination before claiming that combination. Record spoken names, focus order, and whether details announce only as intended.

Automated assertions and emulated touch do not prove real device or screen reader behavior. Record the exact checks you performed using [Testing](TESTING.md).

## Keyboard-friendly exhibit filtering

Native fieldsets identify the Material and Finish groups; each option is a named checkbox. Use Tab and Space to move and toggle. The preview count is separate from committed results. The applied result and empty state are labeled in text, not only by the art or colored chits. Clear all changes the draft; Apply is a separate button. With reduced motion, the same controls and result state remain available.

## Read geometry without color

Native numeric inputs state the dimension and unit. The turn control updates a text comparison and diagram together. Use the numeric remainder or the stated fit result instead of relying on the outline color. Keyboard and touch can use the same turn, Apply, and Cancel controls, and reduced motion still shows the full geometry.

## Navigate a timeline by event name

The events are native buttons in a reading order. Use arrows or Home and End while one event is focused, or use Previous and Next. The selected event and its full date label are available in text and the detail region. Under reduced motion the note still updates without a slide animation.

## Read the map without spatial input

Reach every callout from the visible named index; precisely targeting the illustration is optional. The text uses the same name and note as the spatial marker. Active state is described by native button state and visible styling. Under reduced motion the active visual and note still update without an animated reveal.

## Loan dates without reading the calendar plate

The labeled Start date and End date fields work independently of the illustrated date rail. A named status reports the valid count or the constraint that makes the draft invalid. The Apply and Cancel buttons have separate purposes. The date count and error text carry information even when color or animation is unavailable.

## Compare specimens with a labeled table

Choose either record through a labeled native select, then read the Specimen characteristics table. The caption and row labels make the comparison understandable without the artwork. The differences-only checkbox keeps unknown rows available. Swap is a separate action that remains focusable. Reduced motion changes the selected tiles without a transition.

## Reach every drawer by keyboard

Each drawer uses a named native button and exposes its expanded state and the controlled panel. Tab goes among the buttons, and Space or Enter toggles a drawer. Opening text does not require interpreting the folded paper art. Reduced motion keeps the same expanded state and readable panel without the reveal.

## Keep page position readable

Previous and Next are native buttons, and Go to page is a labeled native selector. The page ticket and status report the actual visible interval and total. The list remains readable under reduced motion and does not rely on a changing card animation to communicate page movement.

## Read the shortlist without relying on the envelope

Native buttons state the item and whether it can be added or removed. The available catalogue and the current shortlist have separate labels. The capacity and undo behavior are stated in text. Reduced motion retains the same order and state without the paper insertion effect.
