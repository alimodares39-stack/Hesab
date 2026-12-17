package ir.team.barnameh;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.text.Layout;
import android.text.StaticLayout;
import android.text.TextDirectionHeuristics;
import android.text.TextPaint;
import androidx.media3.common.C;
import androidx.media3.common.Effect;
import androidx.media3.common.MediaItem;
import androidx.media3.common.MimeTypes;
import androidx.media3.effect.BitmapOverlay;
import androidx.media3.effect.Brightness;
import androidx.media3.effect.Contrast;
import androidx.media3.effect.OverlayEffect;
import androidx.media3.effect.Presentation;
import androidx.media3.effect.StaticOverlaySettings;
import androidx.media3.effect.TextureOverlay;
import androidx.media3.transformer.Composition;
import androidx.media3.transformer.EditedMediaItem;
import androidx.media3.transformer.EditedMediaItemSequence;
import androidx.media3.transformer.Effects;
import androidx.media3.transformer.ExportException;
import androidx.media3.transformer.ExportResult;
import androidx.media3.transformer.ProgressHolder;
import androidx.media3.transformer.Transformer;
import com.google.common.collect.ImmutableList;
import com.google.common.collect.ImmutableSet;
import java.io.File;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * ساخت ریلز عمودی ۱۰۸۰×۱۹۲۰ از کلیپ‌های انتخاب‌شده با Media3 Transformer:
 * برش هر کلیپ، کراپ عمودی، کمی نور و کنتراست، متن فارسی روی تصویر، لوگو و کارت پایانی.
 * نقشه (plan) را صفحه وب می‌سازد؛ این کلاس فقط آن را اجرا می‌کند. باید روی نخ اصلی صدا زده شود.
 */
final class ReelMaker {
    interface Callback { void onProgress(int percent); void onDone(File out, String error); }

    static final int W = 1080, H = 1920;
    private final Context ctx;
    private final Handler main = new Handler(Looper.getMainLooper());
    private Transformer transformer;
    private Typeface font;
    private Bitmap logo;

    ReelMaker(Context ctx) { this.ctx = ctx.getApplicationContext(); }

    boolean busy() { return transformer != null; }

    void cancel() { if (transformer != null) { transformer.cancel(); transformer = null; } }

    void start(JSONObject plan, Map<String, Uri> uris, File out, Callback cb) throws Exception {
        if (busy()) throw new IllegalStateException("در حال ساخت ویدیوی دیگری هستیم");
        loadAssets();
        String look = plan.optString("look", "bright");
        JSONArray segs = plan.getJSONArray("segments");
        if (segs.length() == 0) throw new IllegalArgumentException("هیچ بخشی در نقشه نیست");
        Bitmap logoSmall = Bitmap.createScaledBitmap(logo, 150, 97, true);
        List<EditedMediaItem> items = new ArrayList<>();
        for (int i = 0; i < segs.length() && i < 15; i++) {
            JSONObject s = segs.getJSONObject(i);
            List<TextureOverlay> overlays = new ArrayList<>();
            overlays.add(BitmapOverlay.createStaticBitmapOverlay(logoSmall,
                    new StaticOverlaySettings.Builder().setBackgroundFrameAnchor(-0.80f, 0.88f).setAlphaScale(0.85f).build()));
            String hook = s.optString("hook", "").trim(), text = s.optString("text", "").trim();
            if (!hook.isEmpty()) overlays.add(textOverlay(hook, 78, 0.42f));
            if (!text.isEmpty()) overlays.add(textOverlay(text, 56, -0.50f));
            items.add(item(uris, s, look, overlays, s.optBoolean("mute", false)));
        }
        JSONObject end = plan.optJSONObject("end");
        if (end != null) {
            List<TextureOverlay> overlays = new ArrayList<>();
            overlays.add(BitmapOverlay.createStaticBitmapOverlay(endCard(end.optString("cta", ""), end.optString("contact", ""))));
            items.add(item(uris, end, "natural", overlays, true));
        }
        Composition composition = new Composition.Builder(
                new EditedMediaItemSequence.Builder(ImmutableSet.of(C.TRACK_TYPE_AUDIO, C.TRACK_TYPE_VIDEO)).addItems(items).build())
                .setHdrMode(Composition.HDR_MODE_TONE_MAP_HDR_TO_SDR_USING_OPEN_GL)
                .build();
        final Transformer t = new Transformer.Builder(ctx)
                .setVideoMimeType(MimeTypes.VIDEO_H264)
                .setAudioMimeType(MimeTypes.AUDIO_AAC)
                .addListener(new Transformer.Listener() {
                    @Override public void onCompleted(Composition c, ExportResult r) { finish(); cb.onDone(out, null); }
                    @Override public void onError(Composition c, ExportResult r, ExportException e) {
                        finish(); out.delete(); cb.onDone(null, e.getErrorCodeName() + ": " + e.getMessage());
                    }
                })
                .build();
        transformer = t;
        t.start(composition, out.getAbsolutePath());
        final ProgressHolder ph = new ProgressHolder();
        main.postDelayed(new Runnable() {
            @Override public void run() {
                if (transformer != t) return;
                if (t.getProgress(ph) == Transformer.PROGRESS_STATE_AVAILABLE) cb.onProgress(ph.progress);
                main.postDelayed(this, 400);
            }
        }, 400);
    }

    private void finish() { transformer = null; }

    private EditedMediaItem item(Map<String, Uri> uris, JSONObject s, String look, List<TextureOverlay> overlays, boolean mute) throws Exception {
        Uri uri = uris.get(s.getString("id"));
        if (uri == null) throw new IllegalArgumentException("کلیپ پیدا نشد؛ دوباره کلیپ‌ها را انتخاب کنید");
        long a = Math.max(0, s.getLong("startMs")), b = s.getLong("endMs");
        if (b <= a + 200) b = a + 1000;
        MediaItem mi = new MediaItem.Builder().setUri(uri)
                .setClippingConfiguration(new MediaItem.ClippingConfiguration.Builder().setStartPositionMs(a).setEndPositionMs(b).build())
                .build();
        List<Effect> fx = new ArrayList<>();
        if ("bright".equals(look)) { fx.add(new Brightness(0.05f)); fx.add(new Contrast(0.10f)); }
        else if ("vivid".equals(look)) { fx.add(new Brightness(0.02f)); fx.add(new Contrast(0.20f)); }
        fx.add(Presentation.createForWidthAndHeight(W, H, Presentation.LAYOUT_SCALE_TO_FIT_WITH_CROP));
        fx.add(new OverlayEffect(ImmutableList.copyOf(overlays)));
        return new EditedMediaItem.Builder(mi)
                .setRemoveAudio(mute)
                .setEffects(new Effects(ImmutableList.of(), fx))
                .build();
    }

    private void loadAssets() throws Exception {
        if (font == null) font = Typeface.createFromAsset(ctx.getAssets(), "vazirmatn-bold.ttf");
        if (logo == null) try (InputStream in = ctx.getAssets().open("logo.png")) { logo = BitmapFactory.decodeStream(in); }
    }

    private StaticLayout layout(String text, float size, int color, int width) {
        TextPaint p = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        p.setTypeface(font); p.setTextSize(size); p.setColor(color);
        return StaticLayout.Builder.obtain(text, 0, text.length(), p, width)
                .setAlignment(Layout.Alignment.ALIGN_CENTER)
                .setTextDirection(TextDirectionHeuristics.FIRSTSTRONG_RTL)
                .setLineSpacing(0, 1.15f).setMaxLines(4).build();
    }

    /** متن در یک کادر نیمه‌شفاف؛ y بین -۱ (پایین) و ۱ (بالا). */
    private TextureOverlay textOverlay(String text, float size, float y) {
        StaticLayout l = layout(text, size, Color.WHITE, 900);
        float maxW = 0;
        for (int i = 0; i < l.getLineCount(); i++) maxW = Math.max(maxW, l.getLineWidth(i));
        int pad = 34, bw = (int) Math.ceil(Math.min(900, maxW)) + pad * 2, bh = l.getHeight() + pad * 2;
        Bitmap bmp = Bitmap.createBitmap(bw, bh, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        Paint bg = new Paint(Paint.ANTI_ALIAS_FLAG); bg.setColor(Color.argb(170, 0, 0, 0));
        c.drawRoundRect(new RectF(0, 0, bw, bh), 28, 28, bg);
        c.translate(pad - (900 - (bw - pad * 2)) / 2f, pad);
        l.draw(c);
        return BitmapOverlay.createStaticBitmapOverlay(bmp, new StaticOverlaySettings.Builder().setBackgroundFrameAnchor(0f, y).build());
    }

    private Bitmap endCard(String cta, String contact) {
        Bitmap bmp = Bitmap.createBitmap(W, H, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        Paint g = new Paint();
        g.setShader(new LinearGradient(0, 0, W, H, new int[]{0xFF0B0B0C, 0xFF1D1F23, 0xFF2C2F35}, null, Shader.TileMode.CLAMP));
        c.drawRect(0, 0, W, H, g);
        Bitmap big = Bitmap.createScaledBitmap(logo, 520, 335, true);
        c.drawBitmap(big, (W - 520) / 2f, H * 0.24f, new Paint(Paint.FILTER_BITMAP_FLAG));
        if (cta.isEmpty()) cta = "برای قیمت و مشاوره، «قیمت» را دایرکت کنید";
        StaticLayout l1 = layout(cta, 66, Color.WHITE, 920);
        c.save(); c.translate((W - 920) / 2f, H * 0.52f); l1.draw(c); c.restore();
        if (!contact.isEmpty()) {
            StaticLayout l2 = layout(contact, 54, 0xFFD4D7DD, 920);
            c.save(); c.translate((W - 920) / 2f, H * 0.52f + l1.getHeight() + 60); l2.draw(c); c.restore();
        }
        return bmp;
    }
}
