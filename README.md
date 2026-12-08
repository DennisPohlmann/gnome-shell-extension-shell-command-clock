# Shell Command Clock - GNOME Shell Extension

<img src="assets/icon.svg" width="64" height="64" alt="Shell Command Clock icon">

A fork of Murat Çileli's "Shell Clock" extension.

Executes any shell command and display the output in clock area.

## Example Commands

Kernel version:
`uname -r`

Current user:
`whoami`

OpenGL vendor:
`glxinfo | grep -i "opengl vendor" | cut -d: -f 2`

CPU temperature:
`sensors | grep -i "Package id 0" | cut -d: -f2`

## Installation

Supported: GNOME 42 to 44 and 46 to 51, which covers Ubuntu 22.04 (GNOME 42),
24.04 (46), 26.04 (50) and 26.10 (51).

Build both zips from this directory (needs `npm`, `zip` and `glib-compile-schemas`):

```sh
npm run pack
```

Then install the one for your GNOME version (`gnome-shell --version`):

- GNOME 46 to 51:
  `gnome-extensions install --force dist/shell-command-clock@DennisPohlmann.shell-extension.zip`
- GNOME 42 to 44:
  `gnome-extensions install --force dist/shell-command-clock@DennisPohlmann.legacy.shell-extension.zip`

Log out and back in, then run:

`gnome-extensions enable shell-command-clock@DennisPohlmann`

## Credits

This extension heavily based on Stuart Langridge's Clock Override extension: https://github.com/stuartlangridge/gnome-shell-clock-override

## License

Changes by Dennis Pohlmann are licensed under GPL-3.0-only (see `LICENSE`), © Dennis Pohlmann.

Based on Murat Çileli's MIT-licensed original; its notice is kept in `LICENSE.MIT`.
