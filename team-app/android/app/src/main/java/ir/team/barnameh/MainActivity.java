package ir.team.barnameh;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.app.AlertDialog;
import android.webkit.JsResult;
import android.webkit.WebChromeClient;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import androidx.webkit.WebViewAssetLoader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.graphics.Bitmap;
import android.media.MediaMetadataRetriever;
import android.os.Build;
import android.provider.MediaStore;

public class MainActivity extends Activity {
    private WebView web;
    private static final int PICK_VIDEOS = 41;
    // کلیپ‌های انتخاب‌شده برای ادیتور (فقط در همین اجرای اپ؛ اجازه خواندنشان با بسته شدن اپ تمام می‌شود)
    private final Map<String, Uri> clips = new HashMap<>();
    private ReelMaker reelMaker;
    private File lastReel;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(android.graphics.Color.BLACK);
        setContentView(web);
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsConfirm(WebView v, String url, String msg, final JsResult res) {
                new AlertDialog.Builder(MainActivity.this).setMessage(msg)
                        .setPositiveButton("بله", (d, w) -> res.confirm())
                        .setNegativeButton("خیر", (d, w) -> res.cancel())
                        .setOnCancelListener(d -> res.cancel()).show();
                return true;
            }
            @Override
            public boolean onJsAlert(WebView v, String url, String msg, final JsResult res) {
                new AlertDialog.Builder(MainActivity.this).setMessage(msg)
                        .setPositiveButton("باشه", (d, w) -> res.confirm())
                        .setOnCancelListener(d -> res.cancel()).show();
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return loader.shouldInterceptRequest(r.getUrl());
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("appassets.androidplatform.net".equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;
            }
        });
        if (b != null) web.restoreState(b);
        else web.loadUrl("https://appassets.androidplatform.net/assets/index.html" + ("learn".equals(getIntent().getStringExtra("tab")) ? "#learn" : ""));
    }

    private void toJs(String event, JSONObject data) {
        String js = "window.onNative&&window.onNative(" + JSONObject.quote(event) + "," + JSONObject.quote(data.toString()) + ")";
        runOnUiThread(() -> web.evaluateJavascript(js, null));
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != PICK_VIDEOS) return;
        final java.util.List<Uri> picked = new java.util.ArrayList<>();
        if (res == RESULT_OK && data != null) {
            if (data.getClipData() != null) for (int i = 0; i < data.getClipData().getItemCount() && i < 12; i++) picked.add(data.getClipData().getItemAt(i).getUri());
            else if (data.getData() != null) picked.add(data.getData());
        }
        new Thread(() -> {
            JSONArray arr = new JSONArray();
            for (Uri u : picked) {
                MediaMetadataRetriever r = new MediaMetadataRetriever();
                try {
                    r.setDataSource(this, u);
                    long dur = Long.parseLong(r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION));
                    Bitmap f = r.getFrameAtTime(Math.min(1_000_000L, dur * 500L), MediaMetadataRetriever.OPTION_CLOSEST_SYNC);
                    String thumb = "";
                    if (f != null) {
                        int tw = 240, th = Math.max(1, Math.round(240f * f.getHeight() / f.getWidth()));
                        Bitmap sm = Bitmap.createScaledBitmap(f, tw, th, true);
                        java.io.ByteArrayOutputStream bo = new java.io.ByteArrayOutputStream();
                        sm.compress(Bitmap.CompressFormat.JPEG, 70, bo);
                        thumb = "data:image/jpeg;base64," + Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP);
                    }
                    String id = "c" + Long.toString(System.nanoTime(), 36);
                    synchronized (clips) { clips.put(id, u); }
                    arr.put(new JSONObject().put("id", id).put("dur", dur / 1000.0).put("thumb", thumb));
                } catch (Exception e) { /* فایل خراب یا غیرویدیو */ }
                finally { try { r.release(); } catch (Exception e) { } }
            }
            try { toJs("picked", new JSONObject().put("clips", arr).put("asked", picked.size())); } catch (Exception e) { }
        }).start();
    }

    private void saveToGallery(File f) throws Exception {
        if (Build.VERSION.SDK_INT < 29) return; // نسخه‌های قدیمی: فقط اشتراک‌گذاری
        ContentValues v = new ContentValues();
        v.put(MediaStore.Video.Media.DISPLAY_NAME, f.getName());
        v.put(MediaStore.Video.Media.MIME_TYPE, "video/mp4");
        v.put(MediaStore.Video.Media.RELATIVE_PATH, "Movies/AM Reels");
        v.put(MediaStore.Video.Media.IS_PENDING, 1);
        Uri u = getContentResolver().insert(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, v);
        if (u == null) throw new Exception("گالری در دسترس نیست");
        try (InputStream in = new FileInputStream(f); OutputStream out = getContentResolver().openOutputStream(u)) {
            byte[] buf = new byte[65536]; int n; while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        }
        v.clear(); v.put(MediaStore.Video.Media.IS_PENDING, 0);
        getContentResolver().update(u, v, null, null);
    }

    private Uri reelUri() { return androidx.core.content.FileProvider.getUriForFile(this, getPackageName() + ".files", lastReel); }

    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.onBack?window.onBack():false", v -> { if (!"true".equals(v)) MainActivity.super.onBackPressed(); });
    }

    // درخواست اجازه اعلان (اندروید ۱۳ به بعد) فقط یک بار و پس از ورود
    private void askNotifPermission() {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            android.content.SharedPreferences p = getSharedPreferences("push", MODE_PRIVATE);
            if (!p.getBoolean("asked", false)) { p.edit().putBoolean("asked", true).apply(); requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 77); }
        }
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (i != null && "learn".equals(i.getStringExtra("tab"))) web.evaluateJavascript("window.openLearn&&window.openLearn()", null);
    }

    class Bridge {
        @JavascriptInterface
        public void setPush(String server, String token) {
            if (server == null || token == null || token.isEmpty()) return;
            NotifJob.schedule(MainActivity.this, server, token);
            runOnUiThread(MainActivity.this::askNotifPermission);
        }

        @JavascriptInterface
        public void clearPush() { NotifJob.cancel(MainActivity.this); }

        @JavascriptInterface
        public boolean canEdit() { return Build.VERSION.SDK_INT >= 24; }

        @JavascriptInterface
        public void pickVideos() {
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).setType("video/*").addCategory(Intent.CATEGORY_OPENABLE)
                        .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try { startActivityForResult(Intent.createChooser(i, "انتخاب کلیپ‌ها"), PICK_VIDEOS); }
                catch (Exception e) { Toast.makeText(MainActivity.this, "برنامه گالری پیدا نشد", Toast.LENGTH_LONG).show(); }
            });
        }

        @JavascriptInterface
        public void makeReel(String planJson) {
            runOnUiThread(() -> {
                try {
                    if (reelMaker == null) reelMaker = new ReelMaker(MainActivity.this);
                    File dir = new File(getCacheDir(), "share"); dir.mkdirs();
                    File[] old = dir.listFiles();
                    if (old != null) for (File o : old) if (o.getName().startsWith("reel-") && System.currentTimeMillis() - o.lastModified() > 2L * 86400000L) o.delete();
                    File out = new File(dir, "reel-" + System.currentTimeMillis() + ".mp4");
                    Map<String, Uri> snap; synchronized (clips) { snap = new HashMap<>(clips); }
                    reelMaker.start(new JSONObject(planJson), snap, out, new ReelMaker.Callback() {
                        @Override public void onProgress(int p) { try { toJs("progress", new JSONObject().put("p", p)); } catch (Exception e) { } }
                        @Override public void onDone(File f, String error) {
                            if (f == null) { try { toJs("done", new JSONObject().put("ok", false).put("error", error)); } catch (Exception e) { } return; }
                            lastReel = f;
                            new Thread(() -> {
                                boolean saved = false;
                                try { saveToGallery(f); saved = Build.VERSION.SDK_INT >= 29; } catch (Exception e) { }
                                try { toJs("done", new JSONObject().put("ok", true).put("saved", saved).put("mb", Math.round(f.length() / 104857.6) / 10.0)); } catch (Exception e) { }
                            }).start();
                        }
                    });
                } catch (Exception e) {
                    try { toJs("done", new JSONObject().put("ok", false).put("error", String.valueOf(e.getMessage()))); } catch (Exception e2) { }
                }
            });
        }

        @JavascriptInterface
        public void cancelReel() { runOnUiThread(() -> { if (reelMaker != null) reelMaker.cancel(); }); }

        @JavascriptInterface
        public void shareReel(boolean instagram) {
            runOnUiThread(() -> {
                if (lastReel == null || !lastReel.exists()) { Toast.makeText(MainActivity.this, "اول ویدیو را بسازید", Toast.LENGTH_LONG).show(); return; }
                Intent i = new Intent(Intent.ACTION_SEND).setType("video/mp4").putExtra(Intent.EXTRA_STREAM, reelUri()).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                if (instagram) {
                    try { startActivity(new Intent(i).setPackage("com.instagram.android")); return; } catch (Exception e) { }
                }
                startActivity(Intent.createChooser(i, "ارسال ویدیو"));
            });
        }

        @JavascriptInterface
        public void playReel() {
            runOnUiThread(() -> {
                if (lastReel == null || !lastReel.exists()) return;
                try { startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(reelUri(), "video/mp4").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)); }
                catch (Exception e) { Toast.makeText(MainActivity.this, "پخش‌کننده ویدیو پیدا نشد", Toast.LENGTH_LONG).show(); }
            });
        }

        @JavascriptInterface
        public void copyText(String t) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                if (cm != null) { cm.setPrimaryClip(ClipData.newPlainText("caption", t)); Toast.makeText(MainActivity.this, "کپی شد", Toast.LENGTH_SHORT).show(); }
            });
        }

        // ذخیره فایل CSV گزارش در پوشه دانلودهای اپ و باز کردن پنجره اشتراک
        @JavascriptInterface
        public void shareFile(String name, String base64) {
            try {
                File dir = new File(getCacheDir(), "share"); dir.mkdirs();
                String safe = new File(name).getName().replaceAll("[^A-Za-z0-9._-]", "_");
                if (safe.isEmpty() || safe.startsWith(".")) safe = "report.csv";
                String base = safe.replaceAll("(?i)\\.csv$", "");
                if (base.length() < 3) base = "report";
                File f = File.createTempFile(base + "-", ".csv", dir); // ساخت اتمی فایل تازه: فایل قبلی که شاید به برنامه‌ای داده شده هرگز بازنویسی نمی‌شود
                try (FileOutputStream o = new FileOutputStream(f)) { o.write(Base64.decode(base64, Base64.DEFAULT)); }
                Uri uri = androidx.core.content.FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", f);
                Intent i = new Intent(Intent.ACTION_SEND).setType("text/csv").putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(i, name));
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "خطا: " + e.getMessage(), Toast.LENGTH_LONG).show());
            }
        }
    }
}
