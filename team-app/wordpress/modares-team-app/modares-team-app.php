<?php
/**
 * Plugin Name: اپ تیم مدرس (برنامه کار و آکادمی آموزش)
 * Description: سرور اپ «برنامه کار تیم» روی همین سایت: کارها، گزارش‌ها، آموزش روزانه و آکادمی هوشمند. چون سرور سایت داخل ایران است، با قطع اینترنت بین‌الملل هم اپ کار می‌کند. نشانی اپ: /team/ و API: /api/. با غیرفعال کردن افزونه، سایت و فروشگاه دست نمی‌خورند و داده‌ها در جدول‌های جداگانه می‌مانند.
 * Version: 1.0.0
 * Author: Claude (for Ashraf Modares)
 * Requires PHP: 7.4
 */
if (!defined('ABSPATH')) exit;

define('MTA_VER', '1.0.0');
define('MTA_DIR', __DIR__);
const MTA_TZ_MIN = 210; // تهران، بدون ساعت تابستانی

require_once MTA_DIR . '/includes/db.php';
require_once MTA_DIR . '/includes/util.php';
require_once MTA_DIR . '/includes/core.php';
require_once MTA_DIR . '/includes/ai.php';
require_once MTA_DIR . '/includes/academy.php';
require_once MTA_DIR . '/includes/academy-api.php';

// ---------- مسیرها: /api/* و /team ----------
// پیش از بارگذاری قالب و ووکامرس پاسخ داده می‌شود تا سریع باشد و با صفحه‌های سایت تداخل نکند.
add_action('plugins_loaded', 'mta_route', 1);
function mta_route() {
	$uri = isset($_SERVER['REQUEST_URI']) ? (string) $_SERVER['REQUEST_URI'] : '';
	$path = (string) parse_url($uri, PHP_URL_PATH);
	$home = (string) parse_url(home_url('/'), PHP_URL_PATH); // اگر وردپرس در زیرپوشه باشد
	if ($home !== '/' && $home !== '' && strpos($path, rtrim($home, '/')) === 0) $path = substr($path, strlen(rtrim($home, '/')));
	if (strpos($path, '/api/') === 0) { mta_serve_api(substr($path, 5)); exit; }
	if ($path === '/team' || $path === '/team/') { mta_serve_app(); exit; }
}

function mta_nocache() {
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
	header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
	header('X-LiteSpeed-Cache-Control: no-cache');
	header('Pragma: no-cache');
}
function mta_cors() {
	header('Access-Control-Allow-Origin: *');
	header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
	header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Auth-Token');
	header('Access-Control-Max-Age: 86400');
}

function mta_serve_app() {
	mta_nocache();
	header('Content-Type: text/html; charset=utf-8');
	$f = MTA_DIR . '/app/index.html';
	$html = file_exists($f) ? file_get_contents($f) : '<p>app missing</p>';
	// آدرس سرور همین سایت است (اپ در مرورگر هم کار می‌کند)
	echo str_replace("'__SERVER__'", json_encode(home_url(''), JSON_UNESCAPED_SLASHES), $html);
}

class MTA_Error extends Exception {
	public $status;
	function __construct($msg, $status = 400) { parent::__construct($msg); $this->status = $status; }
}

function mta_send($data, $status = 200) {
	if (!headers_sent()) {
		status_header($status);
		header('Content-Type: application/json; charset=utf-8');
	}
	echo wp_json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}

function mta_serve_api($path) {
	mta_nocache();
	mta_cors();
	if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { status_header(204); exit; }
	@set_time_limit(150);
	ignore_user_abort(true);
	$status = 200; $out = null;
	try {
		mta_install();
		$body = [];
		if ($_SERVER['REQUEST_METHOD'] === 'POST') {
			$raw = file_get_contents('php://input');
			$j = json_decode($raw, true);
			if (is_array($j)) $body = $j;
		}
		$out = mta_handle_api($path, $body);
	} catch (MTA_Error $e) {
		$status = $e->status; $out = ['error' => $e->getMessage()];
	} catch (Throwable $e) {
		$status = 500; $out = ['error' => 'خطای سرور: ' . $e->getMessage()];
	}
	mta_send($out, $status);
	// پس از فرستادن پاسخ: جلو بردن زمان‌بندی آکادمی (اگر کران سایت دیر اجرا شود)
	if (function_exists('fastcgi_finish_request')) { @fastcgi_finish_request(); }
	elseif (function_exists('litespeed_finish_request')) { @litespeed_finish_request(); }
	try { mta_ac_maybe_tick(); } catch (Throwable $e) {}
}

// ---------- زمان‌بندی با کران وردپرس (هر ۱۵ دقیقه) ----------
add_filter('cron_schedules', function ($s) {
	$s['mta_15min'] = ['interval' => 900, 'display' => 'هر ۱۵ دقیقه (اپ تیم)'];
	return $s;
});
add_action('mta_tick', function () {
	try { mta_install(); mta_ac_tick(mta_now()); }
	catch (Throwable $e) { mta_ac_log('error', 'cron', 'اجرای زمان‌بندی ناموفق: ' . $e->getMessage(), '', mta_now()); }
});
add_action('init', function () {
	if (!wp_next_scheduled('mta_tick')) wp_schedule_event(time() + 60, 'mta_15min', 'mta_tick');
});
register_activation_hook(__FILE__, function () {
	mta_install(true);
	if (!wp_next_scheduled('mta_tick')) wp_schedule_event(time() + 60, 'mta_15min', 'mta_tick');
});
register_deactivation_hook(__FILE__, function () {
	wp_clear_scheduled_hook('mta_tick'); // داده‌ها حذف نمی‌شوند
});
