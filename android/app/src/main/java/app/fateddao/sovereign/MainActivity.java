package app.fateddao.sovereign;

import android.os.Build;
import android.os.Bundle;
import android.view.Display;
import android.view.WindowManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        preferHighestRefreshRate();
    }

    @Override
    public void onResume() {
        super.onResume();
        // Some phones drop back to 60 Hz after the app was in the background: ask again.
        preferHighestRefreshRate();
    }

    /**
     * Android often runs apps at 60 Hz unless they ask for more. Ask for the screen's fastest mode
     * (e.g. 120 Hz) at the current resolution, so the game's animations and scrolling run at full rate.
     */
    @SuppressWarnings("deprecation")
    private void preferHighestRefreshRate() {
        Display display = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R ? getDisplay() : getWindowManager().getDefaultDisplay();
        if (display == null) return;
        Display.Mode current = display.getMode();
        Display.Mode best = current;
        for (Display.Mode mode : display.getSupportedModes()) {
            boolean sameSize = mode.getPhysicalWidth() == current.getPhysicalWidth()
                && mode.getPhysicalHeight() == current.getPhysicalHeight();
            if (sameSize && mode.getRefreshRate() > best.getRefreshRate()) best = mode;
        }
        WindowManager.LayoutParams params = getWindow().getAttributes();
        params.preferredDisplayModeId = best.getModeId();
        params.preferredRefreshRate = best.getRefreshRate();
        getWindow().setAttributes(params);
    }
}
