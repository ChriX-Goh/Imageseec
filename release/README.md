# Imageseec store submission files

- `listing/`: Localized titles, summaries and full descriptions for all 11 supported locales. Each description includes the product introduction, latest user-visible changes and quick-start instructions. See [the field map](../docs/STORE-LISTING.md).
- `assets/`: store icon, promotional art and desktop product screenshots. The current 2.0 artwork is `promo-small-v5-440x280.jpg` and `promo-marquee-v5-1400x560.jpg`, with four 1280 × 800 JPEG screenshots captured from the unpacked 2.0.2 extension: single view, side-by-side comparison, masonry overview and settings. The promo art pairs the real extension UI with an original generic English gallery and generated, varied-ratio images. No third-party site identity, browser URL or source-image attribution is shown.
- `reviewer-instructions.txt`: account-free feature review steps.
- `web/privacy.html`: generated mirror of the canonical policy in the repository root, `PRIVACY.md`.
- `../dist/Imageseec-v2.0.zip`: local release package generated from the runtime allowlist. See [the build record](../docs/BUILDS.md).

The 20-site compatibility matrix and its evidence stay outside the public repository and these listing files. Do not include site identities, private image URLs, login states or account details in screenshots or store copy.

Build the ZIP with `python tests/package.py`. The owner has authorized the Imageseec 2.0 release and refreshed listing content. Keep the store package and GitHub source tied to the same verified revision; report review status accurately and do not claim public availability before approval.
