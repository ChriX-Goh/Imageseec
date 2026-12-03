# Publication review

Imageseec publishes source and the architecture graph in its canonical GitHub repository. Public release files exclude historical development backups and personal workstation documentation.

Current beta delivery is governed by [the release workflow](RELEASE.md): GitHub test-source updates are allowed; Chrome Web Store upload, review submission and publication require owner acceptance of the exact build and explicit submission authorization.

- Replaced local installation paths with relative instructions.
- Removed workstation-specific dependency paths from the optional icon builder.
- Replaced historical private-gallery counts and operator/tool logs with a generic verification record.
- Kept historical originals locally in ignored directories; they are not staged or included in runtime ZIPs.
- Excluded generated development screenshots, archives, signing keys, environment files and local dependencies through `.gitignore`.
- Runtime code contains no developer credentials. Gallery URLs and signed-link tokens are processed dynamically; no captured account URLs are required in fixtures.
- The extension icons and store graphics use the same five-petal camera mark. Store screenshots use synthetic artwork.
- Git commit author metadata should use a project name and a GitHub no-reply email, not the workstation's personal email configuration.
- `node tests/public-audit.cjs` checks the exact tracked file set for common local paths, credential formats and excluded artifacts. This is a bounded check, not a guarantee against every possible secret format.

The public repository owner and repository URL necessarily identify the chosen GitHub account. Redaction of local files does not anonymize ownership of a GitHub repository.
