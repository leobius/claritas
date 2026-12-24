package com.leobius.claritas;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.util.Log;
import android.util.TypedValue;
import android.view.View;
import android.widget.RemoteViews;
import java.util.Calendar;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class DayWidget extends AppWidgetProvider {

    private static final String NEW_DAY = "com.leobius.claritas.NOVO_DIA";
    private static final int DEFAULT_SIDE = 160;
    private static final long NEW_DAY_WINDOW_MS = 10 * 60 * 1000L;
    private static final ExecutorService WORKER = Executors.newSingleThreadExecutor();

    @Override
    public void onReceive(Context context, Intent intent) {
        String action = intent.getAction();
        boolean isClock = NEW_DAY.equals(action) || Intent.ACTION_TIME_CHANGED.equals(action) || Intent.ACTION_TIMEZONE_CHANGED.equals(action);
        if (!isClock) {
            super.onReceive(context, intent);
            return;
        }
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, DayWidget.class));
        if (ids.length > 0) onUpdate(context, manager, ids);
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        waitForTomorrow(context);
        paint(context, manager, ids);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context context, AppWidgetManager manager, int id, Bundle options) {
        paint(context, manager, new int[] { id });
    }

    @Override
    public void onDisabled(Context context) {
        AlarmManager alarms = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarms != null) alarms.cancel(newDayIntent(context));
    }

    private void paint(Context context, AppWidgetManager manager, int[] ids) {
        PendingResult pending = goAsync();
        WORKER.execute(() -> {
            try {
                WidgetDay day = WidgetDay.today(context.getAssets());
                for (int id : ids) manager.updateAppWidget(id, viewsFor(context, manager.getAppWidgetOptions(id), day));
            } catch (RuntimeException error) {
                Log.e("Claritas", "A tela inicial ficou sem o dia", error);
            } finally {
                if (pending != null) pending.finish();
            }
        });
    }

    private static RemoteViews viewsFor(Context context, Bundle options, WidgetDay found) {
        WidgetDay day = found == null ? WidgetDay.unknown(context) : found;
        RemoteViews standing = viewsOf(context, day, sideOf(options, AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH), sideOf(options, AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT));
        RemoteViews lying = viewsOf(context, day, sideOf(options, AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH), sideOf(options, AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT));
        return new RemoteViews(lying, standing);
    }

    private static int sideOf(Bundle options, String name) {
        int side = options.getInt(name, 0);
        return side > 0 ? side : DEFAULT_SIDE;
    }

    private static RemoteViews viewsOf(Context context, WidgetDay day, int width, int height) {
        WidgetFrame frame = new WidgetFrame(context, width, height, day);
        int tint = tintOf(day.color);
        RemoteViews views = new RemoteViews(context.getPackageName(), frame.isWide ? R.layout.widget_dia_largo : R.layout.widget_dia);
        views.setImageViewBitmap(R.id.widget_pintura, WidgetPainting.draw(context.getAssets(), frame, day, tint));
        views.setTextViewText(R.id.widget_abertura, day.lead);
        views.setViewVisibility(R.id.widget_abertura, frame.text.hasLead ? View.VISIBLE : View.GONE);
        views.setTextViewText(R.id.widget_titulo, day.title);
        views.setTextViewTextSize(R.id.widget_titulo, TypedValue.COMPLEX_UNIT_SP, frame.text.titleSize);
        views.setInt(R.id.widget_titulo, "setMaxLines", frame.text.titleLines);
        views.setTextViewText(R.id.widget_nota, frame.note);
        views.setViewVisibility(R.id.widget_nota, frame.text.hasNote ? View.VISIBLE : View.GONE);
        views.setInt(R.id.widget_cor, "setBackgroundColor", tint);
        views.setOnClickPendingIntent(android.R.id.background, openApp(context));
        return views;
    }

    private static int tintOf(String color) {
        switch (color) {
            case "roxo": return 0xFF7A50A3;
            case "rosa": return 0xFFC96F90;
            case "branco": return 0xFFC99A34;
            case "vermelho": return 0xFFC04A3F;
            case "preto": return 0xFF5D5966;
            default: return 0xFF4C8A46;
        }
    }

    private static PendingIntent openApp(Context context) {
        Intent open = new Intent(context, MainActivity.class).setAction(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return PendingIntent.getActivity(context, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static PendingIntent newDayIntent(Context context) {
        Intent intent = new Intent(context, DayWidget.class).setAction(NEW_DAY);
        return PendingIntent.getBroadcast(context, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static void waitForTomorrow(Context context) {
        AlarmManager alarms = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarms == null) return;
        Calendar tomorrow = Calendar.getInstance();
        tomorrow.add(Calendar.DAY_OF_MONTH, 1);
        tomorrow.set(Calendar.HOUR_OF_DAY, 0);
        tomorrow.set(Calendar.MINUTE, 0);
        tomorrow.set(Calendar.SECOND, 5);
        alarms.setWindow(AlarmManager.RTC, tomorrow.getTimeInMillis(), NEW_DAY_WINDOW_MS, newDayIntent(context));
    }
}
