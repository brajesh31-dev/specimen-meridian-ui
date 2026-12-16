# Privacy and integration boundaries

## Contents

- [What this interface represents](#what-this-interface-represents)
- [Host responsibilities](#host-responsibilities)
- [Use safe bug reports](#use-safe-bug-reports)

## What this interface represents

Specimen Arc models a visitor's local navigation and inspection state. The project demo uses original ceramic imagery and demonstration metadata. Inspecting a specimen is not authentication, identity verification, an inventory transaction, or permission to transmit an image elsewhere. The gallery and demo still make ordinary document, script, and asset requests to their host.

Check the actual deployed request list before making a claim about production privacy. Serving an image or loading a module from a different origin can disclose connection metadata to that origin. An offline local demo and a host with additional instrumentation do not have the same data boundary.

## Host responsibilities

| Host behavior | Keep explicit |
| --- | --- |
| Persist navigation | Explain whether selection is temporary, stored locally, or synchronized remotely. |
| Display real collection details | Avoid embedding private accession records, personal identifiers, restricted imagery, or unpublished locations as example content. |
| Use remote assets | Verify permissions and disclose additional destinations where relevant; separate them from the core interaction. |
| Add analytics | Document collection, retention, and purpose independently; do not treat drag coordinates as necessary for the component. |
| React to a DOM event | Treat browser events as UI input, not authenticated authority or a trusted transaction record. |

## Use safe bug reports

Replace real specimen identifiers, titles, and images with a small synthetic example. Provide browser, viewport, route, input, and expected versus actual outcome. Do not paste raw browser exports, credentials, private URLs, or personal documents into a public report. See [Support](../SUPPORT.md) or use [Security](../SECURITY.md) for sensitive matters.
