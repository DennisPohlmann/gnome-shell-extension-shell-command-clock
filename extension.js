import Gio from 'gi://Gio';
import GLib from 'gi://GLib';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class ShellClockExtension extends Extension {
    enable() {
        this._settings = this.getSettings();
        this._dateMenu = Main.panel.statusArea.dateMenu;
        this._label = this._dateMenu._clockDisplay;
        this._output = null;

        // The shell rewrites the label on every clock tick; put our text back and re-run.
        this._signalId = this._label.connect('notify::text', () => {
            if (this._output === null || this._label.text === this._output)
                return;
            this._label.text = this._output;
            this._refresh();
        });

        const interval = this._settings.get_int('refresh-interval');
        if (interval > 0) {
            this._timerId = GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, interval, () => {
                this._refresh();
                return GLib.SOURCE_CONTINUE;
            });
        }

        const position = this._settings.get_string('clock-position');
        if (position !== 'center') {
            const container = this._dateMenu.container;
            this._clockParent = container.get_parent();
            this._clockIndex = this._clockParent.get_children().indexOf(container);
            this._clockParent.remove_child(container);
            (position === 'left' ? Main.panel._leftBox : Main.panel._rightBox).add_child(container);
        } else if (this._settings.get_boolean('center-between-items')) {
            const {_leftBox, _centerBox, _rightBox} = Main.panel;
            this._layoutSignals = [_leftBox, _centerBox, _rightBox].map(box =>
                [box, box.connect('notify::allocation', () => this._centerClock())]);
            this._centerClock();
        }

        this._refresh();
    }

    disable() {
        if (this._timerId) {
            GLib.source_remove(this._timerId);
            this._timerId = null;
        }

        this._layoutSignals?.forEach(([box, id]) => box.disconnect(id));
        this._layoutSignals = null;
        Main.panel._centerBox.translation_x = 0;

        if (this._clockParent) {
            const container = this._dateMenu.container;
            container.get_parent().remove_child(container);
            this._clockParent.insert_child_at_index(container, this._clockIndex);
            this._clockParent = null;
        }

        this._label.disconnect(this._signalId);
        this._label.text = this._dateMenu._clock.clock;

        this._proc?.force_exit();
        this._proc = null;
        this._settings = null;
        this._dateMenu = null;
        this._label = null;
    }

    // Min/max keep this correct in RTL, where the left and right boxes swap sides.
    _centerClock() {
        const left = Main.panel._leftBox.get_allocation_box();
        const center = Main.panel._centerBox.get_allocation_box();
        const right = Main.panel._rightBox.get_allocation_box();
        const gapMiddle = (Math.min(left.x2, right.x2) + Math.max(left.x1, right.x1)) / 2;
        Main.panel._centerBox.translation_x = Math.round(gapMiddle - (center.x1 + center.x2) / 2);
    }

    _refresh() {
        if (this._proc)
            return;

        const cmd = this._settings.get_string('shell-command');
        if (cmd.trim() === '')
            return;

        let proc;
        try {
            proc = Gio.Subprocess.new(['/bin/sh', '-c', cmd],
                Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_SILENCE);
        } catch (e) {
            console.error(`Shell Command Clock: ${e.message}`);
            return;
        }
        this._proc = proc;

        proc.communicate_utf8_async(null, null, (_proc, res) => {
            // Disabled, or disabled and re-enabled, while the command was running.
            if (this._proc !== proc)
                return;
            this._proc = null;

            try {
                const [, stdout] = proc.communicate_utf8_finish(res);
                this._output = stdout.split('\n')[0];
                this._label.text = this._output;
            } catch (e) {
                console.error(`Shell Command Clock: ${e.message}`);
            }
        });
    }
}
