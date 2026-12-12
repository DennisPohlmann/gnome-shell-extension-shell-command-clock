import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';

import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class ShellClockPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        const group = new Adw.PreferencesGroup({
            description: 'A new command applies at the next refresh. Disable and re-enable the extension to apply the interval, the position and the centering.',
        });

        const command = new Adw.EntryRow({title: 'Shell command to execute'});
        settings.bind('shell-command', command, 'text', Gio.SettingsBindFlags.DEFAULT);
        group.add(command);

        const interval = Adw.SpinRow.new_with_range(0, 60 * 60 * 24, 1);
        interval.title = 'Refresh interval in seconds (0 to disable)';
        settings.bind('refresh-interval', interval, 'value', Gio.SettingsBindFlags.DEFAULT);
        group.add(interval);

        const position = new Adw.ComboRow({
            title: 'Clock position',
            model: Gtk.StringList.new(['Left', 'Center', 'Right']),
            selected: settings.get_enum('clock-position'),
        });
        position.connect('notify::selected', () => settings.set_enum('clock-position', position.selected));
        group.add(position);

        const center = new Adw.SwitchRow({
            title: 'Center clock between left and right panel items',
            subtitle: 'Only with the center position',
        });
        settings.bind('center-between-items', center, 'active', Gio.SettingsBindFlags.DEFAULT);
        group.add(center);

        const page = new Adw.PreferencesPage();
        page.add(group);
        window.add(page);
    }
}
