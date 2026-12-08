/* exported init, fillPreferencesWindow */
// GNOME 42-44 build of prefs.js: libadwaita 1.1 has no EntryRow/SpinRow/SwitchRow.
const {Adw, Gio, Gtk} = imports.gi;
const ExtensionUtils = imports.misc.extensionUtils;

function init() {
}

function addRow(group, title, widget) {
    widget.valign = Gtk.Align.CENTER;
    const row = new Adw.ActionRow({title, activatable_widget: widget});
    row.add_suffix(widget);
    group.add(row);
}

function fillPreferencesWindow(window) {
    const settings = ExtensionUtils.getSettings();

    const group = new Adw.PreferencesGroup({
        description: 'A new command applies at the next refresh. Disable and re-enable the extension to apply the interval and centering.',
    });

    const command = new Gtk.Entry({hexpand: true});
    settings.bind('shell-command', command, 'text', Gio.SettingsBindFlags.DEFAULT);
    addRow(group, 'Shell command to execute', command);

    const interval = Gtk.SpinButton.new_with_range(0, 60 * 60 * 24, 1);
    settings.bind('refresh-interval', interval, 'value', Gio.SettingsBindFlags.DEFAULT);
    addRow(group, 'Refresh interval in seconds (0 to disable)', interval);

    const center = new Gtk.Switch();
    settings.bind('center-between-items', center, 'active', Gio.SettingsBindFlags.DEFAULT);
    addRow(group, 'Center clock between left and right panel items', center);

    const page = new Adw.PreferencesPage();
    page.add(group);
    window.add(page);
}
