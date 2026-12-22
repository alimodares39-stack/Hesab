<?php
if (!defined('ABSPATH')) exit;

// ---------- API آکادمی (ac/…) ----------
function mta_academy_api($me, $admin, $path, $body) {
	$now = mta_now();
	mta_ac_seed($now);
	$cfg = mta_ac_cfg();
	$p = substr($path, 3);
	try {
		return mta_academy_route($me, $admin, $p, $body, $cfg, $now);
	} catch (MTA_Error $e) {
		throw $e;
	} catch (Throwable $e) {
		// خطاهای منطقی (مثل «به همه سؤال‌ها پاسخ بدهید») به خود کاربر نشان داده می‌شوند
		if (strpos($e->getMessage(), 'DB') !== 0) throw new MTA_Error($e->getMessage(), 400);
		throw $e;
	}
}

function mta_academy_route($me, $admin, $p, $body, $cfg, $now) {
	$TOP = mta_ac_topics();
	if ($p === 'home') return mta_ac_home($cfg, $me, $now);
	if ($p === 'lesson') {
		$id = mta_str($body['id'] ?? '', 60);
		if (!mta_ok_id($id)) mta_err('شناسه نامعتبر');
		$l = mta_first('SELECT * FROM {ac_lessons} WHERE id = ?', [$id]);
		if (!$l || !mta_can_see($me, $id)) mta_err('این درس در دسترس شما نیست.', 404);
		$tried = mta_first('SELECT answers, score, total FROM {ac_attempts} WHERE user_id = ? AND lesson_id = ? AND first = 1', [$me['id'], $id]);
		return ['lesson' => mta_lesson_out($l, $admin || (bool) $tried), 'attempt' => $tried ? ['answers' => mta_parse_j($tried['answers'], []), 'score' => $tried['score'], 'total' => $tried['total']] : null];
	}
	if ($p === 'view') {
		$did = mta_str($body['daily_id'] ?? '', 60);
		if (!mta_ok_id($did)) mta_err('شناسه نامعتبر');
		$d = mta_first('SELECT * FROM {ac_daily} WHERE id = ?', [$did]);
		if (!$d || $d['group_id'] !== mta_ac_group_of($me['id'])) mta_err('درس پیدا نشد', 404);
		mta_run("INSERT INTO {ac_progress} (user_id,daily_id,lesson_id,date,viewed_at,status) VALUES (?,?,?,?,?,'viewed') ON DUPLICATE KEY UPDATE viewed_at = COALESCE(viewed_at, VALUES(viewed_at))", [$me['id'], $did, $d['lesson_id'], $d['date'], $now]);
		return ['ok' => true];
	}
	if ($p === 'quiz') return mta_ac_quiz($cfg, $me, $body, $now);
	if ($p === 'archive') {
		$g = mta_ac_group_of($me['id']);
		$rows = mta_all('SELECT d.id AS daily_id, d.date, l.id, l.title, l.topic, l.source_name, p.status, p.score, p.total FROM {ac_daily} d JOIN {ac_lessons} l ON l.id = d.lesson_id LEFT JOIN {ac_progress} p ON p.daily_id = d.id AND p.user_id = ? WHERE d.group_id = ? ORDER BY d.date DESC LIMIT 120', [$me['id'], $g]);
		foreach ($rows as &$r) $r['topicName'] = $TOP[$r['topic']] ?? null;
		unset($r);
		return ['items' => $rows];
	}
	if ($p === 'profile') {
		$uid = $admin && mta_ok_id($body['user'] ?? '') ? mta_str($body['user'], 40) : $me['id'];
		return mta_ac_profile($cfg, $uid, $now);
	}
	if ($p === 'notifs') {
		if (($body['read'] ?? '') === 'all') mta_run('UPDATE {ac_notifs} SET read_at = ? WHERE user_id = ? AND read_at IS NULL', [$now, $me['id']]);
		return ['items' => mta_all('SELECT id, kind, title, body, created_at, read_at FROM {ac_notifs} WHERE user_id = ? ORDER BY created_at DESC LIMIT 40', [$me['id']])];
	}
	if ($p === 'push') { // سرویس اعلان گوشی: اعلان‌های تحویل‌نشده ۲۴ ساعت اخیر، هر کدام فقط یک‌بار
		$rows = mta_all('SELECT id, kind, title, body, created_at FROM {ac_notifs} WHERE user_id = ? AND pushed_at IS NULL AND created_at > ? ORDER BY created_at LIMIT 10', [$me['id'], $now - 86400000]);
		$out = [];
		foreach ($rows as $r) if (mta_run('UPDATE {ac_notifs} SET pushed_at = ? WHERE id = ? AND pushed_at IS NULL', [$now, $r['id']])) $out[] = $r;
		return ['items' => $out];
	}
	if ($p === 'coach') return mta_ac_coach($me, $body, $now);

	// ----- فقط مدیر -----
	if (!$admin) mta_err('این بخش فقط برای مدیر است.', 403);
	if ($p === 'admin/overview') return mta_ac_overview($cfg, $body, $now);
	if ($p === 'admin/state') {
		$lessons = mta_all('SELECT l.id, l.topic, l.title, l.status, l.origin, l.source_name, l.source_url, l.source_date, l.created_at, l.model, l.edited, (SELECT MAX(date) FROM {ac_daily} d WHERE d.lesson_id = l.id) AS last_pub, (SELECT COUNT(*) FROM {ac_daily} d WHERE d.lesson_id = l.id) AS pubs FROM {ac_lessons} l ORDER BY l.created_at DESC LIMIT 300');
		foreach ($lessons as &$l) $l['topicName'] = $TOP[$l['topic']] ?? null;
		unset($l);
		$sources = array_map(function ($s) { unset($s['seq']); $s['last_error'] = $s['last_error'] ?? ''; return $s; }, mta_all('SELECT * FROM {ac_sources} ORDER BY seq, id'));
		$groups = array_map(function ($g) { unset($g['seq']); return $g; }, mta_ac_groups());
		$lt = mta_meta_get('ac_last_tick');
		$ac = mta_ai_cfg();
		return ['cfg' => $cfg, 'topics' => $TOP, 'lessons' => $lessons, 'sources' => $sources, 'groups' => $groups, 'members' => mta_all('SELECT * FROM {ac_members}'),
			'holidays' => mta_all('SELECT * FROM {ac_holidays} ORDER BY date DESC LIMIT 100'), 'jobs' => mta_all('SELECT * FROM {ac_jobs} ORDER BY updated_at DESC LIMIT 15'),
			'users' => mta_all('SELECT id, name, role, active FROM {users} ORDER BY created_at'), 'lastTick' => $lt ? (int) $lt : null, 'ai' => mta_ai_available(), 'now' => $now,
			'host' => 'wp', 'aiAccount' => !empty($ac['account']) ? substr($ac['account'], 0, 4) . '…' : '', 'aiToken' => !empty($ac['token'])];
	}
	if ($p === 'admin/ai') {
		// اتصال هوش مصنوعی (Cloudflare Workers AI): فقط سمت سرور ذخیره می‌شود و دیگر نمایش داده نمی‌شود
		if (mta_truthy($body['clear'] ?? null)) { delete_option('mta_ai'); mta_ac_log('info', 'admin', 'اتصال هوش مصنوعی حذف شد', $me['id'], $now); return ['ok' => true]; }
		$acc = trim(mta_str($body['account'] ?? '', 64)); $tok = trim(mta_str($body['token'] ?? '', 200));
		if (!preg_match('/^[a-f0-9]{32}$/i', $acc)) mta_err('شناسه حساب Cloudflare باید ۳۲ نویسه باشد (Account ID).');
		if (!preg_match('/^[A-Za-z0-9_-]{20,200}$/', $tok)) mta_err('توکن API نامعتبر است.');
		$old = mta_ai_cfg();
		update_option('mta_ai', ['account' => $acc, 'token' => $tok], false);
		try { $t = mta_ai_model(mta_c('AI_MODELS')[0], 'Reply with the single word OK.', 'Say OK', 10, 0); }
		catch (Throwable $e) {
			if ($old) update_option('mta_ai', $old, false); else delete_option('mta_ai');
			mta_err('اتصال برقرار نشد: ' . $e->getMessage());
		}
		mta_ac_log('info', 'admin', 'اتصال هوش مصنوعی ذخیره و آزمایش شد', $me['id'], $now);
		return ['ok' => true];
	}
	if ($p === 'admin/cfg') {
		$c = mta_ac_clean_cfg($body, $cfg);
		mta_meta_set('ac_cfg', wp_json_encode($c, JSON_UNESCAPED_UNICODE));
		mta_ac_log('info', 'admin', 'تنظیمات آکادمی تغییر کرد' . ($c['paused'] !== $cfg['paused'] ? ($c['paused'] ? ' (موتور تولید متوقف شد)' : ' (موتور تولید فعال شد)') : ''), $me['id'], $now);
		return ['ok' => true, 'cfg' => $c];
	}
	if ($p === 'admin/log') return ['items' => mta_all('SELECT * FROM {ac_log} ORDER BY id DESC LIMIT 150')];
	if ($p === 'admin/lesson') {
		$id = mta_str($body['id'] ?? '', 60);
		if (!mta_ok_id($id)) mta_err('شناسه نامعتبر');
		$action = $body['action'] ?? '';
		if ($action === 'approve' || $action === 'reject') {
			mta_run('UPDATE {ac_lessons} SET status = ?, reviewed_by = ?, reviewed_at = ?, note = ? WHERE id = ?', [$action === 'approve' ? 'approved' : 'rejected', $me['id'], $now, mta_clean($body['note'] ?? '', 300), $id]);
			mta_ac_log('info', 'review', ($action === 'approve' ? 'تأیید' : 'رد') . ' درس ' . $id, $me['id'], $now);
			return ['ok' => true];
		}
		if ($action === 'delete') {
			if (mta_first('SELECT 1 AS x FROM {ac_daily} WHERE lesson_id = ?', [$id])) mta_err('این درس منتشر شده و سوابق کارکنان به آن وابسته است؛ به‌جای حذف، آن را «رد» کنید تا دوباره منتشر نشود.');
			mta_run('DELETE FROM {ac_lessons} WHERE id = ?', [$id]);
			mta_ac_log('info', 'review', 'حذف درس ' . $id, $me['id'], $now);
			return ['ok' => true];
		}
		$c = mta_clean_lesson(array_merge($body, ['usable' => true]));
		if (isset($c['err']) && !mta_truthy($body['force'] ?? null)) mta_err(str_replace('درس ناقص', 'درس کامل نیست', $c['err']) . '. (برای ذخیره درس کوتاه‌تر، «ذخیره با وجود هشدار» را بزنید.)');
		$L = $c['lesson'] ?? ['title' => mta_clean($body['title'] ?? '', 90), 'summary' => mta_clean($body['summary'] ?? '', 300), 'body' => mta_clean($body['body'] ?? '', 9000), 'example' => mta_clean($body['example'] ?? '', 2500),
			'technique' => mta_clean($body['technique'] ?? '', 2000), 'exercise' => mta_clean($body['exercise'] ?? '', 1500),
			'keypoints' => array_values(array_filter(array_map(function ($k) { return mta_clean($k, 240); }, is_array($body['keypoints'] ?? null) ? $body['keypoints'] : []), 'strlen')), 'quiz' => $body['quiz'] ?? null];
		$quiz = array_slice(is_array($L['quiz']) ? array_values($L['quiz']) : [], 0, 3);
		$badQ = count($quiz) !== 3;
		foreach ($quiz as $q) if (!is_array($q) || empty($q['q']) || !is_array($q['options'] ?? null) || count($q['options']) !== 4 || !is_numeric($q['answer'] ?? null) || !($q['answer'] >= 0 && $q['answer'] <= 3)) $badQ = true;
		if ($badQ) mta_err('آزمون باید ۳ سؤال چهارگزینه‌ای با پاسخ درست داشته باشد.');
		$topic = isset($TOP[$body['topic'] ?? '']) ? $body['topic'] : 'sales';
		$ex = mta_first('SELECT id FROM {ac_lessons} WHERE id = ?', [$id]);
		$kp = wp_json_encode($L['keypoints'], JSON_UNESCAPED_UNICODE); $qz = wp_json_encode($quiz, JSON_UNESCAPED_UNICODE);
		if ($ex) mta_run('UPDATE {ac_lessons} SET topic=?, title=?, norm=?, summary=?, body=?, example=?, technique=?, exercise=?, keypoints=?, quiz=?, edited=1, reviewed_by=?, reviewed_at=? WHERE id=?',
			[$topic, $L['title'], mta_norm_title($L['title']), $L['summary'], $L['body'], $L['example'], $L['technique'], $L['exercise'], $kp, $qz, $me['id'], $now, $id]);
		else mta_run("INSERT INTO {ac_lessons} (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,created_at,reviewed_by,reviewed_at,note) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'manual','approved',?,?,?,'')", [
			$id, $topic, $L['title'], mta_norm_title($L['title']), $L['summary'], $L['body'], $L['example'], $L['technique'], $L['exercise'], $kp, $qz,
			mta_clean($body['source_name'] ?? '', 120), preg_match('#^https?://#', (string) ($body['source_url'] ?? '')) ? mta_str($body['source_url'], 500) : '', mta_clean($body['source_title'] ?? '', 200),
			preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($body['source_date'] ?? '')) ? $body['source_date'] : '', $now, $me['id'], $now]);
		mta_ac_log('info', 'review', ($ex ? 'ویرایش' : 'ساخت دستی') . ' درس ' . $id, $me['id'], $now);
		return ['ok' => true];
	}
	if ($p === 'admin/publish') {
		$lid = mta_str($body['lesson_id'] ?? '', 60); $gid = mta_str($body['group'] ?? '', 40) ?: 'all';
		if (!mta_ok_id($lid) || !mta_ok_id($gid)) mta_err('شناسه نامعتبر');
		$l = mta_first('SELECT * FROM {ac_lessons} WHERE id = ?', [$lid]);
		if (!$l || $l['status'] === 'rejected') mta_err('درس پیدا نشد یا رد شده است.');
		$g = mta_first('SELECT * FROM {ac_groups} WHERE id = ?', [$gid]);
		if (!$g) mta_err('گروه پیدا نشد.');
		$tp = mta_tparts($now);
		if (strcmp($tp['hm'], $cfg['times']['deadline']) >= 0) mta_err('مهلت امروز تمام شده؛ انتشار دستی برای امروز ممکن نیست.');
		$ex = mta_first('SELECT * FROM {ac_daily} WHERE date = ? AND group_id = ?', [$tp['date'], $gid]);
		if ($ex) {
			if (!mta_truthy($body['replace'] ?? null)) mta_err('امروز برای این گروه درسی منتشر شده است. برای جایگزینی، «جایگزین درس امروز» را بزنید.', 409);
			if ((int) mta_val("SELECT COUNT(*) AS c FROM {ac_progress} WHERE daily_id = ? AND status IN ('done','late')", [$ex['id']])) mta_err('بعضی از کارکنان درس امروز را کامل کرده‌اند؛ جایگزینی ممکن نیست.', 409);
			mta_run('DELETE FROM {ac_progress} WHERE daily_id = ?', [$ex['id']]);
			mta_run('DELETE FROM {ac_daily} WHERE id = ?', [$ex['id']]);
			mta_run('DELETE FROM {ac_notifs} WHERE id LIKE ?', ['pub:' . $ex['id'] . ':%']);
		}
		if ($l['status'] === 'draft') mta_run("UPDATE {ac_lessons} SET status = 'approved', reviewed_by = ?, reviewed_at = ? WHERE id = ?", [$me['id'], $now, $lid]);
		$id = mta_publish_for($cfg, $g, $tp['date'], $now, $lid, true);
		mta_ac_log('info', 'publish', 'انتشار دستی ' . $lid . ' برای «' . $g['name'] . '»', $me['id'], $now);
		return ['ok' => (bool) $id, 'id' => $id];
	}
	if ($p === 'admin/source') {
		$id = mta_str($body['id'] ?? '', 40);
		if (!mta_ok_id($id)) mta_err('شناسه نامعتبر');
		if (mta_truthy($body['delete'] ?? null)) { mta_run('DELETE FROM {ac_sources} WHERE id = ?', [$id]); return ['ok' => true]; }
		if (mta_truthy($body['test'] ?? null)) {
			$s = mta_first('SELECT * FROM {ac_sources} WHERE id = ?', [$id]);
			if (!$s) mta_err('منبع پیدا نشد');
			try {
				$t = mta_fetch_text($s['url'], 300000);
				$items = $s['kind'] === 'html' ? mta_parse_listing($t, $s['url'], $s['pattern']) : mta_parse_feed($t);
				return ['ok' => true, 'count' => count($items), 'sample' => array_map(function ($i) { return ['title' => $i['title'], 'url' => $i['url'], 'date' => mta_iso_date($i['date'])]; }, array_slice($items, 0, 5))];
			} catch (Throwable $e) { return ['ok' => false, 'error' => $e->getMessage()]; }
		}
		$u = parse_url((string) ($body['url'] ?? ''));
		if (!$u || empty($u['scheme']) || empty($u['host'])) mta_err('آدرس منبع نامعتبر است.');
		if (strtolower($u['scheme']) !== 'https') mta_err('آدرس منبع باید با https شروع شود.');
		$kind = ($body['kind'] ?? '') === 'html' ? 'html' : 'rss'; $pattern = mta_str($body['pattern'] ?? '', 300);
		if ($kind === 'html') {
			if (@preg_match(mta_js_re($pattern), '') === false) mta_err('الگوی لینک مقاله نامعتبر است.');
			if ($pattern === '') mta_err('برای صفحه HTML، الگوی لینک مقاله لازم است.');
		}
		$seq = (int) mta_val('SELECT COALESCE(MAX(seq),0)+1 FROM {ac_sources}');
		mta_run("INSERT INTO {ac_sources} (id,name,url,kind,pattern,enabled,last_error,seq) VALUES (?,?,?,?,?,?,'',?) ON DUPLICATE KEY UPDATE name=VALUES(name), url=VALUES(url), kind=VALUES(kind), pattern=VALUES(pattern), enabled=VALUES(enabled)",
			[$id, mta_clean($body['name'] ?? '', 100) ?: $u['host'], trim((string) $body['url']), $kind, $pattern, ($body['enabled'] ?? null) === false ? 0 : 1, $seq]);
		mta_ac_log('info', 'admin', 'منبع ذخیره شد: ' . $u['host'], $me['id'], $now);
		return ['ok' => true];
	}
	if ($p === 'admin/group') {
		$id = mta_str($body['id'] ?? '', 40);
		if (!mta_ok_id($id)) mta_err('شناسه نامعتبر');
		if (mta_truthy($body['delete'] ?? null)) {
			if ($id === 'all') mta_err('گروه «همه کارکنان» حذف نمی‌شود.');
			mta_run('DELETE FROM {ac_groups} WHERE id = ?', [$id]);
			mta_run('DELETE FROM {ac_members} WHERE group_id = ?', [$id]);
			return ['ok' => true];
		}
		$topics = implode(',', array_filter(is_array($body['topics'] ?? null) ? $body['topics'] : [], function ($t) use ($TOP) { return is_string($t) && isset($TOP[$t]); }));
		$wd = [];
		foreach (is_array($body['workdays'] ?? null) ? $body['workdays'] : [] as $x) if (is_numeric($x) && (float) $x >= 0 && (float) $x <= 6 && (float) $x == (int) $x) $wd[] = (int) $x;
		if (!$wd) mta_err('دست‌کم یک روز کاری انتخاب کنید.');
		$seq = (int) mta_val('SELECT COALESCE(MAX(seq),0)+1 FROM {ac_groups}');
		mta_run('INSERT INTO {ac_groups} (id,name,topics,workdays,active,seq) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name), topics=VALUES(topics), workdays=VALUES(workdays), active=VALUES(active)',
			[$id, mta_clean($body['name'] ?? '', 60) ?: $id, $topics, implode(',', array_unique($wd)), ($body['active'] ?? null) === false ? 0 : 1, $seq]);
		if (is_array($body['members'] ?? null)) {
			$ms = array_slice(array_values(array_filter($body['members'], function ($x) { return mta_ok_id($x); })), 0, 200);
			mta_run('DELETE FROM {ac_members} WHERE group_id = ?', [$id]);
			foreach ($ms as $m) {
				if ($id !== 'all') mta_run('INSERT INTO {ac_members} (user_id, group_id) VALUES (?,?) ON DUPLICATE KEY UPDATE group_id = VALUES(group_id)', [$m, $id]);
				else mta_run('DELETE FROM {ac_members} WHERE user_id = ?', [$m]);
			}
		}
		mta_ac_log('info', 'admin', 'گروه ذخیره شد: ' . $id, $me['id'], $now);
		return ['ok' => true];
	}
	if ($p === 'admin/holiday') {
		if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($body['date'] ?? ''))) mta_err('تاریخ نامعتبر');
		if (mta_truthy($body['delete'] ?? null)) mta_run('DELETE FROM {ac_holidays} WHERE date = ?', [$body['date']]);
		else mta_run('INSERT INTO {ac_holidays} (date, note) VALUES (?,?) ON DUPLICATE KEY UPDATE note = VALUES(note)', [$body['date'], mta_clean($body['note'] ?? '', 100)]);
		return ['ok' => true];
	}
	if ($p === 'admin/run') {
		$step = $body['step'] ?? '';
		if ($step === 'research') return mta_ac_research($now);
		if ($step === 'generate') {
			try {
				$r = mta_ac_generate($cfg, $now);
				if (!empty($r['id']) && $r['status'] === 'draft') mta_ac_notify_admins('draft:' . $r['id'], '📝 درس تازه منتظر تأیید شماست', '«' . $r['title'] . '»', $now);
				return $r;
			} catch (Throwable $e) {
				mta_ac_log('error', 'generate', 'ساخت دستی ناموفق: ' . $e->getMessage(), $me['id'], $now);
				mta_err('ساخت درس ناموفق بود: ' . $e->getMessage(), 502);
			}
		}
		if ($step === 'tick') return mta_ac_tick($now, ['skipGen' => true]);
		mta_err('مرحله نامعتبر');
	}
	mta_err('مسیر نامعتبر', 404);
}
