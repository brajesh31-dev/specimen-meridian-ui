# Release verification

Release only the artifact that was checked. Source, static demo, independent package, and starter template have distinct verification requirements and must not be reported as interchangeable.

## Contents

- [Establish the candidate](#establish-the-candidate)
- [Run source and interaction checks](#run-source-and-interaction-checks)
- [Verify the intended channels](#verify-the-intended-channels)
- [Publish the starter ZIP](#publish-the-starter-zip)
- [Recover without rewriting releases](#recover-without-rewriting-releases)

## Establish the candidate

Record the source SHA, component identifier, proposed independent version, and authorized target. Confirm that no unresolved in-scope issues, PRs, dependency findings, or branch cleanup remain. Keep the completed repository on one `main` branch. If a gate is unavailable, report which evidence is missing and do not declare the candidate production ready.

Check that the license in the actual package covers the original code and assets it contains. Retain separate legally required notices if any are added later. The application package should contain only the independent entry point, supporting declared files, usage documentation, and applicable license; standalone gallery art or tests should not be silently bundled.

## Run source and interaction checks

Run the declared unit and browser suites, documentation link check, and staged build. Serve the actual build independently to check resources. Use [Testing](TESTING.md) to verify committed navigation, bounded motion, Escape/cancellation, keyboard parity, and dialog restoration. Verify dependency, code, secret, and malware scanning where configured; a passed local run does not replace exact-revision hosted evidence.

Inspect the package file list with `npm pack --dry-run --json` from the component directory when its package manifest exists. Pack the final candidate in a clean output directory. Install the archive into an isolated consumer rather than importing from the source workspace, and exercise a real selection from the imported component. Record the exact artifact integrity values and the source revision associated with them.

## Verify the intended channels

| Channel | Evidence to attach |
| --- | --- |
| Hosted gallery and demo | Matching deployment SHA and live revision marker or equivalent artifact evidence; gallery link, standalone route, current original imagery, and a successful control interaction |
| GitHub Release | Exact version tag, published asset, verified SHA-256, and clean consumer use of the downloaded file |
| GitHub Packages | Exact scope, component, version, and registry location; artifact metadata and isolated installation match the intended candidate |
| Final template | Repository template is enabled only when the relevant project is complete; verify a fresh copy and distinguish template source from any component archive |

Do not present unverified package versions as installable. Add registry and download instructions only after the corresponding target is proven. Do not expose credentials in commands or reports, and do not publish to public npmjs.com as part of this workflow.

## Publish the starter ZIP

Verify that the project has ten independent component releases, that the GitHub repository exposes **Use this template**, and that main is the only branch. The starter workflow checks exact CI and Pages evidence before generating its tracked-source ZIP. It verifies the archive paths and required files, expands the ZIP into a fresh directory, installs the locked dev tools, and runs tests, documentation checks and a static build. Once published, independently fetch the ZIP and digest and verify the initial source revision. This workflow does not publish another package or modify npmjs.com.

## Recover without rewriting releases

Identify the failed revision or artifact and keep evidence for unaffected channels. Fix the smallest reversible cause. If the distributed bytes need to change, prepare a new version rather than moving its old tag or replacing the old archive. A component deploy does not make the whole template ready.
