package ir.team.barnameh;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * اعلان‌های آکادمی (درس جدید، یادآوری‌ها) بدون Firebase:
 * هر ۱۵ دقیقه (کمترین فاصله مجاز اندروید) از سرور تیم می‌پرسد اعلان تازه‌ای هست یا نه.
 * سرور هر اعلان را فقط یک بار تحویل می‌دهد، پس اعلان تکراری نمی‌آید.
 */
public class NotifJob extends JobService {
    static final int JOB_ID = 7301;
    static final String PREFS = "push", CHANNEL = "academy";

    static void schedule(Context c, String server, String token) {
        SharedPreferences p = c.getSharedPreferences(PREFS, MODE_PRIVATE);
        p.edit().putString("server", server).putString("token", token).apply();
        JobScheduler js = (JobScheduler) c.getSystemService(JOB_SCHEDULER_SERVICE);
        if (js == null) return;
        for (JobInfo j : js.getAllPendingJobs()) if (j.getId() == JOB_ID) return; // قبلاً زمان‌بندی شده
        JobInfo.Builder b = new JobInfo.Builder(JOB_ID, new ComponentName(c, NotifJob.class))
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                .setPeriodic(15 * 60 * 1000L)
                .setPersisted(true);
        js.schedule(b.build());
    }

    static void cancel(Context c) {
        c.getSharedPreferences(PREFS, MODE_PRIVATE).edit().remove("server").remove("token").apply();
        JobScheduler js = (JobScheduler) c.getSystemService(JOB_SCHEDULER_SERVICE);
        if (js != null) js.cancel(JOB_ID);
    }

    @Override
    public boolean onStartJob(final JobParameters params) {
        new Thread(() -> {
            try { poll(this); } catch (Exception ignored) {}
            jobFinished(params, false);
        }).start();
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) { return true; }

    static void poll(Context c) throws Exception {
        SharedPreferences p = c.getSharedPreferences(PREFS, MODE_PRIVATE);
        String server = p.getString("server", ""), token = p.getString("token", "");
        if (server.isEmpty() || token.isEmpty() || !server.startsWith("http")) return;
        HttpURLConnection h = (HttpURLConnection) new URL(server.replaceAll("/+$", "") + "/api/ac/push").openConnection();
        h.setConnectTimeout(15000); h.setReadTimeout(20000);
        h.setRequestMethod("POST"); h.setDoOutput(true);
        h.setRequestProperty("Content-Type", "application/json");
        h.setRequestProperty("Authorization", "Bearer " + token);
        h.setRequestProperty("X-Auth-Token", token); // بعضی هاست‌ها Authorization را حذف می‌کنند
        try (OutputStream o = h.getOutputStream()) { o.write("{}".getBytes("UTF-8")); }
        int code = h.getResponseCode();
        if (code == 401) { cancel(c); return; } // از حساب خارج شده
        if (code != 200) return;
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        try (InputStream in = h.getInputStream()) { byte[] b = new byte[8192]; int n; while ((n = in.read(b)) > 0) buf.write(b, 0, n); }
        JSONArray items = new JSONObject(buf.toString("UTF-8")).optJSONArray("items");
        if (items == null || items.length() == 0) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel(CHANNEL) == null) {
            NotificationChannel ch = new NotificationChannel(CHANNEL, "آموزش روزانه", NotificationManager.IMPORTANCE_DEFAULT);
            ch.setDescription("درس جدید و یادآوری مهلت");
            nm.createNotificationChannel(ch);
        }
        Intent open = new Intent(c, MainActivity.class).putExtra("tab", "learn").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationManagerCompat nmc = NotificationManagerCompat.from(c);
        if (!nmc.areNotificationsEnabled()) return;
        for (int i = 0; i < items.length(); i++) {
            JSONObject it = items.getJSONObject(i);
            String title = it.optString("title"), body = it.optString("body");
            NotificationCompat.Builder nb = new NotificationCompat.Builder(c, CHANNEL)
                    .setSmallIcon(R.drawable.ic_notif).setContentTitle(title).setContentText(body)
                    .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
                    .setContentIntent(pi).setAutoCancel(true);
            try { nmc.notify(it.optString("id").hashCode(), nb.build()); } catch (SecurityException ignored) {}
        }
    }
}
