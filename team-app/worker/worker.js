// فایل ساخته‌شده؛ کل این فایل را در Cloudflare کپی کنید. منبع: src.js و ../web/app.html
// سرور «برنامه کار تیم» روی Cloudflare Workers + D1 (رایگان)
// این فایل منبع است؛ build.js آن را همراه با صفحه وب در worker.js می‌سازد.
const APP_HTML = [
"<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid",
"th, initial-scale=1, viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#000000\">\n<title>برنامه کار تیم</title>\n<sty",
"le>\n:root{color-scheme:dark;--p:#d4d7dd;--pl:#26282c;--bg:#050505;--card:#141414;--in:#0d0d0d;--t:#f3f4f6;--m:#9ca3af;--",
"b:#2b2b2e;--ok:#22c55e;--warn:#f59e0b;--bad:#f87171;--silver:linear-gradient(135deg,#f8fafc 0%,#b8bdc6 45%,#eceef1 60%,#",
"8b9099 100%)}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n[role=button]:focus-visible,button:focus-",
"visible{outline:2px solid #e5e7eb;outline-offset:2px}\nhtml,body{margin:0;background:var(--bg);color:var(--t);font-family",
":Vazirmatn,Tahoma,sans-serif;font-size:15px}\nbutton,input,select,textarea{font:inherit;color:inherit}\nheader{position:st",
"icky;top:0;z-index:5;background:#000;border-bottom:1px solid var(--b);color:var(--t);padding:12px 16px;display:flex;alig",
"n-items:center;gap:10px;padding-top:max(12px,env(safe-area-inset-top))}\nheader h1{font-size:17px;margin:0;flex:1}\nheader",
" .sub{font-size:12px;opacity:.85}\nmain{padding:12px;max-width:860px;margin:0 auto;padding-bottom:90px}\nnav.tabs{position",
":fixed;bottom:0;left:0;right:0;background:#000;border-top:1px solid var(--b);display:flex;z-index:5;padding-bottom:env(s",
"afe-area-inset-bottom)}\nnav.tabs button{flex:1;border:0;background:none;padding:9px 2px 8px;font-size:12px;color:var(--m",
");display:flex;flex-direction:column;align-items:center;gap:2px}\nnav.tabs button .i{font-size:20px;line-height:1}\nnav.ta",
"bs button.on{color:var(--p);font-weight:700}\n.card{background:var(--card);border:1px solid var(--b);border-radius:14px;p",
"adding:14px;margin-bottom:12px}\n.card h2{font-size:15px;margin:0 0 10px}\n.muted{color:var(--m);font-size:13px}\n.row{disp",
"lay:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.grow{flex:1}\nlabel{display:block;font-size:13px;color:var(--m);marg",
"in:10px 0 4px}\ninput,select,textarea{width:100%;padding:10px 12px;border:1px solid var(--b);border-radius:10px;backgroun",
"d:var(--in)}\ntextarea{min-height:70px;resize:vertical}\n.btn{border:0;border-radius:10px;padding:10px 16px;background:var",
"(--silver);color:#0a0a0a;font-weight:600;cursor:pointer}\n.btn.sec{background:var(--pl);color:var(--t);border:1px solid v",
"ar(--b)}\n.btn.ghost{background:none;color:var(--p);padding:6px 10px}\n.btn.danger{background:#2a1212;color:var(--bad)}\n.b",
"tn.full{width:100%;margin-top:14px}\n.btn:disabled{opacity:.5}\n.task{display:flex;gap:10px;align-items:flex-start;padding",
":12px 0;border-top:1px solid var(--b);cursor:pointer}\n.task:first-of-type{border-top:0}\n.dot{width:26px;height:26px;bord",
"er-radius:50%;border:2px solid var(--b);flex:none;display:flex;align-items:center;justify-content:center;font-size:14px;",
"color:#fff;margin-top:2px}\n.dot.done{background:var(--ok);border-color:var(--ok)}\n.dot.partial{background:var(--warn);bo",
"rder-color:var(--warn)}\n.dot.problem{background:var(--bad);border-color:var(--bad)}\n.tt{font-weight:600}\n.tg{font-size:1",
"3px;color:var(--m);margin-top:2px}\n.chip{display:inline-block;font-size:11px;padding:2px 8px;border-radius:20px;backgrou",
"nd:var(--bg);color:var(--m);margin-inline-start:4px}\n.chip.done{background:#0f2a18;color:var(--ok)}.chip.partial{backgro",
"und:#2d2208;color:var(--warn)}.chip.problem{background:#2a1212;color:var(--bad)}\n.goal{background:linear-gradient(135deg",
",#1c1d20,#2e3036);border-color:#3a3c42;color:#fff}\n.goal .muted{color:#c7cad1}\n.stats{display:grid;grid-template-columns",
":repeat(auto-fit,minmax(120px,1fr));gap:8px}\n.stat{background:var(--bg);border-radius:12px;padding:10px;text-align:cente",
"r}\n.stat b{display:block;font-size:22px}\ntable{width:100%;border-collapse:collapse;font-size:13px}\nth,td{padding:8px 6px",
";border-bottom:1px solid var(--b);text-align:right}\nth{color:var(--m);font-weight:500}\n.bar{height:6px;background:var(--",
"b);border-radius:6px;overflow:hidden;margin-top:4px}.bar i{display:block;height:100%;background:var(--ok)}\n.rep{border-t",
"op:1px solid var(--b);padding:10px 0}\n.rep:first-of-type{border-top:0}\n.cm{background:#1d1f24;border-radius:10px;padding",
":8px 10px;margin-top:6px;font-size:13px}\n.seg{display:flex;gap:6px}\n.seg button{flex:1;padding:10px 4px;border:1px solid",
" var(--b);border-radius:10px;background:var(--in);font-size:13px}\n.seg button.on.done{background:var(--ok);color:#fff;bo",
"rder-color:var(--ok)}\n.seg button.on.partial{background:var(--warn);color:#fff;border-color:var(--warn)}\n.seg button.on.",
"problem{background:var(--bad);color:#fff;border-color:var(--bad)}\n.modal{position:fixed;inset:0;background:rgba(0,0,0,.7",
");z-index:20;display:flex;align-items:flex-end;justify-content:center}\n.sheet{background:var(--card);border:1px solid va",
"r(--b);width:100%;max-width:560px;border-radius:18px 18px 0 0;padding:18px;max-height:92vh;overflow:auto;padding-bottom:",
"max(18px,env(safe-area-inset-bottom))}\n@media(min-width:700px){.modal{align-items:center}.sheet{border-radius:18px}}\n.to",
"ast{position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#e5e7eb;color:#0a0a0a;padding:10px 16px;bo",
"rder-radius:10px;z-index:30;font-size:14px;max-width:90%}\n.center{max-width:420px;margin:40px auto}\n.logo{width:120px;ma",
"rgin:6px auto 14px}.logo svg,.hlogo svg{display:block;width:100%;height:auto}.hlogo{width:40px;flex:none}\n.err{color:var",
"(--bad);font-size:13px;margin-top:8px}\n.pill{font-size:12px;background:#1f2023;padding:4px 10px;border-radius:20px;borde",
"r:1px solid var(--b);color:var(--t)}\n.sect{font-size:13px;font-weight:700;color:var(--p);margin:14px 0 4px}\n.offline{bac",
"kground:#2d2208;color:#fcd34d;font-size:12px;text-align:center;padding:4px}\n</style>\n</head>\n<body>\n<div id=\"app\"></div>",
"\n<script>\n'use strict';\nvar LOGO='<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 580\"><defs><linearGradient id",
"=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f8fafc\"/><stop offset=\".45\" stop-color=\"#9ca3af\"/><stop o",
"ffset=\".6\" stop-color=\"#e5e7eb\"/><stop offset=\"1\" stop-color=\"#6b7280\"/></linearGradient></defs><path fill=\"url(#g)\" d=\"",
"M335 8L645 570H368L342 493H480L353 215L135 570H10ZM425 28H483L648 335L785 28H888V570H812L802 210L702 445H645Z\"/></svg>';",
"\n// ---------- تنظیمات و ابزار ----------\nvar BAKED_SERVER = '__SERVER__';\nvar STATUS = {done:'انجام شد', partial:'نیمه‌",
"کاره', problem:'مشکل دارم'};\nvar KIND = {goal:'هدف هفته', daily:'روزانه', weekly:'هفتگی'};\nfunction readJSON(k, def, ok)",
"{ try{ var v=JSON.parse(localStorage.getItem(k)); return (v!=null && ok(v)) ? v : def; }catch(e){ return def; } }\nvar S ",
"= {\n  server: localStorage.getItem('server') || '',\n  token: '', // پایین‌تر فقط از رکورد نشست همان سرور خوانده می‌شود\n ",
" // کش فقط وقتی استفاده می‌شود که با همین توکن و سرور ذخیره شده باشد (تب دیگری با حساب دیگر نتواند آن را عوض کند)\n  data",
": readJSON('cache', null, function(v){ return v && v.user && typeof v.user.id==='string' && ['users','areas','tasks','re",
"ports'].every(function(k){ return Array.isArray(v[k]) && v[k].every(function(x){ return x && typeof x==='object' && type",
"of x.id==='string'; }); }); }),\n  outbox: loadOutbox(),\n  owner: null, // کاربری که سرور برای توکن فعلی تأیید کرده\n  tab",
": null, online: true, filter: {}\n};\nif (!S.server) {\n  if (BAKED_SERVER.indexOf('__') !== 0 && okOrigin(BAKED_SERVER)) S",
".server = BAKED_SERVER;\n  else if (location.protocol.indexOf('http') === 0 && location.hostname !== 'appassets.androidpl",
"atform.net') S.server = location.origin;\n}\n// توکن همراه سروری که آن را داده ذخیره می‌شود؛ اگر سرور انتخاب‌شده فرق کند، ",
"خارج‌شده شروع می‌کنیم\n(function(){\n  var old=localStorage.getItem('token');\n  if(old!==null) localStorage.removeItem('to",
"ken'); // توکن قدیمی معلوم نیست مال کدام سرور است؛ کنار گذاشته می‌شود و یک بار دوباره وارد می‌شوید\n  var ses=readJSON('s",
"ession', null, function(v){ return v && typeof v.server==='string' && typeof v.token==='string' && v.token.length>0 && v",
".v===2; }); // رکوردهای بدون نسخه (شاید با سرور اشتباه جفت شده‌اند) پذیرفته نمی‌شوند\n  if(ses && ses.server===S.server) ",
"S.token=ses.token;\n})();\nif (S.data && S.data._k!==sess()) S.data=null; // کش متعلق به نشست دیگری است\nfunction $(s, r){r",
"eturn (r||document).querySelector(s)}\nfunction esc(s){return String(s==null?'':s).replace(/[&<>\"']/g,function(c){return ",
"{'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]})}\nfunction fa(n){return String(n).replace(/\\d/g,functio",
"n(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})}\nfunction en(s){return String(s||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.inde",
"xOf(d)}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})}\n// تاریخ امروز تهران به شکل YYYY-MM-DD (از اجزای",
" عددی ساخته می‌شود؛ قالب en-CA در برخی مرورگرها فرق دارد)\nfunction today(){var p={};new Intl.DateTimeFormat('en-US',{tim",
"eZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(function(x){p[x.typ",
"e]=x.value});return p.year+'-'+p.month+'-'+p.day};\nfunction addDays(d,n){var t=new Date(d+'T00:00:00Z');t.setUTCDate(t.g",
"etUTCDate()+n);return t.toISOString().slice(0,10)}\nfunction weekStart(d){var dow=new Date(d+'T00:00:00Z').getUTCDay();re",
"turn addDays(d,-((dow+1)%7))}\nfunction jdate(d,opt){try{return new Intl.DateTimeFormat('fa-IR-u-ca-persian',Object.assig",
"n({timeZone:'UTC'},opt||{year:'numeric',month:'long',day:'numeric'})).format(new Date(d+'T12:00:00Z'))}catch(e){return d",
"}}\nfunction jday(d){return jdate(d,{weekday:'long',day:'numeric',month:'long'})}\nfunction uid(){return Date.now().toStri",
"ng(36)+Math.random().toString(36).slice(2,8)}\nfunction toast(m){var t=document.createElement('div');t.className='toast';",
"t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}\n// شناسه امن برای قرار دادن در onc",
"lick (هر چیز دیگری حذف می‌شود)\n// فقط https (یا http روی همین دستگاه برای آزمایش)\nfunction okOrigin(v){ try{ var u=new U",
"RL(v); return (u.protocol==='https:' || (u.protocol==='http:' && /^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(u.hostname)))",
" && !u.username && !u.password && u.pathname==='/' && !u.search && !u.hash; }catch(e){ return false; } }\nfunction sid(v)",
"{ v=String(v==null?'':v); return /^[A-Za-z0-9_-]{1,40}$/.test(v)?v:''; }\n// صف گزارش‌ها جدا و اول ذخیره می‌شود تا پر شدن",
" حافظه با کش، گزارش را از بین نبرد\nfunction loadOutbox(){ return readJSON('outbox', [], Array.isArray).filter(function(o",
"){ return o && typeof o==='object' && o.body && typeof o.body.user_id==='string'; }); }\nfunction saveOutbox(){ localStor",
"age.setItem('outbox',JSON.stringify(S.outbox)); }\nfunction save(){ try{ if(S.data) S.data._k=sess(); localStorage.setIte",
"m('cache',JSON.stringify(S.data)); }catch(e){ try{ localStorage.removeItem('cache'); }catch(e2){} } }\n\nfunction sess(){ ",
"return S.server+'|'+S.token; }\nasync function api(path, body){\n  var k0=sess();\n  var opt={method: body===undefined?'GET",
"':'POST', headers:{'Content-Type':'application/json'}};\n  if (S.token) opt.headers['Authorization']='Bearer '+S.token;\n ",
" if (body!==undefined) opt.body=JSON.stringify(body);\n  var r;\n  try { r = await fetch(S.server.replace(/\\/$/,'')+'/api/",
"'+path, opt); }\n  catch(e){ var er=new Error('اتصال به سرور برقرار نشد. اینترنت را بررسی کنید.'); er.offline=true; er.st",
"ale=sess()!==k0; throw er; }\n  var j={}; try{ j = await r.json(); }catch(e){}\n  if (r.status===401 && path!=='login' && ",
"S.token && sess()===k0){ logout(true); }\n  if (!r.ok){ var e2=new Error(j.error || ('خطای سرور ('+r.status+')')); e2.sta",
"tus=r.status; throw e2; }\n  if (path==='report' && j.ok!==true){ var e3=new Error('پاسخ نامعتبر از سرور'); e3.status=502",
"; throw e3; } // بدون تأیید سرور، گزارش در صف می‌ماند\n  return j;\n}\n\n// ---------- همگام‌سازی ----------\n// فقط وقتی ارس",
"ال می‌شود که سرور همین کاربر را برای همین توکن تأیید کرده باشد\nfunction mine(o){ return !!S.owner && o.server===S.server",
" && o.body && o.body.user_id===S.owner; }\nfunction pending(){ var u=S.owner||(S.data&&S.data.user.id); return S.outbox.f",
"ilter(function(o){ return o.server===S.server && o.body && o.body.user_id===u; }).length; }\n// هر درخواست شماره می‌گیرد ",
"و پاسخ قدیمی‌تر روی پاسخ تازه‌تر نوشته نمی‌شود\nvar bootSeq=0, bootApplied=0;\nasync function boot(k){ var n=++bootSeq, d=",
"await api('bootstrap'); if(k!==sess() || n<bootApplied) return null; bootApplied=n; return d; }\nasync function sync(quie",
"t){\n  var k=sess();\n  try{\n    var d = await boot(k);\n    if(k!==sess()) return;\n    if(d){ S.data = d; S.owner = d.user",
".id; S.online = true; save(); }\n    if(S.owner && pending()){ await flush(); if(k!==sess()) return; d = await boot(k); i",
"f(k!==sess()) return; if(d){ S.data = d; save(); } }\n  }catch(e){ if(k!==sess()) return; if(e.offline){S.online=false} e",
"lse if(!quiet) toast(e.message); }\n  render();\n}\nvar flushing=null;\nfunction flush(){\n  if(!flushing) flushing=(async fu",
"nction(){\n    try{\n      var k0=sess(), own0=S.owner;\n      while (true){\n        if (sess()!==k0 || S.owner!==own0) bre",
"ak; // ورود کاربر دیگر: توقف\n        var idx = S.outbox.findIndex(mine); if (idx<0) break;\n        var it = S.outbox[idx",
"];\n        try{ await api(it.path, it.body); dropQueued(it); } // ثبت شد: روی همان سرور قبلی ذخیره شده، پس حذف از صف درس",
"ت است\n        catch(e){\n          if (sess()!==k0 || S.owner!==own0) return; // پاسخ دیررس از نشست قبلی: صف دست نخورد\n  ",
"        // خطای شبکه یا خطای موقت سرور: گزارش در صف می‌ماند\n          if (e.offline || !e.status || e.status>=500 || e.s",
"tatus===401 || e.status===429){ if(e.offline && sess()===k0) S.online=false; return; }\n          dropQueued(it); toast(e",
".message);\n        }\n      }\n    } catch(e){}\n  })().then(function(){ flushing=null; });\n  return flushing;\n}\n// پیش از ",
"هر تغییر، صف را از حافظه دوباره می‌خوانیم تا گزارش‌های تب‌های دیگر پاک نشوند\nfunction queue(path, body){ S.outbox=loadOu",
"tbox(); S.outbox.push({path:path, body:body, server:S.server}); saveOutbox(); }\nfunction sameQ(a,b){ return a.path===b.p",
"ath && a.server===b.server && a.body.id===b.body.id && a.body.updated_at===b.body.updated_at; }\nfunction dropQueued(it){",
" S.outbox=loadOutbox().filter(function(o){ return !sameQ(o,it); }); saveOutbox(); }\n\nfunction logout(expired){\n  if(!exp",
"ired && pending() && !confirm('هنوز '+fa(pending())+' گزارش به سرور نرسیده. با ورود دوباره همین حساب ارسال می‌شوند. خارج",
" می‌شوید؟')) return;\n  if(!expired){ api('logout',{}).catch(function(){}); }\n  S.owner=null; closeModal();\n  // صف گزارش",
"‌ها نگه داشته می‌شود و فقط با ورود دوباره همان کاربر روی همان سرور ارسال می‌شود\n  S.token=''; S.data=null; localStorage.",
"removeItem('session'); localStorage.removeItem('cache'); save();\n  render();\n  if(expired) toast('دوباره وارد شوید');\n}\n",
"\n// ---------- صفحه‌های ورود ----------\nfunction viewServer(){\n  return '<div class=\"center card\"><div class=\"logo\">'+LO",
"GO+'</div><h2 style=\"text-align:center\">برنامه کار تیم</h2>'+\n  '<p class=\"muted\">آدرس سرور را که مدیر به شما داده وارد ",
"کنید.</p>'+\n  '<label>آدرس سرور</label><input id=\"srv\" dir=\"ltr\" placeholder=\"https://team.example.workers.dev\" value=\"'",
"+esc(S.server)+'\">'+\n  '<div id=\"err\" class=\"err\"></div><button class=\"btn full\" onclick=\"setServer()\">ادامه</button></d",
"iv>';\n}\nvar checkingServer=false;\nasync function setServer(){\n  var v=$('#srv').value.trim(); if(!v) return;\n  if(!/^htt",
"ps?:\\/\\//i.test(v)) v='https://'+v;\n  if(!okOrigin(v)){ $('#err').textContent='آدرس باید فقط دامنه و با https باشد، مثل ",
"https://team.example.workers.dev'; return; }\n  if(checkingServer) return; checkingServer=true; // فقط یک بررسی آدرس در ه",
"ر لحظه\n  var prev=S.server, n=++loginSeq; S.server=v.replace(/\\/$/,'');\n  try{\n    var st=await fetchStatus(); if(n!==lo",
"ginSeq) return;\n    if(typeof st.needsSetup!=='boolean') throw new Error('این آدرس سرور برنامه نیست');\n    localStorage.",
"setItem('server',S.server); S.needsSetup=st.needsSetup; render();\n  }\n  catch(e){ if(n!==loginSeq) return; S.server=prev",
"; $('#err').textContent='سرور پیدا نشد: '+e.message; }\n  finally{ checkingServer=false; }\n}\nasync function fetchStatus()",
"{ return api('status'); }\nfunction viewLogin(){\n  if (S.needsSetup) return '<div class=\"center card\"><div class=\"logo\">'",
"+LOGO+'</div><h2 style=\"text-align:center\">راه‌اندازی اولیه</h2>'+\n    '<p class=\"muted\">سرور تازه است. حساب مدیر را بسا",
"زید. کارها و هدف‌های سه حوزه به‌صورت نمونه اضافه می‌شوند.</p>'+\n    '<label>نام شما</label><input id=\"nm\" value=\"مدیر\">'",
"+\n    '<label>نام کاربری</label><input id=\"us\" dir=\"ltr\" autocapitalize=\"off\">'+\n    '<label>رمز عبور (حداقل ۶ حرف)</lab",
"el><input id=\"pw\" type=\"password\" dir=\"ltr\">'+\n    '<label>کد راه‌اندازی (فقط اگر در Cloudflare متغیر SETUP_CODE گذاشته‌",
"اید)</label><input id=\"sc\" dir=\"ltr\">'+\n    '<div id=\"err\" class=\"err\"></div><button class=\"btn full\" onclick=\"doSetup()",
"\">ساخت حساب مدیر</button></div>';\n  return '<div class=\"center card\"><div class=\"logo\">'+LOGO+'</div><h2 style=\"text-ali",
"gn:center\">ورود</h2>'+\n    '<label>نام کاربری</label><input id=\"us\" dir=\"ltr\" autocapitalize=\"off\" autocomplete=\"usernam",
"e\">'+\n    '<label>رمز عبور</label><input id=\"pw\" type=\"password\" dir=\"ltr\" autocomplete=\"current-password\" onkeydown=\"if",
"(event.key===\\'Enter\\')doLogin()\">'+\n    '<div id=\"err\" class=\"err\"></div><button class=\"btn full\" onclick=\"doLogin()\">و",
"رود</button>'+\n    (BAKED_SERVER.indexOf('__')===0?'<button class=\"btn ghost full\" onclick=\"changeServer()\">تغییر آدرس س",
"رور</button>':'')+'</div>';\n}\nfunction changeServer(){ loginSeq++; S.server=''; localStorage.removeItem('server'); rende",
"r(); }\nvar loginSeq=0;\nasync function doLogin(){\n  var n=++loginSeq, srv=S.server;\n  try{ var r=await api('login',{usern",
"ame:en($('#us').value.trim()),password:en($('#pw').value)}); if(n===loginSeq && srv===S.server){ if(!okTok(r)) throw new",
" Error('پاسخ نامعتبر از سرور'); afterLogin(r); } }\n  catch(e){ if(n===loginSeq) $('#err').textContent=e.message; }\n}\nfun",
"ction okTok(r){ return r && typeof r.token==='string' && r.token.length>0; }\nvar settingUp=false;\nasync function doSetup",
"(){\n  if(settingUp) return; settingUp=true; // فقط یک درخواست راه‌اندازی در هر لحظه\n  var n=++loginSeq, srv=S.server;\n  ",
"try{ var r=await api('setup',{name:$('#nm').value.trim(),username:en($('#us').value.trim()),password:en($('#pw').value),",
"code:en($('#sc').value.trim())}); if(n!==loginSeq || srv!==S.server) return; if(!okTok(r)) throw new Error('پاسخ نامعتبر",
" از سرور'); S.needsSetup=false; afterLogin(r); }\n  catch(e){\n    if(n!==loginSeq) return;\n    // اگر حساب مدیر را درخواس",
"ت یا تب دیگری ساخته، به صفحه ورود برمی‌گردیم\n    try{ var st=await fetchStatus(); if(n===loginSeq && srv===S.server && s",
"t.needsSetup===false){ S.needsSetup=false; render(); toast('سرور قبلاً راه‌اندازی شده. وارد شوید.'); return; } }catch(e2",
"){}\n    if(n===loginSeq) $('#err').textContent=e.message;\n  }\n  finally{ settingUp=false; }\n}\nfunction afterLogin(r){ S.",
"token=r.token; S.owner=null; S.data=null; localStorage.setItem('session',JSON.stringify({v:2,server:S.server,token:r.tok",
"en})); localStorage.removeItem('cache'); S.tab=null; render(); sync(); }\n\n// ---------- داده‌های کمکی ----------\nfunctio",
"n me(){ return S.data.user; }\nfunction isAdmin(){ return me().role==='admin'; }\nfunction areaName(id){ var a=(S.data.are",
"as||[]).find(function(x){return x.id===id}); return a?a.name:(id||'—'); }\nfunction userName(id){ var u=(S.data.users||[]",
").find(function(x){return x.id===id}); return u?u.name:'—'; }\nfunction myAreas(){ var u=me(); return (u.areas||'').split",
"(',').filter(Boolean); }\nfunction tasksFor(u){\n  var ar=(u.areas||'').split(',').filter(Boolean);\n  return S.data.tasks.",
"filter(function(t){ return t.active && (t.assignee ? t.assignee===u.id : ar.indexOf(t.area)>=0); });\n}\nfunction reportFo",
"r(uidv, taskId, kind){\n  var d=today(), ws=weekStart(d);\n  var list=S.data.reports.filter(function(r){ return r.user_id=",
"==uidv && r.task_id===taskId && (kind==='daily'? r.date===d : r.date>=ws && r.date<=d); });\n  // گزارش‌های صف‌شده‌ی آفلا",
"ین\n  // برای نمایش، کش همین نشست هم کافی است (ارسال همچنان فقط با تأیید سرور در mine())\n  var who=S.owner||(S.data&&S.da",
"ta.user.id);\n  S.outbox.forEach(function(o){ var b=o.body; if(o.server===S.server && o.path==='report' && b.user_id===wh",
"o && b.user_id===uidv && b.task_id===taskId && (kind==='daily'? b.date===d : b.date>=ws && b.date<=d)) list.push(b); });",
"\n  // نسخه‌ی در صف (آخرین ویرایش) بر نسخه‌ی سرور همان گزارش مقدم است\n  var byId={}; list.forEach(function(r){ byId[r.id]",
"=r; });\n  list=Object.keys(byId).map(function(k){ return byId[k]; });\n  list.sort(function(a,b){return (b.updated_at||0)",
"-(a.updated_at||0)});\n  return list[0];\n}\n\n// ---------- پنل هم‌تیمی: امروز ----------\nfunction viewToday(){\n  var u=me(",
"), d=today(), ts=tasksFor(u);\n  var goals=ts.filter(function(t){return t.kind==='goal'}), daily=ts.filter(function(t){re",
"turn t.kind==='daily'}), weekly=ts.filter(function(t){return t.kind==='weekly'});\n  var doneD=daily.filter(function(t){v",
"ar r=reportFor(u.id,t.id,'daily');return r&&r.status==='done'}).length;\n  var h='<div class=\"card goal\"><div class=\"row\"",
"><div class=\"grow\"><div style=\"font-size:13px;opacity:.9\">'+jday(d)+'</div><div style=\"font-size:20px;font-weight:700;ma",
"rgin-top:2px\">سلام '+esc(u.name)+'</div></div>'+\n    '<div style=\"text-align:center\"><div style=\"font-size:26px;font-wei",
"ght:800\">'+fa(doneD)+'/'+fa(daily.length)+'</div><div style=\"font-size:12px;opacity:.9\">کار امروز</div></div></div>';\n  ",
"goals.forEach(function(g){ var r=reportFor(u.id,g.id,'goal'); h+='<div role=\"button\" tabindex=\"0\" style=\"margin-top:12px",
";background:rgba(255,255,255,.15);border-radius:10px;padding:10px;cursor:pointer\" onclick=\"openReport(\\''+sid(g.id)+'\\')",
"\"><div style=\"font-size:12px;opacity:.85\">🎯 هدف این هفته · '+esc(areaName(g.area))+'</div><div style=\"font-weight:700\">",
"'+esc(g.title)+'</div><div style=\"font-size:13px;opacity:.9\">'+esc(g.target)+'</div>'+(r?'<div style=\"font-size:12px;mar",
"gin-top:4px\">آخرین گزارش: '+esc(STATUS[r.status]||r.status)+(r.value?' · عدد: '+esc(fa(r.value)):'')+'</div>':'')+'</div",
">'; });\n  h+='</div>';\n  h+=taskCard('کارهای روزانه', daily, 'daily');\n  h+=taskCard('کارهای این هفته (تا پنج‌شنبه)', we",
"ekly, 'weekly');\n  h+='<button class=\"btn sec full\" onclick=\"openReport(null)\">+ گزارش کار دیگر</button>';\n  if(!ts.leng",
"th) h='<div class=\"card muted\">هنوز کاری برای حوزه شما تعریف نشده. با مدیر هماهنگ کنید.</div>'+h;\n  return h;\n}\nfunction",
" taskCard(title, list, kind){\n  if(!list.length) return '';\n  var u=me(), h='<div class=\"card\"><h2>'+title+'</h2>', last",
"Area=null, multi=myAreas().length>1;\n  list.forEach(function(t){\n    if(multi && t.area!==lastArea){ h+='<div class=\"sec",
"t\">'+esc(areaName(t.area))+'</div>'; lastArea=t.area; }\n    var r=reportFor(u.id,t.id,kind), st=r?r.status:'';\n    h+='<",
"div class=\"task\" role=\"button\" tabindex=\"0\" onclick=\"openReport(\\''+sid(t.id)+'\\')\"><div class=\"dot '+esc(st)+'\">'+(st==",
"='done'?'✓':st==='partial'?'½':st==='problem'?'!':'')+'</div><div class=\"grow\"><div class=\"tt\">'+esc(t.title)+'</div><di",
"v class=\"tg\">🎯 '+esc(t.target)+'</div>'+\n      (r?'<div class=\"tg\"><span class=\"chip '+esc(st)+'\">'+esc(STATUS[st]||st)",
"+'</span>'+(r.value?'<span class=\"chip\">عدد: '+esc(fa(r.value))+'</span>':'')+(r.admin_comment?'<span class=\"chip\">💬 نظ",
"ر مدیر</span>':'')+'</div>':'')+'</div></div>';\n  });\n  return h+'</div>';\n}\nfunction openReport(taskId){\n  var t=taskId",
"?S.data.tasks.find(function(x){return x.id===taskId}):null, u=me();\n  if(taskId && !t) return;\n  var r=t?reportFor(u.id,",
"t.id,t.kind==='daily'?'daily':'weekly'):null;\n  var st=r?r.status:'done';\n  var h='<div class=\"sheet\"><div class=\"row\"><",
"h2 class=\"grow\" style=\"margin:0\">'+(t?esc(t.title):'گزارش کار دیگر')+'</h2><button class=\"btn ghost\" onclick=\"closeModal",
"()\">بستن</button></div>';\n  if(t) h+='<div class=\"muted\" style=\"margin-top:6px\">'+KIND[t.kind]+' · '+esc(areaName(t.area",
"))+'<br>🎯 '+esc(t.target)+'</div>';\n  if(r&&r.admin_comment) h+='<div class=\"cm\">💬 نظر مدیر: '+esc(r.admin_comment)+'<",
"/div>';\n  if(!t){ h+='<label>عنوان کار</label><input id=\"rtitle\" placeholder=\"مثلاً بازدید از نمایشگاه\">';\n    var ar=my",
"Areas(); h+='<label>حوزه</label><select id=\"rarea\">'+S.data.areas.map(function(a){return '<option value=\"'+a.id+'\"'+(ar[",
"0]===a.id?' selected':'')+'>'+esc(a.name)+'</option>'}).join('')+'</select>'; }\n  h+='<label>وضعیت</label><div class=\"se",
"g\" id=\"rst\">'+['done','partial','problem'].map(function(k){return '<button class=\"'+k+(k===st?' on':'')+'\" data-k=\"'+k+'",
"\" onclick=\"pickSt(this)\">'+STATUS[k]+'</button>'}).join('')+'</div>';\n  h+='<label>نتیجه (عدد) — مثلاً تعداد تماس، فروش،",
" استوری</label><input id=\"rval\" inputmode=\"numeric\" value=\"'+esc(r&&r.value?r.value:'')+'\">';\n  h+='<label>توضیح و بازخو",
"رد (اگر مشکل دارید بنویسید چه کمکی لازم است)</label><textarea id=\"rnote\">'+esc(r?r.note:'')+'</textarea>';\n  h+='<button",
" class=\"btn full\" onclick=\"sendReport('+(t?'\\''+sid(t.id)+'\\'':'null')+','+(r&&r.id&&r.date===today()?'\\''+sid(r.id)+'\\'",
",\\''+sid(r.date)+'\\'':'null')+')\">ثبت گزارش</button></div>';\n  showModal(h);\n}\nfunction pickSt(b){ b.parentNode.querySel",
"ectorAll('button').forEach(function(x){x.classList.remove('on')}); b.classList.add('on'); }\nfunction sendReport(taskId, ",
"existingId, existingDate){\n  var t=taskId?S.data.tasks.find(function(x){return x.id===taskId}):null;\n  if(taskId && !t){",
" toast('این کار را مدیر حذف کرده است. متن را کپی کنید و از «گزارش کار دیگر» ثبت کنید.'); return; } // فرم باز می‌ماند تا",
" متن از دست نرود\n  var title=t?t.title:($('#rtitle').value.trim());\n  if(!title){ toast('عنوان کار را بنویسید'); return;",
" }\n  var ex = existingId && S.data.reports.find(function(x){return x.id===existingId});\n  var day=today();\n  if (existin",
"gDate!==day || (ex && ex.date!==day)) existingId=null; // گزارش دیروز بازنویسی نشود\n  var b={ id: existingId||uid(), use",
"r_id: me().id, task_id: taskId||'', task_title: title, area: t?t.area:$('#rarea').value,\n    date: day, status: $('#rst ",
".on').dataset.k, value: en($('#rval').value.trim()), note: $('#rnote').value.trim(), updated_at: Date.now() };\n  // به‌ر",
"وزرسانی فوری در حافظه\n  var i=S.data.reports.findIndex(function(x){return x.id===b.id});\n  if(i>=0) b.admin_comment=S.da",
"ta.reports[i].admin_comment, S.data.reports[i]=b; else S.data.reports.unshift(b);\n  try{ queue('report', b); }catch(e){ ",
"S.outbox.pop(); toast('ذخیره گزارش روی گوشی ممکن نشد (حافظه پر است). دوباره تلاش کنید.'); return; }\n  save(); closeModal",
"(); render(); toast('گزارش ثبت شد');\n  sync(true);\n}\n\n// ---------- گزارش‌ها (هر دو نقش) ----------\n// گزارش‌های ارسال‌ن",
"شده همین کاربر روی همین سرور هم در فهرست دیده شوند (آخرین نسخه هر گزارش)\nfunction withPending(reports){\n  var u=S.owner|",
"|(S.data&&S.data.user.id), by={};\n  S.outbox.forEach(function(o){ if(o.path==='report' && o.server===S.server && o.body ",
"&& o.body.user_id===u && (!by[o.body.id] || o.body.updated_at>by[o.body.id].updated_at)) by[o.body.id]=o.body; });\n  var",
" out=reports.map(function(r){ var p=by[r.id]; if(!p) return r; delete by[r.id]; return Object.assign({},r,p,{admin_comme",
"nt:r.admin_comment,_pending:true}); }); // نسخه صف همیشه تازه‌ترین نسخه این کاربر است\n  Object.keys(by).forEach(function",
"(id){ out.unshift(Object.assign({},by[id],{_pending:true})); });\n  return out.sort(function(a,b){ return a.date<b.date?1",
":a.date>b.date?-1:(b.updated_at||0)-(a.updated_at||0); });\n}\nfunction viewReports(){\n  var f=S.filter, admin=isAdmin();\n",
"  var from=f.from||addDays(today(),-6), to=f.to||today();\n  var list=withPending(S.data.reports).filter(function(r){\n   ",
" return r.date>=from && r.date<=to && (!f.user||r.user_id===f.user) && (!f.area||r.area===f.area) && (!f.status||r.statu",
"s===f.status) && (admin||r.user_id===me().id);\n  });\n  var h='<div class=\"card\"><div class=\"row\">';\n  h+='<div class=\"gr",
"ow\"><label>از</label><select onchange=\"S.filter.from=this.value;render()\">'+dateOpts(from)+'</select></div>';\n  h+='<div",
" class=\"grow\"><label>تا</label><select onchange=\"S.filter.to=this.value;render()\">'+dateOpts(to)+'</select></div></div><",
"div class=\"row\">';\n  if(admin) h+='<div class=\"grow\"><label>هم‌تیمی</label><select onchange=\"S.filter.user=this.value;re",
"nder()\"><option value=\"\">همه</option>'+S.data.users.map(function(u){return '<option value=\"'+u.id+'\"'+(f.user===u.id?' s",
"elected':'')+'>'+esc(u.name)+'</option>'}).join('')+'</select></div>';\n  h+='<div class=\"grow\"><label>حوزه</label><selec",
"t onchange=\"S.filter.area=this.value;render()\"><option value=\"\">همه</option>'+S.data.areas.map(function(a){return '<opti",
"on value=\"'+a.id+'\"'+(f.area===a.id?' selected':'')+'>'+esc(a.name)+'</option>'}).join('')+'</select></div>';\n  h+='<div",
" class=\"grow\"><label>وضعیت</label><select onchange=\"S.filter.status=this.value;render()\"><option value=\"\">همه</option>'+",
"Object.keys(STATUS).map(function(k){return '<option value=\"'+k+'\"'+(f.status===k?' selected':'')+'>'+STATUS[k]+'</option",
">'}).join('')+'</select></div>';\n  h+='</div>'+(admin?'<button class=\"btn sec full\" onclick=\"exportCsv()\">دانلود اکسل (C",
"SV) همین گزارش‌ها</button>':'')+'</div>';\n  h+='<div class=\"card\"><h2>'+fa(list.length)+' گزارش</h2>';\n  if(!list.length",
") h+='<div class=\"muted\">گزارشی در این بازه نیست.</div>';\n  list.forEach(function(r){ h+=repItem(r, admin); });\n  return",
" h+'</div>';\n}\nfunction dateOpts(sel){ var h='', d=today(); for(var i=0;i<45;i++){ var x=addDays(d,-i); h+='<option valu",
"e=\"'+x+'\"'+(x===sel?' selected':'')+'>'+jday(x)+'</option>'; } return h; }\nfunction repItem(r, admin){\n  return '<div cl",
"ass=\"rep\"><div class=\"row\"><div class=\"grow\"><b>'+esc(r.task_title)+'</b> <span class=\"chip '+esc(r.status)+'\">'+esc(STA",
"TUS[r.status]||r.status)+'</span>'+(r.value?'<span class=\"chip\">عدد: '+esc(fa(r.value))+'</span>':'')+(r._pending?'<span",
" class=\"chip\">⏳ در صف ارسال</span>':'')+'</div></div>'+\n    '<div class=\"muted\">'+(admin?esc(userName(r.user_id))+' · ':",
"'')+esc(areaName(r.area))+' · '+jday(r.date)+'</div>'+\n    (r.note?'<div style=\"margin-top:4px;font-size:14px\">'+esc(r.n",
"ote)+'</div>':'')+\n    (r.admin_comment?'<div class=\"cm\">💬 مدیر: '+esc(r.admin_comment)+'</div>':'')+\n    (admin?'<butt",
"on class=\"btn ghost\" onclick=\"openComment(\\''+sid(r.id)+'\\')\">'+(r.admin_comment?'ویرایش نظر':'نوشتن نظر / بازخورد')+'</",
"button>':'')+'</div>';\n}\nfunction openComment(id){\n  var r=S.data.reports.find(function(x){return x.id===id});\n  if(!r) ",
"return;\n  showModal('<div class=\"sheet\"><h2>نظر مدیر</h2><div class=\"muted\">'+esc(userName(r.user_id))+' · '+esc(r.task_",
"title)+'</div><textarea id=\"cmt\" style=\"margin-top:10px\">'+esc(r.admin_comment||'')+'</textarea><div class=\"row\" style=\"",
"margin-top:12px\"><button class=\"btn grow\" onclick=\"saveComment(\\''+sid(id)+'\\')\">ثبت</button><button class=\"btn sec\" onc",
"lick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function saveComment(id){\n  var c=$('#cmt').value.trim();\n  t",
"ry{ await api('comment',{id:id,comment:c}); var r=S.data.reports.find(function(x){return x.id===id}); if(r) r.admin_comm",
"ent=c; save(); closeModal(); render(); toast('ثبت شد'); }\n  catch(e){ toast(e.message); }\n}\nfunction exportCsv(){\n  var ",
"f=S.filter, from=f.from||addDays(today(),-6), to=f.to||today();\n  var rows=[['تاریخ','نام','حوزه','کار','وضعیت','نتیجه (",
"عدد)','توضیح','نظر مدیر']];\n  S.data.reports.filter(function(r){return r.date>=from&&r.date<=to&&(!f.user||r.user_id===f",
".user)&&(!f.area||r.area===f.area)&&(!f.status||r.status===f.status)})\n    .forEach(function(r){ rows.push([jdate(r.date",
",{year:'numeric',month:'2-digit',day:'2-digit'}),userName(r.user_id),areaName(r.area),r.task_title,STATUS[r.status]||r.s",
"tatus,r.value||'',r.note||'',r.admin_comment||'']); });\n  var csv='﻿'+rows.map(function(r){return r.map(function(c){ c=S",
"tring(c); if(/^[=+\\-@\\t\\r]/.test(c)) c=\"'\"+c; /* جلوگیری از اجرای فرمول در اکسل */ return '\"'+c.replace(/\"/g,'\"\"')+'\"'})",
".join(',')}).join('\\r\\n');\n  if(window.AndroidBridge){ AndroidBridge.shareFile('gozaresh-'+to+'.csv', btoa(unescape(enco",
"deURIComponent(csv)))); return; }\n  var a=document.createElement('a'); a.href='data:text/csv;charset=utf-8,'+encodeURICo",
"mponent(csv); a.download='gozaresh-'+to+'.csv'; document.body.appendChild(a); a.click(); a.remove();\n}\n\n// ---------- پن",
"ل مدیر: داشبورد ----------\nfunction viewDash(){\n  var d=today(), ws=weekStart(d), emps=S.data.users.filter(function(u){r",
"eturn u.role!=='admin'&&u.active});\n  var wr=S.data.reports.filter(function(r){return r.date>=ws && r.date<=d});\n  var t",
"r=S.data.reports.filter(function(r){return r.date===d});\n  var h='<div class=\"card\"><h2>امروز، '+jday(d)+'</h2><div clas",
"s=\"stats\">'+\n    stat(tr.length,'گزارش امروز')+stat(emps.filter(function(u){return !tr.some(function(r){return r.user_id",
"===u.id})}).length,'بدون گزارش امروز')+\n    stat(wr.filter(function(r){return r.status==='done'}).length,'انجام‌شده این ",
"هفته')+stat(wr.filter(function(r){return r.status==='problem'}).length,'مشکل این هفته')+'</div></div>';\n  h+='<div class",
"=\"card\"><h2>عملکرد هم‌تیمی‌ها (هفته از شنبه '+jdate(ws,{day:'numeric',month:'long'})+')</h2>';\n  if(!emps.length) h+='<d",
"iv class=\"muted\">هنوز هم‌تیمی‌ای اضافه نکرده‌اید. از تب «تیم» هم‌تیمی بسازید.</div>';\n  else { h+='<table><tr><th>نام</t",
"h><th>امروز</th><th>روزانه امروز</th><th>هفته</th><th>مشکل</th></tr>';\n    emps.forEach(function(u){\n      var ts=tasksF",
"or(u), daily=ts.filter(function(t){return t.kind==='daily'});\n      var dd=daily.filter(function(t){return tr.some(funct",
"ion(r){return r.user_id===u.id&&r.task_id===t.id&&r.status==='done'})}).length;\n      var uw=wr.filter(function(r){retur",
"n r.user_id===u.id}), pct=daily.length?Math.round(dd*100/daily.length):0;\n      h+='<tr onclick=\"S.filter={user:\\''+sid(",
"u.id)+'\\'};go(\\'reports\\')\" style=\"cursor:pointer\"><td><b>'+esc(u.name)+'</b><div class=\"muted\">'+(u.areas||'').split(',",
"').filter(Boolean).map(function(a){return esc(areaName(a))}).join('، ')+'</div></td><td>'+fa(tr.filter(function(r){retur",
"n r.user_id===u.id}).length)+'</td><td>'+fa(dd)+'/'+fa(daily.length)+'<div class=\"bar\"><i style=\"width:'+pct+'%\"></i></d",
"iv></td><td>'+fa(uw.filter(function(r){return r.status==='done'}).length)+' از '+fa(uw.length)+'</td><td style=\"color:va",
"r(--bad)\">'+fa(uw.filter(function(r){return r.status==='problem'}).length)+'</td></tr>';\n    }); h+='</table>'; }\n  h+='",
"</div>';\n  // اهداف هفته\n  var goals=S.data.tasks.filter(function(t){return t.active&&t.kind==='goal'});\n  if(goals.leng",
"th){ h+='<div class=\"card\"><h2>🎯 هدف‌های این هفته</h2>'; goals.forEach(function(g){\n    var rs=wr.filter(function(r){re",
"turn r.task_id===g.id}).sort(function(a,b){return b.updated_at-a.updated_at});\n    h+='<div class=\"rep\"><b>'+esc(g.title",
")+'</b><div class=\"muted\">'+esc(areaName(g.area))+' · '+esc(g.target)+'</div>'+(rs.length?rs.slice(0,3).map(function(r){",
"return '<div style=\"font-size:13px\">'+esc(userName(r.user_id))+': <span class=\"chip '+esc(r.status)+'\">'+esc(STATUS[r.st",
"atus]||r.status)+'</span>'+(r.value?' عدد '+esc(fa(r.value)):'')+' '+esc(r.note||'')+'</div>'}).join(''):'<div class=\"mu",
"ted\">هنوز گزارشی نیامده</div>')+'</div>'; }); h+='</div>'; }\n  var probs=wr.filter(function(r){return r.status==='proble",
"m'});\n  if(probs.length){ h+='<div class=\"card\"><h2 style=\"color:var(--bad)\">⚠️ کارهای مشکل‌دار این هفته</h2>'; probs.fo",
"rEach(function(r){h+=repItem(r,true)}); h+='</div>'; }\n  h+='<div class=\"card\"><h2>آخرین گزارش‌ها</h2>'; tr.slice(0,15).",
"forEach(function(r){h+=repItem(r,true)}); if(!tr.length) h+='<div class=\"muted\">امروز هنوز گزارشی نیامده.</div>'; h+='</",
"div>';\n  return h;\n}\nfunction stat(n,l){return '<div class=\"stat\"><b>'+fa(n)+'</b><span class=\"muted\">'+l+'</span></div>",
"'}\n\n// ---------- پنل مدیر: کارها ----------\nfunction viewTasks(){\n  var h='<button class=\"btn full\" style=\"margin:0 0 1",
"2px\" onclick=\"editTask(null)\">+ کار یا هدف جدید</button>';\n  S.data.areas.forEach(function(a){\n    var ts=S.data.tasks.f",
"ilter(function(t){return t.area===a.id});\n    h+='<div class=\"card\"><h2>'+esc(a.name)+'</h2>';\n    ['goal','daily','week",
"ly'].forEach(function(k){ var l=ts.filter(function(t){return t.kind===k}); if(!l.length) return;\n      h+='<div class=\"s",
"ect\">'+KIND[k]+'</div>';\n      l.forEach(function(t){ h+='<div class=\"task\" onclick=\"editTask(\\''+sid(t.id)+'\\')\" style=",
"\"'+(t.active?'':'opacity:.45')+'\"><div class=\"grow\"><div class=\"tt\">'+esc(t.title)+'</div><div class=\"tg\">🎯 '+esc(t.tar",
"get)+(t.assignee?' · فقط برای '+esc(userName(t.assignee)):'')+(t.active?'':' · غیرفعال')+'</div></div></div>'; });\n    }",
");\n    if(!ts.length) h+='<div class=\"muted\">کاری تعریف نشده</div>';\n    h+='</div>';\n  });\n  h+='<div class=\"card\"><h2>",
"حوزه‌ها</h2>'+S.data.areas.map(function(a){return '<div class=\"row\" style=\"margin-bottom:6px\"><input value=\"'+esc(a.name",
")+'\" id=\"ar_'+sid(a.id)+'\" class=\"grow\" style=\"width:auto\"><button class=\"btn sec\" onclick=\"saveArea(\\''+sid(a.id)+'\\')\"",
">ذخیره</button></div>'}).join('')+\n    '<div class=\"row\"><input id=\"ar_new\" placeholder=\"حوزه جدید\" class=\"grow\" style=\"",
"width:auto\"><button class=\"btn\" onclick=\"saveArea(null)\">افزودن</button></div></div>';\n  return h;\n}\nfunction editTask(i",
"d){\n  var t=id?S.data.tasks.find(function(x){return x.id===id}):{kind:'daily',area:(S.data.areas[0]||{}).id,active:1,tit",
"le:'',target:'',assignee:''};\n  if(!t) return;\n  var emps=S.data.users.filter(function(u){return u.role!=='admin'});\n  s",
"howModal('<div class=\"sheet\"><h2>'+(id?'ویرایش کار':'کار جدید')+'</h2>'+\n    '<label>حوزه</label><select id=\"tarea\">'+S.",
"data.areas.map(function(a){return '<option value=\"'+a.id+'\"'+(a.id===t.area?' selected':'')+'>'+esc(a.name)+'</option>'}",
").join('')+'</select>'+\n    '<label>نوع</label><select id=\"tkind\">'+Object.keys(KIND).map(function(k){return '<option va",
"lue=\"'+k+'\"'+(k===t.kind?' selected':'')+'>'+KIND[k]+'</option>'}).join('')+'</select>'+\n    '<label>کار</label><input i",
"d=\"ttitle\" value=\"'+esc(t.title)+'\">'+\n    '<label>هدف / عدد مورد انتظار</label><textarea id=\"ttarget\">'+esc(t.target)+'",
"</textarea>'+\n    '<label>برای چه کسی؟</label><select id=\"tassg\"><option value=\"\">همه هم‌تیمی‌های این حوزه</option>'+emp",
"s.map(function(u){return '<option value=\"'+u.id+'\"'+(u.id===t.assignee?' selected':'')+'>'+esc(u.name)+'</option>'}).joi",
"n('')+'</select>'+\n    '<label><input type=\"checkbox\" id=\"tact\" style=\"width:auto\" '+(t.active?'checked':'')+'> فعال</la",
"bel>'+\n    '<div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=\"saveTask('+(id?'\\''+sid(id)+'\\'':",
"'null')+')\">ذخیره</button>'+(id?'<button class=\"btn danger\" onclick=\"delTask(\\''+sid(id)+'\\')\">حذف</button>':'')+'<butto",
"n class=\"btn sec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function saveTask(id){\n  var b={id:id||u",
"id(),area:$('#tarea').value,kind:$('#tkind').value,title:$('#ttitle').value.trim(),target:$('#ttarget').value.trim(),ass",
"ignee:$('#tassg').value,active:$('#tact').checked?1:0};\n  if(!b.title) return toast('عنوان کار را بنویسید');\n  try{ awai",
"t api('task',b); closeModal(); await sync(true); toast('ذخیره شد'); }catch(e){ toast(e.message); }\n}\nasync function delT",
"ask(id){\n  if(!confirm('این کار حذف شود؟ گزارش‌های قبلی آن می‌مانند.')) return;\n  try{ await api('task',{id:id,delete:tr",
"ue}); closeModal(); await sync(true); }catch(e){ toast(e.message); }\n}\nasync function saveArea(id){\n  var name=$(id?'#ar",
"_'+id:'#ar_new').value.trim(); if(!name) return;\n  try{ await api('area',{id:id||uid(),name:name}); await sync(true); to",
"ast('ذخیره شد'); }catch(e){ toast(e.message); }\n}\n\n// ---------- پنل مدیر: تیم ----------\nfunction viewTeam(){\n  var h='",
"<button class=\"btn full\" style=\"margin:0 0 12px\" onclick=\"editUser(null)\">+ هم‌تیمی جدید</button><div class=\"card\"><h2>ا",
"عضای تیم</h2>';\n  S.data.users.forEach(function(u){\n    h+='<div class=\"task\" onclick=\"editUser(\\''+sid(u.id)+'\\')\" styl",
"e=\"'+(u.active?'':'opacity:.45')+'\"><div class=\"dot\" style=\"background:var(--pl);border-color:var(--pl);color:var(--p)\">",
"'+esc(u.name.charAt(0))+'</div><div class=\"grow\"><div class=\"tt\">'+esc(u.name)+(u.role==='admin'?' <span class=\"chip\">مد",
"یر</span>':'')+(u.active?'':' <span class=\"chip\">غیرفعال</span>')+'</div><div class=\"tg\" dir=\"ltr\" style=\"text-align:rig",
"ht\">'+esc(u.username)+'</div><div class=\"tg\">'+(u.areas||'').split(',').filter(Boolean).map(function(a){return esc(areaN",
"ame(a))}).join('، ')+'</div></div></div>';\n  });\n  h+='</div><div class=\"card\"><h2>نصب برای هم‌تیمی‌ها</h2><div class=\"m",
"uted\">فایل APK را برای هم‌تیمی‌ها بفرستید. در اولین اجرا این آدرس را وارد کنند (اگر از قبل در اپ نیست):</div><div dir=\"l",
"tr\" style=\"margin-top:8px;font-weight:700;word-break:break-all;user-select:all\">'+esc(S.server)+'</div><div class=\"muted",
"\" style=\"margin-top:6px\">روی آیفون یا کامپیوتر هم همین آدرس را در مرورگر باز کنید.</div></div>';\n  return h;\n}\nfunction ",
"editUser(id){\n  var u=id?S.data.users.find(function(x){return x.id===id}):{name:'',username:'',role:'employee',areas:'',",
"active:1};\n  if(!u) return;\n  var ar=(u.areas||'').split(',');\n  showModal('<div class=\"sheet\"><h2>'+(id?'ویرایش':'هم‌تی",
"می جدید')+'</h2>'+\n    '<label>نام</label><input id=\"unm\" value=\"'+esc(u.name)+'\">'+\n    '<label>نام کاربری (انگلیسی)</l",
"abel><input id=\"uus\" dir=\"ltr\" autocapitalize=\"off\" value=\"'+esc(u.username)+'\">'+\n    '<label>'+(id?'رمز جدید (خالی بگذ",
"ارید تا عوض نشود)':'رمز عبور')+'</label><input id=\"upw\" dir=\"ltr\">'+\n    '<label>نقش</label><select id=\"url\"><option val",
"ue=\"employee\"'+(u.role!=='admin'?' selected':'')+'>هم‌تیمی</option><option value=\"admin\"'+(u.role==='admin'?' selected':",
"'')+'>مدیر</option></select>'+\n    '<label>حوزه‌های کاری</label>'+S.data.areas.map(function(a){return '<label style=\"col",
"or:var(--t);margin:6px 0\"><input type=\"checkbox\" class=\"uar\" value=\"'+a.id+'\" style=\"width:auto\" '+(ar.indexOf(a.id)>=0?",
"'checked':'')+'> '+esc(a.name)+'</label>'}).join('')+\n    '<label><input type=\"checkbox\" id=\"uact\" style=\"width:auto\" '+",
"(u.active?'checked':'')+'> فعال (هم‌تیمی غیرفعال نمی‌تواند وارد شود)</label>'+\n    '<div class=\"row\" style=\"margin-top:1",
"2px\"><button class=\"btn grow\" onclick=\"saveUser('+(id?'\\''+sid(id)+'\\'':'null')+')\">ذخیره</button><button class=\"btn sec",
"\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function saveUser(id){\n  var b={id:id||uid(),name:$('#un",
"m').value.trim(),username:en($('#uus').value.trim()),password:en($('#upw').value),role:$('#url').value,\n    areas:Array.",
"prototype.map.call(document.querySelectorAll('.uar:checked'),function(x){return x.value}).join(','),active:$('#uact').ch",
"ecked?1:0,isNew:!id};\n  if(!b.name||!b.username) return toast('نام و نام کاربری لازم است');\n  if(!id && b.password.lengt",
"h<4) return toast('رمز حداقل ۴ حرف باشد');\n  try{ await api('user',b); closeModal(); await sync(true); toast('ذخیره شد')",
"; }catch(e){ toast(e.message); }\n}\n\n// ---------- حساب من ----------\nfunction viewMe(){\n  var u=me();\n  return '<div cla",
"ss=\"card\"><h2>'+esc(u.name)+'</h2><div class=\"muted\" dir=\"ltr\" style=\"text-align:right\">'+esc(u.username)+'</div><div cl",
"ass=\"muted\">'+(u.role==='admin'?'مدیر':'هم‌تیمی')+' · '+myAreas().map(function(a){return esc(areaName(a))}).join('، ')+'",
"</div></div>'+\n    '<div class=\"card\"><h2>تغییر رمز</h2><label>رمز فعلی</label><input id=\"op\" type=\"password\" dir=\"ltr\">",
"<label>رمز جدید</label><input id=\"np\" type=\"password\" dir=\"ltr\"><button class=\"btn full\" onclick=\"chPass()\">تغییر رمز</b",
"utton></div>'+\n    '<div class=\"card\"><div class=\"muted\">سرور: <span dir=\"ltr\">'+esc(S.server)+'</span></div><button cla",
"ss=\"btn danger full\" onclick=\"logout()\">خروج از حساب</button></div>';\n}\nasync function chPass(){\n  try{ await api('passw",
"ord',{old:en($('#op').value),new:en($('#np').value)}); toast('رمز تغییر کرد'); $('#op').value=$('#np').value=''; }catch(",
"e){ toast(e.message); }\n}\n\n// ---------- مودال و رندر ----------\nfunction showModal(h){ closeModal(); var m=document.cre",
"ateElement('div'); m.className='modal'; m.id='modal'; m.innerHTML=h; m.onclick=function(e){ if(e.target===m) closeModal(",
"); }; document.body.appendChild(m); }\nfunction closeModal(){ var m=$('#modal'); if(m) m.remove(); }\nfunction go(t){ S.ta",
"b=t; render(); window.scrollTo(0,0); }\nvar TABS_ADMIN=[['dash','📊','داشبورد'],['reports','📝','گزارش‌ها'],['tasks','📋'",
",'کارها'],['team','👥','تیم'],['me','⚙️','حساب']];\nvar TABS_EMP=[['today','✅','امروز'],['reports','📝','گزارش‌های من'],[",
"'me','⚙️','حساب']];\nvar VIEWS={dash:viewDash,reports:viewReports,tasks:viewTasks,team:viewTeam,me:viewMe,today:viewToday",
"};\n\n// اگر کش ذخیره‌شده خراب باشد و نمایش را بشکند، کش کنار گذاشته می‌شود (صف گزارش‌ها دست نمی‌خورد)\nasync function rend",
"er(){\n  try{ await renderView(); }\n  catch(e){\n    if(S.data && !S.owner){ S.data=null; try{ localStorage.removeItem('ca",
"che'); }catch(e2){} await renderView(); }\n    else throw e;\n  }\n}\nasync function renderView(){\n  var app=$('#app');\n  if",
"(!S.server){ app.innerHTML=viewServer(); return; }\n  if(!S.token){\n    if(S.needsSetup===undefined){ try{ S.needsSetup=(",
"await fetchStatus()).needsSetup }catch(e){ S.needsSetup=false } }\n    app.innerHTML=viewLogin(); return;\n  }\n  if(!S.dat",
"a){ app.innerHTML='<div class=\"center muted\" style=\"text-align:center\">در حال بارگذاری…</div>'; return; }\n  var tabs=isA",
"dmin()?TABS_ADMIN:TABS_EMP;\n  if(!S.tab||!tabs.some(function(t){return t[0]===S.tab})) S.tab=tabs[0][0];\n  var title=tab",
"s.find(function(t){return t[0]===S.tab})[2];\n  app.innerHTML=(!S.online?'<div class=\"offline\">آفلاین هستید؛ گزارش‌ها ذخی",
"ره و بعداً ارسال می‌شوند'+(pending()?' ('+fa(pending())+' در صف)':'')+'</div>'\n      :(pending()?'<div class=\"offline\">'",
"+fa(pending())+' گزارش هنوز به سرور نرسیده؛ دوباره تلاش می‌شود</div>':''))+\n    '<header><div class=\"hlogo\">'+LOGO+'</di",
"v><div style=\"flex:1\"><h1>'+title+'</h1><div class=\"sub\">'+esc(me().name)+'</div></div><button class=\"pill\" onclick=\"syn",
"c()\">↻ به‌روزرسانی</button></header>'+\n    '<main>'+VIEWS[S.tab]()+'</main><nav class=\"tabs\">'+tabs.map(function(t){retu",
"rn '<button class=\"'+(t[0]===S.tab?'on':'')+'\" onclick=\"go(\\''+t[0]+'\\')\"><span class=\"i\">'+t[1]+'</span>'+t[2]+'</butto",
"n>'}).join('')+'</nav>';\n}\nwindow.onBack=function(){ if($('#modal')){closeModal();return true} if(S.data&&S.tab){var t=(",
"isAdmin()?TABS_ADMIN:TABS_EMP)[0][0]; if(S.tab!==t){go(t);return true}} return false; };\nrender();\nif(S.token) sync(true",
");\nsetInterval(function(){ if(S.token && !$('#modal')) sync(true); }, 120000);\ndocument.addEventListener('keydown',funct",
"ion(e){ var t=e.target; if((e.key==='Enter'||e.key===' ') && t && t.getAttribute && t.getAttribute('role')==='button'){ ",
"e.preventDefault(); t.click(); } });\nwindow.addEventListener('storage',function(e){ if(e.key==='outbox'){ S.outbox=loadO",
"utbox(); if(S.token) render(); } });\ndocument.addEventListener('visibilitychange',function(){ if(!document.hidden && S.t",
"oken) sync(true); });\n</script>\n</body>\n</html>\n"
].join('');

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, username TEXT UNIQUE NOT NULL, pass TEXT NOT NULL, salt TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'employee', areas TEXT DEFAULT '', active INTEGER DEFAULT 1, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS areas (id TEXT PRIMARY KEY, name TEXT NOT NULL, sort INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY, area TEXT, kind TEXT, title TEXT, target TEXT, assignee TEXT DEFAULT '', active INTEGER DEFAULT 1, sort INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS reports (id TEXT PRIMARY KEY, user_id TEXT, task_id TEXT, task_title TEXT, area TEXT, date TEXT, status TEXT, value TEXT, note TEXT, admin_comment TEXT DEFAULT '', updated_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS rep_date ON reports(date)`,
];

const SEED_AREAS = [
  ['fridge', 'یخچال و استیل صنعتی'],
  ['espresso', 'اسپرسوساز خانگی (اینستاگرام)'],
  ['cafe', 'تجهیزات کافه و دان قهوه'],
];
const SEED_TASKS = [
  ['fridge','goal','۱۰ پیش‌فاکتور و ۳ فروش قطعی','تمرکز روی قصابی، پروتئینی و فست‌فودهای منطقه'],
  ['fridge','daily','تماس با مشتریان جدید (قصابی، پروتئینی، فست‌فود، رستوران)','حداقل ۲۰ تماس و ثبت نتیجه هر تماس'],
  ['fridge','daily','پیگیری پیش‌فاکتورهای باز','تماس با همه کسانی که پیش‌فاکتور گرفته‌اند؛ دلیل نخریدن را بنویس'],
  ['fridge','daily','ارسال کاتالوگ، عکس و قیمت در واتساپ','هر مشتری علاقه‌مند همان روز کاتالوگ و قیمت بگیرد'],
  ['fridge','daily','هماهنگی ارسال، تحویل و نصب سفارش‌ها','هیچ سفارشی بدون تاریخ تحویل مشخص نماند'],
  ['fridge','weekly','بازدید حضوری از فروشگاه‌ها و رستوران‌ها','حداقل ۵ بازدید با کاتالوگ و کارت ویزیت'],
  ['fridge','weekly','به‌روزرسانی لیست قیمت و موجودی','تا شنبه آماده و برای مدیر ارسال شود'],
  ['fridge','weekly','تماس رضایت‌سنجی با خریداران هفته قبل','همه خریداران تماس بگیرند؛ معرفی مشتری جدید بخواه'],
  ['fridge','weekly','عکس و ویدیو از پروژه‌های نصب‌شده','حداقل ۲ نمونه کار جدید'],
  ['espresso','goal','۸ فروش اسپرسوساز از اینستاگرام','تبدیل پرسش قیمت به خرید'],
  ['espresso','daily','پاسخ به دایرکت‌ها و کامنت‌ها','هیچ پیامی بیش از ۱ ساعت بی‌جواب نماند؛ تعداد دایرکت‌ها را بنویس'],
  ['espresso','daily','انتشار استوری','حداقل ۳ استوری: محصول، رضایت مشتری، پیشنهاد روز'],
  ['espresso','daily','پیگیری کسانی که قیمت پرسیدند و نخریدند','به همه پرسش‌های دیروز پیام پیگیری بده'],
  ['espresso','daily','ثبت سفارش‌ها و ارسال بسته‌ها','ارسال همان روز یا فردا صبح؛ کد رهگیری برای مشتری'],
  ['espresso','weekly','تولید و انتشار پست و ریلز','۳ پست یا ریلز: آموزش، مقایسه مدل‌ها، معرفی محصول'],
  ['espresso','weekly','بررسی آمار پیج','فالوور، بازدید، تعداد دایرکت و فروش هفته'],
  ['espresso','weekly','پیام به خریداران قبلی برای دان قهوه و لوازم جانبی','حداقل ۱۰ خریدار قبلی'],
  ['espresso','weekly','هماهنگی موجودی با انبار یا تأمین‌کننده','مدل‌های پرفروش ناموجود نشوند'],
  ['cafe','goal','۳ کافه جدید و فروش ۳۰ کیلو دان','جذب کافه‌های تازه‌تأسیس و سفارش تکراری دان'],
  ['cafe','daily','تماس با کافه‌ها و کافه‌های در حال تأسیس','حداقل ۱۰ تماس؛ نیاز هر کافه را بنویس'],
  ['cafe','daily','پیگیری سفارش تکراری دان قهوه','کافه‌هایی که دانشان رو به اتمام است سفارش بدهند'],
  ['cafe','daily','کنترل موجودی دان و تاریخ رست','دان کهنه فروخته نشود؛ کمبودها را گزارش کن'],
  ['cafe','weekly','بازدید از کافه‌ها با نمونه دان','حداقل ۳ بازدید با نمونه رایگان و لیست قیمت'],
  ['cafe','weekly','گزارش فروش هفته (کیلو دان و تجهیزات)','مقدار فروش، مشتریان جدید و از دست‌رفته'],
];

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
};
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS } });
const err = (m, s = 400) => json({ error: m }, s);
const rid = (n = 24) => { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(b => b.toString(16).padStart(2, '0')).join(''); };
// شناسه‌ها فقط حروف انگلیسی، عدد، - و _ (برای جلوگیری از تزریق کد در صفحه)
const ID_RE = /^[A-Za-z0-9_-]{1,40}$/;
const okId = (v, allowEmpty) => (allowEmpty && (v === '' || v == null)) || ID_RE.test(String(v));
const okIds = v => String(v || '').split(',').filter(Boolean).every(x => ID_RE.test(x));
const str = (v, max = 2000) => String(v == null ? '' : v).slice(0, max);

async function hashPass(pw, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 10000 }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function seed(db) {
  const stmts = [];
  SEED_AREAS.forEach((a, i) => stmts.push(db.prepare('INSERT OR IGNORE INTO areas (id,name,sort) VALUES (?,?,?)').bind(a[0], a[1], i)));
  SEED_TASKS.forEach((t, i) => stmts.push(db.prepare("INSERT OR IGNORE INTO tasks (id,area,kind,title,target,assignee,active,sort) VALUES (?,?,?,?,?,'',1,?)").bind('t' + (i + 1), t[0], t[1], t[2], t[3], i)));
  await db.batch(stmts);
}

let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch(SCHEMA.map(s => db.prepare(s)));
  ready = true;
}

async function auth(req, db) {
  const t = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!t) return null;
  const u = await db.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND u.active = 1').bind(t).first();
  if (u) u._token = t;
  return u;
}
const pubUser = u => ({ id: u.id, name: u.name, username: u.username, role: u.role, areas: u.areas || '', active: u.active });

async function newSession(db, u) {
  const token = rid();
  if (u.pass) {
    // فقط اگر رمز هنوز همان رمزی است که بررسی شد (تغییر هم‌زمان رمز، این ورود را باطل می‌کند)
    const r = await db.prepare('INSERT INTO sessions (token, user_id, created_at) SELECT ?, id, ? FROM users WHERE id = ? AND pass = ? AND salt = ? AND active = 1')
      .bind(token, Date.now(), u.id, u.pass, u.salt).run();
    if (!r.meta || r.meta.changes !== 1) return null;
  } else {
    await db.prepare('INSERT INTO sessions (token, user_id, created_at) VALUES (?,?,?)').bind(token, u.id, Date.now()).run();
  }
  return { token, user: pubUser(u) };
}

function asciiDigits(s) { return s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }
function teheranToday() {
  const p = {};
  new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
  return `${p.year}-${p.month}-${p.day}`;
}
function daysAgo(d, n) { const t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() - n); return t.toISOString().slice(0, 10); }

async function handleApi(req, env, path) {
  const db = env.DB;
  if (!db) return err('دیتابیس D1 به Worker وصل نشده (Binding با نام DB بسازید).', 500);
  await init(db);
  const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  const count = async () => (await db.prepare('SELECT COUNT(*) AS c FROM users').first()).c;

  if (path === 'status') return json({ ok: true, needsSetup: (await count()) === 0 });

  if (path === 'setup') {
    if ((await count()) > 0) return err('سرور قبلاً راه‌اندازی شده است.');
    if (env.SETUP_CODE && str(body.code, 200) !== asciiDigits(String(env.SETUP_CODE).trim())) return err('کد راه‌اندازی اشتباه است.', 403);
    const name = str(body.name, 80) || 'مدیر', username = str(body.username, 40).toLowerCase(), pw = str(body.password, 100);
    if (!/^[a-z0-9._-]{3,}$/.test(username)) return err('نام کاربری باید حداقل ۳ حرف انگلیسی یا عدد باشد.');
    if (pw.length < 6) return err('رمز عبور حداقل ۶ حرف باشد.');
    const salt = rid(8), id = rid(6);
    const claim = await db.prepare('INSERT INTO users (id,name,username,pass,salt,role,areas,active,created_at) SELECT ?,?,?,?,?,?,?,1,? WHERE NOT EXISTS (SELECT 1 FROM users)')
      .bind(id, name, username, await hashPass(pw, salt), salt, 'admin', SEED_AREAS.map(a => a[0]).join(','), Date.now()).run();
    if (!claim.meta || !claim.meta.changes) return err('سرور قبلاً راه‌اندازی شده است.');
    if (!(await db.prepare('SELECT COUNT(*) AS c FROM areas').first()).c) await seed(db).catch(() => {});
    return json(await newSession(db, { id, name, username, role: 'admin', areas: SEED_AREAS.map(a => a[0]).join(','), active: 1 }));
  }

  if (path === 'login') {
    const username = str(body.username, 40).toLowerCase();
    const u = await db.prepare('SELECT * FROM users WHERE username = ?').bind(username).first();
    if (!u || (await hashPass(str(body.password, 100), u.salt)) !== u.pass) return err('نام کاربری یا رمز اشتباه است.', 401);
    if (!u.active) return err('حساب شما غیرفعال است. با مدیر تماس بگیرید.', 403);
    const s = await newSession(db, u);
    return s ? json(s) : err('نام کاربری یا رمز اشتباه است.', 401);
  }

  const me = await auth(req, db);
  if (!me) return err('ابتدا وارد شوید.', 401);
  const admin = me.role === 'admin';

  if (path === 'logout') { await db.prepare('DELETE FROM sessions WHERE token = ?').bind(me._token).run(); return json({ ok: true }); }

  if (path === 'bootstrap') {
    if (admin && !(await db.prepare('SELECT COUNT(*) AS c FROM areas').first()).c) await seed(db); // اگر نمونه‌ها در راه‌اندازی ثبت نشدند
    const from = daysAgo(teheranToday(), 62);
    const [areas, tasks, users, reports] = await Promise.all([
      db.prepare('SELECT id,name FROM areas ORDER BY sort, rowid').all(),
      db.prepare('SELECT * FROM tasks ORDER BY sort, rowid').all(),
      admin ? db.prepare('SELECT * FROM users ORDER BY role, created_at').all() : db.prepare('SELECT * FROM users WHERE id = ?').bind(me.id).all(),
      admin ? db.prepare('SELECT * FROM reports WHERE date >= ? ORDER BY date DESC, updated_at DESC').bind(from).all()
            : db.prepare('SELECT * FROM reports WHERE date >= ? AND user_id = ? ORDER BY date DESC, updated_at DESC').bind(from, me.id).all(),
    ]);
    return json({ user: pubUser(me), areas: areas.results, tasks: tasks.results, users: users.results.map(pubUser), reports: reports.results });
  }

  if (path === 'report') {
    const id = str(body.id, 40);
    if (!okId(id) || !okId(body.task_id, true) || !okId(body.area, true)) return err('شناسه گزارش نامعتبر است.');
    const ex = await db.prepare('SELECT user_id FROM reports WHERE id = ?').bind(id).first();
    if (ex && ex.user_id !== me.id && !admin) return err('اجازه ویرایش این گزارش را ندارید.', 403);
    const status = ['done', 'partial', 'problem'].includes(body.status) ? body.status : 'done';
    const date = /^\d{4}-\d{2}-\d{2}$/.test(body.date) ? body.date : teheranToday();
    const res = await db.prepare(`INSERT INTO reports (id,user_id,task_id,task_title,area,date,status,value,note,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET task_id=excluded.task_id, task_title=excluded.task_title, area=excluded.area, status=excluded.status, value=excluded.value, note=excluded.note, updated_at=excluded.updated_at
      WHERE reports.user_id = ? OR ? = 1`)
      .bind(id, ex ? ex.user_id : me.id, str(body.task_id, 40), str(body.task_title, 300), str(body.area, 40), date, status, str(body.value, 30), str(body.note, 3000), Date.now(), me.id, admin ? 1 : 0).run();
    // اگر هم‌زمان کس دیگری همین شناسه را ساخته باشد، شرط بالا نوشتن را رد می‌کند
    if (!res.meta || !res.meta.changes) return err('اجازه ویرایش این گزارش را ندارید.', 403);
    return json({ ok: true });
  }

  if (path === 'password') {
    if ((await hashPass(str(body.old, 100), me.salt)) !== me.pass) return err('رمز فعلی اشتباه است.');
    if (str(body.new).length < 4) return err('رمز جدید حداقل ۴ حرف باشد.');
    const salt = rid(8), np = await hashPass(str(body.new, 100), salt);
    // فقط اگر رمز در این فاصله (مثلاً با بازنشانی مدیر) عوض نشده باشد
    const [u] = await db.batch([
      db.prepare('UPDATE users SET pass = ?, salt = ? WHERE id = ? AND pass = ? AND salt = ?').bind(np, salt, me.id, me.pass, me.salt),
      db.prepare('DELETE FROM sessions WHERE user_id = ? AND token != ? AND (SELECT pass FROM users WHERE id = ?) = ?').bind(me.id, me._token, me.id, np),
    ]);
    if (!u.meta || u.meta.changes !== 1) return err('رمز در همین حین تغییر کرد؛ دوباره وارد شوید و تلاش کنید.', 409);
    return json({ ok: true });
  }

  // ----- فقط مدیر -----
  if (!admin) return err('این بخش فقط برای مدیر است.', 403);

  if (path === 'comment') {
    if (!okId(body.id)) return err('شناسه نامعتبر');
    await db.prepare('UPDATE reports SET admin_comment = ? WHERE id = ?').bind(str(body.comment, 2000), str(body.id, 40)).run();
    return json({ ok: true });
  }
  if (path === 'task') {
    const id = str(body.id, 40);
    if (!okId(id) || !okId(body.area, true) || !okId(body.assignee, true)) return err('شناسه نامعتبر');
    if (body.delete) { await db.prepare('DELETE FROM tasks WHERE id = ?').bind(id).run(); return json({ ok: true }); }
    const kind = ['goal', 'daily', 'weekly'].includes(body.kind) ? body.kind : 'daily';
    await db.prepare(`INSERT INTO tasks (id,area,kind,title,target,assignee,active,sort) VALUES (?,?,?,?,?,?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM tasks))
      ON CONFLICT(id) DO UPDATE SET area=excluded.area, kind=excluded.kind, title=excluded.title, target=excluded.target, assignee=excluded.assignee, active=excluded.active`)
      .bind(id, str(body.area, 40), kind, str(body.title, 300), str(body.target, 1000), str(body.assignee, 40), body.active ? 1 : 0).run();
    return json({ ok: true });
  }
  if (path === 'area') {
    if (!okId(body.id)) return err('شناسه نامعتبر');
    await db.prepare(`INSERT INTO areas (id,name,sort) VALUES (?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM areas)) ON CONFLICT(id) DO UPDATE SET name=excluded.name`)
      .bind(str(body.id, 40), str(body.name, 100)).run();
    return json({ ok: true });
  }
  if (path === 'user') {
    const id = str(body.id, 40), username = str(body.username, 40).toLowerCase(), pw = str(body.password, 100);
    if (!okId(id) || !okIds(body.areas)) return err('شناسه نامعتبر');
    if (!/^[a-z0-9._-]{3,}$/.test(username)) return err('نام کاربری باید حداقل ۳ حرف انگلیسی یا عدد باشد.');
    const dup = await db.prepare('SELECT id FROM users WHERE username = ? AND id != ?').bind(username, id).first();
    if (dup) return err('این نام کاربری قبلاً استفاده شده است.');
    const role = body.role === 'admin' ? 'admin' : 'employee';
    const active = body.active ? 1 : 0;
    if (id === me.id && (role !== 'admin' || !active)) return err('نمی‌توانید نقش مدیر یا فعال‌بودن حساب خودتان را بردارید.');
    const ex = await db.prepare('SELECT id FROM users WHERE id = ?').bind(id).first();
    if (!ex) {
      if (pw.length < 4) return err('رمز حداقل ۴ حرف باشد.');
      const salt = rid(8);
      await db.prepare('INSERT INTO users (id,name,username,pass,salt,role,areas,active,created_at) VALUES (?,?,?,?,?,?,?,?,?)')
        .bind(id, str(body.name, 80), username, await hashPass(pw, salt), salt, role, str(body.areas, 300), active, Date.now()).run();
    } else {
      // برداشتن مدیر یا غیرفعال‌کردن فقط وقتی که مدیر فعال دیگری بماند (در همان دستور، برای درخواست‌های هم‌زمان)
      const up = await db.prepare(`UPDATE users SET name=?, username=?, role=?, areas=?, active=? WHERE id=?
        AND (? = 1 OR EXISTS (SELECT 1 FROM users o WHERE o.id != ? AND o.role = 'admin' AND o.active = 1))`)
        .bind(str(body.name, 80), username, role, str(body.areas, 300), active, id, role === 'admin' && active ? 1 : 0, id).run();
      if (!up.meta || !up.meta.changes) return err('دست‌کم یک مدیر فعال باید بماند.', 409);
      if (pw) { const salt = rid(8); await db.batch([db.prepare('UPDATE users SET pass=?, salt=? WHERE id=?').bind(await hashPass(pw, salt), salt, id), db.prepare('DELETE FROM sessions WHERE user_id = ? AND token != ?').bind(id, me._token)]); }
      if (!active) await db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id).run();
    }
    return json({ ok: true });
  }
  return err('مسیر نامعتبر', 404);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (url.pathname.startsWith('/api/')) {
      try { return await handleApi(req, env, url.pathname.slice(5)); }
      catch (e) { return err('خطای سرور: ' + (e && e.message || e), 500); }
    }
    return new Response(APP_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' } });
  },
};

// پایان فایل — اگر این خط را در Cloudflare نمی‌بینید، کپی ناقص بوده است
