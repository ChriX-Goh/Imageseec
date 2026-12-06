# Changelog

## 2.0

Chrome manifest version `2.0.2`. Display version `2.0`. Changes since 1.5.2:

- Added a side-by-side comparison view with one- or two-image stepping, a draggable divider, a per-pane lock and synchronized zoom and panning.
- Added a masonry overview with vertical and horizontal scrolling, adjustable thumbnail size, layout controls and thumbnail prefetching independent of the full-size image cache.
- Extended gallery discovery to retain ordered placeholders and previously discovered images when a lazy-loaded list replaces its nodes. Scanning follows the active document or nested scroll container and restores source scroll positions after each scan.
- Improved source-position recovery on exit, including a best-effort return to the selected image when the source gallery recycles elements.
- Grouped settings by interaction and unified the five-petal icon across the extension and store artwork. The UI remains available in 11 languages.
- Added visible hover hints and screen-reader shortcut declarations for single/double view, overview, zoom, fullscreen, exit and image navigation.
- Kept the same extension permissions and browser minimum. All executable code is packaged.

The [architecture graph](docs/ARCHITECTURE.md) documents the implementation, and the [verification record](tests/QA.md) records the tested cases and known gaps. Use the [store listings](release/listing/) for localized user-facing release highlights.
