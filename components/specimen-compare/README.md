# Specimen Compare

Compare two local catalogue records in side-by-side trays and a semantic characteristics table. Missing characteristics remain unknown, not inferred from the silhouettes.

## Contents

- [Installation](#installation)
- [Supply comparison records](#supply-comparison-records)
- [Read and change the comparison](#read-and-change-the-comparison)
- [State and events](#state-and-events)
- [Limits and testing](#limits-and-testing)

## Installation

Configure authorized scoped GitHub Packages access without storing credentials in tracked files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/specimen-compare
```

Resolve the package name through a bundler or import map. For a static page, host the standalone released `index.js` alongside the page and load it relatively.

## Supply comparison records

```html
<sm-specimen-compare id="pair"></sm-specimen-compare>
<script type="module">
  import '@brajesh31-dev/specimen-compare';
  const pair = document.querySelector('#pair');
  pair.specimens = [
    { id: 'mist', title: 'Mist cup', material: 'Porcelain', finish: 'Matte',
      origin: 'Kiln A', heightMm: 80, form: 'cup' },
    { id: 'reed', title: 'Reed dish', material: 'Stoneware', finish: 'Glazed',
      heightMm: 36, form: 'dish' }
  ];
  pair.addEventListener('specimencomparechange', ({ detail }) => {
    console.log(detail.action, detail.left?.id, detail.right?.id);
  });
</script>
```

Every supplied record needs a stable ID and title. The optional fields `material`, `finish`, `origin`, and `heightMm` are the only comparison facts. The optional visual form is one of `cup`, `dish`, or `flask`; unset form draws an empty reference tray, not a guessed silhouette. The original illustrations are stylized, not scaled or scanned.

## Read and change the comparison

Use the native **Left specimen** and **Right specimen** selectors to choose locally. **Swap specimens** reverses the pair. Comparing the same specimen is allowed and explicitly identified in the status; swapping identical selections is a no-op. The row- and column-headed table classifies each field as **Same**, **Different**, or **Unknown**. A field is unknown whenever either side lacks it, even when both sides do. Text is compared literally after trimming; differing spellings and capitalization are not reconciled. Heights are displayed in millimeters.

**Show differences only** hides matching rows but keeps unknown rows visible for review. If no rows remain, an explicit text message replaces the result. The trays briefly settle only on a changed specimen selection and stay still on reduced-motion devices. The controlled state remains entirely local and has no Apply step.

## State and events

| API | Meaning |
|---|---|
| `specimens` | Source records. Getter returns copies. Setting retains valid selections, otherwise chooses the first available left and first distinct right, falling back to the same record if necessary. |
| `leftId`, `rightId` | Selected stable IDs, or `null` on empty data. Setting a known ID is accepted without an event. |
| `differencesOnly` | Whether matching rows are hidden. |
| `value` | Frozen `{ left, right, rows, differencesOnly }` including all comparison rows. Rows and selected records are frozen. |
| `specimencomparechange` | Frozen bubbling, composed snapshot extended with `action: 'left' | 'right' | 'swap' | 'filter'` when the corresponding user action changes state. |

## Limits and testing

The first 36 source entries are considered; invalid entries and later duplicate IDs are ignored. Heights must be positive finite millimeters up to 10,000. Missing or invalid facts remain unknown, and labels render as plain text. No remote art, upload, storage, or external request is required.

Use the browser-independent `normalizeCompareSpecimens` and `compareSpecimenCharacteristics` helpers in tests or integration code. Run `node --test components/specimen-compare/test/*.test.js` and serve the demo to inspect keyboard/touch and reduced motion.

Original component and artwork use the [MIT License](LICENSE).
