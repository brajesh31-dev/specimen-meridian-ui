# Start an independent collection

The Specimen Meridian starter contains ten browser-native component studies, their original artwork, accessibility contracts, test examples, and deployment checks. Use it to build your own collection. If you only need one control, install that specific package or download its standalone JavaScript module instead of copying the entire starter.

## Contents

- [Choose the starting artifact](#choose-the-starting-artifact)
- [Build and preview the collection](#build-and-preview-the-collection)
- [Replace identity and assets](#replace-identity-and-assets)
- [Verify the new project](#verify-the-new-project)

## Choose the starting artifact

| Route | When it is a good fit | What you get |
| --- | --- | --- |
| Use this template | A new independently named GitHub repository | The tracked development and documentation files, with a separate Git history. |
| Versioned starter ZIP | A reproducible workshop or offline project | One source revision and a SHA-256 file that can be checked before extracting. |
| One component package | One interaction integrated into an existing product | Its JavaScript, declarations, README, license, and manifest rather than the whole exhibition. |

Use [GitHub's template instructions](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) when starting on GitHub. Choose the default branch. Starting from this project does not let anyone publish to the original account or GitHub packages scope. Use your own URL, package scope, hosting setup and repository credentials.

## Build and preview the collection

Follow the Node version in `.node-version`. Run:

```sh
npm ci --ignore-scripts
npm test
node scripts/verify-doc-links.mjs
npm run build
npm run serve -- dist
```

Open the loopback address shown in the terminal. A standard HTTP server gives JavaScript modules the expected origin and content type. Test the built output rather than assuming that a source-only preview exercised the same asset paths. The `revision.txt` marker helps identify the revision actually deployed.

## Replace identity and assets

1. Replace the title, owner links, custom-element prefix if needed, canonical URLs, page metadata, image references, descriptive alternative text, sitemap and package names. Search for the existing owner and slug again before pushing.
2. Review Actions conditions and permissions. Do not copy unrelated package publication jobs to a new ownership scope or place credentials in any starter file. Use a separate own-brand release tag.
3. Keep the MIT copyright and any required notices for existing redistributable material. Add original media suitable for the new subject and track its license. Make demo fixtures safe to share.
4. Keep accessible names, keyboard and touch paths, focus return, local-vs-applied boundaries, and reduced-motion outcomes when adapting an interaction.
5. Make the gallery and standalone components independent. Ship only runtime assets that the package actually needs; large or application-specific pictures can stay with the demo.

## Verify the new project

The source includes browser suites for gallery routes, selection, file downloads or copy shortcuts where applicable, and narrow touch UI. Run the relevant tests from [Testing](docs/TESTING.md), and confirm the hosted page under the actual public path. Before offering a reusable download, inspect the real file list, verify the archive digest, and install from a clean consumer directory. Use [Release verification](docs/RELEASE.md) to distinguish the live gallery, component packages and starter version.

An interaction fixture is not a record of real provenance, a manufacturing tolerance guarantee, or a loan booking. The component libraries keep these decisions in the host.
