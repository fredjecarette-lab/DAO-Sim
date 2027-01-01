package app.fateddao.sovereign;

import android.content.Context;
import android.os.Build;
import android.os.PowerManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * How the phone is bearing up (src/utils/idleMotion.ts eases the game's motion by it; owner, 1 Jan 2027: “make sure my
 * phone does not burn up”). state() gives {thermal: 0 cool … 6, saver: battery saver on}; "warmth" tells when the
 * thermal step changes (Android 10 and up; before that it stays 0).
 */
@CapacitorPlugin(name = "DaoPhone")
public class DaoPhonePlugin extends Plugin {

    private Object listener;

    private PowerManager power() {
        return (PowerManager) getContext().getSystemService(Context.POWER_SERVICE);
    }

    @Override
    public void load() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return;
        try {
            PowerManager.OnThermalStatusChangedListener l = status -> notifyListeners("warmth", read());
            power().addThermalStatusListener(l);
            listener = l;
        } catch (RuntimeException e) {
            // a phone that will not say is taken as cool
        }
    }

    @Override
    protected void handleOnDestroy() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && listener != null) {
            try {
                power().removeThermalStatusListener((PowerManager.OnThermalStatusChangedListener) listener);
            } catch (RuntimeException e) {
                // already gone
            }
            listener = null;
        }
    }

    private JSObject read() {
        JSObject r = new JSObject();
        int thermal = 0;
        boolean saver = false;
        try {
            saver = power().isPowerSaveMode();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) thermal = power().getCurrentThermalStatus();
        } catch (RuntimeException e) {
            // taken as cool
        }
        r.put("thermal", thermal);
        r.put("saver", saver);
        return r;
    }

    @PluginMethod
    public void state(PluginCall call) {
        call.resolve(read());
    }
}
