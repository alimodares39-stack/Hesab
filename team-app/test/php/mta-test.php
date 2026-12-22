<?php
/**
 * فقط برای تست محلی (mu-plugin): هوش مصنوعی و منابع شبیه‌سازی‌شده از سرور تست Node، و مسیرهای کمکی /__test/*
 * هرگز روی سایت واقعی نصب نمی‌شود.
 */
if (!defined('MTA_TEST') || !MTA_TEST) return;
function mta_test_mock($path, $data) {
	$r = wp_remote_post('http://127.0.0.1:' . (getenv('MTA_MOCK_PORT') ?: '8098') . $path, ['timeout' => 30, 'body' => wp_json_encode($data), 'headers' => ['Content-Type' => 'application/json']]);
	if (is_wp_error($r)) throw new Exception('mock: ' . $r->get_error_message());
	$j = json_decode(wp_remote_retrieve_body($r), true);
	if (!is_array($j)) throw new Exception('mock: bad json');
	if (isset($j['__error'])) throw new Exception($j['__error']);
	return $j;
}
add_filter('mta_ai_run', function ($v, $model, $payload) { return mta_test_mock('/ai', ['model' => $model, 'payload' => $payload]); }, 10, 3);
add_filter('mta_ai_available', function () { return (bool) mta_test_mock('/ai-on', [])['on']; });
add_filter('mta_fetch', function ($v, $url, $args) { if (preg_match('#^http://localhost:#', $url)) return null; /* سرور قبلی محلی تست مرورگر */ return mta_test_mock('/fetch', ['url' => $url, 'args' => $args]); }, 10, 3);
add_action('plugins_loaded', function () {
	$path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
	if (strpos((string) $path, '/__test/') !== 0) return;
	global $wpdb;
	header('Content-Type: application/json');
	$in = json_decode(file_get_contents('php://input'), true) ?: [];
	if ($path === '/__test/reset') {
		foreach ($wpdb->get_col("SHOW TABLES LIKE '{$wpdb->prefix}mta\\_%'") as $t) $wpdb->query("DROP TABLE `$t`");
		foreach (['mta_db_ver', 'mta_ai', 'mta_setup_code'] as $o) delete_option($o);
		delete_transient('mta_ac_check');
		echo '{"ok":true}'; exit;
	}
	if ($path === '/__test/tick') { mta_install(); echo wp_json_encode(mta_ac_tick(mta_now())); exit; }
	if ($path === '/__test/sql') {
		$tables = ['users', 'sessions', 'areas', 'tasks', 'reports', 'lessons', 'meta', 'ai_usage', 'ac_sources', 'ac_items', 'ac_lessons', 'ac_daily', 'ac_progress', 'ac_attempts', 'ac_points', 'ac_notifs', 'ac_groups', 'ac_members', 'ac_holidays', 'ac_jobs', 'ac_log'];
		$sql = preg_replace_callback('/\b(' . implode('|', $tables) . ')\b(?![\'"])/', function ($m) { return '{' . $m[1] . '}'; }, $in['sql']);
		try {
			if (preg_match('/^\s*(SELECT|WITH)/i', $sql)) {
				$rows = $wpdb->get_results(mta_sql($sql, $in['args'] ?? []), ARRAY_A);
				if ($wpdb->last_error) throw new Exception($wpdb->last_error);
				foreach ($rows as &$r) foreach ($r as $k => $v) if (is_string($v) && preg_match('/^-?\d+(\.\d+)?$/', $v)) $r[$k] = $v + 0;
				echo wp_json_encode(['rows' => $rows], JSON_UNESCAPED_UNICODE);
			} else { echo wp_json_encode(['rows' => [], 'changes' => mta_run($sql, $in['args'] ?? [])]); }
		} catch (Throwable $e) { echo wp_json_encode(['error' => $e->getMessage() . ' | ' . $sql]); }
		exit;
	}
}, 0);
