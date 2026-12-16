# Security

## Contents

- [Report privately](#report-privately)
- [Scope and trust boundaries](#scope-and-trust-boundaries)
- [Verify remediation](#verify-remediation)

## Report privately

Use GitHub private vulnerability reporting if enabled. If it is not available, ask the maintainer for a private route without including vulnerability details in public. Never attach a credential, real restricted artwork, private inventory records, or a confidential URL to a public issue. Include affected component and version or source revision, browser, minimal reproduction using sample content, and observed security impact.

## Scope and trust boundaries

Specimen Arc is a browsing control. A selected record or opened detail is not an authorization check or a proof that a person viewed restricted content. If your host loads images or specimen metadata from external locations, enforce access controls on the server and treat all supplied text and URLs as untrusted input. Keep demonstrations free of active third-party dependencies or secrets.

Use [Privacy](docs/PRIVACY.md) for the differences between component behavior and host data handling. Do not test repositories, websites, or accounts without permission.

## Verify remediation

Tie code, dependency, secret, and malware checks to the intended source revision where configured. Check artifacts and staging independently for unintended files. If a credential has leaked, revoke and replace it at its issuer rather than relying on a commit alone. Follow [Release verification](docs/RELEASE.md) when publishing a correction, including a distinct version if published artifact bytes need to change.
