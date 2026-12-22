<?php
if (!defined('ABSPATH')) exit;

// ---------- زمان (میلی‌ثانیه، مثل نسخه Cloudflare) ----------
function mta_now() {
	// فقط در محیط تست (ثابت MTA_TEST در wp-config) ساعت مجازی از سرآیند خوانده می‌شود
	if (defined('MTA_TEST') && MTA_TEST) {
		if (!empty($GLOBALS['mta_test_now'])) return (int) $GLOBALS['mta_test_now'];
		if (!empty($_SERVER['HTTP_X_TEST_NOW'])) return (int) $_SERVER['HTTP_X_TEST_NOW'];
	}
	return (int) round(microtime(true) * 1000);
}
function mta_tparts($ms) {
	$s = intdiv((int) $ms, 1000) + MTA_TZ_MIN * 60;
	return ['date' => gmdate('Y-m-d', $s), 'hm' => gmdate('H:i', $s), 'dow' => (int) gmdate('w', $s)];
}
function mta_tts($date, $hm) {
	[$h, $m] = array_map('intval', explode(':', $hm));
	return (strtotime($date . ' 00:00:00 UTC') + (($h * 60 + $m) - MTA_TZ_MIN) * 60) * 1000;
}
function mta_addd($d, $n) { return gmdate('Y-m-d', strtotime($d . ' 00:00:00 UTC') + $n * 86400); }
function mta_dow($d) { return (int) gmdate('w', strtotime($d . ' 00:00:00 UTC')); }
function mta_weeksat($d) { return mta_addd($d, -((mta_dow($d) + 1) % 7)); }
function mta_today() { return mta_tparts(mta_now())['date']; }
function mta_iso_date($s) { $t = strtotime((string) $s); return $t ? gmdate('Y-m-d', $t) : ''; }
function mta_ms_date($ms) { return gmdate('Y-m-d', intdiv((int) $ms, 1000)); }

// تبدیل میلادی به شمسی (الگوریتم استاندارد)
function mta_jparts($d) {
	[$gy, $gm, $gd] = array_map('intval', explode('-', $d));
	$g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
	$gy2 = ($gm > 2) ? ($gy + 1) : $gy;
	$days = 355666 + (365 * $gy) + intdiv($gy2 + 3, 4) - intdiv($gy2 + 99, 100) + intdiv($gy2 + 399, 400) + $gd + $g_d_m[$gm - 1];
	$jy = -1595 + (33 * intdiv($days, 12053));
	$days %= 12053;
	$jy += 4 * intdiv($days, 1461);
	$days %= 1461;
	if ($days > 365) { $jy += intdiv($days - 1, 365); $days = ($days - 1) % 365; }
	if ($days < 186) { $jm = 1 + intdiv($days, 31); $jd = 1 + ($days % 31); }
	else { $jm = 7 + intdiv($days - 186, 30); $jd = 1 + (($days - 186) % 30); }
	return ['y' => $jy, 'm' => $jm, 'd' => $jd];
}
function mta_jmonth_start($d) { $x = $d; for ($i = 0; $i < 32 && mta_jparts($x)['d'] !== 1; $i++) $x = mta_addd($x, -1); return $x; }

// ---------- شناسه و متن ----------
function mta_rid($n = 24) { return bin2hex(random_bytes($n)); }
function mta_ok_id($v, $allow_empty = false) {
	if ($allow_empty && ($v === '' || $v === null)) return true;
	return is_string($v) || is_int($v) ? (bool) preg_match('/^[A-Za-z0-9_-]{1,40}$/', (string) $v) : false;
}
function mta_ok_ids($v) { foreach (array_filter(explode(',', (string) $v), 'strlen') as $x) if (!mta_ok_id($x)) return false; return true; }
function mta_str($v, $max = 2000) {
	if (is_array($v) || is_object($v)) $v = '';
	if (is_bool($v)) $v = $v ? 'true' : '';
	return mb_substr((string) ($v ?? ''), 0, $max);
}
function mta_ascii_digits($s) { return strtr((string) $s, ['۰' => '0', '۱' => '1', '۲' => '2', '۳' => '3', '۴' => '4', '۵' => '5', '۶' => '6', '۷' => '7', '۸' => '8', '۹' => '9', '٠' => '0', '١' => '1', '٢' => '2', '٣' => '3', '٤' => '4', '٥' => '5', '٦' => '6', '٧' => '7', '٨' => '8', '٩' => '9']); }
function mta_fa_digits($s) { return strtr((string) $s, ['0' => '۰', '1' => '۱', '2' => '۲', '3' => '۳', '4' => '۴', '5' => '۵', '6' => '۶', '7' => '۷', '8' => '۸', '9' => '۹']); }
function mta_clean($v, $max) {
	$s = is_array($v) || is_object($v) ? '' : (string) ($v ?? '');
	$s = preg_replace('/<[^>]*>/u', ' ', $s);
	$s = preg_replace('/[\x{0000}-\x{0008}\x{000b}\x{000c}\x{000e}-\x{001f}<>]/u', ' ', $s);
	$s = preg_replace('/[ \t]+/u', ' ', $s);
	$s = preg_replace('/\n{3,}/u', "\n\n", $s);
	return mb_substr(trim((string) $s), 0, $max);
}
function mta_decode_ent($s) {
	$s = preg_replace('/<!\[CDATA\[([\s\S]*?)\]\]>/', '$1', (string) $s);
	return html_entity_decode($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}
function mta_html_text($h) {
	$h = preg_replace('/<(script|style|noscript|svg|nav|footer|header|form)[\s\S]*?<\/\1>/i', ' ', (string) $h);
	$h = preg_replace('/<br\s*\/?>|<\/p>|<\/h\d>|<\/li>/i', "\n", $h);
	$h = preg_replace('/<[^>]+>/', ' ', $h);
	$h = mta_decode_ent($h);
	$h = preg_replace('/[ \t\r\f\v]+/u', ' ', $h);
	$h = preg_replace('/\n\s*\n+/u', "\n", $h);
	return trim($h);
}
function mta_norm_title($s) {
	$s = mb_strtolower((string) $s);
	$s = preg_replace('/[\x{064B}-\x{065F}\x{200c}]/u', '', $s);
	$s = preg_replace('/[^\p{L}\p{N}]+/u', ' ', $s);
	return trim($s);
}
function mta_similar($a, $b) {
	$f = function ($x) { return array_unique(array_filter(explode(' ', mta_norm_title($x)), function ($w) { return mb_strlen($w) > 2; })); };
	$A = $f($a); $B = $f($b);
	if (!$A || !$B) return 0;
	$n = count(array_intersect($A, $B));
	return $n / (count($A) + count($B) - $n);
}
function mta_words($s) { return count(preg_split('/\s+/u', trim((string) $s), -1, PREG_SPLIT_NO_EMPTY)); }
function mta_persian_ratio($s) {
	$l = preg_match_all('/\p{L}/u', (string) $s);
	if (!$l) return 0;
	return preg_match_all('/[\x{0600}-\x{06FF}]/u', (string) $s) / $l;
}
function mta_parse_j($s, $d) { $v = json_decode((string) $s, true); return $v === null ? $d : $v; }

// رمز عبور: همان PBKDF2 نسخه Cloudflare (SHA-256، ۱۰۰۰۰ دور) تا رمزهای منتقل‌شده هم کار کنند
function mta_hash_pass($pw, $salt) { return hash_pbkdf2('sha256', (string) $pw, (string) $salt, 10000, 64); }

// ثابت‌ها و داده‌های ساخته‌شده با build.js (همان مقدارهای نسخه Cloudflare)
function mta_data($name) {
	static $cache = [];
	if (!isset($cache[$name])) {
		$f = MTA_DIR . '/data/' . $name . '.json';
		$cache[$name] = file_exists($f) ? json_decode(file_get_contents($f), true) : [];
	}
	return $cache[$name];
}
function mta_c($k) { $c = mta_data('consts'); return $c[$k] ?? null; }
function mta_err($msg, $status = 400) { throw new MTA_Error($msg, $status); }
function mta_meta_get($k) { return mta_val('SELECT v FROM {meta} WHERE k = ?', [$k]); }
function mta_meta_set($k, $v) { mta_run('INSERT INTO {meta} (k,v) VALUES (?,?) ON DUPLICATE KEY UPDATE v = VALUES(v)', [$k, (string) $v]); }
function mta_meta_add($k, $v) { return mta_run('INSERT IGNORE INTO {meta} (k,v) VALUES (?,?)', [$k, (string) $v]); }
/** مقدار «درست» به سبک جاوااسکریپت (برای فیلدهای true/false اپ) */
function mta_truthy($v) { return !($v === null || $v === false || $v === 0 || $v === '' || $v === 0.0 || (is_float($v) && is_nan($v))); }
