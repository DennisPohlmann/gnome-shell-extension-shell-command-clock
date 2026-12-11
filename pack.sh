#!/bin/sh
# Builds the zip for extensions.gnome.org into dist/.
set -eu
uuid=shell-command-clock@DennisPohlmann
rm -rf dist
mkdir -p dist
zip -qX "dist/$uuid.shell-extension.zip" extension.js prefs.js metadata.json schemas/org.gnome.shell.extensions.shell-clock.gschema.xml LICENSE LICENSE.MIT
