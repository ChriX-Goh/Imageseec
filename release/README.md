# Imageseec store submission files

- `listing/`: Localized titles, summaries and full descriptions for all 11 supported locales. Each description includes the product introduction, latest user-visible changes and quick-start instructions. See [the field map](../docs/STORE-LISTING.md).
- `assets/`: store icon, optional promotional art and desktop product screenshots. The current 2.0.2 artwork is `promo-small-v4-440x280.jpg` and `promo-marquee-v4-1400x560.jpg`. These combine a real English image-search page capture with newly generated wallpaper images, an original generic gallery mark, and a real Imageseec viewer capture. The browser URL and image-source captions are excluded. The separate product screenshots must come from the final 2.0 build and use generated or author-owned imagery.
- `reviewer-instructions.txt`: account-free feature review steps.
- `web/privacy.html`: generated mirror of the canonical policy in the repository root, `PRIVACY.md`.
- `../dist/Imageseec-v2.0.zip`: local release package generated from the runtime allowlist. See [the build record](../docs/BUILDS.md).

The 20-site compatibility matrix and its evidence stay outside the public repository and these listing files. Do not include site identities, private image URLs, login states or account details in screenshots or store copy.

Build the ZIP with `python tests/package.py`. GitHub may receive clearly marked test builds. Do not upload, submit for review or publish on the Chrome Web Store before the owner has accepted the exact build and explicitly authorized submission. The eventual store package and GitHub source must use the same verified revision.
