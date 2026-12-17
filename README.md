# Shell Command Clock - GNOME Shell Extension

<p align="center"><img src="assets/icon.png" width="64" height="64" alt="Shell Command Clock icon"></p>

A fork of Murat Çileli's "Shell Clock" extension.

Executes any shell command and displays the output in the clock area.
The clock can sit at the left, in the center or at the right of the top bar.

## Screenshots

Top: without the extension the top bar shows the stock date and time.
Bottom: with the extension it shows the output of a shell command, here
kernel version, date, time, Unix time and calendar week:

```sh
echo "$(uname -r) │ $(date '+%A, %d %B %Y · %H:%M:%S %Z │ %s │ KW%V')"
```

![Top bar without (Off) and with (On) the extension](assets/screenshot.png)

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

Kernel, date, time, Unix time and calendar week (the seconds only keep
running with a refresh interval of 1; with 0 the command runs only when the
clock ticks):

```sh
echo "$(uname -r) │ $(date '+%A, %d %B %Y · %H:%M:%S %Z │ %s │ KW%V')"
```

## Known limitations

Only one command runs at a time. A command that never exits blocks all later
updates until the extension is disabled and enabled again.

## Installation

Supported: GNOME 50 and 51, the versions GNOME still maintains. That covers
Ubuntu 26.04 (GNOME 50) and 26.10 (51).

Install it from [extensions.gnome.org](https://extensions.gnome.org/extension/12205/shell-command-clock/)
or build the zip yourself from this directory (needs `npm` and `zip`):

```sh
npm run pack
```

Then install it:

`gnome-extensions install --force dist/shell-command-clock@DennisPohlmann.shell-extension.zip`

Log out and back in, then run:

`gnome-extensions enable shell-command-clock@DennisPohlmann`

## Release

Pushing a tag `v*` runs `.github/workflows/release.yml`. It builds the zip
and uploads it to extensions.gnome.org with `gnome-extensions upload`. After
that it creates a GitHub release for the tag with the zip attached and the
tag's section of `CHANGELOG.md` as notes. It needs the secrets `EGO_USERNAME`
and `EGO_PASSWORD` of the extensions.gnome.org account in the repository
environment `main`, whose deployment rules must allow tags `v*`. Each upload
accepts the terms of service of extensions.gnome.org, and every version still
goes through the review there.

If the upload fails, check on extensions.gnome.org whether the zip arrived
before you re-run the job, so it is not uploaded twice. If only the GitHub
release fails, re-run just that job.

## Credits

This extension heavily based on Stuart Langridge's Clock Override extension: https://github.com/stuartlangridge/gnome-shell-clock-override

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Security

Please report vulnerabilities privately, see [SECURITY.md](SECURITY.md).

## License

Changes by Dennis Pohlmann are licensed under GPL-3.0-only (see `LICENSE`), © Dennis Pohlmann.

Based on Murat Çileli's MIT-licensed original; its notice is kept in `LICENSE.MIT`.
