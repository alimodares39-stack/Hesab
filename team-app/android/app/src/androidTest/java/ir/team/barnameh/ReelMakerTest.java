package ir.team.barnameh;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import android.content.Context;
import android.graphics.Bitmap;
import android.media.MediaMetadataRetriever;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import org.json.JSONObject;
import org.junit.Test;
import org.junit.runner.RunWith;

/** یک ریلز واقعی از دو کلیپ آزمایشی (افقی با صدا، عمودی بی‌صدا) می‌سازد و خروجی را بررسی می‌کند. */
@RunWith(AndroidJUnit4.class)
public class ReelMakerTest {
    private File copy(String asset, File dir) throws Exception {
        Context test = InstrumentationRegistry.getInstrumentation().getContext();
        File f = new File(dir, asset);
        try (InputStream in = test.getAssets().open(asset); OutputStream out = new FileOutputStream(f)) {
            byte[] b = new byte[65536]; int n; while ((n = in.read(b)) > 0) out.write(b, 0, n);
        }
        return f;
    }

    @Test
    public void makesVerticalReel() throws Exception {
        Context ctx = InstrumentationRegistry.getInstrumentation().getTargetContext();
        File dir = ctx.getExternalFilesDir(null); dir.mkdirs();
        Map<String, Uri> uris = new HashMap<>();
        uris.put("a", Uri.fromFile(copy("land.mp4", dir)));
        uris.put("b", Uri.fromFile(copy("port.mp4", dir)));
        JSONObject plan = new JSONObject("{\"look\":\"bright\",\"segments\":["
                + "{\"id\":\"a\",\"startMs\":1000,\"endMs\":4000,\"hook\":\"این یخچال صبح در کارگاه بود\",\"text\":\"\",\"mute\":false},"
                + "{\"id\":\"b\",\"startMs\":500,\"endMs\":3000,\"hook\":\"\",\"text\":\"نصب در قصابی، دمای ۲ درجه\",\"mute\":false}],"
                + "\"end\":{\"id\":\"b\",\"startMs\":2500,\"endMs\":5000,\"cta\":\"برای قیمت «قیمت» را دایرکت کنید\",\"contact\":\"@yakhchal_am\"}}");
        File out = new File(dir, "reel-test.mp4");
        final CountDownLatch done = new CountDownLatch(1);
        final String[] error = {null};
        final File[] result = {null};
        new Handler(Looper.getMainLooper()).post(() -> {
            try {
                new ReelMaker(ctx).start(plan, uris, out, new ReelMaker.Callback() {
                    @Override public void onProgress(int p) { }
                    @Override public void onDone(File f, String e) { result[0] = f; error[0] = e; done.countDown(); }
                });
            } catch (Exception e) { error[0] = String.valueOf(e); done.countDown(); }
        });
        assertTrue("timeout", done.await(240, TimeUnit.SECONDS));
        assertNull(error[0], error[0]);
        assertNotNull(result[0]);
        MediaMetadataRetriever r = new MediaMetadataRetriever();
        r.setDataSource(out.getAbsolutePath());
        int w = Integer.parseInt(r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_WIDTH));
        int h = Integer.parseInt(r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_HEIGHT));
        long dur = Long.parseLong(r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION));
        String audio = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_HAS_AUDIO);
        String rot = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_ROTATION);
        android.util.Log.i("ReelMakerTest", "size=" + w + "x" + h + " rotation=" + rot + " dur=" + dur + " audio=" + audio + " bytes=" + out.length());
        if ("90".equals(rot) || "270".equals(rot)) { int t = w; w = h; h = t; } // نمایش عمودی با متادیتای چرخش
        // فریم‌هایی برای بررسی چشمی (در CI بیرون کشیده می‌شوند)
        long[] at = {1_000_000L, 4_000_000L, 7_000_000L};
        for (int i = 0; i < at.length; i++) {
            Bitmap b = r.getFrameAtTime(at[i], MediaMetadataRetriever.OPTION_CLOSEST);
            if (b == null) continue;
            // کوچک و در logcat (اپ بعد از تست حذف می‌شود و فایل‌هایش هم)
            Bitmap sm = Bitmap.createScaledBitmap(b, b.getWidth() / 3, b.getHeight() / 3, true);
            java.io.ByteArrayOutputStream bo = new java.io.ByteArrayOutputStream();
            sm.compress(Bitmap.CompressFormat.JPEG, 70, bo);
            String b64 = android.util.Base64.encodeToString(bo.toByteArray(), android.util.Base64.NO_WRAP);
            for (int k = 0; k < b64.length(); k += 3000) android.util.Log.i("ReelFrames", i + ":" + b64.substring(k, Math.min(b64.length(), k + 3000)));
        }
        r.release();
        assertEquals(1080, w);
        assertEquals(1920, h);
        assertTrue("duration " + dur, dur > 7000 && dur < 9000);
        assertEquals("yes", audio);
    }
}
