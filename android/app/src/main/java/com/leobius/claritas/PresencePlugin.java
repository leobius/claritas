package com.leobius.claritas;

import android.app.Activity;
import android.content.Context;
import android.media.AudioManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.view.HapticFeedbackConstants;
import android.view.WindowManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Presence")
public class PresencePlugin extends Plugin {

    private static final long CALL_CHECK_MS = 1000;

    private final Handler clock = new Handler(Looper.getMainLooper());
    private final Runnable checkCall = this::checkCall;
    private boolean isWatching = false;
    private boolean wasInCall = false;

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

    @PluginMethod
    public void watchCalls(PluginCall call) {
        boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        boolean tellsOngoing = Boolean.TRUE.equals(call.getBoolean("ongoing", false));
        clock.post(() -> {
            clock.removeCallbacks(checkCall);
            isWatching = on;
            wasInCall = !tellsOngoing && isInCall();
            if (on) checkCall();
            call.resolve();
        });
    }

    @Override
    protected void handleOnDestroy() {
        isWatching = false;
        clock.removeCallbacks(checkCall);
    }

    private void checkCall() {
        if (!isWatching) return;
        boolean inCall = isInCall();
        if (inCall && !wasInCall) notifyListeners("call", new JSObject());
        wasInCall = inCall;
        clock.postDelayed(checkCall, CALL_CHECK_MS);
    }

    private boolean isInCall() {
        AudioManager audio = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        return audio != null && audio.getMode() != AudioManager.MODE_NORMAL;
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
