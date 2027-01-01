package app.fateddao.sovereign;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

/**
 * The game's window. The refresh rate is left to the phone (its adaptive mode picks 60 or 120 Hz
 * as needed), which keeps it cooler than forcing the fastest mode all the time.
 * DaoHapticsPlugin: the game's own haptics (src/utils/haptics.ts).
 * DaoPhonePlugin: how warm the phone is, and its battery saver (src/utils/idleMotion.ts).
 */
public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(DaoHapticsPlugin.class);
        registerPlugin(DaoPhonePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
