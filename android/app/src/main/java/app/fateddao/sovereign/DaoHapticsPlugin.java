package app.fateddao.sovereign;

import android.content.Context;
import android.os.Build;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.view.HapticFeedbackConstants;
import android.webkit.WebView;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.List;

/**
 * The game's haptics (src/utils/haptics.ts holds the vocabulary). The stock Haptics plugin only sends plain motor
 * buzzes of a fixed strength, so every kind felt the same (owner, Dec 2026: “a flat vibration on everything”). This
 * one plays the phone's own tuned effects:
 * - play("click:0.6:0,thud:1:120"): steps of name:strength(0..1):pause-before(ms)[:length(ms), buzz only]. Names:
 *   click, tick, lowtick, thud, spin, rise, slowrise, fall, buzz, purr (a textured brrr; length in ms). On Android 11+ phones whose motor has them, the
 *   system's primitives (crisp, short); otherwise an amplitude waveform shaped like them; on motors without
 *   amplitude control, short pulses whose length follows the strength.
 * - key("keyboard"|"tick"|"confirm"|"reject"): the system's touch feedback, the same click as the keyboard. Resolves
 *   {done:false} when the phone's touch feedback is off, so the caller can play a click instead.
 */
@CapacitorPlugin(name = "DaoHaptics")
public class DaoHapticsPlugin extends Plugin {

    private Vibrator vibrator;

    private Vibrator vib() {
        if (vibrator == null) {
            Context ctx = getContext();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                VibratorManager vm = (VibratorManager) ctx.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
                vibrator = vm != null ? vm.getDefaultVibrator() : null;
            } else {
                vibrator = legacyVibrator(ctx);
            }
        }
        return vibrator;
    }

    @SuppressWarnings("deprecation")
    private static Vibrator legacyVibrator(Context ctx) {
        return (Vibrator) ctx.getSystemService(Context.VIBRATOR_SERVICE);
    }

    private static final class Step {
        final String name;
        final float strength;
        final int pause;
        final int length;

        Step(String name, float strength, int pause, int length) {
            this.name = name;
            this.strength = strength;
            this.pause = pause;
            this.length = length;
        }
    }

    private static List<Step> parse(String pattern) {
        List<Step> steps = new ArrayList<>();
        if (pattern == null) return steps;
        for (String part : pattern.split(",")) {
            String[] f = part.trim().split(":");
            if (f.length == 0 || f[0].isEmpty()) continue;
            try {
                float s = f.length > 1 ? Float.parseFloat(f[1]) : 0.6f;
                int pause = f.length > 2 ? Integer.parseInt(f[2]) : 0;
                int len = f.length > 3 ? Integer.parseInt(f[3]) : 0;
                steps.add(new Step(f[0], Math.max(0.05f, Math.min(1f, s)), Math.max(0, Math.min(1000, pause)), Math.max(0, Math.min(600, len))));
            } catch (NumberFormatException ignored) {
                // a malformed step is skipped
            }
        }
        return steps;
    }

    @PluginMethod
    public void play(PluginCall call) {
        List<Step> steps = parse(call.getString("p"));
        Vibrator v = vib();
        if (steps.isEmpty() || v == null || !v.hasVibrator()) {
            call.resolve();
            return;
        }
        try {
            if (!playComposed(v, steps)) playWaveform(v, steps);
        } catch (RuntimeException e) {
            // a vibrator that refuses a pattern just stays still
        }
        call.resolve();
    }

    /** The system's primitives (Android 11+), when the motor has every one this pattern needs. */
    private boolean playComposed(Vibrator v, List<Step> steps) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return false;
        VibrationEffect.Composition c = VibrationEffect.startComposition();
        for (Step s : steps) {
            int id = primitive(s.name);
            if (id < 0) return false; // a buzz has no primitive: the waveform plays it all
            if (!v.areAllPrimitivesSupported(id)) {
                int alt = fallbackPrimitive(s.name);
                if (alt < 0 || !v.areAllPrimitivesSupported(alt)) return false;
                id = alt;
            }
            c.addPrimitive(id, s.strength, s.pause);
        }
        v.vibrate(c.compose());
        return true;
    }

    private static int primitive(String name) {
        switch (name) {
            case "click": return VibrationEffect.Composition.PRIMITIVE_CLICK;
            case "tick": return VibrationEffect.Composition.PRIMITIVE_TICK;
            case "lowtick": return VibrationEffect.Composition.PRIMITIVE_LOW_TICK;
            case "thud": return VibrationEffect.Composition.PRIMITIVE_THUD;
            case "spin": return VibrationEffect.Composition.PRIMITIVE_SPIN;
            case "rise": return VibrationEffect.Composition.PRIMITIVE_QUICK_RISE;
            case "slowrise": return VibrationEffect.Composition.PRIMITIVE_SLOW_RISE;
            case "fall": return VibrationEffect.Composition.PRIMITIVE_QUICK_FALL;
            default: return -1;
        }
    }

    /** Many motors have click and tick but not the rarer ones: the nearest of the two. */
    private static int fallbackPrimitive(String name) {
        switch (name) {
            case "lowtick": return VibrationEffect.Composition.PRIMITIVE_TICK;
            case "thud":
            case "spin":
            case "rise":
            case "slowrise":
            case "fall": return VibrationEffect.Composition.PRIMITIVE_CLICK;
            default: return -1;
        }
    }

    /** The same pattern as a waveform: each step a short shaped pulse (ramps for rises and falls). */
    private void playWaveform(Vibrator v, List<Step> steps) {
        boolean amp = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && v.hasAmplitudeControl();
        List<Long> t = new ArrayList<>();
        List<Integer> a = new ArrayList<>();
        for (Step s : steps) {
            if (s.pause > 0) {
                t.add((long) s.pause);
                a.add(0);
            }
            int full = Math.max(1, Math.round(s.strength * 255));
            switch (s.name) {
                case "tick": seg(t, a, 7, scale(full, 0.7f)); break;
                case "lowtick": seg(t, a, 12, scale(full, 0.6f)); break;
                case "thud": seg(t, a, 30, full); break;
                case "spin": seg(t, a, 22, scale(full, 0.5f)); seg(t, a, 22, scale(full, 0.8f)); seg(t, a, 22, scale(full, 0.5f)); break;
                case "rise": for (int i = 1; i <= 4; i++) seg(t, a, 18, scale(full, i / 4f)); break;
                case "slowrise": for (int i = 1; i <= 8; i++) seg(t, a, 45, scale(full, i / 8f)); break;
                case "fall": for (int i = 4; i >= 1; i--) seg(t, a, 18, scale(full, i / 4f)); break;
                case "buzz": seg(t, a, s.length > 0 ? s.length : 40, full); break;
                case "purr": purr(t, a, full, s.length > 0 ? s.length : 125, amp); break;
                default: seg(t, a, 12, full); // click
            }
        }
        long[] timings = new long[t.size()];
        int[] amps = new int[a.size()];
        for (int i = 0; i < timings.length; i++) {
            timings[i] = t.get(i);
            amps[i] = a.get(i);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            if (amp) {
                v.vibrate(VibrationEffect.createWaveform(timings, amps, -1));
            } else {
                // No strength control: a weaker step is a shorter pulse.
                v.vibrate(VibrationEffect.createWaveform(onOff(timings, amps), -1));
            }
        } else {
            legacyVibrate(v, onOff(timings, amps));
        }
    }

    /** Off/on spans for a motor without amplitude control (starting with an off span): a weaker pulse is shorter. */
    private static long[] onOff(long[] timings, int[] amps) {
        List<Long> out = new ArrayList<>();
        boolean on = false;
        long acc = 0;
        for (int i = 0; i < amps.length; i++) {
            boolean isOn = amps[i] != 0;
            long ms = isOn ? Math.max(4, timings[i] * amps[i] / 255) : timings[i];
            if (isOn == on) {
                acc += ms;
            } else {
                out.add(acc);
                acc = ms;
                on = isOn;
            }
        }
        out.add(acc);
        long[] r = new long[out.size()];
        for (int i = 0; i < r.length; i++) r[i] = out.get(i);
        return r;
    }

    @SuppressWarnings("deprecation")
    private static void legacyVibrate(Vibrator v, long[] timings) {
        v.vibrate(timings, -1);
    }

    /**
     * A textured brrr (a gold button): a dense grain of strong and softer beats with no gaps, so it reads as one tight
     * brrr rather than separate pulses; a motor without strength control gets short on/off beats instead.
     */
    private static void purr(List<Long> t, List<Integer> a, int full, int length, boolean amp) {
        final int hi = 7;
        final int lo = 5;
        int n = Math.max(2, Math.round(length / (float) (hi + lo)));
        for (int i = 0; i < n; i++) {
            float x = i / (float) (n - 1);
            float env = x < 0.15f ? 0.75f + x * 1.67f : x > 0.7f ? 1f - (x - 0.7f) * 1.5f : 1f;
            env = Math.max(0.55f, Math.min(1f, env));
            seg(t, a, hi, scale(full, env));
            if (i < n - 1) {
                if (amp) {
                    seg(t, a, lo, scale(full, env * 0.35f));
                } else {
                    t.add((long) lo);
                    a.add(0);
                }
            }
        }
    }

    private static void seg(List<Long> t, List<Integer> a, int ms, int amp) {
        t.add((long) ms);
        a.add(Math.max(1, Math.min(255, amp)));
    }

    private static int scale(int full, float f) {
        return Math.max(1, Math.round(full * f));
    }

    @PluginMethod
    public void key(PluginCall call) {
        final String kind = call.getString("k", "keyboard");
        getBridge().executeOnMainThread(() -> {
            boolean done = false;
            try {
                WebView w = getBridge().getWebView();
                if (w != null) done = w.performHapticFeedback(feedbackConstant(kind));
            } catch (RuntimeException ignored) {
                done = false;
            }
            JSObject r = new JSObject();
            r.put("done", done);
            call.resolve(r);
        });
    }

    private static int feedbackConstant(String kind) {
        switch (kind) {
            case "tick": return HapticFeedbackConstants.CLOCK_TICK;
            case "confirm": return Build.VERSION.SDK_INT >= Build.VERSION_CODES.R ? HapticFeedbackConstants.CONFIRM : HapticFeedbackConstants.VIRTUAL_KEY;
            case "reject": return Build.VERSION.SDK_INT >= Build.VERSION_CODES.R ? HapticFeedbackConstants.REJECT : HapticFeedbackConstants.LONG_PRESS;
            default: return HapticFeedbackConstants.KEYBOARD_TAP;
        }
    }
}
