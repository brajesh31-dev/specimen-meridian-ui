# Loan Window

Choose a local inclusive start and end date for a proposed exhibit loan. The control validates host bounds and blackout days; it does not book, sync with a calendar, or check external availability.

## Contents

- [Installation](#installation)
- [Set up a planning slip](#set-up-a-planning-slip)
- [Dates and validation](#dates-and-validation)
- [State and events](#state-and-events)
- [Testing and limits](#testing-and-limits)

## Installation

Configure authorized access to the scoped GitHub Packages registry without storing credentials in tracked files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/loan-window
```

Use a bundler or import map for a package-name import. For a build-free browser app, serve the released standalone `index.js` and import it relatively.

## Set up a planning slip

```html
<sm-loan-window id="loan"></sm-loan-window>
<script type="module">
  import '@brajesh31-dev/loan-window';
  const loan = document.querySelector('#loan');
  loan.bounds = { min: '2026-08-01', max: '2026-08-31' };
  loan.blackouts = ['2026-08-13', '2026-08-24'];
  loan.range = { start: '2026-08-04', end: '2026-08-07' };
  loan.addEventListener('loanwindowchange', ({ detail }) => {
    console.log(detail.start, detail.end, detail.days);
  });
</script>
```

## Dates and validation

Use native **Start date** and **End date** inputs. Their display format follows browser locale; the public values are strict zero-padded ISO civil strings `YYYY-MM-DD` in the proleptic Gregorian calendar, from years 0001 through 9999. No time-of-day, time zone, local Date constructor or UTC conversion is used.

Both endpoints count. A same-day loan is one calendar day. Reversed ranges and dates outside inclusive host bounds are invalid. A blackout anywhere in the proposed range, including endpoints, prevents Apply. A blocked draft can appear on the paper rail, marked as a conflict, without becoming the applied window. The status states the first crossed blackout. **Cancel preview** or Escape inside the component restores the last applied window, or clears the fields if none exists.

The rail maps dates to equal-width days across the host interval; vertical blackout ticks indicate excluded days. The preview band never runs continuously and reduced motion removes its transition. Exact dates and warnings are always available as text.

## State and events

| API | Meaning |
|---|---|
| `bounds` | Host min/max civil dates. Invalid or reversed bounds fall back to the demo interval. Replacing bounds discards the draft; an invalid current applied window is cleared. |
| `blackouts` | Frozen unique, sorted date list. Invalid input is ignored and dates outside bounds have no matching effect. Replacing blackouts drops the draft and clears applied state if newly invalid. |
| `range` | Host-written applied `{ start, end }` or `null`; invalid input clears both draft and applied state. |
| `value` | Frozen applied `{ start, end, days }`, or `null`. |
| `preview` | Frozen `{ valid, reason, start, end, days }`. Invalid windows have `days: null`; reasons are `missing`, `invalid-date`, `reversed`, `out-of-bounds`, or `blackout`. |
| `loanwindowchange` | Frozen bubbling and composed applied snapshot on changed valid Apply. Host assignments and Cancel do not dispatch. |

## Testing and limits

The first 64 blackout entries are considered. The component draws no dates beyond configured bounds and never writes to any service. Pure helpers `civilDay`, `normalizeLoanBounds`, `normalizeLoanBlackouts` and `validateLoanWindow` work without browser globals. Run `node --test components/loan-window/test/*.test.js` and serve the demo to verify browser dates, touch and reduced motion.

Original component and illustration are licensed under [MIT](LICENSE).
