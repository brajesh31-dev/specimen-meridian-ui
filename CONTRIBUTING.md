# Contributing to Specimen Meridian UI

Review the component as a tool for looking closely at a collection, not as a visual effect in isolation. An improved interaction should make it easier to reach, understand, or inspect a specimen.

## Contents

- [Preview locally](#preview-locally)
- [Scope your change](#scope-your-change)
- [Report the evidence](#report-the-evidence)
- [Separate contribution and publication](#separate-contribution-and-publication)

## Preview locally

Use the runtime and locked tooling declared by the checkout. Run `npm run serve` to open the printed loopback URL, then follow the gallery to the standalone Specimen Arc demo. For staged review, run `npm run build` and `npm run serve -- dist`. Use the [testing guide](docs/TESTING.md) for automated and manual checks.

## Scope your change

| Change | Include |
| --- | --- |
| Navigation or state | Expected selected specimen, accepted and canceled input, bounds, and keyboard parity |
| Motion or dialog | Normal and reduced-motion outcomes, reachable dismissal, and focus restoration |
| Artwork or styling | Original or properly licensed input, meaningful alt text, and readable controls at narrow widths |
| Docs or packaging | Exact paths and reproducible commands; distinct local, deployed, and registry results |
| A new component | A user task distinct from the current rail, independent runtime, its own example artwork, and a meaningful behavior test |

Make one meaningful file change per commit, preserving the original project's license and required notices. Avoid unrelated refactors or placeholder files. Describe user-facing effects before implementation detail.

## Report the evidence

Include the route, source revision, expected and observed behavior, engine/version, viewport, and input method. Compare committed states, event count, and focus, not just screenshots. Say whether touch was emulated and whether an assistive-technology combination was actually tested. See [Accessibility](docs/ACCESSIBILITY.md) and the [architecture model](docs/ARCHITECTURE.md).

Do not put confidential accession records, private URLs, copyrighted source assets without permission, or account secrets in issues or commits.

## Separate contribution and publication

Source contribution does not authorize distribution. A local fix or passing test does not change an existing tag. Apply [Release verification](docs/RELEASE.md) before any publication and label missing evidence explicitly.
