package com.leobius.claritas;

import android.app.Activity;
import android.os.Build;
import android.view.HapticFeedbackConstants;
import android.view.WindowManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Presence")
public class PresencePlugin extends Plugin {

    private interface ScreenAction {
        void run(Activity screen);
    }

    @PluginMethod
    public void touch(PluginCall call) {
        int feedback = feedbackFor(call.getString("kind", "conta"));
        onScreen(call, screen -> getBridge().getWebView().performHapticFeedback(feedback));
    }

    @PluginMethod
    public void keepAwake(PluginCall call) {
        boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        onScreen(call, screen -> {
            if (on) {
                screen.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            } else {
                screen.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            }
        });
    }

    private void onScreen(PluginCall call, ScreenAction action) {
        Activity screen = getActivity();
        if (screen == null) {
            call.reject("Sem tela aberta");
            return;
        }
        screen.runOnUiThread(() -> {
            try {
                action.run(screen);
                call.resolve();
            } catch (RuntimeException error) {
                call.reject("Falha ao usar a tela", error);
            }
        });
    }

    private int feedbackFor(String kind) {
        if ("conta".equals(kind)) return HapticFeedbackConstants.CLOCK_TICK;
        if ("luz".equals(kind)) return HapticFeedbackConstants.CONTEXT_CLICK;
        return Build.VERSION.SDK_INT >= Build.VERSION_CODES.R ? HapticFeedbackConstants.CONFIRM : HapticFeedbackConstants.LONG_PRESS;
    }
}
