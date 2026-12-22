<?php
if (!defined('ABSPATH')) exit;

// ---------- هوش مصنوعی ----------
// همان مدل‌های رایگان Workers AI نسخه Cloudflare، این بار از طریق API رسمی Cloudflare.
// شناسه حساب و توکن فقط در تنظیمات وردپرس (سمت سرور) ذخیره می‌شوند و هرگز به اپ فرستاده نمی‌شوند.
// هنگام قطع اینترنت بین‌الملل، هوش مصنوعی در دسترس نیست و اپ خودش به حالت بدون هوش مصنوعی می‌رود.

function mta_ai_cfg() {
	$c = get_option('mta_ai', []);
	return is_array($c) ? $c : [];
}
function mta_ai_available() {
	$c = mta_ai_cfg();
	return (bool) apply_filters('mta_ai_available', !empty($c['account']) && !empty($c['token'])); // تست‌ها با فیلتر
}
function mta_ai_text($r) {
	if (!is_array($r)) return '';
	if (isset($r['result']) && is_array($r['result'])) $r = $r['result'];
	if (isset($r['response'])) return is_string($r['response']) ? $r['response'] : (is_array($r['response']) ? $r['response'] : '');
	$c = $r['choices'][0]['message']['content'] ?? null;
	return is_string($c) ? $c : '';
}
function mta_parse_json_loose($t) {
	if (is_array($t)) return $t;
	$s = (string) $t; $a = strpos($s, '{'); $b = strrpos($s, '}');
	if ($a === false || $b === false || $b <= $a) return null;
	$j = json_decode(substr($s, $a, $b - $a + 1), true);
	return is_array($j) ? $j : null;
}
/** یک مدل را صدا می‌زند و متن پاسخ را برمی‌گرداند (یا خطا می‌دهد) */
function mta_ai_model($model, $sys, $user, $max_tokens, $temp) {
	$payload = ['messages' => [['role' => 'system', 'content' => $sys], ['role' => 'user', 'content' => $user]], 'max_tokens' => $max_tokens, 'temperature' => $temp];
	$r = apply_filters('mta_ai_run', null, $model, $payload);
	if ($r === null) {
		$c = mta_ai_cfg();
		if (empty($c['account']) || empty($c['token'])) throw new Exception('هوش مصنوعی وصل نیست (شناسه حساب و توکن Cloudflare در تنظیمات آکادمی)');
		$res = wp_remote_post('https://api.cloudflare.com/client/v4/accounts/' . rawurlencode($c['account']) . '/ai/run/' . $model, [
			'timeout' => 90, 'headers' => ['Authorization' => 'Bearer ' . $c['token'], 'Content-Type' => 'application/json'], 'body' => wp_json_encode($payload),
		]);
		if (is_wp_error($res)) throw new Exception('اتصال به هوش مصنوعی برقرار نشد: ' . $res->get_error_message());
		$code = wp_remote_retrieve_response_code($res);
		$r = json_decode(wp_remote_retrieve_body($res), true);
		if ($code !== 200 || !is_array($r) || (isset($r['success']) && !$r['success'])) {
			$m = is_array($r) && !empty($r['errors'][0]['message']) ? $r['errors'][0]['message'] : ('HTTP ' . $code);
			throw new Exception($m);
		}
	}
	$t = mta_ai_text($r);
	if (is_array($t)) return $t;
	if ((string) $t === '') throw new Exception('پاسخ خالی');
	return $t;
}
/** مدل‌ها را به ترتیب امتحان می‌کند؛ ['text'=>…, 'model'=>…] */
function mta_ai_run($sys, $user, $max_tokens, $temp) {
	if (!mta_ai_available()) throw new Exception('هوش مصنوعی وصل نیست (شناسه حساب و توکن Cloudflare در تنظیمات آکادمی)');
	$last = '';
	foreach (mta_c('AI_MODELS') as $model) {
		try { return ['text' => mta_ai_model($model, $sys, $user, $max_tokens, $temp), 'model' => $model]; }
		catch (Throwable $e) { $last = $model . ': ' . $e->getMessage(); }
	}
	throw new Exception($last ?: 'هوش مصنوعی پاسخ نداد');
}
