# Create an independent starter

Use this guide to prepare a new implementation from the source. It does not imply that a hosted template setting or versioned template archive has already been verified.

## Contents

- [Choose the starting artifact](#choose-the-starting-artifact)
- [Replace identity and assets](#replace-identity-and-assets)
- [Verify the new project](#verify-the-new-project)

## Choose the starting artifact

A source copy includes the structure for development, gallery review, and tests. A consumer package, if separately published, contains only its installable runtime boundary. A final repository template or versioned snapshot can be used once that distinct channel has been verified. None of these gives permission to publish under the original package scope.

## Replace identity and assets

Change names, custom element prefix where needed, URLs, canonical metadata, project art, and release identities together. Audit workflows for hard-coded repository names or registry destinations. Preserve the MIT copyright and any required notices on retained files. Choose artwork and a light palette appropriate to the new subject; avoid copying unrelated preview images simply because they already exist.

## Verify the new project

Run the unit, browser, link, and static build checks from your own checkout. Open the gallery and standalone demo from the actual output, then exercise keyboard movement and detail focus. Review source and package files separately for private credentials and unnecessary assets before publishing under your own namespace. Follow [Release verification](docs/RELEASE.md).
