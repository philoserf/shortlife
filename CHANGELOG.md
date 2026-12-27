# Changelog

## 1.1.3

### Changed

- The repo now has regression tests for saving, loading and resetting a device. `task check` runs them after the formatting check, so a deploy does too.

### Fixed

- When the browser blocks storage, Reset no longer shows the ordinary privacy text as if it had worked. The device still goes blank, but the panel now says that any settings saved earlier were not removed.
- Some damaged saved setups stopped the page as it loaded. Now a saved country that isn't one of the table's own entries falls back to World, and a saved birthday that isn't text opens the programming panel.

Saved devices are kept, and no percentage moves: the storage format and the life-expectancy figures are unchanged.

## 1.1.2

### Changed

- Formatter settings moved from `.prettierrc.json` to `bunfig.toml`. `.prettierignore` is gone, since the one path it listed is no longer used.
- An `.editorconfig` now sets indentation, line endings and trailing whitespace for editors.
- The Cloudflare Worker's compatibility date is now 2026-12-01. Nothing on the page depends on it.

### Fixed

- When the browser refuses to save a device (site data blocked, or storage full), the page no longer says "Settings persist in this browser". The device still runs, but the panel stays open and says that reloading will lose the settings.
- A second error message in the programming panel stays red for its full 2.2 seconds, instead of losing its colour when the first one's time runs out.
- An error's red no longer carries over onto the "Device programmed" message, or onto the privacy text after Reset.

Saved devices are kept, and no percentage moves: the storage format and the life-expectancy figures are unchanged.

## 1.1.1

### Changed

- Formatting now runs on Bun's built-in `bun fmt` instead of Prettier. It reads the same `.prettierrc.json` and `.prettierignore`, and passed every existing file unchanged.
- The release check now takes the version from the newest heading in this file, the only place one is recorded.

Nothing on the page changed: `public/index.html` is identical to 1.1.0's.

## 1.1.0

### Changed

- Life-expectancy figures are re-sourced from the WHO Global Health Observatory's 2023 estimates for all 37 entries. The old table matched no single WHO year. **Every saved device's percentage will move on its next load.** Nigeria moves most: a 40-year-old man goes from 73.4% to 65.1%. Country names are unchanged, so every saved device keeps its country.
- A Content-Security-Policy now enforces "everything stays in your browser": no script on the page can load from or send to another origin. That includes the Cloudflare Web Analytics beacon the hosting zone was injecting, which no longer runs.
- The site moved from `philoserf.github.io/shortlife/` to `shortlife.philoserf.com`, now served by a Cloudflare Worker. The old address now returns 404, and a device saved there can't follow: browser storage belongs to an address, so program the device again at the new one.
- The screen redraws only the digits that changed instead of rebuilding every frame.

### Fixed

- The turned-away face of the device can no longer be reached with the keyboard, and the flip honours reduced-motion settings.
- A browser that blocks site data no longer leaves the page stuck on a blank screen.
- The age line no longer shows "365d" in the last hours before a birthday.
- A stored setup is checked once, the same way on load and on Program, so an unusable one opens the programming panel instead of a broken screen.
