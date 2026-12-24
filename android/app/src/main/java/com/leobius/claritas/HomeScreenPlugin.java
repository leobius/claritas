package com.leobius.claritas;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "HomeScreen")
public class HomeScreenPlugin extends Plugin {

    @PluginMethod
    public void canPlaceDay(PluginCall call) {
        call.resolve(new JSObject().put("possible", canPin()));
    }

    @PluginMethod
    public void placeDay(PluginCall call) {
        if (!canPin() || Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            call.reject("Este aparelho não aceita o pedido");
            return;
        }
        ComponentName widget = new ComponentName(getContext(), DayWidget.class);
        boolean asked = AppWidgetManager.getInstance(getContext()).requestPinAppWidget(widget, null, null);
        call.resolve(new JSObject().put("asked", asked));
    }

    private boolean canPin() {
        return Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && AppWidgetManager.getInstance(getContext()).isRequestPinAppWidgetSupported();
    }
}
