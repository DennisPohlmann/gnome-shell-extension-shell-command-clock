# Shell Command Clock - GNOME Shell Extension

<img src="assets/icon.svg" width="64" height="64" alt="Shell Command Clock icon">

A fork of Murat Çileli's "Shell Clock" extension.

Executes any shell command and displays the output in the clock area.

## Screenshots

The clock shows the output of `echo "CPU 42°C · $(date +%H:%M)"`:

![Top bar with Shell Command Clock](assets/screenshot.png)

Preferences:

![Shell Command Clock preferences](assets/screenshot-prefs.png)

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

Supported: GNOME 42 to 51, which covers Ubuntu 22.04 (GNOME 42),
24.04 (46), 26.04 (50) and 26.10 (51).

Build both zips from this directory (needs `npm`, `zip` and `glib-compile-schemas`):

```sh
npm run pack
```

Then install the one for your GNOME version (`gnome-shell --version`):

- GNOME 45 to 51:
  `gnome-extensions install --force dist/shell-command-clock@DennisPohlmann.shell-extension.zip`
- GNOME 42 to 44:
  `gnome-extensions install --force dist/shell-command-clock@DennisPohlmann.legacy.shell-extension.zip`

Log out and back in, then run:

`gnome-extensions enable shell-command-clock@DennisPohlmann`

## Release

Pushing a tag `v*` runs `.github/workflows/release.yml`. It builds both zips
and uploads them to extensions.gnome.org with `gnome-extensions upload`. It
needs the secrets `EGO_USERNAME` and `EGO_PASSWORD` of the extensions.gnome.org
account in the repository environment `main`, whose deployment rules must allow
tags `v*`. Each upload accepts the terms of service of
extensions.gnome.org, and every version still goes through the review there.

If the upload fails, do not re-run the job: it would upload the zips that
already arrived a second time. Check on extensions.gnome.org which zip is
already there and upload the missing one by hand.

## Credits

This extension heavily based on Stuart Langridge's Clock Override extension: https://github.com/stuartlangridge/gnome-shell-clock-override

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Security

Please report vulnerabilities privately, see [SECURITY.md](SECURITY.md).

## License

Changes by Dennis Pohlmann are licensed under GPL-3.0-only (see `LICENSE`), © Dennis Pohlmann.

Based on Murat Çileli's MIT-licensed original; its notice is kept in `LICENSE.MIT`.
