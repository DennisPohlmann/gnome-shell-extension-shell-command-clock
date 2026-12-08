#!/bin/sh
# Builds the zips for extensions.gnome.org into dist/: GNOME 45+ and the GNOME 42-44 legacy build.
set -eu
uuid=shell-command-clock@DennisPohlmann
schema=schemas/org.gnome.shell.extensions.shell-clock.gschema.xml
rm -rf dist
mkdir -p dist/legacy/schemas
zip -qX "dist/$uuid.shell-extension.zip" extension.js prefs.js metadata.json "$schema" LICENSE LICENSE.MIT

cp legacy/extension.js legacy/prefs.js legacy/metadata.json LICENSE LICENSE.MIT dist/legacy/
cp "$schema" dist/legacy/schemas/
# GNOME before 44 does not compile extension schemas itself.
glib-compile-schemas --strict dist/legacy/schemas
(cd dist/legacy && zip -qrX "../$uuid.legacy.shell-extension.zip" .)
rm -r dist/legacy
