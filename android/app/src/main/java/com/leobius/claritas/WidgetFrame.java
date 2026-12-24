package com.leobius.claritas;

import android.content.Context;
import android.util.DisplayMetrics;

final class WidgetFrame {

    static final float SIDE_SHARE = 0.44f;

    private static final int PADDING = 14;
    private static final int WIDE_MIN = 220;
    private static final float WIDE_RATIO = 1.35f;
    private static final float TALL_TEXT_SHARE = 0.58f;
    private static final int LEAD_MIN_HEIGHT = 190;
    private static final int NARROW_MAX = 180;
    private static final String NOTE_BREAK = " · ";

    final int width;
    final int height;
    final float density;
    final boolean isWide;
    final String note;
    final WidgetText text;
    final int textHeight;

    WidgetFrame(Context context, int widthDp, int heightDp, WidgetDay day) {
        DisplayMetrics metrics = context.getResources().getDisplayMetrics();
        density = metrics.density;
        width = Math.round(widthDp * density);
        height = Math.round(heightDp * density);
        isWide = widthDp >= WIDE_MIN && widthDp >= heightDp * WIDE_RATIO;
        boolean isNarrow = widthDp < NARROW_MAX;
        note = isNarrow ? day.note.split(NOTE_BREAK)[0] : day.note;
        int column = Math.round((isWide ? width * (1 - SIDE_SHARE) : width) - 2 * PADDING * density);
        int room = Math.round(isWide ? height - 2 * PADDING * density : height * TALL_TEXT_SHARE);
        text = new WidgetText(day, note, isWide || (!isNarrow && heightDp >= LEAD_MIN_HEIGHT), column, room, metrics);
        textHeight = text.height + Math.round(PADDING * density);
    }
}
