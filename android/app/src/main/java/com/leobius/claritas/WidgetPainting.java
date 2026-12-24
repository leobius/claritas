package com.leobius.claritas;

import android.content.res.AssetManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.PorterDuff;
import android.graphics.PorterDuffXfermode;
import android.graphics.RectF;
import android.graphics.Shader;
import android.util.Log;
import java.io.IOException;
import java.io.InputStream;

final class WidgetPainting {

    static final int PAPER = 0xFFFBFAF8;

    private static final int CLEAR_PAPER = 0x00FBFAF8;
    private static final String FOLDER = "public/imagens/";
    private static final int LARGEST_SIDE = 900;
    private static final float CORNER_DP = 22;
    private static final float FOCUS_HEIGHT = 0.42f;
    private static final float FADE_SHARE = 0.34f;
    private static final float UNDER_TEXT = 0.14f;
    private static final int PETALS = 12;

    private WidgetPainting() {}

    static Bitmap draw(AssetManager assets, WidgetFrame frame, WidgetDay day, int tint) {
        float scale = Math.min(1f, (float) LARGEST_SIDE / Math.max(frame.width, frame.height));
        int width = Math.max(1, Math.round(frame.width * scale));
        int height = Math.max(1, Math.round(frame.height * scale));
        Bitmap result = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(result);
        canvas.drawColor(PAPER);
        RectF place = placeOf(frame, scale, width, height);
        Bitmap art = day == null ? null : load(assets, day.painting);
        if (art == null) drawRose(canvas, place, tint);
        else drawArt(canvas, art, place, day);
        fade(canvas, frame, place);
        round(canvas, width, height, CORNER_DP * frame.density * scale);
        return result;
    }

    private static RectF placeOf(WidgetFrame frame, float scale, int width, int height) {
        if (frame.isWide) return new RectF(0, 0, width * WidgetFrame.SIDE_SHARE, height);
        float text = frame.textHeight * scale;
        return new RectF(0, 0, width, Math.min(height, height - text + (height - text) * UNDER_TEXT));
    }

    private static Bitmap load(AssetManager assets, String name) {
        if (name.isEmpty()) return null;
        try (InputStream input = assets.open(FOLDER + name)) {
            return BitmapFactory.decodeStream(input);
        } catch (IOException error) {
            Log.w("Claritas", "Sem a pintura " + name, error);
            return null;
        }
    }

    private static void drawArt(Canvas canvas, Bitmap art, RectF place, WidgetDay day) {
        float zoom = Math.max(place.width() / art.getWidth(), place.height() / art.getHeight());
        float width = art.getWidth() * zoom;
        float height = art.getHeight() * zoom;
        float left = within(place.width() / 2 - width * day.focusX, place.width() - width);
        float top = within(place.height() * FOCUS_HEIGHT - height * day.focusY, place.height() - height);
        canvas.save();
        canvas.clipRect(place);
        canvas.drawBitmap(art, null, new RectF(left, top, left + width, top + height), new Paint(Paint.FILTER_BITMAP_FLAG));
        canvas.restore();
    }

    private static float within(float wanted, float lowest) {
        return Math.min(0, Math.max(lowest, wanted));
    }

    private static void drawRose(Canvas canvas, RectF place, int tint) {
        float radius = Math.min(place.width(), place.height()) * 0.42f;
        Paint line = new Paint(Paint.ANTI_ALIAS_FLAG);
        line.setStyle(Paint.Style.STROKE);
        line.setStrokeWidth(Math.max(1.5f, radius / 60));
        line.setColor(tint);
        line.setAlpha(120);
        canvas.save();
        canvas.clipRect(place);
        canvas.translate(place.centerX(), place.height() * FOCUS_HEIGHT);
        canvas.drawCircle(0, 0, radius, line);
        for (int petal = 0; petal < PETALS; petal++) {
            canvas.rotate(360f / PETALS);
            canvas.drawCircle(0, radius / 2, radius / 2, line);
        }
        canvas.restore();
    }

    private static void fade(Canvas canvas, WidgetFrame frame, RectF place) {
        if (frame.isWide) return;
        Paint veil = new Paint();
        float from = place.bottom * (1 - FADE_SHARE);
        veil.setShader(new LinearGradient(0, from, 0, place.bottom * 0.94f, CLEAR_PAPER, PAPER, Shader.TileMode.CLAMP));
        canvas.drawRect(0, from, place.right, canvas.getHeight(), veil);
    }

    private static void round(Canvas canvas, int width, int height, float corner) {
        Bitmap mask = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888);
        new Canvas(mask).drawRoundRect(new RectF(0, 0, width, height), corner, corner, new Paint(Paint.ANTI_ALIAS_FLAG));
        Paint keep = new Paint();
        keep.setXfermode(new PorterDuffXfermode(PorterDuff.Mode.DST_IN));
        canvas.drawBitmap(mask, 0, 0, keep);
        mask.recycle();
    }
}
