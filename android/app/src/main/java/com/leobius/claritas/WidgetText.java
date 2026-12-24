package com.leobius.claritas;

import android.graphics.Typeface;
import android.text.Layout;
import android.text.StaticLayout;
import android.text.TextPaint;
import android.util.DisplayMetrics;
import android.util.TypedValue;

final class WidgetText {

    private static final int[] TITLE_SIZES = { 26, 23, 20, 18, 16, 14 };
    private static final int SMALLEST = TITLE_SIZES[TITLE_SIZES.length - 1];
    private static final int MOST_LINES = 5;
    private static final int SMALL_SIZE = 12;
    private static final int MARK_HEIGHT = 13;

    final boolean hasLead;
    final boolean hasNote;
    final int titleSize;
    final int titleLines;
    final int height;

    private final int column;
    private final DisplayMetrics metrics;

    WidgetText(WidgetDay day, String note, boolean wantsLead, int column, int room, DisplayMetrics metrics) {
        this.column = Math.max(1, column);
        this.metrics = metrics;
        int mark = Math.round(MARK_HEIGHT * metrics.density);
        int least = mark + titleOf(day, SMALLEST).getHeight();
        int leadHeight = layoutOf(day.lead, SMALL_SIZE, Typeface.DEFAULT).getHeight();
        int noteHeight = layoutOf(note, SMALL_SIZE, Typeface.DEFAULT).getHeight();
        hasNote = least + noteHeight <= room;
        hasLead = wantsLead && least + noteHeight + leadHeight <= room;
        int taken = mark + (hasNote ? noteHeight : 0) + (hasLead ? leadHeight : 0);
        titleSize = largestSize(day, room - taken);
        StaticLayout title = titleOf(day, titleSize);
        titleLines = title.getHeight() <= room - taken ? MOST_LINES : linesWithin(title, room - taken);
        height = Math.min(room, taken + title.getHeight());
    }

    private int largestSize(WidgetDay day, int room) {
        for (int size : TITLE_SIZES) {
            StaticLayout title = titleOf(day, size);
            if (title.getLineCount() <= MOST_LINES && title.getHeight() <= room) return size;
        }
        return SMALLEST;
    }

    private static int linesWithin(StaticLayout title, int room) {
        int most = Math.min(MOST_LINES, title.getLineCount());
        int lines = 1;
        while (lines < most && title.getLineBottom(lines) <= room) lines++;
        return lines;
    }

    private StaticLayout titleOf(WidgetDay day, int size) {
        return layoutOf(day.title, size, Typeface.SERIF);
    }

    private StaticLayout layoutOf(String text, int size, Typeface face) {
        TextPaint paint = new TextPaint();
        paint.setTypeface(face);
        paint.setTextSize(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, size, metrics));
        return StaticLayout.Builder.obtain(text, 0, text.length(), paint, column).setBreakStrategy(Layout.BREAK_STRATEGY_SIMPLE).build();
    }
}
