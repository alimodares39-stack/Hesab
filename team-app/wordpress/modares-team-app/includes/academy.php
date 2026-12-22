<?php
if (!defined('ABSPATH')) exit;

// ================= آکادمی هوشمند آموزش روزانه =================
// ترجمه worker/academy.js. زمان‌بندی سمت سرور با کران وردپرس (هر ۱۵ دقیقه) و درخواست‌های اپ (حداکثر هر ۱۰ دقیقه).
// ایران ساعت تابستانی ندارد: همیشه UTC+03:30.

function mta_ac_topics() { return mta_c('AC_TOPICS'); }
function mta_cmp($a, $b) { return strcmp((string) $a, (string) $b); }
function mta_replace_first($search, $rep, $s) { $p = mb_strpos($s, $search); return $p === false ? $s : mb_substr($s, 0, $p) . $rep . mb_substr($s, $p + mb_strlen($search)); }
function mta_date_ms_ago($now, $days) { return gmdate('Y-m-d', intdiv($now, 1000) - $days * 86400); }
const MTA_HM_RE = '/^([01]\d|2[0-3]):[0-5]\d$/';

// ---------- تنظیمات و لاگ ----------
function mta_ac_cfg() {
	$def = mta_c('AC_DEFAULT_CFG');
	$c = json_decode((string) mta_meta_get('ac_cfg'), true);
	if (!is_array($c)) $c = [];
	$topics = mta_ac_topics();
	$out = array_merge($def, $c);
	$out['times'] = array_merge($def['times'], is_array($c['times'] ?? null) ? $c['times'] : []);
	$out['points'] = array_merge($def['points'], is_array($c['points'] ?? null) ? $c['points'] : []);
	$t = is_array($c['topics'] ?? null) && $c['topics'] ? array_values(array_filter($c['topics'], function ($x) use ($topics) { return is_string($x) && isset($topics[$x]); })) : $def['topics'];
	$out['topics'] = $t;
	return $out;
}
function mta_ac_clean_cfg($b, $old) {
	$def = mta_c('AC_DEFAULT_CFG'); $topics = mta_ac_topics();
	$c = $old; $t = $old['times']; $p = $old['points'];
	if (is_array($b['times'] ?? null)) foreach (array_keys($def['times']) as $k) if (preg_match(MTA_HM_RE, (string) ($b['times'][$k] ?? ''))) $t[$k] = $b['times'][$k];
	if (!(strcmp($t['publish'], $t['rem1']) < 0 && strcmp($t['rem1'], $t['rem2']) <= 0 && strcmp($t['rem2'], $t['deadline']) < 0)) throw new Exception('ترتیب ساعت‌ها باید این باشد: انتشار، یادآوری اول، یادآوری دوم، پایان مهلت.');
	if (is_array($b['points'] ?? null)) foreach (array_keys($p) as $k) if (array_key_exists($k, $b['points'])) $p[$k] = max(0, min(1000, (int) round(is_numeric($b['points'][$k]) ? (float) $b['points'][$k] : 0)));
	if (($b['mode'] ?? '') === 'auto' || ($b['mode'] ?? '') === 'approve') $c['mode'] = $b['mode'];
	if (is_bool($b['paused'] ?? null)) $c['paused'] = $b['paused'];
	if (is_bool($b['showBoard'] ?? null)) $c['showBoard'] = $b['showBoard'];
	if (is_array($b['topics'] ?? null)) {
		$ts = array_values(array_filter($b['topics'], function ($x) use ($topics) { return is_string($x) && isset($topics[$x]); }));
		if (!$ts) throw new Exception('دست‌کم یک موضوع آموزشی انتخاب کنید.');
		$c['topics'] = $ts;
	}
	if (array_key_exists('maxAgeDays', $b)) $c['maxAgeDays'] = max(7, min(730, (int) round(is_numeric($b['maxAgeDays']) && $b['maxAgeDays'] ? (float) $b['maxAgeDays'] : 120)));
	if (is_string($b['notifText'] ?? null) && trim($b['notifText']) !== '') $c['notifText'] = mta_clean($b['notifText'], 300);
	$c['times'] = $t; $c['points'] = $p;
	return $c;
}
function mta_ac_log($level, $kind, $msg, $user, $now) {
	try { mta_run('INSERT INTO {ac_log} (ts, level, kind, msg, user_id) VALUES (?,?,?,?,?)', [$now ?: mta_now(), $level, $kind, mb_substr((string) $msg, 0, 1000), $user ?: '']); } catch (Throwable $e) {}
}
function mta_ac_notify($id, $uid, $kind, $title, $body, $now) {
	return mta_run('INSERT IGNORE INTO {ac_notifs} (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)', [$id, $uid, $kind, $title, $body, $now]);
}
function mta_ac_notify_admins($key, $title, $body, $now) {
	foreach (mta_all("SELECT id FROM {users} WHERE role = 'admin' AND active = 1") as $a) mta_ac_notify($key . ':' . $a['id'], $a['id'], 'sys', $title, $body, $now);
}

function mta_ac_seed($now) {
	static $done = false;
	if ($done) return;
	if (!mta_meta_get('ac_seed_v1')) {
		foreach (mta_c('AC_DEFAULT_SOURCES') as $i => $s) mta_run('INSERT IGNORE INTO {ac_sources} (id,name,url,kind,pattern,enabled,last_error,seq) VALUES (?,?,?,?,?,1,\'\',?)', [$s[0], $s[1], $s[2], $s[3], $s[4], $i + 1]);
		mta_run("INSERT IGNORE INTO {ac_groups} (id,name,topics,workdays,active,seq) VALUES ('all','همه کارکنان','','6,0,1,2,3,4',1,0)");
		$seed = mta_data('academy-seed'); $n = count($seed);
		foreach ($seed as $i => $l) {
			mta_run("INSERT IGNORE INTO {ac_lessons} (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,created_at,note) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'seed','approved',?,'')", [
				$l['id'], $l['topic'], $l['title'], mta_norm_title($l['title']), $l['summary'], $l['body'], $l['example'], $l['technique'], $l['exercise'],
				wp_json_encode($l['keypoints'], JSON_UNESCAPED_UNICODE), wp_json_encode($l['quiz'], JSON_UNESCAPED_UNICODE), $l['source_name'] ?? '', $l['source_url'] ?? '', $l['source_title'] ?? '', $l['source_date'] ?? '', ($now ?: mta_now()) - ($n - $i) * 1000]);
		}
		mta_meta_add('ac_seed_v1', '1');
	}
	$done = true;
}

// ---------- گروه‌ها و اعضا ----------
function mta_ac_groups() { return mta_all('SELECT * FROM {ac_groups} ORDER BY seq, id'); }
function mta_ac_learners() {
	return mta_all("SELECT u.id, u.name, u.created_at, COALESCE(m.group_id,'all') AS group_id FROM {users} u LEFT JOIN {ac_members} m ON m.user_id = u.id WHERE u.active = 1 AND u.role != 'admin' ORDER BY u.created_at");
}
function mta_ac_group_of($uid) { $r = mta_first('SELECT group_id FROM {ac_members} WHERE user_id = ?', [$uid]); return $r ? $r['group_id'] : 'all'; }
function mta_ac_workdays($g) { return array_map('intval', array_values(array_filter(explode(',', (string) $g['workdays']), function ($x) { return preg_match('/^[0-6]$/', $x); }))); }
function mta_ac_is_workday($g, $date) {
	if (!in_array(mta_dow($date), mta_ac_workdays($g), true)) return false;
	return !mta_first('SELECT 1 AS x FROM {ac_holidays} WHERE date = ?', [$date]);
}

// ---------- موتور تحقیق: خواندن منابع ----------
function mta_fetch_text($url, $max) {
	$res = apply_filters('mta_fetch', null, $url, ['method' => 'GET']);
	if ($res === null) {
		$r = wp_remote_get($url, ['timeout' => 10, 'redirection' => 5, 'limit_response_size' => $max,
			'headers' => ['User-Agent' => 'Mozilla/5.0 (compatible; TeamAcademyBot/1.0)', 'Accept' => 'application/rss+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.5']]);
		if (is_wp_error($r)) throw new Exception($r->get_error_message());
		$res = ['status' => wp_remote_retrieve_response_code($r), 'body' => wp_remote_retrieve_body($r)];
	}
	$st = (int) ($res['status'] ?? 0);
	if ($st < 200 || $st >= 300) throw new Exception('HTTP ' . $st);
	return substr((string) $res['body'], 0, $max);
}
function mta_tag_val($blk, $tag) {
	if (preg_match('/<' . preg_quote($tag, '/') . '(?:\s[^>]*)?>([\s\S]*?)<\/' . preg_quote($tag, '/') . '>/i', $blk, $m)) return trim(mta_decode_ent($m[1]));
	return '';
}
function mta_parse_feed($xml) {
	$items = [];
	if (!preg_match_all('/<item[\s>][\s\S]*?<\/item>/i', $xml, $m) || !$m[0]) preg_match_all('/<entry[\s>][\s\S]*?<\/entry>/i', $xml, $m);
	foreach (array_slice($m[0] ?? [], 0, 40) as $b) {
		$link = mta_tag_val($b, 'link');
		if (!$link && preg_match('/<link[^>]*href="([^"]+)"/i', $b, $lm)) $link = $lm[1];
		$title = mta_html_text(mta_tag_val($b, 'title'));
		$date = mta_tag_val($b, 'pubDate') ?: (mta_tag_val($b, 'published') ?: (mta_tag_val($b, 'updated') ?: mta_tag_val($b, 'dc:date')));
		$full = mta_tag_val($b, 'content:encoded') ?: mta_tag_val($b, 'content');
		$desc = mta_tag_val($b, 'description') ?: mta_tag_val($b, 'summary');
		if (preg_match('#^https?://#', $link) && $title !== '') $items[] = ['url' => trim($link), 'title' => $title, 'date' => $date, 'summary' => mb_substr(mta_html_text($desc), 0, 600), 'body' => mb_substr(mta_html_text($full), 0, 8000)];
	}
	return $items;
}
function mta_abs_url($href, $base) {
	if (preg_match('#^https?://#i', $href)) return $href;
	$b = parse_url($base);
	if (!$b || empty($b['host'])) return null;
	$origin = $b['scheme'] . '://' . $b['host'] . (isset($b['port']) ? ':' . $b['port'] : '');
	if (strpos($href, '//') === 0) return $b['scheme'] . ':' . $href;
	if (strpos($href, '/') === 0) return $origin . $href;
	if (preg_match('#^[a-z][a-z0-9+.-]*:#i', $href)) return null;
	$dir = isset($b['path']) ? preg_replace('#/[^/]*$#', '/', $b['path']) : '/';
	return $origin . $dir . $href;
}
function mta_js_re($pattern) { return '~' . str_replace('~', '\~', (string) $pattern) . '~u'; }
function mta_parse_listing($html, $base, $pattern) {
	$re = mta_js_re($pattern);
	if (@preg_match($re, '') === false) return [];
	$seen = []; $items = [];
	if (!preg_match_all('/<a\s[^>]*href="([^"#]+)"[^>]*>([\s\S]*?)<\/a>/i', $html, $mm, PREG_SET_ORDER)) return [];
	foreach ($mm as $m) {
		if (count($items) >= 30) break;
		$u = mta_abs_url(mta_decode_ent($m[1]), $base);
		if (!$u || !preg_match($re, $u) || isset($seen[$u])) continue;
		$t = trim(preg_replace('/\s+/u', ' ', mta_html_text($m[2])));
		if (mb_strlen($t) < 12) continue;
		$seen[$u] = 1; $items[] = ['url' => $u, 'title' => mb_substr($t, 0, 200), 'date' => '', 'summary' => '', 'body' => ''];
	}
	return $items;
}
function mta_ac_research($now) {
	$srcs = array_slice(mta_all('SELECT * FROM {ac_sources} WHERE enabled = 1 ORDER BY seq, id'), 0, 12);
	$added = 0; $report = [];
	foreach ($srcs as $s) {
		try {
			$txt = mta_fetch_text($s['url'], 300000);
			$items = $s['kind'] === 'html' ? mta_parse_listing($txt, $s['url'], $s['pattern']) : mta_parse_feed($txt);
			$n = 0;
			foreach ($items as $it) {
				$n += mta_run('INSERT IGNORE INTO {ac_items} (id,source_id,url,title,norm,summary,body,pub_date,fetched_at,status,reason) VALUES (?,?,?,?,?,?,?,?,?,?,\'\')',
					[substr(sha1($it['url']), 0, 20), $s['id'], $it['url'], mb_substr($it['title'], 0, 300), mta_norm_title($it['title']), $it['summary'], $it['body'], mta_iso_date($it['date']), $now, 'new']);
			}
			mta_run("UPDATE {ac_sources} SET last_at = ?, last_ok_at = ?, last_error = '', last_count = ? WHERE id = ?", [$now, $now, count($items), $s['id']]);
			$added += $n; $report[] = $s['name'] . ': ' . count($items) . ' مورد، ' . $n . ' جدید';
		} catch (Throwable $e) {
			mta_run('UPDATE {ac_sources} SET last_at = ?, last_error = ? WHERE id = ?', [$now, mb_substr($e->getMessage(), 0, 300), $s['id']]);
			$report[] = $s['name'] . ': خطا (' . $e->getMessage() . ')';
		}
	}
	mta_ac_log('info', 'research', 'بررسی منابع: ' . implode(' | ', $report), '', $now);
	return ['added' => $added, 'report' => $report];
}

// ---------- انتخاب موضوع و مقاله ----------
function mta_topic_score($it, $topic) {
	$kw = mta_c('AC_KEYWORDS');
	$t = mb_strtolower($it['title'] ?? ''); $s = mb_strtolower(($it['summary'] ?? '') . ' ' . mb_substr($it['body'] ?? '', 0, 1500));
	$n = 0;
	foreach ($kw[$topic] ?? [] as $k) {
		$re = strpos($k, '\\b') === 0 ? '/' . $k . '/u' : '/' . preg_quote($k, '/') . '/u';
		$n += preg_match_all($re, $t) * 3 + min(3, preg_match_all($re, $s));
	}
	return $n;
}
function mta_topic_order($cfg, $now) {
	$last = [];
	foreach (mta_all('SELECT l.topic, MAX(d.published_at) AS t FROM {ac_daily} d JOIN {ac_lessons} l ON l.id = d.lesson_id GROUP BY l.topic') as $r) $last[$r['topic']] = (int) $r['t'];
	$queued = array_column(mta_all("SELECT DISTINCT topic FROM {ac_lessons} l WHERE l.status IN ('approved','draft') AND l.origin != 'seed' AND NOT EXISTS (SELECT 1 FROM {ac_daily} d WHERE d.lesson_id = l.id)"), 'topic');
	$weak = [];
	foreach (mta_all('SELECT topic, AVG(score * 1.0 / total) AS a, COUNT(*) AS n FROM {ac_attempts} WHERE first = 1 AND total > 0 AND created_at > ? GROUP BY topic', [$now - 60 * 86400000]) as $r) $weak[$r['topic']] = ['a' => (float) $r['a'], 'n' => (int) $r['n']];
	$rows = [];
	foreach ($cfg['topics'] as $t) {
		$days = !empty($last[$t]) ? ($now - $last[$t]) / 86400000 : 60;
		$w = isset($weak[$t]) && $weak[$t]['n'] >= 2 ? (1 - $weak[$t]['a']) * 20 : 0;
		$rows[] = ['t' => $t, 's' => min($days, 60) + $w - (in_array($t, $queued, true) ? 45 : 0)];
	}
	usort($rows, function ($a, $b) { return $b['s'] <=> $a['s']; });
	return array_column($rows, 't');
}
function mta_pick_candidates($cfg, $now) {
	$from = mta_date_ms_ago($now, $cfg['maxAgeDays']);
	$items = mta_all("SELECT i.*, s.name AS source_name FROM {ac_items} i JOIN {ac_sources} s ON s.id = i.source_id WHERE i.status = 'new' AND (i.pub_date >= ? OR i.pub_date = '') ORDER BY i.fetched_at DESC LIMIT 200", [$from]);
	$used = array_column(mta_all("SELECT title FROM {ac_items} WHERE status = 'used' ORDER BY fetched_at DESC LIMIT 300"), 'title');
	$fresh = array_values(array_filter($items, function ($it) use ($used) { foreach ($used as $u) if (mta_similar($u, $it['title']) > 0.6) return false; return true; }));
	$out = [];
	foreach (mta_topic_order($cfg, $now) as $t) {
		$best = [];
		foreach ($fresh as $it) { $s = mta_topic_score($it, $t); if ($s >= 3) $best[] = ['it' => $it, 's' => $s]; }
		usort($best, function ($a, $b) { return ($b['s'] - $a['s']) ?: (strcmp($b['it']['pub_date'], $a['it']['pub_date']) > 0 ? 1 : -1); });
		foreach (array_slice($best, 0, 2) as $b) $out[] = ['topic' => $t, 'item' => $b['it']];
		if (count($out) >= 4) break;
	}
	return $out;
}

// ---------- تولید درس با هوش مصنوعی ----------
function mta_lesson_prompt($topic, $it, $text) {
	$tn = mta_ac_topics()[$topic]; $co = mta_c('AC_COMPANY');
	$sys = "You are the head of training for this company: $co
Write ONE original daily micro-lesson in fluent, professional Persian (Farsi) for the sales and marketing staff, about the topic \"$tn\", using the source article only as research input.
Rules:
- Do NOT translate or copy the article. Extract the most useful, practical idea and teach it in your own words, adapted to this company's customers in Iran.
- First judge the article: if it is an advertisement, too thin, not credible, or has nothing practical for this team, return {\"usable\": false, \"reason\": \"...\"} and nothing else.
- Never invent statistics, studies or numbers. If you mention a number from the article, say it comes from the source.
- Reading time about 5 minutes in total.
Return ONLY a JSON object with these keys:
\"usable\": true,
\"title\": Persian title, max 70 characters,
\"summary\": one Persian sentence,
\"body\": the main lesson, 350 to 600 Persian words, short paragraphs separated by blank lines, no markdown symbols,
\"example\": a concrete, realistic example from this company's daily work (a butcher shop buying a fridge, an Instagram customer asking about an espresso machine, or a cafe ordering beans), 60 to 150 words,
\"technique\": one step-by-step technique the staff can apply today, as 3 to 5 numbered lines,
\"exercise\": a practical exercise for today, about 10 minutes, with what to write in the report,
\"keypoints\": array of 3 to 5 short Persian sentences,
\"quiz\": array of exactly 3 multiple-choice questions, each {\"q\": question, \"options\": [4 different Persian options], \"answer\": index 0-3 of the correct option, \"why\": one-sentence Persian explanation}. Questions must test understanding and application, not memorising the article.";
	$user = "Topic: $tn ($topic)\nSource: {$it['source_name']}\nTitle: {$it['title']}\nURL: {$it['url']}\nPublished: " . ($it['pub_date'] ?: 'unknown') . "\n\nArticle text:\n$text";
	return [$sys, $user];
}
function mta_clean_lesson($raw) {
	if (!is_array($raw)) return ['err' => 'خروجی JSON نبود'];
	if (($raw['usable'] ?? null) === false) return ['skip' => mta_clean($raw['reason'] ?? '', 200) ?: 'مقاله کاربردی نبود'];
	$L = ['title' => mta_clean($raw['title'] ?? '', 90), 'summary' => mta_clean($raw['summary'] ?? '', 300), 'body' => mta_clean($raw['body'] ?? '', 9000), 'example' => mta_clean($raw['example'] ?? '', 2500),
		'technique' => mta_clean($raw['technique'] ?? '', 2000), 'exercise' => mta_clean($raw['exercise'] ?? '', 1500)];
	$L['keypoints'] = array_slice(array_values(array_filter(array_map(function ($k) { return mta_clean($k, 240); }, is_array($raw['keypoints'] ?? null) ? $raw['keypoints'] : []), 'strlen')), 0, 5);
	$quiz = [];
	foreach (array_slice(is_array($raw['quiz'] ?? null) ? array_values($raw['quiz']) : [], 0, 3) as $q) {
		$q = is_array($q) ? $q : [];
		$quiz[] = ['q' => mta_clean($q['q'] ?? '', 300), 'options' => array_map(function ($o) { return mta_clean($o, 200); }, array_slice(is_array($q['options'] ?? null) ? array_values($q['options']) : [], 0, 4)),
			'answer' => is_numeric($q['answer'] ?? null) ? (int) round((float) $q['answer']) : -1, 'why' => mta_clean($q['why'] ?? '', 400)];
	}
	$problems = [];
	if (mb_strlen($L['title']) < 6) $problems[] = 'عنوان';
	$w = mta_words($L['body']) + mta_words($L['example']) + mta_words($L['technique']);
	if ($w < 330) $problems[] = 'متن کوتاه (' . $w . ' واژه)';
	if ($w > 1300) $problems[] = 'متن طولانی (' . $w . ' واژه)';
	if (mb_strlen($L['example']) < 40 || mb_strlen($L['technique']) < 40 || mb_strlen($L['exercise']) < 30) $problems[] = 'مثال/تکنیک/تمرین';
	if (count($L['keypoints']) < 2) $problems[] = 'نکات کلیدی';
	$badQ = count($quiz) !== 3;
	foreach ($quiz as $q) if (mb_strlen($q['q']) < 8 || count($q['options']) !== 4 || in_array('', $q['options'], true) || count(array_unique($q['options'])) !== 4 || !($q['answer'] >= 0 && $q['answer'] <= 3) || mb_strlen($q['why']) < 5) $badQ = true;
	if ($badQ) $problems[] = 'آزمون';
	if (mta_persian_ratio($L['title'] . $L['body'] . $L['example']) < 0.75) $problems[] = 'فارسی نیست';
	if ($problems) return ['err' => 'درس ناقص: ' . implode('، ', $problems)];
	$L['quiz'] = $quiz;
	return ['lesson' => $L];
}
function mta_copied_from_source($L, $text) {
	$words = preg_split('/\s+/u', mb_strtolower((string) $text)); $body = mb_strtolower($L['body'] . ' ' . $L['example']);
	for ($i = 0; $i + 10 <= count($words); $i += 5) { $g = implode(' ', array_slice($words, $i, 10)); if (preg_match('/[a-z]/', $g) && strpos($body, $g) !== false) return true; }
	return false;
}
function mta_generate_from($cfg, $cand, $now) {
	$it = $cand['item'];
	$text = (string) ($it['body'] ?? '');
	if (mb_strlen($text) < 1500) {
		try {
			$html = mta_fetch_text($it['url'], 400000);
			if ((preg_match('/"datePublished"\s*:\s*"([^"]+)"/', $html, $dm) || preg_match('/<meta[^>]+property="article:published_time"[^>]+content="([^"]+)"/i', $html, $dm) || preg_match('/<time[^>]+datetime="([^"]+)"/i', $html, $dm)) && !$it['pub_date']) {
				$it['pub_date'] = mta_iso_date($dm[1]);
				mta_run('UPDATE {ac_items} SET pub_date = ? WHERE id = ?', [$it['pub_date'], $it['id']]);
			}
			$t2 = mta_html_text(preg_match('/<article[\s\S]*?<\/article>/i', $html, $art) ? $art[0] : $html);
			if (mb_strlen($t2) > mb_strlen($text)) $text = $t2;
		} catch (Throwable $e) { /* متن RSS کافی است یا نه، پایین بررسی می‌شود */ }
	}
	$text = mb_substr($text, 0, 7000);
	$from = mta_date_ms_ago($now, $cfg['maxAgeDays']);
	if (!$it['pub_date'] || strcmp($it['pub_date'], $from) < 0) return ['reject' => 'تاریخ انتشار نامعلوم یا قدیمی'];
	if (mb_strlen($text) < 1200) return ['reject' => 'متن مقاله در دسترس نبود یا خیلی کوتاه بود'];
	[$sys, $user] = mta_lesson_prompt($cand['topic'], $it, $text);
	$r = mta_ai_run($sys, $user, 6000, 0.5);
	$c = mta_clean_lesson(mta_parse_json_loose($r['text']));
	if (isset($c['skip'])) return ['reject' => 'هوش مصنوعی: ' . $c['skip']];
	if (isset($c['err'])) return ['error' => $c['err'] . ' (' . $r['model'] . ')'];
	$L = $c['lesson'];
	if (mta_copied_from_source($L, $text)) return ['error' => 'متن درس از مقاله کپی شده بود'];
	foreach (mta_all("SELECT title FROM {ac_lessons} WHERE status != 'rejected'") as $x) if (mta_similar($x['title'], $L['title']) > 0.6) return ['reject' => 'درس تکراری: عنوان مشابه قبلاً ساخته شده'];
	$id = 'AC-' . str_replace('-', '', mta_tparts($now)['date']) . '-' . mta_rid(3);
	$status = $cfg['mode'] === 'approve' ? 'draft' : 'approved';
	mta_run("INSERT INTO {ac_lessons} (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,model,created_at,note) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'ai',?,?,?,'')", [
		$id, $cand['topic'], $L['title'], mta_norm_title($L['title']), $L['summary'], $L['body'], $L['example'], $L['technique'], $L['exercise'],
		wp_json_encode($L['keypoints'], JSON_UNESCAPED_UNICODE), wp_json_encode($L['quiz'], JSON_UNESCAPED_UNICODE), $it['source_name'], $it['url'], $it['title'], $it['pub_date'], $status, $r['model'], $now]);
	mta_run("UPDATE {ac_items} SET status = 'used', reason = ? WHERE id = ?", [$id, $it['id']]);
	return ['id' => $id, 'status' => $status, 'title' => $L['title']];
}
function mta_ac_generate($cfg, $now) {
	$cands = mta_pick_candidates($cfg, $now);
	if (!$cands) return ['none' => true, 'msg' => 'مقاله تازه و مرتبطی در منابع پیدا نشد'];
	$last = '';
	foreach (array_slice($cands, 0, 3) as $cand) {
		try {
			$r = mta_generate_from($cfg, $cand, $now);
			if (!empty($r['id'])) { mta_ac_log('info', 'generate', 'درس ساخته شد (' . ($r['status'] === 'draft' ? 'منتظر تأیید' : 'تأییدشده') . '): ' . $r['title'] . ' | منبع: ' . $cand['item']['url'], '', $now); return $r; }
			if (!empty($r['reject'])) {
				mta_run("UPDATE {ac_items} SET status = 'rejected', reason = ? WHERE id = ?", [$r['reject'], $cand['item']['id']]);
				mta_ac_log('info', 'generate', 'مقاله رد شد: ' . $cand['item']['title'] . ' — ' . $r['reject'], '', $now);
				continue;
			}
			$last = $r['error'];
		} catch (Throwable $e) { $last = $e->getMessage(); if (preg_match('/AI|هوش/u', $last)) break; }
	}
	if ($last) throw new Exception($last);
	return ['none' => true, 'msg' => 'هیچ‌کدام از مقاله‌های تازه برای درس مناسب نبود'];
}

// ---------- انتشار، یادآوری، مهلت ----------
function mta_choose_lesson($g, $date) {
	$topics = array_values(array_filter(explode(',', (string) $g['topics']), 'strlen'));
	$tf = $topics ? ' AND l.topic IN (' . mta_in($topics) . ')' : '';
	$recent = array_column(mta_all('SELECT l.topic FROM {ac_daily} d JOIN {ac_lessons} l ON l.id = d.lesson_id WHERE d.group_id = ? ORDER BY d.date DESC LIMIT 2', [$g['id']]), 'topic');
	$fresh = mta_all("SELECT l.id, l.topic, l.origin FROM {ac_lessons} l WHERE l.status = 'approved'$tf AND NOT EXISTS (SELECT 1 FROM {ac_daily} d WHERE d.lesson_id = l.id AND d.group_id = ?) ORDER BY CASE l.origin WHEN 'seed' THEN 1 ELSE 0 END, l.created_at LIMIT 30", array_merge($topics, [$g['id']]));
	$ok = function ($l) use ($recent) { return !in_array($l['topic'], $recent, true); };
	$ai = array_values(array_filter($fresh, function ($l) { return $l['origin'] !== 'seed'; }));
	$bank = array_values(array_filter($fresh, function ($l) { return $l['origin'] === 'seed'; }));
	$find = function ($arr) use ($ok) { foreach ($arr as $l) if ($ok($l)) return $l; return null; };
	$pick = $find($ai) ?: ($ai[0] ?? null) ?: $find($bank) ?: ($bank[0] ?? null);
	if ($pick) return ['id' => $pick['id'], 'reuse' => false];
	$old = mta_first("SELECT l.id FROM {ac_lessons} l JOIN {ac_daily} d ON d.lesson_id = l.id AND d.group_id = ? WHERE l.status = 'approved'$tf GROUP BY l.id HAVING MAX(d.date) <= ? ORDER BY MAX(d.date) LIMIT 1", array_merge([$g['id']], $topics, [mta_addd($date, -30)]));
	return $old ? ['id' => $old['id'], 'reuse' => true] : null;
}
function mta_publish_for($cfg, $g, $date, $now, $lesson_id, $manual) {
	$id = 'D-' . str_replace('-', '', $date) . '-' . $g['id'];
	$deadline = mta_tts($date, $cfg['times']['deadline']);
	$n = mta_run('INSERT IGNORE INTO {ac_daily} (id,date,group_id,lesson_id,published_at,deadline_at,closed,manual) VALUES (?,?,?,?,?,?,0,?)', [$id, $date, $g['id'], $lesson_id, $now, $deadline, $manual ? 1 : 0]);
	if (!$n) return null;
	$members = array_filter(mta_ac_learners(), function ($u) use ($g) { return $u['group_id'] === $g['id']; });
	$l = mta_first('SELECT title FROM {ac_lessons} WHERE id = ?', [$lesson_id]);
	$hour = mta_fa_digits(preg_replace('/:00$/', '', preg_replace('/^0/', '', $cfg['times']['deadline'])));
	$body = mta_replace_first('۲۲', $hour, $cfg['notifText']) . ($l ? "\n«" . $l['title'] . '»' : '');
	foreach ($members as $u) mta_ac_notify('pub:' . $id . ':' . $u['id'], $u['id'], 'publish', '🎓 درس جدید امروز منتشر شد', $body, $now);
	return $id;
}

function mta_ac_tick($now, $opt = []) {
	@set_time_limit(150);
	mta_ac_seed($now);
	$cfg = mta_ac_cfg(); $tp = mta_tparts($now); $date = $tp['date']; $hm = $tp['hm']; $T = $cfg['times'];
	$out = ['date' => $date, 'hm' => $hm, 'did' => []];
	mta_meta_set('ac_last_tick', (string) $now);

	// ۱) تولید محتوا: تحقیق و تولید در دو اجرای جدا
	if (!$cfg['paused'] && empty($opt['skipGen']) && strcmp($hm, $T['gen']) >= 0) {
		$k = 'gen:' . $date;
		$job = mta_first('SELECT * FROM {ac_jobs} WHERE k = ?', [$k]);
		$pool = (int) mta_val("SELECT COUNT(*) AS c FROM {ac_lessons} l WHERE l.status IN ('approved','draft') AND l.origin != 'seed' AND NOT EXISTS (SELECT 1 FROM {ac_daily} d WHERE d.lesson_id = l.id)");
		if (!$job && $pool >= 3) { mta_run("INSERT IGNORE INTO {ac_jobs} (k,status,updated_at,last_error,data) VALUES (?, 'skipped', ?, '', '')", [$k, $now]); $out['did'][] = 'gen-skip-pool'; }
		elseif (!$job || (in_array($job['status'], ['pending', 'researched', 'retry'], true) && $now >= (int) ($job['next_at'] ?: 0))) {
			if (!$job) mta_run("INSERT IGNORE INTO {ac_jobs} (k,status,attempts,updated_at,last_error,data) VALUES (?, 'pending', 0, ?, '', '')", [$k, $now]);
			$st = $job ? $job['status'] : 'pending';
			if ($st === 'pending') {
				mta_ac_research($now);
				mta_run("UPDATE {ac_jobs} SET status = 'researched', updated_at = ? WHERE k = ?", [$now, $k]);
				$out['did'][] = 'research';
			} else {
				$attempts = (int) $job['attempts'] + 1;
				try {
					$r = mta_ac_generate($cfg, $now);
					mta_run('UPDATE {ac_jobs} SET status = ?, attempts = ?, last_error = ?, updated_at = ? WHERE k = ?', [!empty($r['id']) ? 'done' : 'nothing', $attempts, $r['msg'] ?? '', $now, $k]);
					if (!empty($r['id']) && $r['status'] === 'draft') mta_ac_notify_admins('draft:' . $r['id'], '📝 درس تازه منتظر تأیید شماست', '«' . $r['title'] . '» — در تب آموزش ← درس‌ها تأیید یا رد کنید. اگر تا ساعت انتشار تأیید نشود، درس تأییدشده دیگری منتشر می‌شود.', $now);
					if (!empty($r['none'])) mta_ac_log('warn', 'generate', $r['msg'] . '؛ از درس‌های تأییدشده موجود استفاده می‌شود.', '', $now);
					$out['did'][] = !empty($r['id']) ? 'generated:' . $r['id'] : 'gen-none';
				} catch (Throwable $e) {
					$msg = $e->getMessage(); $fin = $attempts >= 3;
					mta_run('UPDATE {ac_jobs} SET status = ?, attempts = ?, last_error = ?, next_at = ?, updated_at = ? WHERE k = ?', [$fin ? 'failed' : 'retry', $attempts, mb_substr($msg, 0, 500), $now + 30 * 60000, $now, $k]);
					mta_ac_log('error', 'generate', 'تلاش ' . $attempts . ' از ۳ ناموفق: ' . $msg, '', $now);
					if ($fin) mta_ac_notify_admins('genfail:' . $date, '⚠️ تولید درس امروز ناموفق بود', 'بعد از ۳ تلاش: ' . mb_substr($msg, 0, 200) . "\nدرس فردا از درس‌های تأییدشده موجود منتشر می‌شود. جزئیات در «گزارش رویدادها».", $now);
					$out['did'][] = 'gen-error';
				}
			}
		}
	}

	// ۲) انتشار، یادآوری و بستن مهلت برای هر گروه
	$groups = array_filter(mta_ac_groups(), function ($g) { return (int) $g['active']; });
	$learners = null;
	foreach ($groups as $g) {
		$daily = mta_first('SELECT * FROM {ac_daily} WHERE date = ? AND group_id = ?', [$date, $g['id']]);
		if (!$daily) {
			if (strcmp($hm, $T['publish']) >= 0 && strcmp($hm, $T['deadline']) < 0 && mta_ac_is_workday($g, $date)) {
				$learners = $learners ?? mta_ac_learners();
				$has = false; foreach ($learners as $u) if ($u['group_id'] === $g['id']) $has = true;
				if (!$has) continue;
				$ch = mta_choose_lesson($g, $date);
				if (!$ch) {
					mta_ac_log('error', 'publish', 'هیچ درس تأییدشده‌ای برای گروه «' . $g['name'] . '» نیست؛ امروز درسی منتشر نشد.', '', $now);
					mta_ac_notify_admins('nolesson:' . $date . ':' . $g['id'], '⚠️ درس امروز منتشر نشد', 'برای گروه «' . $g['name'] . '» درس تأییدشده‌ای وجود ندارد. یک درس تأیید یا دستی منتشر کنید.', $now);
					continue;
				}
				$id = mta_publish_for($cfg, $g, $date, $now, $ch['id'], false);
				if ($id) { mta_ac_log('info', 'publish', 'انتشار درس برای «' . $g['name'] . '»' . ($ch['reuse'] ? ' (بازانتشار درس قدیمی)' : '') . ': ' . $ch['id'], '', $now); $out['did'][] = 'publish:' . $g['id']; }
			}
			continue;
		}
		if ((int) $daily['closed']) continue;
		$learners = $learners ?? mta_ac_learners();
		$members = array_values(array_filter($learners, function ($u) use ($g) { return $u['group_id'] === $g['id']; }));
		$done = array_flip(array_column(mta_all("SELECT user_id FROM {ac_progress} WHERE daily_id = ? AND status IN ('done','late')", [$daily['id']]), 'user_id'));
		$open = array_values(array_filter($members, function ($u) use ($done) { return !isset($done[$u['id']]); }));
		if (strcmp($hm, $T['deadline']) >= 0) {
			foreach ($open as $u) mta_run("INSERT INTO {ac_progress} (user_id,daily_id,lesson_id,date,status) VALUES (?,?,?,?,'missed') ON DUPLICATE KEY UPDATE status = IF(status IN ('done','late'), status, 'missed')", [$u['id'], $daily['id'], $daily['lesson_id'], $date]);
			mta_run('UPDATE {ac_daily} SET closed = 1 WHERE id = ?', [$daily['id']]);
			mta_ac_log('info', 'deadline', 'پایان مهلت «' . $g['name'] . '»: ' . (count($members) - count($open)) . ' از ' . count($members) . ' نفر کامل کردند.', '', $now);
			$out['did'][] = 'close:' . $g['id'];
			mta_weekly_bonus($cfg, $g, $date, $now, $members);
			continue;
		}
		foreach ([['rem2', $T['rem2'], '⏰ آخرین یادآوری درس امروز'], ['rem1', $T['rem1'], '📚 درس امروز هنوز منتظر شماست']] as [$key, $at, $title]) {
			if (strcmp($hm, $at) < 0) continue;
			if ($open) {
				$left = max(0, (int) round(((int) $daily['deadline_at'] - $now) / 60000));
				$body = $key === 'rem2' ? 'فقط ' . mta_fa_digits(intdiv($left, 60)) . ' ساعت و ' . mta_fa_digits($left % 60) . ' دقیقه تا پایان مهلت مانده. ۵ دقیقه وقت بگذارید و درس و آزمون را کامل کنید.'
					: 'هنوز درس امروز را کامل نکرده‌اید. ۵ دقیقه وقت بگذارید؛ مهلت تا ساعت ' . mta_fa_digits($T['deadline']) . ' است.';
				$n = 0;
				foreach ($open as $u) $n += mta_ac_notify($key . ':' . $daily['id'] . ':' . $u['id'], $u['id'], $key, $title, $body, $now);
				if ($n) $out['did'][] = $key . ':' . $g['id'] . ':' . $n;
			}
			break;
		}
	}
	return $out;
}
function mta_weekly_bonus($cfg, $g, $date, $now, $members) {
	for ($d = mta_addd($date, 1); mta_dow($d) !== 6; $d = mta_addd($d, 1)) if (mta_ac_is_workday($g, $d)) return;
	$ws = mta_weeksat($date);
	$dailies = array_column(mta_all('SELECT id FROM {ac_daily} WHERE group_id = ? AND date >= ? AND date <= ?', [$g['id'], $ws, $date]), 'id');
	if (count($dailies) < 2 || !$cfg['points']['weekly']) return;
	$rows = mta_all("SELECT user_id, COUNT(*) AS n FROM {ac_progress} WHERE status = 'done' AND daily_id IN (" . mta_in($dailies) . ') GROUP BY user_id', $dailies);
	$mids = array_column($members, 'id');
	$full = array_filter($rows, function ($r) use ($dailies, $mids) { return (int) $r['n'] === count($dailies) && in_array($r['user_id'], $mids, true); });
	if (!$full) return;
	foreach ($full as $r) {
		mta_run('INSERT IGNORE INTO {ac_points} (id,user_id,date,kind,pts,ref,created_at) VALUES (?,?,?,?,?,?,?)', ['w:' . $g['id'] . ':' . $ws . ':' . $r['user_id'], $r['user_id'], $date, 'weekly', (int) $cfg['points']['weekly'], $ws, $now]);
		mta_ac_notify('wk:' . $ws . ':' . $r['user_id'], $r['user_id'], 'reward', '🏆 هفته کامل!', 'همه درس‌های این هفته را به‌موقع کامل کردید: ' . mta_fa_digits($cfg['points']['weekly']) . ' امتیاز تشویقی گرفتید.', $now);
	}
	mta_ac_log('info', 'points', 'امتیاز هفتگی «' . $g['name'] . '» برای ' . count($full) . ' نفر', '', $now);
}

// اجرای خودکار با درخواست‌های اپ: حداکثر هر ۱۰ دقیقه یک‌بار (بدون تولید محتوا)
function mta_ac_maybe_tick() {
	$now = mta_now();
	$last = get_transient('mta_ac_check');
	if ($last && $now - (int) $last < 10 * 60000 && !(defined('MTA_TEST') && MTA_TEST)) return;
	set_transient('mta_ac_check', (string) $now, 900);
	$r = mta_meta_get('ac_last_tick');
	if ($r && $now - (int) $r < 10 * 60000) return;
	mta_ac_tick($now, ['skipGen' => true]);
}

// ---------- داده‌های کارمند ----------
function mta_lesson_out($l, $with_answers) {
	$quiz = mta_parse_j($l['quiz'], []);
	if (!is_array($quiz)) $quiz = [];
	return [
		'id' => $l['id'], 'topic' => $l['topic'], 'topicName' => mta_ac_topics()[$l['topic']] ?? '', 'title' => $l['title'], 'summary' => $l['summary'], 'body' => $l['body'], 'example' => $l['example'], 'technique' => $l['technique'], 'exercise' => $l['exercise'],
		'keypoints' => mta_parse_j($l['keypoints'], []), 'quiz' => array_map(function ($q) use ($with_answers) { return $with_answers ? $q : ['q' => $q['q'] ?? '', 'options' => $q['options'] ?? []]; }, $quiz),
		'source' => ['name' => $l['source_name'], 'url' => $l['source_url'], 'title' => $l['source_title'], 'date' => $l['source_date']], 'origin' => $l['origin'], 'status' => $l['status'], 'created_at' => $l['created_at'], 'model' => $l['model'], 'edited' => $l['edited'], 'note' => $l['note'],
	];
}
function mta_can_see($me, $lesson_id) {
	if ($me['role'] === 'admin') return true;
	$g = mta_ac_group_of($me['id']);
	if (mta_first('SELECT 1 AS x FROM {ac_daily} WHERE lesson_id = ? AND group_id = ?', [$lesson_id, $g])) return true;
	return (bool) mta_first("SELECT 1 AS x FROM {ac_lessons} WHERE id = ? AND status = 'approved' AND EXISTS (SELECT 1 FROM {ac_daily} d WHERE d.lesson_id = ?)", [$lesson_id, $lesson_id]);
}
function mta_my_points($uid, $from, $to) { return (int) mta_val('SELECT COALESCE(SUM(pts),0) AS p FROM {ac_points} WHERE user_id = ? AND date >= ? AND date <= ?', [$uid, $from, $to]); }
function mta_board($from, $to) {
	$pts = [];
	foreach (mta_all('SELECT user_id, SUM(pts) AS p FROM {ac_points} WHERE date >= ? AND date <= ? GROUP BY user_id', [$from, $to]) as $r) $pts[$r['user_id']] = (int) $r['p'];
	$rows = array_map(function ($u) use ($pts) { return ['id' => $u['id'], 'name' => $u['name'], 'pts' => $pts[$u['id']] ?? 0]; }, mta_ac_learners());
	usort($rows, function ($a, $b) { return ($b['pts'] - $a['pts']) ?: strcmp($a['name'], $b['name']); });
	$rank = 0; $prev = null;
	foreach ($rows as $i => &$r) { if ($r['pts'] !== $prev) { $rank = $i + 1; $prev = $r['pts']; } $r['rank'] = $rank; }
	unset($r);
	return $rows;
}
function mta_ratio($x) { return $x['total'] ? $x['score'] / $x['total'] : 0; }
function mta_avg_pct($arr) { return $arr ? (int) round(array_sum(array_map('mta_ratio', $arr)) * 100 / count($arr)) : null; }
function mta_ac_profile($cfg, $uid, $now) {
	$date = mta_tparts($now)['date']; $TOP = mta_ac_topics();
	$prog = mta_all('SELECT p.*, l.topic, l.title FROM {ac_progress} p LEFT JOIN {ac_lessons} l ON l.id = p.lesson_id WHERE p.user_id = ? ORDER BY p.date DESC', [$uid]);
	$atts = mta_all('SELECT topic, score, total, created_at, lesson_id FROM {ac_attempts} WHERE user_id = ? AND first = 1 ORDER BY created_at', [$uid]);
	$topics = [];
	foreach ($atts as $a) { if (!isset($topics[$a['topic']])) $topics[$a['topic']] = ['n' => 0, 's' => 0]; $topics[$a['topic']]['n']++; $topics[$a['topic']]['s'] += mta_ratio($a); }
	$tstats = [];
	foreach ($topics as $t => $v) $tstats[] = ['topic' => $t, 'name' => $TOP[$t] ?? $t, 'n' => $v['n'], 'avg' => (int) round($v['s'] * 100 / $v['n'])];
	usort($tstats, function ($a, $b) { return $b['avg'] - $a['avg']; });
	$strong = array_values(array_filter($tstats, function ($t) { return $t['n'] >= 2 && $t['avg'] >= 80; }));
	$weak = array_values(array_filter($tstats, function ($t) { return $t['avg'] < 60; }));
	usort($weak, function ($a, $b) { return $a['avg'] - $b['avg']; });
	$isDone = function ($p) { return $p['status'] === 'done' || $p['status'] === 'late'; };
	$due = array_values(array_filter($prog, function ($p) use ($date) { return in_array($p['status'], ['done', 'late', 'missed'], true) || strcmp($p['date'], $date) < 0; }));
	$done = array_values(array_filter($prog, $isDone));
	$avg = mta_avg_pct($atts);
	$from30 = mta_addd($date, -30);
	$last30 = array_values(array_filter($due, function ($p) use ($from30) { return strcmp($p['date'], $from30) >= 0; }));
	$participation = $last30 ? (int) round(count(array_filter($last30, $isDone)) * 100 / count($last30)) : null;
	$trend = [];
	for ($i = 7; $i >= 0; $i--) {
		$ws = mta_addd(mta_weeksat($date), -7 * $i); $we = mta_addd($ws, 6);
		$wp = array_filter($due, function ($p) use ($ws, $we) { return strcmp($p['date'], $ws) >= 0 && strcmp($p['date'], $we) <= 0; });
		$wa = array_filter($atts, function ($a) use ($ws, $we) { $d = mta_tparts($a['created_at'])['date']; return strcmp($d, $ws) >= 0 && strcmp($d, $we) <= 0; });
		$trend[] = ['week' => $ws, 'pub' => count($wp), 'done' => count(array_filter($wp, $isDone)), 'avg' => mta_avg_pct(array_values($wa))];
	}
	$badges = [];
	$onTime = array_filter($prog, function ($p) { return $p['status'] === 'done'; });
	if (count($done) >= 1) $badges[] = 'first';
	if (count($done) >= 10) $badges[] = 'ten';
	if (count($done) >= 30) $badges[] = 'thirty';
	$run = 0; $best = 0;
	foreach (array_reverse($due) as $p) { if ($p['status'] === 'done') { $run++; $best = max($best, $run); } elseif (strcmp($p['date'], $date) < 0) $run = 0; }
	if ($best >= 5) $badges[] = 'streak5';
	if (count(array_filter($atts, function ($a) { return $a['total'] && $a['score'] === $a['total']; })) >= 3) $badges[] = 'perfect3';
	if ((int) mta_val("SELECT COUNT(*) AS c FROM {ac_points} WHERE user_id = ? AND kind = 'early'", [$uid]) >= 5) $badges[] = 'early5';
	$masters = array_values(array_map(function ($t) { return $t['name']; }, array_filter($tstats, function ($t) { return $t['n'] >= 3 && $t['avg'] >= 90; })));
	if ($masters) $badges[] = 'master';
	$tried = array_flip(array_column($atts, 'lesson_id'));
	$recs = [];
	if ($weak) {
		$wt = array_column(array_slice($weak, 0, 3), 'topic');
		$rows = mta_all("SELECT l.id, l.title, l.topic FROM {ac_lessons} l WHERE l.status = 'approved' AND l.topic IN (" . mta_in($wt) . ') AND EXISTS (SELECT 1 FROM {ac_daily} d WHERE d.lesson_id = l.id) ORDER BY l.created_at DESC LIMIT 20', $wt);
		foreach ($rows as $l) { if (isset($tried[$l['id']])) continue; $l['topicName'] = $TOP[$l['topic']] ?? ''; $recs[] = $l; if (count($recs) >= 3) break; }
	}
	$missedRecent = array_slice(array_values(array_map(function ($p) { return ['lesson_id' => $p['lesson_id'], 'title' => $p['title'], 'date' => $p['date']]; }, array_filter($prog, function ($p) { return $p['status'] === 'missed'; }))), 0, 5);
	return [
		'completed' => count($done), 'onTime' => count($onTime), 'avg' => $avg, 'participation' => $participation, 'strong' => $strong, 'weak' => $weak, 'topics' => $tstats, 'trend' => $trend, 'badges' => $badges, 'masters' => $masters, 'recs' => $recs, 'missedRecent' => $missedRecent,
		'streak' => $run, 'history' => array_map(function ($p) { return ['date' => $p['date'], 'lesson_id' => $p['lesson_id'], 'title' => $p['title'], 'topic' => $p['topic'], 'status' => $p['status'], 'score' => $p['score'], 'total' => $p['total']]; }, array_slice($prog, 0, 40)),
	];
}

function mta_ac_home($cfg, $me, $now) {
	$date = mta_tparts($now)['date'];
	$g = mta_ac_group_of($me['id']);
	$daily = mta_first('SELECT d.*, l.*, d.id AS daily_id FROM {ac_daily} d JOIN {ac_lessons} l ON l.id = d.lesson_id WHERE d.group_id = ? AND d.date = ?', [$g, $date]);
	$today = null;
	if ($daily) {
		$p = mta_first('SELECT * FROM {ac_progress} WHERE user_id = ? AND daily_id = ?', [$me['id'], $daily['daily_id']]);
		$att = $p && in_array($p['status'], ['done', 'late'], true) ? mta_first('SELECT answers FROM {ac_attempts} WHERE user_id = ? AND daily_id = ? AND first = 1', [$me['id'], $daily['daily_id']]) : null;
		$today = ['daily_id' => $daily['daily_id'], 'date' => $date, 'deadline_at' => (int) $daily['deadline_at'], 'closed' => (bool) (int) $daily['closed'], 'lesson' => mta_lesson_out($daily, (bool) $att), 'progress' => $p ?: null, 'answers' => $att ? mta_parse_j($att['answers'], []) : null];
	}
	$ws = mta_weeksat($date); $ms = mta_jmonth_start($date);
	$unread = (int) mta_val('SELECT COUNT(*) AS c FROM {ac_notifs} WHERE user_id = ? AND read_at IS NULL', [$me['id']]);
	$wkDailies = count(mta_all('SELECT d.id FROM {ac_daily} d WHERE d.group_id = ? AND d.date >= ? AND d.date <= ?', [$g, $ws, $date]));
	$wkDone = (int) mta_val("SELECT COUNT(*) AS c FROM {ac_progress} p JOIN {ac_daily} d ON d.id = p.daily_id WHERE p.user_id = ? AND d.group_id = ? AND d.date >= ? AND p.status IN ('done','late')", [$me['id'], $g, $ws]);
	$out = ['now' => $now, 'date' => $date, 'today' => $today, 'unread' => $unread, 'week' => ['published' => $wkDailies, 'done' => $wkDone, 'points' => mta_my_points($me['id'], $ws, $date)], 'month' => ['points' => mta_my_points($me['id'], $ms, $date)], 'times' => $cfg['times'], 'pointsCfg' => $cfg['points'], 'topics' => mta_ac_topics()];
	if ($cfg['showBoard'] || $me['role'] === 'admin') {
		$wb = mta_board($ws, $date); $mb = mta_board($ms, $date);
		$mine = function ($rows) use ($me) { foreach ($rows as $r) if ($r['id'] === $me['id']) return $r['rank']; return null; };
		$out['board'] = ['week' => array_slice($wb, 0, 10), 'month' => array_slice($mb, 0, 10), 'myWeekRank' => $mine($wb), 'myMonthRank' => $mine($mb), 'n' => count($wb)];
	}
	return $out;
}

function mta_ac_quiz($cfg, $me, $body, $now) {
	$lid = mta_str($body['lesson_id'] ?? '', 60);
	if (!mta_ok_id($lid)) throw new Exception('شناسه درس نامعتبر است.');
	$l = mta_first('SELECT * FROM {ac_lessons} WHERE id = ?', [$lid]);
	if (!$l || !mta_can_see($me, $lid)) throw new Exception('این درس در دسترس شما نیست.');
	$quiz = mta_parse_j($l['quiz'], []);
	$ans = array_map(function ($a) { return is_numeric($a) ? (int) round((float) $a) : -1; }, array_slice(is_array($body['answers'] ?? null) ? array_values($body['answers']) : [], 0, count($quiz)));
	$bad = count($ans) !== count($quiz);
	foreach ($ans as $a) if (!($a >= 0 && $a <= 3)) $bad = true;
	if ($bad) throw new Exception('به همه سؤال‌ها پاسخ بدهید.');
	$score = 0;
	foreach ($quiz as $i => $q) if ((int) ($q['answer'] ?? -1) === $ans[$i]) $score++;
	$total = count($quiz);
	$tp = mta_tparts($now); $date = $tp['date']; $hm = $tp['hm'];
	$g = mta_ac_group_of($me['id']);
	$daily = mta_first('SELECT * FROM {ac_daily} WHERE lesson_id = ? AND group_id = ? ORDER BY date DESC LIMIT 1', [$lid, $g]);
	$first = !mta_first('SELECT 1 AS x FROM {ac_attempts} WHERE user_id = ? AND lesson_id = ?', [$me['id'], $lid]);
	$earned = []; $status = null; $pts = [];
	if ($daily && $first && $me['role'] !== 'admin') {
		$prev = mta_first('SELECT status FROM {ac_progress} WHERE user_id = ? AND daily_id = ?', [$me['id'], $daily['id']]);
		if (!$prev || !in_array($prev['status'], ['done', 'late'], true)) {
			$status = ($now <= (int) $daily['deadline_at'] && ($prev['status'] ?? null) !== 'missed') ? 'done' : 'late';
			$P = $cfg['points'];
			$add = function ($k, $kind, $p, $label) use (&$pts, &$earned, $daily, $me, $date, $now) { if ($p > 0) { $pts[] = [$k . ':' . $daily['id'] . ':' . $me['id'], $me['id'], $date, $kind, (int) $p, $daily['id'], $now]; $earned[] = ['kind' => $kind, 'pts' => (int) $p, 'label' => $label]; } };
			if ($status === 'done') {
				$add('c', 'complete', $P['complete'], 'تکمیل درس');
				if ($score === $total) $add('p', 'perfect', $P['perfect'], 'نمره کامل آزمون');
				if ($daily['date'] === $date && strcmp($hm, $cfg['times']['early']) < 0) $add('e', 'early', $P['early'], 'تکمیل زودهنگام');
			}
		}
	}
	mta_tx(function () use ($me, $lid, $daily, $l, $ans, $score, $total, $first, $now, $status, $pts) {
		mta_run('INSERT INTO {ac_attempts} (id,user_id,lesson_id,daily_id,topic,answers,score,total,first,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)', [mta_rid(8), $me['id'], $lid, $daily ? $daily['id'] : '', $l['topic'], wp_json_encode($ans), $score, $total, $first ? 1 : 0, $now]);
		if ($status) mta_run('INSERT INTO {ac_progress} (user_id,daily_id,lesson_id,date,viewed_at,completed_at,status,score,total) VALUES (?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE completed_at = VALUES(completed_at), status = VALUES(status), score = VALUES(score), total = VALUES(total), viewed_at = COALESCE(viewed_at, VALUES(viewed_at))',
			[$me['id'], $daily['id'], $lid, $daily['date'], $now, $now, $status, $score, $total]);
		foreach ($pts as $p) mta_run('INSERT IGNORE INTO {ac_points} (id,user_id,date,kind,pts,ref,created_at) VALUES (?,?,?,?,?,?,?)', $p);
	});
	return ['score' => $score, 'total' => $total, 'status' => $status, 'first' => $first, 'earned' => $earned, 'correct' => array_map(function ($q) { return $q['answer'] ?? null; }, $quiz), 'why' => array_map(function ($q) { return $q['why'] ?? ''; }, $quiz)];
}

// ---------- مربی هوشمند ----------
function mta_ac_coach($me, $body, $now) {
	if (!mta_ai_available()) return ['reply' => 'مربی هوشمند فعلاً در دسترس نیست (هوش مصنوعی به سرور وصل نشده). از مدیر بخواهید در تب آموزش ← هوش مصنوعی، اتصال را تنظیم کند.', 'off' => true];
	if (mta_ai_count('coach:' . $me['id'], mta_tparts($now)['date']) > 40) return ['reply' => 'سقف گفت‌وگوی امروز با مربی (۴۰ پیام) پر شده. فردا دوباره ادامه می‌دهیم.', 'limit' => true];
	$modes = mta_c('COACH_MODES'); $TOP = mta_ac_topics();
	$mode = isset($modes[$body['mode'] ?? '']) ? $body['mode'] : 'qa';
	$msgs = [];
	foreach (array_slice(is_array($body['messages'] ?? null) ? array_values($body['messages']) : [], -12) as $m) {
		if (is_array($m) && in_array($m['role'] ?? '', ['user', 'assistant'], true) && is_string($m['content'] ?? null) && trim($m['content']) !== '') $msgs[] = ['role' => $m['role'], 'content' => mb_substr($m['content'], 0, 1500)];
	}
	if (!$msgs || end($msgs)['role'] !== 'user') throw new Exception('پیامی نوشته نشده.');
	$ctx = '';
	$lid = mta_str($body['lesson_id'] ?? '', 60);
	if ($lid && mta_ok_id($lid) && mta_can_see($me, $lid)) {
		$l = mta_first('SELECT * FROM {ac_lessons} WHERE id = ?', [$lid]);
		if ($l) $ctx = mb_substr("\nThe lesson the employee is studying (Persian):\nTitle: {$l['title']}\n{$l['body']}\nExample: {$l['example']}\nTechnique: {$l['technique']}\nKey points: " . implode(' / ', (array) mta_parse_j($l['keypoints'], [])), 0, 6000);
	}
	$weak = [];
	foreach (mta_all('SELECT topic, AVG(score * 1.0 / total) AS a, COUNT(*) AS n FROM {ac_attempts} WHERE user_id = ? AND first = 1 AND total > 0 GROUP BY topic', [$me['id']]) as $r) if ((float) $r['a'] < 0.6 && isset($TOP[$r['topic']])) $weak[] = $TOP[$r['topic']];
	$co = mta_c('AC_COMPANY'); $name = mb_substr((string) $me['name'], 0, 40);
	$sys = "You are a friendly, professional sales and marketing coach for this company: $co
You coach one employee, named $name. Always answer in natural, fluent, professional Persian. Be practical and concise (usually under 180 words), use short paragraphs or numbered steps.
Task now: {$modes[$mode]}
" . ($weak ? 'This employee recently scored low in: ' . implode('، ', $weak) . '. Where relevant, help them in these areas.' : '') . "
Rules: Base your teaching on well-established sales, marketing and management practice and on the lesson content. Never invent statistics, prices, warranties or technical specs. You have no access to other employees' data, salaries or company secrets; if asked, say you cannot share that. If asked something unrelated to work skills, briefly steer back.$ctx";
	$conv = implode("\n\n", array_map(function ($m) { return ($m['role'] === 'user' ? 'Employee' : 'Coach') . ': ' . $m['content']; }, $msgs)) . "\n\nCoach:";
	$r = mta_ai_run($sys, $conv, 900, 0.6);
	$t = is_array($r['text']) ? wp_json_encode($r['text'], JSON_UNESCAPED_UNICODE) : (string) $r['text'];
	$reply = mta_clean(preg_replace('/^\s*Coach:\s*/i', '', $t), 4000);
	return ['reply' => $reply ?: 'متأسفم، الان پاسخی آماده نشد. دوباره بپرسید.'];
}

// ---------- داشبورد مدیر ----------
function mta_pearson($xs, $ys) {
	$n = count($xs); if ($n < 3) return null;
	$mx = array_sum($xs) / $n; $my = array_sum($ys) / $n; $sxy = 0; $sx = 0; $sy = 0;
	for ($i = 0; $i < $n; $i++) { $sxy += ($xs[$i] - $mx) * ($ys[$i] - $my); $sx += ($xs[$i] - $mx) ** 2; $sy += ($ys[$i] - $my) ** 2; }
	return $sx && $sy ? $sxy / sqrt($sx * $sy) : null;
}
function mta_in_range($d, $from, $to) { return strcmp($d, $from) >= 0 && strcmp($d, $to) <= 0; }
function mta_ac_overview($cfg, $body, $now) {
	$TOP = mta_ac_topics();
	$date = mta_tparts($now)['date'];
	$to = preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($body['to'] ?? '')) ? $body['to'] : $date;
	$from = preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($body['from'] ?? '')) ? $body['from'] : mta_addd($to, -29);
	$gf = mta_ok_id($body['group'] ?? '', true) ? mta_str($body['group'] ?? '', 40) : '';
	$uf = mta_ok_id($body['user'] ?? '', true) ? mta_str($body['user'] ?? '', 40) : '';
	$learners = mta_ac_learners();
	if ($gf) $learners = array_values(array_filter($learners, function ($u) use ($gf) { return $u['group_id'] === $gf; }));
	if ($uf) $learners = array_values(array_filter($learners, function ($u) use ($uf) { return $u['id'] === $uf; }));
	$ids = array_flip(array_column($learners, 'id'));
	$from180 = mta_addd($from, -180);
	$prog = array_values(array_filter(mta_all('SELECT p.*, l.topic FROM {ac_progress} p LEFT JOIN {ac_lessons} l ON l.id = p.lesson_id WHERE p.date >= ? AND p.date <= ?', [$from180, $to]), function ($p) use ($ids) { return isset($ids[$p['user_id']]); }));
	$dailies = array_values(array_filter(mta_all('SELECT d.*, l.title, l.topic FROM {ac_daily} d JOIN {ac_lessons} l ON l.id = d.lesson_id WHERE d.date >= ? AND d.date <= ? ORDER BY d.date DESC', [$from180, $to]), function ($d) use ($gf) { return !$gf || $d['group_id'] === $gf; }));
	$atts = array_values(array_filter(mta_all('SELECT * FROM {ac_attempts} WHERE first = 1 AND created_at >= ?', [mta_tts($from180, '00:00')]), function ($a) use ($ids) { return isset($ids[$a['user_id']]); }));
	$adate = function ($a) { return mta_tparts($a['created_at'])['date']; };
	$expected = [];
	foreach ($learners as $u) foreach ($dailies as $d) if ($d['group_id'] === $u['group_id'] && $d['published_at'] >= ((int) $u['created_at']) - 86400000) $expected[] = ['u' => $u['id'], 'd' => $d];
	$pmap = [];
	foreach ($prog as $p) $pmap[$p['user_id'] . '|' . $p['daily_id']] = $p;
	$isDone = function ($e) use ($pmap) { $p = $pmap[$e['u'] . '|' . $e['d']['id']] ?? null; return $p && ($p['status'] === 'done' || $p['status'] === 'late'); };
	$exR = array_values(array_filter($expected, function ($e) use ($from, $to, $date, $isDone) { return mta_in_range($e['d']['date'], $from, $to) && ($e['d']['closed'] || strcmp($e['d']['date'], $date) < 0 || $isDone($e)); }));
	$doneR = array_filter($exR, $isDone);
	$attR = array_values(array_filter($atts, function ($a) use ($adate, $from, $to) { return mta_in_range($adate($a), $from, $to); }));
	$avg = mta_avg_pct($attR);
	$f6 = mta_addd($to, -6);
	$active7 = [];
	foreach ($prog as $p) if (($p['status'] === 'done' || $p['status'] === 'late') && strcmp($p['date'], $f6) >= 0) $active7[$p['user_id']] = 1;
	$behind = [];
	foreach ($learners as $u) foreach ($expected as $e) if ($e['u'] === $u['id'] && mta_in_range($e['d']['date'], $f6, $to) && ($e['d']['closed'] || strcmp($e['d']['date'], $date) < 0) && !$isDone($e)) { $behind[] = ['id' => $u['id'], 'name' => $u['name']]; break; }
	$bucket = function ($s, $e) use ($expected, $atts, $date, $isDone, $adate) {
		$ex = array_values(array_filter($expected, function ($x) use ($s, $e, $date, $isDone) { return mta_in_range($x['d']['date'], $s, $e) && ($x['d']['closed'] || strcmp($x['d']['date'], $date) < 0 || $isDone($x)); }));
		$at = array_values(array_filter($atts, function ($a) use ($s, $e, $adate) { return mta_in_range($adate($a), $s, $e); }));
		return ['pct' => $ex ? (int) round(count(array_filter($ex, $isDone)) * 100 / count($ex)) : null, 'avg' => mta_avg_pct($at), 'n' => count($ex)];
	};
	$weekly = [];
	for ($i = 7; $i >= 0; $i--) { $s = mta_addd(mta_weeksat($to), -7 * $i); $weekly[] = ['label' => $s] + $bucket($s, mta_addd($s, 6)); }
	$months = []; $m_ = mta_jmonth_start($to);
	for ($i = 0; $i < 6; $i++) { array_unshift($months, $m_); $m_ = mta_jmonth_start(mta_addd($m_, -1)); }
	$monthly = [];
	foreach ($months as $i => $s) { $e = $i < 5 ? mta_addd($months[$i + 1], -1) : $to; $monthly[] = ['label' => $s, 'jm' => mta_jparts($s)['m']] + $bucket($s, $e); }
	$tp = [];
	foreach ($attR as $a) { if (!isset($tp[$a['topic']])) $tp[$a['topic']] = ['n' => 0, 's' => 0]; $tp[$a['topic']]['n']++; $tp[$a['topic']]['s'] += mta_ratio($a); }
	$topics = [];
	foreach ($tp as $t => $v) $topics[] = ['topic' => $t, 'name' => $TOP[$t] ?? $t, 'n' => $v['n'], 'avg' => (int) round($v['s'] * 100 / $v['n'])];
	usort($topics, function ($a, $b) { return $a['avg'] - $b['avg']; });
	$reps = array_values(array_filter(mta_all("SELECT user_id, date, status, value, note, task_id FROM {reports} WHERE date >= ? AND date <= ? AND task_id NOT LIKE 'L-%'", [mta_addd($from, -28), $to]), function ($r) use ($ids) { return isset($ids[$r['user_id']]); }));
	$goal = array_flip(array_column(mta_all("SELECT id FROM {tasks} WHERE kind = 'goal'"), 'id'));
	$pts = [];
	foreach (mta_all('SELECT user_id, SUM(pts) AS p FROM {ac_points} WHERE date >= ? AND date <= ? GROUP BY user_id', [$from, $to]) as $r) $pts[$r['user_id']] = (int) $r['p'];
	$rate = function ($a) { return $a ? (int) round(count(array_filter($a, function ($r) { return $r['status'] === 'done'; })) * 100 / count($a)) : null; };
	$quality = function ($a) { if (!$a) return null; $s = 0; foreach ($a as $r) $s += min(1, mb_strlen(trim((string) $r['note'])) / 80) * 0.6 + (trim((string) $r['value']) !== '' ? 0.4 : 0); return (int) round($s * 100 / count($a)); };
	$people = [];
	foreach ($learners as $u) {
		$ex = array_values(array_filter($exR, function ($e) use ($u) { return $e['u'] === $u['id']; })); $dn = array_filter($ex, $isDone);
		$at = array_values(array_filter($attR, function ($a) use ($u) { return $a['user_id'] === $u['id']; }));
		$rr = array_values(array_filter($reps, function ($r) use ($u, $from, $to) { return $r['user_id'] === $u['id'] && mta_in_range($r['date'], $from, $to); }));
		$rb = array_values(array_filter($reps, function ($r) use ($u, $from) { return $r['user_id'] === $u['id'] && strcmp($r['date'], $from) < 0; }));
		$sales = 0;
		foreach ($rr as $r) if (isset($goal[$r['task_id']]) && preg_match('/^\d+(\.\d+)?$/', trim((string) $r['value']))) $sales += (float) $r['value'];
		$ut = [];
		foreach ($at as $a) { if (!isset($ut[$a['topic']])) $ut[$a['topic']] = ['n' => 0, 's' => 0]; $ut[$a['topic']]['n']++; $ut[$a['topic']]['s'] += mta_ratio($a); }
		$weakT = [];
		foreach ($ut as $t => $v) if ($v['s'] / $v['n'] < 0.6) $weakT[] = $TOP[$t] ?? null;
		$people[] = ['id' => $u['id'], 'name' => $u['name'], 'group' => $u['group_id'], 'expected' => count($ex), 'done' => count($dn), 'pct' => $ex ? (int) round(count($dn) * 100 / count($ex)) : null,
			'avg' => mta_avg_pct($at), 'points' => $pts[$u['id']] ?? 0, 'missed' => count($ex) - count($dn), 'weak' => $weakT,
			'tasks' => ['reports' => count($rr), 'rate' => $rate($rr), 'quality' => $quality($rr), 'before' => $rate($rb), 'beforeN' => count($rb), 'sales' => $sales ?: null]];
	}
	usort($people, function ($a, $b) { return $b['points'] - $a['points']; });
	$both = array_values(array_filter($people, function ($p) { return $p['pct'] !== null && $p['tasks']['rate'] !== null && $p['expected'] >= 5 && $p['tasks']['reports'] >= 5; }));
	$r = count($both) >= 5 ? mta_pearson(array_column($both, 'pct'), array_map(function ($p) { return $p['tasks']['rate']; }, $both)) : null;
	if (count($both) < 5 || $r === null) $corr = ['enough' => false, 'n' => count($both), 'text' => 'داده کافی نیست: برای بررسی ارتباط آموزش و عملکرد، دست‌کم ۵ نفر با حداقل ۵ درس و ۵ گزارش کاری در این بازه لازم است.'];
	else {
		$strength = abs($r) < 0.3 ? 'ضعیف یا بدون ارتباط روشن' : (abs($r) < 0.6 ? 'متوسط' : 'قوی');
		$rr2 = round($r * 100) / 100;
		$corr = ['enough' => true, 'n' => count($both), 'r' => $rr2, 'text' => 'هم‌بستگی بین درصد تکمیل آموزش و درصد انجام کارها در ' . count($both) . ' نفر: ' . ($r >= 0 ? 'مثبت' : 'منفی') . ' و ' . $strength . ' (r = ' . $rr2 . '). این فقط هم‌زمانی را نشان می‌دهد، نه علت را؛ عوامل دیگر (فصل، حجم کار، بازار) هم اثر دارند.'];
	}
	$inR = array_values(array_filter($dailies, function ($d) use ($from, $to) { return mta_in_range($d['date'], $from, $to); }));
	$recent = array_map(function ($d) use ($prog, $learners, $TOP) {
		return ['date' => $d['date'], 'group' => $d['group_id'], 'title' => $d['title'], 'topic' => $TOP[$d['topic']] ?? null, 'closed' => (bool) (int) $d['closed'],
			'done' => count(array_filter($prog, function ($p) use ($d) { return $p['daily_id'] === $d['id'] && ($p['status'] === 'done' || $p['status'] === 'late'); })),
			'members' => count(array_filter($learners, function ($u) use ($d) { return $u['group_id'] === $d['group_id']; }))];
	}, array_slice($inR, 0, 15));
	return [
		'from' => $from, 'to' => $to, 'groups' => mta_ac_groups(), 'learners' => array_map(function ($u) { return ['id' => $u['id'], 'name' => $u['name'], 'group' => $u['group_id']]; }, $learners),
		'stats' => ['published' => count($inR), 'completion' => $exR ? (int) round(count($doneR) * 100 / count($exR)) : null, 'active' => count($active7), 'total' => count($learners), 'behind' => $behind, 'avg' => $avg],
		'weekly' => $weekly, 'monthly' => $monthly, 'topics' => $topics, 'people' => $people, 'corr' => $corr,
		'board' => array_values(array_filter(mta_board($from, $to), function ($x) use ($ids) { return isset($ids[$x['id']]); })), 'recent' => $recent,
	];
}
