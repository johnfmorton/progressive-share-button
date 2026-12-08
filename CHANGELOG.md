# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] - 2026-12-08

### Added

- Doc comments on every exported symbol and a module doc, so the JSR docs page describes the API
- `.github/workflows/jsr-publish.yaml` publishes to JSR from GitHub Actions when a release is published, giving the package a provenance attestation

### Changed

- `jsr.json` now ships only the source, README, LICENSE and README image, instead of every file not ignored by git

### Fixed

- Typo in the package description ("componet", "a OS-native"), shown on npm and in the `dist/` file banners

## [1.1.0] - 2026-12-08

### Added

- `label` attribute sets the button's accessible name (default `Share`), for translation or a more specific name like `Share this article`; it isn't shown on screen, and text slotted into the component still takes its place
- A default `:focus-visible` outline on the button, since `all: unset` had removed the browser's own; pages can restyle it with `::part(shareButton):focus-visible`

### Fixed

- Screen readers announced the button as "Share icon" plus the icon's description, such as "Share iconSquare with upward arrow"; the icons are now hidden from assistive tech and the button is named "Share"

## [1.0.7] - 2026-10-27

### Changed

- Built with Vite 8; the bundled `dist/` files are smaller only because of formatting, and the component itself is unchanged
- Renamed `vite.config.js` and `vite.demo.config.js` to `.mjs` so Vite loads them as ES modules, which clears Vite 8's config-loader deprecation warning
- Updated dev dependencies (postcss, browserslist, vite, source-map-js)

### Security

- Overrode `@tailwindcss/typography`'s pinned `postcss-selector-parser` to `^6.1.5` to resolve GHSA-rj75-hqrm-r3gf (dev-only, affects the demo build)

## [1.0.6] - 2026-06-06

### Fixed

- Added `"types"` entry to the `"."` subpath in `package.json` `"exports"` so consumers using `moduleResolution: "bundler"` or `"node16"+` can resolve the shipped `.d.ts` instead of falling back to `any`

## [1.0.5] - 2026-02-27

### Fixed

- Guard `customElements.define()` with `customElements.get()` to prevent `NotSupportedError` when the module is loaded more than once (bundler duplication, HMR, multiple script tags, etc.)

## [1.0.4] - 2026-01-16

### Fixed

- Fixed wrong event type for fail event (was using `ProgressiveShareSuccessEvent` instead of `ProgressiveShareFailEvent`)
- Fixed typo in console message (`<progressive-share-success />` → `<progressive-share-button>`)
- Fixed boolean comparison (`debug == 1` → `debug`)
- Added missing type annotation to `_whichIcon` parameter
- Fixed memory leak by adding `disconnectedCallback()` to remove click event listener
- Fixed typo in comment ("encure" → "ensure")
- Removed stray semicolon
- Removed empty `:host(:hover)` CSS rule
- Fixed redundant optional chaining in `_getBoolean`
- Fixed inconsistent indentation throughout file

## [1.0.3] - 2023-11-17

## Added

- Added documentation for using the Progressive Share Button with the unpkg CDN.

## [1.0.2] - 2023-11-17

## Added

- A new attribute has been added to the component called `os`. This option allows you to force the button to use a specific operating system icon. The default is `auto` which will use the operating system of the device that the button is being displayed on. The other options are `ios`, `android`, and `windows`. Setting this option is useful during development when combined with the `debug` option to force the button to use a specific icon set regardless of the device the button is being viewed on. For production, leaving it unset or set to `auto` will provide the best user experience for end users.

### Fixed

- The share icons between iOS, Android and Windows had different line widths. The icons have been remade to have the same line widths to provide a more consistent look across platforms.
- Fixed a typo in a console log message.

## [1.0.1] - 2023-04-10

### Fixed

- There are no code changes to this version, but the documentation now correctly shows the correct import statement for the module. The previous version had the incorrect import statement showing the module having a default export, but it does not. The import statement should be `import { ProgressiveShareButton } from 'progressive-share-button';`.
- Fixed the dates in this changelog. I had 2021 instead of 2023. I'm not sure how I missed that!


## [1.0.0] - 2023-03-04

- Initial release of 1.0.0.

## [1.0.0-alpha.11] - 2023-03-01

### Fixed

- Fixed: Previous solution didn't fix build system issue. Switched the build script to use `tsc` instead of `vite` to build the package.

## [1.0.0-alpha.10] - 2023-03-01

### Fixed

- Fixed: The build system didn't include the @types directory in the published package. This has been fixed.

## [1.0.0-alpha.9] - 2023-03-01

### Added

- Added typescript types for the `ProgressiveShareButton` class and default function.

### Changed

- Changed: (breaking change) the import statement no longer initialized the web component on import. On some builds using typescript, the button would not be initialized without using the imported function. Now, after import, you must call the init function to initialize the web component, like `ProgressButton.init()`.
- Changed: (breaking change) the `ProgressiveShareButtonElement` class is now exported as `ProgressiveShareButtonClass`.

### Fixed

- Fixed: The demo page has some incorrect class names in the example code. These have been corrected.

## [1.0.0-alpha.8] - 2023-02-27

### Changed

- Turned off minification for production builds because module will be ultimately be bundled with the application using the module and minification will be handled by the application's build process.

## [1.0.0-alpha.7] - 2023-02-27

### Added

- Added `CHANGELOG.md` file. Sorry for the delay on this one, if you've been watching this as it has gone through development. I'll try to keep this up to date from now on. We're still in an alpha state, so breaking changes will still happen, but I will document them here.

### Changed

- Changed: (breaking change) the import statement now initialized the web component without needing to call the imported function.
