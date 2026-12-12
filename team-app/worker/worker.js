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
",#1c1d20,#2e3036);border-color:#3a3c42;color:#fff}\n.goal .muted{color:#c7cad1}\n.lesson{white-space:pre-line;line-height:",
"1.9;font-size:15px}\n.card.ex{border-color:#3a3c42;background:linear-gradient(180deg,#17181b,#141414)}\n.card.learn{cursor",
":pointer;border-color:#3a3c42}\n.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}\n.st",
"at{background:var(--bg);border-radius:12px;padding:10px;text-align:center}\n.stat b{display:block;font-size:22px}\ntable{w",
"idth:100%;border-collapse:collapse;font-size:13px}\nth,td{padding:8px 6px;border-bottom:1px solid var(--b);text-align:rig",
"ht}\nth{color:var(--m);font-weight:500}\n.bar{height:6px;background:var(--b);border-radius:6px;overflow:hidden;margin-top:",
"4px}.bar i{display:block;height:100%;background:var(--ok)}\n.rep{border-top:1px solid var(--b);padding:10px 0}\n.rep:first",
"-of-type{border-top:0}\n.cm{background:#1d1f24;border-radius:10px;padding:8px 10px;margin-top:6px;font-size:13px}\n.seg{di",
"splay:flex;gap:6px}\n.seg button{flex:1;padding:10px 4px;border:1px solid var(--b);border-radius:10px;background:var(--in",
");font-size:13px}\n.seg button.on.done{background:var(--ok);color:#fff;border-color:var(--ok)}\n.seg button.on.partial{bac",
"kground:var(--warn);color:#fff;border-color:var(--warn)}\n.seg button.on.problem{background:var(--bad);color:#fff;border-",
"color:var(--bad)}\n.modal{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:20;display:flex;align-items:flex-end;j",
"ustify-content:center}\n.sheet{background:var(--card);border:1px solid var(--b);width:100%;max-width:560px;border-radius:",
"18px 18px 0 0;padding:18px;max-height:92vh;overflow:auto;padding-bottom:max(18px,env(safe-area-inset-bottom))}\n@media(mi",
"n-width:700px){.modal{align-items:center}.sheet{border-radius:18px}}\n.toast{position:fixed;bottom:80px;left:50%;transfor",
"m:translateX(-50%);background:#e5e7eb;color:#0a0a0a;padding:10px 16px;border-radius:10px;z-index:30;font-size:14px;max-w",
"idth:90%}\n.center{max-width:420px;margin:40px auto}\n.logo{width:120px;margin:6px auto 14px}.logo svg,.hlogo svg{display:",
"block;width:100%;height:auto}.hlogo{width:40px;flex:none}\n.err{color:var(--bad);font-size:13px;margin-top:8px}\n.pill{fon",
"t-size:12px;background:#1f2023;padding:4px 10px;border-radius:20px;border:1px solid var(--b);color:var(--t)}\n.sect{font-",
"size:13px;font-weight:700;color:var(--p);margin:14px 0 4px}\n.subtabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:",
"12px;padding-bottom:2px}\n.subtabs button{flex:none;border:1px solid var(--b);background:var(--in);border-radius:20px;pad",
"ding:7px 12px;font-size:13px;color:var(--m)}\n.subtabs button.on{background:var(--silver);color:#0a0a0a;font-weight:700;b",
"order-color:transparent}\n.subtabs.small button{font-size:12px;padding:5px 10px}\n.clip{display:flex;gap:10px;align-items:",
"center;padding:10px 0;border-top:1px solid var(--b)}\n.clip img,.clip .noimg{width:54px;height:96px;object-fit:cover;bord",
"er-radius:8px;background:#000;flex:none;display:flex;align-items:center;justify-content:center}\n.clip input{margin-top:4",
"px}\n.clip input.num{width:64px;display:inline-block;padding:2px 6px;margin:0}\n.cbtn{display:flex;flex-direction:column}\n",
".bar.big{height:10px;margin:14px 0 6px}\n.offline{background:#2d2208;color:#fcd34d;font-size:12px;text-align:center;paddi",
"ng:4px}\n</style>\n</head>\n<body>\n<div id=\"app\"></div>\n<script>\n'use strict';\nvar LOGO='<svg xmlns=\"http://www.w3.org/2000",
"/svg\" viewBox=\"0 0 900 580\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f8faf",
"c\"/><stop offset=\".45\" stop-color=\"#9ca3af\"/><stop offset=\".6\" stop-color=\"#e5e7eb\"/><stop offset=\"1\" stop-color=\"#6b728",
"0\"/></linearGradient></defs><path fill=\"url(#g)\" d=\"M335 8L645 570H368L342 493H480L353 215L135 570H10ZM425 28H483L648 33",
"5L785 28H888V570H812L802 210L702 445H645Z\"/></svg>';\n// ---------- تنظیمات و ابزار ----------\nvar BAKED_SERVER = '__SERV",
"ER__';\nvar STATUS = {done:'انجام شد', partial:'نیمه‌کاره', problem:'مشکل دارم'};\nvar KIND = {goal:'هدف هفته', daily:'روز",
"انه', weekly:'هفتگی'};\nfunction readJSON(k, def, ok){ try{ var v=JSON.parse(localStorage.getItem(k)); return (v!=null &&",
" ok(v)) ? v : def; }catch(e){ return def; } }\nvar S = {\n  server: localStorage.getItem('server') || '',\n  token: '', // ",
"پایین‌تر فقط از رکورد نشست همان سرور خوانده می‌شود\n  // کش فقط وقتی استفاده می‌شود که با همین توکن و سرور ذخیره شده باشد",
" (تب دیگری با حساب دیگر نتواند آن را عوض کند)\n  data: readJSON('cache', null, function(v){ return v && v.user && typeof ",
"v.user.id==='string' && ['users','areas','tasks','reports'].every(function(k){ return Array.isArray(v[k]) && v[k].every(",
"function(x){ return x && typeof x==='object' && typeof x.id==='string'; }); }); }),\n  outbox: loadOutbox(),\n  owner: nul",
"l, // کاربری که سرور برای توکن فعلی تأیید کرده\n  tab: null, online: true, filter: {}\n};\nif (!S.server) {\n  if (BAKED_SER",
"VER.indexOf('__') !== 0 && okOrigin(BAKED_SERVER)) S.server = BAKED_SERVER;\n  else if (location.protocol.indexOf('http')",
" === 0 && location.hostname !== 'appassets.androidplatform.net') S.server = location.origin;\n}\n// توکن همراه سروری که آن",
" را داده ذخیره می‌شود؛ اگر سرور انتخاب‌شده فرق کند، خارج‌شده شروع می‌کنیم\n(function(){\n  var old=localStorage.getItem('t",
"oken');\n  if(old!==null) localStorage.removeItem('token'); // توکن قدیمی معلوم نیست مال کدام سرور است؛ کنار گذاشته می‌شو",
"د و یک بار دوباره وارد می‌شوید\n  var ses=readJSON('session', null, function(v){ return v && typeof v.server==='string' &",
"& typeof v.token==='string' && v.token.length>0 && v.v===2; }); // رکوردهای بدون نسخه (شاید با سرور اشتباه جفت شده‌اند) ",
"پذیرفته نمی‌شوند\n  if(ses && ses.server===S.server) S.token=ses.token;\n})();\nif (S.data && S.data._k!==sess()) S.data=nu",
"ll; // کش متعلق به نشست دیگری است\nfunction $(s, r){return (r||document).querySelector(s)}\nfunction esc(s){return String(",
"s==null?'':s).replace(/[&<>\"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]})}\nf",
"unction fa(n){return String(n).replace(/\\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})}\nfunction en(s){return String(s||'').r",
"eplace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)",
"})}\n// تاریخ امروز تهران به شکل YYYY-MM-DD (از اجزای عددی ساخته می‌شود؛ قالب en-CA در برخی مرورگرها فرق دارد)\nfunction t",
"oday(){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).f",
"ormatToParts(new Date()).forEach(function(x){p[x.type]=x.value});return p.year+'-'+p.month+'-'+p.day};\nfunction addDays(",
"d,n){var t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)}\nfunction weekStar",
"t(d){var dow=new Date(d+'T00:00:00Z').getUTCDay();return addDays(d,-((dow+1)%7))}\nfunction jdate(d,opt){try{return new I",
"ntl.DateTimeFormat('fa-IR-u-ca-persian',Object.assign({timeZone:'UTC'},opt||{year:'numeric',month:'long',day:'numeric'})",
").format(new Date(d+'T12:00:00Z'))}catch(e){return d}}\nfunction jday(d){return jdate(d,{weekday:'long',day:'numeric',mon",
"th:'long'})}\nfunction uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}\nfunction toast(m){var ",
"t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t",
".remove()},2600)}\n// شناسه امن برای قرار دادن در onclick (هر چیز دیگری حذف می‌شود)\n// فقط https (یا http روی همین دستگاه",
" برای آزمایش)\nfunction okOrigin(v){ try{ var u=new URL(v); return (u.protocol==='https:' || (u.protocol==='http:' && /^(",
"localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(u.hostname))) && !u.username && !u.password && u.pathname==='/' && !u.search && !",
"u.hash; }catch(e){ return false; } }\nfunction sid(v){ v=String(v==null?'':v); return /^[A-Za-z0-9_-]{1,40}$/.test(v)?v:'",
"'; }\n// صف گزارش‌ها جدا و اول ذخیره می‌شود تا پر شدن حافظه با کش، گزارش را از بین نبرد\nfunction loadOutbox(){ return rea",
"dJSON('outbox', [], Array.isArray).filter(function(o){ return o && typeof o==='object' && o.body && typeof o.body.user_i",
"d==='string'; }); }\nfunction saveOutbox(){ localStorage.setItem('outbox',JSON.stringify(S.outbox)); }\nfunction save(){ t",
"ry{ if(S.data) S.data._k=sess(); localStorage.setItem('cache',JSON.stringify(S.data)); }catch(e){ try{ localStorage.remo",
"veItem('cache'); }catch(e2){} } }\n\nfunction sess(){ return S.server+'|'+S.token; }\nasync function api(path, body){\n  var",
" k0=sess();\n  var opt={method: body===undefined?'GET':'POST', headers:{'Content-Type':'application/json'}};\n  if (S.toke",
"n) opt.headers['Authorization']='Bearer '+S.token;\n  if (body!==undefined) opt.body=JSON.stringify(body);\n  var r;\n  try",
" { r = await fetch(S.server.replace(/\\/$/,'')+'/api/'+path, opt); }\n  catch(e){ var er=new Error('اتصال به سرور برقرار ن",
"شد. اینترنت را بررسی کنید.'); er.offline=true; er.stale=sess()!==k0; throw er; }\n  var j={}; try{ j = await r.json(); }c",
"atch(e){}\n  if (r.status===401 && path!=='login' && S.token && sess()===k0){ logout(true); }\n  if (!r.ok){ var e2=new Er",
"ror(j.error || ('خطای سرور ('+r.status+')')); e2.status=r.status; throw e2; }\n  if (path==='report' && j.ok!==true){ var",
" e3=new Error('پاسخ نامعتبر از سرور'); e3.status=502; throw e3; } // بدون تأیید سرور، گزارش در صف می‌ماند\n  return j;\n}\n",
"\n// ---------- همگام‌سازی ----------\n// فقط وقتی ارسال می‌شود که سرور همین کاربر را برای همین توکن تأیید کرده باشد\nfunct",
"ion mine(o){ return !!S.owner && o.server===S.server && o.body && o.body.user_id===S.owner; }\nfunction pending(){ var u=",
"S.owner||(S.data&&S.data.user.id); return S.outbox.filter(function(o){ return o.server===S.server && o.body && o.body.us",
"er_id===u; }).length; }\n// هر درخواست شماره می‌گیرد و پاسخ قدیمی‌تر روی پاسخ تازه‌تر نوشته نمی‌شود\nvar bootSeq=0, bootAp",
"plied=0;\nasync function boot(k){ var n=++bootSeq, d=await api('bootstrap'); if(k!==sess() || n<bootApplied) return null;",
" bootApplied=n; return d; }\nasync function sync(quiet){\n  var k=sess();\n  try{\n    var d = await boot(k);\n    if(k!==ses",
"s()) return;\n    if(d){ S.data = d; S.owner = d.user.id; S.online = true; save(); }\n    if(S.owner && pending()){ await ",
"flush(); if(k!==sess()) return; d = await boot(k); if(k!==sess()) return; if(d){ S.data = d; save(); } }\n  }catch(e){ if",
"(k!==sess()) return; if(e.offline){S.online=false} else if(!quiet) toast(e.message); }\n  render();\n}\nvar flushing=null;\n",
"function flush(){\n  if(!flushing) flushing=(async function(){\n    try{\n      var k0=sess(), own0=S.owner;\n      while (t",
"rue){\n        if (sess()!==k0 || S.owner!==own0) break; // ورود کاربر دیگر: توقف\n        var idx = S.outbox.findIndex(mi",
"ne); if (idx<0) break;\n        var it = S.outbox[idx];\n        try{ await api(it.path, it.body); dropQueued(it); } // ثب",
"ت شد: روی همان سرور قبلی ذخیره شده، پس حذف از صف درست است\n        catch(e){\n          if (sess()!==k0 || S.owner!==own0)",
" return; // پاسخ دیررس از نشست قبلی: صف دست نخورد\n          // خطای شبکه یا خطای موقت سرور: گزارش در صف می‌ماند\n        ",
"  if (e.offline || !e.status || e.status>=500 || e.status===401 || e.status===429){ if(e.offline && sess()===k0) S.onlin",
"e=false; return; }\n          dropQueued(it); toast(e.message);\n        }\n      }\n    } catch(e){}\n  })().then(function()",
"{ flushing=null; });\n  return flushing;\n}\n// پیش از هر تغییر، صف را از حافظه دوباره می‌خوانیم تا گزارش‌های تب‌های دیگر پ",
"اک نشوند\nfunction queue(path, body){ S.outbox=loadOutbox(); S.outbox.push({path:path, body:body, server:S.server}); save",
"Outbox(); }\nfunction sameQ(a,b){ return a.path===b.path && a.server===b.server && a.body.id===b.body.id && a.body.update",
"d_at===b.body.updated_at; }\nfunction dropQueued(it){ S.outbox=loadOutbox().filter(function(o){ return !sameQ(o,it); }); ",
"saveOutbox(); }\n\nfunction logout(expired){\n  if(!expired && pending() && !confirm('هنوز '+fa(pending())+' گزارش به سرور ",
"نرسیده. با ورود دوباره همین حساب ارسال می‌شوند. خارج می‌شوید؟')) return;\n  if(!expired){ api('logout',{}).catch(function",
"(){}); }\n  S.owner=null; closeModal();\n  // صف گزارش‌ها نگه داشته می‌شود و فقط با ورود دوباره همان کاربر روی همان سرور ا",
"رسال می‌شود\n  S.token=''; S.data=null; localStorage.removeItem('session'); localStorage.removeItem('cache'); save();\n  r",
"ender();\n  if(expired) toast('دوباره وارد شوید');\n}\n\n// ---------- صفحه‌های ورود ----------\nfunction viewServer(){\n  ret",
"urn '<div class=\"center card\"><div class=\"logo\">'+LOGO+'</div><h2 style=\"text-align:center\">برنامه کار تیم</h2>'+\n  '<p ",
"class=\"muted\">آدرس سرور را که مدیر به شما داده وارد کنید.</p>'+\n  '<label>آدرس سرور</label><input id=\"srv\" dir=\"ltr\" pla",
"ceholder=\"https://team.example.workers.dev\" value=\"'+esc(S.server)+'\">'+\n  '<div id=\"err\" class=\"err\"></div><button clas",
"s=\"btn full\" onclick=\"setServer()\">ادامه</button></div>';\n}\nvar checkingServer=false;\nasync function setServer(){\n  var ",
"v=$('#srv').value.trim(); if(!v) return;\n  if(!/^https?:\\/\\//i.test(v)) v='https://'+v;\n  if(!okOrigin(v)){ $('#err').te",
"xtContent='آدرس باید فقط دامنه و با https باشد، مثل https://team.example.workers.dev'; return; }\n  if(checkingServer) re",
"turn; checkingServer=true; // فقط یک بررسی آدرس در هر لحظه\n  var prev=S.server, n=++loginSeq; S.server=v.replace(/\\/$/,'",
"');\n  try{\n    var st=await fetchStatus(); if(n!==loginSeq) return;\n    if(typeof st.needsSetup!=='boolean') throw new E",
"rror('این آدرس سرور برنامه نیست');\n    localStorage.setItem('server',S.server); S.needsSetup=st.needsSetup; render();\n  ",
"}\n  catch(e){ if(n!==loginSeq) return; S.server=prev; $('#err').textContent='سرور پیدا نشد: '+e.message; }\n  finally{ ch",
"eckingServer=false; }\n}\nasync function fetchStatus(){ return api('status'); }\nfunction viewLogin(){\n  if (S.needsSetup) ",
"return '<div class=\"center card\"><div class=\"logo\">'+LOGO+'</div><h2 style=\"text-align:center\">راه‌اندازی اولیه</h2>'+\n ",
"   '<p class=\"muted\">سرور تازه است. حساب مدیر را بسازید. کارها و هدف‌های سه حوزه به‌صورت نمونه اضافه می‌شوند.</p>'+\n    ",
"'<label>نام شما</label><input id=\"nm\" value=\"مدیر\">'+\n    '<label>نام کاربری</label><input id=\"us\" dir=\"ltr\" autocapital",
"ize=\"off\">'+\n    '<label>رمز عبور (حداقل ۶ حرف)</label><input id=\"pw\" type=\"password\" dir=\"ltr\">'+\n    '<label>کد راه‌ان",
"دازی (فقط اگر در Cloudflare متغیر SETUP_CODE گذاشته‌اید)</label><input id=\"sc\" dir=\"ltr\">'+\n    '<div id=\"err\" class=\"er",
"r\"></div><button class=\"btn full\" onclick=\"doSetup()\">ساخت حساب مدیر</button></div>';\n  return '<div class=\"center card\"",
"><div class=\"logo\">'+LOGO+'</div><h2 style=\"text-align:center\">ورود</h2>'+\n    '<label>نام کاربری</label><input id=\"us\" ",
"dir=\"ltr\" autocapitalize=\"off\" autocomplete=\"username\">'+\n    '<label>رمز عبور</label><input id=\"pw\" type=\"password\" dir",
"=\"ltr\" autocomplete=\"current-password\" onkeydown=\"if(event.key===\\'Enter\\')doLogin()\">'+\n    '<div id=\"err\" class=\"err\">",
"</div><button class=\"btn full\" onclick=\"doLogin()\">ورود</button>'+\n    (BAKED_SERVER.indexOf('__')===0?'<button class=\"b",
"tn ghost full\" onclick=\"changeServer()\">تغییر آدرس سرور</button>':'')+'</div>';\n}\nfunction changeServer(){ loginSeq++; S",
".server=''; localStorage.removeItem('server'); render(); }\nvar loginSeq=0;\nasync function doLogin(){\n  var n=++loginSeq,",
" srv=S.server;\n  try{ var r=await api('login',{username:en($('#us').value.trim()),password:en($('#pw').value)}); if(n===",
"loginSeq && srv===S.server){ if(!okTok(r)) throw new Error('پاسخ نامعتبر از سرور'); afterLogin(r); } }\n  catch(e){ if(n=",
"==loginSeq) $('#err').textContent=e.message; }\n}\nfunction okTok(r){ return r && typeof r.token==='string' && r.token.len",
"gth>0; }\nvar settingUp=false;\nasync function doSetup(){\n  if(settingUp) return; settingUp=true; // فقط یک درخواست راه‌ان",
"دازی در هر لحظه\n  var n=++loginSeq, srv=S.server;\n  try{ var r=await api('setup',{name:$('#nm').value.trim(),username:en",
"($('#us').value.trim()),password:en($('#pw').value),code:en($('#sc').value.trim())}); if(n!==loginSeq || srv!==S.server)",
" return; if(!okTok(r)) throw new Error('پاسخ نامعتبر از سرور'); S.needsSetup=false; afterLogin(r); }\n  catch(e){\n    if(",
"n!==loginSeq) return;\n    // اگر حساب مدیر را درخواست یا تب دیگری ساخته، به صفحه ورود برمی‌گردیم\n    try{ var st=await f",
"etchStatus(); if(n===loginSeq && srv===S.server && st.needsSetup===false){ S.needsSetup=false; render(); toast('سرور قبل",
"اً راه‌اندازی شده. وارد شوید.'); return; } }catch(e2){}\n    if(n===loginSeq) $('#err').textContent=e.message;\n  }\n  fina",
"lly{ settingUp=false; }\n}\nfunction afterLogin(r){ S.token=r.token; S.owner=null; S.data=null; localStorage.setItem('sess",
"ion',JSON.stringify({v:2,server:S.server,token:r.token})); localStorage.removeItem('cache'); S.tab=null; render(); sync(",
"); }\n\n// ---------- داده‌های کمکی ----------\nfunction me(){ return S.data.user; }\nfunction isAdmin(){ return me().role==",
"='admin'; }\nfunction areaName(id){ var a=(S.data.areas||[]).find(function(x){return x.id===id}); return a?a.name:(id||'—",
"'); }\nfunction userName(id){ var u=(S.data.users||[]).find(function(x){return x.id===id}); return u?u.name:'—'; }\nfuncti",
"on myAreas(){ var u=me(); return (u.areas||'').split(',').filter(Boolean); }\nfunction tasksFor(u){\n  var ar=(u.areas||''",
").split(',').filter(Boolean);\n  return S.data.tasks.filter(function(t){ return t.active && (t.assignee ? t.assignee===u.",
"id : ar.indexOf(t.area)>=0); });\n}\nfunction reportFor(uidv, taskId, kind){\n  var d=today(), ws=weekStart(d);\n  var list=",
"S.data.reports.filter(function(r){ return r.user_id===uidv && r.task_id===taskId && (kind==='daily'? r.date===d : r.date",
">=ws && r.date<=d); });\n  // گزارش‌های صف‌شده‌ی آفلاین\n  // برای نمایش، کش همین نشست هم کافی است (ارسال همچنان فقط با تأ",
"یید سرور در mine())\n  var who=S.owner||(S.data&&S.data.user.id);\n  S.outbox.forEach(function(o){ var b=o.body; if(o.serv",
"er===S.server && o.path==='report' && b.user_id===who && b.user_id===uidv && b.task_id===taskId && (kind==='daily'? b.da",
"te===d : b.date>=ws && b.date<=d)) list.push(b); });\n  // نسخه‌ی در صف (آخرین ویرایش) بر نسخه‌ی سرور همان گزارش مقدم است",
"\n  var byId={}; list.forEach(function(r){ byId[r.id]=r; });\n  list=Object.keys(byId).map(function(k){ return byId[k]; })",
";\n  list.sort(function(a,b){return (b.updated_at||0)-(a.updated_at||0)});\n  return list[0];\n}\n\n// ---------- پنل هم‌تیمی",
": امروز ----------\nfunction viewToday(){\n  var u=me(), d=today(), ts=tasksFor(u);\n  var goals=ts.filter(function(t){retu",
"rn t.kind==='goal'}), daily=ts.filter(function(t){return t.kind==='daily'}), weekly=ts.filter(function(t){return t.kind=",
"=='weekly'});\n  var doneD=daily.filter(function(t){var r=reportFor(u.id,t.id,'daily');return r&&r.status==='done'}).leng",
"th;\n  var h='<div class=\"card goal\"><div class=\"row\"><div class=\"grow\"><div style=\"font-size:13px;opacity:.9\">'+jday(d)+",
"'</div><div style=\"font-size:20px;font-weight:700;margin-top:2px\">سلام '+esc(u.name)+'</div></div>'+\n    '<div style=\"te",
"xt-align:center\"><div style=\"font-size:26px;font-weight:800\">'+fa(doneD)+'/'+fa(daily.length)+'</div><div style=\"font-si",
"ze:12px;opacity:.9\">کار امروز</div></div></div>';\n  goals.forEach(function(g){ var r=reportFor(u.id,g.id,'goal'); h+='<d",
"iv role=\"button\" tabindex=\"0\" style=\"margin-top:12px;background:rgba(255,255,255,.15);border-radius:10px;padding:10px;cu",
"rsor:pointer\" onclick=\"openReport(\\''+sid(g.id)+'\\')\"><div style=\"font-size:12px;opacity:.85\">🎯 هدف این هفته · '+esc(ar",
"eaName(g.area))+'</div><div style=\"font-weight:700\">'+esc(g.title)+'</div><div style=\"font-size:13px;opacity:.9\">'+esc(g",
".target)+'</div>'+(r?'<div style=\"font-size:12px;margin-top:4px\">آخرین گزارش: '+esc(STATUS[r.status]||r.status)+(r.value",
"?' · عدد: '+esc(fa(r.value)):'')+'</div>':'')+'</div>'; });\n  h+='</div>';\n  var tl=todayLesson(u);\n  if(tl){ var tr0=le",
"ssonReport(u.id,tl.l.id,today());\n    h+='<div class=\"card learn\" role=\"button\" tabindex=\"0\" onclick=\"go(\\'learn\\')\"><di",
"v class=\"row\"><div class=\"grow\"><div class=\"muted\">🎓 آموزش امروز · ۱۵ دقیقه</div><div class=\"tt\" style=\"margin-top:2px\"",
">'+esc(tl.l.title)+'</div></div>'+\n      (tr0?'<span class=\"chip '+esc(tr0.status)+'\">'+esc(STATUS[tr0.status]||'')+'</s",
"pan>':'<span class=\"chip\">شروع ←</span>')+'</div></div>'; }\n  h+=taskCard('کارهای روزانه', daily, 'daily');\n  h+=taskCar",
"d('کارهای این هفته (تا پنج‌شنبه)', weekly, 'weekly');\n  h+='<button class=\"btn sec full\" onclick=\"openReport(null)\">+ گز",
"ارش کار دیگر</button>';\n  if(!ts.length) h='<div class=\"card muted\">هنوز کاری برای حوزه شما تعریف نشده. با مدیر هماهنگ ک",
"نید.</div>'+h;\n  return h;\n}\nfunction taskCard(title, list, kind){\n  if(!list.length) return '';\n  var u=me(), h='<div c",
"lass=\"card\"><h2>'+title+'</h2>', lastArea=null, multi=myAreas().length>1;\n  list.forEach(function(t){\n    if(multi && t.",
"area!==lastArea){ h+='<div class=\"sect\">'+esc(areaName(t.area))+'</div>'; lastArea=t.area; }\n    var r=reportFor(u.id,t.",
"id,kind), st=r?r.status:'';\n    h+='<div class=\"task\" role=\"button\" tabindex=\"0\" onclick=\"openReport(\\''+sid(t.id)+'\\')\"",
"><div class=\"dot '+esc(st)+'\">'+(st==='done'?'✓':st==='partial'?'½':st==='problem'?'!':'')+'</div><div class=\"grow\"><div",
" class=\"tt\">'+esc(t.title)+'</div><div class=\"tg\">🎯 '+esc(t.target)+'</div>'+\n      (r?'<div class=\"tg\"><span class=\"ch",
"ip '+esc(st)+'\">'+esc(STATUS[st]||st)+'</span>'+(r.value?'<span class=\"chip\">عدد: '+esc(fa(r.value))+'</span>':'')+(r.ad",
"min_comment?'<span class=\"chip\">💬 نظر مدیر</span>':'')+'</div>':'')+'</div></div>';\n  });\n  return h+'</div>';\n}\nfuncti",
"on openReport(taskId){\n  var t=taskId?S.data.tasks.find(function(x){return x.id===taskId}):null, u=me();\n  if(taskId && ",
"!t) return;\n  var r=t?reportFor(u.id,t.id,t.kind==='daily'?'daily':'weekly'):null;\n  var st=r?r.status:'done';\n  var h='",
"<div class=\"sheet\"><div class=\"row\"><h2 class=\"grow\" style=\"margin:0\">'+(t?esc(t.title):'گزارش کار دیگر')+'</h2><button ",
"class=\"btn ghost\" onclick=\"closeModal()\">بستن</button></div>';\n  if(t) h+='<div class=\"muted\" style=\"margin-top:6px\">'+K",
"IND[t.kind]+' · '+esc(areaName(t.area))+'<br>🎯 '+esc(t.target)+'</div>';\n  if(r&&r.admin_comment) h+='<div class=\"cm\">\ud83d",
"\udcac نظر مدیر: '+esc(r.admin_comment)+'</div>';\n  if(!t){ h+='<label>عنوان کار</label><input id=\"rtitle\" placeholder=\"مثلاً",
" بازدید از نمایشگاه\">';\n    var ar=myAreas(); h+='<label>حوزه</label><select id=\"rarea\">'+S.data.areas.map(function(a){r",
"eturn '<option value=\"'+a.id+'\"'+(ar[0]===a.id?' selected':'')+'>'+esc(a.name)+'</option>'}).join('')+'</select>'; }\n  h",
"+='<label>وضعیت</label><div class=\"seg\" id=\"rst\">'+['done','partial','problem'].map(function(k){return '<button class=\"'",
"+k+(k===st?' on':'')+'\" data-k=\"'+k+'\" onclick=\"pickSt(this)\">'+STATUS[k]+'</button>'}).join('')+'</div>';\n  h+='<label>",
"نتیجه (عدد) — مثلاً تعداد تماس، فروش، استوری</label><input id=\"rval\" inputmode=\"numeric\" value=\"'+esc(r&&r.value?r.value",
":'')+'\">';\n  h+='<label>توضیح و بازخورد (اگر مشکل دارید بنویسید چه کمکی لازم است)</label><textarea id=\"rnote\">'+esc(r?r.",
"note:'')+'</textarea>';\n  h+='<button class=\"btn full\" onclick=\"sendReport('+(t?'\\''+sid(t.id)+'\\'':'null')+','+(r&&r.id",
"&&r.date===today()?'\\''+sid(r.id)+'\\',\\''+sid(r.date)+'\\'':'null')+')\">ثبت گزارش</button></div>';\n  showModal(h);\n}\nfunc",
"tion pickSt(b){ b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.remove('on')}); b.classList.add(",
"'on'); }\nfunction sendReport(taskId, existingId, existingDate){\n  var t=taskId?S.data.tasks.find(function(x){return x.id",
"===taskId}):null;\n  if(taskId && !t){ toast('این کار را مدیر حذف کرده است. متن را کپی کنید و از «گزارش کار دیگر» ثبت کنی",
"د.'); return; } // فرم باز می‌ماند تا متن از دست نرود\n  var title=t?t.title:($('#rtitle').value.trim());\n  if(!title){ t",
"oast('عنوان کار را بنویسید'); return; }\n  var ex = existingId && S.data.reports.find(function(x){return x.id===existingI",
"d});\n  var day=today();\n  if (existingDate!==day || (ex && ex.date!==day)) existingId=null; // گزارش دیروز بازنویسی نشود",
"\n  var b={ id: existingId||uid(), user_id: me().id, task_id: taskId||'', task_title: title, area: t?t.area:$('#rarea').v",
"alue,\n    date: day, status: $('#rst .on').dataset.k, value: en($('#rval').value.trim()), note: $('#rnote').value.trim()",
", updated_at: Date.now() };\n  // به‌روزرسانی فوری در حافظه\n  var i=S.data.reports.findIndex(function(x){return x.id===b.",
"id});\n  if(i>=0) b.admin_comment=S.data.reports[i].admin_comment, S.data.reports[i]=b; else S.data.reports.unshift(b);\n ",
" try{ queue('report', b); }catch(e){ S.outbox.pop(); toast('ذخیره گزارش روی گوشی ممکن نشد (حافظه پر است). دوباره تلاش کن",
"ید.'); return; }\n  save(); closeModal(); render(); toast('گزارش ثبت شد');\n  sync(true);\n}\n\n// ---------- گزارش‌ها (هر دو",
" نقش) ----------\n// گزارش‌های ارسال‌نشده همین کاربر روی همین سرور هم در فهرست دیده شوند (آخرین نسخه هر گزارش)\nfunction w",
"ithPending(reports){\n  var u=S.owner||(S.data&&S.data.user.id), by={};\n  S.outbox.forEach(function(o){ if(o.path==='repo",
"rt' && o.server===S.server && o.body && o.body.user_id===u && (!by[o.body.id] || o.body.updated_at>by[o.body.id].updated",
"_at)) by[o.body.id]=o.body; });\n  var out=reports.map(function(r){ var p=by[r.id]; if(!p) return r; delete by[r.id]; ret",
"urn Object.assign({},r,p,{admin_comment:r.admin_comment,_pending:true}); }); // نسخه صف همیشه تازه‌ترین نسخه این کاربر ا",
"ست\n  Object.keys(by).forEach(function(id){ out.unshift(Object.assign({},by[id],{_pending:true})); });\n  return out.sort(",
"function(a,b){ return a.date<b.date?1:a.date>b.date?-1:(b.updated_at||0)-(a.updated_at||0); });\n}\nfunction viewReports()",
"{\n  var f=S.filter, admin=isAdmin();\n  var from=f.from||addDays(today(),-6), to=f.to||today();\n  var list=withPending(S.",
"data.reports).filter(function(r){\n    return r.date>=from && r.date<=to && (!f.user||r.user_id===f.user) && (!f.area||r.",
"area===f.area) && (!f.status||r.status===f.status) && (admin||r.user_id===me().id);\n  });\n  var h='<div class=\"card\"><di",
"v class=\"row\">';\n  h+='<div class=\"grow\"><label>از</label><select onchange=\"S.filter.from=this.value;render()\">'+dateOpt",
"s(from)+'</select></div>';\n  h+='<div class=\"grow\"><label>تا</label><select onchange=\"S.filter.to=this.value;render()\">'",
"+dateOpts(to)+'</select></div></div><div class=\"row\">';\n  if(admin) h+='<div class=\"grow\"><label>هم‌تیمی</label><select ",
"onchange=\"S.filter.user=this.value;render()\"><option value=\"\">همه</option>'+S.data.users.map(function(u){return '<option",
" value=\"'+u.id+'\"'+(f.user===u.id?' selected':'')+'>'+esc(u.name)+'</option>'}).join('')+'</select></div>';\n  h+='<div c",
"lass=\"grow\"><label>حوزه</label><select onchange=\"S.filter.area=this.value;render()\"><option value=\"\">همه</option>'+S.dat",
"a.areas.map(function(a){return '<option value=\"'+a.id+'\"'+(f.area===a.id?' selected':'')+'>'+esc(a.name)+'</option>'}).j",
"oin('')+'</select></div>';\n  h+='<div class=\"grow\"><label>وضعیت</label><select onchange=\"S.filter.status=this.value;rend",
"er()\"><option value=\"\">همه</option>'+Object.keys(STATUS).map(function(k){return '<option value=\"'+k+'\"'+(f.status===k?' ",
"selected':'')+'>'+STATUS[k]+'</option>'}).join('')+'</select></div>';\n  h+='</div>'+(admin?'<button class=\"btn sec full\"",
" onclick=\"exportCsv()\">دانلود اکسل (CSV) همین گزارش‌ها</button>':'')+'</div>';\n  h+='<div class=\"card\"><h2>'+fa(list.len",
"gth)+' گزارش</h2>';\n  if(!list.length) h+='<div class=\"muted\">گزارشی در این بازه نیست.</div>';\n  list.forEach(function(r",
"){ h+=repItem(r, admin); });\n  return h+'</div>';\n}\nfunction dateOpts(sel){ var h='', d=today(); for(var i=0;i<45;i++){ ",
"var x=addDays(d,-i); h+='<option value=\"'+x+'\"'+(x===sel?' selected':'')+'>'+jday(x)+'</option>'; } return h; }\nfunction",
" repItem(r, admin){\n  return '<div class=\"rep\"><div class=\"row\"><div class=\"grow\"><b>'+esc(r.task_title)+'</b> <span cla",
"ss=\"chip '+esc(r.status)+'\">'+esc(STATUS[r.status]||r.status)+'</span>'+(r.value?'<span class=\"chip\">عدد: '+esc(fa(r.val",
"ue))+'</span>':'')+(r._pending?'<span class=\"chip\">⏳ در صف ارسال</span>':'')+'</div></div>'+\n    '<div class=\"muted\">'+(",
"admin?esc(userName(r.user_id))+' · ':'')+(isLesson(r)?'🎓 آموزش':esc(areaName(r.area)))+' · '+jday(r.date)+'</div>'+\n   ",
" (r.note?'<div style=\"margin-top:4px;font-size:14px\">'+esc(r.note)+'</div>':'')+\n    (r.admin_comment?'<div class=\"cm\">\ud83d",
"\udcac مدیر: '+esc(r.admin_comment)+'</div>':'')+\n    (admin?'<button class=\"btn ghost\" onclick=\"openComment(\\''+sid(r.id)+'\\",
"')\">'+(r.admin_comment?'ویرایش نظر':'نوشتن نظر / بازخورد')+'</button>':'')+'</div>';\n}\nfunction openComment(id){\n  var r",
"=S.data.reports.find(function(x){return x.id===id});\n  if(!r) return;\n  showModal('<div class=\"sheet\"><h2>نظر مدیر</h2><",
"div class=\"muted\">'+esc(userName(r.user_id))+' · '+esc(r.task_title)+'</div><textarea id=\"cmt\" style=\"margin-top:10px\">'",
"+esc(r.admin_comment||'')+'</textarea><div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=\"saveCom",
"ment(\\''+sid(id)+'\\')\">ثبت</button><button class=\"btn sec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync",
" function saveComment(id){\n  var c=$('#cmt').value.trim();\n  try{ await api('comment',{id:id,comment:c}); var r=S.data.r",
"eports.find(function(x){return x.id===id}); if(r) r.admin_comment=c; save(); closeModal(); render(); toast('ثبت شد'); }\n",
"  catch(e){ toast(e.message); }\n}\nfunction exportCsv(){\n  var f=S.filter, from=f.from||addDays(today(),-6), to=f.to||tod",
"ay();\n  var rows=[['تاریخ','نام','حوزه','کار','وضعیت','نتیجه (عدد)','توضیح','نظر مدیر']];\n  S.data.reports.filter(functi",
"on(r){return r.date>=from&&r.date<=to&&(!f.user||r.user_id===f.user)&&(!f.area||r.area===f.area)&&(!f.status||r.status==",
"=f.status)})\n    .forEach(function(r){ rows.push([jdate(r.date,{year:'numeric',month:'2-digit',day:'2-digit'}),userName(",
"r.user_id),areaName(r.area),r.task_title,STATUS[r.status]||r.status,r.value||'',r.note||'',r.admin_comment||'']); });\n  ",
"var csv='﻿'+rows.map(function(r){return r.map(function(c){ c=String(c); if(/^[=+\\-@\\t\\r]/.test(c)) c=\"'\"+c; /* جلوگیری ا",
"ز اجرای فرمول در اکسل */ return '\"'+c.replace(/\"/g,'\"\"')+'\"'}).join(',')}).join('\\r\\n');\n  if(window.AndroidBridge){ And",
"roidBridge.shareFile('gozaresh-'+to+'.csv', btoa(unescape(encodeURIComponent(csv)))); return; }\n  var a=document.createE",
"lement('a'); a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv); a.download='gozaresh-'+to+'.csv'; document.b",
"ody.appendChild(a); a.click(); a.remove();\n}\n\n// ---------- آموزش روزانه ----------\n// هر روز یک درس ۱۵ دقیقه‌ای: ۵ دقیق",
"ه خواندن + ۱۰ دقیقه تمرین عملی، و گزارش تمرین مثل بقیه گزارش‌ها (task_id = شناسه درس)\nvar TOPIC={sales:'فروش',marketing:",
"'بازاریابی',service:'خدمات مشتری'};\nfunction isLesson(r){ return r && typeof r.task_id==='string' && r.task_id.indexOf('",
"L-')===0; }\nfunction lessonsFor(u){ var ar=(u.areas||'').split(',').filter(Boolean); return (S.data.lessons||[]).filter(",
"function(l){ return l.active && (!l.area || ar.indexOf(l.area)>=0); }); }\n// همه گزارش‌های آموزشی این کاربر، با نسخه‌های",
" در صف\nfunction lessonReports(uidv){ return withPending(S.data.reports).filter(function(r){ return r.user_id===uidv && i",
"sLesson(r); }); }\nfunction lessonReport(uidv, lid, date){ return lessonReports(uidv).find(function(r){ return r.task_id=",
"==lid && (!date || r.date===date); }); }\nfunction doneSet(uidv){\n  var d={};\n  (S.data.lessonsDone||[]).forEach(function",
"(x){ if(x.user_id===uidv && (!d[x.task_id] || x.date>d[x.task_id])) d[x.task_id]=x.date; });\n  lessonReports(uidv).forEa",
"ch(function(r){ if(r.status==='done' && (!d[r.task_id] || r.date>d[r.task_id])) d[r.task_id]=r.date; });\n  return d;\n}\n/",
"/ درس امروز: اگر امروز گزارشی ثبت شده همان درس، وگرنه اولین درس کامل‌نشده؛ اگر همه کامل شده، درسی که از همه قدیمی‌تر مرو",
"ر شده\nfunction todayLesson(u){\n  var ls=lessonsFor(u); if(!ls.length) return null;\n  var d=today(), tr=lessonReports(u.i",
"d).filter(function(r){ return r.date===d; }).sort(function(a,b){return (b.updated_at||0)-(a.updated_at||0)})[0];\n  var d",
"one=doneSet(u.id), l=tr && ls.find(function(x){return x.id===tr.task_id});\n  var review=false;\n  if(!l) l=ls.find(functi",
"on(x){ return !done[x.id]; });\n  if(!l){ review=true; l=ls.slice().sort(function(a,b){ return done[a.id]<done[b.id]?-1:d",
"one[a.id]>done[b.id]?1:0; })[0]; }\n  return { l:l, idx:ls.indexOf(l)+1, total:ls.length, done:ls.filter(function(x){retu",
"rn done[x.id]}).length, review:review };\n}\nfunction viewLearn(){ return isAdmin()?viewLearnAdmin():viewLearnEmp(); }\nfun",
"ction viewLearnEmp(){\n  var u=me(), tl=todayLesson(u);\n  if(!tl) return '<div class=\"card muted\">هنوز درسی برای حوزه شما",
" تعریف نشده.</div>';\n  var l=tl.l, r=lessonReport(u.id,l.id,today()), pct=Math.round(tl.done*100/tl.total);\n  var h='<di",
"v class=\"card goal\"><div class=\"row\"><div class=\"grow\"><div class=\"muted\">🎓 آموزش امروز · ۱۵ دقیقه'+(tl.review?' · مرور",
"':'')+'</div><div style=\"font-size:19px;font-weight:800;margin-top:4px\">'+esc(l.title)+'</div>'+\n    '<div style=\"margin",
"-top:6px\"><span class=\"chip\">'+esc(TOPIC[l.topic]||'')+'</span>'+(l.area?'<span class=\"chip\">'+esc(areaName(l.area))+'</",
"span>':'')+'</div></div>'+\n    '<div style=\"text-align:center\"><div style=\"font-size:22px;font-weight:800\">'+fa(tl.done)",
"+'/'+fa(tl.total)+'</div><div class=\"muted\" style=\"font-size:12px\">درس کامل‌شده</div></div></div><div class=\"bar\" style=",
"\"margin-top:10px\"><i style=\"width:'+pct+'%\"></i></div></div>';\n  h+='<div class=\"card\"><h2>📖 درس (۵ دقیقه)</h2><div cla",
"ss=\"lesson\">'+esc(l.body)+'</div></div>';\n  h+='<div class=\"card ex\"><h2>🛠 تمرین عملی امروز (۱۰ دقیقه)</h2><div class=\"",
"lesson\">'+esc(l.exercise)+'</div>'+\n    (l.metric?'<div class=\"muted\" style=\"margin-top:8px\">عدد گزارش: '+esc(l.metric)+",
"'</div>':'')+\n    (r?'<div class=\"rep\" style=\"margin-top:10px\"><span class=\"chip '+esc(r.status)+'\">'+esc(STATUS[r.statu",
"s]||'')+'</span>'+(r.value?'<span class=\"chip\">عدد: '+esc(fa(r.value))+'</span>':'')+(r._pending?'<span class=\"chip\">⏳ د",
"ر صف ارسال</span>':'')+(r.note?'<div style=\"margin-top:4px;font-size:14px\">'+esc(r.note)+'</div>':'')+(r.admin_comment?'",
"<div class=\"cm\">💬 مدیر: '+esc(r.admin_comment)+'</div>':'')+'</div>':'')+\n    '<button class=\"btn full\" onclick=\"openLe",
"sson(\\''+sid(l.id)+'\\')\">'+(r?'ویرایش گزارش تمرین':'ثبت گزارش تمرین')+'</button></div>';\n  // فهرست دوره\n  var done=done",
"Set(u.id), fb={};\n  lessonReports(u.id).forEach(function(x){ if(x.admin_comment && !fb[x.task_id]) fb[x.task_id]=1; });\n",
"  h+='<div class=\"card\"><h2>دوره آموزشی من</h2>';\n  lessonsFor(u).forEach(function(x,i){\n    h+='<div class=\"task\" role=",
"\"button\" tabindex=\"0\" onclick=\"readLesson(\\''+sid(x.id)+'\\')\"><div class=\"dot '+(done[x.id]?'done':'')+'\">'+(done[x.id]?",
"'✓':fa(i+1))+'</div><div class=\"grow\"><div class=\"tt\">'+esc(x.title)+(x.id===l.id?' <span class=\"chip\">امروز</span>':'')",
"+'</div><div class=\"tg\">'+esc(TOPIC[x.topic]||'')+(done[x.id]?' · انجام شد '+jdate(done[x.id],{day:'numeric',month:'long",
"'}):'')+(fb[x.id]?' · 💬 نظر مدیر':'')+'</div></div></div>';\n  });\n  return h+'</div>';\n}\n// خواندن هر درس (مرور)؛ گزارش",
" فقط برای درس امروز\nfunction readLesson(id){\n  var l=(S.data.lessons||[]).find(function(x){return x.id===id}); if(!l) re",
"turn;\n  var u=me(), tl=todayLesson(u), rs=lessonReports(u.id).filter(function(r){return r.task_id===id});\n  var h='<div ",
"class=\"sheet\"><div class=\"row\"><h2 class=\"grow\" style=\"margin:0\">'+esc(l.title)+'</h2><button class=\"btn ghost\" onclick=",
"\"closeModal()\">بستن</button></div>'+\n    '<div class=\"lesson\" style=\"margin-top:10px\">'+esc(l.body)+'</div><div class=\"s",
"ect\">🛠 تمرین</div><div class=\"lesson\">'+esc(l.exercise)+'</div>';\n  rs.slice(0,3).forEach(function(r){ h+=repItem(r,fal",
"se); });\n  if(tl && tl.l.id===id) h+='<button class=\"btn full\" onclick=\"openLesson(\\''+sid(id)+'\\')\">ثبت گزارش تمرین</bu",
"tton>';\n  showModal(h+'</div>');\n}\nfunction openLesson(id){\n  var l=(S.data.lessons||[]).find(function(x){return x.id===",
"id}); if(!l) return;\n  var u=me(), r=lessonReport(u.id,id,today()), st=r?r.status:'done';\n  var h='<div class=\"sheet\"><d",
"iv class=\"row\"><h2 class=\"grow\" style=\"margin:0\">گزارش تمرین</h2><button class=\"btn ghost\" onclick=\"closeModal()\">بستن</",
"button></div><div class=\"muted\" style=\"margin-top:6px\">🎓 '+esc(l.title)+'</div>';\n  h+='<label>وضعیت</label><div class=",
"\"seg\" id=\"rst\">'+['done','partial','problem'].map(function(k){return '<button class=\"'+k+(k===st?' on':'')+'\" data-k=\"'+",
"k+'\" onclick=\"pickSt(this)\">'+(k==='problem'?'سؤال یا مشکل دارم':STATUS[k])+'</button>'}).join('')+'</div>';\n  h+='<labe",
"l>'+esc(l.metric||'نتیجه (عدد)')+'</label><input id=\"rval\" inputmode=\"numeric\" value=\"'+esc(r&&r.value?r.value:'')+'\">';",
"\n  h+='<label>چه کار کردی، نتیجه چه شد و چه یاد گرفتی؟</label><textarea id=\"rnote\" rows=\"5\">'+esc(r?r.note:'')+'</textar",
"ea>';\n  h+='<button class=\"btn full\" onclick=\"sendLesson(\\''+sid(id)+'\\','+(r?'\\''+sid(r.id)+'\\'':'null')+')\">ثبت گزارش<",
"/button></div>';\n  showModal(h);\n}\nfunction sendLesson(id, existingId){\n  var l=(S.data.lessons||[]).find(function(x){re",
"turn x.id===id});\n  if(!l){ toast('این درس را مدیر حذف کرده است.'); return; }\n  var note=$('#rnote').value.trim(), st=$(",
"'#rst .on').dataset.k;\n  if(st==='done' && note.length<10){ toast('در چند جمله بنویسید چه کار کردید و نتیجه چه شد'); ret",
"urn; }\n  var day=today(), ex=existingId && lessonReport(me().id,id,day);\n  var b={ id:(ex&&ex.id)||uid(), user_id:me().i",
"d, task_id:id, task_title:'آموزش: '+l.title, area:l.area||'', date:day, status:st, value:en($('#rval').value.trim()), no",
"te:note, updated_at:Date.now() };\n  var i=S.data.reports.findIndex(function(x){return x.id===b.id});\n  if(i>=0) b.admin_",
"comment=S.data.reports[i].admin_comment, S.data.reports[i]=b; else S.data.reports.unshift(b);\n  try{ queue('report', b);",
" }catch(e){ toast('ذخیره گزارش روی گوشی ممکن نشد (حافظه پر است). دوباره تلاش کنید.'); return; }\n  save(); closeModal(); ",
"render(); toast(st==='done'?'آفرین! تمرین امروز ثبت شد':'گزارش ثبت شد');\n  sync(true);\n}\n// مدیر: پیشرفت هم‌تیمی‌ها، گزا",
"رش‌های تمرین و ویرایش درس‌ها\nfunction viewLearnAdmin(){\n  var d=today(), emps=S.data.users.filter(function(u){return u.r",
"ole!=='admin'&&u.active});\n  var h='<div class=\"card\"><h2>🎓 پیشرفت آموزش هم‌تیمی‌ها</h2>';\n  if(!emps.length) h+='<div ",
"class=\"muted\">هنوز هم‌تیمی‌ای ندارید.</div>';\n  else { h+='<table><tr><th>نام</th><th>امروز</th><th>پیشرفت دوره</th><th>",
"آخرین تمرین</th></tr>';\n    emps.forEach(function(u){\n      var ls=lessonsFor(u), done=doneSet(u.id), n=ls.filter(functi",
"on(x){return done[x.id]}).length, pct=ls.length?Math.round(n*100/ls.length):0;\n      var rs=lessonReports(u.id), t=rs.fi",
"nd(function(r){return r.date===d}), last=rs[0];\n      h+='<tr><td><b>'+esc(u.name)+'</b></td><td>'+(t?'<span class=\"chip",
" '+esc(t.status)+'\">'+esc(STATUS[t.status]||'')+'</span>':'<span class=\"chip\">—</span>')+'</td><td>'+fa(n)+'/'+fa(ls.len",
"gth)+'<div class=\"bar\"><i style=\"width:'+pct+'%\"></i></div></td><td>'+(last?jdate(last.date,{day:'numeric',month:'long'}",
"):'—')+'</td></tr>';\n    }); h+='</table>'; }\n  h+='</div>';\n  var recent=withPending(S.data.reports).filter(isLesson).s",
"lice(0,20);\n  h+='<div class=\"card\"><h2>گزارش‌های تمرین (برای بازخورد)</h2>'+(recent.length?recent.map(function(r){retur",
"n repItem(r,true)}).join(''):'<div class=\"muted\">هنوز گزارش تمرینی نیامده.</div>')+'</div>';\n  h+='<button class=\"btn fu",
"ll\" style=\"margin:0 0 12px\" onclick=\"editLesson(null)\">+ درس جدید</button><div class=\"card\"><h2>درس‌ها (به همین ترتیب، ه",
"ر روز یکی)</h2>';\n  (S.data.lessons||[]).forEach(function(l,i){\n    h+='<div class=\"task\" role=\"button\" tabindex=\"0\" onc",
"lick=\"editLesson(\\''+sid(l.id)+'\\')\" style=\"'+(l.active?'':'opacity:.45')+'\"><div class=\"dot\">'+fa(i+1)+'</div><div clas",
"s=\"grow\"><div class=\"tt\">'+esc(l.title)+'</div><div class=\"tg\">'+esc(TOPIC[l.topic]||'')+' · '+(l.area?esc(areaName(l.ar",
"ea)):'همه حوزه‌ها')+(l.active?'':' · غیرفعال')+'</div></div></div>';\n  });\n  return h+'</div>';\n}\nfunction editLesson(id",
"){\n  var l=id?(S.data.lessons||[]).find(function(x){return x.id===id}):{area:'',topic:'sales',title:'',body:'',exercise:",
"'',metric:'',active:1};\n  if(!l) return;\n  showModal('<div class=\"sheet\"><h2>'+(id?'ویرایش درس':'درس جدید')+'</h2>'+\n   ",
" '<label>عنوان</label><input id=\"ltitle\" value=\"'+esc(l.title)+'\">'+\n    '<label>موضوع</label><select id=\"ltopic\">'+Obje",
"ct.keys(TOPIC).map(function(k){return '<option value=\"'+k+'\"'+(k===l.topic?' selected':'')+'>'+TOPIC[k]+'</option>'}).jo",
"in('')+'</select>'+\n    '<label>برای کدام حوزه؟</label><select id=\"larea\"><option value=\"\">همه حوزه‌ها</option>'+S.data.",
"areas.map(function(a){return '<option value=\"'+a.id+'\"'+(a.id===l.area?' selected':'')+'>'+esc(a.name)+'</option>'}).joi",
"n('')+'</select>'+\n    '<label>متن درس (حدود ۵ دقیقه خواندن)</label><textarea id=\"lbody\" rows=\"10\">'+esc(l.body)+'</text",
"area>'+\n    '<label>تمرین عملی (حدود ۱۰ دقیقه)</label><textarea id=\"lex\" rows=\"4\">'+esc(l.exercise)+'</textarea>'+\n    '",
"<label>عددی که در گزارش می‌خواهید</label><input id=\"lmet\" value=\"'+esc(l.metric)+'\" placeholder=\"مثلاً تعداد تماس\">'+\n  ",
"  '<label><input type=\"checkbox\" id=\"lact\" style=\"width:auto\" '+(l.active?'checked':'')+'> فعال</label>'+\n    '<div clas",
"s=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=\"saveLesson('+(id?'\\''+sid(id)+'\\'':'null')+')\">ذخیره</",
"button>'+(id?'<button class=\"btn danger\" onclick=\"delLesson(\\''+sid(id)+'\\')\">حذف</button>':'')+'<button class=\"btn sec\"",
" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function saveLesson(id){\n  var b={id:id||'L-'+uid(),title",
":$('#ltitle').value.trim(),topic:$('#ltopic').value,area:$('#larea').value,body:$('#lbody').value.trim(),exercise:$('#le",
"x').value.trim(),metric:$('#lmet').value.trim(),active:$('#lact').checked?1:0};\n  if(!b.title||!b.body||!b.exercise) ret",
"urn toast('عنوان، متن درس و تمرین لازم است');\n  try{ await api('lesson',b); closeModal(); await sync(true); toast('ذخیره",
" شد'); }catch(e){ toast(e.message); }\n}\nasync function delLesson(id){\n  if(!confirm('این درس حذف شود؟ گزارش‌های تمرین قب",
"لی می‌مانند.')) return;\n  try{ await api('lesson',{id:id,delete:true}); closeModal(); await sync(true); }catch(e){ toast",
"(e.message); }\n}\n\n// ---------- پنل مدیر: داشبورد ----------\nfunction viewDash(){\n  var d=today(), ws=weekStart(d), emps",
"=S.data.users.filter(function(u){return u.role!=='admin'&&u.active});\n  var wr=S.data.reports.filter(function(r){return ",
"r.date>=ws && r.date<=d});\n  var tr=S.data.reports.filter(function(r){return r.date===d});\n  var h='<div class=\"card\"><h",
"2>امروز، '+jday(d)+'</h2><div class=\"stats\">'+\n    stat(tr.length,'گزارش امروز')+stat(emps.filter(function(u){return !tr",
".some(function(r){return r.user_id===u.id})}).length,'بدون گزارش امروز')+\n    stat(wr.filter(function(r){return r.status",
"==='done'}).length,'انجام‌شده این هفته')+stat(wr.filter(function(r){return r.status==='problem'}).length,'مشکل این هفته'",
")+'</div>'+\n    '<div class=\"muted\" style=\"margin-top:8px;cursor:pointer\" role=\"button\" tabindex=\"0\" onclick=\"go(\\'learn",
"\\')\">🎓 آموزش امروز: '+fa(emps.filter(function(u){return tr.some(function(r){return r.user_id===u.id&&isLesson(r)&&r.sta",
"tus==='done'})}).length)+' از '+fa(emps.length)+' هم‌تیمی تمرین را انجام دادند ←</div></div>';\n  h+='<div class=\"card\"><",
"h2>عملکرد هم‌تیمی‌ها (هفته از شنبه '+jdate(ws,{day:'numeric',month:'long'})+')</h2>';\n  if(!emps.length) h+='<div class=",
"\"muted\">هنوز هم‌تیمی‌ای اضافه نکرده‌اید. از تب «تیم» هم‌تیمی بسازید.</div>';\n  else { h+='<table><tr><th>نام</th><th>امر",
"وز</th><th>روزانه امروز</th><th>هفته</th><th>مشکل</th></tr>';\n    emps.forEach(function(u){\n      var ts=tasksFor(u), da",
"ily=ts.filter(function(t){return t.kind==='daily'});\n      var dd=daily.filter(function(t){return tr.some(function(r){re",
"turn r.user_id===u.id&&r.task_id===t.id&&r.status==='done'})}).length;\n      var uw=wr.filter(function(r){return r.user_",
"id===u.id}), pct=daily.length?Math.round(dd*100/daily.length):0;\n      h+='<tr onclick=\"S.filter={user:\\''+sid(u.id)+'\\'",
"};go(\\'reports\\')\" style=\"cursor:pointer\"><td><b>'+esc(u.name)+'</b><div class=\"muted\">'+(u.areas||'').split(',').filter",
"(Boolean).map(function(a){return esc(areaName(a))}).join('، ')+'</div></td><td>'+fa(tr.filter(function(r){return r.user_",
"id===u.id}).length)+'</td><td>'+fa(dd)+'/'+fa(daily.length)+'<div class=\"bar\"><i style=\"width:'+pct+'%\"></i></div></td><",
"td>'+fa(uw.filter(function(r){return r.status==='done'}).length)+' از '+fa(uw.length)+'</td><td style=\"color:var(--bad)\"",
">'+fa(uw.filter(function(r){return r.status==='problem'}).length)+'</td></tr>';\n    }); h+='</table>'; }\n  h+='</div>';\n",
"  // اهداف هفته\n  var goals=S.data.tasks.filter(function(t){return t.active&&t.kind==='goal'});\n  if(goals.length){ h+='",
"<div class=\"card\"><h2>🎯 هدف‌های این هفته</h2>'; goals.forEach(function(g){\n    var rs=wr.filter(function(r){return r.ta",
"sk_id===g.id}).sort(function(a,b){return b.updated_at-a.updated_at});\n    h+='<div class=\"rep\"><b>'+esc(g.title)+'</b><d",
"iv class=\"muted\">'+esc(areaName(g.area))+' · '+esc(g.target)+'</div>'+(rs.length?rs.slice(0,3).map(function(r){return '<",
"div style=\"font-size:13px\">'+esc(userName(r.user_id))+': <span class=\"chip '+esc(r.status)+'\">'+esc(STATUS[r.status]||r.",
"status)+'</span>'+(r.value?' عدد '+esc(fa(r.value)):'')+' '+esc(r.note||'')+'</div>'}).join(''):'<div class=\"muted\">هنوز",
" گزارشی نیامده</div>')+'</div>'; }); h+='</div>'; }\n  var probs=wr.filter(function(r){return r.status==='problem'});\n  i",
"f(probs.length){ h+='<div class=\"card\"><h2 style=\"color:var(--bad)\">⚠️ کارهای مشکل‌دار این هفته</h2>'; probs.forEach(fun",
"ction(r){h+=repItem(r,true)}); h+='</div>'; }\n  h+='<div class=\"card\"><h2>آخرین گزارش‌ها</h2>'; tr.slice(0,15).forEach(f",
"unction(r){h+=repItem(r,true)}); if(!tr.length) h+='<div class=\"muted\">امروز هنوز گزارشی نیامده.</div>'; h+='</div>';\n  ",
"return h;\n}\nfunction stat(n,l){return '<div class=\"stat\"><b>'+fa(n)+'</b><span class=\"muted\">'+l+'</span></div>'}\n\n// --",
"-------- پنل مدیر: کارها ----------\nfunction viewTasks(){\n  var h='<button class=\"btn full\" style=\"margin:0 0 12px\" oncl",
"ick=\"editTask(null)\">+ کار یا هدف جدید</button>';\n  S.data.areas.forEach(function(a){\n    var ts=S.data.tasks.filter(fun",
"ction(t){return t.area===a.id});\n    h+='<div class=\"card\"><h2>'+esc(a.name)+'</h2>';\n    ['goal','daily','weekly'].forE",
"ach(function(k){ var l=ts.filter(function(t){return t.kind===k}); if(!l.length) return;\n      h+='<div class=\"sect\">'+KI",
"ND[k]+'</div>';\n      l.forEach(function(t){ h+='<div class=\"task\" onclick=\"editTask(\\''+sid(t.id)+'\\')\" style=\"'+(t.act",
"ive?'':'opacity:.45')+'\"><div class=\"grow\"><div class=\"tt\">'+esc(t.title)+'</div><div class=\"tg\">🎯 '+esc(t.target)+(t.a",
"ssignee?' · فقط برای '+esc(userName(t.assignee)):'')+(t.active?'':' · غیرفعال')+'</div></div></div>'; });\n    });\n    if",
"(!ts.length) h+='<div class=\"muted\">کاری تعریف نشده</div>';\n    h+='</div>';\n  });\n  h+='<div class=\"card\"><h2>حوزه‌ها</",
"h2>'+S.data.areas.map(function(a){return '<div class=\"row\" style=\"margin-bottom:6px\"><input value=\"'+esc(a.name)+'\" id=\"",
"ar_'+sid(a.id)+'\" class=\"grow\" style=\"width:auto\"><button class=\"btn sec\" onclick=\"saveArea(\\''+sid(a.id)+'\\')\">ذخیره</b",
"utton></div>'}).join('')+\n    '<div class=\"row\"><input id=\"ar_new\" placeholder=\"حوزه جدید\" class=\"grow\" style=\"width:aut",
"o\"><button class=\"btn\" onclick=\"saveArea(null)\">افزودن</button></div></div>';\n  return h;\n}\nfunction editTask(id){\n  var",
" t=id?S.data.tasks.find(function(x){return x.id===id}):{kind:'daily',area:(S.data.areas[0]||{}).id,active:1,title:'',tar",
"get:'',assignee:''};\n  if(!t) return;\n  var emps=S.data.users.filter(function(u){return u.role!=='admin'});\n  showModal(",
"'<div class=\"sheet\"><h2>'+(id?'ویرایش کار':'کار جدید')+'</h2>'+\n    '<label>حوزه</label><select id=\"tarea\">'+S.data.area",
"s.map(function(a){return '<option value=\"'+a.id+'\"'+(a.id===t.area?' selected':'')+'>'+esc(a.name)+'</option>'}).join(''",
")+'</select>'+\n    '<label>نوع</label><select id=\"tkind\">'+Object.keys(KIND).map(function(k){return '<option value=\"'+k+",
"'\"'+(k===t.kind?' selected':'')+'>'+KIND[k]+'</option>'}).join('')+'</select>'+\n    '<label>کار</label><input id=\"ttitle",
"\" value=\"'+esc(t.title)+'\">'+\n    '<label>هدف / عدد مورد انتظار</label><textarea id=\"ttarget\">'+esc(t.target)+'</textare",
"a>'+\n    '<label>برای چه کسی؟</label><select id=\"tassg\"><option value=\"\">همه هم‌تیمی‌های این حوزه</option>'+emps.map(fun",
"ction(u){return '<option value=\"'+u.id+'\"'+(u.id===t.assignee?' selected':'')+'>'+esc(u.name)+'</option>'}).join('')+'</",
"select>'+\n    '<label><input type=\"checkbox\" id=\"tact\" style=\"width:auto\" '+(t.active?'checked':'')+'> فعال</label>'+\n  ",
"  '<div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=\"saveTask('+(id?'\\''+sid(id)+'\\'':'null')+'",
")\">ذخیره</button>'+(id?'<button class=\"btn danger\" onclick=\"delTask(\\''+sid(id)+'\\')\">حذف</button>':'')+'<button class=\"",
"btn sec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function saveTask(id){\n  var b={id:id||uid(),area",
":$('#tarea').value,kind:$('#tkind').value,title:$('#ttitle').value.trim(),target:$('#ttarget').value.trim(),assignee:$('",
"#tassg').value,active:$('#tact').checked?1:0};\n  if(!b.title) return toast('عنوان کار را بنویسید');\n  try{ await api('ta",
"sk',b); closeModal(); await sync(true); toast('ذخیره شد'); }catch(e){ toast(e.message); }\n}\nasync function delTask(id){\n",
"  if(!confirm('این کار حذف شود؟ گزارش‌های قبلی آن می‌مانند.')) return;\n  try{ await api('task',{id:id,delete:true}); clo",
"seModal(); await sync(true); }catch(e){ toast(e.message); }\n}\nasync function saveArea(id){\n  var name=$(id?'#ar_'+id:'#a",
"r_new').value.trim(); if(!name) return;\n  try{ await api('area',{id:id||uid(),name:name}); await sync(true); toast('ذخیر",
"ه شد'); }catch(e){ toast(e.message); }\n}\n\n// ---------- پنل مدیر: تیم ----------\nfunction viewTeam(){\n  var h='<button c",
"lass=\"btn full\" style=\"margin:0 0 12px\" onclick=\"editUser(null)\">+ هم‌تیمی جدید</button><div class=\"card\"><h2>اعضای تیم<",
"/h2>';\n  S.data.users.forEach(function(u){\n    h+='<div class=\"task\" onclick=\"editUser(\\''+sid(u.id)+'\\')\" style=\"'+(u.a",
"ctive?'':'opacity:.45')+'\"><div class=\"dot\" style=\"background:var(--pl);border-color:var(--pl);color:var(--p)\">'+esc(u.n",
"ame.charAt(0))+'</div><div class=\"grow\"><div class=\"tt\">'+esc(u.name)+(u.role==='admin'?' <span class=\"chip\">مدیر</span>",
"':'')+(u.active?'':' <span class=\"chip\">غیرفعال</span>')+'</div><div class=\"tg\" dir=\"ltr\" style=\"text-align:right\">'+esc",
"(u.username)+'</div><div class=\"tg\">'+(u.areas||'').split(',').filter(Boolean).map(function(a){return esc(areaName(a))})",
".join('، ')+'</div></div></div>';\n  });\n  h+='</div><div class=\"card\"><h2>نصب برای هم‌تیمی‌ها</h2><div class=\"muted\">فای",
"ل APK را برای هم‌تیمی‌ها بفرستید. در اولین اجرا این آدرس را وارد کنند (اگر از قبل در اپ نیست):</div><div dir=\"ltr\" style",
"=\"margin-top:8px;font-weight:700;word-break:break-all;user-select:all\">'+esc(S.server)+'</div><div class=\"muted\" style=\"",
"margin-top:6px\">روی آیفون یا کامپیوتر هم همین آدرس را در مرورگر باز کنید.</div></div>';\n  return h;\n}\nfunction editUser(",
"id){\n  var u=id?S.data.users.find(function(x){return x.id===id}):{name:'',username:'',role:'employee',areas:'',active:1}",
";\n  if(!u) return;\n  var ar=(u.areas||'').split(',');\n  showModal('<div class=\"sheet\"><h2>'+(id?'ویرایش':'هم‌تیمی جدید')",
"+'</h2>'+\n    '<label>نام</label><input id=\"unm\" value=\"'+esc(u.name)+'\">'+\n    '<label>نام کاربری (انگلیسی)</label><inp",
"ut id=\"uus\" dir=\"ltr\" autocapitalize=\"off\" value=\"'+esc(u.username)+'\">'+\n    '<label>'+(id?'رمز جدید (خالی بگذارید تا ع",
"وض نشود)':'رمز عبور')+'</label><input id=\"upw\" dir=\"ltr\">'+\n    '<label>نقش</label><select id=\"url\"><option value=\"emplo",
"yee\"'+(u.role!=='admin'?' selected':'')+'>هم‌تیمی</option><option value=\"admin\"'+(u.role==='admin'?' selected':'')+'>مدی",
"ر</option></select>'+\n    '<label>حوزه‌های کاری</label>'+S.data.areas.map(function(a){return '<label style=\"color:var(--",
"t);margin:6px 0\"><input type=\"checkbox\" class=\"uar\" value=\"'+a.id+'\" style=\"width:auto\" '+(ar.indexOf(a.id)>=0?'checked'",
":'')+'> '+esc(a.name)+'</label>'}).join('')+\n    '<label><input type=\"checkbox\" id=\"uact\" style=\"width:auto\" '+(u.active",
"?'checked':'')+'> فعال (هم‌تیمی غیرفعال نمی‌تواند وارد شود)</label>'+\n    '<div class=\"row\" style=\"margin-top:12px\"><but",
"ton class=\"btn grow\" onclick=\"saveUser('+(id?'\\''+sid(id)+'\\'':'null')+')\">ذخیره</button><button class=\"btn sec\" onclick",
"=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function saveUser(id){\n  var b={id:id||uid(),name:$('#unm').value",
".trim(),username:en($('#uus').value.trim()),password:en($('#upw').value),role:$('#url').value,\n    areas:Array.prototype",
".map.call(document.querySelectorAll('.uar:checked'),function(x){return x.value}).join(','),active:$('#uact').checked?1:0",
",isNew:!id};\n  if(!b.name||!b.username) return toast('نام و نام کاربری لازم است');\n  if(!id && b.password.length<4) retu",
"rn toast('رمز حداقل ۴ حرف باشد');\n  try{ await api('user',b); closeModal(); await sync(true); toast('ذخیره شد'); }catch(",
"e){ toast(e.message); }\n}\n\n// ---------- حساب من ----------\nfunction viewMe(){\n  var u=me();\n  return '<div class=\"card\"",
"><h2>'+esc(u.name)+'</h2><div class=\"muted\" dir=\"ltr\" style=\"text-align:right\">'+esc(u.username)+'</div><div class=\"mute",
"d\">'+(u.role==='admin'?'مدیر':'هم‌تیمی')+' · '+myAreas().map(function(a){return esc(areaName(a))}).join('، ')+'</div></d",
"iv>'+\n    '<div class=\"card\"><h2>تغییر رمز</h2><label>رمز فعلی</label><input id=\"op\" type=\"password\" dir=\"ltr\"><label>رم",
"ز جدید</label><input id=\"np\" type=\"password\" dir=\"ltr\"><button class=\"btn full\" onclick=\"chPass()\">تغییر رمز</button></d",
"iv>'+\n    '<div class=\"card\"><div class=\"muted\">سرور: <span dir=\"ltr\">'+esc(S.server)+'</span></div><button class=\"btn d",
"anger full\" onclick=\"logout()\">خروج از حساب</button></div>';\n}\nasync function chPass(){\n  try{ await api('password',{old",
":en($('#op').value),new:en($('#np').value)}); toast('رمز تغییر کرد'); $('#op').value=$('#np').value=''; }catch(e){ toast",
"(e.message); }\n}\n\n// ---------- محتوا: ادیتور خودکار ریلز، ایده‌ها، تقویم، راهنما، چک‌لیست ----------\nvar CONTENT = {\"pi",
"llars\":[null,{\"t\":\"نمونه‌کار و نصب\",\"share\":\"۳۰٪\",\"why\":\"«کیفیتش واقعاً خوب است؟»\",\"shots\":[\"بار زدن در کارگاه (شات باز)",
"\",\"ورود به مغازه و تراز کردن\",\"روشن شدن چراغ یخچال (نزدیک)\",\"چیدن گوشت یا محصول\",\"دماسنج یا کنترلر (نزدیک)\",\"نمای کامل م",
"غازه از بیرون\",\"صاحب مغازه پشت ویترین\"]},{\"t\":\"آموزش و راهنمای خرید\",\"share\":\"۲۵٪\",\"why\":\"«به قیمتش می‌ارزد؟» و «اشتباه ",
"نخرم»\",\"shots\":[\"گوینده کنار یخچال، نمای متوسط، رو به دوربین\",\"نکته ۱ با نمای نزدیک مربوط\",\"نکته ۲ با نمای نزدیک مربوط\",",
"\"نکته ۳ با نمای نزدیک مربوط\",\"گوینده: دعوت به دایرکت\"]},{\"t\":\"پشت صحنه ساخت و کیفیت\",\"share\":\"۲۰٪\",\"why\":\"«کیفیتش واقعاً",
" خوب است؟»\",\"shots\":[\"جرقه جوش در نمای خیلی نزدیک\",\"برش و خم ورق\",\"پولیش استیل\",\"عایق‌کاری\",\"نصب موتور\",\"نصب شیشه\",\"یخچا",
"ل تمام‌شده با چراغ روشن، دوربین آرام دورش بچرخد\"]},{\"t\":\"رضایت مشتری\",\"share\":\"۱۵٪\",\"why\":\"«بعد از خرید پشتم هستند؟»\",\"s",
"hots\":[\"صاحب مغازه رو به دوربین (۱۵ ثانیه حرف)\",\"یخچال در حال کار در مغازه\",\"نمای نزدیک محصول داخل یخچال\",\"دست دادن یا ت",
"حویل\"]},{\"t\":\"پیشنهاد و فروش\",\"share\":\"۱۰٪\",\"why\":\"«الان بخرم؟»\",\"shots\":[\"یخچال‌های آماده در انبار (شات باز)\",\"هر یخچال",
" جداگانه با چراغ روشن\",\"جزئیات مهم (نزدیک)\",\"متن پیشنهاد روی تصویر\"]}],\"ideas\":[{\"n\":1,\"p\":1,\"f\":\"ریلز\",\"t\":\"تحویل و نصب",
" یخچال در یک قصابی، از بار زدن تا روشن شدن چراغ\",\"h\":\"«این یخچال امروز صبح از کارگاه رفت، ببینید الان کجاست»\"},{\"n\":2,\"p",
"\":1,\"f\":\"ریلز/کاروسل\",\"t\":\"قبل و بعد یک مغازه\",\"h\":\"تصویر مغازه‌ی خالی، بعد یک کات به مغازه‌ی کامل\"},{\"n\":3,\"p\":1,\"f\":\"ر",
"یلز\",\"t\":\"تور ۳۰ ثانیه‌ای یک پروتئینی تجهیزشده\",\"h\":\"«همه‌ی تجهیزات این پروتئینی کار ماست»\"},{\"n\":4,\"p\":1,\"f\":\"ریلز\",\"t\"",
":\"آشپزخانه‌ی یک فست‌فود که ما تجهیز کردیم\",\"h\":\"«آشپزخانه‌ی ۱۲ متری، همه چیز سفارشی»\"},{\"n\":5,\"p\":1,\"f\":\"ریلز\",\"t\":\"۵ نص",
"ب این ماه در یک ویدیو\",\"h\":\"«این ماه کجاها بودیم؟»\"},{\"n\":6,\"p\":1,\"f\":\"ریلز\",\"t\":\"یخچال در شب با چراغ روشن، از بیرون مغا",
"زه\",\"h\":\"نمای شب مغازه، بدون حرف، با متن «ویترینی که مشتری را صدا می‌زند»\"},{\"n\":7,\"p\":1,\"f\":\"کاروسل\",\"t\":\"کاروسل جزئیات",
" یک پروژه (ابعاد، تعداد طبقه، رنگ نور)\",\"h\":\"اسلاید اول: عکس کامل + «پروژه‌ی قصابی ... در یک نگاه»\"},{\"n\":8,\"p\":1,\"f\":\"ر",
"یلز\",\"t\":\"یخچالی که ۵ سال پیش ساختیم، هنوز کار می‌کند\",\"h\":\"«۵ سال پیش این را ساختیم. رفتیم ببینیم چه شکلی شده»\"},{\"n\":9",
",\"p\":2,\"f\":\"ریلز/کاروسل\",\"t\":\"۳ اشتباه رایج موقع خرید یخچال قصابی\",\"h\":\"«قبل از خرید یخچال قصابی، این ۳ اشتباه را نکنید»",
"\"},{\"n\":10,\"p\":2,\"f\":\"ریلز\",\"t\":\"چطور بفهمیم استیل خوب است؟\",\"h\":\"«با یک آهنربا می‌شود فهمید؟ بیایید امتحان کنیم» (فقط ا",
"گر استادکار تأیید کرد)\"},{\"n\":11,\"p\":2,\"f\":\"کاروسل\",\"t\":\"تک‌درب یا ویترینی؟ کدام برای مغازه‌ی شما؟\",\"h\":\"«تک‌درب یا ویتر",
"ینی؟ جوابش به این ۳ سؤال بستگی دارد»\"},{\"n\":12,\"p\":2,\"f\":\"کاروسل\",\"t\":\"دمای درست برای گوشت قرمز، مرغ، لبنیات (عددها با ت",
"أیید فنی)\",\"h\":\"«یخچال شما روی چند درجه است؟»\"},{\"n\":13,\"p\":2,\"f\":\"ریلز\",\"t\":\"چرا گوشت در ویترین رنگ می‌بازد؟\",\"h\":\"«اگر",
" گوشت ویترین شما تیره می‌شود، این را ببینید»\"},{\"n\":14,\"p\":2,\"f\":\"کاروسل\",\"t\":\"برای باز کردن فست‌فود چه تجهیزاتی لازم اس",
"ت؟\",\"h\":\"«فهرست کامل تجهیزات یک فست‌فود کوچک»\"},{\"n\":15,\"p\":2,\"f\":\"ریلز\",\"t\":\"نگهداری روزانه از یخچال: تمیز کردن کندانسو",
"ر، لاستیک در\",\"h\":\"«این کار ۵ دقیقه‌ای عمر یخچال را زیاد می‌کند»\"},{\"n\":16,\"p\":2,\"f\":\"ریلز\",\"t\":\"چرا شیشه‌ی ویترین بخار ",
"می‌کند و راه حلش\",\"h\":\"«شیشه‌ی یخچال شما هم بخار می‌کند؟»\"},{\"n\":17,\"p\":2,\"f\":\"کاروسل\",\"t\":\"یخچال با موتور داخل یا موتور",
" جدا؟\",\"h\":\"«موتور داخل یا جدا؟ فرقش در قبض برق و گرمای مغازه»\"},{\"n\":18,\"p\":2,\"f\":\"ریلز\",\"t\":\"اندازه‌ی یخچال را چطور ان",
"تخاب کنیم؟\",\"h\":\"«متر بیاورید، این ۳ اندازه را بگیرید»\"},{\"n\":19,\"p\":2,\"f\":\"ریلز\",\"t\":\"چرا ارزان‌ترین یخچال گران‌ترین می",
"‌شود\",\"h\":\"«این یخچال ارزان بود، ببینید بعد از یک سال چه شد» (با نمونه‌ی واقعی تعمیری)\"},{\"n\":20,\"p\":2,\"f\":\"ریلز\",\"t\":\"پ",
"اسخ به سؤال یک مشتری از دایرکت\",\"h\":\"اسکرین‌شات سؤال (بدون نام) روی صفحه + «جواب این سؤال را همه باید بدانند»\"},{\"n\":21,",
"\"p\":3,\"f\":\"ریلز\",\"t\":\"ساخت یک یخچال از ورق تا تحویل، در ۳۰ ثانیه\",\"h\":\"«از یک ورق استیل تا یخچال آماده»\"},{\"n\":22,\"p\":3,",
"\"f\":\"ریلز\",\"t\":\"نمای نزدیک جوشکاری و پولیش\",\"h\":\"جرقه‌ی جوش در تاریکی، بدون حرف، با صدای طبیعی کارگاه\"},{\"n\":23,\"p\":3,\"f",
"\":\"ریلز\",\"t\":\"عایق‌کاری: چیزی که دیده نمی‌شود ولی مهم است\",\"h\":\"«داخل دیواره‌ی یخچال چه خبر است؟»\"},{\"n\":24,\"p\":3,\"f\":\"ر",
"یلز\",\"t\":\"تست دما قبل از تحویل\",\"h\":\"دماسنج در حال پایین آمدن + «هیچ یخچالی بدون این تست بیرون نمی‌رود»\"},{\"n\":25,\"p\":3,",
"\"f\":\"ریلز\",\"t\":\"معرفی استادکار و سابقه‌اش\",\"h\":\"«۲۰ سال است فقط یخچال می‌سازد» (عدد واقعی)\"},{\"n\":26,\"p\":3,\"f\":\"ریلز\",\"t",
"\":\"یک روز در کارگاه\",\"h\":\"«ساعت ۷ صبح، کارگاه»\"},{\"n\":27,\"p\":3,\"f\":\"کاروسل\",\"t\":\"قطعاتی که استفاده می‌کنیم و چرا\",\"h\":\"«",
"چرا این موتور را انتخاب کردیم؟»\"},{\"n\":28,\"p\":3,\"f\":\"ریلز\",\"t\":\"ساخت سفارشی: اندازه‌گیری تا ساخت\",\"h\":\"«آشپزخانه‌اش جا ن",
"داشت، برایش این را ساختیم»\"},{\"n\":29,\"p\":4,\"f\":\"ریلز\",\"t\":\"صحبت ۱۵ ثانیه‌ای صاحب مغازه\",\"h\":\"خود مشتری: «چرا از این‌جا خ",
"ریدم؟»\"},{\"n\":30,\"p\":4,\"f\":\"کاروسل/استوری\",\"t\":\"اسکرین‌شات پیام‌های تشکر (با اجازه، بدون شماره)\",\"h\":\"«این‌ها را مشتری‌ه",
"ا فرستاده‌اند»\"},{\"n\":31,\"p\":4,\"f\":\"ریلز\",\"t\":\"مشتری‌ای که دوباره خرید کرد\",\"h\":\"«دومین مغازه‌اش را هم با ما تجهیز کرد»\"",
"},{\"n\":32,\"p\":4,\"f\":\"ریلز\",\"t\":\"خدمات پس از فروش واقعی\",\"h\":\"«ساعت ۱۰ شب زنگ زد، این کار را کردیم»\"},{\"n\":33,\"p\":4,\"f\":\"",
"کاروسل\",\"t\":\"نقشه‌ی مشتری‌ها در شهر\",\"h\":\"«در این محله‌ها یخچال ما کار می‌کند»\"},{\"n\":34,\"p\":5,\"f\":\"ریلز/استوری\",\"t\":\"مو",
"جودی آماده‌ی تحویل این هفته\",\"h\":\"«این ۳ یخچال آماده‌ی تحویل فوری است»\"},{\"n\":35,\"p\":5,\"f\":\"کاروسل\",\"t\":\"پکیج راه‌اندازی",
" فست‌فود یا قصابی\",\"h\":\"«همه‌ی تجهیزات قصابی، یکجا»\"},{\"n\":36,\"p\":5,\"f\":\"استوری/کاروسل\",\"t\":\"شرایط پرداخت یا اقساط (اگر ",
"داریم)\",\"h\":\"«خرید یخچال با شرایط ...»\"},{\"n\":37,\"p\":5,\"f\":\"ریلز\",\"t\":\"مشاوره‌ی رایگان اندازه‌گیری\",\"h\":\"«قبل از خرید، م",
"ی‌آییم مغازه‌تان را متر می‌کنیم»\"},{\"n\":38,\"p\":5,\"f\":\"ریلز\",\"t\":\"پیشنهاد فصل (قبل از تابستان، قبل از عید و محرم که فروش ",
"گوشت بالاست)\",\"h\":\"«قبل از شلوغی عید، یخچالتان را آماده کنید»\"},{\"n\":39,\"p\":5,\"f\":\"کاروسل\",\"t\":\"مقایسه‌ی قیمت با کیفیت: ",
"چه چیزی در قیمت ما هست\",\"h\":\"«وقتی قیمت می‌دهیم، این‌ها داخلش است»\"},{\"n\":40,\"p\":5,\"f\":\"کاروسل\",\"t\":\"سؤال‌های پرتکرار در",
" یک پست (پین شود)\",\"h\":\"«۱۰ سؤال که هر روز از ما می‌پرسند»\"}],\"guide\":[{\"t\":\"هدف محتوا\",\"b\":\"هدف ما لایک نیست؛ این است ک",
"ه صاحب قصابی، پروتئینی یا فست‌فود به ما اعتماد کند و پیام بدهد یا زنگ بزند. پس مهم‌ترین عدد، تعداد دایرکت و تماسی است که",
" از اینستاگرام می‌آید.\\n\\nمشتری یخچال صنعتی سه ترس دارد: «کیفیتش خوب است؟»، «بعد از خرید پشتم هستند؟»، «به قیمتش می‌ارزد",
"؟». هر پست باید به یکی جواب بدهد.\"},{\"t\":\"مخاطب‌های ما\",\"b\":\"• قصاب: گوشت رنگ نبازد، یخچال جادار و کم‌مصرف، ظاهر شیک. با",
" نصب واقعی، دماسنج و جوش‌های تمیز قانع می‌شود.\\n• پروتئینی و سوپر: ویترین جذاب و نور خوب. با قبل و بعد چیدمان و مقایسه م",
"دل‌ها قانع می‌شود.\\n• فست‌فود و رستوران: سرعت، بهداشت، جای کم. با آشپزخانه واقعی و ساخت سفارشی قانع می‌شود.\\n• کسی که تا",
"زه مغازه باز می‌کند: نمی‌داند چه بخرد. با راهنمای خرید و «اشتباه‌های رایج» قانع می‌شود.\\n\\nقبل از هر محتوا بپرسید: این ر",
"ا برای کدام‌شان می‌سازم؟\"},{\"t\":\"عددهای فنی\",\"b\":\"دما، گرید استیل، برند موتور، گاز، گارانتی و زمان ساخت را فقط از روی بر",
"گه‌ای بگویید که مدیر تأیید کرده. یک عدد اشتباه در ویدیو اعتماد را از بین می‌برد. هوش مصنوعی ادیتور هم عدد از خودش نمی‌سا",
"زد؛ اگر عدد می‌خواهید، خودتان در توضیح بنویسید.\"},{\"t\":\"تحقیق: ایده از کجا بیاوریم\",\"b\":\"۱. دفتر سؤال‌ها (مهم‌ترین): هر ",
"سؤال مشتری در دایرکت، تلفن یا حضوری را با کلمات خودش بنویسید. هر سؤال یعنی یک ویدیو.\\n۲. پیج‌های مشابه: «یخچال قصابی»، «",
"یخچال ویترینی»، «استیل صنعتی»، «تجهیزات فست فود» را جستجو کنید. در ریلزهای هر پیج، آن‌هایی را پیدا کنید که بازدیدشان ۳ ب",
"رابر بقیه است. موضوع و ۳ ثانیه اولشان را بنویسید. کپی نکنید؛ ایده را با محصول خودمان بسازید.\\n۳. کامنت‌های پیج‌های دیگر:",
" شکایت از رقیب یعنی فرصت نشان دادن نقطه قوت ما.\\n۴. آمار خودمان: موضوعی که بیشترین دایرکت را آورد، با زاویه جدید دوباره ",
"بسازید.\"},{\"t\":\"فرمول ریلز ۴ قسمتی\",\"b\":\"۱. قلاب (۰ تا ۳ ثانیه): جذاب‌ترین تصویر + جمله‌ای که کنجکاوی بسازد.\\n۲. مشکل (۳",
" تا ۸ ثانیه): درد مشتری.\\n۳. راه‌حل و نمایش: هر ۲ تا ۳ ثانیه یک شات.\\n۴. دعوت (۲ ثانیه آخر): «برای قیمت، کلمه قیمت را دا",
"یرکت کنید».\\n\\nادیتور خودکار همین فرمول را اجرا می‌کند؛ شما فقط کلیپ‌های خوب بگیرید و بگویید چه می‌خواهید.\"},{\"t\":\"فیلمب",
"رداری با موبایل\",\"b\":\"• لنز را تمیز کنید. گوشی عمودی، 1080p یا 4K با ۳۰ فریم.\\n• نور روز از کنار یا روبه‌رو؛ فلاش خاموش؛",
" چراغ یخچال همیشه روشن.\\n• استیل مثل آینه است: با زاویه ۴۵ درجه بگیرید، لباس تیره بپوشید، اثر انگشت را پاک کنید.\\n• با د",
"و دست یا سه‌پایه، حرکت آرام. انگشت را روی صفحه نگه دارید تا فوکوس و نور قفل شود.\\n• هر شات ۵ تا ۸ ثانیه بگیرید؛ ادیتور خ",
"ودش وسط آن را برمی‌دارد.\\n• برای هر سوژه ۵ شات: باز، متوسط، نزدیک (جوش، دماسنج)، دست (باز کردن در)، آدم.\\n• صدا: جای ساک",
"ت، گوشی نزدیک دهان. اشتباه کردید، مکث کنید و دوباره بگویید.\\n• از مشتری اجازه بگیرید. شماره تلفن و پلاک نباید دیده شود.\"",
"},{\"t\":\"عکاسی محصول: ۸ عکس\",\"b\":\"۱. روبه‌رو، کامل و صاف\\n۲. زاویه ۴۵ درجه (بهترین برای اسلاید اول)\\n۳. داخل با چراغ روشن",
"، پر از محصول\\n۴. نزدیک از جوش و لبه\\n۵. دماسنج با عدد خوانا\\n۶. لولا، دستگیره، لاستیک در\\n۷. در مغازه واقعی با آدم کنار",
"ش\\n۸. شب با چراغ یخچال\\n\\nشبکه دوربین روشن، زوم دیجیتال نه، از هر زاویه ۳ عکس. کاروسل با اندازه ۴:۵.\"},{\"t\":\"کپشن و هشتگ",
"\",\"b\":\"کپشن ۴ قسمتی: خط اول کنجکاوی‌برانگیز، ۲ تا ۴ خط توضیح، مشخصات تأییدشده، یک دعوت مشخص. ادیتور کپشن را هم می‌نویسد؛",
" قبل از انتشار یک بار بخوانید و درستش کنید.\\n\\n۵ تا ۸ هشتگ دقیقاً مرتبط: #یخچال_قصابی #یخچال_ویترینی #استیل_صنعتی #تجهیز",
"ات_قصابی #تجهیزات_فست_فود #یخچال_صنعتی + هشتگ شهر. موقعیت مکانی را بزنید و با اجازه، مشتری را تگ کنید.\"},{\"t\":\"استوری رو",
"زانه\",\"b\":\"هر روز ۳ تا ۵ استوری: پشت صحنه کارگاه، نظرسنجی («نور سفید یا گرم؟»)، استیکر سؤال (جواب‌ها ایده ریلز هفته بعد)",
"، بازنشر پست جدید، تحویل امروز یا موجودی، پیام تشکر مشتری با اجازه.\\n\\nهایلایت‌ها: نمونه‌کار قصابی، پروتئینی، فست‌فود، س",
"اخت، رضایت، سؤالات، تماس.\"},{\"t\":\"بعد از انتشار\",\"b\":\"ساعت اول کنار گوشی باشید و به همه کامنت‌ها جواب بدهید. به «قیمت؟» ",
"در دایرکت با سؤال جواب بدهید («برای چه مغازه‌ای؟ چه اندازه‌ای؟») و اسم و شماره را برای فروش ثبت کنید.\\n\\nجمعه برای هر پس",
"ت بنویسید: بازدید، ارسال، ذخیره، کامنت، دایرکت قیمت، فروش.\\n• بازدید کم: قلاب ضعیف بود.\\n• بازدید خوب ولی دایرکت نه: دعو",
"ت یا مخاطب اشتباه.\\n• ذخیره و ارسال بالا: کاربردی بود؛ با زاویه جدید تکرار کنید.\\n\\nقانون ۳ پست برنده: هر ماه ۳ پستی که ",
"بیشترین دایرکت را آوردند، ماه بعد از هر کدام ۲ نسخه جدید بسازید.\"}],\"routine\":[[\"شنبه\",\"تحقیق و برنامه: دفتر سؤال‌ها، پی",
"ج‌های مشابه، انتخاب ۵ ایده از بخش ایده‌ها\"],[\"یکشنبه\",\"روز فیلمبرداری و عکاسی برای کل هفته (فهرست شات هر ایده را ببینید)",
"\"],[\"دوشنبه\",\"ساخت ۲ ریلز با ادیتور + ۱ کاروسل\"],[\"سه‌شنبه\",\"ساخت بقیه + انتشار ریلز ۱\"],[\"چهارشنبه\",\"انتشار کاروسل ۱\"],",
"[\"پنج‌شنبه\",\"انتشار ریلز ۲\"],[\"جمعه\",\"انتشار ریلز ۳ یا کاروسل ۲ + گزارش آمار هفته\"],[\"هر روز\",\"۳ تا ۵ استوری، جواب کامنت",
" و دایرکت در کمتر از ۱ ساعت، نوشتن سؤال‌های جدید\"]],\"cal\":[[21,40,1,9],[6,11,24,29],[4,14,13,34],[2,12,25,20]],\"checks\":",
"{\"publish\":[\"۳ ثانیه اول جذاب است و متن قلاب روی تصویر هست\",\"ویدیو واضح است؛ لرزش و تاریکی ندارد\",\"متن‌ها غلط املایی ندا",
"رند\",\"عددهای فنی و قیمت را مدیر تأیید کرده\",\"اجازه مشتری گرفته شده؛ شماره و پلاک دیده نمی‌شود\",\"کپشن: خط اول جذاب، دعوت،",
" ۵ تا ۸ هشتگ، موقعیت مکانی\",\"کاور ریلز انتخاب شده\",\"بعد از انتشار در استوری بازنشر شد\"],\"shoot\":[\"فهرست شات‌ها همراهم اس",
"ت\",\"گوشی شارژ و حافظه خالی دارد\",\"سه‌پایه و دستمال میکروفایبر\",\"با مشتری یا کارگاه هماهنگ شده\",\"از هر سوژه ۵ نوع شات (با",
"ز، متوسط، نزدیک، دست، آدم)\",\"۸ عکس استاندارد هر محصول\",\"فیلم‌ها را قبل از رفتن یک بار نگاه کردم\"]}};\nvar NB = window.And",
"roidBridge;\nfunction canEdit(){ try{ return !!(NB && NB.canEdit && NB.canEdit()); }catch(e){ return false; } }\nvar R = {",
" sub:'reel', clips:[], prompt:'', target:25, contact:localStorage.getItem('reel_contact')||'', plan:null, busy:'', progr",
"ess:0, done:null, err:'', note:'', guide:-1, pillar:0 };\nfunction setSub(s){ R.sub=s; render(); window.scrollTo(0,0); }\n",
"function viewContent(){\n  var subs=[['reel','🎬 ساخت ریلز'],['ideas','💡 ایده‌ها'],['plan','🗓 برنامه'],['guide','📘 راه",
"نما'],['check','☑ چک‌لیست']];\n  var h='<div class=\"subtabs\">'+subs.map(function(s){return '<button class=\"'+(R.sub===s[0",
"]?'on':'')+'\" onclick=\"setSub(\\''+s[0]+'\\')\">'+s[1]+'</button>'}).join('')+'</div>';\n  return h+({reel:viewReel,ideas:vi",
"ewIdeas,plan:viewPlanWeek,guide:viewGuide,check:viewChecks}[R.sub]||viewReel)();\n}\n\n// --- ادیتور ---\nfunction viewReel(",
"){\n  var h='';\n  if(!canEdit()) h+='<div class=\"card muted\">ساخت ویدیو فقط داخل اپ اندروید کار می‌کند. بقیه بخش‌ها (ایده",
"‌ها، برنامه، راهنما) همین‌جا هم هست.</div>';\n  h+='<div class=\"card\"><h2>۱. کلیپ‌ها را به ترتیب انتخاب کنید</h2><div cla",
"ss=\"muted\">هر شات ۵ تا ۸ ثانیه کافی است. برای هر کلیپ یکی دو کلمه بنویسید که چیست (مثلاً «جوش»، «نصب در مغازه»)؛ هوش مصن",
"وعی بهتر می‌چیند.</div>';\n  R.clips.forEach(function(c,i){\n    h+='<div class=\"clip\">'+(c.thumb?'<img src=\"'+esc(c.thumb",
")+'\" alt=\"\">':'<div class=\"noimg\">🎞</div>')+\n      '<div class=\"grow\"><div class=\"muted\">کلیپ '+fa(i+1)+' · '+fa(Math.r",
"ound(c.dur))+' ثانیه</div><input value=\"'+esc(c.label)+'\" placeholder=\"این کلیپ چیست؟\" oninput=\"R.clips['+i+'].label=thi",
"s.value;R.plan=null\"></div>'+\n      '<div class=\"cbtn\"><button class=\"btn ghost\" aria-label=\"بالا\" onclick=\"mvClip('+i+'",
",-1)\">▲</button><button class=\"btn ghost\" aria-label=\"حذف\" onclick=\"rmClip('+i+')\">✕</button></div></div>';\n  });\n  h+='",
"<button class=\"btn sec full\" onclick=\"pickClips()\"'+(canEdit()&&!R.busy?'':' disabled')+'>'+(R.clips.length?'➕ افزودن کل",
"یپ':'🎞 انتخاب کلیپ از گالری')+'</button></div>';\n  h+='<div class=\"card\"><h2>۲. بگویید چه ویدیویی می‌خواهید</h2>'+\n    ",
"'<textarea id=\"rp\" placeholder=\"مثلاً: ویدیوی نصب یخچال ویترینی در قصابی آقای رضایی در محله نارمک. اولش چراغ روشن شدن را",
" نشان بده. آخرش بگو برای قیمت دایرکت بدهند.\" oninput=\"R.prompt=this.value;R.plan=null\">'+esc(R.prompt)+'</textarea>'+\n  ",
"  '<div class=\"row\" style=\"margin-top:8px\"><label style=\"margin:0\">طول ویدیو</label><select style=\"width:auto\" onchange=",
"\"R.target=+this.value;R.plan=null\">'+[15,25,35,45,60].map(function(n){return '<option value=\"'+n+'\"'+(R.target===n?' sel",
"ected':'')+'>'+fa(n)+' ثانیه</option>'}).join('')+'</select></div>'+\n    '<label>آیدی یا شماره برای آخر ویدیو (اختیاری)<",
"/label><input value=\"'+esc(R.contact)+'\" placeholder=\"مثلاً ‎@yakhchal_am یا ۰۹۱۲…\" oninput=\"R.contact=this.value;localS",
"torage.setItem(\\'reel_contact\\',this.value)\">'+\n    '<button class=\"btn full\" onclick=\"makePlan()\"'+(R.clips.length&&!R.",
"busy?'':' disabled')+'>'+(R.busy==='plan'?'در حال فکر کردن…':'✨ ساخت نقشه با هوش مصنوعی')+'</button>'+\n    (R.err&&!R.pl",
"an?'<div class=\"err\">'+esc(R.err)+'</div>':'')+'</div>';\n  if(R.plan) h+=viewPlanCard();\n  return h;\n}\nfunction viewPlan",
"Card(){\n  var p=R.plan, h='<div class=\"card\"><h2>۳. نقشه ویدیو را ببینید و اگر خواستید عوض کنید</h2>';\n  if(p.note) h+='",
"<div class=\"muted\" style=\"margin-bottom:8px\">ℹ️ '+esc(p.note)+'</div>';\n  h+='<label>متن قلاب (۳ ثانیه اول)</label><inpu",
"t value=\"'+esc(p.hook)+'\" oninput=\"R.plan.hook=this.value\">';\n  p.segments.forEach(function(s,i){\n    var c=R.clips[s.cl",
"ip]; if(!c) return;\n    h+='<div class=\"clip\">'+(c.thumb?'<img src=\"'+esc(c.thumb)+'\" alt=\"\">':'<div class=\"noimg\">🎞</d",
"iv>')+'<div class=\"grow\"><div class=\"muted\">شات '+fa(i+1)+' · کلیپ '+fa(s.clip+1)+\n      ' · <input class=\"num\" type=\"nu",
"mber\" step=\"0.5\" min=\"1\" max=\"'+Math.floor(c.dur)+'\" value=\"'+(Math.round(s.seconds*2)/2)+'\" oninput=\"R.plan.segments['+",
"i+'].seconds=+this.value||1\"> ثانیه</div>'+\n      '<input value=\"'+esc(s.text)+'\" placeholder=\"متن روی تصویر (اختیاری)\" ",
"oninput=\"R.plan.segments['+i+'].text=this.value\"></div></div>';\n  });\n  h+='<label>دعوت آخر ویدیو</label><input value=\"'",
"+esc(p.cta)+'\" oninput=\"R.plan.cta=this.value\">'+\n    '<div class=\"row\" style=\"margin-top:10px\"><label style=\"margin:0\" ",
"class=\"grow\">صدای خود کلیپ‌ها بماند؟</label><div class=\"seg\" style=\"width:150px\"><button class=\"'+(p.keepAudio?'on done'",
":'')+'\" onclick=\"R.plan.keepAudio=true;render()\">بله</button><button class=\"'+(!p.keepAudio?'on done':'')+'\" onclick=\"R.",
"plan.keepAudio=false;render()\">بی‌صدا</button></div></div>'+\n    '<div class=\"muted\" style=\"margin-top:4px\">بی‌صدا را وق",
"تی بزنید که می‌خواهید موقع انتشار در اینستاگرام موزیک بگذارید.</div>'+\n    '<label>رنگ و نور</label><div class=\"seg\">'+[",
"['natural','طبیعی'],['bright','روشن'],['vivid','پررنگ']].map(function(l){return '<button class=\"'+(p.look===l[0]?'on don",
"e':'')+'\" onclick=\"R.plan.look=\\''+l[0]+'\\';render()\">'+l[1]+'</button>'}).join('')+'</div>'+\n    '<div class=\"muted\" st",
"yle=\"margin-top:8px\">طول تقریبی: '+fa(Math.round(planSeconds()))+' ثانیه</div>';\n  if(R.busy==='render') h+='<div class=",
"\"bar big\"><i id=\"rprog\" style=\"width:'+R.progress+'%\"></i></div><div class=\"muted\" id=\"rptxt\">در حال ساخت ویدیو… '+fa(R.",
"progress)+'٪ (صفحه را نبندید)</div><button class=\"btn sec full\" onclick=\"NB.cancelReel()\">لغو</button>';\n  else h+='<but",
"ton class=\"btn full\" onclick=\"renderReel()\"'+(canEdit()&&!R.busy?'':' disabled')+'>🎬 ساخت ویدیو</button>';\n  if(R.err&&",
"R.plan) h+='<div class=\"err\">'+esc(R.err)+'</div>';\n  h+='</div>';\n  if(R.done) h+='<div class=\"card goal\"><h2>✅ ویدیو آ",
"ماده است</h2><div class=\"muted\">'+(R.done.saved?'در گالری، پوشه «AM Reels» هم ذخیره شد. ':'')+'حجم: '+fa(R.done.mb)+' مگ",
"ابایت</div>'+\n    '<div class=\"row\" style=\"margin-top:10px\"><button class=\"btn\" onclick=\"NB.playReel()\">▶ پخش</button><b",
"utton class=\"btn\" onclick=\"NB.shareReel(true)\">📤 اینستاگرام</button><button class=\"btn sec\" onclick=\"NB.shareReel(false",
")\">ارسال…</button></div></div>';\n  h+='<div class=\"card\"><h2>کپشن پیشنهادی</h2><textarea style=\"min-height:150px\" oninpu",
"t=\"R.plan.caption=this.value\">'+esc(p.caption)+'</textarea><button class=\"btn sec full\" onclick=\"copyCaption()\">📋 کپی ک",
"پشن</button>'+\n    '<div class=\"muted\" style=\"margin-top:8px\">قبل از انتشار، عددها را با برگه فنی چک کنید و چک‌لیست انتش",
"ار را بزنید.</div></div>';\n  return h;\n}\nfunction planSeconds(){ return (R.plan?R.plan.segments.reduce(function(a,s){ret",
"urn a+(+s.seconds||0)},0):0)+2.5; }\nfunction pickClips(){ if(!canEdit()) return; R.err=''; NB.pickVideos(); }\nfunction m",
"vClip(i,d){ var j=i+d; if(j<0||j>=R.clips.length) return; var t=R.clips[i]; R.clips[i]=R.clips[j]; R.clips[j]=t; R.plan=",
"null; R.done=null; render(); }\nfunction rmClip(i){ R.clips.splice(i,1); R.plan=null; R.done=null; render(); }\nasync func",
"tion makePlan(){\n  if(!R.clips.length||R.busy) return;\n  R.busy='plan'; R.err=''; R.done=null; render();\n  try{\n    var ",
"p=await api('reel-plan',{prompt:R.prompt,target:R.target,contact:R.contact,clips:R.clips.map(function(c){return {dur:c.d",
"ur,label:c.label}})});\n    if(!p||!Array.isArray(p.segments)||!p.segments.length) throw new Error('نقشه‌ای ساخته نشد؛ دو",
"باره امتحان کنید.');\n    R.plan={hook:String(p.hook||''),cta:String(p.cta||''),caption:String(p.caption||''),look:p.look",
"||'bright',keepAudio:p.keepAudio!==false,note:p.note||'',\n      segments:p.segments.filter(function(s){return R.clips[s.",
"clip]}).map(function(s){return {clip:s.clip,seconds:+s.seconds||3,text:String(s.text||'')}})};\n  }catch(e){ R.err=e.mess",
"age||String(e); }\n  R.busy=''; render();\n}\n// برنامه‌ی دقیق برش برای اپ اندروید: از وسط هر کلیپ به اندازه‌ی ثانیه‌ی خواس",
"ته‌شده\nfunction trim(c, sec){\n  var d=Math.max(0.5,c.dur), s=Math.max(0.8,Math.min(sec,d-0.1));\n  var a=Math.max(0,(d-s)",
"/2); if(d-s>1.2) a=Math.max(0.5,a); // شروع لرزان کلیپ حذف شود\n  a=Math.min(a,Math.max(0,d-s));\n  return {startMs:Math.r",
"ound(a*1000), endMs:Math.round(Math.min(d,a+s)*1000)};\n}\nfunction nativePlan(){\n  var p=R.plan, segs=[];\n  p.segments.fo",
"rEach(function(s,i){ var c=R.clips[s.clip]; if(!c) return; var t=trim(c,+s.seconds||3);\n    segs.push({id:c.id,startMs:t",
".startMs,endMs:t.endMs,hook:i===0?p.hook:'',text:i===0&&p.hook?'':s.text,mute:!p.keepAudio}); });\n  var last=R.clips[p.s",
"egments[p.segments.length-1].clip], ed=Math.max(0.5,last.dur), es=Math.min(2.5,ed);\n  return {look:p.look,segments:segs,",
"end:{id:last.id,startMs:Math.round((ed-es)*1000),endMs:Math.round(ed*1000),cta:p.cta,contact:R.contact.trim()}};\n}\nfunct",
"ion renderReel(){\n  if(!canEdit()||!R.plan||R.busy) return;\n  R.busy='render'; R.progress=0; R.err=''; R.done=null; rend",
"er();\n  try{ NB.makeReel(JSON.stringify(nativePlan())); }catch(e){ R.busy=''; R.err=String(e.message||e); render(); }\n}\n",
"function copyCaption(){ var t=R.plan?R.plan.caption:''; if(NB&&NB.copyText){ NB.copyText(t); return; } try{ navigator.cl",
"ipboard.writeText(t).then(function(){toast('کپی شد')}); }catch(e){} }\nwindow.onNative=function(ev, json){\n  var d={}; tr",
"y{ d=JSON.parse(json); }catch(e){}\n  if(ev==='picked'){\n    var add=(d.clips||[]).filter(function(c){return c&&c.id}).ma",
"p(function(c){return {id:String(c.id),dur:+c.dur||1,thumb:/^data:image\\/jpeg;base64,[A-Za-z0-9+\\/=]+$/.test(c.thumb||'')",
"?c.thumb:'',label:''}});\n    R.clips=R.clips.concat(add).slice(0,12); R.plan=null; R.done=null;\n    if((d.asked||0)>add.",
"length) toast('بعضی فایل‌ها خوانده نشدند');\n    if(S.tab==='content') render();\n  } else if(ev==='progress'){\n    R.prog",
"ress=Math.max(0,Math.min(100,+d.p||0)); var b=$('#rprog'), t=$('#rptxt');\n    if(b) b.style.width=R.progress+'%'; if(t) ",
"t.textContent='در حال ساخت ویدیو… '+fa(R.progress)+'٪ (صفحه را نبندید)';\n  } else if(ev==='done'){\n    R.busy='';\n    if",
"(d.ok){ R.done={saved:!!d.saved,mb:+d.mb||0}; toast('ویدیو آماده شد'); }\n    else R.err='ساخت ویدیو انجام نشد: '+(d.erro",
"r||'خطای نامشخص')+'. کلیپ‌ها را دوباره انتخاب کنید یا کلیپ کمتری بگذارید.';\n    if(S.tab==='content') render();\n  }\n};\n\n",
"// --- ایده‌ها ---\nfunction viewIdeas(){\n  var P=CONTENT.pillars, h='<div class=\"subtabs small\">'+['همه'].concat(P.slice",
"(1).map(function(p){return p.t})).map(function(t,i){return '<button class=\"'+(R.pillar===i?'on':'')+'\" onclick=\"R.pillar",
"='+i+';render()\">'+esc(t)+'</button>'}).join('')+'</div>';\n  if(R.pillar){ var p=P[R.pillar]; h+='<div class=\"card goal\"",
"><b>'+esc(p.t)+'</b> · سهم از پست‌ها: '+esc(p.share)+'<div class=\"muted\">جواب به ترس مشتری: '+esc(p.why)+'</div></div>';",
" }\n  CONTENT.ideas.filter(function(x){return !R.pillar||x.p===R.pillar}).forEach(function(x){\n    h+='<div class=\"card l",
"earn\" role=\"button\" tabindex=\"0\" onclick=\"openIdea('+x.n+')\"><div class=\"row\"><b class=\"grow\">'+fa(x.n)+'. '+esc(x.t)+'<",
"/b><span class=\"chip\">'+esc(x.f)+'</span></div><div class=\"muted\" style=\"margin-top:4px\">قلاب: '+esc(x.h)+'</div></div>'",
";\n  });\n  return h;\n}\nfunction openIdea(n){\n  var x=CONTENT.ideas.find(function(i){return i.n===n}); if(!x) return; var ",
"p=CONTENT.pillars[x.p];\n  showModal('<div class=\"sheet\"><div class=\"muted\">ایده '+fa(x.n)+' · '+esc(p.t)+' · '+esc(x.f)+",
"'</div><h2 style=\"margin:6px 0 10px\">'+esc(x.t)+'</h2>'+\n    '<div class=\"sect\">قلاب پیشنهادی</div><div>'+esc(x.h)+'</di",
"v>'+\n    '<div class=\"sect\">چه شات‌هایی بگیرید</div><ol style=\"margin:4px 0;padding-right:20px\">'+p.shots.map(function(s",
"){return '<li>'+esc(s)+'</li>'}).join('')+'</ol>'+\n    '<div class=\"muted\">هر شات ۵ تا ۸ ثانیه، گوشی عمودی، چراغ یخچال ر",
"وشن.</div>'+\n    (x.f.indexOf('ریلز')>=0?'<button class=\"btn full\" onclick=\"ideaToReel('+x.n+')\">🎬 ساخت این ریلز با ادی",
"تور</button>':'<div class=\"muted\" style=\"margin-top:10px\">این ایده کاروسل یا استوری است؛ ۵ تا ۱۰ عکس با اندازه ۴:۵ بگیری",
"د (بخش راهنما ← عکاسی).</div>')+\n    '<button class=\"btn sec full\" onclick=\"closeModal()\">بستن</button></div>');\n}\nfunct",
"ion ideaToReel(n){\n  var x=CONTENT.ideas.find(function(i){return i.n===n}); closeModal();\n  R.prompt='ایده: '+x.t+'\\nقلا",
"ب: '+x.h.replace(/[«»]/g,'')+'\\n'; R.plan=null; R.sub='reel'; render(); window.scrollTo(0,0);\n  toast('ایده در ادیتور نو",
"شته شد؛ کلیپ‌ها را انتخاب کنید');\n}\n\n// --- برنامه هفته ---\nfunction viewPlanWeek(){\n  var h='<div class=\"card\"><h2>هدف ",
"هر هفته</h2><div>۳ ریلز + ۲ کاروسل + هر روز ۳ تا ۵ استوری</div><div class=\"muted\">هفته اول سخت بود؟ با ۲ ریلز و ۱ کاروسل",
" شروع کنید.</div></div>';\n  h+='<div class=\"card\"><h2>روال هفتگی</h2><table>'+CONTENT.routine.map(function(r){return '<t",
"r><td style=\"white-space:nowrap\"><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</table></div>';\n  va",
"r names=['ریلز ۱ (سه‌شنبه)','کاروسل ۱ (چهارشنبه)','ریلز ۲ (پنج‌شنبه)','جمعه'];\n  CONTENT.cal.forEach(function(w,i){\n    ",
"h+='<div class=\"card\"><h2>هفته '+fa(i+1)+'</h2>'+w.map(function(n,j){var x=CONTENT.ideas[n-1]; return '<div class=\"task\"",
" role=\"button\" tabindex=\"0\" onclick=\"openIdea('+n+')\"><div class=\"dot\">'+fa(j+1)+'</div><div class=\"grow\"><div class=\"tt",
"\">'+esc(x.t)+'</div><div class=\"tg\">'+names[j]+' · '+esc(x.f)+'</div></div></div>'}).join('')+'</div>';\n  });\n  h+='<div",
" class=\"card muted\">از هفته پنجم، ایده‌ها را خودتان از سؤال مشتری‌ها و آمار پیج انتخاب کنید (راهنما ← تحقیق).</div>';\n  ",
"return h;\n}\n\n// --- راهنما ---\nfunction viewGuide(){\n  return CONTENT.guide.map(function(g,i){ var o=R.guide===i;\n    re",
"turn '<div class=\"card'+(o?'':' learn')+'\" role=\"button\" tabindex=\"0\" onclick=\"R.guide='+(o?-1:i)+';render()\"><div class",
"=\"row\"><b class=\"grow\">'+esc(g.t)+'</b><span class=\"muted\">'+(o?'▲':'▼')+'</span></div>'+(o?'<div class=\"lesson\" style=\"",
"margin-top:8px\">'+esc(g.b)+'</div>':'')+'</div>'; }).join('');\n}\n\n// --- چک‌لیست ---\nfunction ckKey(k){ return 'ck_'+k+'",
"_'+weekStart(today()); }\nfunction viewChecks(){\n  return [['publish','قبل از انتشار هر پست'],['shoot','روز فیلمبرداری']]",
".map(function(k){\n    var st=readJSON(ckKey(k[0]),{},function(v){return v&&typeof v==='object'});\n    return '<div class",
"=\"card\"><h2>'+k[1]+'</h2>'+CONTENT.checks[k[0]].map(function(t,i){var on=!!st[i];\n      return '<div class=\"task\" role=\"",
"button\" tabindex=\"0\" onclick=\"tick(\\''+k[0]+'\\','+i+')\"><div class=\"dot'+(on?' done':'')+'\">'+(on?'✓':'')+'</div><div cl",
"ass=\"grow\">'+esc(t)+'</div></div>'}).join('')+\n      '<button class=\"btn ghost\" onclick=\"localStorage.removeItem(\\''+ckK",
"ey(k[0])+'\\');render()\">پاک کردن تیک‌ها</button></div>';\n  }).join('');\n}\nfunction tick(k,i){ var st=readJSON(ckKey(k),{",
"},function(v){return v&&typeof v==='object'}); st[i]=!st[i]; localStorage.setItem(ckKey(k),JSON.stringify(st)); render()",
"; }\n\n// ---------- مودال و رندر ----------\nfunction showModal(h){ closeModal(); var m=document.createElement('div'); m.c",
"lassName='modal'; m.id='modal'; m.innerHTML=h; m.onclick=function(e){ if(e.target===m) closeModal(); }; document.body.ap",
"pendChild(m); }\nfunction closeModal(){ var m=$('#modal'); if(m) m.remove(); }\nfunction go(t){ S.tab=t; render(); window.",
"scrollTo(0,0); }\nvar TABS_ADMIN=[['dash','📊','داشبورد'],['reports','📝','گزارش‌ها'],['learn','🎓','آموزش'],['content','",
"🎬','محتوا'],['tasks','📋','کارها'],['team','👥','تیم'],['me','⚙️','حساب']];\nvar TABS_EMP=[['today','✅','امروز'],['learn",
"','🎓','آموزش'],['content','🎬','محتوا'],['reports','📝','گزارش‌ها'],['me','⚙️','حساب']];\nvar VIEWS={dash:viewDash,repor",
"ts:viewReports,tasks:viewTasks,team:viewTeam,me:viewMe,today:viewToday,learn:viewLearn,content:viewContent};\n\n// اگر کش ",
"ذخیره‌شده خراب باشد و نمایش را بشکند، کش کنار گذاشته می‌شود (صف گزارش‌ها دست نمی‌خورد)\nasync function render(){\n  try{ a",
"wait renderView(); }\n  catch(e){\n    if(S.data && !S.owner){ S.data=null; try{ localStorage.removeItem('cache'); }catch(",
"e2){} await renderView(); }\n    else throw e;\n  }\n}\nasync function renderView(){\n  var app=$('#app');\n  if(!S.server){ a",
"pp.innerHTML=viewServer(); return; }\n  if(!S.token){\n    if(S.needsSetup===undefined){ try{ S.needsSetup=(await fetchSta",
"tus()).needsSetup }catch(e){ S.needsSetup=false } }\n    app.innerHTML=viewLogin(); return;\n  }\n  if(!S.data){ app.innerH",
"TML='<div class=\"center muted\" style=\"text-align:center\">در حال بارگذاری…</div>'; return; }\n  var tabs=isAdmin()?TABS_AD",
"MIN:TABS_EMP;\n  if(!S.tab||!tabs.some(function(t){return t[0]===S.tab})) S.tab=tabs[0][0];\n  var title=tabs.find(functio",
"n(t){return t[0]===S.tab})[2];\n  app.innerHTML=(!S.online?'<div class=\"offline\">آفلاین هستید؛ گزارش‌ها ذخیره و بعداً ارس",
"ال می‌شوند'+(pending()?' ('+fa(pending())+' در صف)':'')+'</div>'\n      :(pending()?'<div class=\"offline\">'+fa(pending())",
"+' گزارش هنوز به سرور نرسیده؛ دوباره تلاش می‌شود</div>':''))+\n    '<header><div class=\"hlogo\">'+LOGO+'</div><div style=\"",
"flex:1\"><h1>'+title+'</h1><div class=\"sub\">'+esc(me().name)+'</div></div><button class=\"pill\" onclick=\"sync()\">↻ به‌روزر",
"سانی</button></header>'+\n    '<main>'+VIEWS[S.tab]()+'</main><nav class=\"tabs\">'+tabs.map(function(t){return '<button cl",
"ass=\"'+(t[0]===S.tab?'on':'')+'\" onclick=\"go(\\''+t[0]+'\\')\"><span class=\"i\">'+t[1]+'</span>'+t[2]+'</button>'}).join('')",
"+'</nav>';\n}\nwindow.onBack=function(){ if($('#modal')){closeModal();return true} if(S.data&&S.tab){var t=(isAdmin()?TABS",
"_ADMIN:TABS_EMP)[0][0]; if(S.tab!==t){go(t);return true}} return false; };\nrender();\nif(S.token) sync(true);\nsetInterval",
"(function(){ if(S.token && !$('#modal') && S.tab!=='content') sync(true); }, 120000); // در بخش محتوا، نوشتن پرامپت با ر",
"ندر دوباره قطع نشود\ndocument.addEventListener('keydown',function(e){ var t=e.target; if((e.key==='Enter'||e.key===' ') &",
"& t && t.getAttribute && t.getAttribute('role')==='button'){ e.preventDefault(); t.click(); } });\nwindow.addEventListene",
"r('storage',function(e){ if(e.key==='outbox'){ S.outbox=loadOutbox(); if(S.token) render(); } });\ndocument.addEventListe",
"ner('visibilitychange',function(){ if(!document.hidden && S.token) sync(true); });\n</script>\n</body>\n</html>\n"
].join('');

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, username TEXT UNIQUE NOT NULL, pass TEXT NOT NULL, salt TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'employee', areas TEXT DEFAULT '', active INTEGER DEFAULT 1, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS areas (id TEXT PRIMARY KEY, name TEXT NOT NULL, sort INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY, area TEXT, kind TEXT, title TEXT, target TEXT, assignee TEXT DEFAULT '', active INTEGER DEFAULT 1, sort INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS reports (id TEXT PRIMARY KEY, user_id TEXT, task_id TEXT, task_title TEXT, area TEXT, date TEXT, status TEXT, value TEXT, note TEXT, admin_comment TEXT DEFAULT '', updated_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS rep_date ON reports(date)`,
  `CREATE TABLE IF NOT EXISTS lessons (id TEXT PRIMARY KEY, area TEXT DEFAULT '', topic TEXT DEFAULT 'sales', title TEXT, body TEXT, exercise TEXT, metric TEXT DEFAULT '', sort INTEGER DEFAULT 0, active INTEGER DEFAULT 1)`,
  `CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)`,
  `CREATE TABLE IF NOT EXISTS ai_usage (user_id TEXT, date TEXT, n INTEGER DEFAULT 0, PRIMARY KEY (user_id, date))`,
];

// درس‌های آموزش روزانه (از lessons.json). گزارش تمرین هر درس در جدول reports با task_id همان شناسه درس (L-…) ثبت می‌شود.
const LESSONS = JSON.parse([
"[{\"id\":\"L-01\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"فروش یعنی کمک به تصمیم مشتری\",\"body\":\"مشتری از ما «محصول» نمی‌خرد؛ راه‌",
"حل مشکلش را می‌خرد. قصاب یخچالی می‌خواهد که گوشتش رنگ نبازد، کافه‌دار دستگاهی می‌خواهد که در شلوغی کم نیاورد، و خریدار ا",
"سپرسوساز خانگی می‌خواهد صبح‌ها قهوه‌ی خوب با کمترین دردسر بخورد.\\n\\nقانون ۷۰/۳۰: در هر گفتگوی فروش، ۷۰٪ وقت مشتری حرف بز",
"ند و ۳۰٪ شما. هر چه مشتری بیشتر حرف بزند، بهتر می‌فهمید چه چیزی را باید پیشنهاد کنید.\\n\\nسه هدف هر گفتگو:\\n• بفهمید مشتر",
"ی واقعاً چه مشکلی دارد.\\n• نشان دهید محصول ما همان مشکل را حل می‌کند.\\n• قدم بعدی را مشخص کنید: خرید، ارسال پیش‌فاکتور، ",
"بازدید یا تماس بعدی.\\n\\nاشتباه رایج: تا مشتری سلام کرد، قیمت و مشخصات فنی را ردیف کنیم. اول بپرسید، بعد پیشنهاد بدهید.\",",
"\"exercise\":\"امروز در ۳ گفتگو با مشتری (تلفنی، حضوری یا دایرکت)، قبل از گفتن قیمت حداقل ۳ سؤال بپرسید. برای هر مشتری در گ",
"زارش بنویسید که در واقع دنبال حل چه مشکلی بود.\",\"metric\":\"تعداد گفتگوهایی که قبل از قیمت ۳ سؤال پرسیدید\"},{\"id\":\"L-02\",\"",
"area\":\"\",\"topic\":\"marketing\",\"title\":\"استوری‌ای که فروش می‌آورد\",\"body\":\"استوری مهم‌ترین ابزار فروش روزانه در اینستاگرام",
" است، چون کسانی آن را می‌بینند که از قبل ما را دنبال می‌کنند و گرم‌ترند.\\n\\nفرمول یک سری استوری فروش‌ساز (۳ تا ۵ استوری)",
":\\n• قلاب: فریم اول باید در یک ثانیه توجه را بگیرد، مثل «این اشتباه، قهوه‌تان را تلخ می‌کند».\\n• محصول در حال استفاده: و",
"یدیوی کوتاه از کار کردن دستگاه، نه فقط عکس کاتالوگی.\\n• اعتماد: عکس یا پیام رضایت یک مشتری واقعی یا ارسال یک سفارش.\\n• د",
"عوت به اقدام: استیکر نظرسنجی، سؤال یا «برای مشاوره دایرکت بدهید».\\n\\nنکته‌ها: متن کوتاه و درشت باشد، صدای واقعی و چهره‌ی",
" آدم اعتماد می‌سازد، و هر روز حداقل یک استوری تعاملی (نظرسنجی یا سؤال) بگذارید.\",\"exercise\":\"امروز یک سری ۳ استوری با هم",
"ین فرمول بسازید و منتشر کنید: قلاب، محصول در حال استفاده، و دعوت به اقدام. در گزارش تعداد بازدید و تعداد دایرکت یا پاسخ‌",
"هایی را که گرفتید بنویسید. اگر کارتان اینستاگرام نیست، متن همین ۳ استوری را بنویسید و برای مدیر بفرستید.\",\"metric\":\"تعدا",
"د دایرکت یا پاسخ از استوری‌ها\"},{\"id\":\"L-03\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"سؤال‌های درست (نیازسنجی)\",\"body\":\"فروشند",
"ه‌ی خوب بیشتر می‌پرسد تا اینکه توضیح بدهد. سؤال باز (که جوابش بله یا نه نیست) مشتری را به حرف می‌آورد.\\n\\nشش سؤال طلایی:",
"\\n• برای چه کاری می‌خواهید؟ (کاربرد)\\n• کجا قرار است استفاده شود و چقدر جا دارید؟ (شرایط)\\n• الان از چه چیزی استفاده می‌",
"کنید و چه مشکلی دارد؟ (درد)\\n• چه زمانی لازمش دارید؟ (فوریت)\\n• بودجه‌تان حدوداً در چه محدوده‌ای است؟ (توان خرید)\\n• چه ",
"کسی تصمیم نهایی را می‌گیرد؟ (تصمیم‌گیرنده)\\n\\nبعد از جواب‌ها، حرف مشتری را خلاصه کنید: «پس شما دستگاهی می‌خواهید که …، د",
"رست فهمیدم؟». این جمله اعتماد می‌سازد و جلوی پیشنهاد اشتباه را می‌گیرد.\",\"exercise\":\"شش سؤال طلایی را مخصوص محصول حوزه‌ی",
" خودتان بازنویسی کنید. بعد آن‌ها را امروز با حداقل ۳ مشتری امتحان کنید و در گزارش بنویسید کدام سؤال بیشترین اطلاعات را د",
"اد.\",\"metric\":\"تعداد مشتری که نیازسنجی کامل شد\"},{\"id\":\"L-04\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"جواب دادن به «گرونه»\",\"",
"body\":\"«گرونه» معمولاً یعنی «هنوز ارزشش را نفهمیده‌ام»، نه «نمی‌خرم».\\n\\nچهار قدم:\\n• تأیید کنید، بحث نکنید: «حق دارید، ",
"خرید مهمی است.»\\n• بپرسید: «نسبت به چه چیزی گران به نظر می‌رسد؟» شاید با یک دستگاه بی‌کیفیت یا بدون گارانتی مقایسه کرده.",
"\\n• ارزش را باز کنید: گارانتی و خدمات پس از فروش، مصرف برق کمتر، دوام، نصب و تحویل، مشاوره‌ی رایگان.\\n• هزینه را خرد کنی",
"د: «اگر این یخچال ۵ سال کار کند، روزی کمتر از یک … برایتان هزینه دارد.»\\n\\nاگر واقعاً بودجه کم است، تخفیف ندهید؛ گزینه‌ی",
" دیگری پیشنهاد کنید (مدل ساده‌تر، پرداخت مرحله‌ای اگر مدیر اجازه می‌دهد).\\n\\nهرگز اول کار تخفیف پیشنهاد ندهید؛ تخفیف زود",
"هنگام یعنی «قیمت ما واقعی نیست».\",\"exercise\":\"سه دلیل قوی بنویسید که چرا محصول اصلی حوزه‌ی شما ارزش قیمتش را دارد. امروز",
" این جواب را در حداقل ۲ گفتگوی واقعی به کار ببرید، یا اگر مشتری اعتراض قیمت نداشت، با یک هم‌تیمی تمرین کنید. نتیجه را بن",
"ویسید.\",\"metric\":\"تعداد گفتگوهایی که اعتراض قیمت را جواب دادید\"},{\"id\":\"L-05\",\"area\":\"\",\"topic\":\"marketing\",\"title\":\"قلا",
"ب ۳ ثانیه‌ی اول ریلز\",\"body\":\"بیشتر بینندگان در ۳ ثانیه‌ی اول تصمیم می‌گیرند ریلز را ببینند یا رد کنند. قلاب، جمله یا تص",
"ویر اولی است که آن‌ها را نگه می‌دارد.\\n\\nپنج نوع قلاب امتحان‌شده:\\n• سؤال: «چرا قهوه‌ی خانگی‌تان مثل کافه نمی‌شود؟»\\n• ا",
"شتباه رایج: «این کار را با یخچال مغازه‌تان نکنید!»\\n• عدد: «۳ چیزی که قبل از خرید اسپرسوساز باید بدانید»\\n• قبل و بعد: م",
"غازه قبل و بعد از نصب ویترین جدید.\\n• نتیجه‌ی جذاب اول: نمایش کرمای عالی اسپرسو در همان ثانیه‌ی اول.\\n\\nریلز خوب: زیر ۳۰",
" ثانیه، متن روی تصویر، یک پیام اصلی، و در آخر دعوت به اقدام («برای مشاوره دایرکت بدهید»).\",\"exercise\":\"برای محصولات حوزه",
"‌ی خودتان ۵ قلاب بنویسید (از هر نوع یکی). بهترینش را انتخاب کنید و یک ریلز کوتاه یا حداقل ویدیوی خامش را با موبایل ضبط ک",
"نید و برای مدیر بفرستید.\",\"metric\":\"تعداد قلاب نوشته‌شده\"},{\"id\":\"L-06\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"پیگیری که فرو",
"ش می‌سازد\",\"body\":\"بیشتر فروش‌ها در پیگیری دوم تا پنجم بسته می‌شوند، اما بیشتر فروشنده‌ها بعد از یک بار پیگیری رها می‌کن",
"ند.\\n\\nبرنامه‌ی پیگیری ۱-۳-۷:\\n• روز ۱: تشکر و ارسال چیزی که قول داده بودید (پیش‌فاکتور، کاتالوگ، عکس).\\n• روز ۳: یک اطل",
"اعات تازه و مفید (ویدیوی نصب، نظر یک مشتری، مقایسه‌ی دو مدل).\\n• روز ۷: سؤال مستقیم و محترمانه: «تصمیم‌تان به کجا رسید؟ ",
"سؤالی مانده که جواب بدهم؟»\\n\\nهر پیگیری باید ارزشی اضافه کند. جمله‌ی «خبری نشد؟» به‌تنهایی مشتری را خسته می‌کند.\\nاگر مش",
"تری نخرید، دلیلش را مؤدبانه بپرسید و بنویسید؛ این اطلاعات برای کل تیم طلاست.\",\"exercise\":\"فهرست همه‌ی پیش‌فاکتورها، دایر",
"کت‌ها یا مشتریانی را که در ۷ روز گذشته قیمت گرفتند و نخریدند درآورید. امروز برای حداقل ۵ نفر پیگیری ارزشمند بفرستید (نه ",
"فقط «خبری نشد؟»). در گزارش بنویسید چند نفر جواب دادند و دلیل نخریدن‌ها چه بود.\",\"metric\":\"تعداد پیگیری ارسال‌شده\"},{\"id\"",
":\"L-07\",\"area\":\"\",\"topic\":\"marketing\",\"title\":\"نمایش رضایت مشتری (اعتماد)\",\"body\":\"مردم به حرف مشتری‌های دیگر بیشتر از ح",
"رف فروشنده اعتماد می‌کنند. یک پیام رضایت واقعی می‌تواند از ده پست تبلیغاتی مؤثرتر باشد.\\n\\nچطور جمع کنیم:\\n• ۲ تا ۳ روز ",
"بعد از تحویل، تماس یا پیام بدهید: «از دستگاه راضی هستید؟»\\n• اگر راضی بود، بخواهید یک ویس کوتاه، عکس یا دو خط متن بفرستد",
".\\n• برای انتشار حتماً اجازه بگیرید و اطلاعات شخصی (شماره، آدرس) را بپوشانید.\\n\\nکجا استفاده کنیم: هایلایت «رضایت مشتری»",
" در اینستاگرام، استوری هفتگی، و ارسال برای مشتری مردد در واتساپ («این نظر یکی از قصابی‌هایی است که ماه پیش برایش نصب کرد",
"یم»).\",\"exercise\":\"امروز با حداقل ۵ خریدار قبلی تماس بگیرید یا پیام بدهید، رضایتشان را بپرسید و از راضی‌ها نظر یا عکس بخ",
"واهید. هدف: حداقل ۲ رضایت جدید جمع کنید.\",\"metric\":\"تعداد رضایت جمع‌شده\"},{\"id\":\"L-08\",\"area\":\"\",\"topic\":\"sales\",\"title\"",
":\"درخواست خرید (بستن فروش)\",\"body\":\"خیلی از فروش‌ها فقط به این دلیل انجام نمی‌شوند که فروشنده هیچ‌وقت درخواست خرید نکرد.",
"\\n\\nنشانه‌های آمادگی خرید: سؤال درباره‌ی زمان تحویل، نحوه‌ی پرداخت، گارانتی یا نصب.\\n\\nسه روش بستن:\\n• پیشنهاد دوگزینه‌ا",
"ی: «مدل استیل را می‌خواهید یا سفید؟ تحویل شنبه باشد یا یکشنبه؟»\\n• خلاصه و پیشنهاد: «پس دستگاهی با … و … می‌خواهید؛ همین",
" مدل دقیقاً همین است. ثبت کنم؟»\\n• فرض خرید: «برای ارسال، آدرس و ساعت مناسب را بفرمایید.»\\n\\nبعد از پرسیدن سؤال بستن، سا",
"کت بمانید و منتظر جواب باشید. اگر «نه» شنیدید، بپرسید چه چیزی مانع است.\",\"exercise\":\"امروز در هر گفتگویی که نشانه‌ی خرید",
" دیدید، حداقل یک بار سؤال بستن بپرسید (هدف: ۳ بار). نتیجه‌ی هر کدام را بنویسید: خرید، قرار بعدی، یا دلیل «نه».\",\"metric\"",
":\"تعداد سؤال بستن پرسیده‌شده\"},{\"id\":\"L-09\",\"area\":\"\",\"topic\":\"marketing\",\"title\":\"عکس محصول با موبایل\",\"body\":\"عکس خوب،",
" اولین دلیل توقف روی پست و اعتماد به فروشنده است. با یک موبایل معمولی هم می‌شود عکس حرفه‌ای گرفت.\\n\\nچک‌لیست ۵ عکس:\\n• ن",
"ور: کنار پنجره و نور روز، بدون فلاش. پشت به منبع نور نایستید.\\n• پس‌زمینه: ساده و مرتب. وسایل اضافه را از کادر بیرون کنی",
"د.\\n• زاویه‌ها: روبه‌رو، سه‌رخ (۴۵ درجه)، و از نزدیک برای جزئیات (صفحه‌ی دما، دسته‌ی پرتافیلتر، جنس استیل).\\n• در حال اس",
"تفاده: دستگاه روشن، قهوه در حال ریختن، یخچال پر از جنس.\\n• تمیزی: لنز موبایل را پاک کنید و دستگاه بدون اثر انگشت باشد.\\n",
"\\nعکس‌ها را عمودی هم بگیرید تا برای استوری مناسب باشند.\",\"exercise\":\"از ۲ محصول حوزه‌ی خودتان طبق چک‌لیست ۱۰ عکس بگیرید ",
"و ۳ عکس بهتر را برای مدیر بفرستید.\",\"metric\":\"تعداد عکس گرفته‌شده\"},{\"id\":\"L-10\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"تماس",
" تلفنی اول (متن ۳۰ ثانیه‌ای)\",\"body\":\"در تماس سرد، ۳۰ ثانیه‌ی اول تعیین می‌کند که مشتری گوش می‌دهد یا قطع می‌کند.\\n\\nساخ",
"تار متن:\\n• معرفی کوتاه: «سلام، … هستم از مجموعه‌ی …»\\n• دلیل تماس، مرتبط با او: «با فروشگاه‌های پروتئینی منطقه کار می‌ک",
"نیم که مشکل افت دمای یخچال در تابستان دارند.»\\n• یک سؤال: «یخچال فعلی‌تان تابستان‌ها خوب جواب می‌دهد؟»\\n• اجازه برای ادا",
"مه: «اگر اجازه بدهید، دو دقیقه توضیح بدهم یا کاتالوگ را در واتساپ بفرستم.»\\n\\nدر این تماس قصد فروش ندارید؛ هدف گرفتن قدم",
" بعدی است: ارسال کاتالوگ، قرار بازدید یا تماس بعدی.\\nبهترین ساعت‌ها برای مغازه‌ها معمولاً ساعت‌های خلوت است، نه ظهر و عص",
"ر شلوغ.\",\"exercise\":\"متن ۳۰ ثانیه‌ای خودتان را بنویسید. امروز با همین متن حداقل ۱۰ تماس بگیرید و در گزارش بنویسید چند نف",
"ر قدم بعدی را پذیرفتند (کاتالوگ، قرار یا تماس بعدی).\",\"metric\":\"تعداد تماس\"},{\"id\":\"L-11\",\"area\":\"\",\"topic\":\"marketing\",",
"\"title\":\"تقویم محتوای هفتگی\",\"body\":\"اگر هر روز فکر کنیم «امروز چه پستی بگذاریم؟»، محتوا نامنظم و ضعیف می‌شود. با یک برن",
"امه‌ی هفتگی، کیفیت و نظم بالا می‌رود.\\n\\nسه ستون محتوا:\\n• آموزشی: نکته‌ی نگهداری، مقایسه‌ی مدل‌ها، جواب سؤال‌های رایج.\\",
"n• محصول: معرفی، موجودی جدید، پیشنهاد ویژه.\\n• اعتماد: نصب‌ها و ارسال‌ها، رضایت مشتری، پشت صحنه‌ی کار.\\n\\nنمونه‌ی برنامه",
": شنبه آموزش، دوشنبه محصول، چهارشنبه اعتماد؛ و هر روز ۳ استوری.\\nیک روز در هفته (مثلاً پنج‌شنبه) را برای ضبط و عکاسی همه",
"‌ی محتوای هفته‌ی بعد بگذارید.\",\"exercise\":\"تقویم محتوای ۷ روز آینده را بنویسید: هر روز چه پست یا استوری‌ای، در کدام ستون",
"، و با چه قلابی. برای مدیر بفرستید.\",\"metric\":\"تعداد محتوای برنامه‌ریزی‌شده\"},{\"id\":\"L-12\",\"area\":\"\",\"topic\":\"sales\",\"ti",
"tle\":\"پیام حرفه‌ای در واتساپ و دایرکت\",\"body\":\"در پیام نوشتاری، سرعت و وضوح فروش می‌آورد. مشتری‌ای که یک ساعت بی‌جواب بم",
"اند، از رقیب می‌خرد.\\n\\nساختار جواب خوب:\\n• سلام با اسم مشتری (اگر داریم).\\n• جواب مستقیم به سؤالش؛ اگر قیمت پرسید، قیمت",
" را بگویید. پنهان کردن قیمت بی‌اعتمادی می‌سازد.\\n• یک عکس یا ویدیوی کوتاه، یا یک ویس ۲۰ ثانیه‌ای برای توضیح.\\n• یک سؤال ",
"برای ادامه: «برای خانه می‌خواهید یا محل کار؟»\\n\\nاز پیام‌های طولانی و پشت‌سرهم پرهیز کنید. جواب‌های پرتکرار را به‌صورت م",
"تن آماده ذخیره کنید، ولی قبل از ارسال آن‌ها را برای همان مشتری شخصی کنید.\",\"exercise\":\"سه سؤالی را که مشتری‌ها بیشتر از ",
"همه می‌پرسند پیدا کنید و برایشان متن آماده با همین ساختار بنویسید. امروز از آن‌ها استفاده کنید و متن‌ها را برای مدیر بفر",
"ستید.\",\"metric\":\"تعداد پیامی که با متن جدید جواب دادید\"},{\"id\":\"L-13\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"درخواست معرفی م",
"شتری\",\"body\":\"مشتری راضی بهترین بازاریاب ماست. مشتری معرفی‌شده راحت‌تر اعتماد می‌کند و کمتر چانه می‌زند.\\n\\nبهترین زمان ",
"درخواست: وقتی مشتری رضایتش را گفته (بعد از نصب موفق، بعد از اولین هفته‌ی استفاده).\\n\\nمتن نمونه: «خوشحالم که راضی هستید.",
" اگر در اطرافتان کسی هست که مغازه یا کافه دارد و ممکن است به … نیاز داشته باشد، خوشحال می‌شویم معرفی کنید. ما هم برای تش",
"کر …»\\n\\nبا یک هدیه یا امتیاز کوچک تشکر کنید (اگر مدیر تأیید کرد): دان قهوه‌ی هدیه، سرویس رایگان یا تخفیف خرید بعدی.\",\"e",
"xercise\":\"با ۵ خریدار قبلی تماس بگیرید، رضایتشان را بپرسید و از راضی‌ها معرفی بخواهید. تعداد معرفی‌های گرفته‌شده را گزار",
"ش کنید.\",\"metric\":\"تعداد معرفی گرفته‌شده\"},{\"id\":\"L-14\",\"area\":\"\",\"topic\":\"marketing\",\"title\":\"کپشن و دعوت به اقدام\",\"bo",
"dy\":\"کپشن خوب بیننده را از «دیدن» به «پیام دادن» می‌برد.\\n\\nساختار ساده (AIDA):\\n• توجه: خط اول کوتاه و کنجکاوکننده، چون",
" فقط همان دیده می‌شود.\\n• علاقه: مشکل مخاطب را بگویید.\\n• خواستن: نشان دهید محصول چطور زندگی یا کسب‌وکارش را بهتر می‌کند",
".\\n• اقدام: دقیقاً بگویید چه کار کند: «کلمه‌ی \\\"قیمت\\\" را دایرکت کنید تا مشخصات کامل را بفرستیم».\\n\\nدر هر پست فقط یک دع",
"وت به اقدام بگذارید. «برای اطلاعات بیشتر تماس بگیرید» کلی است؛ کار مشخص و آسان بخواهید.\",\"exercise\":\"کپشن ۳ پست آخر پیج ",
"یا ۳ پیام تبلیغاتی آخرتان را با ساختار AIDA بازنویسی کنید و برای مدیر بفرستید.\",\"metric\":\"تعداد کپشن بازنویسی‌شده\"},{\"id",
"\":\"L-15\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"فروش مکمل (فروش بیشتر به هر مشتری)\",\"body\":\"آسان‌ترین فروش، فروش به کسی است ",
"که همین الان از ما خرید کرده.\\n\\nنمونه‌ها:\\n• اسپرسوساز: دان قهوه، آسیاب، تمپر، پارچ شیر، قرص رسوب‌زدا.\\n• یخچال صنعتی: ",
"نصب، بیمه یا گارانتی تمدیدی، یخچال یا فریزر دوم.\\n• کافه: اشتراک ماهانه‌ی دان، سرویس دوره‌ای دستگاه، آموزش باریستا.\\n\\nق",
"انون: پیشنهاد باید به نفع مشتری باشد و به خریدش ربط داشته باشد. بگویید چرا: «با دان تازه‌رست، همین دستگاه کرمای خیلی بهت",
"ری می‌دهد.»\\nزمان مناسب: لحظه‌ی خرید، و دوباره ۲ تا ۴ هفته بعد.\",\"exercise\":\"برای هر محصول اصلی حوزه‌ی خودتان ۳ کالا یا ",
"خدمت مکمل فهرست کنید. امروز به هر خریدار یا مشتری جدی حداقل یک پیشنهاد مکمل بدهید و نتیجه را گزارش کنید.\",\"metric\":\"تعدا",
"د پیشنهاد مکمل\"},{\"id\":\"L-16\",\"area\":\"\",\"topic\":\"marketing\",\"title\":\"بازاریابی محلی و حضوری\",\"body\":\"برای یخچال صنعتی و ",
"تجهیزات کافه، مشتری‌های زیادی در همان محله‌ها هستند و هنوز ما را نمی‌شناسند.\\n\\nقدم‌ها:\\n• نقشه بکشید: روی نقشه (نشان یا",
" گوگل‌مپ) قصابی‌ها، پروتئینی‌ها، سوپرمارکت‌ها، رستوران‌ها و کافه‌های یک منطقه را پیدا کنید.\\n• فهرست بسازید: نام، شماره،",
" آدرس و نوع کسب‌وکار.\\n• بازدید کوتاه: کارت ویزیت و کاتالوگ بدهید و یک سؤال بپرسید («یخچال فعلی‌تان مشکلی ندارد؟»).\\n• پ",
"یگیری: همان روز پیام واتساپ با کاتالوگ بفرستید.\\n\\nمطمئن شوید کسب‌وکار ما در نقشه‌ها با عکس، شماره و ساعت کاری ثبت شده؛ ",
"خیلی‌ها از همان‌جا پیدا می‌کنند.\",\"exercise\":\"از روی نقشه، فهرست ۲۰ کسب‌وکار بالقوه در یک منطقه را با نام و شماره تهیه ک",
"نید و برای مدیر بفرستید. اگر وقت شد، با ۵ تای اول تماس بگیرید.\",\"metric\":\"تعداد کسب‌وکار فهرست‌شده\"},{\"id\":\"L-17\",\"area\"",
":\"\",\"topic\":\"sales\",\"title\":\"برخورد با مشتری ناراضی\",\"body\":\"مشتری ناراضی‌ای که خوب جوابش را بدهیم، اغلب وفادارتر از قبل",
" می‌شود. مشتری ناراضی‌ای که رها شود، به ده نفر دیگر می‌گوید.\\n\\nروش چهارمرحله‌ای:\\n• گوش دادن کامل، بدون قطع کردن حرف و ",
"بدون دفاع کردن.\\n• عذرخواهی بابت ناراحتی‌اش، حتی اگر تقصیر ما نیست: «متأسفم که این مشکل برایتان پیش آمد.»\\n• حل مشکل با ",
"زمان مشخص: «تا فردا ساعت ۱۲ تکنسین تماس می‌گیرد.» و حتماً به قولتان عمل کنید.\\n• تشکر و پیگیری: بعد از حل، تماس بگیرید و",
" مطمئن شوید راضی است.\\n\\nهرگز در جواب شکایت، با مشتری بحث نکنید یا کامنت منفی را پاک نکنید؛ محترمانه و عمومی جواب بدهید ",
"و ادامه را خصوصی پیگیری کنید.\",\"exercise\":\"آخرین شکایت یا مشکل مشتری را که با آن روبه‌رو شدید مرور کنید و بنویسید با این",
" روش چطور می‌شد بهتر برخورد کرد. بررسی کنید آیا شکایت بازی هست که امروز باید پیگیری شود.\",\"metric\":\"تعداد شکایت بررسی یا",
" پیگیری‌شده\"},{\"id\":\"L-18\",\"area\":\"\",\"topic\":\"marketing\",\"title\":\"خواندن آمار پیج\",\"body\":\"آمار می‌گوید چه چیزی کار می‌ک",
"ند تا همان را بیشتر بسازیم.\\n\\nعددهای مهم:\\n• دسترسی (Reach): چند نفر محتوا را دیدند.\\n• ذخیره و اشتراک‌گذاری: نشانه‌ی م",
"حتوای ارزشمند. این‌ها از لایک مهم‌ترند.\\n• بازدید پروفایل و کلیک لینک: علاقه‌ی جدی.\\n• دایرکت‌ها: نزدیک‌ترین عدد به فروش",
".\\n\\nهر هفته از خود بپرسید: کدام ۳ پست بهترین بودند و چه چیز مشترکی داشتند (موضوع، قلاب، ساعت انتشار، نوع ویدیو)؟ همان ا",
"لگو را تکرار کنید.\",\"exercise\":\"از بخش آمار (Insights)، ۳ پست یا ریلز برتر ماه گذشته را پیدا کنید و بنویسید چرا بهتر بود",
"ند و هفته‌ی بعد چه چیزی را تکرار می‌کنیم. اگر به پیج دسترسی ندارید، همین کار را با پیام‌هایی که بیشترین مشتری را آوردند ",
"انجام دهید.\",\"metric\":\"تعداد دایرکت ماه گذشته\"},{\"id\":\"L-19\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"ثبت اطلاعات مشتری\",\"body",
"\":\"مشتری‌ای که اطلاعاتش ثبت نشده، فراموش می‌شود. فروش‌های بزرگ از پیگیری منظم یک فهرست ساده بیرون می‌آیند.\\n\\nبرای هر مش",
"تری بالقوه این‌ها را ثبت کنید:\\n• نام و شماره، نوع کسب‌وکار یا کاربرد.\\n• چه چیزی خواست و چه قیمتی گرفت.\\n• مرحله: تماس ",
"اول، پیش‌فاکتور، مذاکره، خرید، از دست رفت.\\n• قدم بعدی و تاریخش: «پنج‌شنبه تماس، ویدیوی نصب بفرستم.»\\n\\nیک جدول ساده در ",
"گوشی یا دفتر هم کافی است؛ مهم این است که هر روز صبح ببینید امروز با چه کسانی باید تماس بگیرید.\",\"exercise\":\"فهرست حداقل ",
"۱۵ مشتری بالقوه‌ی فعلی‌تان را با همین ستون‌ها بسازید یا به‌روز کنید و برای هر کدام تاریخ قدم بعدی بگذارید.\",\"metric\":\"تع",
"داد مشتری ثبت‌شده\"},{\"id\":\"L-20\",\"area\":\"\",\"topic\":\"sales\",\"title\":\"شناخت رقبا\",\"body\":\"مشتری قبل از خرید ما را با رقبا ",
"مقایسه می‌کند؛ پس ما باید زودتر از او این مقایسه را بلد باشیم.\\n\\nدرباره‌ی هر رقیب این‌ها را بدانید:\\n• قیمت مدل‌های پرف",
"روش.\\n• گارانتی و خدمات پس از فروش.\\n• زمان و نحوه‌ی تحویل و نصب.\\n• اینستاگرام: چه محتوایی می‌گذارد و مشتری‌ها در کامنت",
"‌ها از چه گله دارند.\\n\\nبعد سه برتری واقعی خودمان را پیدا کنید و در فروش بگویید. هرگز از رقیب بدگویی نکنید؛ فقط برتری‌ها",
"ی خودمان را روشن و با مثال بگویید.\",\"exercise\":\"۳ رقیب حوزه‌ی خودتان را بررسی کنید (پیج، سایت یا تماس به‌عنوان مشتری) و ",
"جدول مقایسه‌ی قیمت، گارانتی و تحویل بسازید. ۳ برتری ما را بنویسید و برای مدیر بفرستید.\",\"metric\":\"تعداد رقیب بررسی‌شده\"}",
",{\"id\":\"L-21\",\"area\":\"fridge\",\"topic\":\"sales\",\"title\":\"نیازسنجی یخچال صنعتی\",\"body\":\"یخچال اشتباه یعنی مشتری ناراضی و بر",
"گشت کالا. قبل از قیمت دادن، این‌ها را بپرسید:\\n\\n• چه چیزی داخلش نگه‌داری می‌شود؟ گوشت، لبنیات، نوشیدنی یا سبزی؛ هر کدام",
" دمای متفاوتی می‌خواهد.\\n• نمایشی (ویترین) است یا انباری؟\\n• ابعاد و جای نصب: عرض، عمق، ارتفاع، و فاصله تا دیوار برای ته",
"ویه‌ی موتور.\\n• درب شیشه‌ای یا استیل؟ کشویی یا لولایی؟\\n• نوع موتور و مصرف برق؛ برق تک‌فاز است یا سه‌فاز؟\\n• تعداد دفعات",
" باز و بسته شدن درب در روز (مغازه‌ی شلوغ موتور قوی‌تر می‌خواهد).\\n• مشکل یخچال فعلی چیست؟\\n\\nبا این اطلاعات، دو گزینه پی",
"شنهاد دهید: یکی اقتصادی و یکی بهتر، با توضیح تفاوتشان.\",\"exercise\":\"یک چک‌لیست نیازسنجی یک‌صفحه‌ای برای یخچال صنعتی بساز",
"ید و امروز با حداقل ۳ مشتری از آن استفاده کنید.\",\"metric\":\"تعداد مشتری نیازسنجی‌شده\"},{\"id\":\"L-22\",\"area\":\"espresso\",\"to",
"pic\":\"sales\",\"title\":\"توضیح اسپرسوساز به زبان ساده\",\"body\":\"بیشتر خریداران خانگی اصطلاحات فنی را نمی‌فهمند. کار ما ترجمه",
"‌ی فنی به نتیجه است.\\n\\nترجمه‌ها:\\n• فشار پمپ (بار): ۱۵ تا ۲۰ بار برای خانه کافی است؛ مهم ثبات فشار است، نه عدد بزرگ‌تر.",
"\\n• بویلر در برابر ترموبلاک: بویلر دمای پایدارتری دارد؛ ترموبلاک سریع‌تر گرم می‌شود.\\n• نازل بخار: برای لاته و کاپوچینو ",
"لازم است.\\n• آسیاب داخلی: راحت‌تر است، ولی آسیاب جدا معمولاً قهوه‌ی بهتری می‌دهد.\\n\\nسه سؤال برای پیشنهاد مدل:\\n• بیشتر ",
"اسپرسو می‌خورید یا نوشیدنی شیری؟\\n• روزی چند فنجان؟\\n• قهوه را آسیاب‌شده می‌خرید یا دان؟\",\"exercise\":\"برای ۳ مدل پرفروش ",
"یک جدول مقایسه به زبان ساده بنویسید (برای چه کسی مناسب است، مزیت اصلی، قیمت). آن را به شکل یک استوری یا پیام آماده برای ",
"مشتری‌ها دربیاورید و برای مدیر بفرستید.\",\"metric\":\"تعداد مدل مقایسه‌شده\"},{\"id\":\"L-23\",\"area\":\"cafe\",\"topic\":\"sales\",\"ti",
"tle\":\"دان قهوه: تازگی و تاریخ رست\",\"body\":\"تازگی مهم‌ترین دلیل برتری دان ما برای کافه‌هاست و باید بتوانیم آن را ساده توض",
"یح دهیم.\\n\\nنکته‌ها:\\n• دان رست‌شده چند روز اول گاز آزاد می‌کند؛ برای اسپرسو معمولاً بعد از چند روز استراحت بهترین طعم ر",
"ا دارد.\\n• تا حدود یک ماه بعد از رست بهترین دوره‌ی مصرف است؛ بعد از آن عطر کم می‌شود.\\n• نگه‌داری: بسته‌ی دریچه‌دار، دور",
" از نور، گرما و رطوبت. دان را در یخچال نگه ندارند.\\n• ترکیب عربیکا و روبوستا: عربیکا بیشتر عطر و ترشی دلپذیر دارد، روبوس",
"تا تلخی و کرمای بیشتر.\\n\\nجمله‌ی فروش: «دان ما تاریخ رست دارد و تازه به دستتان می‌رسد؛ مشتری کافه‌ی شما فرقش را در فنجان",
" حس می‌کند.»\",\"exercise\":\"یک کارت یا پیام کوتاه درباره‌ی تازگی و نگه‌داری دان برای کافه‌ها بنویسید. امروز با ۵ کافه تماس",
" بگیرید، تاریخ رست دان فعلی‌شان را بپرسید و پیشنهاد نمونه بدهید.\",\"metric\":\"تعداد کافه‌ی تماس‌گرفته\"},{\"id\":\"L-24\",\"area",
"\":\"fridge\",\"topic\":\"sales\",\"title\":\"فروش به قصابی و پروتئینی\",\"body\":\"قصاب‌ها و پروتئینی‌ها مشتری‌های اصلی یخچال صنعتی‌ا",
"ند. دردهای اصلی‌شان را بشناسید:\\n\\n• رنگ گوشت: نور و دمای نامناسب ویترین، گوشت را تیره و نامرغوب نشان می‌دهد.\\n• افت وزن",
": هوای خشک داخل یخچال وزن گوشت را کم می‌کند؛ یعنی ضرر مستقیم.\\n• خرابی در تابستان: موتور ضعیف در گرما کم می‌آورد و جنس خ",
"راب می‌شود.\\n• قبض برق بالا.\\n\\nجملات فروش را بر اساس همین دردها بسازید: «با این ویترین رنگ گوشتتان تا آخر روز روشن می‌م",
"اند» یا «این موتور برای گرمای تابستان طراحی شده».\\nعکس و ویدیوی نصب در قصابی‌های دیگر بهترین مدرک است.\",\"exercise\":\"با ه",
"مین زاویه (دردهای قصاب و پروتئینی) با ۱۰ قصابی یا پروتئینی تماس بگیرید یا سر بزنید. در گزارش بنویسید بیشترین مشکلشان چه ",
"بود.\",\"metric\":\"تعداد تماس یا بازدید\"},{\"id\":\"L-25\",\"area\":\"espresso\",\"topic\":\"sales\",\"title\":\"از پرسش قیمت تا خرید در د",
"ایرکت\",\"body\":\"بیشتر دایرکت‌ها با «قیمت؟» شروع می‌شوند. هدف ما این است که این پیام را به گفتگو و بعد به خرید تبدیل کنیم.",
"\\n\\nمسیر:\\n• جواب سریع (زیر یک ساعت) با قیمت واقعی و یک سؤال: «این مدل … تومان است. برای اسپرسو می‌خواهید یا نوشیدنی شیر",
"ی؟»\\n• بعد از جواب: یک ویدیوی کوتاه از کار کردن همان دستگاه یا یک ویس توضیحی.\\n• اعتمادسازی: گارانتی، نحوه‌ی ارسال، ویدی",
"وی بسته‌بندی، رضایت مشتری‌های قبلی.\\n• بستن: «برای ارسال، آدرس و شماره را بفرمایید؛ امروز ثبت کنیم، فردا تحویل پست می‌شو",
"د.»\\n\\nاگر جواب نداد، فردا یک پیگیری با ارزش بفرستید (مثلاً ویدیوی کرمای اسپرسو با همین دستگاه).\",\"exercise\":\"امروز همه‌",
"ی دایرکت‌های قیمت را با همین مسیر جواب بدهید. تعداد دایرکت‌ها و تعداد کسانی را که به گفتگو یا خرید رسیدند گزارش کنید.\",\"",
"metric\":\"تعداد دایرکت قیمت\"},{\"id\":\"L-26\",\"area\":\"cafe\",\"topic\":\"sales\",\"title\":\"پکیج راه‌اندازی کافه\",\"body\":\"کافه‌های ",
"تازه‌تأسیس یک‌جا ده‌ها خرید دارند و ترجیح می‌دهند از یک جای مطمئن بخرند. این فرصت بزرگی است.\\n\\nنیازهای یک کافه‌ی کوچک:\\",
"n• دستگاه اسپرسو و آسیاب.\\n• یخچال زیرکانتری یا ویترین کیک.\\n• دان قهوه (قرارداد ماهانه).\\n• لوازم جانبی: پارچ، تمپر، تر",
"ازو.\\n• آموزش اولیه‌ی باریستا و سرویس دوره‌ای.\\n\\nپیشنهاد پکیجی: همه را با هم و با یک امتیاز ویژه (مثلاً نصب رایگان یا ی",
"ک ماه دان هدیه، با تأیید مدیر) پیشنهاد دهید. کافه‌دار راحت‌تر تصمیم می‌گیرد و ما مشتری دائمی دان پیدا می‌کنیم.\\n\\nکافه‌ه",
"ای در حال تأسیس را از کجا پیدا کنیم؟ مغازه‌های در حال بازسازی، صفحه‌های تازه‌ی اینستاگرام، معرفی پیمانکارها و دکوراتورها",
".\",\"exercise\":\"یک پکیج راه‌اندازی برای یک کافه‌ی کوچک طراحی کنید: فهرست اقلام، قیمت تقریبی کل، و امتیاز پیشنهادی. برای م",
"دیر بفرستید. اگر کافه‌ی در حال تأسیسی می‌شناسید، به آن پیشنهاد بدهید.\",\"metric\":\"تعداد کافه‌ی در حال تأسیس شناسایی‌شده\"}",
",{\"id\":\"L-27\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"نمونه‌کار و نصب: بهترین تبلیغ\",\"body\":\"برای خریدار یخچال صنعت",
"ی، دیدن نصب واقعی در یک مغازه‌ی شبیه خودش قوی‌ترین دلیل خرید است.\\n\\nدر هر نصب:\\n• از مشتری اجازه‌ی عکس و فیلم بگیرید.\\n",
"• قبل و بعد: یک عکس از جای خالی یا یخچال قدیمی، یک عکس بعد از نصب و پر شدن جنس.\\n• یک ویدیوی ۱۵ ثانیه‌ای از ویترین روشن ",
"و پر.\\n• یک جمله از صاحب مغازه.\\n\\nاین‌ها را در هایلایت «نمونه‌کار»، استوری‌ها و پیام به مشتری‌های مردد استفاده کنید: «ا",
"ین نصب هفته‌ی پیش ما در یک قصابی است.»\",\"exercise\":\"از ۲ نصب یا تحویل اخیر (یا مشتری‌های قبلی که اجازه می‌دهند) عکس یا و",
"یدیو جمع کنید و برای مدیر بفرستید.\",\"metric\":\"تعداد نمونه‌کار جمع‌شده\"},{\"id\":\"L-28\",\"area\":\"espresso\",\"topic\":\"marketin",
"g\",\"title\":\"فروش دوباره به خریداران اسپرسوساز\",\"body\":\"خریدار اسپرسوساز تا سال‌ها مشتری دان، لوازم و خدمات است؛ به شرطی ",
"که ما را فراموش نکند.\\n\\nبرنامه‌ی پیام بعد از خرید:\\n• روز ۳: «دستگاه رسید؟ این ویدیوی تنظیم اولین اسپرسو را ببینید.»\\n•",
" هفته‌ی ۲: «دانتان رو به تمام شدن است؟ این دان‌ها با دستگاه شما بهترین نتیجه را می‌دهند.»\\n• ماه ۲: «وقت رسوب‌زدایی است؛",
" روش ساده‌اش این است.»\\n\\nهر پیام اول کمک است، بعد پیشنهاد. این‌طور مشتری پیام‌ها را تبلیغ مزاحم نمی‌داند.\",\"exercise\":\"",
"به ۱۰ خریدار قبلی اسپرسوساز پیامی مفید بفرستید (نکته‌ی استفاده یا نگه‌داری)، همراه پیشنهاد دان یا لوازم. تعداد پاسخ‌ها و",
" خریدها را گزارش کنید.\",\"metric\":\"تعداد پیام ارسال‌شده\"},{\"id\":\"L-29\",\"area\":\"cafe\",\"topic\":\"sales\",\"title\":\"نمونه‌ی رای",
"گان و پیگیری آن\",\"body\":\"کافه‌دار تا دان را در فنجان خودش امتحان نکند، تأمین‌کننده را عوض نمی‌کند. نمونه‌ی رایگان، در با",
"ز کردن است؛ اما بدون پیگیری هدر می‌رود.\\n\\nروش:\\n• نمونه را با برچسب تاریخ رست و یک توصیه‌ی کوتاه برای تنظیم آسیاب بدهید",
".\\n• همان لحظه قرار پیگیری بگذارید: «پنج‌شنبه تماس می‌گیرم نظرتان را بپرسم.»\\n• در پیگیری بپرسید: «طعمش نسبت به دان فعلی",
"‌تان چطور بود؟ مشتری‌ها چیزی گفتند؟»\\n• اگر راضی بود، سفارش آزمایشی کوچک پیشنهاد دهید.\\n\\nهمه‌ی نمونه‌ها را با تاریخ و ن",
"تیجه ثبت کنید.\",\"exercise\":\"برای ۳ کافه نمونه بفرستید یا ببرید و برای هر کدام تاریخ پیگیری بگذارید. اگر امروز امکانش نیس",
"ت، فهرست ۳ کافه‌ی هدف را با زمان تحویل نمونه بنویسید.\",\"metric\":\"تعداد نمونه‌ی تحویل‌شده\"},{\"id\":\"L-30\",\"area\":\"cafe\",\"t",
"opic\":\"sales\",\"title\":\"نگه‌داشتن کافه‌ها و سفارش تکراری\",\"body\":\"گرفتن کافه‌ی جدید سخت است؛ از دست دادن کافه‌ی فعلی آسان",
". سود اصلی در سفارش‌های تکراری است.\\n\\nکارها:\\n• مصرف هفتگی هر کافه را تخمین بزنید (مثلاً هفته‌ای ۵ کیلو).\\n• چند روز قب",
"ل از تمام شدن دانشان تماس بگیرید، نه بعد از آن.\\n• ماهی یک بار سر بزنید: طعم اسپرسو، تنظیم آسیاب و تمیزی دستگاه را چک کن",
"ید.\\n• اگر سفارششان کم شد، فوراً دلیلش را بپرسید.\\n\\nکافه‌ای که حس کند ما به موفقیتش اهمیت می‌دهیم، به خاطر تخفیف کمی پی",
"ش رقیب نمی‌رود.\",\"exercise\":\"برای ۵ کافه‌ی مشتری، مصرف هفتگی دان را تخمین بزنید و تاریخ تماس بعدی را پیش از تمام شدن دان",
"شان مشخص کنید. با کافه‌ای که زودتر از همه دانش تمام می‌شود امروز تماس بگیرید.\",\"metric\":\"تعداد کافه‌ی برنامه‌ریزی‌شده\"},",
"{\"id\":\"L-31\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"محتوای یخچال: هدف و مخاطب\",\"body\":\"هدف محتوای ما لایک نیست؛ ای",
"ن است که صاحب قصابی، پروتئینی یا فست‌فود به ما اعتماد کند و پیام بدهد یا زنگ بزند.\\n\\nمشتری یخچال صنعتی سه ترس دارد:\\n• ",
"«کیفیتش واقعاً خوب است؟»\\n• «بعد از خرید پشتم هستند؟»\\n• «به قیمتش می‌ارزد؟»\\nهر پست باید به یکی از این سه جواب بدهد.\\n\\",
"nچهار مخاطب ما: قصاب، پروتئینی و سوپر، فست‌فود و رستوران، و کسی که تازه مغازه باز می‌کند. قبل از ساختن هر محتوا بپرسید: ",
"«این را برای کدام‌شان می‌سازم؟»\",\"exercise\":\"یک «دفتر سؤال مشتری» در یادداشت گوشی بسازید. از همکاران فروش بپرسید این هفت",
"ه مشتری‌ها چه پرسیدند و چرا نخریدند. حداقل ۱۰ سؤال واقعی با کلمات خود مشتری بنویسید و در گزارش بفرستید.\",\"metric\":\"تعداد",
" سؤال ثبت‌شده\"},{\"id\":\"L-32\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"پنج ستون محتوا\",\"body\":\"برای اینکه هیچ‌وقت بی‌",
"ایده نمانید، محتوا را در ۵ ستون ثابت بسازید:\\n• نمونه‌کار و نصب (۳۰٪)\\n• آموزش و راهنمای خرید (۲۵٪)\\n• پشت صحنه‌ی ساخت و",
" کیفیت (۲۰٪)\\n• رضایت مشتری (۱۵٪)\\n• پیشنهاد و فروش (۱۰٪)\\n\\nفقط ۱۰٪ مستقیم «بخرید» است؛ ۹۰٪ بقیه اعتماد می‌سازد. ولی در",
" کپشن همه‌ی پست‌ها یک دعوت ساده به دایرکت یا تماس هست.\\n\\nقالب‌ها: ریلز برای دیده شدن توسط آدم‌های جدید، کاروسل برای آمو",
"زش و مقایسه (ذخیره می‌شود)، استوری برای ارتباط روزانه با دنبال‌کننده‌ها.\",\"exercise\":\"۱۰ پست آخر پیج را نگاه کنید و بنوی",
"سید هر کدام در کدام ستون است. کدام ستون خالی مانده؟ برای همان ستون ۳ ایده بنویسید.\",\"metric\":\"تعداد ایده‌ی نوشته‌شده\"},{",
"\"id\":\"L-33\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"تحقیق: ایده از پیج‌های مشابه\",\"body\":\"بهترین ایده‌ها از سؤال مش",
"تری و از ویدیوهایی می‌آید که قبلاً جواب داده‌اند.\\n\\nروش:\\n• در اینستاگرام جستجو کنید: یخچال قصابی، یخچال ویترینی، استیل",
" صنعتی، تجهیزات فست فود، تجهیزات رستوران.\\n• ۱۰ پیج فعال پیدا کنید.\\n• در بخش ریلز هر پیج، ویدیوهایی را پیدا کنید که باز",
"دیدشان حداقل ۳ برابر بقیه است.\\n• بنویسید: موضوع چه بود؟ ۳ ثانیه‌ی اول چه نشان داد؟ چند ثانیه بود؟ کامنت‌ها چه می‌گویند؟",
"\\n\\nکپی نکنید؛ ایده را بگیرید و با محصول، مکان و صدای خودمان بسازید.\",\"exercise\":\"۱۰ پیج مشابه پیدا کنید و ۵ ریلز «برنده",
"» (۳ برابر میانگین) را با موضوع و قلابشان در گزارش بنویسید.\",\"metric\":\"تعداد ریلز برنده‌ی پیدا شده\"},{\"id\":\"L-34\",\"area\"",
":\"fridge\",\"topic\":\"marketing\",\"title\":\"سناریو: فرمول ریلز ۴ قسمتی\",\"body\":\"قبل از فیلمبرداری همیشه سناریو بنویسید، حتی ۴",
" خط:\\n• قلاب (۰ تا ۳ ثانیه): تصویر جذاب + جمله‌ای که کنجکاوی بسازد. متنش روی تصویر هم باشد.\\n• مشکل (۳ تا ۸ ثانیه): درد ",
"مشتری؛ «گوشت تیره می‌شود»، «آشپزخانه جا ندارد».\\n• راه‌حل و نمایش (۸ تا ۲۵ ثانیه): هر ۲ تا ۳ ثانیه یک شات جدید.\\n• دعوت ",
"(۲ تا ۳ ثانیه آخر): «برای قیمت، «قیمت» را دایرکت کنید.»\\n\\nنمونه‌ی قلاب: «قبل از خرید یخچال قصابی، این ۳ اشتباه را نکنید",
".»\",\"exercise\":\"برای ۲ ایده‌ی این هفته سناریوی ۴ قسمتی بنویسید: قلاب، مشکل، شات‌ها، دعوت. سناریو را در گزارش بفرستید تا ",
"مدیر نظر بدهد.\",\"metric\":\"تعداد سناریو\"},{\"id\":\"L-35\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"فیلمبرداری با موبایل\"",
",\"body\":\"موبایل معمولی کافی است. چیزی که فیلم را حرفه‌ای می‌کند نور، ثابت بودن و تمیزی است.\\n\\n• لنز را تمیز کنید. گوشی ",
"عمودی، 1080p یا 4K با ۳۰ فریم.\\n• نور روز از کنار یا روبه‌رو؛ فلاش خاموش؛ چراغ یخچال همیشه روشن.\\n• استیل مثل آینه است: ",
"با زاویه‌ی ۴۵ درجه بگیرید، لباس تیره بپوشید، اثر انگشت را پاک کنید.\\n• با دو دست یا سه‌پایه؛ حرکت آرام. انگشت را روی صفح",
"ه نگه دارید تا فوکوس و نور قفل شود.\\n• هر شات ۵ تا ۸ ثانیه بگیرید.\\n• برای هر سوژه ۵ شات: باز، متوسط، نزدیک (جوش، دماسنج",
")، دست (باز کردن در)، آدم.\",\"exercise\":\"از یک یخچال ۵ نوع شات (باز، متوسط، نزدیک، دست، آدم) بگیرید. در گزارش بنویسید کدا",
"م شات سخت‌تر بود و چرا.\",\"metric\":\"تعداد شات\"},{\"id\":\"L-36\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"عکاسی محصول: ۸ ",
"عکس استاندارد\",\"body\":\"برای هر یخچال یا پروژه این ۸ عکس را بگیرید:\\n۱. روبه‌رو، کامل و صاف\\n۲. زاویه‌ی ۴۵ درجه (بهترین ب",
"رای اسلاید اول)\\n۳. داخل با چراغ روشن، ترجیحاً پر از محصول\\n۴. نزدیک از جوش و لبه\\n۵. دماسنج با عدد خوانا\\n۶. لولا، دستگ",
"یره، لاستیک در\\n۷. در مغازه‌ی واقعی با آدم کنارش\\n۸. شب یا نور کم با چراغ یخچال\\n\\nشبکه‌ی دوربین را روشن کنید، زوم دیجیت",
"ال نکنید و از هر زاویه ۳ عکس بگیرید.\",\"exercise\":\"۸ عکس استاندارد را از یک یخچال بگیرید و بهترین‌ها را برای مدیر بفرستید",
".\",\"metric\":\"تعداد عکس استاندارد\"},{\"id\":\"L-37\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"ادیت ریلز قدم‌به‌قدم\",\"body",
"\":\"با CapCut (یا InShot / VN اگر باز نشد):\\n• پروژه‌ی جدید با نسبت 9:16، کلیپ‌ها به ترتیب سناریو.\\n• ابتدا و انتهای هر ک",
"لیپ را ببرید؛ هر شات ۲ تا ۳ ثانیه. مکث‌ها و «اِ»ها را حذف کنید.\\n• جذاب‌ترین تصویر در ثانیه‌ی اول.\\n• متن قلاب درشت و وس",
"ط صفحه (بالا و پایین زیر دکمه‌ها پنهان می‌شود).\\n• زیرنویس برای حرف‌ها؛ غلط‌ها را اصلاح کنید.\\n• رنگ: کمی روشنایی و کنتر",
"است؛ استیل را با Temperature نقره‌ای واقعی کنید.\\n• موسیقی آرام یا صدای کارگاه؛ دعوت به اقدام در ۲ ثانیه‌ی آخر.\\n• خروجی",
" 1080p، ۳۰ فریم. یک بار بی‌صدا تا آخر ببینید.\",\"exercise\":\"یک ریلز ۲۰ تا ۳۰ ثانیه‌ای از شات‌های درس قبل ادیت کنید (منتشر",
" نکنید) و برای مدیر بفرستید.\",\"metric\":\"مدت ریلز (ثانیه)\"},{\"id\":\"L-38\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"کپش",
"ن، هشتگ و دعوت به اقدام\",\"body\":\"کپشن ۴ قسمتی:\\n۱. خط اول کنجکاوی بسازد (فقط همین قبل از «بیشتر» دیده می‌شود).\\n۲. ۲ تا ",
"۴ خط توضیح: چه بود، برای که، چه مشکلی را حل کرد.\\n۳. مشخصات با عددهای تأییدشده (ابعاد، جنس، دما، زمان ساخت).\\n۴. یک دعوت",
" مشخص: «برای قیمت، «قیمت» را دایرکت کنید» یا «برای همکار قصابتان بفرستید».\\n\\n۵ تا ۸ هشتگ دقیقاً مرتبط: #یخچال_قصابی #یخ",
"چال_ویترینی #استیل_صنعتی #تجهیزات_قصابی #تجهیزات_فست_فود + هشتگ شهر. موقعیت مکانی را اضافه کنید و با اجازه مشتری را تگ ک",
"نید.\",\"exercise\":\"برای ریلزی که ادیت کردید کپشن کامل ۴ قسمتی با هشتگ بنویسید و در گزارش بفرستید.\",\"metric\":\"تعداد کپشن\"}",
",{\"id\":\"L-39\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"استوری روزانه و هایلایت\",\"body\":\"هر روز ۳ تا ۵ استوری برای دن",
"بال‌کننده‌هایی که هنوز نخریده‌اند:\\n• پشت صحنه‌ی کارگاه (۵ ثانیه جوش یا پولیش)\\n• نظرسنجی («ویترین با نور سفید یا گرم؟»)",
"\\n• استیکر سؤال؛ جواب‌ها ایده‌ی ریلز هفته‌ی بعد است\\n• بازنشر پست جدید\\n• تحویل امروز یا موجودی آماده\\n• پیام تشکر مشتری",
" (بدون اسم و شماره، با اجازه)\\n\\nاستوری‌های خوب را در هایلایت نگه دارید: نمونه‌کار قصابی، پروتئینی، فست‌فود، ساخت، رضایت",
"، سؤالات، تماس.\",\"exercise\":\"امروز ۴ استوری بگذارید که حداقل یکی نظرسنجی یا سؤال باشد. در گزارش بنویسید چند نفر جواب داد",
"ند.\",\"metric\":\"تعداد جواب به نظرسنجی یا سؤال\"},{\"id\":\"L-40\",\"area\":\"fridge\",\"topic\":\"marketing\",\"title\":\"بعد از انتشار: ",
"جواب و آمار\",\"body\":\"ساعت اول بعد از انتشار کنار گوشی باشید و به همه‌ی کامنت‌ها جواب بدهید. به «قیمت؟» در دایرکت با سؤال",
" جواب بدهید («برای چه مغازه‌ای؟ چه اندازه‌ای؟») و اسم و شماره را برای فروش ثبت کنید.\\n\\nهر جمعه برای هر پست بنویسید: باز",
"دید، ارسال، ذخیره، کامنت، دایرکت قیمت، تماس یا فروش.\\n• بازدید کم: قلاب ضعیف بود.\\n• بازدید خوب ولی دایرکت نه: دعوت یا م",
"خاطب اشتباه.\\n• ذخیره و ارسال بالا: موضوع کاربردی بود؛ با زاویه‌ی جدید تکرار کنید.\\n\\nقانون ۳ پست برنده: هر ماه ۳ پستی ک",
"ه بیشترین دایرکت را آوردند، ماه بعد از هر کدام ۲ نسخه‌ی جدید بسازید.\",\"exercise\":\"آمار پست‌های این هفته را بنویسید و بگو",
"یید کدام پست بیشترین دایرکت را آورد و به نظرتان چرا.\",\"metric\":\"تعداد دایرکت قیمت این هفته\"}]"
].join(''));
const LESSON_ORDER = ['L-01','L-02','L-03','L-21','L-22','L-23','L-04','L-05','L-06','L-24','L-25','L-26','L-07','L-08','L-09','L-27','L-28','L-29','L-10','L-11','L-12','L-30','L-13','L-14','L-15','L-16','L-17','L-18','L-19','L-20'];
let lessonsSeeded = false;
async function seedLessons(db) {
  if (lessonsSeeded) return;
  if (!(await db.prepare("SELECT v FROM meta WHERE k = 'lessons_v1'").first())) {
    const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
    const order = LESSON_ORDER.filter(id => byId[id]).concat(LESSONS.map(l => l.id).filter(id => !LESSON_ORDER.includes(id)));
    await db.batch(order.map((id, i) => { const l = byId[id];
      return db.prepare('INSERT OR IGNORE INTO lessons (id,area,topic,title,body,exercise,metric,sort,active) VALUES (?,?,?,?,?,?,?,?,1)').bind(l.id, l.area, l.topic, l.title, l.body, l.exercise, l.metric, i + 1); })
      .concat([db.prepare("INSERT OR IGNORE INTO meta (k,v) VALUES ('lessons_v1','1')")]));
  }
  // نسخه ۲: درس‌های تولید محتوای یخچال (L-31 تا L-40) برای سرورهایی که قبلاً راه افتاده‌اند؛ درس‌های حذف‌شده یا ویرایش‌شده دست نمی‌خورند
  if (!(await db.prepare("SELECT v FROM meta WHERE k = 'lessons_v2'").first())) {
    const v2 = LESSONS.filter(l => /^L-(3[1-9]|40)$/.test(l.id));
    await db.batch(v2.map(l => db.prepare('INSERT INTO lessons (id,area,topic,title,body,exercise,metric,sort,active) SELECT ?,?,?,?,?,?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM lessons),1 WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE id = ?)')
      .bind(l.id, l.area, l.topic, l.title, l.body, l.exercise, l.metric, l.id))
      .concat([db.prepare("INSERT OR IGNORE INTO meta (k,v) VALUES ('lessons_v2','1')")]));
  }
  lessonsSeeded = true;
}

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

// ---------- ادیتور خودکار ریلز: برنامه برش، متن روی تصویر و کپشن ----------
// با Binding «AI» (Workers AI رایگان) از روی پرامپت هم‌تیمی ساخته می‌شود؛ بدون آن یک برنامه ساده و قابل‌اعتماد برمی‌گردد.
// ساخت خود ویدیو روی گوشی (اپ اندروید) انجام می‌شود؛ این‌جا فقط «نقشه» ساخته می‌شود.
const AI_MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/zai-org/glm-4.7-flash'];
const AI_DAILY_LIMIT = 40;
const DEFAULT_CTA = 'برای قیمت و مشاوره، «قیمت» را دایرکت کنید';
const LOOKS = ['natural', 'bright', 'vivid'];
const clampN = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
const oneLine = (v, max) => str(v, 400).replace(/<[^>]*>/g, '').replace(/[\u0000-\u001f<>]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

function reelInput(body) {
  const clips = (Array.isArray(body.clips) ? body.clips : []).slice(0, 12).map((c, i) => ({
    n: i, dur: clampN(c && c.dur, 0.5, 600, 5), label: oneLine(c && c.label, 60),
  }));
  return { prompt: str(body.prompt, 1200).trim(), clips, target: clampN(body.target, 8, 60, 25), contact: oneLine(body.contact, 60) };
}

function simplePlan(inp) {
  const n = inp.clips.length, per = clampN(inp.target / Math.max(1, n), 1.5, 5, 3);
  const first = inp.prompt.split(/[.!؟?\n،]/).map(s => s.trim()).filter(Boolean)[0] || '';
  return {
    ai: false,
    hook: first.slice(0, 45),
    segments: inp.clips.map(c => ({ clip: c.n, seconds: Math.min(per, Math.max(1, c.dur - 0.3)), text: c.label })),
    cta: DEFAULT_CTA, look: 'bright', keepAudio: true,
    caption: (inp.prompt.slice(0, 300) + '\n\n📩 ' + DEFAULT_CTA + '\n#یخچال_قصابی #یخچال_ویترینی #استیل_صنعتی #تجهیزات_قصابی #یخچال_صنعتی').trim(),
  };
}

// خروجی مدل هر چه باشد، فقط یک نقشه سالم و محدود از آن ساخته می‌شود
function cleanPlan(raw, inp) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.segments)) return null;
  const used = new Set(), segs = [];
  for (const s of raw.segments.slice(0, 15)) {
    const clip = Math.round(Number(s && s.clip));
    const c = inp.clips[clip];
    if (!c || used.has(clip)) continue;
    used.add(clip);
    segs.push({ clip, seconds: Math.min(clampN(s.seconds, 1, 10, 3), Math.max(0.8, c.dur - 0.2)), text: oneLine(s.text, 70) });
  }
  if (!segs.length) return null;
  let total = segs.reduce((a, s) => a + s.seconds, 0);
  if (total > 60) segs.forEach(s => { s.seconds = Math.max(0.8, s.seconds * 60 / total); });
  return {
    ai: true,
    hook: oneLine(raw.hook, 60),
    segments: segs,
    cta: oneLine(raw.cta, 70) || DEFAULT_CTA,
    look: LOOKS.includes(raw.look) ? raw.look : 'bright',
    keepAudio: raw.keepAudio !== false,
    caption: str(raw.caption, 2200).replace(/[<>]/g, '').trim(),
  };
}

function aiText(r) {
  if (!r) return '';
  if (typeof r.response === 'object' && r.response) return r.response;
  if (typeof r.response === 'string') return r.response;
  const c = r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content;
  return typeof c === 'string' ? c : '';
}
function parseJsonLoose(t) {
  if (t && typeof t === 'object') return t;
  const s = String(t || ''), a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
}

async function reelPlan(env, db, me, body) {
  const inp = reelInput(body);
  if (!inp.clips.length) return { ...simplePlan(inp), note: 'هیچ کلیپی انتخاب نشده است.' };
  if (!env.AI || typeof env.AI.run !== 'function') return { ...simplePlan(inp), note: 'هوش مصنوعی به سرور وصل نیست؛ نقشه ساده ساخته شد.' };
  const day = teheranToday();
  const used = await db.prepare('INSERT INTO ai_usage (user_id, date, n) VALUES (?,?,1) ON CONFLICT(user_id, date) DO UPDATE SET n = n + 1 RETURNING n').bind(me.id, day).first();
  if (used && used.n > AI_DAILY_LIMIT) return { ...simplePlan(inp), note: 'سقف استفاده روزانه از هوش مصنوعی پر شده؛ نقشه ساده ساخته شد.' };

  const sys = `You are a short-form video editor for an Iranian company that builds commercial refrigerators (butcher and protein-shop display fridges, single-door shop fridges, industrial stainless steel, fast-food and restaurant kitchen equipment). Customers are shop owners. The goal of every reel is trust and getting a DM or a call.
The user gives numbered raw clips (with duration in seconds and an optional label) and a request in Persian. Plan a vertical Instagram reel.
Rules:
- Return ONLY a JSON object, no prose.
- "segments": ordered list of {"clip": clip number, "seconds": how long to use, "text": short Persian on-screen text for that shot (max 6 words, may be empty)}. Use each clip at most once. Put the most eye-catching clip first. Each shot 1.5 to 4 seconds unless a clip is someone talking (then up to 8). Total length close to the target seconds.
- "hook": Persian hook text for the first 3 seconds, max 8 words, creates curiosity or names the customer's problem.
- "cta": Persian call to action, max 10 words, e.g. asking to DM the word «قیمت».
- "caption": Persian Instagram caption: 1 catchy first line, 2-3 short lines, the CTA, then 5 to 8 relevant Persian hashtags.
- "look": one of "natural", "bright", "vivid".
- "keepAudio": false if the clips are just workshop footage without speech, true if someone talks.
- Never invent technical numbers (temperatures, steel grade, warranty, prices) that the user did not give.`;
  const user = `Request: ${inp.prompt || '(none)'}\nTarget length: ${Math.round(inp.target)} seconds\nClips:\n` +
    inp.clips.map(c => `${c.n}: ${c.dur.toFixed(1)}s${c.label ? ' - ' + c.label : ''}`).join('\n');
  for (const model of AI_MODELS) {
    try {
      const r = await env.AI.run(model, { messages: [{ role: 'system', content: sys }, { role: 'user', content: user }], max_tokens: 1200, temperature: 0.4 });
      const p = cleanPlan(parseJsonLoose(aiText(r)), inp);
      if (p) return p;
    } catch (e) { /* مدل بعدی */ }
  }
  return { ...simplePlan(inp), note: 'هوش مصنوعی جواب درستی نداد؛ نقشه ساده ساخته شد.' };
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
    await seedLessons(db);
    const from = daysAgo(teheranToday(), 62);
    const [areas, tasks, users, reports, lessons, done] = await Promise.all([
      db.prepare('SELECT id,name FROM areas ORDER BY sort, rowid').all(),
      db.prepare('SELECT * FROM tasks ORDER BY sort, rowid').all(),
      admin ? db.prepare('SELECT * FROM users ORDER BY role, created_at').all() : db.prepare('SELECT * FROM users WHERE id = ?').bind(me.id).all(),
      admin ? db.prepare('SELECT * FROM reports WHERE date >= ? ORDER BY date DESC, updated_at DESC').bind(from).all()
            : db.prepare('SELECT * FROM reports WHERE date >= ? AND user_id = ? ORDER BY date DESC, updated_at DESC').bind(from, me.id).all(),
      db.prepare(admin ? 'SELECT * FROM lessons ORDER BY sort, rowid' : 'SELECT * FROM lessons WHERE active = 1 ORDER BY sort, rowid').all(),
      // درس‌هایی که کامل شده‌اند (همه زمان‌ها، نه فقط ۶۲ روز اخیر)
      admin ? db.prepare("SELECT user_id, task_id, MAX(date) AS date FROM reports WHERE task_id LIKE 'L-%' AND status = 'done' GROUP BY user_id, task_id").all()
            : db.prepare("SELECT user_id, task_id, MAX(date) AS date FROM reports WHERE task_id LIKE 'L-%' AND status = 'done' AND user_id = ? GROUP BY task_id").bind(me.id).all(),
    ]);
    return json({ user: pubUser(me), areas: areas.results, tasks: tasks.results, users: users.results.map(pubUser), reports: reports.results, lessons: lessons.results, lessonsDone: done.results });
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

  if (path === 'reel-plan') return json(await reelPlan(env, db, me, body));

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
  if (path === 'lesson') {
    const id = str(body.id, 40);
    if (!okId(id) || !okId(body.area, true)) return err('شناسه نامعتبر');
    if (body.delete) { await db.prepare('DELETE FROM lessons WHERE id = ?').bind(id).run(); return json({ ok: true }); }
    const topic = ['sales', 'marketing', 'service'].includes(body.topic) ? body.topic : 'sales';
    await db.prepare(`INSERT INTO lessons (id,area,topic,title,body,exercise,metric,sort,active) VALUES (?,?,?,?,?,?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM lessons),?)
      ON CONFLICT(id) DO UPDATE SET area=excluded.area, topic=excluded.topic, title=excluded.title, body=excluded.body, exercise=excluded.exercise, metric=excluded.metric, active=excluded.active`)
      .bind(id, str(body.area, 40), topic, str(body.title, 300), str(body.body, 8000), str(body.exercise, 3000), str(body.metric, 200), body.active ? 1 : 0).run();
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
