package com.leobius.claritas;

import android.content.Context;
import android.content.res.AssetManager;
import android.util.Log;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

final class WidgetDay {

    private static final String FOLDER = "public/dados/dias/";
    private static final int CHUNK = 16384;

    final String lead;
    final String title;
    final String note;
    final String color;
    final String painting;
    final float focusX;
    final float focusY;

    private WidgetDay(JSONArray day) throws JSONException {
        lead = day.getString(0);
        title = day.getString(1);
        note = day.getString(2);
        color = day.getString(3);
        painting = day.getString(4);
        focusX = day.getInt(5) / 100f;
        focusY = day.getInt(6) / 100f;
    }

    private WidgetDay(Context context) {
        lead = context.getString(R.string.app_name);
        title = context.getString(R.string.widget_sem_dia);
        note = context.getString(R.string.widget_abrir);
        color = "branco";
        painting = "";
        focusX = 0.5f;
        focusY = 0.5f;
    }

    static WidgetDay unknown(Context context) {
        return new WidgetDay(context);
    }

    static WidgetDay today(AssetManager assets) {
        String key = new SimpleDateFormat("yyyy-MM-dd", Locale.ROOT).format(new Date());
        try {
            JSONObject year = new JSONObject(read(assets, FOLDER + key.substring(0, 4) + ".json"));
            return new WidgetDay(year.getJSONArray(key));
        } catch (IOException | JSONException error) {
            Log.w("Claritas", "Sem o dia " + key + " para a tela inicial", error);
            return null;
        }
    }

    private static String read(AssetManager assets, String path) throws IOException {
        try (InputStream input = assets.open(path); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] chunk = new byte[CHUNK];
            for (int size = input.read(chunk); size >= 0; size = input.read(chunk)) output.write(chunk, 0, size);
            return new String(output.toByteArray(), StandardCharsets.UTF_8);
        }
    }
}
