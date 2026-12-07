# Chrome Web Store listing

English is the default locale. The listing has [11 localized versions](../release/listing/).

| Purpose | Source | Where it appears |
| --- | --- | --- |
| Name and short description | `extName` / `extDescription` in `_locales/<locale>/messages.json` | Package metadata. `release/prepare.cjs` exports corresponding title and summary text. |
| Product introduction | Opening paragraph of `release/listing/<locale>-description.txt` | Detailed description in the Store Listing tab. |
| What's new | Version highlights in the localized description | A heading within the detailed description. Keep the latest release's user-visible changes here. |
| Quick start | Short usage steps in the localized description | A heading within the detailed description. Keep the essential controls for first-time users here. |
| Technical release history | [GitHub changelog](../CHANGELOG.md) | GitHub Releases and repository documentation. |
| Review instructions and disclosures | [Reviewer instructions](../release/reviewer-instructions.txt) and the following justifications | Reviewer and Privacy practices fields. |

Google describes update logs as part of the [detailed description](https://developer.chrome.com/docs/webstore/cws-dashboard-listing#product-details). Open the intended locale before updating its text.

## Single purpose

Allow users to view webpage images in an interactive image viewer and navigate related images already present in the same document.

## Permission justifications

| Permission | Review explanation |
| --- | --- |
| contextMenus | Exposes the viewer action for a native image or for a supported image detected under the pointer. |
| activeTab | Grants temporary document access following the image context-menu action where Chrome permits it, including sites outside persistent host grants. |
| scripting | Injects packaged viewer modules into the tab and frame from which the user opened an image. |
| storage | Stores user preferences locally and keeps short-lived single-image fallback sessions in extension session storage. |
| HTTP/HTTPS hosts | Runs the lightweight Ctrl-click listener on matching webpages. Gallery discovery and image preloading begin only after the user opens a viewer. All-site coverage is necessary for the requested anywhere-on-webpages shortcut. |

Remote executable code: **No**. All extension code is packaged. Website image responses are image content, not executable extension code.

Data disclosures must be completed against the final audited package, consistently with `PRIVACY.md`. Do not automatically equate local webpage processing with an absence of all data access. Explain local image-URL processing and the requests to original image hosts accurately.

## Screenshots

The current desktop set has four 1280 × 800 JPEG images captured from the unpacked 2.0.2 extension: single-image view, side-by-side comparison, masonry overview, and settings. The promotional tiles pair the real extension UI with an original generic gallery and generated images of varied proportions. They contain no site URL or third-party identity. A scrolled overview capture was omitted because its floating toolbar overlapped content.
