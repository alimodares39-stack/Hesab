<?php
if (!defined('ABSPATH')) exit;

// ---------- دیتابیس: جدول‌های جداگانه با پیشوند mta_ (به جدول‌های سایت دست نمی‌زند) ----------
function mta_t($name) { global $wpdb; return $wpdb->prefix . 'mta_' . $name; }

// ستون‌هایی که عددی‌اند (مقدارهای MySQL به صورت متن برمی‌گردند؛ اپ عدد می‌خواهد)
const MTA_INT_COLS = ['active', 'sort', 'created_at', 'updated_at', 'n', 'c', 'enabled', 'last_at', 'last_ok_at', 'last_count', 'fetched_at',
	'reviewed_at', 'edited', 'published_at', 'deadline_at', 'closed', 'manual', 'viewed_at', 'completed_at', 'score', 'total', 'first', 'pts',
	'read_at', 'pushed_at', 'attempts', 'next_at', 'ts', 'pubs', 'seq', 'p', 't', 'cnt'];

/** SQL با {جدول} و ? ؛ مقدارها امن جایگذاری می‌شوند. */
function mta_sql($sql, $args = []) {
	global $wpdb;
	$sql = preg_replace_callback('/\{([a-z_]+)\}/', function ($m) { return mta_t($m[1]); }, $sql);
	if (!$args) return $sql;
	$parts = explode('?', $sql);
	if (count($parts) - 1 !== count($args)) throw new Exception('SQL args mismatch: ' . $sql);
	$out = $parts[0];
	foreach ($args as $i => $a) {
		if ($a === null) $v = 'NULL';
		elseif (is_bool($a)) $v = $a ? '1' : '0';
		elseif (is_int($a)) $v = (string) $a;
		elseif (is_float($a)) $v = is_finite($a) ? (string) $a : '0';
		else $v = $wpdb->prepare('%s', (string) $a);
		$out .= $v . $parts[$i + 1];
	}
	return $wpdb->remove_placeholder_escape($out);
}
function mta_cast_row($r) {
	if (!$r) return $r;
	foreach ($r as $k => $v) if ($v !== null && in_array($k, MTA_INT_COLS, true) && is_numeric($v)) $r[$k] = $v + 0;
	return $r;
}
function mta_all($sql, $args = []) {
	global $wpdb;
	$rows = $wpdb->get_results(mta_sql($sql, $args), ARRAY_A);
	if ($wpdb->last_error) throw new Exception('DB: ' . $wpdb->last_error);
	return array_map('mta_cast_row', $rows ?: []);
}
function mta_first($sql, $args = []) { $r = mta_all($sql, $args); return $r ? $r[0] : null; }
function mta_val($sql, $args = []) { $r = mta_first($sql, $args); return $r ? reset($r) : null; }
/** اجرای دستور؛ تعداد ردیف‌های تغییرکرده را برمی‌گرداند. */
function mta_run($sql, $args = []) {
	global $wpdb;
	$n = $wpdb->query(mta_sql($sql, $args));
	if ($n === false) throw new Exception('DB: ' . $wpdb->last_error);
	return (int) $n;
}
function mta_tx($fn) {
	global $wpdb;
	$wpdb->query('START TRANSACTION');
	try { $r = $fn(); $wpdb->query('COMMIT'); return $r; }
	catch (Throwable $e) { $wpdb->query('ROLLBACK'); throw $e; }
}
function mta_in($arr) { return implode(',', array_fill(0, max(1, count($arr)), '?')); }

const MTA_DB_VER = 1;
function mta_install($force = false) {
	static $done = false;
	if ($done) return;
	$done = true;
	if (!$force && (int) get_option('mta_db_ver', 0) >= MTA_DB_VER) return;
	global $wpdb;
	$cs = $wpdb->get_charset_collate();
	$id = 'VARCHAR(100) NOT NULL';
	$tables = [
		"users (id $id PRIMARY KEY, name VARCHAR(120) NOT NULL, username VARCHAR(60) NOT NULL, pass VARCHAR(128) NOT NULL DEFAULT '', salt VARCHAR(64) NOT NULL DEFAULT '', role VARCHAR(20) NOT NULL DEFAULT 'employee', areas VARCHAR(400) DEFAULT '', active TINYINT DEFAULT 1, created_at BIGINT, migrated TINYINT DEFAULT 0, UNIQUE KEY username (username))",
		"sessions (token VARCHAR(80) NOT NULL PRIMARY KEY, user_id VARCHAR(100) NOT NULL, created_at BIGINT, KEY user_id (user_id))",
		"areas (id $id PRIMARY KEY, name VARCHAR(200) NOT NULL, sort INT DEFAULT 0)",
		"tasks (id $id PRIMARY KEY, area VARCHAR(100), kind VARCHAR(20), title TEXT, target TEXT, assignee VARCHAR(100) DEFAULT '', active TINYINT DEFAULT 1, sort INT DEFAULT 0)",
		"reports (id $id PRIMARY KEY, user_id VARCHAR(100), task_id VARCHAR(100), task_title TEXT, area VARCHAR(100), date VARCHAR(10), status VARCHAR(20), value VARCHAR(60), note TEXT, admin_comment TEXT, updated_at BIGINT, KEY rep_date (date), KEY rep_user (user_id, date))",
		"lessons (id $id PRIMARY KEY, area VARCHAR(100) DEFAULT '', topic VARCHAR(40) DEFAULT 'sales', title TEXT, body MEDIUMTEXT, exercise TEXT, metric VARCHAR(300) DEFAULT '', sort INT DEFAULT 0, active TINYINT DEFAULT 1)",
		"meta (k VARCHAR(100) NOT NULL PRIMARY KEY, v LONGTEXT)",
		"ai_usage (user_id VARCHAR(120) NOT NULL, date VARCHAR(10) NOT NULL, n INT DEFAULT 0, PRIMARY KEY (user_id, date))",
		"ac_sources (id $id PRIMARY KEY, name VARCHAR(200), url TEXT, kind VARCHAR(10) DEFAULT 'rss', pattern TEXT, enabled TINYINT DEFAULT 1, last_at BIGINT, last_ok_at BIGINT, last_error TEXT, last_count INT DEFAULT 0, seq BIGINT DEFAULT 0)",
		"ac_items (id $id PRIMARY KEY, source_id VARCHAR(100), url TEXT, title TEXT, norm TEXT, summary TEXT, body MEDIUMTEXT, pub_date VARCHAR(10) DEFAULT '', fetched_at BIGINT, status VARCHAR(20) DEFAULT 'new', reason TEXT, KEY st (status, pub_date))",
		"ac_lessons (id $id PRIMARY KEY, topic VARCHAR(40), title TEXT, norm TEXT, summary TEXT, body MEDIUMTEXT, example TEXT, technique TEXT, exercise TEXT, keypoints TEXT, quiz MEDIUMTEXT, source_name VARCHAR(300) DEFAULT '', source_url TEXT, source_title TEXT, source_date VARCHAR(10) DEFAULT '', origin VARCHAR(20) DEFAULT 'ai', status VARCHAR(20) DEFAULT 'draft', model VARCHAR(120) DEFAULT '', created_at BIGINT, reviewed_by VARCHAR(100) DEFAULT '', reviewed_at BIGINT, edited TINYINT DEFAULT 0, note TEXT)",
		"ac_daily (id $id PRIMARY KEY, date VARCHAR(10), group_id VARCHAR(100), lesson_id VARCHAR(100), published_at BIGINT, deadline_at BIGINT, closed TINYINT DEFAULT 0, manual TINYINT DEFAULT 0, UNIQUE KEY dg (date, group_id))",
		"ac_progress (user_id VARCHAR(100) NOT NULL, daily_id VARCHAR(100) NOT NULL, lesson_id VARCHAR(100), date VARCHAR(10), viewed_at BIGINT, completed_at BIGINT, status VARCHAR(20), score INT, total INT, PRIMARY KEY (user_id, daily_id))",
		"ac_attempts (id $id PRIMARY KEY, user_id VARCHAR(100), lesson_id VARCHAR(100), daily_id VARCHAR(100) DEFAULT '', topic VARCHAR(40), answers TEXT, score INT, total INT, first TINYINT DEFAULT 0, created_at BIGINT, KEY au (user_id, created_at))",
		"ac_points (id VARCHAR(191) NOT NULL PRIMARY KEY, user_id VARCHAR(100), date VARCHAR(10), kind VARCHAR(20), pts INT, ref VARCHAR(100), created_at BIGINT, KEY pd (date))",
		"ac_notifs (id VARCHAR(191) NOT NULL PRIMARY KEY, user_id VARCHAR(100), kind VARCHAR(20), title TEXT, body TEXT, created_at BIGINT, read_at BIGINT NULL, pushed_at BIGINT NULL, KEY nu (user_id, created_at))",
		"ac_groups (id $id PRIMARY KEY, name VARCHAR(120), topics TEXT, workdays VARCHAR(40) DEFAULT '6,0,1,2,3,4', active TINYINT DEFAULT 1, seq BIGINT DEFAULT 0)",
		"ac_members (user_id VARCHAR(100) NOT NULL PRIMARY KEY, group_id VARCHAR(100))",
		"ac_holidays (date VARCHAR(10) NOT NULL PRIMARY KEY, note VARCHAR(200))",
		"ac_jobs (k VARCHAR(100) NOT NULL PRIMARY KEY, status VARCHAR(20), attempts INT DEFAULT 0, last_error TEXT, next_at BIGINT DEFAULT 0, updated_at BIGINT, data TEXT)",
		"ac_log (id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY, ts BIGINT, level VARCHAR(10), kind VARCHAR(20), msg TEXT, user_id VARCHAR(100) DEFAULT '')",
	];
	foreach ($tables as $t) {
		$wpdb->query('CREATE TABLE IF NOT EXISTS ' . mta_t(strtok($t, ' ')) . substr($t, strpos($t, ' ')) . ' ' . $cs);
		if ($wpdb->last_error) throw new Exception('DB install: ' . $wpdb->last_error);
	}
	update_option('mta_db_ver', MTA_DB_VER, false);
}
