# Changelog

All notable changes to this project are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.3.0] - 2026-12-12

### Added

- Setting for the clock position: left, center or right in the top bar.

### Fixed

- The settings path now matches the schema id (`shell-clock` instead of
  `shell_clock`). Settings saved with an earlier version are not carried over:
  set the command, interval and centering once more after the update.

## [0.2.0] - 2026-12-12

### Added

- A GitHub release with the zip for every version tag.

### Removed

- **Breaking:** Support for GNOME 42 to 49 and the legacy build. Only the
  maintained GNOME versions 50 and 51 are supported.

## [0.1.0] - 2026-12-08

First release on extensions.gnome.org.

### Added

- Shows the first line of a shell command's output in place of the top bar clock.
- Re-runs the command on every clock tick, plus an optional refresh interval in seconds.
- Option to center the clock between the left and right panel items.
- Preferences for the command, the refresh interval and the centering.
- Support for GNOME 45 to 51, and a legacy build for GNOME 42 to 44.

### Changed

- Fork of Murat Çileli's "Shell Clock", renamed to "Shell Command Clock" with
  the UUID `shell-command-clock@DennisPohlmann`.
- Changes are licensed under GPL-3.0-only. The MIT notice of the original is
  kept in `LICENSE.MIT`.

[0.3.0]: https://github.com/DennisPohlmann/gnome-shell-extension-shell-command-clock/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/DennisPohlmann/gnome-shell-extension-shell-command-clock/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/DennisPohlmann/gnome-shell-extension-shell-command-clock/releases/tag/v0.1.0
