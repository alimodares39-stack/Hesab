<?php
if (!defined('ABSPATH')) exit;

// ================= بخش اصلی اپ: ورود، کارها، گزارش‌ها، آموزش روزانه =================
// ترجمه دقیق worker/src.js؛ پاسخ‌ها همان شکل JSON نسخه Cloudflare را دارند تا اپ بدون تغییر کار کند.

function mta_pub_user($u) {
	return ['id' => $u['id'], 'name' => $u['name'], 'username' => $u['username'], 'role' => $u['role'], 'areas' => $u['areas'] ?: '', 'active' => (int) $u['active']];
}

function mta_seed_core() {
	$areas = mta_c('SEED_AREAS'); $tasks = mta_c('SEED_TASKS');
	foreach ($areas as $i => $a) mta_run('INSERT IGNORE INTO {areas} (id,name,sort) VALUES (?,?,?)', [$a[0], $a[1], $i]);
	foreach ($tasks as $i => $t) mta_run("INSERT IGNORE INTO {tasks} (id,area,kind,title,target,assignee,active,sort) VALUES (?,?,?,?,?,'',1,?)", ['t' . ($i + 1), $t[0], $t[1], $t[2], $t[3], $i]);
}

function mta_seed_lessons() {
	static $done = false;
	if ($done) return;
	$lessons = mta_data('lessons');
	if (!mta_meta_get('lessons_v1')) {
		$by = [];
		foreach ($lessons as $l) $by[$l['id']] = $l;
		$order = array_values(array_filter(mta_c('LESSON_ORDER'), function ($id) use ($by) { return isset($by[$id]); }));
		foreach ($lessons as $l) if (!in_array($l['id'], $order, true)) $order[] = $l['id'];
		foreach ($order as $i => $id) {
			$l = $by[$id];
			mta_run('INSERT IGNORE INTO {lessons} (id,area,topic,title,body,exercise,metric,sort,active) VALUES (?,?,?,?,?,?,?,?,1)', [$l['id'], $l['area'], $l['topic'], $l['title'], $l['body'], $l['exercise'], $l['metric'], $i + 1]);
		}
		mta_meta_add('lessons_v1', '1');
	}
	if (!mta_meta_get('lessons_v2')) {
		foreach ($lessons as $l) {
			if (!preg_match('/^L-(3[1-9]|40)$/', $l['id'])) continue;
			if (mta_first('SELECT 1 AS x FROM {lessons} WHERE id = ?', [$l['id']])) continue;
			$sort = (int) mta_val('SELECT COALESCE(MAX(sort),0)+1 FROM {lessons}');
			mta_run('INSERT IGNORE INTO {lessons} (id,area,topic,title,body,exercise,metric,sort,active) VALUES (?,?,?,?,?,?,?,?,1)', [$l['id'], $l['area'], $l['topic'], $l['title'], $l['body'], $l['exercise'], $l['metric'], $sort]);
		}
		mta_meta_add('lessons_v2', '1');
	}
	$done = true;
}

function mta_auth() {
	$h = $_SERVER['HTTP_AUTHORIZATION'] ?? ($_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
	if (!$h && function_exists('getallheaders')) { foreach ((array) getallheaders() as $k => $v) if (strtolower($k) === 'authorization') $h = $v; }
	$t = trim(preg_replace('/^Bearer\s+/i', '', (string) $h));
	// بعضی هاست‌ها سرآیند Authorization را حذف می‌کنند؛ اپ همان توکن را در X-Auth-Token هم می‌فرستد
	if (!$t) $t = trim((string) ($_SERVER['HTTP_X_AUTH_TOKEN'] ?? ''));
	if (!$t || strlen($t) > 100) return null;
	$u = mta_first('SELECT u.* FROM {sessions} s JOIN {users} u ON u.id = s.user_id WHERE s.token = ? AND u.active = 1', [$t]);
	if ($u) $u['_token'] = $t;
	return $u;
}

function mta_new_session($u) {
	$token = mta_rid();
	if (!empty($u['pass'])) {
		// فقط اگر رمز هنوز همان رمزی است که بررسی شد
		$n = mta_run('INSERT INTO {sessions} (token, user_id, created_at) SELECT ?, id, ? FROM {users} WHERE id = ? AND pass = ? AND salt = ? AND active = 1', [$token, mta_now(), $u['id'], $u['pass'], $u['salt']]);
		if ($n !== 1) return null;
	} else {
		mta_run('INSERT INTO {sessions} (token, user_id, created_at) VALUES (?,?,?)', [$token, $u['id'], mta_now()]);
	}
	return ['token' => $token, 'user' => mta_pub_user($u)];
}

function mta_days_ago($d, $n) { return mta_addd($d, -$n); }

/** درخواست‌های API؛ خروجی آرایه‌ای است که JSON می‌شود. خطا با MTA_Error. */
function mta_handle_api($path, $body) {
	$count = function () { return (int) mta_val('SELECT COUNT(*) AS c FROM {users}'); };

	if ($path === 'status') return ['ok' => true, 'needsSetup' => $count() === 0, 'host' => 'wp'];

	if ($path === 'setup') {
		if ($count() > 0) mta_err('سرور قبلاً راه‌اندازی شده است.');
		$code = trim((string) get_option('mta_setup_code', ''));
		if ($code !== '' && mta_str($body['code'] ?? '', 200) !== mta_ascii_digits($code)) mta_err('کد راه‌اندازی اشتباه است.', 403);
		$name = mta_str($body['name'] ?? '', 80) ?: 'مدیر';
		$username = strtolower(mta_str($body['username'] ?? '', 40));
		$pw = mta_str($body['password'] ?? '', 100);
		if (!preg_match('/^[a-z0-9._-]{3,}$/', $username)) mta_err('نام کاربری باید حداقل ۳ حرف انگلیسی یا عدد باشد.');
		if (mb_strlen($pw) < 6) mta_err('رمز عبور حداقل ۶ حرف باشد.');
		$salt = mta_rid(8); $id = mta_rid(6);
		$areas = implode(',', array_map(function ($a) { return $a[0]; }, mta_c('SEED_AREAS')));
		$n = mta_run('INSERT INTO {users} (id,name,username,pass,salt,role,areas,active,created_at) SELECT ?,?,?,?,?,?,?,1,? FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM {users})',
			[$id, $name, $username, mta_hash_pass($pw, $salt), $salt, 'admin', $areas, mta_now()]);
		if (!$n) mta_err('سرور قبلاً راه‌اندازی شده است.');
		if (!(int) mta_val('SELECT COUNT(*) AS c FROM {areas}')) { try { mta_seed_core(); } catch (Throwable $e) {} }
		$u = mta_first('SELECT * FROM {users} WHERE id = ?', [$id]);
		return mta_new_session($u);
	}

	if ($path === 'login') {
		$username = strtolower(mta_str($body['username'] ?? '', 40));
		$pw = mta_str($body['password'] ?? '', 100);
		$u = mta_first('SELECT * FROM {users} WHERE username = ?', [$username]);
		if ($u && (int) $u['migrated'] && !hash_equals((string) $u['pass'], mta_hash_pass($pw, $u['salt']))) {
			// کاربر منتقل‌شده از سرور قبلی: رمز قدیمی با سرور قبلی بررسی و همین‌جا ذخیره می‌شود
			$u = mta_migrated_login($u, $pw);
		}
		if (!$u || !$u['pass'] || !hash_equals((string) $u['pass'], mta_hash_pass($pw, $u['salt']))) mta_err('نام کاربری یا رمز اشتباه است.', 401);
		if (!(int) $u['active']) mta_err('حساب شما غیرفعال است. با مدیر تماس بگیرید.', 403);
		$s = mta_new_session($u);
		if (!$s) mta_err('نام کاربری یا رمز اشتباه است.', 401);
		return $s;
	}

	$me = mta_auth();
	if (!$me) mta_err('ابتدا وارد شوید.', 401);
	$admin = $me['role'] === 'admin';

	if ($path === 'logout') { mta_run('DELETE FROM {sessions} WHERE token = ?', [$me['_token']]); return ['ok' => true]; }

	if ($path === 'bootstrap') {
		if ($admin && !(int) mta_val('SELECT COUNT(*) AS c FROM {areas}')) mta_seed_core();
		mta_seed_lessons();
		$from = mta_days_ago(mta_today(), 62);
		$areas = mta_all('SELECT id,name FROM {areas} ORDER BY sort, id');
		$tasks = mta_all('SELECT * FROM {tasks} ORDER BY sort, id');
		$users = $admin ? mta_all('SELECT * FROM {users} ORDER BY role, created_at') : mta_all('SELECT * FROM {users} WHERE id = ?', [$me['id']]);
		$reports = $admin ? mta_all('SELECT * FROM {reports} WHERE date >= ? ORDER BY date DESC, updated_at DESC', [$from])
			: mta_all('SELECT * FROM {reports} WHERE date >= ? AND user_id = ? ORDER BY date DESC, updated_at DESC', [$from, $me['id']]);
		$lessons = mta_all($admin ? 'SELECT * FROM {lessons} ORDER BY sort, id' : 'SELECT * FROM {lessons} WHERE active = 1 ORDER BY sort, id');
		$done = $admin ? mta_all("SELECT user_id, task_id, MAX(date) AS date FROM {reports} WHERE task_id LIKE 'L-%' AND status = 'done' GROUP BY user_id, task_id")
			: mta_all("SELECT user_id, task_id, MAX(date) AS date FROM {reports} WHERE task_id LIKE 'L-%' AND status = 'done' AND user_id = ? GROUP BY user_id, task_id", [$me['id']]);
		mta_ac_seed(mta_now());
		$unread = (int) mta_val('SELECT COUNT(*) AS c FROM {ac_notifs} WHERE user_id = ? AND read_at IS NULL', [$me['id']]);
		foreach ($reports as &$r) { $r['admin_comment'] = $r['admin_comment'] ?? ''; }
		unset($r);
		return ['host' => 'wp', 'user' => mta_pub_user($me), 'areas' => $areas, 'tasks' => $tasks, 'users' => array_map('mta_pub_user', $users), 'reports' => $reports, 'lessons' => $lessons, 'lessonsDone' => $done, 'acUnread' => $unread];
	}

	if ($path === 'report') {
		$id = mta_str($body['id'] ?? '', 40);
		if (!mta_ok_id($id) || !mta_ok_id($body['task_id'] ?? '', true) || !mta_ok_id($body['area'] ?? '', true)) mta_err('شناسه گزارش نامعتبر است.');
		$ex = mta_first('SELECT user_id FROM {reports} WHERE id = ?', [$id]);
		if ($ex && $ex['user_id'] !== $me['id'] && !$admin) mta_err('اجازه ویرایش این گزارش را ندارید.', 403);
		$status = in_array($body['status'] ?? '', ['done', 'partial', 'problem'], true) ? $body['status'] : 'done';
		$date = preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($body['date'] ?? '')) ? $body['date'] : mta_today();
		$owner = $ex ? $ex['user_id'] : $me['id'];
		$ok = $admin ? 1 : 0;
		// به‌روزرسانی فقط برای صاحب گزارش یا مدیر (شرط در خود دستور، برای درخواست‌های هم‌زمان)
		$cond = '(user_id = ' . mta_sql('?', [$me['id']]) . ' OR ' . $ok . ' = 1)';
		$set = [];
		foreach (['task_id', 'task_title', 'area', 'status', 'value', 'note', 'updated_at'] as $c) $set[] = "$c = IF($cond, VALUES($c), $c)";
		mta_run('INSERT INTO {reports} (id,user_id,task_id,task_title,area,date,status,value,note,admin_comment,updated_at) VALUES (?,?,?,?,?,?,?,?,?,\'\',?) ON DUPLICATE KEY UPDATE ' . implode(', ', $set),
			[$id, $owner, mta_str($body['task_id'] ?? '', 40), mta_str($body['task_title'] ?? '', 300), mta_str($body['area'] ?? '', 40), $date, $status, mta_str($body['value'] ?? '', 30), mta_str($body['note'] ?? '', 3000), mta_now()]);
		$now_owner = mta_val('SELECT user_id FROM {reports} WHERE id = ?', [$id]);
		if ($now_owner !== $me['id'] && !$admin) mta_err('اجازه ویرایش این گزارش را ندارید.', 403);
		return ['ok' => true];
	}

	if ($path === 'reel-plan') return mta_reel_plan($me, $body);

	// آکادمی هوشمند: مسیرهای ac/…
	if (strpos($path, 'ac/') === 0) return mta_academy_api($me, $admin, $path, $body);

	if ($path === 'password') {
		if (!hash_equals((string) $me['pass'], mta_hash_pass(mta_str($body['old'] ?? '', 100), $me['salt']))) mta_err('رمز فعلی اشتباه است.');
		if (mb_strlen(mta_str($body['new'] ?? '')) < 4) mta_err('رمز جدید حداقل ۴ حرف باشد.');
		$salt = mta_rid(8); $np = mta_hash_pass(mta_str($body['new'] ?? '', 100), $salt);
		$n = mta_run('UPDATE {users} SET pass = ?, salt = ?, migrated = 0 WHERE id = ? AND pass = ? AND salt = ?', [$np, $salt, $me['id'], $me['pass'], $me['salt']]);
		if ($n !== 1) mta_err('رمز در همین حین تغییر کرد؛ دوباره وارد شوید و تلاش کنید.', 409);
		mta_run('DELETE FROM {sessions} WHERE user_id = ? AND token != ?', [$me['id'], $me['_token']]);
		return ['ok' => true];
	}

	// ----- فقط مدیر -----
	if (!$admin) mta_err('این بخش فقط برای مدیر است.', 403);

	if ($path === 'comment') {
		if (!mta_ok_id($body['id'] ?? '')) mta_err('شناسه نامعتبر');
		mta_run('UPDATE {reports} SET admin_comment = ? WHERE id = ?', [mta_str($body['comment'] ?? '', 2000), mta_str($body['id'], 40)]);
		return ['ok' => true];
	}
	if ($path === 'task') {
		$id = mta_str($body['id'] ?? '', 40);
		if (!mta_ok_id($id) || !mta_ok_id($body['area'] ?? '', true) || !mta_ok_id($body['assignee'] ?? '', true)) mta_err('شناسه نامعتبر');
		if (mta_truthy($body['delete'] ?? null)) { mta_run('DELETE FROM {tasks} WHERE id = ?', [$id]); return ['ok' => true]; }
		$kind = in_array($body['kind'] ?? '', ['goal', 'daily', 'weekly'], true) ? $body['kind'] : 'daily';
		$sort = (int) mta_val('SELECT COALESCE(MAX(sort),0)+1 FROM {tasks}');
		mta_run('INSERT INTO {tasks} (id,area,kind,title,target,assignee,active,sort) VALUES (?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE area=VALUES(area), kind=VALUES(kind), title=VALUES(title), target=VALUES(target), assignee=VALUES(assignee), active=VALUES(active)',
			[$id, mta_str($body['area'] ?? '', 40), $kind, mta_str($body['title'] ?? '', 300), mta_str($body['target'] ?? '', 1000), mta_str($body['assignee'] ?? '', 40), mta_truthy($body['active'] ?? null) ? 1 : 0, $sort]);
		return ['ok' => true];
	}
	if ($path === 'lesson') {
		$id = mta_str($body['id'] ?? '', 40);
		if (!mta_ok_id($id) || !mta_ok_id($body['area'] ?? '', true)) mta_err('شناسه نامعتبر');
		if (mta_truthy($body['delete'] ?? null)) { mta_run('DELETE FROM {lessons} WHERE id = ?', [$id]); return ['ok' => true]; }
		$topic = in_array($body['topic'] ?? '', ['sales', 'marketing', 'service'], true) ? $body['topic'] : 'sales';
		$sort = (int) mta_val('SELECT COALESCE(MAX(sort),0)+1 FROM {lessons}');
		mta_run('INSERT INTO {lessons} (id,area,topic,title,body,exercise,metric,sort,active) VALUES (?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE area=VALUES(area), topic=VALUES(topic), title=VALUES(title), body=VALUES(body), exercise=VALUES(exercise), metric=VALUES(metric), active=VALUES(active)',
			[$id, mta_str($body['area'] ?? '', 40), $topic, mta_str($body['title'] ?? '', 300), mta_str($body['body'] ?? '', 8000), mta_str($body['exercise'] ?? '', 3000), mta_str($body['metric'] ?? '', 200), $sort, mta_truthy($body['active'] ?? null) ? 1 : 0]);
		return ['ok' => true];
	}
	if ($path === 'area') {
		if (!mta_ok_id($body['id'] ?? '')) mta_err('شناسه نامعتبر');
		$sort = (int) mta_val('SELECT COALESCE(MAX(sort),0)+1 FROM {areas}');
		mta_run('INSERT INTO {areas} (id,name,sort) VALUES (?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name)', [mta_str($body['id'], 40), mta_str($body['name'] ?? '', 100), $sort]);
		return ['ok' => true];
	}
	if ($path === 'user') {
		$id = mta_str($body['id'] ?? '', 40); $username = strtolower(mta_str($body['username'] ?? '', 40)); $pw = mta_str($body['password'] ?? '', 100);
		if (!mta_ok_id($id) || !mta_ok_ids($body['areas'] ?? '')) mta_err('شناسه نامعتبر');
		if (!preg_match('/^[a-z0-9._-]{3,}$/', $username)) mta_err('نام کاربری باید حداقل ۳ حرف انگلیسی یا عدد باشد.');
		if (mta_first('SELECT id FROM {users} WHERE username = ? AND id != ?', [$username, $id])) mta_err('این نام کاربری قبلاً استفاده شده است.');
		$role = ($body['role'] ?? '') === 'admin' ? 'admin' : 'employee';
		$active = mta_truthy($body['active'] ?? null) ? 1 : 0;
		if ($id === $me['id'] && ($role !== 'admin' || !$active)) mta_err('نمی‌توانید نقش مدیر یا فعال‌بودن حساب خودتان را بردارید.');
		$ex = mta_first('SELECT id FROM {users} WHERE id = ?', [$id]);
		if (!$ex) {
			if (mb_strlen($pw) < 4) mta_err('رمز حداقل ۴ حرف باشد.');
			$salt = mta_rid(8);
			mta_run('INSERT INTO {users} (id,name,username,pass,salt,role,areas,active,created_at) VALUES (?,?,?,?,?,?,?,?,?)',
				[$id, mta_str($body['name'] ?? '', 80), $username, mta_hash_pass($pw, $salt), $salt, $role, mta_str($body['areas'] ?? '', 300), $active, mta_now()]);
		} else {
			// برداشتن مدیر یا غیرفعال‌کردن فقط وقتی که مدیر فعال دیگری بماند
			$keeps = ($role === 'admin' && $active) ? 1 : 0;
			$n = mta_run("UPDATE {users} SET name=?, username=?, role=?, areas=?, active=? WHERE id=? AND (? = 1 OR EXISTS (SELECT 1 FROM (SELECT id FROM {users} WHERE role = 'admin' AND active = 1) o WHERE o.id != ?))",
				[mta_str($body['name'] ?? '', 80), $username, $role, mta_str($body['areas'] ?? '', 300), $active, $id, $keeps, $id]);
			if (!$n && !mta_first('SELECT 1 AS x FROM {users} WHERE id=? AND name=? AND username=? AND role=? AND areas=? AND active=?', [$id, mta_str($body['name'] ?? '', 80), $username, $role, mta_str($body['areas'] ?? '', 300), $active]))
				mta_err('دست‌کم یک مدیر فعال باید بماند.', 409);
			if ($pw !== '') {
				$salt = mta_rid(8);
				mta_run('UPDATE {users} SET pass=?, salt=?, migrated=0 WHERE id=?', [mta_hash_pass($pw, $salt), $salt, $id]);
				mta_run('DELETE FROM {sessions} WHERE user_id = ? AND token != ?', [$id, $me['_token']]);
			}
			if (!$active) mta_run('DELETE FROM {sessions} WHERE user_id = ?', [$id]);
		}
		return ['ok' => true];
	}
	if ($path === 'migrate') return mta_migrate($me, $body);
	mta_err('مسیر نامعتبر', 404);
}

// ---------- ادیتور خودکار ریلز ----------
function mta_clamp($v, $lo, $hi, $d) { return is_numeric($v) && is_finite((float) $v) ? min($hi, max($lo, (float) $v)) : $d; }
function mta_one_line($v, $max) {
	$s = mta_str($v, 400);
	$s = preg_replace('/<[^>]*>/u', '', $s);
	$s = preg_replace('/[\x{0000}-\x{001f}<>]+/u', ' ', $s);
	return mb_substr(trim(preg_replace('/\s+/u', ' ', $s)), 0, $max);
}
function mta_reel_input($b) {
	$clips = [];
	foreach (array_slice(is_array($b['clips'] ?? null) ? array_values($b['clips']) : [], 0, 12) as $i => $c) {
		$c = is_array($c) ? $c : [];
		$clips[] = ['n' => $i, 'dur' => mta_clamp($c['dur'] ?? null, 0.5, 600, 5), 'label' => mta_one_line($c['label'] ?? '', 60)];
	}
	return ['prompt' => trim(mta_str($b['prompt'] ?? '', 1200)), 'clips' => $clips, 'target' => mta_clamp($b['target'] ?? null, 8, 60, 25), 'contact' => mta_one_line($b['contact'] ?? '', 60)];
}
function mta_simple_plan($inp) {
	$cta = mta_c('DEFAULT_CTA');
	$n = count($inp['clips']); $per = mta_clamp($inp['target'] / max(1, $n), 1.5, 5, 3);
	$parts = array_values(array_filter(array_map('trim', preg_split('/[.!؟?\n،]/u', $inp['prompt']))));
	$first = $parts[0] ?? '';
	return [
		'ai' => false, 'hook' => mb_substr($first, 0, 45),
		'segments' => array_map(function ($c) use ($per) { return ['clip' => $c['n'], 'seconds' => min($per, max(1, $c['dur'] - 0.3)), 'text' => $c['label']]; }, $inp['clips']),
		'cta' => $cta, 'look' => 'bright', 'keepAudio' => true,
		'caption' => trim(mb_substr($inp['prompt'], 0, 300) . "\n\n📩 " . $cta . "\n#یخچال_قصابی #یخچال_ویترینی #استیل_صنعتی #تجهیزات_قصابی #یخچال_صنعتی"),
	];
}
function mta_clean_plan($raw, $inp) {
	if (!is_array($raw) || !isset($raw['segments']) || !is_array($raw['segments'])) return null;
	$used = []; $segs = [];
	foreach (array_slice($raw['segments'], 0, 15) as $s) {
		$s = is_array($s) ? $s : [];
		if (!is_numeric($s['clip'] ?? null)) continue;
		$clip = (int) round((float) $s['clip']);
		$c = $inp['clips'][$clip] ?? null;
		if (!$c || isset($used[$clip])) continue;
		$used[$clip] = 1;
		$segs[] = ['clip' => $clip, 'seconds' => min(mta_clamp($s['seconds'] ?? null, 1, 10, 3), max(0.8, $c['dur'] - 0.2)), 'text' => mta_one_line($s['text'] ?? '', 70)];
	}
	if (!$segs) return null;
	$total = array_sum(array_column($segs, 'seconds'));
	if ($total > 60) foreach ($segs as &$s) $s['seconds'] = max(0.8, $s['seconds'] * 60 / $total);
	unset($s);
	return [
		'ai' => true, 'hook' => mta_one_line($raw['hook'] ?? '', 60), 'segments' => $segs,
		'cta' => mta_one_line($raw['cta'] ?? '', 70) ?: mta_c('DEFAULT_CTA'),
		'look' => in_array($raw['look'] ?? '', mta_c('LOOKS'), true) ? $raw['look'] : 'bright',
		'keepAudio' => ($raw['keepAudio'] ?? true) !== false,
		'caption' => trim(str_replace(['<', '>'], '', mta_str($raw['caption'] ?? '', 2200))),
	];
}
/** شمارش استفاده روزانه از هوش مصنوعی؛ مقدار جدید را برمی‌گرداند */
function mta_ai_count($key, $day) {
	mta_run('INSERT INTO {ai_usage} (user_id, date, n) VALUES (?,?,1) ON DUPLICATE KEY UPDATE n = n + 1', [$key, $day]);
	return (int) mta_val('SELECT n FROM {ai_usage} WHERE user_id = ? AND date = ?', [$key, $day]);
}
function mta_reel_plan($me, $body) {
	$inp = mta_reel_input($body);
	if (!$inp['clips']) return mta_simple_plan($inp) + ['note' => 'هیچ کلیپی انتخاب نشده است.'];
	if (!mta_ai_available()) return mta_simple_plan($inp) + ['note' => 'هوش مصنوعی به سرور وصل نیست؛ نقشه ساده ساخته شد.'];
	if (mta_ai_count($me['id'], mta_today()) > (int) mta_c('AI_DAILY_LIMIT')) return mta_simple_plan($inp) + ['note' => 'سقف استفاده روزانه از هوش مصنوعی پر شده؛ نقشه ساده ساخته شد.'];
	$sys = "You are a short-form video editor for an Iranian company that builds commercial refrigerators (butcher and protein-shop display fridges, single-door shop fridges, industrial stainless steel, fast-food and restaurant kitchen equipment). Customers are shop owners. The goal of every reel is trust and getting a DM or a call.
The user gives numbered raw clips (with duration in seconds and an optional label) and a request in Persian. Plan a vertical Instagram reel.
Rules:
- Return ONLY a JSON object, no prose.
- \"segments\": ordered list of {\"clip\": clip number, \"seconds\": how long to use, \"text\": short Persian on-screen text for that shot (max 6 words, may be empty)}. Use each clip at most once. Put the most eye-catching clip first. Each shot 1.5 to 4 seconds unless a clip is someone talking (then up to 8). Total length close to the target seconds.
- \"hook\": Persian hook text for the first 3 seconds, max 8 words, creates curiosity or names the customer's problem.
- \"cta\": Persian call to action, max 10 words, e.g. asking to DM the word «قیمت».
- \"caption\": Persian Instagram caption: 1 catchy first line, 2-3 short lines, the CTA, then 5 to 8 relevant Persian hashtags.
- \"look\": one of \"natural\", \"bright\", \"vivid\".
- \"keepAudio\": false if the clips are just workshop footage without speech, true if someone talks.
- Never invent technical numbers (temperatures, steel grade, warranty, prices) that the user did not give.";
	$user = 'Request: ' . ($inp['prompt'] ?: '(none)') . "\nTarget length: " . round($inp['target']) . " seconds\nClips:\n" .
		implode("\n", array_map(function ($c) { return $c['n'] . ': ' . number_format($c['dur'], 1, '.', '') . 's' . ($c['label'] ? ' - ' . $c['label'] : ''); }, $inp['clips']));
	foreach (mta_c('AI_MODELS') as $model) {
		try {
			$t = mta_ai_model($model, $sys, $user, 1200, 0.4);
			$p = mta_clean_plan(mta_parse_json_loose($t), $inp);
			if ($p) return $p;
		} catch (Throwable $e) { /* مدل بعدی */ }
	}
	return mta_simple_plan($inp) + ['note' => 'هوش مصنوعی جواب درستی نداد؛ نقشه ساده ساخته شد.'];
}

// ---------- انتقال از سرور قبلی (Cloudflare) ----------
// اپ مدیر با حساب سرور قبلی وارد آن می‌شود، داده‌ها را می‌گیرد و این‌جا می‌فرستد (سرور ایران ممکن است به Cloudflare دسترسی نداشته باشد).
function mta_migrate($me, $b) {
	$d = is_array($b['data'] ?? null) ? $b['data'] : null;
	if (!$d || !is_array($d['users'] ?? null) || !is_array($d['reports'] ?? null)) mta_err('داده سرور قبلی نامعتبر است.');
	$old = (string) ($b['server'] ?? '');
	$local_ok = defined('MTA_TEST') && MTA_TEST && preg_match('#^http://(localhost|127\.0\.0\.1)(:\d+)?$#', $old); // فقط تست محلی
	if ($old && !preg_match('#^https://[a-z0-9.-]+$#i', $old) && !$local_ok) $old = '';
	$tmp = mta_str($b['tempPassword'] ?? '', 100);
	if ($tmp !== '' && mb_strlen($tmp) < 4) mta_err('رمز موقت حداقل ۴ حرف باشد.');
	$map = []; $stats = ['users' => 0, 'merged' => 0, 'areas' => 0, 'tasks' => 0, 'reports' => 0, 'lessons' => 0];
	foreach ($d['users'] as $u) {
		if (!is_array($u) || !mta_ok_id($u['id'] ?? '')) continue;
		$un = strtolower(mta_str($u['username'] ?? '', 40));
		if (!preg_match('/^[a-z0-9._-]{3,}$/', $un)) continue;
		$local = mta_first('SELECT id FROM {users} WHERE username = ?', [$un]);
		if ($local) { $map[$u['id']] = $local['id']; if ($local['id'] !== $u['id']) $stats['merged']++; continue; } // همان نام کاربری اینجا هست (مثلاً مدیر)
		if (mta_first('SELECT id FROM {users} WHERE id = ?', [$u['id']])) { $map[$u['id']] = $u['id']; continue; }
		$salt = mta_rid(8);
		mta_run('INSERT INTO {users} (id,name,username,pass,salt,role,areas,active,created_at,migrated) VALUES (?,?,?,?,?,?,?,?,?,1)', [
			$u['id'], mta_str($u['name'] ?? '', 80), $un, $tmp !== '' ? mta_hash_pass($tmp, $salt) : '', $salt,
			($u['role'] ?? '') === 'admin' ? 'admin' : 'employee', mta_ok_ids($u['areas'] ?? '') ? mta_str($u['areas'] ?? '', 300) : '', mta_truthy($u['active'] ?? 1) ? 1 : 0, mta_now() - 1000 * (count($map) + 1)]);
		$map[$u['id']] = $u['id']; $stats['users']++;
	}
	$uid = function ($x) use ($map) { return $map[$x] ?? $x; };
	foreach (($d['areas'] ?? []) as $i => $a) {
		if (!is_array($a) || !mta_ok_id($a['id'] ?? '')) continue;
		$stats['areas'] += mta_run('INSERT IGNORE INTO {areas} (id,name,sort) VALUES (?,?,?)', [$a['id'], mta_str($a['name'] ?? '', 100), $i]);
	}
	foreach (($d['tasks'] ?? []) as $t) {
		if (!is_array($t) || !mta_ok_id($t['id'] ?? '') || !mta_ok_id($t['area'] ?? '', true) || !mta_ok_id($t['assignee'] ?? '', true)) continue;
		// کارهای سرور قبلی جایگزین نمونه‌های اولیه هم‌شناسه می‌شوند
		mta_run('INSERT INTO {tasks} (id,area,kind,title,target,assignee,active,sort) VALUES (?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE area=VALUES(area), kind=VALUES(kind), title=VALUES(title), target=VALUES(target), assignee=VALUES(assignee), active=VALUES(active), sort=VALUES(sort)',
			[$t['id'], mta_str($t['area'] ?? '', 40), in_array($t['kind'] ?? '', ['goal', 'daily', 'weekly'], true) ? $t['kind'] : 'daily', mta_str($t['title'] ?? '', 300), mta_str($t['target'] ?? '', 1000), $t['assignee'] ? $uid($t['assignee']) : '', mta_truthy($t['active'] ?? 1) ? 1 : 0, (int) ($t['sort'] ?? 0)]);
		$stats['tasks']++;
	}
	foreach (($d['lessons'] ?? []) as $l) {
		if (!is_array($l) || !mta_ok_id($l['id'] ?? '')) continue;
		mta_run('INSERT INTO {lessons} (id,area,topic,title,body,exercise,metric,sort,active) VALUES (?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE area=VALUES(area), topic=VALUES(topic), title=VALUES(title), body=VALUES(body), exercise=VALUES(exercise), metric=VALUES(metric), sort=VALUES(sort), active=VALUES(active)',
			[$l['id'], mta_ok_id($l['area'] ?? '', true) ? mta_str($l['area'] ?? '', 40) : '', in_array($l['topic'] ?? '', ['sales', 'marketing', 'service'], true) ? $l['topic'] : 'sales', mta_str($l['title'] ?? '', 300), mta_str($l['body'] ?? '', 8000), mta_str($l['exercise'] ?? '', 3000), mta_str($l['metric'] ?? '', 200), (int) ($l['sort'] ?? 0), mta_truthy($l['active'] ?? 1) ? 1 : 0]);
		$stats['lessons']++;
	}
	mta_meta_add('lessons_v1', '1'); mta_meta_add('lessons_v2', '1'); // درس‌های حذف‌شده در سرور قبلی برنگردند
	foreach ($d['reports'] as $r) {
		if (!is_array($r) || !mta_ok_id($r['id'] ?? '') || !mta_ok_id($r['user_id'] ?? '') || !mta_ok_id($r['task_id'] ?? '', true) || !mta_ok_id($r['area'] ?? '', true)) continue;
		if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($r['date'] ?? ''))) continue;
		$stats['reports'] += mta_run('INSERT IGNORE INTO {reports} (id,user_id,task_id,task_title,area,date,status,value,note,admin_comment,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)', [
			$r['id'], $uid($r['user_id']), mta_str($r['task_id'] ?? '', 40), mta_str($r['task_title'] ?? '', 300), mta_str($r['area'] ?? '', 40), $r['date'],
			in_array($r['status'] ?? '', ['done', 'partial', 'problem'], true) ? $r['status'] : 'done', mta_str($r['value'] ?? '', 30), mta_str($r['note'] ?? '', 3000), mta_str($r['admin_comment'] ?? '', 2000), (int) ($r['updated_at'] ?? mta_now())]);
	}
	// درس‌های کامل‌شده قدیمی‌تر از ۶۲ روز (فقط برای علامت «انجام شد»)
	foreach (($d['lessonsDone'] ?? []) as $x) {
		if (!is_array($x) || !mta_ok_id($x['user_id'] ?? '') || !preg_match('/^L-\d+$/', (string) ($x['task_id'] ?? '')) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($x['date'] ?? ''))) continue;
		$u = $uid($x['user_id']);
		if (mta_first("SELECT 1 AS x FROM {reports} WHERE user_id = ? AND task_id = ? AND status = 'done'", [$u, $x['task_id']])) continue;
		mta_run("INSERT IGNORE INTO {reports} (id,user_id,task_id,task_title,area,date,status,value,note,admin_comment,updated_at) VALUES (?,?,?,'','',?,'done','','(منتقل‌شده از سرور قبلی)','',?)",
			[substr('m' . md5($u . $x['task_id']), 0, 24), $u, $x['task_id'], $x['date'], mta_now()]);
	}
	if ($old) mta_meta_set('old_server', $old);
	mta_meta_set('migrated_at', (string) mta_now());
	mta_ac_log('info', 'admin', 'انتقال از سرور قبلی: ' . wp_json_encode($stats, JSON_UNESCAPED_UNICODE), $me['id'], mta_now());
	return ['ok' => true, 'stats' => $stats];
}

/** ورود کاربر منتقل‌شده: اگر سرور قبلی در دسترس باشد، رمز قدیمی همان‌جا بررسی و این‌جا ذخیره می‌شود */
function mta_migrated_login($u, $pw) {
	$old = mta_meta_get('old_server');
	if (!$old || $pw === '') return $u;
	$res = apply_filters('mta_fetch', null, $old . '/api/login', ['method' => 'POST', 'body' => wp_json_encode(['username' => $u['username'], 'password' => $pw])]);
	$real = $res === null;
	if ($real) {
		$r = wp_remote_post($old . '/api/login', ['timeout' => 8, 'headers' => ['Content-Type' => 'application/json'], 'body' => wp_json_encode(['username' => $u['username'], 'password' => $pw])]);
		if (is_wp_error($r)) return $u;
		$res = ['status' => wp_remote_retrieve_response_code($r), 'body' => wp_remote_retrieve_body($r)];
	}
	$j = json_decode((string) ($res['body'] ?? ''), true);
	if ((int) ($res['status'] ?? 0) !== 200 || !is_array($j) || empty($j['token'])) return $u;
	$salt = mta_rid(8);
	mta_run('UPDATE {users} SET pass = ?, salt = ?, migrated = 0 WHERE id = ?', [mta_hash_pass($pw, $salt), $salt, $u['id']]);
	// نشست سرور قبلی بسته می‌شود
	if ($real) wp_remote_post($old . '/api/logout', ['timeout' => 4, 'blocking' => false, 'headers' => ['Authorization' => 'Bearer ' . $j['token']]]);
	return mta_first('SELECT * FROM {users} WHERE id = ?', [$u['id']]);
}
