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
"ng:4px}\n.cd{font-size:14px}.cd b{font-variant-numeric:tabular-nums;font-size:17px}\n.lesson{white-space:pre-wrap;line-hei",
"ght:1.95;font-size:15px}\n.card.ex{background:#17191d}\n.card.src{font-size:13px}.card.src a{color:var(--p)}\n.kp{padding:3",
"px 0;line-height:1.8}\n.qq{margin-bottom:14px}.qq .tt{margin-bottom:6px;line-height:1.7}\n.opt{display:block;width:100%;te",
"xt-align:right;border:1px solid var(--b);background:var(--in);border-radius:10px;padding:10px 12px;margin-top:6px;font-s",
"ize:14px;color:var(--t);line-height:1.6}\n.opt.on{border-color:#d4d7dd;background:#2a2c31}\n.opt.right{border-color:var(--",
"ok);background:#0f2a18;color:#bbf7d0}\n.opt.wrong{border-color:var(--bad);background:#2a1212;color:#fecaca}\n.why{font-siz",
"e:13px;color:var(--m);margin-top:6px;line-height:1.7}\n.qres{background:var(--in);border-radius:10px;padding:10px;margin:",
"8px 0}\n.chat{display:flex;flex-direction:column;gap:8px;max-height:55vh;overflow:auto}\n.msg{padding:9px 12px;border-radi",
"us:14px;max-width:88%;white-space:pre-wrap;line-height:1.8;font-size:14px}\n.msg.me{align-self:flex-start;background:#2a2",
"c31}.msg.bot{align-self:flex-end;background:#17191d;border:1px solid var(--b)}\ntr.mine td{background:#1f2023;font-weight",
":700}\n.badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}\n.badge{text-align:center;bo",
"rder:1px dashed var(--b);border-radius:12px;padding:8px 4px;font-size:12px;color:var(--m);opacity:.45}\n.badge span{displ",
"ay:block;font-size:24px}.badge small{display:block;font-size:10px}\n.badge.on{opacity:1;border-style:solid;color:var(--t)",
"}\n.trow{margin:8px 0}.bar.low i{background:var(--bad)}.bar.mid i{background:var(--warn)}\n.chart{display:flex;gap:6px;ali",
"gn-items:flex-end;height:150px;padding-top:6px}\n.chart .col{flex:1;display:flex;flex-direction:column;align-items:center",
";gap:2px;height:100%}\n.cbar{flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center;gap:2px;backgroun",
"d:var(--in);border-radius:6px;overflow:hidden}\n.cbar i{display:block;width:60%;background:var(--ok);border-radius:4px 4p",
"x 0 0;min-height:2px}\n.cbar.two i{width:40%}.cbar i.b{background:#60a5fa}\n.chart small{font-size:10px;color:var(--m)}\n.l",
"egend{display:flex;gap:12px;font-size:11px;color:var(--m);margin-top:6px}.legend i{display:inline-block;width:10px;heigh",
"t:10px;border-radius:3px;background:var(--ok);margin-inline-end:4px}.legend i.b{background:#60a5fa}\n.grid2{display:grid;",
"grid-template-columns:1fr 1fr;gap:8px}\n.checks{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));ga",
"p:4px;font-size:13px}.checks label{margin:0;display:flex;gap:6px;align-items:center}\n.bell{position:relative;margin-inli",
"ne-end:6px}.bell b{position:absolute;top:-6px;left:-6px;background:var(--bad);color:#fff;border-radius:10px;font-size:10",
"px;padding:0 5px;line-height:16px}\n.rep.unread{background:#17191d}\n</style>\n</head>\n<body>\n<div id=\"app\"></div>\n<script>",
"\n'use strict';\nvar LOGO='<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 580\"><defs><linearGradient id=\"g\" x1=\"",
"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f8fafc\"/><stop offset=\".45\" stop-color=\"#9ca3af\"/><stop offset=\".6",
"\" stop-color=\"#e5e7eb\"/><stop offset=\"1\" stop-color=\"#6b7280\"/></linearGradient></defs><path fill=\"url(#g)\" d=\"M335 8L64",
"5 570H368L342 493H480L353 215L135 570H10ZM425 28H483L648 335L785 28H888V570H812L802 210L702 445H645Z\"/></svg>';\n// -----",
"----- تنظیمات و ابزار ----------\nvar BAKED_SERVER = '__SERVER__';\nvar STATUS = {done:'انجام شد', partial:'نیمه‌کاره', pr",
"oblem:'مشکل دارم'};\nvar KIND = {goal:'هدف هفته', daily:'روزانه', weekly:'هفتگی'};\nfunction readJSON(k, def, ok){ try{ va",
"r v=JSON.parse(localStorage.getItem(k)); return (v!=null && ok(v)) ? v : def; }catch(e){ return def; } }\nvar S = {\n  ser",
"ver: localStorage.getItem('server') || '',\n  token: '', // پایین‌تر فقط از رکورد نشست همان سرور خوانده می‌شود\n  // کش فق",
"ط وقتی استفاده می‌شود که با همین توکن و سرور ذخیره شده باشد (تب دیگری با حساب دیگر نتواند آن را عوض کند)\n  data: readJSO",
"N('cache', null, function(v){ return v && v.user && typeof v.user.id==='string' && ['users','areas','tasks','reports'].e",
"very(function(k){ return Array.isArray(v[k]) && v[k].every(function(x){ return x && typeof x==='object' && typeof x.id==",
"='string'; }); }); }),\n  outbox: loadOutbox(),\n  owner: null, // کاربری که سرور برای توکن فعلی تأیید کرده\n  tab: null, o",
"nline: true, filter: {}\n};\n// نسخه جدید اپ با سرور تازه (مثلاً انتقال به هاست سایت): یک بار به همان سرور می‌رود و گزارش‌",
"های در صف هم همراهش می‌روند\nif (BAKED_SERVER.indexOf('__') !== 0 && okOrigin(BAKED_SERVER) && S.server && S.server !== B",
"AKED_SERVER && localStorage.getItem('baked') !== BAKED_SERVER) {\n  var oldSrv = S.server;\n  S.outbox.forEach(function(o)",
"{ if(o.server===oldSrv) o.server=BAKED_SERVER; });\n  saveOutbox(); S.server = BAKED_SERVER; localStorage.setItem('server",
"', BAKED_SERVER); localStorage.setItem('old_server', oldSrv);\n}\nif (BAKED_SERVER.indexOf('__') !== 0) localStorage.setIt",
"em('baked', BAKED_SERVER);\nif (!S.server) {\n  if (BAKED_SERVER.indexOf('__') !== 0 && okOrigin(BAKED_SERVER)) S.server =",
" BAKED_SERVER;\n  else if (location.protocol.indexOf('http') === 0 && location.hostname !== 'appassets.androidplatform.ne",
"t') S.server = location.origin;\n}\n// توکن همراه سروری که آن را داده ذخیره می‌شود؛ اگر سرور انتخاب‌شده فرق کند، خارج‌شده ",
"شروع می‌کنیم\n(function(){\n  var old=localStorage.getItem('token');\n  if(old!==null) localStorage.removeItem('token'); //",
" توکن قدیمی معلوم نیست مال کدام سرور است؛ کنار گذاشته می‌شود و یک بار دوباره وارد می‌شوید\n  var ses=readJSON('session', ",
"null, function(v){ return v && typeof v.server==='string' && typeof v.token==='string' && v.token.length>0 && v.v===2; }",
"); // رکوردهای بدون نسخه (شاید با سرور اشتباه جفت شده‌اند) پذیرفته نمی‌شوند\n  if(ses && ses.server===S.server) S.token=s",
"es.token;\n})();\nif (S.data && S.data._k!==sess()) S.data=null; // کش متعلق به نشست دیگری است\nfunction $(s, r){return (r|",
"|document).querySelector(s)}\nfunction esc(s){return String(s==null?'':s).replace(/[&<>\"']/g,function(c){return {'&':'&am",
"p;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]})}\nfunction fa(n){return String(n).replace(/\\d/g,function(d){retu",
"rn '۰۱۲۳۴۵۶۷۸۹'[d]})}\nfunction en(s){return String(s||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).",
"replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})}\n// تاریخ امروز تهران به شکل YYYY-MM-DD (از اجزای عددی ساخ",
"ته می‌شود؛ قالب en-CA در برخی مرورگرها فرق دارد)\nfunction today(){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'As",
"ia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.valu",
"e});return p.year+'-'+p.month+'-'+p.day};\nfunction addDays(d,n){var t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate",
"()+n);return t.toISOString().slice(0,10)}\nfunction weekStart(d){var dow=new Date(d+'T00:00:00Z').getUTCDay();return addD",
"ays(d,-((dow+1)%7))}\nfunction jdate(d,opt){try{return new Intl.DateTimeFormat('fa-IR-u-ca-persian',Object.assign({timeZo",
"ne:'UTC'},opt||{year:'numeric',month:'long',day:'numeric'})).format(new Date(d+'T12:00:00Z'))}catch(e){return d}}\nfuncti",
"on jday(d){return jdate(d,{weekday:'long',day:'numeric',month:'long'})}\nfunction uid(){return Date.now().toString(36)+Ma",
"th.random().toString(36).slice(2,8)}\nfunction toast(m){var t=document.createElement('div');t.className='toast';t.textCon",
"tent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}\n// شناسه امن برای قرار دادن در onclick (هر ",
"چیز دیگری حذف می‌شود)\n// فقط https (یا http روی همین دستگاه برای آزمایش)\nfunction okOrigin(v){ try{ var u=new URL(v); re",
"turn (u.protocol==='https:' || (u.protocol==='http:' && /^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(u.hostname))) && !u.us",
"ername && !u.password && u.pathname==='/' && !u.search && !u.hash; }catch(e){ return false; } }\nfunction sid(v){ v=Strin",
"g(v==null?'':v); return /^[A-Za-z0-9_-]{1,40}$/.test(v)?v:''; }\n// صف گزارش‌ها جدا و اول ذخیره می‌شود تا پر شدن حافظه با",
" کش، گزارش را از بین نبرد\nfunction loadOutbox(){ return readJSON('outbox', [], Array.isArray).filter(function(o){ return",
" o && typeof o==='object' && o.body && typeof o.body.user_id==='string'; }); }\nfunction saveOutbox(){ localStorage.setIt",
"em('outbox',JSON.stringify(S.outbox)); }\nfunction save(){ try{ if(S.data) S.data._k=sess(); localStorage.setItem('cache'",
",JSON.stringify(S.data)); }catch(e){ try{ localStorage.removeItem('cache'); }catch(e2){} } }\n\nfunction sess(){ return S.",
"server+'|'+S.token; }\nasync function api(path, body){\n  var k0=sess();\n  var opt={method: body===undefined?'GET':'POST',",
" headers:{'Content-Type':'application/json'}};\n  if (S.token){ opt.headers['Authorization']='Bearer '+S.token; opt.heade",
"rs['X-Auth-Token']=S.token; } // بعضی هاست‌ها Authorization را حذف می‌کنند\n  if (body!==undefined) opt.body=JSON.stringi",
"fy(body);\n  var r;\n  try { r = await fetch(S.server.replace(/\\/$/,'')+'/api/'+path, opt); }\n  catch(e){ var er=new Error",
"('اتصال به سرور برقرار نشد. اینترنت را بررسی کنید.'); er.offline=true; er.stale=sess()!==k0; throw er; }\n  var j={}; try",
"{ j = await r.json(); }catch(e){}\n  if (r.status===401 && path!=='login' && S.token && sess()===k0){ logout(true); }\n  i",
"f (!r.ok){ var e2=new Error(j.error || ('خطای سرور ('+r.status+')')); e2.status=r.status; throw e2; }\n  if (path==='repo",
"rt' && j.ok!==true){ var e3=new Error('پاسخ نامعتبر از سرور'); e3.status=502; throw e3; } // بدون تأیید سرور، گزارش در ص",
"ف می‌ماند\n  return j;\n}\n\n// ---------- همگام‌سازی ----------\n// فقط وقتی ارسال می‌شود که سرور همین کاربر را برای همین تو",
"کن تأیید کرده باشد\nfunction mine(o){ return !!S.owner && o.server===S.server && o.body && o.body.user_id===S.owner; }\nfu",
"nction pending(){ var u=S.owner||(S.data&&S.data.user.id); return S.outbox.filter(function(o){ return o.server===S.serve",
"r && o.body && o.body.user_id===u; }).length; }\n// هر درخواست شماره می‌گیرد و پاسخ قدیمی‌تر روی پاسخ تازه‌تر نوشته نمی‌ش",
"ود\nvar bootSeq=0, bootApplied=0;\nasync function boot(k){ var n=++bootSeq, d=await api('bootstrap'); if(k!==sess() || n<b",
"ootApplied) return null; bootApplied=n; return d; }\nasync function sync(quiet){\n  var k=sess();\n  try{\n    var d = await",
" boot(k);\n    if(k!==sess()) return;\n    if(d){ S.data = d; S.owner = d.user.id; S.online = true; save(); }\n    if(d && ",
"window.AndroidBridge && AndroidBridge.setPush){ try{ AndroidBridge.setPush(S.server, S.token); }catch(e){} }\n    if(d){ ",
"acDrop('home'); }\n    if(S.owner && pending()){ await flush(); if(k!==sess()) return; d = await boot(k); if(k!==sess()) ",
"return; if(d){ S.data = d; save(); } }\n  }catch(e){ if(k!==sess()) return; if(e.offline){S.online=false} else if(!quiet)",
" toast(e.message); }\n  render();\n}\nvar flushing=null;\nfunction flush(){\n  if(!flushing) flushing=(async function(){\n    ",
"try{\n      var k0=sess(), own0=S.owner;\n      while (true){\n        if (sess()!==k0 || S.owner!==own0) break; // ورود کا",
"ربر دیگر: توقف\n        var idx = S.outbox.findIndex(mine); if (idx<0) break;\n        var it = S.outbox[idx];\n        try",
"{ await api(it.path, it.body); dropQueued(it); } // ثبت شد: روی همان سرور قبلی ذخیره شده، پس حذف از صف درست است\n        ",
"catch(e){\n          if (sess()!==k0 || S.owner!==own0) return; // پاسخ دیررس از نشست قبلی: صف دست نخورد\n          // خطا",
"ی شبکه یا خطای موقت سرور: گزارش در صف می‌ماند\n          if (e.offline || !e.status || e.status>=500 || e.status===401 ||",
" e.status===429){ if(e.offline && sess()===k0) S.online=false; return; }\n          dropQueued(it); toast(e.message);\n   ",
"     }\n      }\n    } catch(e){}\n  })().then(function(){ flushing=null; });\n  return flushing;\n}\n// پیش از هر تغییر، صف ر",
"ا از حافظه دوباره می‌خوانیم تا گزارش‌های تب‌های دیگر پاک نشوند\nfunction queue(path, body){ S.outbox=loadOutbox(); S.outb",
"ox.push({path:path, body:body, server:S.server}); saveOutbox(); }\nfunction sameQ(a,b){ return a.path===b.path && a.serve",
"r===b.server && a.body.id===b.body.id && a.body.updated_at===b.body.updated_at; }\nfunction dropQueued(it){ S.outbox=load",
"Outbox().filter(function(o){ return !sameQ(o,it); }); saveOutbox(); }\n\nfunction logout(expired){\n  if(!expired && pendin",
"g() && !confirm('هنوز '+fa(pending())+' گزارش به سرور نرسیده. با ورود دوباره همین حساب ارسال می‌شوند. خارج می‌شوید؟')) r",
"eturn;\n  if(!expired){ api('logout',{}).catch(function(){}); }\n  S.owner=null; closeModal();\n  if(window.AndroidBridge &",
"& AndroidBridge.clearPush){ try{ AndroidBridge.clearPush(); }catch(e){} }\n  AC.data={}; AC.coach=null; AC.result={}; AC.",
"quiz={}; AC.sub=null;\n  // صف گزارش‌ها نگه داشته می‌شود و فقط با ورود دوباره همان کاربر روی همان سرور ارسال می‌شود\n  S.t",
"oken=''; S.data=null; localStorage.removeItem('session'); localStorage.removeItem('cache'); save();\n  render();\n  if(exp",
"ired) toast('دوباره وارد شوید');\n}\n\n// ---------- صفحه‌های ورود ----------\nfunction viewServer(){\n  return '<div class=\"",
"center card\"><div class=\"logo\">'+LOGO+'</div><h2 style=\"text-align:center\">برنامه کار تیم</h2>'+\n  '<p class=\"muted\">آدر",
"س سرور را که مدیر به شما داده وارد کنید.</p>'+\n  '<label>آدرس سرور</label><input id=\"srv\" dir=\"ltr\" placeholder=\"https:/",
"/team.example.workers.dev\" value=\"'+esc(S.server)+'\">'+\n  '<div id=\"err\" class=\"err\"></div><button class=\"btn full\" oncl",
"ick=\"setServer()\">ادامه</button></div>';\n}\nvar checkingServer=false;\nasync function setServer(){\n  var v=$('#srv').value",
".trim(); if(!v) return;\n  if(!/^https?:\\/\\//i.test(v)) v='https://'+v;\n  if(!okOrigin(v)){ $('#err').textContent='آدرس ب",
"اید فقط دامنه و با https باشد، مثل https://team.example.workers.dev'; return; }\n  if(checkingServer) return; checkingSer",
"ver=true; // فقط یک بررسی آدرس در هر لحظه\n  var prev=S.server, n=++loginSeq; S.server=v.replace(/\\/$/,'');\n  try{\n    va",
"r st=await fetchStatus(); if(n!==loginSeq) return;\n    if(typeof st.needsSetup!=='boolean') throw new Error('این آدرس سر",
"ور برنامه نیست');\n    localStorage.setItem('server',S.server); S.needsSetup=st.needsSetup; render();\n  }\n  catch(e){ if(",
"n!==loginSeq) return; S.server=prev; $('#err').textContent='سرور پیدا نشد: '+e.message; }\n  finally{ checkingServer=fals",
"e; }\n}\nasync function fetchStatus(){ var st=await api('status'); S.host=(st&&st.host)||'cf'; return st; }\nfunction viewL",
"ogin(){\n  if (S.needsSetup && S.host==='wp' && !S.freshSetup) return '<div class=\"center card\"><div class=\"logo\">'+LOGO+",
"'</div><h2 style=\"text-align:center\">سرور جدید روی سایت</h2>'+\n    '<p class=\"muted\">برای آوردن همه اطلاعات (هم‌تیمی‌ها،",
" کارها، گزارش‌ها و درس‌ها) از سرور قبلی، با نام کاربری و رمز مدیر در سرور قبلی وارد شوید. همین حساب، مدیر سرور جدید هم م",
"ی‌شود. اگر سرور قبلی باز نمی‌شود، فیلترشکن را روشن کنید.</p>'+\n    '<label>نام کاربری مدیر</label><input id=\"us\" dir=\"lt",
"r\" autocapitalize=\"off\" autocomplete=\"username\">'+\n    '<label>رمز مدیر</label><input id=\"pw\" type=\"password\" dir=\"ltr\" ",
"autocomplete=\"current-password\">'+\n    '<label>آدرس سرور قبلی</label><input id=\"osrv\" dir=\"ltr\" value=\"'+esc(localStorag",
"e.getItem('old_server')||OLD_SERVER)+'\">'+\n    '<div id=\"err\" class=\"err\"></div><button class=\"btn full\" id=\"mgb\" onclic",
"k=\"doSetupMigrate()\">ورود و انتقال اطلاعات</button>'+\n    '<button class=\"btn ghost full\" onclick=\"S.freshSetup=true;ren",
"der()\">شروع تازه بدون انتقال</button></div>';\n  if (S.needsSetup) return '<div class=\"center card\"><div class=\"logo\">'+L",
"OGO+'</div><h2 style=\"text-align:center\">راه‌اندازی اولیه</h2>'+\n    '<p class=\"muted\">سرور تازه است. حساب مدیر را بسازی",
"د. کارها و هدف‌های سه حوزه به‌صورت نمونه اضافه می‌شوند.</p>'+\n    '<label>نام شما</label><input id=\"nm\" value=\"مدیر\">'+\n",
"    '<label>نام کاربری</label><input id=\"us\" dir=\"ltr\" autocapitalize=\"off\">'+\n    '<label>رمز عبور (حداقل ۶ حرف)</label",
"><input id=\"pw\" type=\"password\" dir=\"ltr\">'+\n    (S.host==='wp'?'<input id=\"sc\" type=\"hidden\" value=\"\">':'<label>کد راه‌",
"اندازی (فقط اگر در Cloudflare متغیر SETUP_CODE گذاشته‌اید)</label><input id=\"sc\" dir=\"ltr\">')+\n    '<div id=\"err\" class=",
"\"err\"></div><button class=\"btn full\" onclick=\"doSetup()\">ساخت حساب مدیر</button></div>';\n  return '<div class=\"center ca",
"rd\"><div class=\"logo\">'+LOGO+'</div><h2 style=\"text-align:center\">ورود</h2>'+\n    '<label>نام کاربری</label><input id=\"u",
"s\" dir=\"ltr\" autocapitalize=\"off\" autocomplete=\"username\">'+\n    '<label>رمز عبور</label><input id=\"pw\" type=\"password\" ",
"dir=\"ltr\" autocomplete=\"current-password\" onkeydown=\"if(event.key===\\'Enter\\')doLogin()\">'+\n    '<div id=\"err\" class=\"er",
"r\"></div><button class=\"btn full\" onclick=\"doLogin()\">ورود</button>'+\n    (BAKED_SERVER.indexOf('__')===0?'<button class",
"=\"btn ghost full\" onclick=\"changeServer()\">تغییر آدرس سرور</button>':'')+'</div>';\n}\nfunction changeServer(){ loginSeq++",
"; S.server=''; localStorage.removeItem('server'); render(); }\nvar loginSeq=0;\nasync function doLogin(){\n  var n=++loginS",
"eq, srv=S.server;\n  try{ var r=await api('login',{username:en($('#us').value.trim()),password:en($('#pw').value)}); if(n",
"===loginSeq && srv===S.server){ if(!okTok(r)) throw new Error('پاسخ نامعتبر از سرور'); afterLogin(r); } }\n  catch(e){ if",
"(n===loginSeq) $('#err').textContent=e.message; }\n}\nfunction okTok(r){ return r && typeof r.token==='string' && r.token.",
"length>0; }\nvar settingUp=false;\nasync function doSetup(){\n  if(settingUp) return; settingUp=true; // فقط یک درخواست راه",
"‌اندازی در هر لحظه\n  var n=++loginSeq, srv=S.server;\n  try{ var r=await api('setup',{name:$('#nm').value.trim(),username",
":en($('#us').value.trim()),password:en($('#pw').value),code:en($('#sc').value.trim())}); if(n!==loginSeq || srv!==S.serv",
"er) return; if(!okTok(r)) throw new Error('پاسخ نامعتبر از سرور'); S.needsSetup=false; afterLogin(r); }\n  catch(e){\n    ",
"if(n!==loginSeq) return;\n    // اگر حساب مدیر را درخواست یا تب دیگری ساخته، به صفحه ورود برمی‌گردیم\n    try{ var st=awai",
"t fetchStatus(); if(n===loginSeq && srv===S.server && st.needsSetup===false){ S.needsSetup=false; render(); toast('سرور ",
"قبلاً راه‌اندازی شده. وارد شوید.'); return; } }catch(e2){}\n    if(n===loginSeq) $('#err').textContent=e.message;\n  }\n  f",
"inally{ settingUp=false; }\n}\nfunction afterLogin(r){ S.token=r.token; S.owner=null; S.data=null; localStorage.setItem('s",
"ession',JSON.stringify({v:2,server:S.server,token:r.token})); localStorage.removeItem('cache'); S.tab=null; render(); sy",
"nc(); }\n\n// ---------- داده‌های کمکی ----------\nfunction me(){ return S.data.user; }\nfunction isAdmin(){ return me().rol",
"e==='admin'; }\nfunction areaName(id){ var a=(S.data.areas||[]).find(function(x){return x.id===id}); return a?a.name:(id|",
"|'—'); }\nfunction userName(id){ var u=(S.data.users||[]).find(function(x){return x.id===id}); return u?u.name:'—'; }\nfun",
"ction myAreas(){ var u=me(); return (u.areas||'').split(',').filter(Boolean); }\nfunction tasksFor(u){\n  var ar=(u.areas|",
"|'').split(',').filter(Boolean);\n  return S.data.tasks.filter(function(t){ return t.active && (t.assignee ? t.assignee==",
"=u.id : ar.indexOf(t.area)>=0); });\n}\nfunction reportFor(uidv, taskId, kind){\n  var d=today(), ws=weekStart(d);\n  var li",
"st=S.data.reports.filter(function(r){ return r.user_id===uidv && r.task_id===taskId && (kind==='daily'? r.date===d : r.d",
"ate>=ws && r.date<=d); });\n  // گزارش‌های صف‌شده‌ی آفلاین\n  // برای نمایش، کش همین نشست هم کافی است (ارسال همچنان فقط با",
" تأیید سرور در mine())\n  var who=S.owner||(S.data&&S.data.user.id);\n  S.outbox.forEach(function(o){ var b=o.body; if(o.s",
"erver===S.server && o.path==='report' && b.user_id===who && b.user_id===uidv && b.task_id===taskId && (kind==='daily'? b",
".date===d : b.date>=ws && b.date<=d)) list.push(b); });\n  // نسخه‌ی در صف (آخرین ویرایش) بر نسخه‌ی سرور همان گزارش مقدم ",
"است\n  var byId={}; list.forEach(function(r){ byId[r.id]=r; });\n  list=Object.keys(byId).map(function(k){ return byId[k];",
" });\n  list.sort(function(a,b){return (b.updated_at||0)-(a.updated_at||0)});\n  return list[0];\n}\n\n// ---------- پنل هم‌ت",
"یمی: امروز ----------\nfunction viewToday(){\n  var u=me(), d=today(), ts=tasksFor(u);\n  var goals=ts.filter(function(t){r",
"eturn t.kind==='goal'}), daily=ts.filter(function(t){return t.kind==='daily'}), weekly=ts.filter(function(t){return t.ki",
"nd==='weekly'});\n  var doneD=daily.filter(function(t){var r=reportFor(u.id,t.id,'daily');return r&&r.status==='done'}).l",
"ength;\n  var h='<div class=\"card goal\"><div class=\"row\"><div class=\"grow\"><div style=\"font-size:13px;opacity:.9\">'+jday(",
"d)+'</div><div style=\"font-size:20px;font-weight:700;margin-top:2px\">سلام '+esc(u.name)+'</div></div>'+\n    '<div style=",
"\"text-align:center\"><div style=\"font-size:26px;font-weight:800\">'+fa(doneD)+'/'+fa(daily.length)+'</div><div style=\"font",
"-size:12px;opacity:.9\">کار امروز</div></div></div>';\n  goals.forEach(function(g){ var r=reportFor(u.id,g.id,'goal'); h+=",
"'<div role=\"button\" tabindex=\"0\" style=\"margin-top:12px;background:rgba(255,255,255,.15);border-radius:10px;padding:10px",
";cursor:pointer\" onclick=\"openReport(\\''+sid(g.id)+'\\')\"><div style=\"font-size:12px;opacity:.85\">🎯 هدف این هفته · '+esc",
"(areaName(g.area))+'</div><div style=\"font-weight:700\">'+esc(g.title)+'</div><div style=\"font-size:13px;opacity:.9\">'+es",
"c(g.target)+'</div>'+(r?'<div style=\"font-size:12px;margin-top:4px\">آخرین گزارش: '+esc(STATUS[r.status]||r.status)+(r.va",
"lue?' · عدد: '+esc(fa(r.value)):'')+'</div>':'')+'</div>'; });\n  h+='</div>';\n  var tl=todayLesson(u);\n  if(tl){ var tr0",
"=lessonReport(u.id,tl.l.id,today());\n    h+='<div class=\"card learn\" role=\"button\" tabindex=\"0\" onclick=\"go(\\'learn\\')\">",
"<div class=\"row\"><div class=\"grow\"><div class=\"muted\">🎓 آموزش امروز · ۱۵ دقیقه</div><div class=\"tt\" style=\"margin-top:2",
"px\">'+esc(tl.l.title)+'</div></div>'+\n      (tr0?'<span class=\"chip '+esc(tr0.status)+'\">'+esc(STATUS[tr0.status]||'')+'",
"</span>':'<span class=\"chip\">شروع ←</span>')+'</div></div>'; }\n  h+=taskCard('کارهای روزانه', daily, 'daily');\n  h+=task",
"Card('کارهای این هفته (تا پنج‌شنبه)', weekly, 'weekly');\n  h+='<button class=\"btn sec full\" onclick=\"openReport(null)\">+",
" گزارش کار دیگر</button>';\n  if(!ts.length) h='<div class=\"card muted\">هنوز کاری برای حوزه شما تعریف نشده. با مدیر هماهن",
"گ کنید.</div>'+h;\n  return h;\n}\nfunction taskCard(title, list, kind){\n  if(!list.length) return '';\n  var u=me(), h='<di",
"v class=\"card\"><h2>'+title+'</h2>', lastArea=null, multi=myAreas().length>1;\n  list.forEach(function(t){\n    if(multi &&",
" t.area!==lastArea){ h+='<div class=\"sect\">'+esc(areaName(t.area))+'</div>'; lastArea=t.area; }\n    var r=reportFor(u.id",
",t.id,kind), st=r?r.status:'';\n    h+='<div class=\"task\" role=\"button\" tabindex=\"0\" onclick=\"openReport(\\''+sid(t.id)+'\\",
"')\"><div class=\"dot '+esc(st)+'\">'+(st==='done'?'✓':st==='partial'?'½':st==='problem'?'!':'')+'</div><div class=\"grow\"><",
"div class=\"tt\">'+esc(t.title)+'</div><div class=\"tg\">🎯 '+esc(t.target)+'</div>'+\n      (r?'<div class=\"tg\"><span class=",
"\"chip '+esc(st)+'\">'+esc(STATUS[st]||st)+'</span>'+(r.value?'<span class=\"chip\">عدد: '+esc(fa(r.value))+'</span>':'')+(r",
".admin_comment?'<span class=\"chip\">💬 نظر مدیر</span>':'')+'</div>':'')+'</div></div>';\n  });\n  return h+'</div>';\n}\nfun",
"ction openReport(taskId){\n  var t=taskId?S.data.tasks.find(function(x){return x.id===taskId}):null, u=me();\n  if(taskId ",
"&& !t) return;\n  var r=t?reportFor(u.id,t.id,t.kind==='daily'?'daily':'weekly'):null;\n  var st=r?r.status:'done';\n  var ",
"h='<div class=\"sheet\"><div class=\"row\"><h2 class=\"grow\" style=\"margin:0\">'+(t?esc(t.title):'گزارش کار دیگر')+'</h2><butt",
"on class=\"btn ghost\" onclick=\"closeModal()\">بستن</button></div>';\n  if(t) h+='<div class=\"muted\" style=\"margin-top:6px\">",
"'+KIND[t.kind]+' · '+esc(areaName(t.area))+'<br>🎯 '+esc(t.target)+'</div>';\n  if(r&&r.admin_comment) h+='<div class=\"cm",
"\">💬 نظر مدیر: '+esc(r.admin_comment)+'</div>';\n  if(!t){ h+='<label>عنوان کار</label><input id=\"rtitle\" placeholder=\"مث",
"لاً بازدید از نمایشگاه\">';\n    var ar=myAreas(); h+='<label>حوزه</label><select id=\"rarea\">'+S.data.areas.map(function(a",
"){return '<option value=\"'+a.id+'\"'+(ar[0]===a.id?' selected':'')+'>'+esc(a.name)+'</option>'}).join('')+'</select>'; }\n",
"  h+='<label>وضعیت</label><div class=\"seg\" id=\"rst\">'+['done','partial','problem'].map(function(k){return '<button class",
"=\"'+k+(k===st?' on':'')+'\" data-k=\"'+k+'\" onclick=\"pickSt(this)\">'+STATUS[k]+'</button>'}).join('')+'</div>';\n  h+='<lab",
"el>نتیجه (عدد) — مثلاً تعداد تماس، فروش، استوری</label><input id=\"rval\" inputmode=\"numeric\" value=\"'+esc(r&&r.value?r.va",
"lue:'')+'\">';\n  h+='<label>توضیح و بازخورد (اگر مشکل دارید بنویسید چه کمکی لازم است)</label><textarea id=\"rnote\">'+esc(r",
"?r.note:'')+'</textarea>';\n  h+='<button class=\"btn full\" onclick=\"sendReport('+(t?'\\''+sid(t.id)+'\\'':'null')+','+(r&&r",
".id&&r.date===today()?'\\''+sid(r.id)+'\\',\\''+sid(r.date)+'\\'':'null')+')\">ثبت گزارش</button></div>';\n  showModal(h);\n}\nf",
"unction pickSt(b){ b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.remove('on')}); b.classList.a",
"dd('on'); }\nfunction sendReport(taskId, existingId, existingDate){\n  var t=taskId?S.data.tasks.find(function(x){return x",
".id===taskId}):null;\n  if(taskId && !t){ toast('این کار را مدیر حذف کرده است. متن را کپی کنید و از «گزارش کار دیگر» ثبت ",
"کنید.'); return; } // فرم باز می‌ماند تا متن از دست نرود\n  var title=t?t.title:($('#rtitle').value.trim());\n  if(!title)",
"{ toast('عنوان کار را بنویسید'); return; }\n  var ex = existingId && S.data.reports.find(function(x){return x.id===existi",
"ngId});\n  var day=today();\n  if (existingDate!==day || (ex && ex.date!==day)) existingId=null; // گزارش دیروز بازنویسی ن",
"شود\n  var b={ id: existingId||uid(), user_id: me().id, task_id: taskId||'', task_title: title, area: t?t.area:$('#rarea'",
").value,\n    date: day, status: $('#rst .on').dataset.k, value: en($('#rval').value.trim()), note: $('#rnote').value.tri",
"m(), updated_at: Date.now() };\n  // به‌روزرسانی فوری در حافظه\n  var i=S.data.reports.findIndex(function(x){return x.id==",
"=b.id});\n  if(i>=0) b.admin_comment=S.data.reports[i].admin_comment, S.data.reports[i]=b; else S.data.reports.unshift(b)",
";\n  try{ queue('report', b); }catch(e){ S.outbox.pop(); toast('ذخیره گزارش روی گوشی ممکن نشد (حافظه پر است). دوباره تلاش",
" کنید.'); return; }\n  save(); closeModal(); render(); toast('گزارش ثبت شد');\n  sync(true);\n}\n\n// ---------- گزارش‌ها (هر",
" دو نقش) ----------\n// گزارش‌های ارسال‌نشده همین کاربر روی همین سرور هم در فهرست دیده شوند (آخرین نسخه هر گزارش)\nfunctio",
"n withPending(reports){\n  var u=S.owner||(S.data&&S.data.user.id), by={};\n  S.outbox.forEach(function(o){ if(o.path==='r",
"eport' && o.server===S.server && o.body && o.body.user_id===u && (!by[o.body.id] || o.body.updated_at>by[o.body.id].upda",
"ted_at)) by[o.body.id]=o.body; });\n  var out=reports.map(function(r){ var p=by[r.id]; if(!p) return r; delete by[r.id]; ",
"return Object.assign({},r,p,{admin_comment:r.admin_comment,_pending:true}); }); // نسخه صف همیشه تازه‌ترین نسخه این کارب",
"ر است\n  Object.keys(by).forEach(function(id){ out.unshift(Object.assign({},by[id],{_pending:true})); });\n  return out.so",
"rt(function(a,b){ return a.date<b.date?1:a.date>b.date?-1:(b.updated_at||0)-(a.updated_at||0); });\n}\nfunction viewReport",
"s(){\n  var f=S.filter, admin=isAdmin();\n  var from=f.from||addDays(today(),-6), to=f.to||today();\n  var list=withPending",
"(S.data.reports).filter(function(r){\n    return r.date>=from && r.date<=to && (!f.user||r.user_id===f.user) && (!f.area|",
"|r.area===f.area) && (!f.status||r.status===f.status) && (admin||r.user_id===me().id);\n  });\n  var h='<div class=\"card\">",
"<div class=\"row\">';\n  h+='<div class=\"grow\"><label>از</label><select onchange=\"S.filter.from=this.value;render()\">'+date",
"Opts(from)+'</select></div>';\n  h+='<div class=\"grow\"><label>تا</label><select onchange=\"S.filter.to=this.value;render()",
"\">'+dateOpts(to)+'</select></div></div><div class=\"row\">';\n  if(admin) h+='<div class=\"grow\"><label>هم‌تیمی</label><sele",
"ct onchange=\"S.filter.user=this.value;render()\"><option value=\"\">همه</option>'+S.data.users.map(function(u){return '<opt",
"ion value=\"'+u.id+'\"'+(f.user===u.id?' selected':'')+'>'+esc(u.name)+'</option>'}).join('')+'</select></div>';\n  h+='<di",
"v class=\"grow\"><label>حوزه</label><select onchange=\"S.filter.area=this.value;render()\"><option value=\"\">همه</option>'+S.",
"data.areas.map(function(a){return '<option value=\"'+a.id+'\"'+(f.area===a.id?' selected':'')+'>'+esc(a.name)+'</option>'}",
").join('')+'</select></div>';\n  h+='<div class=\"grow\"><label>وضعیت</label><select onchange=\"S.filter.status=this.value;r",
"ender()\"><option value=\"\">همه</option>'+Object.keys(STATUS).map(function(k){return '<option value=\"'+k+'\"'+(f.status===k",
"?' selected':'')+'>'+STATUS[k]+'</option>'}).join('')+'</select></div>';\n  h+='</div>'+(admin?'<button class=\"btn sec fu",
"ll\" onclick=\"exportCsv()\">دانلود اکسل (CSV) همین گزارش‌ها</button>':'')+'</div>';\n  h+='<div class=\"card\"><h2>'+fa(list.",
"length)+' گزارش</h2>';\n  if(!list.length) h+='<div class=\"muted\">گزارشی در این بازه نیست.</div>';\n  list.forEach(functio",
"n(r){ h+=repItem(r, admin); });\n  return h+'</div>';\n}\nfunction dateOpts(sel){ var h='', d=today(); for(var i=0;i<45;i++",
"){ var x=addDays(d,-i); h+='<option value=\"'+x+'\"'+(x===sel?' selected':'')+'>'+jday(x)+'</option>'; } return h; }\nfunct",
"ion repItem(r, admin){\n  return '<div class=\"rep\"><div class=\"row\"><div class=\"grow\"><b>'+esc(r.task_title)+'</b> <span ",
"class=\"chip '+esc(r.status)+'\">'+esc(STATUS[r.status]||r.status)+'</span>'+(r.value?'<span class=\"chip\">عدد: '+esc(fa(r.",
"value))+'</span>':'')+(r._pending?'<span class=\"chip\">⏳ در صف ارسال</span>':'')+'</div></div>'+\n    '<div class=\"muted\">",
"'+(admin?esc(userName(r.user_id))+' · ':'')+(isLesson(r)?'🎓 آموزش':esc(areaName(r.area)))+' · '+jday(r.date)+'</div>'+\n",
"    (r.note?'<div style=\"margin-top:4px;font-size:14px\">'+esc(r.note)+'</div>':'')+\n    (r.admin_comment?'<div class=\"cm",
"\">💬 مدیر: '+esc(r.admin_comment)+'</div>':'')+\n    (admin?'<button class=\"btn ghost\" onclick=\"openComment(\\''+sid(r.id)",
"+'\\')\">'+(r.admin_comment?'ویرایش نظر':'نوشتن نظر / بازخورد')+'</button>':'')+'</div>';\n}\nfunction openComment(id){\n  va",
"r r=S.data.reports.find(function(x){return x.id===id});\n  if(!r) return;\n  showModal('<div class=\"sheet\"><h2>نظر مدیر</h",
"2><div class=\"muted\">'+esc(userName(r.user_id))+' · '+esc(r.task_title)+'</div><textarea id=\"cmt\" style=\"margin-top:10px",
"\">'+esc(r.admin_comment||'')+'</textarea><div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=\"save",
"Comment(\\''+sid(id)+'\\')\">ثبت</button><button class=\"btn sec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nas",
"ync function saveComment(id){\n  var c=$('#cmt').value.trim();\n  try{ await api('comment',{id:id,comment:c}); var r=S.dat",
"a.reports.find(function(x){return x.id===id}); if(r) r.admin_comment=c; save(); closeModal(); render(); toast('ثبت شد');",
" }\n  catch(e){ toast(e.message); }\n}\nfunction exportCsv(){\n  var f=S.filter, from=f.from||addDays(today(),-6), to=f.to||",
"today();\n  var rows=[['تاریخ','نام','حوزه','کار','وضعیت','نتیجه (عدد)','توضیح','نظر مدیر']];\n  S.data.reports.filter(fun",
"ction(r){return r.date>=from&&r.date<=to&&(!f.user||r.user_id===f.user)&&(!f.area||r.area===f.area)&&(!f.status||r.statu",
"s===f.status)})\n    .forEach(function(r){ rows.push([jdate(r.date,{year:'numeric',month:'2-digit',day:'2-digit'}),userNa",
"me(r.user_id),areaName(r.area),r.task_title,STATUS[r.status]||r.status,r.value||'',r.note||'',r.admin_comment||'']); });",
"\n  var csv='﻿'+rows.map(function(r){return r.map(function(c){ c=String(c); if(/^[=+\\-@\\t\\r]/.test(c)) c=\"'\"+c; /* جلوگیر",
"ی از اجرای فرمول در اکسل */ return '\"'+c.replace(/\"/g,'\"\"')+'\"'}).join(',')}).join('\\r\\n');\n  if(window.AndroidBridge){ ",
"AndroidBridge.shareFile('gozaresh-'+to+'.csv', btoa(unescape(encodeURIComponent(csv)))); return; }\n  var a=document.crea",
"teElement('a'); a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv); a.download='gozaresh-'+to+'.csv'; documen",
"t.body.appendChild(a); a.click(); a.remove();\n}\n\n// ---------- آموزش روزانه ----------\n// هر روز یک درس ۱۵ دقیقه‌ای: ۵ د",
"قیقه خواندن + ۱۰ دقیقه تمرین عملی، و گزارش تمرین مثل بقیه گزارش‌ها (task_id = شناسه درس)\nvar TOPIC={sales:'فروش',marketi",
"ng:'بازاریابی',service:'خدمات مشتری'};\nfunction isLesson(r){ return r && typeof r.task_id==='string' && r.task_id.indexO",
"f('L-')===0; }\nfunction lessonsFor(u){ var ar=(u.areas||'').split(',').filter(Boolean); return (S.data.lessons||[]).filt",
"er(function(l){ return l.active && (!l.area || ar.indexOf(l.area)>=0); }); }\n// همه گزارش‌های آموزشی این کاربر، با نسخه‌",
"های در صف\nfunction lessonReports(uidv){ return withPending(S.data.reports).filter(function(r){ return r.user_id===uidv &",
"& isLesson(r); }); }\nfunction lessonReport(uidv, lid, date){ return lessonReports(uidv).find(function(r){ return r.task_",
"id===lid && (!date || r.date===date); }); }\nfunction doneSet(uidv){\n  var d={};\n  (S.data.lessonsDone||[]).forEach(funct",
"ion(x){ if(x.user_id===uidv && (!d[x.task_id] || x.date>d[x.task_id])) d[x.task_id]=x.date; });\n  lessonReports(uidv).fo",
"rEach(function(r){ if(r.status==='done' && (!d[r.task_id] || r.date>d[r.task_id])) d[r.task_id]=r.date; });\n  return d;\n",
"}\n// درس امروز: اگر امروز گزارشی ثبت شده همان درس، وگرنه اولین درس کامل‌نشده؛ اگر همه کامل شده، درسی که از همه قدیمی‌تر ",
"مرور شده\nfunction todayLesson(u){\n  var ls=lessonsFor(u); if(!ls.length) return null;\n  var d=today(), tr=lessonReports(",
"u.id).filter(function(r){ return r.date===d; }).sort(function(a,b){return (b.updated_at||0)-(a.updated_at||0)})[0];\n  va",
"r done=doneSet(u.id), l=tr && ls.find(function(x){return x.id===tr.task_id});\n  var review=false;\n  if(!l) l=ls.find(fun",
"ction(x){ return !done[x.id]; });\n  if(!l){ review=true; l=ls.slice().sort(function(a,b){ return done[a.id]<done[b.id]?-",
"1:done[a.id]>done[b.id]?1:0; })[0]; }\n  return { l:l, idx:ls.indexOf(l)+1, total:ls.length, done:ls.filter(function(x){r",
"eturn done[x.id]}).length, review:review };\n}\nfunction viewLearnEmp(){\n  var u=me(), tl=todayLesson(u);\n  if(!tl) return",
" '<div class=\"card muted\">هنوز درسی برای حوزه شما تعریف نشده.</div>';\n  var l=tl.l, r=lessonReport(u.id,l.id,today()), p",
"ct=Math.round(tl.done*100/tl.total);\n  var h='<div class=\"card goal\"><div class=\"row\"><div class=\"grow\"><div class=\"mute",
"d\">🎓 آموزش امروز · ۱۵ دقیقه'+(tl.review?' · مرور':'')+'</div><div style=\"font-size:19px;font-weight:800;margin-top:4px\"",
">'+esc(l.title)+'</div>'+\n    '<div style=\"margin-top:6px\"><span class=\"chip\">'+esc(TOPIC[l.topic]||'')+'</span>'+(l.are",
"a?'<span class=\"chip\">'+esc(areaName(l.area))+'</span>':'')+'</div></div>'+\n    '<div style=\"text-align:center\"><div sty",
"le=\"font-size:22px;font-weight:800\">'+fa(tl.done)+'/'+fa(tl.total)+'</div><div class=\"muted\" style=\"font-size:12px\">درس ",
"کامل‌شده</div></div></div><div class=\"bar\" style=\"margin-top:10px\"><i style=\"width:'+pct+'%\"></i></div></div>';\n  h+='<d",
"iv class=\"card\"><h2>📖 درس (۵ دقیقه)</h2><div class=\"lesson\">'+esc(l.body)+'</div></div>';\n  h+='<div class=\"card ex\"><h",
"2>🛠 تمرین عملی امروز (۱۰ دقیقه)</h2><div class=\"lesson\">'+esc(l.exercise)+'</div>'+\n    (l.metric?'<div class=\"muted\" s",
"tyle=\"margin-top:8px\">عدد گزارش: '+esc(l.metric)+'</div>':'')+\n    (r?'<div class=\"rep\" style=\"margin-top:10px\"><span cl",
"ass=\"chip '+esc(r.status)+'\">'+esc(STATUS[r.status]||'')+'</span>'+(r.value?'<span class=\"chip\">عدد: '+esc(fa(r.value))+",
"'</span>':'')+(r._pending?'<span class=\"chip\">⏳ در صف ارسال</span>':'')+(r.note?'<div style=\"margin-top:4px;font-size:14",
"px\">'+esc(r.note)+'</div>':'')+(r.admin_comment?'<div class=\"cm\">💬 مدیر: '+esc(r.admin_comment)+'</div>':'')+'</div>':'",
"')+\n    '<button class=\"btn full\" onclick=\"openLesson(\\''+sid(l.id)+'\\')\">'+(r?'ویرایش گزارش تمرین':'ثبت گزارش تمرین')+'",
"</button></div>';\n  // فهرست دوره\n  var done=doneSet(u.id), fb={};\n  lessonReports(u.id).forEach(function(x){ if(x.admin",
"_comment && !fb[x.task_id]) fb[x.task_id]=1; });\n  h+='<div class=\"card\"><h2>دوره آموزشی من</h2>';\n  lessonsFor(u).forEa",
"ch(function(x,i){\n    h+='<div class=\"task\" role=\"button\" tabindex=\"0\" onclick=\"readLesson(\\''+sid(x.id)+'\\')\"><div clas",
"s=\"dot '+(done[x.id]?'done':'')+'\">'+(done[x.id]?'✓':fa(i+1))+'</div><div class=\"grow\"><div class=\"tt\">'+esc(x.title)+(x",
".id===l.id?' <span class=\"chip\">امروز</span>':'')+'</div><div class=\"tg\">'+esc(TOPIC[x.topic]||'')+(done[x.id]?' · انجام",
" شد '+jdate(done[x.id],{day:'numeric',month:'long'}):'')+(fb[x.id]?' · 💬 نظر مدیر':'')+'</div></div></div>';\n  });\n  re",
"turn h+'</div>';\n}\n// خواندن هر درس (مرور)؛ گزارش فقط برای درس امروز\nfunction readLesson(id){\n  var l=(S.data.lessons||[",
"]).find(function(x){return x.id===id}); if(!l) return;\n  var u=me(), tl=todayLesson(u), rs=lessonReports(u.id).filter(fu",
"nction(r){return r.task_id===id});\n  var h='<div class=\"sheet\"><div class=\"row\"><h2 class=\"grow\" style=\"margin:0\">'+esc(",
"l.title)+'</h2><button class=\"btn ghost\" onclick=\"closeModal()\">بستن</button></div>'+\n    '<div class=\"lesson\" style=\"ma",
"rgin-top:10px\">'+esc(l.body)+'</div><div class=\"sect\">🛠 تمرین</div><div class=\"lesson\">'+esc(l.exercise)+'</div>';\n  rs",
".slice(0,3).forEach(function(r){ h+=repItem(r,false); });\n  if(tl && tl.l.id===id) h+='<button class=\"btn full\" onclick=",
"\"openLesson(\\''+sid(id)+'\\')\">ثبت گزارش تمرین</button>';\n  showModal(h+'</div>');\n}\nfunction openLesson(id){\n  var l=(S.",
"data.lessons||[]).find(function(x){return x.id===id}); if(!l) return;\n  var u=me(), r=lessonReport(u.id,id,today()), st=",
"r?r.status:'done';\n  var h='<div class=\"sheet\"><div class=\"row\"><h2 class=\"grow\" style=\"margin:0\">گزارش تمرین</h2><butto",
"n class=\"btn ghost\" onclick=\"closeModal()\">بستن</button></div><div class=\"muted\" style=\"margin-top:6px\">🎓 '+esc(l.title",
")+'</div>';\n  h+='<label>وضعیت</label><div class=\"seg\" id=\"rst\">'+['done','partial','problem'].map(function(k){return '<",
"button class=\"'+k+(k===st?' on':'')+'\" data-k=\"'+k+'\" onclick=\"pickSt(this)\">'+(k==='problem'?'سؤال یا مشکل دارم':STATUS",
"[k])+'</button>'}).join('')+'</div>';\n  h+='<label>'+esc(l.metric||'نتیجه (عدد)')+'</label><input id=\"rval\" inputmode=\"n",
"umeric\" value=\"'+esc(r&&r.value?r.value:'')+'\">';\n  h+='<label>چه کار کردی، نتیجه چه شد و چه یاد گرفتی؟</label><textarea",
" id=\"rnote\" rows=\"5\">'+esc(r?r.note:'')+'</textarea>';\n  h+='<button class=\"btn full\" onclick=\"sendLesson(\\''+sid(id)+'\\",
"','+(r?'\\''+sid(r.id)+'\\'':'null')+')\">ثبت گزارش</button></div>';\n  showModal(h);\n}\nfunction sendLesson(id, existingId){",
"\n  var l=(S.data.lessons||[]).find(function(x){return x.id===id});\n  if(!l){ toast('این درس را مدیر حذف کرده است.'); ret",
"urn; }\n  var note=$('#rnote').value.trim(), st=$('#rst .on').dataset.k;\n  if(st==='done' && note.length<10){ toast('در چ",
"ند جمله بنویسید چه کار کردید و نتیجه چه شد'); return; }\n  var day=today(), ex=existingId && lessonReport(me().id,id,day)",
";\n  var b={ id:(ex&&ex.id)||uid(), user_id:me().id, task_id:id, task_title:'آموزش: '+l.title, area:l.area||'', date:day,",
" status:st, value:en($('#rval').value.trim()), note:note, updated_at:Date.now() };\n  var i=S.data.reports.findIndex(func",
"tion(x){return x.id===b.id});\n  if(i>=0) b.admin_comment=S.data.reports[i].admin_comment, S.data.reports[i]=b; else S.da",
"ta.reports.unshift(b);\n  try{ queue('report', b); }catch(e){ toast('ذخیره گزارش روی گوشی ممکن نشد (حافظه پر است). دوباره",
" تلاش کنید.'); return; }\n  save(); closeModal(); render(); toast(st==='done'?'آفرین! تمرین امروز ثبت شد':'گزارش ثبت شد')",
";\n  sync(true);\n}\n// مدیر: پیشرفت هم‌تیمی‌ها، گزارش‌های تمرین و ویرایش درس‌ها\nfunction viewLearnAdmin(){\n  var d=today()",
", emps=S.data.users.filter(function(u){return u.role!=='admin'&&u.active});\n  var h='<div class=\"card\"><h2>🎓 پیشرفت آمو",
"زش هم‌تیمی‌ها</h2>';\n  if(!emps.length) h+='<div class=\"muted\">هنوز هم‌تیمی‌ای ندارید.</div>';\n  else { h+='<table><tr><",
"th>نام</th><th>امروز</th><th>پیشرفت دوره</th><th>آخرین تمرین</th></tr>';\n    emps.forEach(function(u){\n      var ls=less",
"onsFor(u), done=doneSet(u.id), n=ls.filter(function(x){return done[x.id]}).length, pct=ls.length?Math.round(n*100/ls.len",
"gth):0;\n      var rs=lessonReports(u.id), t=rs.find(function(r){return r.date===d}), last=rs[0];\n      h+='<tr><td><b>'+",
"esc(u.name)+'</b></td><td>'+(t?'<span class=\"chip '+esc(t.status)+'\">'+esc(STATUS[t.status]||'')+'</span>':'<span class=",
"\"chip\">—</span>')+'</td><td>'+fa(n)+'/'+fa(ls.length)+'<div class=\"bar\"><i style=\"width:'+pct+'%\"></i></div></td><td>'+(",
"last?jdate(last.date,{day:'numeric',month:'long'}):'—')+'</td></tr>';\n    }); h+='</table>'; }\n  h+='</div>';\n  var rece",
"nt=withPending(S.data.reports).filter(isLesson).slice(0,20);\n  h+='<div class=\"card\"><h2>گزارش‌های تمرین (برای بازخورد)<",
"/h2>'+(recent.length?recent.map(function(r){return repItem(r,true)}).join(''):'<div class=\"muted\">هنوز گزارش تمرینی نیام",
"ده.</div>')+'</div>';\n  h+='<button class=\"btn full\" style=\"margin:0 0 12px\" onclick=\"editLesson(null)\">+ درس جدید</butt",
"on><div class=\"card\"><h2>درس‌ها (به همین ترتیب، هر روز یکی)</h2>';\n  (S.data.lessons||[]).forEach(function(l,i){\n    h+=",
"'<div class=\"task\" role=\"button\" tabindex=\"0\" onclick=\"editLesson(\\''+sid(l.id)+'\\')\" style=\"'+(l.active?'':'opacity:.45",
"')+'\"><div class=\"dot\">'+fa(i+1)+'</div><div class=\"grow\"><div class=\"tt\">'+esc(l.title)+'</div><div class=\"tg\">'+esc(TO",
"PIC[l.topic]||'')+' · '+(l.area?esc(areaName(l.area)):'همه حوزه‌ها')+(l.active?'':' · غیرفعال')+'</div></div></div>';\n  ",
"});\n  return h+'</div>';\n}\nfunction editLesson(id){\n  var l=id?(S.data.lessons||[]).find(function(x){return x.id===id}):",
"{area:'',topic:'sales',title:'',body:'',exercise:'',metric:'',active:1};\n  if(!l) return;\n  showModal('<div class=\"sheet",
"\"><h2>'+(id?'ویرایش درس':'درس جدید')+'</h2>'+\n    '<label>عنوان</label><input id=\"ltitle\" value=\"'+esc(l.title)+'\">'+\n  ",
"  '<label>موضوع</label><select id=\"ltopic\">'+Object.keys(TOPIC).map(function(k){return '<option value=\"'+k+'\"'+(k===l.to",
"pic?' selected':'')+'>'+TOPIC[k]+'</option>'}).join('')+'</select>'+\n    '<label>برای کدام حوزه؟</label><select id=\"lare",
"a\"><option value=\"\">همه حوزه‌ها</option>'+S.data.areas.map(function(a){return '<option value=\"'+a.id+'\"'+(a.id===l.area?",
"' selected':'')+'>'+esc(a.name)+'</option>'}).join('')+'</select>'+\n    '<label>متن درس (حدود ۵ دقیقه خواندن)</label><te",
"xtarea id=\"lbody\" rows=\"10\">'+esc(l.body)+'</textarea>'+\n    '<label>تمرین عملی (حدود ۱۰ دقیقه)</label><textarea id=\"lex",
"\" rows=\"4\">'+esc(l.exercise)+'</textarea>'+\n    '<label>عددی که در گزارش می‌خواهید</label><input id=\"lmet\" value=\"'+esc(",
"l.metric)+'\" placeholder=\"مثلاً تعداد تماس\">'+\n    '<label><input type=\"checkbox\" id=\"lact\" style=\"width:auto\" '+(l.acti",
"ve?'checked':'')+'> فعال</label>'+\n    '<div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=\"saveL",
"esson('+(id?'\\''+sid(id)+'\\'':'null')+')\">ذخیره</button>'+(id?'<button class=\"btn danger\" onclick=\"delLesson(\\''+sid(id)",
"+'\\')\">حذف</button>':'')+'<button class=\"btn sec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function",
" saveLesson(id){\n  var b={id:id||'L-'+uid(),title:$('#ltitle').value.trim(),topic:$('#ltopic').value,area:$('#larea').va",
"lue,body:$('#lbody').value.trim(),exercise:$('#lex').value.trim(),metric:$('#lmet').value.trim(),active:$('#lact').check",
"ed?1:0};\n  if(!b.title||!b.body||!b.exercise) return toast('عنوان، متن درس و تمرین لازم است');\n  try{ await api('lesson'",
",b); closeModal(); await sync(true); toast('ذخیره شد'); }catch(e){ toast(e.message); }\n}\nasync function delLesson(id){\n ",
" if(!confirm('این درس حذف شود؟ گزارش‌های تمرین قبلی می‌مانند.')) return;\n  try{ await api('lesson',{id:id,delete:true});",
" closeModal(); await sync(true); }catch(e){ toast(e.message); }\n}\n\n// ---------- پنل مدیر: داشبورد ----------\nfunction v",
"iewDash(){\n  var d=today(), ws=weekStart(d), emps=S.data.users.filter(function(u){return u.role!=='admin'&&u.active});\n ",
" var wr=S.data.reports.filter(function(r){return r.date>=ws && r.date<=d});\n  var tr=S.data.reports.filter(function(r){r",
"eturn r.date===d});\n  var h='<div class=\"card\"><h2>امروز، '+jday(d)+'</h2><div class=\"stats\">'+\n    stat(tr.length,'گزار",
"ش امروز')+stat(emps.filter(function(u){return !tr.some(function(r){return r.user_id===u.id})}).length,'بدون گزارش امروز'",
")+\n    stat(wr.filter(function(r){return r.status==='done'}).length,'انجام‌شده این هفته')+stat(wr.filter(function(r){ret",
"urn r.status==='problem'}).length,'مشکل این هفته')+'</div>'+\n    '<div class=\"muted\" style=\"margin-top:8px;cursor:pointe",
"r\" role=\"button\" tabindex=\"0\" onclick=\"go(\\'learn\\')\">🎓 آموزش امروز: '+fa(emps.filter(function(u){return tr.some(functi",
"on(r){return r.user_id===u.id&&isLesson(r)&&r.status==='done'})}).length)+' از '+fa(emps.length)+' هم‌تیمی تمرین را انجا",
"م دادند ←</div></div>';\n  h+='<div class=\"card\"><h2>عملکرد هم‌تیمی‌ها (هفته از شنبه '+jdate(ws,{day:'numeric',month:'lon",
"g'})+')</h2>';\n  if(!emps.length) h+='<div class=\"muted\">هنوز هم‌تیمی‌ای اضافه نکرده‌اید. از تب «تیم» هم‌تیمی بسازید.</d",
"iv>';\n  else { h+='<table><tr><th>نام</th><th>امروز</th><th>روزانه امروز</th><th>هفته</th><th>مشکل</th></tr>';\n    emps.",
"forEach(function(u){\n      var ts=tasksFor(u), daily=ts.filter(function(t){return t.kind==='daily'});\n      var dd=daily",
".filter(function(t){return tr.some(function(r){return r.user_id===u.id&&r.task_id===t.id&&r.status==='done'})}).length;\n",
"      var uw=wr.filter(function(r){return r.user_id===u.id}), pct=daily.length?Math.round(dd*100/daily.length):0;\n      ",
"h+='<tr onclick=\"S.filter={user:\\''+sid(u.id)+'\\'};go(\\'reports\\')\" style=\"cursor:pointer\"><td><b>'+esc(u.name)+'</b><di",
"v class=\"muted\">'+(u.areas||'').split(',').filter(Boolean).map(function(a){return esc(areaName(a))}).join('، ')+'</div><",
"/td><td>'+fa(tr.filter(function(r){return r.user_id===u.id}).length)+'</td><td>'+fa(dd)+'/'+fa(daily.length)+'<div class",
"=\"bar\"><i style=\"width:'+pct+'%\"></i></div></td><td>'+fa(uw.filter(function(r){return r.status==='done'}).length)+' از '",
"+fa(uw.length)+'</td><td style=\"color:var(--bad)\">'+fa(uw.filter(function(r){return r.status==='problem'}).length)+'</td",
"></tr>';\n    }); h+='</table>'; }\n  h+='</div>';\n  // اهداف هفته\n  var goals=S.data.tasks.filter(function(t){return t.ac",
"tive&&t.kind==='goal'});\n  if(goals.length){ h+='<div class=\"card\"><h2>🎯 هدف‌های این هفته</h2>'; goals.forEach(function",
"(g){\n    var rs=wr.filter(function(r){return r.task_id===g.id}).sort(function(a,b){return b.updated_at-a.updated_at});\n ",
"   h+='<div class=\"rep\"><b>'+esc(g.title)+'</b><div class=\"muted\">'+esc(areaName(g.area))+' · '+esc(g.target)+'</div>'+(",
"rs.length?rs.slice(0,3).map(function(r){return '<div style=\"font-size:13px\">'+esc(userName(r.user_id))+': <span class=\"c",
"hip '+esc(r.status)+'\">'+esc(STATUS[r.status]||r.status)+'</span>'+(r.value?' عدد '+esc(fa(r.value)):'')+' '+esc(r.note|",
"|'')+'</div>'}).join(''):'<div class=\"muted\">هنوز گزارشی نیامده</div>')+'</div>'; }); h+='</div>'; }\n  var probs=wr.filt",
"er(function(r){return r.status==='problem'});\n  if(probs.length){ h+='<div class=\"card\"><h2 style=\"color:var(--bad)\">⚠️ ",
"کارهای مشکل‌دار این هفته</h2>'; probs.forEach(function(r){h+=repItem(r,true)}); h+='</div>'; }\n  h+='<div class=\"card\"><",
"h2>آخرین گزارش‌ها</h2>'; tr.slice(0,15).forEach(function(r){h+=repItem(r,true)}); if(!tr.length) h+='<div class=\"muted\">",
"امروز هنوز گزارشی نیامده.</div>'; h+='</div>';\n  return h;\n}\nfunction stat(n,l){return '<div class=\"stat\"><b>'+fa(n)+'</",
"b><span class=\"muted\">'+l+'</span></div>'}\n\n// ---------- پنل مدیر: کارها ----------\nfunction viewTasks(){\n  var h='<but",
"ton class=\"btn full\" style=\"margin:0 0 12px\" onclick=\"editTask(null)\">+ کار یا هدف جدید</button>';\n  S.data.areas.forEac",
"h(function(a){\n    var ts=S.data.tasks.filter(function(t){return t.area===a.id});\n    h+='<div class=\"card\"><h2>'+esc(a.",
"name)+'</h2>';\n    ['goal','daily','weekly'].forEach(function(k){ var l=ts.filter(function(t){return t.kind===k}); if(!l",
".length) return;\n      h+='<div class=\"sect\">'+KIND[k]+'</div>';\n      l.forEach(function(t){ h+='<div class=\"task\" oncl",
"ick=\"editTask(\\''+sid(t.id)+'\\')\" style=\"'+(t.active?'':'opacity:.45')+'\"><div class=\"grow\"><div class=\"tt\">'+esc(t.titl",
"e)+'</div><div class=\"tg\">🎯 '+esc(t.target)+(t.assignee?' · فقط برای '+esc(userName(t.assignee)):'')+(t.active?'':' · غ",
"یرفعال')+'</div></div></div>'; });\n    });\n    if(!ts.length) h+='<div class=\"muted\">کاری تعریف نشده</div>';\n    h+='</d",
"iv>';\n  });\n  h+='<div class=\"card\"><h2>حوزه‌ها</h2>'+S.data.areas.map(function(a){return '<div class=\"row\" style=\"margi",
"n-bottom:6px\"><input value=\"'+esc(a.name)+'\" id=\"ar_'+sid(a.id)+'\" class=\"grow\" style=\"width:auto\"><button class=\"btn se",
"c\" onclick=\"saveArea(\\''+sid(a.id)+'\\')\">ذخیره</button></div>'}).join('')+\n    '<div class=\"row\"><input id=\"ar_new\" plac",
"eholder=\"حوزه جدید\" class=\"grow\" style=\"width:auto\"><button class=\"btn\" onclick=\"saveArea(null)\">افزودن</button></div></",
"div>';\n  return h;\n}\nfunction editTask(id){\n  var t=id?S.data.tasks.find(function(x){return x.id===id}):{kind:'daily',ar",
"ea:(S.data.areas[0]||{}).id,active:1,title:'',target:'',assignee:''};\n  if(!t) return;\n  var emps=S.data.users.filter(fu",
"nction(u){return u.role!=='admin'});\n  showModal('<div class=\"sheet\"><h2>'+(id?'ویرایش کار':'کار جدید')+'</h2>'+\n    '<l",
"abel>حوزه</label><select id=\"tarea\">'+S.data.areas.map(function(a){return '<option value=\"'+a.id+'\"'+(a.id===t.area?' se",
"lected':'')+'>'+esc(a.name)+'</option>'}).join('')+'</select>'+\n    '<label>نوع</label><select id=\"tkind\">'+Object.keys(",
"KIND).map(function(k){return '<option value=\"'+k+'\"'+(k===t.kind?' selected':'')+'>'+KIND[k]+'</option>'}).join('')+'</s",
"elect>'+\n    '<label>کار</label><input id=\"ttitle\" value=\"'+esc(t.title)+'\">'+\n    '<label>هدف / عدد مورد انتظار</label>",
"<textarea id=\"ttarget\">'+esc(t.target)+'</textarea>'+\n    '<label>برای چه کسی؟</label><select id=\"tassg\"><option value=\"",
"\">همه هم‌تیمی‌های این حوزه</option>'+emps.map(function(u){return '<option value=\"'+u.id+'\"'+(u.id===t.assignee?' selecte",
"d':'')+'>'+esc(u.name)+'</option>'}).join('')+'</select>'+\n    '<label><input type=\"checkbox\" id=\"tact\" style=\"width:aut",
"o\" '+(t.active?'checked':'')+'> فعال</label>'+\n    '<div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" on",
"click=\"saveTask('+(id?'\\''+sid(id)+'\\'':'null')+')\">ذخیره</button>'+(id?'<button class=\"btn danger\" onclick=\"delTask(\\''",
"+sid(id)+'\\')\">حذف</button>':'')+'<button class=\"btn sec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync ",
"function saveTask(id){\n  var b={id:id||uid(),area:$('#tarea').value,kind:$('#tkind').value,title:$('#ttitle').value.trim",
"(),target:$('#ttarget').value.trim(),assignee:$('#tassg').value,active:$('#tact').checked?1:0};\n  if(!b.title) return to",
"ast('عنوان کار را بنویسید');\n  try{ await api('task',b); closeModal(); await sync(true); toast('ذخیره شد'); }catch(e){ t",
"oast(e.message); }\n}\nasync function delTask(id){\n  if(!confirm('این کار حذف شود؟ گزارش‌های قبلی آن می‌مانند.')) return;\n",
"  try{ await api('task',{id:id,delete:true}); closeModal(); await sync(true); }catch(e){ toast(e.message); }\n}\nasync fun",
"ction saveArea(id){\n  var name=$(id?'#ar_'+id:'#ar_new').value.trim(); if(!name) return;\n  try{ await api('area',{id:id|",
"|uid(),name:name}); await sync(true); toast('ذخیره شد'); }catch(e){ toast(e.message); }\n}\n\n// ---------- پنل مدیر: تیم -",
"---------\nfunction viewTeam(){\n  var h='<button class=\"btn full\" style=\"margin:0 0 12px\" onclick=\"editUser(null)\">+ هم‌ت",
"یمی جدید</button><div class=\"card\"><h2>اعضای تیم</h2>';\n  S.data.users.forEach(function(u){\n    h+='<div class=\"task\" on",
"click=\"editUser(\\''+sid(u.id)+'\\')\" style=\"'+(u.active?'':'opacity:.45')+'\"><div class=\"dot\" style=\"background:var(--pl)",
";border-color:var(--pl);color:var(--p)\">'+esc(u.name.charAt(0))+'</div><div class=\"grow\"><div class=\"tt\">'+esc(u.name)+(",
"u.role==='admin'?' <span class=\"chip\">مدیر</span>':'')+(u.active?'':' <span class=\"chip\">غیرفعال</span>')+'</div><div cl",
"ass=\"tg\" dir=\"ltr\" style=\"text-align:right\">'+esc(u.username)+'</div><div class=\"tg\">'+(u.areas||'').split(',').filter(B",
"oolean).map(function(a){return esc(areaName(a))}).join('، ')+'</div></div></div>';\n  });\n  h+='</div><div class=\"card\"><",
"h2>نصب برای هم‌تیمی‌ها</h2><div class=\"muted\">فایل APK را برای هم‌تیمی‌ها بفرستید. در اولین اجرا این آدرس را وارد کنند (",
"اگر از قبل در اپ نیست):</div><div dir=\"ltr\" style=\"margin-top:8px;font-weight:700;word-break:break-all;user-select:all\">",
"'+esc(S.server)+'</div><div class=\"muted\" style=\"margin-top:6px\">روی آیفون یا کامپیوتر هم همین آدرس را در مرورگر باز کنی",
"د.</div></div>';\n  return h;\n}\nfunction editUser(id){\n  var u=id?S.data.users.find(function(x){return x.id===id}):{name:",
"'',username:'',role:'employee',areas:'',active:1};\n  if(!u) return;\n  var ar=(u.areas||'').split(',');\n  showModal('<div",
" class=\"sheet\"><h2>'+(id?'ویرایش':'هم‌تیمی جدید')+'</h2>'+\n    '<label>نام</label><input id=\"unm\" value=\"'+esc(u.name)+'",
"\">'+\n    '<label>نام کاربری (انگلیسی)</label><input id=\"uus\" dir=\"ltr\" autocapitalize=\"off\" value=\"'+esc(u.username)+'\">",
"'+\n    '<label>'+(id?'رمز جدید (خالی بگذارید تا عوض نشود)':'رمز عبور')+'</label><input id=\"upw\" dir=\"ltr\">'+\n    '<label",
">نقش</label><select id=\"url\"><option value=\"employee\"'+(u.role!=='admin'?' selected':'')+'>هم‌تیمی</option><option value",
"=\"admin\"'+(u.role==='admin'?' selected':'')+'>مدیر</option></select>'+\n    '<label>حوزه‌های کاری</label>'+S.data.areas.m",
"ap(function(a){return '<label style=\"color:var(--t);margin:6px 0\"><input type=\"checkbox\" class=\"uar\" value=\"'+a.id+'\" st",
"yle=\"width:auto\" '+(ar.indexOf(a.id)>=0?'checked':'')+'> '+esc(a.name)+'</label>'}).join('')+\n    '<label><input type=\"c",
"heckbox\" id=\"uact\" style=\"width:auto\" '+(u.active?'checked':'')+'> فعال (هم‌تیمی غیرفعال نمی‌تواند وارد شود)</label>'+\n ",
"   '<div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=\"saveUser('+(id?'\\''+sid(id)+'\\'':'null')+",
"')\">ذخیره</button><button class=\"btn sec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function saveUse",
"r(id){\n  var b={id:id||uid(),name:$('#unm').value.trim(),username:en($('#uus').value.trim()),password:en($('#upw').value",
"),role:$('#url').value,\n    areas:Array.prototype.map.call(document.querySelectorAll('.uar:checked'),function(x){return ",
"x.value}).join(','),active:$('#uact').checked?1:0,isNew:!id};\n  if(!b.name||!b.username) return toast('نام و نام کاربری ",
"لازم است');\n  if(!id && b.password.length<4) return toast('رمز حداقل ۴ حرف باشد');\n  try{ await api('user',b); closeModa",
"l(); await sync(true); toast('ذخیره شد'); }catch(e){ toast(e.message); }\n}\n\n// ---------- حساب من ----------\nfunction vi",
"ewMe(){\n  var u=me();\n  return '<div class=\"card\"><h2>'+esc(u.name)+'</h2><div class=\"muted\" dir=\"ltr\" style=\"text-align",
":right\">'+esc(u.username)+'</div><div class=\"muted\">'+(u.role==='admin'?'مدیر':'هم‌تیمی')+' · '+myAreas().map(function(a",
"){return esc(areaName(a))}).join('، ')+'</div></div>'+\n    '<div class=\"card\"><h2>تغییر رمز</h2><label>رمز فعلی</label><",
"input id=\"op\" type=\"password\" dir=\"ltr\"><label>رمز جدید</label><input id=\"np\" type=\"password\" dir=\"ltr\"><button class=\"b",
"tn full\" onclick=\"chPass()\">تغییر رمز</button></div>'+\n    (u.role==='admin' && S.data && S.data.host==='wp' ? viewMigra",
"te() : '')+\n    '<div class=\"card\"><div class=\"muted\">سرور: <span dir=\"ltr\">'+esc(S.server)+'</span></div><button class=",
"\"btn danger full\" onclick=\"logout()\">خروج از حساب</button></div>';\n}\n// ---------- انتقال اطلاعات از سرور قبلی (Cloudfla",
"re) به سرور سایت ----------\nfunction viewMigrate(){\n  var old=localStorage.getItem('old_server')||OLD_SERVER;\n  return '",
"<div class=\"card\"><h2>انتقال اطلاعات از سرور قبلی</h2><div class=\"muted\">کارکنان، کارها، گزارش‌های ۶۲ روز اخیر و درس‌ها ",
"از سرور قبلی به همین سرور منتقل می‌شوند. اگر سرور قبلی باز نمی‌شود، فیلترشکن را روشن کنید. تکرار انتقال، چیزی را دو بار ",
"ثبت نمی‌کند.</div>'+\n    '<label>آدرس سرور قبلی</label><input id=\"mg_s\" dir=\"ltr\" value=\"'+esc(old)+'\">'+\n    '<label>نا",
"م کاربری مدیر در سرور قبلی</label><input id=\"mg_u\" dir=\"ltr\" autocomplete=\"off\">'+\n    '<label>رمز مدیر در سرور قبلی</la",
"bel><input id=\"mg_p\" type=\"password\" dir=\"ltr\" autocomplete=\"off\">'+\n    '<label>رمز موقت برای کارکنان (اختیاری)</label>",
"<input id=\"mg_t\" dir=\"ltr\" autocomplete=\"off\" placeholder=\"خالی: هر کس با رمز قبلی خودش وارد می‌شود\">'+\n    '<div class=",
"\"muted\" style=\"font-size:12px\">هر هم‌تیمی می‌تواند با رمز قبلی خودش وارد شود (تا وقتی سرور قبلی در دسترس است). اگر رمز م",
"وقت بگذارید، با آن هم می‌توانند وارد شوند و بعد از تب «حساب» عوضش کنند.</div>'+\n    '<button class=\"btn full\" id=\"mg_b\" ",
"onclick=\"doMigrate()\">شروع انتقال</button><div id=\"mg_r\"></div></div>';\n}\nvar OLD_SERVER='https://jolly-credit-6c74.alim",
"odares39.workers.dev';\n// ورود به سرور قبلی با حساب مدیر و گرفتن همه اطلاعات (فقط خواندن)\nasync function oldServerData(s",
"rv, username, password, step){\n  if(!okOrigin(srv)) throw new Error('آدرس سرور قبلی درست نیست (با https شروع شود)');\n  i",
"f(srv===S.server.replace(/\\/$/,'')) throw new Error('آدرس سرور قبلی همین سرور است');\n  var tok='';\n  async function old(",
"path, body){\n    var o={method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json'}};\n    if(tok) o",
".headers['Authorization']='Bearer '+tok;\n    if(body!==undefined) o.body=JSON.stringify(body);\n    var r; try{ r=await f",
"etch(srv+'/api/'+path,o); }catch(e){ throw new Error('سرور قبلی در دسترس نیست. فیلترشکن را روشن کنید و دوباره بزنید.'); ",
"}\n    var j={}; try{ j=await r.json(); }catch(e){}\n    if(!r.ok) throw new Error((j.error||('خطای سرور قبلی ('+r.status+",
"')'))+' (سرور قبلی)');\n    return j;\n  }\n  step('در حال ورود به سرور قبلی…');\n  var l=await old('login',{username:userna",
"me,password:password});\n  tok=l.token; if(!tok) throw new Error('ورود به سرور قبلی ناموفق بود');\n  if(!l.user || l.user.",
"role!=='admin'){ old('logout',{}).catch(function(){}); throw new Error('این حساب در سرور قبلی مدیر نیست'); }\n  step('در ",
"حال گرفتن اطلاعات…');\n  var d=await old('bootstrap');\n  old('logout',{}).catch(function(){});\n  return { user:l.user, da",
"ta:{users:d.users||[],areas:d.areas||[],tasks:d.tasks||[],reports:d.reports||[],lessons:d.lessons||[],lessonsDone:d.less",
"onsDone||[]} };\n}\n// راه‌اندازی سرور جدید با همان حساب مدیر قبلی و انتقال همه اطلاعات در یک قدم\nasync function doSetupMi",
"grate(){\n  var btn=$('#mgb'), err=$('#err'), srv=$('#osrv').value.trim().replace(/\\/+$/,''), un=en($('#us').value.trim()",
").toLowerCase(), pw=en($('#pw').value);\n  if(!un||!pw) return; if(btn.disabled) return; btn.disabled=true; err.textConte",
"nt='';\n  var step=function(m){ err.textContent=m; };\n  try{\n    var o=await oldServerData(srv, un, pw, step);\n    if(pw.",
"length<6) throw new Error('رمز مدیر قبلی کوتاه‌تر از ۶ حرف است. «شروع تازه» را بزنید و بعد از تب «حساب» اطلاعات را منتقل",
" کنید.');\n    step('در حال ساخت حساب مدیر در سرور جدید…');\n    var r=await api('setup',{name:o.user.name||'مدیر',usernam",
"e:un,password:pw,code:''});\n    if(!okTok(r)) throw new Error('پاسخ نامعتبر از سرور');\n    S.token=r.token; localStorage",
".setItem('old_server',srv);\n    step('در حال ذخیره اطلاعات در سرور جدید…');\n    var m=null; try{ m=await api('migrate',{",
"server:srv,tempPassword:'',data:o.data}); }catch(e){ toast('حساب ساخته شد ولی انتقال کامل نشد: '+e.message+' — از تب «حس",
"اب» دوباره بزنید.'); }\n    S.needsSetup=false; afterLogin(r);\n    if(m&&m.stats) toast('✅ منتقل شد: '+fa(m.stats.users+m",
".stats.merged)+' نفر، '+fa(m.stats.reports)+' گزارش');\n  }catch(e){ err.textContent=e.message; btn.disabled=false; }\n}\na",
"sync function doMigrate(){\n  var srv=$('#mg_s').value.trim().replace(/\\/+$/,''), btn=$('#mg_b'), out=$('#mg_r');\n  btn.d",
"isabled=true;\n  try{\n    var o=await oldServerData(srv, en($('#mg_u').value.trim()).toLowerCase(), en($('#mg_p').value),",
" function(m){ out.textContent=m; });\n    out.textContent='در حال ذخیره در سرور جدید…';\n    var r=await api('migrate',{se",
"rver:srv,tempPassword:en($('#mg_t').value.trim()),data:o.data});\n    localStorage.setItem('old_server',srv);\n    var st=",
"r.stats||{};\n    out.innerHTML='<div class=\"rep\">✅ انتقال انجام شد: '+fa(st.users||0)+' هم‌تیمی تازه، '+fa(st.tasks||0)+",
"' کار، '+fa(st.reports||0)+' گزارش، '+fa(st.lessons||0)+' درس.</div>';\n    $('#mg_p').value=''; await sync(true);\n  }cat",
"ch(e){ out.textContent=''; toast(e.message); }\n  btn.disabled=false;\n}\nasync function chPass(){\n  try{ await api('passwo",
"rd',{old:en($('#op').value),new:en($('#np').value)}); toast('رمز تغییر کرد'); $('#op').value=$('#np').value=''; }catch(e",
"){ toast(e.message); }\n}\n\n// ---------- محتوا: ادیتور خودکار ریلز، ایده‌ها، تقویم، راهنما، چک‌لیست ----------\nvar CONTEN",
"T = {\"pillars\":[null,{\"t\":\"نمونه‌کار و نصب\",\"share\":\"۳۰٪\",\"why\":\"«کیفیتش واقعاً خوب است؟»\",\"shots\":[\"بار زدن در کارگاه (",
"شات باز)\",\"ورود به مغازه و تراز کردن\",\"روشن شدن چراغ یخچال (نزدیک)\",\"چیدن گوشت یا محصول\",\"دماسنج یا کنترلر (نزدیک)\",\"نما",
"ی کامل مغازه از بیرون\",\"صاحب مغازه پشت ویترین\"]},{\"t\":\"آموزش و راهنمای خرید\",\"share\":\"۲۵٪\",\"why\":\"«به قیمتش می‌ارزد؟» و ",
"«اشتباه نخرم»\",\"shots\":[\"گوینده کنار یخچال، نمای متوسط، رو به دوربین\",\"نکته ۱ با نمای نزدیک مربوط\",\"نکته ۲ با نمای نزدیک",
" مربوط\",\"نکته ۳ با نمای نزدیک مربوط\",\"گوینده: دعوت به دایرکت\"]},{\"t\":\"پشت صحنه ساخت و کیفیت\",\"share\":\"۲۰٪\",\"why\":\"«کیفیت",
"ش واقعاً خوب است؟»\",\"shots\":[\"جرقه جوش در نمای خیلی نزدیک\",\"برش و خم ورق\",\"پولیش استیل\",\"عایق‌کاری\",\"نصب موتور\",\"نصب شیش",
"ه\",\"یخچال تمام‌شده با چراغ روشن، دوربین آرام دورش بچرخد\"]},{\"t\":\"رضایت مشتری\",\"share\":\"۱۵٪\",\"why\":\"«بعد از خرید پشتم هست",
"ند؟»\",\"shots\":[\"صاحب مغازه رو به دوربین (۱۵ ثانیه حرف)\",\"یخچال در حال کار در مغازه\",\"نمای نزدیک محصول داخل یخچال\",\"دست د",
"ادن یا تحویل\"]},{\"t\":\"پیشنهاد و فروش\",\"share\":\"۱۰٪\",\"why\":\"«الان بخرم؟»\",\"shots\":[\"یخچال‌های آماده در انبار (شات باز)\",\"",
"هر یخچال جداگانه با چراغ روشن\",\"جزئیات مهم (نزدیک)\",\"متن پیشنهاد روی تصویر\"]}],\"ideas\":[{\"n\":1,\"p\":1,\"f\":\"ریلز\",\"t\":\"تحو",
"یل و نصب یخچال در یک قصابی، از بار زدن تا روشن شدن چراغ\",\"h\":\"«این یخچال امروز صبح از کارگاه رفت، ببینید الان کجاست»\"},{",
"\"n\":2,\"p\":1,\"f\":\"ریلز/کاروسل\",\"t\":\"قبل و بعد یک مغازه\",\"h\":\"تصویر مغازه‌ی خالی، بعد یک کات به مغازه‌ی کامل\"},{\"n\":3,\"p\":",
"1,\"f\":\"ریلز\",\"t\":\"تور ۳۰ ثانیه‌ای یک پروتئینی تجهیزشده\",\"h\":\"«همه‌ی تجهیزات این پروتئینی کار ماست»\"},{\"n\":4,\"p\":1,\"f\":\"ر",
"یلز\",\"t\":\"آشپزخانه‌ی یک فست‌فود که ما تجهیز کردیم\",\"h\":\"«آشپزخانه‌ی ۱۲ متری، همه چیز سفارشی»\"},{\"n\":5,\"p\":1,\"f\":\"ریلز\",\"",
"t\":\"۵ نصب این ماه در یک ویدیو\",\"h\":\"«این ماه کجاها بودیم؟»\"},{\"n\":6,\"p\":1,\"f\":\"ریلز\",\"t\":\"یخچال در شب با چراغ روشن، از ب",
"یرون مغازه\",\"h\":\"نمای شب مغازه، بدون حرف، با متن «ویترینی که مشتری را صدا می‌زند»\"},{\"n\":7,\"p\":1,\"f\":\"کاروسل\",\"t\":\"کاروس",
"ل جزئیات یک پروژه (ابعاد، تعداد طبقه، رنگ نور)\",\"h\":\"اسلاید اول: عکس کامل + «پروژه‌ی قصابی ... در یک نگاه»\"},{\"n\":8,\"p\":",
"1,\"f\":\"ریلز\",\"t\":\"یخچالی که ۵ سال پیش ساختیم، هنوز کار می‌کند\",\"h\":\"«۵ سال پیش این را ساختیم. رفتیم ببینیم چه شکلی شده»\"",
"},{\"n\":9,\"p\":2,\"f\":\"ریلز/کاروسل\",\"t\":\"۳ اشتباه رایج موقع خرید یخچال قصابی\",\"h\":\"«قبل از خرید یخچال قصابی، این ۳ اشتباه ر",
"ا نکنید»\"},{\"n\":10,\"p\":2,\"f\":\"ریلز\",\"t\":\"چطور بفهمیم استیل خوب است؟\",\"h\":\"«با یک آهنربا می‌شود فهمید؟ بیایید امتحان کنیم",
"» (فقط اگر استادکار تأیید کرد)\"},{\"n\":11,\"p\":2,\"f\":\"کاروسل\",\"t\":\"تک‌درب یا ویترینی؟ کدام برای مغازه‌ی شما؟\",\"h\":\"«تک‌درب",
" یا ویترینی؟ جوابش به این ۳ سؤال بستگی دارد»\"},{\"n\":12,\"p\":2,\"f\":\"کاروسل\",\"t\":\"دمای درست برای گوشت قرمز، مرغ، لبنیات (عد",
"دها با تأیید فنی)\",\"h\":\"«یخچال شما روی چند درجه است؟»\"},{\"n\":13,\"p\":2,\"f\":\"ریلز\",\"t\":\"چرا گوشت در ویترین رنگ می‌بازد؟\",\"",
"h\":\"«اگر گوشت ویترین شما تیره می‌شود، این را ببینید»\"},{\"n\":14,\"p\":2,\"f\":\"کاروسل\",\"t\":\"برای باز کردن فست‌فود چه تجهیزاتی",
" لازم است؟\",\"h\":\"«فهرست کامل تجهیزات یک فست‌فود کوچک»\"},{\"n\":15,\"p\":2,\"f\":\"ریلز\",\"t\":\"نگهداری روزانه از یخچال: تمیز کردن",
" کندانسور، لاستیک در\",\"h\":\"«این کار ۵ دقیقه‌ای عمر یخچال را زیاد می‌کند»\"},{\"n\":16,\"p\":2,\"f\":\"ریلز\",\"t\":\"چرا شیشه‌ی ویتر",
"ین بخار می‌کند و راه حلش\",\"h\":\"«شیشه‌ی یخچال شما هم بخار می‌کند؟»\"},{\"n\":17,\"p\":2,\"f\":\"کاروسل\",\"t\":\"یخچال با موتور داخل ",
"یا موتور جدا؟\",\"h\":\"«موتور داخل یا جدا؟ فرقش در قبض برق و گرمای مغازه»\"},{\"n\":18,\"p\":2,\"f\":\"ریلز\",\"t\":\"اندازه‌ی یخچال را",
" چطور انتخاب کنیم؟\",\"h\":\"«متر بیاورید، این ۳ اندازه را بگیرید»\"},{\"n\":19,\"p\":2,\"f\":\"ریلز\",\"t\":\"چرا ارزان‌ترین یخچال گران",
"‌ترین می‌شود\",\"h\":\"«این یخچال ارزان بود، ببینید بعد از یک سال چه شد» (با نمونه‌ی واقعی تعمیری)\"},{\"n\":20,\"p\":2,\"f\":\"ریلز",
"\",\"t\":\"پاسخ به سؤال یک مشتری از دایرکت\",\"h\":\"اسکرین‌شات سؤال (بدون نام) روی صفحه + «جواب این سؤال را همه باید بدانند»\"},",
"{\"n\":21,\"p\":3,\"f\":\"ریلز\",\"t\":\"ساخت یک یخچال از ورق تا تحویل، در ۳۰ ثانیه\",\"h\":\"«از یک ورق استیل تا یخچال آماده»\"},{\"n\":2",
"2,\"p\":3,\"f\":\"ریلز\",\"t\":\"نمای نزدیک جوشکاری و پولیش\",\"h\":\"جرقه‌ی جوش در تاریکی، بدون حرف، با صدای طبیعی کارگاه\"},{\"n\":23,",
"\"p\":3,\"f\":\"ریلز\",\"t\":\"عایق‌کاری: چیزی که دیده نمی‌شود ولی مهم است\",\"h\":\"«داخل دیواره‌ی یخچال چه خبر است؟»\"},{\"n\":24,\"p\":",
"3,\"f\":\"ریلز\",\"t\":\"تست دما قبل از تحویل\",\"h\":\"دماسنج در حال پایین آمدن + «هیچ یخچالی بدون این تست بیرون نمی‌رود»\"},{\"n\":2",
"5,\"p\":3,\"f\":\"ریلز\",\"t\":\"معرفی استادکار و سابقه‌اش\",\"h\":\"«۲۰ سال است فقط یخچال می‌سازد» (عدد واقعی)\"},{\"n\":26,\"p\":3,\"f\":\"",
"ریلز\",\"t\":\"یک روز در کارگاه\",\"h\":\"«ساعت ۷ صبح، کارگاه»\"},{\"n\":27,\"p\":3,\"f\":\"کاروسل\",\"t\":\"قطعاتی که استفاده می‌کنیم و چرا",
"\",\"h\":\"«چرا این موتور را انتخاب کردیم؟»\"},{\"n\":28,\"p\":3,\"f\":\"ریلز\",\"t\":\"ساخت سفارشی: اندازه‌گیری تا ساخت\",\"h\":\"«آشپزخانه",
"‌اش جا نداشت، برایش این را ساختیم»\"},{\"n\":29,\"p\":4,\"f\":\"ریلز\",\"t\":\"صحبت ۱۵ ثانیه‌ای صاحب مغازه\",\"h\":\"خود مشتری: «چرا از ",
"این‌جا خریدم؟»\"},{\"n\":30,\"p\":4,\"f\":\"کاروسل/استوری\",\"t\":\"اسکرین‌شات پیام‌های تشکر (با اجازه، بدون شماره)\",\"h\":\"«این‌ها را",
" مشتری‌ها فرستاده‌اند»\"},{\"n\":31,\"p\":4,\"f\":\"ریلز\",\"t\":\"مشتری‌ای که دوباره خرید کرد\",\"h\":\"«دومین مغازه‌اش را هم با ما تجه",
"یز کرد»\"},{\"n\":32,\"p\":4,\"f\":\"ریلز\",\"t\":\"خدمات پس از فروش واقعی\",\"h\":\"«ساعت ۱۰ شب زنگ زد، این کار را کردیم»\"},{\"n\":33,\"p\"",
":4,\"f\":\"کاروسل\",\"t\":\"نقشه‌ی مشتری‌ها در شهر\",\"h\":\"«در این محله‌ها یخچال ما کار می‌کند»\"},{\"n\":34,\"p\":5,\"f\":\"ریلز/استوری\"",
",\"t\":\"موجودی آماده‌ی تحویل این هفته\",\"h\":\"«این ۳ یخچال آماده‌ی تحویل فوری است»\"},{\"n\":35,\"p\":5,\"f\":\"کاروسل\",\"t\":\"پکیج را",
"ه‌اندازی فست‌فود یا قصابی\",\"h\":\"«همه‌ی تجهیزات قصابی، یکجا»\"},{\"n\":36,\"p\":5,\"f\":\"استوری/کاروسل\",\"t\":\"شرایط پرداخت یا اقس",
"اط (اگر داریم)\",\"h\":\"«خرید یخچال با شرایط ...»\"},{\"n\":37,\"p\":5,\"f\":\"ریلز\",\"t\":\"مشاوره‌ی رایگان اندازه‌گیری\",\"h\":\"«قبل از",
" خرید، می‌آییم مغازه‌تان را متر می‌کنیم»\"},{\"n\":38,\"p\":5,\"f\":\"ریلز\",\"t\":\"پیشنهاد فصل (قبل از تابستان، قبل از عید و محرم ",
"که فروش گوشت بالاست)\",\"h\":\"«قبل از شلوغی عید، یخچالتان را آماده کنید»\"},{\"n\":39,\"p\":5,\"f\":\"کاروسل\",\"t\":\"مقایسه‌ی قیمت با",
" کیفیت: چه چیزی در قیمت ما هست\",\"h\":\"«وقتی قیمت می‌دهیم، این‌ها داخلش است»\"},{\"n\":40,\"p\":5,\"f\":\"کاروسل\",\"t\":\"سؤال‌های پر",
"تکرار در یک پست (پین شود)\",\"h\":\"«۱۰ سؤال که هر روز از ما می‌پرسند»\"}],\"guide\":[{\"t\":\"هدف محتوا\",\"b\":\"هدف ما لایک نیست؛ ا",
"ین است که صاحب قصابی، پروتئینی یا فست‌فود به ما اعتماد کند و پیام بدهد یا زنگ بزند. پس مهم‌ترین عدد، تعداد دایرکت و تماس",
"ی است که از اینستاگرام می‌آید.\\n\\nمشتری یخچال صنعتی سه ترس دارد: «کیفیتش خوب است؟»، «بعد از خرید پشتم هستند؟»، «به قیمتش",
" می‌ارزد؟». هر پست باید به یکی جواب بدهد.\"},{\"t\":\"مخاطب‌های ما\",\"b\":\"• قصاب: گوشت رنگ نبازد، یخچال جادار و کم‌مصرف، ظاهر",
" شیک. با نصب واقعی، دماسنج و جوش‌های تمیز قانع می‌شود.\\n• پروتئینی و سوپر: ویترین جذاب و نور خوب. با قبل و بعد چیدمان و ",
"مقایسه مدل‌ها قانع می‌شود.\\n• فست‌فود و رستوران: سرعت، بهداشت، جای کم. با آشپزخانه واقعی و ساخت سفارشی قانع می‌شود.\\n• ک",
"سی که تازه مغازه باز می‌کند: نمی‌داند چه بخرد. با راهنمای خرید و «اشتباه‌های رایج» قانع می‌شود.\\n\\nقبل از هر محتوا بپرسی",
"د: این را برای کدام‌شان می‌سازم؟\"},{\"t\":\"عددهای فنی\",\"b\":\"دما، گرید استیل، برند موتور، گاز، گارانتی و زمان ساخت را فقط ا",
"ز روی برگه‌ای بگویید که مدیر تأیید کرده. یک عدد اشتباه در ویدیو اعتماد را از بین می‌برد. هوش مصنوعی ادیتور هم عدد از خود",
"ش نمی‌سازد؛ اگر عدد می‌خواهید، خودتان در توضیح بنویسید.\"},{\"t\":\"تحقیق: ایده از کجا بیاوریم\",\"b\":\"۱. دفتر سؤال‌ها (مهم‌تر",
"ین): هر سؤال مشتری در دایرکت، تلفن یا حضوری را با کلمات خودش بنویسید. هر سؤال یعنی یک ویدیو.\\n۲. پیج‌های مشابه: «یخچال ق",
"صابی»، «یخچال ویترینی»، «استیل صنعتی»، «تجهیزات فست فود» را جستجو کنید. در ریلزهای هر پیج، آن‌هایی را پیدا کنید که بازدی",
"دشان ۳ برابر بقیه است. موضوع و ۳ ثانیه اولشان را بنویسید. کپی نکنید؛ ایده را با محصول خودمان بسازید.\\n۳. کامنت‌های پیج‌ه",
"ای دیگر: شکایت از رقیب یعنی فرصت نشان دادن نقطه قوت ما.\\n۴. آمار خودمان: موضوعی که بیشترین دایرکت را آورد، با زاویه جدید",
" دوباره بسازید.\"},{\"t\":\"فرمول ریلز ۴ قسمتی\",\"b\":\"۱. قلاب (۰ تا ۳ ثانیه): جذاب‌ترین تصویر + جمله‌ای که کنجکاوی بسازد.\\n۲.",
" مشکل (۳ تا ۸ ثانیه): درد مشتری.\\n۳. راه‌حل و نمایش: هر ۲ تا ۳ ثانیه یک شات.\\n۴. دعوت (۲ ثانیه آخر): «برای قیمت، کلمه قی",
"مت را دایرکت کنید».\\n\\nادیتور خودکار همین فرمول را اجرا می‌کند؛ شما فقط کلیپ‌های خوب بگیرید و بگویید چه می‌خواهید.\"},{\"t",
"\":\"فیلمبرداری با موبایل\",\"b\":\"• لنز را تمیز کنید. گوشی عمودی، 1080p یا 4K با ۳۰ فریم.\\n• نور روز از کنار یا روبه‌رو؛ فلا",
"ش خاموش؛ چراغ یخچال همیشه روشن.\\n• استیل مثل آینه است: با زاویه ۴۵ درجه بگیرید، لباس تیره بپوشید، اثر انگشت را پاک کنید.",
"\\n• با دو دست یا سه‌پایه، حرکت آرام. انگشت را روی صفحه نگه دارید تا فوکوس و نور قفل شود.\\n• هر شات ۵ تا ۸ ثانیه بگیرید؛ ",
"ادیتور خودش وسط آن را برمی‌دارد.\\n• برای هر سوژه ۵ شات: باز، متوسط، نزدیک (جوش، دماسنج)، دست (باز کردن در)، آدم.\\n• صدا:",
" جای ساکت، گوشی نزدیک دهان. اشتباه کردید، مکث کنید و دوباره بگویید.\\n• از مشتری اجازه بگیرید. شماره تلفن و پلاک نباید دی",
"ده شود.\"},{\"t\":\"عکاسی محصول: ۸ عکس\",\"b\":\"۱. روبه‌رو، کامل و صاف\\n۲. زاویه ۴۵ درجه (بهترین برای اسلاید اول)\\n۳. داخل با چ",
"راغ روشن، پر از محصول\\n۴. نزدیک از جوش و لبه\\n۵. دماسنج با عدد خوانا\\n۶. لولا، دستگیره، لاستیک در\\n۷. در مغازه واقعی با ",
"آدم کنارش\\n۸. شب با چراغ یخچال\\n\\nشبکه دوربین روشن، زوم دیجیتال نه، از هر زاویه ۳ عکس. کاروسل با اندازه ۴:۵.\"},{\"t\":\"کپش",
"ن و هشتگ\",\"b\":\"کپشن ۴ قسمتی: خط اول کنجکاوی‌برانگیز، ۲ تا ۴ خط توضیح، مشخصات تأییدشده، یک دعوت مشخص. ادیتور کپشن را هم م",
"ی‌نویسد؛ قبل از انتشار یک بار بخوانید و درستش کنید.\\n\\n۵ تا ۸ هشتگ دقیقاً مرتبط: #یخچال_قصابی #یخچال_ویترینی #استیل_صنعت",
"ی #تجهیزات_قصابی #تجهیزات_فست_فود #یخچال_صنعتی + هشتگ شهر. موقعیت مکانی را بزنید و با اجازه، مشتری را تگ کنید.\"},{\"t\":\"ا",
"ستوری روزانه\",\"b\":\"هر روز ۳ تا ۵ استوری: پشت صحنه کارگاه، نظرسنجی («نور سفید یا گرم؟»)، استیکر سؤال (جواب‌ها ایده ریلز ه",
"فته بعد)، بازنشر پست جدید، تحویل امروز یا موجودی، پیام تشکر مشتری با اجازه.\\n\\nهایلایت‌ها: نمونه‌کار قصابی، پروتئینی، فس",
"ت‌فود، ساخت، رضایت، سؤالات، تماس.\"},{\"t\":\"بعد از انتشار\",\"b\":\"ساعت اول کنار گوشی باشید و به همه کامنت‌ها جواب بدهید. به ",
"«قیمت؟» در دایرکت با سؤال جواب بدهید («برای چه مغازه‌ای؟ چه اندازه‌ای؟») و اسم و شماره را برای فروش ثبت کنید.\\n\\nجمعه بر",
"ای هر پست بنویسید: بازدید، ارسال، ذخیره، کامنت، دایرکت قیمت، فروش.\\n• بازدید کم: قلاب ضعیف بود.\\n• بازدید خوب ولی دایرکت",
" نه: دعوت یا مخاطب اشتباه.\\n• ذخیره و ارسال بالا: کاربردی بود؛ با زاویه جدید تکرار کنید.\\n\\nقانون ۳ پست برنده: هر ماه ۳ ",
"پستی که بیشترین دایرکت را آوردند، ماه بعد از هر کدام ۲ نسخه جدید بسازید.\"}],\"routine\":[[\"شنبه\",\"تحقیق و برنامه: دفتر سؤا",
"ل‌ها، پیج‌های مشابه، انتخاب ۵ ایده از بخش ایده‌ها\"],[\"یکشنبه\",\"روز فیلمبرداری و عکاسی برای کل هفته (فهرست شات هر ایده را",
" ببینید)\"],[\"دوشنبه\",\"ساخت ۲ ریلز با ادیتور + ۱ کاروسل\"],[\"سه‌شنبه\",\"ساخت بقیه + انتشار ریلز ۱\"],[\"چهارشنبه\",\"انتشار کار",
"وسل ۱\"],[\"پنج‌شنبه\",\"انتشار ریلز ۲\"],[\"جمعه\",\"انتشار ریلز ۳ یا کاروسل ۲ + گزارش آمار هفته\"],[\"هر روز\",\"۳ تا ۵ استوری، جو",
"اب کامنت و دایرکت در کمتر از ۱ ساعت، نوشتن سؤال‌های جدید\"]],\"cal\":[[21,40,1,9],[6,11,24,29],[4,14,13,34],[2,12,25,20]],\"",
"checks\":{\"publish\":[\"۳ ثانیه اول جذاب است و متن قلاب روی تصویر هست\",\"ویدیو واضح است؛ لرزش و تاریکی ندارد\",\"متن‌ها غلط ام",
"لایی ندارند\",\"عددهای فنی و قیمت را مدیر تأیید کرده\",\"اجازه مشتری گرفته شده؛ شماره و پلاک دیده نمی‌شود\",\"کپشن: خط اول جذا",
"ب، دعوت، ۵ تا ۸ هشتگ، موقعیت مکانی\",\"کاور ریلز انتخاب شده\",\"بعد از انتشار در استوری بازنشر شد\"],\"shoot\":[\"فهرست شات‌ها ه",
"مراهم است\",\"گوشی شارژ و حافظه خالی دارد\",\"سه‌پایه و دستمال میکروفایبر\",\"با مشتری یا کارگاه هماهنگ شده\",\"از هر سوژه ۵ نوع",
" شات (باز، متوسط، نزدیک، دست، آدم)\",\"۸ عکس استاندارد هر محصول\",\"فیلم‌ها را قبل از رفتن یک بار نگاه کردم\"]}};\nvar NB = wi",
"ndow.AndroidBridge;\nfunction canEdit(){ try{ return !!(NB && NB.canEdit && NB.canEdit()); }catch(e){ return false; } }\nv",
"ar R = { sub:'reel', clips:[], prompt:'', target:25, contact:localStorage.getItem('reel_contact')||'', plan:null, busy:'",
"', progress:0, done:null, err:'', note:'', guide:-1, pillar:0 };\nfunction setSub(s){ R.sub=s; render(); window.scrollTo(",
"0,0); }\nfunction viewContent(){\n  var subs=[['reel','🎬 ساخت ریلز'],['ideas','💡 ایده‌ها'],['plan','🗓 برنامه'],['guide'",
",'📘 راهنما'],['check','☑ چک‌لیست']];\n  var h='<div class=\"subtabs\">'+subs.map(function(s){return '<button class=\"'+(R.s",
"ub===s[0]?'on':'')+'\" onclick=\"setSub(\\''+s[0]+'\\')\">'+s[1]+'</button>'}).join('')+'</div>';\n  return h+({reel:viewReel,",
"ideas:viewIdeas,plan:viewPlanWeek,guide:viewGuide,check:viewChecks}[R.sub]||viewReel)();\n}\n\n// --- ادیتور ---\nfunction v",
"iewReel(){\n  var h='';\n  if(!canEdit()) h+='<div class=\"card muted\">ساخت ویدیو فقط داخل اپ اندروید کار می‌کند. بقیه بخش‌",
"ها (ایده‌ها، برنامه، راهنما) همین‌جا هم هست.</div>';\n  h+='<div class=\"card\"><h2>۱. کلیپ‌ها را به ترتیب انتخاب کنید</h2>",
"<div class=\"muted\">هر شات ۵ تا ۸ ثانیه کافی است. برای هر کلیپ یکی دو کلمه بنویسید که چیست (مثلاً «جوش»، «نصب در مغازه»)؛",
" هوش مصنوعی بهتر می‌چیند.</div>';\n  R.clips.forEach(function(c,i){\n    h+='<div class=\"clip\">'+(c.thumb?'<img src=\"'+esc",
"(c.thumb)+'\" alt=\"\">':'<div class=\"noimg\">🎞</div>')+\n      '<div class=\"grow\"><div class=\"muted\">کلیپ '+fa(i+1)+' · '+f",
"a(Math.round(c.dur))+' ثانیه</div><input value=\"'+esc(c.label)+'\" placeholder=\"این کلیپ چیست؟\" oninput=\"R.clips['+i+'].l",
"abel=this.value;R.plan=null\"></div>'+\n      '<div class=\"cbtn\"><button class=\"btn ghost\" aria-label=\"بالا\" onclick=\"mvCl",
"ip('+i+',-1)\">▲</button><button class=\"btn ghost\" aria-label=\"حذف\" onclick=\"rmClip('+i+')\">✕</button></div></div>';\n  })",
";\n  h+='<button class=\"btn sec full\" onclick=\"pickClips()\"'+(canEdit()&&!R.busy?'':' disabled')+'>'+(R.clips.length?'➕ ا",
"فزودن کلیپ':'🎞 انتخاب کلیپ از گالری')+'</button></div>';\n  h+='<div class=\"card\"><h2>۲. بگویید چه ویدیویی می‌خواهید</h2",
">'+\n    '<textarea id=\"rp\" placeholder=\"مثلاً: ویدیوی نصب یخچال ویترینی در قصابی آقای رضایی در محله نارمک. اولش چراغ روش",
"ن شدن را نشان بده. آخرش بگو برای قیمت دایرکت بدهند.\" oninput=\"R.prompt=this.value;R.plan=null\">'+esc(R.prompt)+'</textar",
"ea>'+\n    '<div class=\"row\" style=\"margin-top:8px\"><label style=\"margin:0\">طول ویدیو</label><select style=\"width:auto\" o",
"nchange=\"R.target=+this.value;R.plan=null\">'+[15,25,35,45,60].map(function(n){return '<option value=\"'+n+'\"'+(R.target==",
"=n?' selected':'')+'>'+fa(n)+' ثانیه</option>'}).join('')+'</select></div>'+\n    '<label>آیدی یا شماره برای آخر ویدیو (ا",
"ختیاری)</label><input value=\"'+esc(R.contact)+'\" placeholder=\"مثلاً ‎@yakhchal_am یا ۰۹۱۲…\" oninput=\"R.contact=this.valu",
"e;localStorage.setItem(\\'reel_contact\\',this.value)\">'+\n    '<button class=\"btn full\" onclick=\"makePlan()\"'+(R.clips.len",
"gth&&!R.busy?'':' disabled')+'>'+(R.busy==='plan'?'در حال فکر کردن…':'✨ ساخت نقشه با هوش مصنوعی')+'</button>'+\n    (R.er",
"r&&!R.plan?'<div class=\"err\">'+esc(R.err)+'</div>':'')+'</div>';\n  if(R.plan) h+=viewPlanCard();\n  return h;\n}\nfunction ",
"viewPlanCard(){\n  var p=R.plan, h='<div class=\"card\"><h2>۳. نقشه ویدیو را ببینید و اگر خواستید عوض کنید</h2>';\n  if(p.no",
"te) h+='<div class=\"muted\" style=\"margin-bottom:8px\">ℹ️ '+esc(p.note)+'</div>';\n  h+='<label>متن قلاب (۳ ثانیه اول)</lab",
"el><input value=\"'+esc(p.hook)+'\" oninput=\"R.plan.hook=this.value\">';\n  p.segments.forEach(function(s,i){\n    var c=R.cl",
"ips[s.clip]; if(!c) return;\n    h+='<div class=\"clip\">'+(c.thumb?'<img src=\"'+esc(c.thumb)+'\" alt=\"\">':'<div class=\"noim",
"g\">🎞</div>')+'<div class=\"grow\"><div class=\"muted\">شات '+fa(i+1)+' · کلیپ '+fa(s.clip+1)+\n      ' · <input class=\"num\" ",
"type=\"number\" step=\"0.5\" min=\"1\" max=\"'+Math.floor(c.dur)+'\" value=\"'+(Math.round(s.seconds*2)/2)+'\" oninput=\"R.plan.seg",
"ments['+i+'].seconds=+this.value||1\"> ثانیه</div>'+\n      '<input value=\"'+esc(s.text)+'\" placeholder=\"متن روی تصویر (اخ",
"تیاری)\" oninput=\"R.plan.segments['+i+'].text=this.value\"></div></div>';\n  });\n  h+='<label>دعوت آخر ویدیو</label><input ",
"value=\"'+esc(p.cta)+'\" oninput=\"R.plan.cta=this.value\">'+\n    '<div class=\"row\" style=\"margin-top:10px\"><label style=\"ma",
"rgin:0\" class=\"grow\">صدای خود کلیپ‌ها بماند؟</label><div class=\"seg\" style=\"width:150px\"><button class=\"'+(p.keepAudio?'",
"on done':'')+'\" onclick=\"R.plan.keepAudio=true;render()\">بله</button><button class=\"'+(!p.keepAudio?'on done':'')+'\" onc",
"lick=\"R.plan.keepAudio=false;render()\">بی‌صدا</button></div></div>'+\n    '<div class=\"muted\" style=\"margin-top:4px\">بی‌ص",
"دا را وقتی بزنید که می‌خواهید موقع انتشار در اینستاگرام موزیک بگذارید.</div>'+\n    '<label>رنگ و نور</label><div class=\"",
"seg\">'+[['natural','طبیعی'],['bright','روشن'],['vivid','پررنگ']].map(function(l){return '<button class=\"'+(p.look===l[0]",
"?'on done':'')+'\" onclick=\"R.plan.look=\\''+l[0]+'\\';render()\">'+l[1]+'</button>'}).join('')+'</div>'+\n    '<div class=\"m",
"uted\" style=\"margin-top:8px\">طول تقریبی: '+fa(Math.round(planSeconds()))+' ثانیه</div>';\n  if(R.busy==='render') h+='<di",
"v class=\"bar big\"><i id=\"rprog\" style=\"width:'+R.progress+'%\"></i></div><div class=\"muted\" id=\"rptxt\">در حال ساخت ویدیو…",
" '+fa(R.progress)+'٪ (صفحه را نبندید)</div><button class=\"btn sec full\" onclick=\"NB.cancelReel()\">لغو</button>';\n  else ",
"h+='<button class=\"btn full\" onclick=\"renderReel()\"'+(canEdit()&&!R.busy?'':' disabled')+'>🎬 ساخت ویدیو</button>';\n  if",
"(R.err&&R.plan) h+='<div class=\"err\">'+esc(R.err)+'</div>';\n  h+='</div>';\n  if(R.done) h+='<div class=\"card goal\"><h2>✅",
" ویدیو آماده است</h2><div class=\"muted\">'+(R.done.saved?'در گالری، پوشه «AM Reels» هم ذخیره شد. ':'')+'حجم: '+fa(R.done.",
"mb)+' مگابایت</div>'+\n    '<div class=\"row\" style=\"margin-top:10px\"><button class=\"btn\" onclick=\"NB.playReel()\">▶ پخش</b",
"utton><button class=\"btn\" onclick=\"NB.shareReel(true)\">📤 اینستاگرام</button><button class=\"btn sec\" onclick=\"NB.shareRe",
"el(false)\">ارسال…</button></div></div>';\n  h+='<div class=\"card\"><h2>کپشن پیشنهادی</h2><textarea style=\"min-height:150px",
"\" oninput=\"R.plan.caption=this.value\">'+esc(p.caption)+'</textarea><button class=\"btn sec full\" onclick=\"copyCaption()\">",
"📋 کپی کپشن</button>'+\n    '<div class=\"muted\" style=\"margin-top:8px\">قبل از انتشار، عددها را با برگه فنی چک کنید و چک‌ل",
"یست انتشار را بزنید.</div></div>';\n  return h;\n}\nfunction planSeconds(){ return (R.plan?R.plan.segments.reduce(function(",
"a,s){return a+(+s.seconds||0)},0):0)+2.5; }\nfunction pickClips(){ if(!canEdit()) return; R.err=''; NB.pickVideos(); }\nfu",
"nction mvClip(i,d){ var j=i+d; if(j<0||j>=R.clips.length) return; var t=R.clips[i]; R.clips[i]=R.clips[j]; R.clips[j]=t;",
" R.plan=null; R.done=null; render(); }\nfunction rmClip(i){ R.clips.splice(i,1); R.plan=null; R.done=null; render(); }\nas",
"ync function makePlan(){\n  if(!R.clips.length||R.busy) return;\n  R.busy='plan'; R.err=''; R.done=null; render();\n  try{\n",
"    var p=await api('reel-plan',{prompt:R.prompt,target:R.target,contact:R.contact,clips:R.clips.map(function(c){return ",
"{dur:c.dur,label:c.label}})});\n    if(!p||!Array.isArray(p.segments)||!p.segments.length) throw new Error('نقشه‌ای ساخته",
" نشد؛ دوباره امتحان کنید.');\n    R.plan={hook:String(p.hook||''),cta:String(p.cta||''),caption:String(p.caption||''),loo",
"k:p.look||'bright',keepAudio:p.keepAudio!==false,note:p.note||'',\n      segments:p.segments.filter(function(s){return R.",
"clips[s.clip]}).map(function(s){return {clip:s.clip,seconds:+s.seconds||3,text:String(s.text||'')}})};\n  }catch(e){ R.er",
"r=e.message||String(e); }\n  R.busy=''; render();\n}\n// برنامه‌ی دقیق برش برای اپ اندروید: از وسط هر کلیپ به اندازه‌ی ثانی",
"ه‌ی خواسته‌شده\nfunction trim(c, sec){\n  var d=Math.max(0.5,c.dur), s=Math.max(0.8,Math.min(sec,d-0.1));\n  var a=Math.max",
"(0,(d-s)/2); if(d-s>1.2) a=Math.max(0.5,a); // شروع لرزان کلیپ حذف شود\n  a=Math.min(a,Math.max(0,d-s));\n  return {startM",
"s:Math.round(a*1000), endMs:Math.round(Math.min(d,a+s)*1000)};\n}\nfunction nativePlan(){\n  var p=R.plan, segs=[];\n  p.seg",
"ments.forEach(function(s,i){ var c=R.clips[s.clip]; if(!c) return; var t=trim(c,+s.seconds||3);\n    segs.push({id:c.id,s",
"tartMs:t.startMs,endMs:t.endMs,hook:i===0?p.hook:'',text:i===0&&p.hook?'':s.text,mute:!p.keepAudio}); });\n  var last=R.c",
"lips[p.segments[p.segments.length-1].clip], ed=Math.max(0.5,last.dur), es=Math.min(2.5,ed);\n  return {look:p.look,segmen",
"ts:segs,end:{id:last.id,startMs:Math.round((ed-es)*1000),endMs:Math.round(ed*1000),cta:p.cta,contact:R.contact.trim()}};",
"\n}\nfunction renderReel(){\n  if(!canEdit()||!R.plan||R.busy) return;\n  R.busy='render'; R.progress=0; R.err=''; R.done=nu",
"ll; render();\n  try{ NB.makeReel(JSON.stringify(nativePlan())); }catch(e){ R.busy=''; R.err=String(e.message||e); render",
"(); }\n}\nfunction copyCaption(){ var t=R.plan?R.plan.caption:''; if(NB&&NB.copyText){ NB.copyText(t); return; } try{ navi",
"gator.clipboard.writeText(t).then(function(){toast('کپی شد')}); }catch(e){} }\nwindow.onNative=function(ev, json){\n  var ",
"d={}; try{ d=JSON.parse(json); }catch(e){}\n  if(ev==='picked'){\n    var add=(d.clips||[]).filter(function(c){return c&&c",
".id}).map(function(c){return {id:String(c.id),dur:+c.dur||1,thumb:/^data:image\\/jpeg;base64,[A-Za-z0-9+\\/=]+$/.test(c.th",
"umb||'')?c.thumb:'',label:''}});\n    R.clips=R.clips.concat(add).slice(0,12); R.plan=null; R.done=null;\n    if((d.asked|",
"|0)>add.length) toast('بعضی فایل‌ها خوانده نشدند');\n    if(S.tab==='content') render();\n  } else if(ev==='progress'){\n  ",
"  R.progress=Math.max(0,Math.min(100,+d.p||0)); var b=$('#rprog'), t=$('#rptxt');\n    if(b) b.style.width=R.progress+'%'",
"; if(t) t.textContent='در حال ساخت ویدیو… '+fa(R.progress)+'٪ (صفحه را نبندید)';\n  } else if(ev==='done'){\n    R.busy=''",
";\n    if(d.ok){ R.done={saved:!!d.saved,mb:+d.mb||0}; toast('ویدیو آماده شد'); }\n    else R.err='ساخت ویدیو انجام نشد: '",
"+(d.error||'خطای نامشخص')+'. کلیپ‌ها را دوباره انتخاب کنید یا کلیپ کمتری بگذارید.';\n    if(S.tab==='content') render();\n",
"  }\n};\n\n// --- ایده‌ها ---\nfunction viewIdeas(){\n  var P=CONTENT.pillars, h='<div class=\"subtabs small\">'+['همه'].concat",
"(P.slice(1).map(function(p){return p.t})).map(function(t,i){return '<button class=\"'+(R.pillar===i?'on':'')+'\" onclick=\"",
"R.pillar='+i+';render()\">'+esc(t)+'</button>'}).join('')+'</div>';\n  if(R.pillar){ var p=P[R.pillar]; h+='<div class=\"ca",
"rd goal\"><b>'+esc(p.t)+'</b> · سهم از پست‌ها: '+esc(p.share)+'<div class=\"muted\">جواب به ترس مشتری: '+esc(p.why)+'</div>",
"</div>'; }\n  CONTENT.ideas.filter(function(x){return !R.pillar||x.p===R.pillar}).forEach(function(x){\n    h+='<div class",
"=\"card learn\" role=\"button\" tabindex=\"0\" onclick=\"openIdea('+x.n+')\"><div class=\"row\"><b class=\"grow\">'+fa(x.n)+'. '+esc",
"(x.t)+'</b><span class=\"chip\">'+esc(x.f)+'</span></div><div class=\"muted\" style=\"margin-top:4px\">قلاب: '+esc(x.h)+'</div",
"></div>';\n  });\n  return h;\n}\nfunction openIdea(n){\n  var x=CONTENT.ideas.find(function(i){return i.n===n}); if(!x) retu",
"rn; var p=CONTENT.pillars[x.p];\n  showModal('<div class=\"sheet\"><div class=\"muted\">ایده '+fa(x.n)+' · '+esc(p.t)+' · '+e",
"sc(x.f)+'</div><h2 style=\"margin:6px 0 10px\">'+esc(x.t)+'</h2>'+\n    '<div class=\"sect\">قلاب پیشنهادی</div><div>'+esc(x.",
"h)+'</div>'+\n    '<div class=\"sect\">چه شات‌هایی بگیرید</div><ol style=\"margin:4px 0;padding-right:20px\">'+p.shots.map(fu",
"nction(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol>'+\n    '<div class=\"muted\">هر شات ۵ تا ۸ ثانیه، گوشی عمودی، چراغ",
" یخچال روشن.</div>'+\n    (x.f.indexOf('ریلز')>=0?'<button class=\"btn full\" onclick=\"ideaToReel('+x.n+')\">🎬 ساخت این ریل",
"ز با ادیتور</button>':'<div class=\"muted\" style=\"margin-top:10px\">این ایده کاروسل یا استوری است؛ ۵ تا ۱۰ عکس با اندازه ۴",
":۵ بگیرید (بخش راهنما ← عکاسی).</div>')+\n    '<button class=\"btn sec full\" onclick=\"closeModal()\">بستن</button></div>');",
"\n}\nfunction ideaToReel(n){\n  var x=CONTENT.ideas.find(function(i){return i.n===n}); closeModal();\n  R.prompt='ایده: '+x.",
"t+'\\nقلاب: '+x.h.replace(/[«»]/g,'')+'\\n'; R.plan=null; R.sub='reel'; render(); window.scrollTo(0,0);\n  toast('ایده در ا",
"دیتور نوشته شد؛ کلیپ‌ها را انتخاب کنید');\n}\n\n// --- برنامه هفته ---\nfunction viewPlanWeek(){\n  var h='<div class=\"card\">",
"<h2>هدف هر هفته</h2><div>۳ ریلز + ۲ کاروسل + هر روز ۳ تا ۵ استوری</div><div class=\"muted\">هفته اول سخت بود؟ با ۲ ریلز و ",
"۱ کاروسل شروع کنید.</div></div>';\n  h+='<div class=\"card\"><h2>روال هفتگی</h2><table>'+CONTENT.routine.map(function(r){re",
"turn '<tr><td style=\"white-space:nowrap\"><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</table></div",
">';\n  var names=['ریلز ۱ (سه‌شنبه)','کاروسل ۱ (چهارشنبه)','ریلز ۲ (پنج‌شنبه)','جمعه'];\n  CONTENT.cal.forEach(function(w,",
"i){\n    h+='<div class=\"card\"><h2>هفته '+fa(i+1)+'</h2>'+w.map(function(n,j){var x=CONTENT.ideas[n-1]; return '<div clas",
"s=\"task\" role=\"button\" tabindex=\"0\" onclick=\"openIdea('+n+')\"><div class=\"dot\">'+fa(j+1)+'</div><div class=\"grow\"><div c",
"lass=\"tt\">'+esc(x.t)+'</div><div class=\"tg\">'+names[j]+' · '+esc(x.f)+'</div></div></div>'}).join('')+'</div>';\n  });\n  ",
"h+='<div class=\"card muted\">از هفته پنجم، ایده‌ها را خودتان از سؤال مشتری‌ها و آمار پیج انتخاب کنید (راهنما ← تحقیق).</d",
"iv>';\n  return h;\n}\n\n// --- راهنما ---\nfunction viewGuide(){\n  return CONTENT.guide.map(function(g,i){ var o=R.guide===i",
";\n    return '<div class=\"card'+(o?'':' learn')+'\" role=\"button\" tabindex=\"0\" onclick=\"R.guide='+(o?-1:i)+';render()\"><d",
"iv class=\"row\"><b class=\"grow\">'+esc(g.t)+'</b><span class=\"muted\">'+(o?'▲':'▼')+'</span></div>'+(o?'<div class=\"lesson\"",
" style=\"margin-top:8px\">'+esc(g.b)+'</div>':'')+'</div>'; }).join('');\n}\n\n// --- چک‌لیست ---\nfunction ckKey(k){ return '",
"ck_'+k+'_'+weekStart(today()); }\nfunction viewChecks(){\n  return [['publish','قبل از انتشار هر پست'],['shoot','روز فیلمب",
"رداری']].map(function(k){\n    var st=readJSON(ckKey(k[0]),{},function(v){return v&&typeof v==='object'});\n    return '<d",
"iv class=\"card\"><h2>'+k[1]+'</h2>'+CONTENT.checks[k[0]].map(function(t,i){var on=!!st[i];\n      return '<div class=\"task",
"\" role=\"button\" tabindex=\"0\" onclick=\"tick(\\''+k[0]+'\\','+i+')\"><div class=\"dot'+(on?' done':'')+'\">'+(on?'✓':'')+'</div",
"><div class=\"grow\">'+esc(t)+'</div></div>'}).join('')+\n      '<button class=\"btn ghost\" onclick=\"localStorage.removeItem",
"(\\''+ckKey(k[0])+'\\');render()\">پاک کردن تیک‌ها</button></div>';\n  }).join('');\n}\nfunction tick(k,i){ var st=readJSON(ck",
"Key(k),{},function(v){return v&&typeof v==='object'}); st[i]=!st[i]; localStorage.setItem(ckKey(k),JSON.stringify(st)); ",
"render(); }\n\n// ---------- آکادمی هوشمند: درس روز، آزمون، مربی، رتبه‌بندی، پیشرفت، پنل مدیر ----------\nvar AC = { sub:nu",
"ll, home:null, homeAt:0, loading:{}, data:{}, viewed:{}, quiz:{}, result:{}, coach:null, filt:{days:30, group:'', user:'",
"'}, lsFilter:'draft' };\nvar BADGES = {first:['🌱','اولین قدم'],ten:['📚','ده درس'],thirty:['🏛','سی درس'],streak5:['🔥',",
"'پنج روز پیاپی'],perfect3:['🎯','دقیق'],early5:['🌅','سحرخیز'],master:['🏅','استاد موضوع']};\nvar ST_AC = {done:'کامل شد'",
", late:'بعد از مهلت', missed:'انجام نشد', viewed:'دیده شد'};\nvar JMONTHS = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','",
"شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];\nvar WDAYS = [[6,'شنبه'],[0,'یکشنبه'],[1,'دوشنبه'],[2,'سه‌شنبه'],[3,'چها",
"رشنبه'],[4,'پنجشنبه'],[5,'جمعه']];\nfunction jdt(ms){ try{ return new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:",
"'Asia/Tehran',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date(ms)); }catch(e){ return ''; }",
" }\nfunction pctBar(p,cls){ p=Math.max(0,Math.min(100,p||0)); return '<div class=\"bar'+(cls?' '+cls:'')+'\"><i style=\"widt",
"h:'+p+'%\"></i></div>'; }\nfunction acSub(s){ AC.sub=s; render(); window.scrollTo(0,0); }\n// بارگذاری داده از سرور با کش ک",
"وتاه؛ بعد از رسیدن داده دوباره رندر می‌شود\nfunction acGet(key, path, body, maxAge){\n  var c=AC.data[key];\n  if(c && Date",
".now()-c.at < (maxAge||60000)) return c.v;\n  if(!AC.loading[key]){\n    AC.loading[key]=true;\n    api(path, body||{}).the",
"n(function(v){ AC.data[key]={v:v,at:Date.now()}; AC.err=''; if(v&&v.now) AC.skew=v.now-Date.now(); })\n      .catch(funct",
"ion(e){ AC.err=e.message; if(!c) AC.data[key]={v:null,at:Date.now(),err:e.message}; })\n      .then(function(){ AC.loadin",
"g[key]=false; if(S.tab==='learn' && !$('#modal')) render(); });\n  }\n  return c ? c.v : undefined;\n}\nfunction acDrop(pref",
"ix){ Object.keys(AC.data).forEach(function(k){ if(k.indexOf(prefix)===0) delete AC.data[k]; }); }\nvar LOADING='<div clas",
"s=\"card muted\" style=\"text-align:center\">در حال بارگذاری…</div>';\nfunction acErr(key){ var c=AC.data[key]; return c&&c.e",
"rr?'<div class=\"card err\">'+esc(c.err)+' <button class=\"btn ghost\" onclick=\"acDrop(\\''+key+'\\');render()\">تلاش دوباره</b",
"utton></div>':''; }\n\nfunction viewLearn(){\n  var subs = isAdmin()\n    ? [['dash','📊 داشبورد آموزش'],['lessons','📚 درس‌",
"ها'],['ai','🤖 هوش مصنوعی'],['sources','🔎 منابع'],['groups','👥 گروه‌ها و تعطیلات'],['log','🧾 رویدادها'],['coach','💬 ",
"مربی'],['old','🛠 تمرین‌های عملی']]\n    : [['today','🎓 درس امروز'],['coach','💬 مربی'],['board','🏆 رتبه‌بندی'],['profi",
"le','📈 پیشرفت من'],['archive','🗂 آرشیو'],['old','🛠 تمرین عملی']];\n  if(!AC.sub || !subs.some(function(s){return s[0]=",
"==AC.sub})) AC.sub=subs[0][0];\n  var h='<div class=\"subtabs\">'+subs.map(function(s){return '<button class=\"'+(AC.sub===s",
"[0]?'on':'')+'\" onclick=\"acSub(\\''+s[0]+'\\')\">'+s[1]+'</button>'}).join('')+'</div>';\n  var f={today:acToday,coach:acCoa",
"chView,board:acBoard,profile:acProfileView,archive:acArchive,old:function(){return isAdmin()?viewLearnAdmin():viewLearnE",
"mp()},\n    dash:acDash,lessons:acLessons,ai:acAI,sources:acSources,groups:acGroupsView,log:acLogView}[AC.sub];\n  return ",
"h+f();\n}\n\n// ----- درس امروز -----\nfunction acToday(){\n  var H=acGet('home','ac/home',{},45000);\n  if(H===undefined) ret",
"urn LOADING;\n  if(!H) return acErr('home');\n  var t=H.today, h='';\n  var wk=H.week||{}, wp=wk.published?Math.round(wk.do",
"ne*100/wk.published):0;\n  if(!t){\n    h+='<div class=\"card goal\"><div class=\"muted\">🎓 آکادمی آموزش</div><div style=\"fon",
"t-size:18px;font-weight:800;margin-top:4px\">امروز درسی منتشر نشده</div><div class=\"muted\" style=\"margin-top:6px\">درس هر ",
"روز کاری ساعت '+fa(H.times.publish)+' منتشر می‌شود. در این فاصله می‌توانید درس‌های قبلی را در «آرشیو» مرور کنید یا با «م",
"ربی» تمرین کنید.</div></div>';\n    return h+acWeekCard(H,wp);\n  }\n  var L=t.lesson, p=t.progress||{}, st=p.status, did=t",
".daily_id;\n  if(!AC.viewed[did] && !st){ AC.viewed[did]=1; api('ac/view',{daily_id:did}).catch(function(){}); }\n  var do",
"ne = st==='done'||st==='late';\n  h+='<div class=\"card goal\"><div class=\"row\"><div class=\"grow\"><div class=\"muted\">🎓 درس",
" امروز · حدود ۵ دقیقه · '+esc(jday(t.date))+'</div>'+\n    '<div style=\"font-size:19px;font-weight:800;margin-top:4px\">'+",
"esc(L.title)+'</div><div style=\"margin-top:6px\"><span class=\"chip\">'+esc(L.topicName)+'</span></div></div></div>'+\n    (",
"done?'<div style=\"margin-top:10px\"><span class=\"chip done\">✓ '+esc(ST_AC[st])+'</span>'+(p.total?'<span class=\"chip\">نمر",
"ه '+fa(p.score)+' از '+fa(p.total)+'</span>':'')+'</div>'\n      : (t.closed||st==='missed'?'<div style=\"margin-top:10px\"",
"><span class=\"chip problem\">مهلت تمام شد</span> <span class=\"muted\">هنوز می‌توانید درس را بخوانید و آزمون بدهید (بدون ام",
"تیاز).</span></div>'\n      : '<div class=\"cd\" style=\"margin-top:10px\">⏳ <b id=\"acCd\" data-t=\"'+(+t.deadline_at)+'\">'+cdT",
"ext(t.deadline_at-acNow())+'</b> تا پایان مهلت (ساعت '+fa(H.times.deadline)+')</div>'))+\n    '</div>';\n  h+='<div class=",
"\"card\"><div class=\"muted\" style=\"margin-bottom:6px\">'+esc(L.summary||'')+'</div><div class=\"lesson\">'+esc(L.body)+'</div",
"></div>';\n  if(L.example) h+='<div class=\"card ex\"><h2>🏪 مثال از کار خودمان</h2><div class=\"lesson\">'+esc(L.example)+'<",
"/div></div>';\n  if(L.technique) h+='<div class=\"card ex\"><h2>🧰 تکنیک امروز</h2><div class=\"lesson\">'+esc(L.technique)+'",
"</div></div>';\n  if(L.keypoints&&L.keypoints.length) h+='<div class=\"card\"><h2>📌 نکات کلیدی</h2>'+L.keypoints.map(funct",
"ion(k){return '<div class=\"kp\">• '+esc(k)+'</div>'}).join('')+'</div>';\n  if(L.exercise) h+='<div class=\"card ex\"><h2>🛠",
" تمرین عملی</h2><div class=\"lesson\">'+esc(L.exercise)+'</div></div>';\n  h+=acSource(L);\n  h+=acQuizCard(L, did, t.answer",
"s, done);\n  h+='<button class=\"btn sec full\" style=\"margin:0 0 12px\" onclick=\"acAsk(\\''+sid(L.id)+'\\')\">💬 سؤال درباره ا",
"ین درس از مربی</button>';\n  return h+acWeekCard(H,wp);\n}\nfunction acWeekCard(H,wp){\n  var wk=H.week||{};\n  return '<div ",
"class=\"card\"><h2>این هفته</h2><div class=\"stats\">'+stat(wk.done||0,'درس کامل‌شده از '+fa(wk.published||0))+stat(wk.point",
"s||0,'امتیاز هفته')+stat((H.month||{}).points||0,'امتیاز ماه')+\n    (H.board&&H.board.myWeekRank?stat(H.board.myWeekRank",
",'رتبه هفته از '+fa(H.board.n)):'')+'</div>'+pctBar(wp)+'<div class=\"muted\" style=\"margin-top:4px\">پیشرفت هفته: '+fa(wp)",
"+'٪</div></div>';\n}\nfunction acSource(L){\n  var s=L.source||{};\n  if(!s.name && !s.url) return '';\n  var d=s.date?jdate(",
"s.date):'';\n  return '<div class=\"card src\"><span class=\"muted\">📎 منبع: </span>'+(s.url&&/^https:\\/\\//.test(s.url)?'<a ",
"href=\"'+esc(s.url)+'\" target=\"_blank\" rel=\"noopener\">'+esc(s.name||s.url)+'</a>':esc(s.name))+\n    (s.title?'<div class=",
"\"muted\">'+esc(s.title)+'</div>':'')+(d?'<div class=\"muted\">تاریخ انتشار منبع: '+esc(d)+'</div>':'')+\n    (L.origin==='ai",
"'?'<div class=\"muted\" style=\"font-size:12px;margin-top:4px\">این درس با هوش مصنوعی و بر اساس این منبع نوشته شده، ترجمه مس",
"تقیم نیست.</div>':'')+'</div>';\n}\nfunction acNow(){ return Date.now()+(AC.skew||0); } // ساعت گوشی ممکن است دقیق نباشد؛ ",
"از ساعت سرور استفاده می‌شود\nfunction cdText(ms){ if(ms<=0) return 'تمام شد'; var s=Math.floor(ms/1000), h=Math.floor(s/3",
"600), m=Math.floor(s%3600/60), x=s%60; return fa(h)+':'+fa(String(m).padStart(2,'0'))+':'+fa(String(x).padStart(2,'0'));",
" }\nsetInterval(function(){ var e=document.getElementById('acCd'); if(e) e.textContent=cdText(+e.dataset.t-acNow()); }, 1",
"000);\n\n// ----- آزمون (درس روز، آرشیو و آموزش تکمیلی) -----\nfunction acQuizCard(L, ctx, answers, done){\n  var key=ctx||L",
".id, res=AC.result[key], h='<div class=\"card\" id=\"quiz\"><h2>📝 آزمون سه‌سؤالی</h2>';\n  if(!L.quiz||!L.quiz.length) retur",
"n '';\n  var mine = res ? res.mine : ((AC.retry||{})[key] ? null : answers);\n  var correct = res ? res.correct : (L.quiz[",
"0].answer!==undefined ? L.quiz.map(function(q){return q.answer}) : null);\n  var why = res ? res.why : L.quiz.map(functio",
"n(q){return q.why||''});\n  var show = !!(mine && correct);\n  L.quiz.forEach(function(q,i){\n    h+='<div class=\"qq\"><div ",
"class=\"tt\">'+fa(i+1)+'. '+esc(q.q)+'</div>';\n    q.options.forEach(function(o,j){\n      var cls='opt', picked=(show?mine",
"[i]:(AC.quiz[key]||[])[i])===j;\n      if(show){ if(j===correct[i]) cls+=' right'; else if(picked) cls+=' wrong'; }\n     ",
" else if(picked) cls+=' on';\n      h+='<button class=\"'+cls+'\" '+(show?'disabled':'onclick=\"acPick(\\''+sid(key)+'\\','+i+",
"','+j+')\"')+'>'+(show&&j===correct[i]?'✓ ':show&&picked?'✗ ':'')+esc(o)+'</button>';\n    });\n    if(show && why[i]) h+='",
"<div class=\"why\">💡 '+esc(why[i])+'</div>';\n    h+='</div>';\n  });\n  if(show){\n    var sc=mine.filter(function(a,i){retu",
"rn a===correct[i]}).length;\n    h+='<div class=\"qres\"><b>نمره شما: '+fa(sc)+' از '+fa(correct.length)+'</b>'+(res&&res.e",
"arned&&res.earned.length?'<div>'+res.earned.map(function(e){return '<span class=\"chip done\">+'+fa(e.pts)+' '+esc(e.label",
")+'</span>'}).join('')+'</div>':'')+\n      (sc<correct.length?'<div class=\"muted\" style=\"margin-top:4px\">برای مرور، از م",
"ربی بخواهید این بخش را دوباره توضیح دهد.</div>':'<div class=\"muted\" style=\"margin-top:4px\">عالی! همه را درست جواب دادید.",
"</div>')+'</div>';\n    h+='<button class=\"btn sec full\" onclick=\"acRetry(\\''+sid(key)+'\\')\">تمرین دوباره (بدون امتیاز)</",
"button>';\n  } else {\n    h+='<button class=\"btn full\" onclick=\"acSubmit(\\''+sid(L.id)+'\\',\\''+sid(key)+'\\')\">ثبت آزمون'+",
"(done?'':' و کامل کردن درس')+'</button>';\n  }\n  return h+'</div>';\n}\nfunction acPick(key,i,j){ var a=AC.quiz[key]=AC.qui",
"z[key]||[]; a[i]=j; var y=window.scrollY; if($('#modal')) acReopen(); else { render(); window.scrollTo(0,y); } }\nfunctio",
"n acRetry(key){ delete AC.result[key]; AC.quiz[key]=[]; AC.retry=AC.retry||{}; AC.retry[key]=1; var y=window.scrollY; if",
"($('#modal')) acReopen(); else { render(); window.scrollTo(0,y); } }\nasync function acSubmit(lid,key){\n  var a=AC.quiz[k",
"ey]||[], L=acFindLesson(lid);\n  if(!L || a.length<L.quiz.length || L.quiz.some(function(q,i){return a[i]===undefined})) ",
"return toast('به هر سه سؤال پاسخ بدهید');\n  try{\n    var r=await api('ac/quiz',{lesson_id:lid,answers:a});\n    AC.result",
"[key]={mine:a.slice(),correct:r.correct,why:r.why,earned:r.earned};\n    if(r.earned&&r.earned.length) toast('آفرین! '+fa",
"(r.earned.reduce(function(s,e){return s+e.pts},0))+' امتیاز گرفتید');\n    else toast('آزمون ثبت شد');\n    acDrop('home')",
"; acDrop('profile'); acDrop('archive');\n    var y=window.scrollY; if($('#modal')) acReopen(); else { render(); window.sc",
"rollTo(0,y); }\n  }catch(e){ toast(e.message); }\n}\nfunction acFindLesson(id){\n  var H=AC.data.home&&AC.data.home.v; if(H&",
"&H.today&&H.today.lesson.id===id) return H.today.lesson;\n  var m=AC.data['lesson:'+id]; return m&&m.v?m.v.lesson:null;\n}",
"\n\n// ----- نمایش هر درس در پنجره (آرشیو، آموزش تکمیلی، پیش‌نمایش مدیر) -----\nvar acOpenId=null;\nasync function acOpen(id",
"){\n  acOpenId=id;\n  try{ var r=await api('ac/lesson',{id:id}); AC.data['lesson:'+id]={v:r,at:Date.now()}; if(r.attempt &",
"& !(AC.retry||{})[id]) AC.result[id]={mine:r.attempt.answers,correct:r.lesson.quiz.map(function(q){return q.answer}),why",
":r.lesson.quiz.map(function(q){return q.why})}; acReopen(); }\n  catch(e){ toast(e.message); }\n}\nfunction acReopen(){\n  v",
"ar c=AC.data['lesson:'+acOpenId]; if(!c||!c.v) return;\n  var L=c.v.lesson, y=($('#modal .sheet')||{}).scrollTop||0;\n  va",
"r h='<div class=\"sheet\"><div class=\"row\"><h2 class=\"grow\" style=\"margin:0\">'+esc(L.title)+'</h2><button class=\"btn ghost",
"\" onclick=\"closeModal()\">بستن</button></div>'+\n    '<div style=\"margin:6px 0\"><span class=\"chip\">'+esc(L.topicName)+'</s",
"pan>'+(isAdmin()?'<span class=\"chip\">'+esc({approved:'تأییدشده',draft:'منتظر تأیید',rejected:'ردشده'}[L.status]||'')+'</",
"span>':'')+'</div>'+\n    '<div class=\"muted\">'+esc(L.summary||'')+'</div><div class=\"lesson\" style=\"margin-top:8px\">'+es",
"c(L.body)+'</div>'+\n    (L.example?'<div class=\"sect\">🏪 مثال</div><div class=\"lesson\">'+esc(L.example)+'</div>':'')+\n  ",
"  (L.technique?'<div class=\"sect\">🧰 تکنیک</div><div class=\"lesson\">'+esc(L.technique)+'</div>':'')+\n    (L.keypoints&&L",
".keypoints.length?'<div class=\"sect\">📌 نکات کلیدی</div>'+L.keypoints.map(function(k){return '<div class=\"kp\">• '+esc(k)",
"+'</div>'}).join(''):'')+\n    (L.exercise?'<div class=\"sect\">🛠 تمرین</div><div class=\"lesson\">'+esc(L.exercise)+'</div>",
"':'')+\n    '<div style=\"margin-top:10px\">'+acSource(L)+'</div>'+(isAdmin()?'':acQuizCard(L, L.id, null, true))+'</div>';",
"\n  showModal(h); var sh=$('#modal .sheet'); if(sh) sh.scrollTop=y;\n}\n\n// ----- مربی هوشمند -----\nvar COACH_MODES=[['qa',",
"'❓ پرسش آزاد'],['explain','🔁 توضیح دوباره'],['examples','🧩 مثال بیشتر'],['roleplay','🎭 شبیه‌سازی مشتری'],['negotiatio",
"n','🤝 تمرین مذاکره'],['objection','🛡 پاسخ به اعتراض'],['tips','📈 بهبود فروش من']];\nfunction coachKey(){ return 'coach",
"_'+S.server+'_'+me().id; }\nfunction acCoachState(){\n  if(!AC.coach || AC.coach.k!==coachKey()) AC.coach=Object.assign({k",
":coachKey(), mode:'qa', lesson:'', busy:false, msgs:[]}, readJSON(coachKey(), {}, function(v){return v&&Array.isArray(v.",
"msgs)}));\n  return AC.coach;\n}\nfunction acAsk(lid){ var c=acCoachState(); c.lesson=lid; c.mode='explain'; closeModal(); ",
"AC.sub='coach'; render(); window.scrollTo(0,0); }\nfunction acCoachView(){\n  var c=acCoachState(), H=AC.data.home&&AC.dat",
"a.home.v;\n  var lesson=c.lesson || (H&&H.today?H.today.lesson.id:'');\n  var title=H&&H.today&&H.today.lesson.id===lesson",
"?H.today.lesson.title:'';\n  var h='<div class=\"card\"><h2>💬 مربی هوشمند فروش</h2><div class=\"muted\">درباره درس امروز یا ",
"هر درس قبلی بپرسید، مکالمه با مشتری را شبیه‌سازی کنید یا پاسخ به اعتراض را تمرین کنید.'+(title?' (موضوع: «'+esc(title)+'",
"»)':'')+'</div>'+\n    '<div class=\"subtabs small\" style=\"margin-top:10px;flex-wrap:wrap\">'+COACH_MODES.map(function(m){r",
"eturn '<button class=\"'+(c.mode===m[0]?'on':'')+'\" onclick=\"acMode(\\''+m[0]+'\\')\">'+m[1]+'</button>'}).join('')+'</div><",
"/div>';\n  h+='<div class=\"card chat\" id=\"chat\">';\n  if(!c.msgs.length) h+='<div class=\"muted\">مثلاً بنویسید: «مشتری می‌گ",
"وید قیمتتان از بازار گران‌تر است، چه بگویم؟» یا حالت «شبیه‌سازی مشتری» را انتخاب کنید و بنویسید «شروع کن».</div>';\n  c.m",
"sgs.forEach(function(m){ h+='<div class=\"msg '+(m.role==='user'?'me':'bot')+'\">'+esc(m.content)+'</div>'; });\n  if(c.bus",
"y) h+='<div class=\"msg bot muted\">در حال نوشتن…</div>';\n  h+='</div><div class=\"card\"><textarea id=\"cq\" rows=\"3\" placeho",
"lder=\"پیامتان را بنویسید…\"></textarea><div class=\"row\" style=\"margin-top:8px\"><button class=\"btn grow\" onclick=\"acSend()",
"\" '+(c.busy?'disabled':'')+'>ارسال</button><button class=\"btn sec\" onclick=\"acClear()\">گفت‌وگوی تازه</button></div>'+\n  ",
"  '<div class=\"muted\" style=\"font-size:12px;margin-top:6px\">مربی فقط اطلاعات آموزشی خود شما را می‌بیند. قیمت و مشخصات فن",
"ی را همیشه از منبع رسمی شرکت بررسی کنید.</div></div>';\n  return h;\n}\nfunction acMode(m){ var c=acCoachState(); c.mode=m;",
" render(); }\nfunction acSaveCoach(){ var c=AC.coach; try{ localStorage.setItem(c.k, JSON.stringify({mode:c.mode, lesson:",
"c.lesson, msgs:c.msgs.slice(-30)})); }catch(e){} }\nfunction acClear(){ var c=acCoachState(); c.msgs=[]; c.lesson=''; acS",
"aveCoach(); render(); }\nasync function acSend(){\n  var c=acCoachState(), t=($('#cq').value||'').trim(); if(!t||c.busy) r",
"eturn;\n  var H=AC.data.home&&AC.data.home.v;\n  c.msgs.push({role:'user',content:t}); c.busy=true; acSaveCoach(); render(",
"); acScrollChat();\n  try{ var r=await api('ac/coach',{mode:c.mode, lesson_id:c.lesson||(H&&H.today?H.today.lesson.id:'')",
", messages:c.msgs.slice(-12)}); c.msgs.push({role:'assistant',content:r.reply}); }\n  catch(e){ c.msgs.push({role:'assist",
"ant',content:'⚠️ '+e.message}); }\n  c.busy=false; acSaveCoach(); if(S.tab==='learn'&&AC.sub==='coach'){ render(); acScro",
"llChat(); }\n}\nfunction acScrollChat(){ var e=$('#chat'); if(e) e.lastElementChild&&e.lastElementChild.scrollIntoView({bl",
"ock:'end'}); }\n\n// ----- رتبه‌بندی -----\nfunction acBoard(){\n  var H=acGet('home','ac/home',{},45000);\n  if(H===undefine",
"d) return LOADING; if(!H) return acErr('home');\n  if(!H.board) return '<div class=\"card muted\">نمایش جدول رتبه‌بندی را م",
"دیر غیرفعال کرده است.</div>';\n  var mode=AC.boardMode||'week', rows=H.board[mode], mine=mode==='week'?H.board.myWeekRank",
":H.board.myMonthRank;\n  var h='<div class=\"subtabs small\"><button class=\"'+(mode==='week'?'on':'')+'\" onclick=\"AC.boardM",
"ode=\\'week\\';render()\">این هفته</button><button class=\"'+(mode==='month'?'on':'')+'\" onclick=\"AC.boardMode=\\'month\\';ren",
"der()\">این ماه</button></div>';\n  h+='<div class=\"card\"><h2>🏆 '+(mode==='week'?'رتبه‌بندی هفته':'رتبه‌بندی ماه')+'</h2>",
"'+(mine?'<div class=\"muted\" style=\"margin-bottom:8px\">رتبه شما: '+fa(mine)+' از '+fa(H.board.n)+'</div>':'');\n  if(!rows",
".length) h+='<div class=\"muted\">هنوز امتیازی ثبت نشده.</div>';\n  else h+='<table><tr><th>رتبه</th><th>نام</th><th>امتیاز",
"</th></tr>'+rows.map(function(r){return '<tr'+(r.id===me().id?' class=\"mine\"':'')+'><td>'+(r.rank<=3&&r.pts?['🥇','🥈','",
"🥉'][r.rank-1]:fa(r.rank))+'</td><td>'+esc(r.name)+'</td><td>'+fa(r.pts)+'</td></tr>'}).join('')+'</table>';\n  var P=H.p",
"ointsCfg||{};\n  return h+'<div class=\"muted\" style=\"margin-top:10px;font-size:12px\">رقابت دوستانه است؛ هدف، یادگیری همه ",
"است. امتیازها: تکمیل درس '+fa(P.complete)+'، نمره کامل '+fa(P.perfect)+'، تکمیل تا ساعت '+fa(H.times.early)+' '+fa(P.ear",
"ly)+'، همه درس‌های هفته '+fa(P.weekly)+'.</div></div>';\n}\n\n// ----- پیشرفت من (پروفایل آموزشی) -----\nfunction acProfileV",
"iew(){ return acProfileHtml(acGet('profile','ac/profile',{},60000), 'profile'); }\nfunction acProfileHtml(P, key){\n  if(P",
"===undefined) return LOADING; if(!P) return acErr(key);\n  var h='<div class=\"card\"><h2>📈 پروفایل آموزشی</h2><div class=",
"\"stats\">'+stat(P.completed,'درس کامل‌شده')+stat(P.avg==null?'—':P.avg+'٪','میانگین نمره')+stat(P.participation==null?'—'",
":P.participation+'٪','مشارکت ۳۰ روز')+stat(P.streak,'روز پیاپی')+'</div></div>';\n  h+='<div class=\"card\"><h2>نشان‌های اف",
"تخار</h2><div class=\"badges\">'+Object.keys(BADGES).map(function(k){ var on=P.badges.indexOf(k)>=0; return '<div class=\"b",
"adge'+(on?' on':'')+'\"><span>'+BADGES[k][0]+'</span>'+BADGES[k][1]+(k==='master'&&on&&P.masters.length?'<small>'+esc(P.m",
"asters.join('، '))+'</small>':'')+'</div>'; }).join('')+'</div></div>';\n  h+='<div class=\"card\"><h2>مهارت‌ها</h2>';\n  if",
"(!P.topics.length) h+='<div class=\"muted\">بعد از چند آزمون، مهارت‌های قوی و نیازمند تقویت اینجا نمایش داده می‌شود.</div>",
"';\n  P.topics.forEach(function(t){ h+='<div class=\"trow\"><div class=\"row\"><span class=\"grow\">'+esc(t.name)+'</span><span",
" class=\"muted\">'+fa(t.avg)+'٪ · '+fa(t.n)+' آزمون</span></div>'+pctBar(t.avg, t.avg<60?'low':t.avg>=80?'':'mid')+'</div>",
"'; });\n  if(P.strong.length) h+='<div class=\"sect\">💪 مهارت‌های قوی</div><div>'+P.strong.map(function(t){return '<span c",
"lass=\"chip done\">'+esc(t.name)+'</span>'}).join('')+'</div>';\n  if(P.weak.length) h+='<div class=\"sect\">🎯 نیازمند تقویت",
"</div><div>'+P.weak.map(function(t){return '<span class=\"chip partial\">'+esc(t.name)+'</span>'}).join('')+'</div>';\n  h+",
"='</div>';\n  if(P.recs.length || P.missedRecent.length){\n    h+='<div class=\"card\"><h2>پیشنهاد آموزشی برای شما</h2>';\n  ",
"  P.recs.forEach(function(r){ h+='<div class=\"task\" role=\"button\" tabindex=\"0\" onclick=\"acOpen(\\''+sid(r.id)+'\\')\"><div ",
"class=\"dot\">📘</div><div class=\"grow\"><div class=\"tt\">'+esc(r.title)+'</div><div class=\"tg\">آموزش تکمیلی · '+esc(r.topic",
"Name)+'</div></div></div>'; });\n    P.missedRecent.forEach(function(r){ h+='<div class=\"task\" role=\"button\" tabindex=\"0\"",
" onclick=\"acOpen(\\''+sid(r.lesson_id)+'\\')\"><div class=\"dot problem\">!</div><div class=\"grow\"><div class=\"tt\">'+esc(r.ti",
"tle||'')+'</div><div class=\"tg\">جامانده · '+esc(jdate(r.date,{day:'numeric',month:'long'}))+'</div></div></div>'; });\n  ",
"  h+='</div>';\n  }\n  h+='<div class=\"card\"><h2>روند ۸ هفته اخیر</h2><div class=\"chart\">'+P.trend.map(function(w){ var p=",
"w.pub?Math.round(w.done*100/w.pub):0; return '<div class=\"col\"><div class=\"cbar\"><i style=\"height:'+p+'%\"></i></div><sma",
"ll>'+esc(jdate(w.week,{day:'numeric',month:'numeric'}))+'</small></div>'; }).join('')+'</div><div class=\"muted\" style=\"f",
"ont-size:12px\">ارتفاع ستون: درصد درس‌های کامل‌شده هر هفته</div></div>';\n  if(P.history.length) h+='<div class=\"card\"><h2",
">سوابق آموزشی</h2>'+P.history.map(function(x){ return '<div class=\"rep\" role=\"button\" onclick=\"acOpen(\\''+sid(x.lesson_i",
"d)+'\\')\"><div class=\"row\"><span class=\"grow tt\">'+esc(x.title||'')+'</span><span class=\"chip '+(x.status==='done'?'done'",
":x.status==='missed'?'problem':x.status==='late'?'partial':'')+'\">'+esc(ST_AC[x.status]||'')+'</span></div><div class=\"t",
"g\">'+esc(jdate(x.date,{day:'numeric',month:'long'}))+(x.total?' · نمره '+fa(x.score)+' از '+fa(x.total):'')+'</div></div",
">'; }).join('')+'</div>';\n  return h;\n}\n\n// ----- آرشیو -----\nfunction acArchive(){\n  var A=acGet('archive','ac/archive'",
",{},60000);\n  if(A===undefined) return LOADING; if(!A) return acErr('archive');\n  if(!A.items.length) return '<div class",
"=\"card muted\">هنوز درسی منتشر نشده است.</div>';\n  return '<div class=\"card\"><h2>🗂 درس‌های منتشرشده</h2>'+A.items.map(fu",
"nction(x){ return '<div class=\"task\" role=\"button\" tabindex=\"0\" onclick=\"acOpen(\\''+sid(x.id)+'\\')\"><div class=\"dot '+(x",
".status==='done'?'done':x.status==='missed'?'problem':x.status==='late'?'partial':'')+'\">'+(x.status==='done'||x.status=",
"=='late'?'✓':'')+'</div><div class=\"grow\"><div class=\"tt\">'+esc(x.title)+'</div><div class=\"tg\">'+esc(jdate(x.date,{day:",
"'numeric',month:'long'}))+' · '+esc(x.topicName||'')+(x.total?' · نمره '+fa(x.score)+'/'+fa(x.total):'')+(x.status?' · '",
"+esc(ST_AC[x.status]||''):'')+'</div></div></div>'; }).join('')+'</div>';\n}\n\n// ----- اعلان‌ها -----\nasync function acNo",
"tifs(){\n  try{\n    var r=await api('ac/notifs',{read:'all'});\n    if(S.data) S.data.acUnread=0;\n    showModal('<div clas",
"s=\"sheet\"><div class=\"row\"><h2 class=\"grow\" style=\"margin:0\">🔔 اعلان‌ها</h2><button class=\"btn ghost\" onclick=\"closeMod",
"al();render()\">بستن</button></div>'+\n      (r.items.length?r.items.map(function(n){return '<div class=\"rep'+(n.read_at?'",
"':' unread')+'\"><div class=\"tt\">'+esc(n.title)+'</div><div class=\"lesson\" style=\"font-size:14px\">'+esc(n.body)+'</div><d",
"iv class=\"tg\">'+esc(jdt(n.created_at))+'</div></div>'}).join(''):'<div class=\"muted\">اعلانی ندارید.</div>')+'</div>');\n ",
" }catch(e){ toast(e.message); }\n}\nfunction acBell(){ var n=(S.data&&S.data.acUnread)||0; return '<button class=\"pill bel",
"l\" onclick=\"acNotifs()\" aria-label=\"اعلان‌ها\">🔔'+(n?'<b>'+fa(n>99?99:n)+'</b>':'')+'</button>'; }\n\n// =================",
" پنل مدیر =================\nfunction acDash(){\n  var f=AC.filt, to=today(), from=addDays(to,-(f.days-1));\n  var key='ov:",
"'+from+':'+f.group+':'+f.user, O=acGet(key,'ac/admin/overview',{from:from,to:to,group:f.group,user:f.user},60000);\n  var",
" St=acGet('state','ac/admin/state',{},120000);\n  var h='<div class=\"card\"><div class=\"row\"><select onchange=\"AC.filt.day",
"s=+this.value;render()\" style=\"flex:1\">'+[[7,'۷ روز اخیر'],[30,'۳۰ روز اخیر'],[90,'۹۰ روز اخیر'],[180,'۶ ماه اخیر']].map",
"(function(o){return '<option value=\"'+o[0]+'\"'+(f.days===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>",
"'+\n    '<select onchange=\"AC.filt.group=this.value;render()\" style=\"flex:1\"><option value=\"\">همه گروه‌ها</option>'+((St&",
"&St.groups)||[]).map(function(g){return '<option value=\"'+esc(g.id)+'\"'+(f.group===g.id?' selected':'')+'>'+esc(g.name)+",
"'</option>'}).join('')+'</select>'+\n    '<select onchange=\"AC.filt.user=this.value;render()\" style=\"flex:1\"><option valu",
"e=\"\">همه کارکنان</option>'+S.data.users.filter(function(u){return u.role!=='admin'}).map(function(u){return '<option val",
"ue=\"'+esc(u.id)+'\"'+(f.user===u.id?' selected':'')+'>'+esc(u.name)+'</option>'}).join('')+'</select></div>'+\n    '<div c",
"lass=\"muted\" style=\"margin-top:6px\">از '+esc(jdate(from))+' تا '+esc(jdate(to))+'</div></div>';\n  if(O===undefined) retu",
"rn h+LOADING; if(!O) return h+acErr(key);\n  var s=O.stats;\n  h+='<div class=\"card\"><div class=\"stats\">'+stat(s.published",
",'درس منتشرشده')+stat(s.completion==null?'—':s.completion+'٪','درصد تکمیل')+stat(s.active,'کارمند فعال (۷ روز) از '+fa(s",
".total))+stat(s.behind.length,'دارای درس عقب‌افتاده')+stat(s.avg==null?'—':s.avg+'٪','میانگین نمره')+'</div>'+\n    (s.be",
"hind.length?'<div class=\"muted\" style=\"margin-top:8px\">عقب‌افتاده در ۷ روز اخیر: '+s.behind.map(function(u){return esc(u",
".name)}).join('، ')+'</div>':'')+'</div>';\n  h+=acChart('📈 پیشرفت هفتگی', O.weekly, function(w){return jdate(w.label,{d",
"ay:'numeric',month:'numeric'})});\n  h+=acChart('📅 پیشرفت ماهانه', O.monthly, function(m){return JMONTHS[(m.jm||1)-1]||'",
"'});\n  h+='<div class=\"card\"><h2>مهارت‌های ضعیف مجموعه</h2>'+(O.topics.length?O.topics.slice(0,8).map(function(t){return",
" '<div class=\"trow\"><div class=\"row\"><span class=\"grow\">'+esc(t.name)+'</span><span class=\"muted\">'+fa(t.avg)+'٪ · '+fa(",
"t.n)+' آزمون</span></div>'+pctBar(t.avg,t.avg<60?'low':t.avg<80?'mid':'')+'</div>'}).join(''):'<div class=\"muted\">هنوز آ",
"زمونی در این بازه داده نشده.</div>')+'</div>';\n  h+='<div class=\"card\"><h2>🏆 رتبه‌بندی بازه</h2>'+(O.board.length?'<tab",
"le><tr><th>رتبه</th><th>نام</th><th>امتیاز</th></tr>'+O.board.map(function(r){return '<tr><td>'+fa(r.rank)+'</td><td>'+e",
"sc(r.name)+'</td><td>'+fa(r.pts)+'</td></tr>'}).join('')+'</table>':'<div class=\"muted\">—</div>')+'</div>';\n  h+='<div c",
"lass=\"card\"><h2>عملکرد آموزشی هر کارمند</h2><div style=\"overflow-x:auto\"><table><tr><th>نام</th><th>تکمیل</th><th>نمره</",
"th><th>امتیاز</th><th>جامانده</th><th>انجام کارها</th><th>کیفیت گزارش</th><th>عدد هدف</th></tr>'+\n    O.people.map(funct",
"ion(p){ var t=p.tasks; return '<tr role=\"button\" onclick=\"acPerson(\\''+sid(p.id)+'\\')\"><td><b>'+esc(p.name)+'</b>'+(p.we",
"ak.length?'<div class=\"tg\">ضعف: '+esc(p.weak.join('، '))+'</div>':'')+'</td><td>'+(p.pct==null?'—':fa(p.pct)+'٪')+'</td>",
"<td>'+(p.avg==null?'—':fa(p.avg)+'٪')+'</td><td>'+fa(p.points)+'</td><td>'+fa(p.missed)+'</td><td>'+(t.rate==null?'—':fa",
"(t.rate)+'٪')+(t.before!=null?'<div class=\"tg\">قبل: '+fa(t.before)+'٪</div>':'')+'</td><td>'+(t.quality==null?'—':fa(t.q",
"uality)+'٪')+'</td><td>'+(t.sales==null?'—':fa(t.sales))+'</td></tr>'; }).join('')+'</table></div>'+\n    '<div class=\"mu",
"ted\" style=\"font-size:12px;margin-top:6px\">«انجام کارها» درصد گزارش‌های «انجام شد» در همین بازه است و «قبل» همان عدد در ",
"۴ هفته پیش از بازه. «کیفیت گزارش» از کامل بودن توضیح و عدد گزارش‌ها ساخته می‌شود. «عدد هدف» جمع اعدادی است که در کارهای ",
"هدف هفته ثبت شده. برای دیدن پروفایل کامل، روی نام بزنید.</div></div>';\n  h+='<div class=\"card '+(O.corr.enough?'':'ex')+",
"'\"><h2>🔗 آموزش و عملکرد واقعی</h2><div class=\"lesson\" style=\"font-size:14px\">'+esc(O.corr.text)+'</div></div>';\n  if(O.",
"recent.length) h+='<div class=\"card\"><h2>درس‌های اخیر</h2>'+O.recent.map(function(d){return '<div class=\"rep\"><div class",
"=\"row\"><span class=\"grow tt\">'+esc(d.title)+'</span><span class=\"muted\">'+fa(d.done)+'/'+fa(d.members)+'</span></div><di",
"v class=\"tg\">'+esc(jdate(d.date,{day:'numeric',month:'long'}))+' · '+esc(d.topic||'')+' · '+esc(((O.groups||[]).find(fun",
"ction(g){return g.id===d.group})||{name:d.group}).name)+(d.closed?' · بسته شد':'')+'</div>'+pctBar(d.members?Math.round(",
"d.done*100/d.members):0)+'</div>'}).join('')+'</div>';\n  return h;\n}\nfunction acChart(title, rows, label){\n  return '<di",
"v class=\"card\"><h2>'+title+'</h2><div class=\"chart\">'+rows.map(function(w){ return '<div class=\"col\"><div class=\"cbar tw",
"o\"><i style=\"height:'+(w.pct||0)+'%\" title=\"تکمیل\"></i><i class=\"b\" style=\"height:'+(w.avg||0)+'%\" title=\"نمره\"></i></di",
"v><small>'+esc(label(w))+'</small><small class=\"muted\">'+(w.pct==null?'—':fa(w.pct)+'٪')+'</small></div>'; }).join('')+'",
"</div><div class=\"legend\"><span><i></i>درصد تکمیل</span><span><i class=\"b\"></i>میانگین نمره</span></div></div>';\n}\nasync",
" function acPerson(id){\n  try{ var P=await api('ac/profile',{user:id}); showModal('<div class=\"sheet\"><div class=\"row\"><",
"h2 class=\"grow\" style=\"margin:0\">'+esc(userName(id))+'</h2><button class=\"btn ghost\" onclick=\"closeModal()\">بستن</button",
"></div>'+acProfileHtml(P,'')+'</div>'); }\n  catch(e){ toast(e.message); }\n}\n\n// ----- مدیر: درس‌ها و تأیید -----\nfunctio",
"n acLessons(){\n  var St=acGet('state','ac/admin/state',{},30000);\n  if(St===undefined) return LOADING; if(!St) return ac",
"Err('state');\n  var f=AC.lsFilter, all=St.lessons, n={draft:0,approved:0,rejected:0};\n  all.forEach(function(l){ n[l.sta",
"tus]=(n[l.status]||0)+1; });\n  var list=all.filter(function(l){return f==='all'||l.status===f});\n  var h='<div class=\"ca",
"rd\"><div class=\"row\"><button class=\"btn grow\" onclick=\"acRun(\\'research\\')\">🔎 بررسی منابع الان</button><button class=\"b",
"tn grow\" onclick=\"acRun(\\'generate\\')\">✨ ساخت یک درس الان</button><button class=\"btn sec\" onclick=\"acEdit(null)\">+ درس د",
"ستی</button></div>'+\n    '<div class=\"muted\" style=\"margin-top:6px;font-size:12px\">ساخت درس ممکن است تا یک دقیقه طول بکش",
"د. درس فقط وقتی ذخیره می‌شود که کامل و غیرتکراری باشد.</div></div>';\n  h+='<div class=\"subtabs small\">'+[['draft','منتظر",
" تأیید'],['approved','تأییدشده'],['rejected','ردشده'],['all','همه']].map(function(x){return '<button class=\"'+(f===x[0]?",
"'on':'')+'\" onclick=\"AC.lsFilter=\\''+x[0]+'\\';render()\">'+x[1]+(x[0]!=='all'?' ('+fa(n[x[0]]||0)+')':'')+'</button>'}).j",
"oin('')+'</div>';\n  h+='<div class=\"card\">'+(list.length?list.map(function(l){\n    return '<div class=\"rep\"><div class=\"",
"row\"><span class=\"grow tt\" role=\"button\" onclick=\"acOpen(\\''+sid(l.id)+'\\')\">'+esc(l.title)+'</span><span class=\"chip '+",
"(l.status==='approved'?'done':l.status==='draft'?'partial':'problem')+'\">'+esc({approved:'تأییدشده',draft:'منتظر تأیید',",
"rejected:'ردشده'}[l.status])+'</span></div>'+\n      '<div class=\"tg\">'+esc(l.topicName||'')+' · '+esc({ai:'هوش مصنوعی',s",
"eed:'بانک درس',manual:'دستی'}[l.origin]||'')+(l.edited?' · ویرایش‌شده':'')+(l.source_name?' · منبع: '+esc(l.source_name)",
":'')+(l.source_date?' ('+esc(jdate(l.source_date))+')':'')+' · '+(l.pubs?'منتشرشده '+fa(l.pubs)+' بار، آخرین: '+esc(jdat",
"e(l.last_pub,{day:'numeric',month:'long'})):'منتشرنشده')+'</div>'+\n      '<div class=\"row\" style=\"margin-top:6px\"><butto",
"n class=\"btn ghost\" onclick=\"acOpen(\\''+sid(l.id)+'\\')\">👁 پیش‌نمایش</button><button class=\"btn ghost\" onclick=\"acEdit(\\",
"''+sid(l.id)+'\\')\">✏️ ویرایش</button>'+\n      (l.status!=='approved'?'<button class=\"btn ghost\" onclick=\"acReview(\\''+si",
"d(l.id)+'\\',\\'approve\\')\">✓ تأیید</button>':'')+(l.status!=='rejected'?'<button class=\"btn ghost\" onclick=\"acReview(\\''+",
"sid(l.id)+'\\',\\'reject\\')\">✗ رد</button>':'')+\n      (l.status!=='rejected'?'<button class=\"btn ghost\" onclick=\"acPubDlg",
"(\\''+sid(l.id)+'\\')\">📣 انتشار امروز</button>':'')+(!l.pubs?'<button class=\"btn ghost\" style=\"color:var(--bad)\" onclick=",
"\"acReview(\\''+sid(l.id)+'\\',\\'delete\\')\">حذف</button>':'')+'</div></div>';\n  }).join(''):'<div class=\"muted\">درسی در این",
" فهرست نیست.</div>')+'</div>';\n  return h;\n}\nasync function acRun(step){\n  toast(step==='research'?'در حال بررسی منابع…'",
":'در حال تحقیق و نوشتن درس…');\n  try{\n    var r=await api('ac/admin/run',{step:step});\n    if(step==='research') showMod",
"al('<div class=\"sheet\"><h2>نتیجه بررسی منابع</h2><div class=\"muted\">'+fa(r.added)+' مقاله تازه</div>'+r.report.map(funct",
"ion(x){return '<div class=\"rep\">'+esc(x)+'</div>'}).join('')+'<button class=\"btn full\" onclick=\"closeModal()\">بستن</butt",
"on></div>');\n    else toast(r.id?('درس ساخته شد: '+r.title):(r.msg||'درس مناسبی ساخته نشد'));\n    acDrop('state'); rende",
"r();\n  }catch(e){ toast(e.message); }\n}\nasync function acReview(id, action){\n  if(action==='delete' && !confirm('این درس",
" حذف شود؟')) return;\n  try{ await api('ac/admin/lesson',{id:id,action:action}); acDrop('state'); render(); toast({approv",
"e:'تأیید شد',reject:'رد شد',delete:'حذف شد'}[action]); }catch(e){ toast(e.message); }\n}\nfunction acPubDlg(id){\n  var St=",
"AC.data.state&&AC.data.state.v; if(!St) return;\n  showModal('<div class=\"sheet\"><h2>انتشار دستی برای امروز</h2><label>گر",
"وه</label><select id=\"pg\">'+St.groups.map(function(g){return '<option value=\"'+esc(g.id)+'\">'+esc(g.name)+'</option>'}).",
"join('')+'</select>'+\n    '<label><input type=\"checkbox\" id=\"prep\" style=\"width:auto\"> اگر امروز درسی منتشر شده، جایگزین",
" شود (فقط اگر هنوز کسی کاملش نکرده)</label>'+\n    '<div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onc",
"lick=\"acPublish(\\''+sid(id)+'\\')\">انتشار و ارسال اعلان</button><button class=\"btn sec\" onclick=\"closeModal()\">انصراف</bu",
"tton></div></div>');\n}\nasync function acPublish(id){\n  try{ await api('ac/admin/publish',{lesson_id:id, group:$('#pg').v",
"alue, replace:$('#prep').checked}); closeModal(); acDrop('state'); acDrop('home'); acDrop('ov:'); render(); toast('منتشر",
" شد و اعلان ارسال شد'); }catch(e){ toast(e.message); }\n}\nasync function acEdit(id){\n  var L={id:'M-'+uid(), topic:'sales",
"', title:'', summary:'', body:'', example:'', technique:'', exercise:'', keypoints:['','',''], quiz:[0,1,2].map(function",
"(){return {q:'',options:['','','',''],answer:0,why:''}}), source:{}};\n  if(id){ try{ L=(await api('ac/lesson',{id:id})).",
"lesson; }catch(e){ return toast(e.message); } }\n  var St=AC.data.state&&AC.data.state.v, T=(St&&St.topics)||{};\n  var h=",
"'<div class=\"sheet\"><h2>'+(id?'ویرایش درس':'درس دستی')+'</h2>'+\n    '<label>عنوان</label><input id=\"et\" value=\"'+esc(L.t",
"itle)+'\"><label>موضوع</label><select id=\"eto\">'+Object.keys(T).map(function(k){return '<option value=\"'+k+'\"'+(k===L.top",
"ic?' selected':'')+'>'+esc(T[k])+'</option>'}).join('')+'</select>'+\n    '<label>خلاصه یک‌جمله‌ای</label><input id=\"es\" ",
"value=\"'+esc(L.summary||'')+'\">'+\n    '<label>متن درس (حدود ۴ دقیقه خواندن)</label><textarea id=\"eb\" rows=\"10\">'+esc(L.b",
"ody)+'</textarea>'+\n    '<label>مثال از کار خودمان</label><textarea id=\"eex\" rows=\"4\">'+esc(L.example||'')+'</textarea>'",
"+\n    '<label>تکنیک (مرحله‌به‌مرحله)</label><textarea id=\"ete\" rows=\"4\">'+esc(L.technique||'')+'</textarea>'+\n    '<labe",
"l>تمرین عملی</label><textarea id=\"eexr\" rows=\"3\">'+esc(L.exercise||'')+'</textarea>'+\n    '<label>نکات کلیدی (هر خط یک ن",
"کته)</label><textarea id=\"ek\" rows=\"3\">'+esc((L.keypoints||[]).join('\\n'))+'</textarea>';\n  L.quiz.forEach(function(q,i)",
"{\n    h+='<div class=\"sect\">سؤال '+fa(i+1)+'</div><input id=\"q'+i+'\" value=\"'+esc(q.q)+'\" placeholder=\"متن سؤال\">'+q.opt",
"ions.map(function(o,j){return '<div class=\"row\" style=\"margin-top:4px\"><input type=\"radio\" name=\"qa'+i+'\" value=\"'+j+'\" ",
"style=\"width:auto\"'+(q.answer===j?' checked':'')+'><input id=\"q'+i+'o'+j+'\" value=\"'+esc(o)+'\" placeholder=\"گزینه '+fa(j",
"+1)+'\" class=\"grow\"></div>'}).join('')+\n      '<input id=\"q'+i+'w\" value=\"'+esc(q.why||'')+'\" placeholder=\"توضیح پاسخ در",
"ست\" style=\"margin-top:4px\">';\n  });\n  if(!id) h+='<label>منبع (اختیاری)</label><input id=\"esn\" placeholder=\"نام منبع یا ",
"کتاب\"><input id=\"esu\" dir=\"ltr\" placeholder=\"https://...\" style=\"margin-top:4px\">';\n  h+='<label><input type=\"checkbox\" ",
"id=\"ef\" style=\"width:auto\"> ذخیره با وجود هشدار طول یا کمبود</label>'+\n    '<div class=\"row\" style=\"margin-top:12px\"><bu",
"tton class=\"btn grow\" onclick=\"acSaveLesson(\\''+sid(L.id)+'\\','+(id?1:0)+')\">ذخیره</button><button class=\"btn sec\" oncli",
"ck=\"closeModal()\">انصراف</button></div></div>';\n  showModal(h);\n}\nasync function acSaveLesson(id, existing){\n  var quiz=",
"[0,1,2].map(function(i){ var r=document.querySelector('input[name=qa'+i+']:checked'); return {q:$('#q'+i).value.trim(), ",
"options:[0,1,2,3].map(function(j){return $('#q'+i+'o'+j).value.trim()}), answer:r?+r.value:0, why:$('#q'+i+'w').value.tr",
"im()}; });\n  var b={id:id, topic:$('#eto').value, title:$('#et').value.trim(), summary:$('#es').value.trim(), body:$('#e",
"b').value.trim(), example:$('#eex').value.trim(), technique:$('#ete').value.trim(), exercise:$('#eexr').value.trim(),\n  ",
"  keypoints:$('#ek').value.split('\\n').map(function(x){return x.trim()}).filter(Boolean), quiz:quiz, force:$('#ef').chec",
"ked};\n  if(!existing && $('#esn')){ b.source_name=$('#esn').value.trim(); b.source_url=$('#esu').value.trim(); }\n  try{ ",
"await api('ac/admin/lesson',b); closeModal(); acDrop('state'); delete AC.data['lesson:'+id]; render(); toast('ذخیره شد')",
"; }catch(e){ toast(e.message); }\n}\n\n// ----- مدیر: تنظیمات هوش مصنوعی و زمان‌بندی -----\nfunction acAI(){\n  var St=acGet(",
"'state','ac/admin/state',{},30000);\n  if(St===undefined) return LOADING; if(!St) return acErr('state');\n  var c=St.cfg, ",
"T=c.times, P=c.points;\n  var cron=St.lastTick?(St.now-St.lastTick<40*60000):false;\n  var h='<div class=\"card\"><h2>وضعیت ",
"سیستم</h2>'+\n    '<div class=\"rep\">'+(St.ai?'✅ هوش مصنوعی (Workers AI) وصل است':(St.host==='wp'?'⚠️ هوش مصنوعی وصل نیست:",
" پایین همین صفحه شناسه حساب و توکن Cloudflare را وارد کنید. بدون آن، درس‌ها از بانک درس منتشر می‌شوند و بقیه اپ کامل کار",
" می‌کند.':'⚠️ هوش مصنوعی وصل نیست: در Cloudflare، Binding با نام AI اضافه کنید'))+'</div>'+\n    '<div class=\"rep\">'+(cro",
"n?'✅ زمان‌بندی خودکار فعال است (آخرین اجرا: '+esc(jdt(St.lastTick))+')':'⚠️ آخرین اجرای زمان‌بندی: '+(St.lastTick?esc(jd",
"t(St.lastTick)):'هرگز')+(St.host==='wp'?'. زمان‌بندی با بازدید سایت و باز شدن اپ جلو می‌رود.':'. برای انتشار و یادآوری د",
"قیق، Cron Trigger را در Cloudflare اضافه کنید'))+'</div>'+\n    '<div class=\"rep\">'+(c.paused?'⏸ موتور تولید محتوا متوقف ",
"است':'▶️ موتور تولید محتوا فعال است')+' <button class=\"btn ghost\" onclick=\"acCfg({paused:'+(!c.paused)+'})\">'+(c.paused?",
"'فعال‌سازی دوباره':'توقف موقت')+'</button></div>'+\n    (St.jobs.length?'<div class=\"sect\">آخرین اجراهای تولید</div>'+St.",
"jobs.slice(0,5).map(function(j){return '<div class=\"tg\">'+esc(j.k.replace('gen:',''))+' · '+esc({done:'ساخته شد',failed:",
"'ناموفق',retry:'منتظر تلاش دوباره',researched:'تحقیق انجام شد',pending:'در صف',skipped:'درس آماده کافی بود',nothing:'منب",
"ع تازه مناسب نبود'}[j.status]||j.status)+(j.last_error?' · '+esc(j.last_error):'')+'</div>'}).join(''):'')+'</div>';\n  h",
"+='<div class=\"card\"><h2>حالت انتشار</h2><div class=\"seg\"><button class=\"'+(c.mode==='auto'?'on done':'')+'\" onclick=\"ac",
"Cfg({mode:\\'auto\\'})\">خودکار</button><button class=\"'+(c.mode==='approve'?'on done':'')+'\" onclick=\"acCfg({mode:\\'approv",
"e\\'})\">با تأیید مدیر</button></div>'+\n    '<div class=\"muted\" style=\"margin-top:6px\">در حالت «با تأیید مدیر»، درس تازه ت",
"ا تأیید شما منتشر نمی‌شود؛ اگر تا ساعت انتشار تأیید نشود، یک درس تأییدشده دیگر منتشر می‌شود.</div></div>';\n  h+='<div cl",
"ass=\"card\"><h2>ساعت‌ها (به وقت تهران)</h2><div class=\"grid2\">'+[['gen','تولید درس (برای روز بعد)'],['publish','انتشار در",
"س و اعلان'],['rem1','یادآوری اول'],['rem2','یادآوری آخر'],['deadline','پایان مهلت'],['early','امتیاز زودهنگام تا']].map(",
"function(x){return '<div><label>'+x[1]+'</label><input type=\"time\" id=\"t_'+x[0]+'\" value=\"'+esc(T[x[0]])+'\" dir=\"ltr\"></",
"div>'}).join('')+'</div>'+\n    '<h2 style=\"margin-top:14px\">امتیازها</h2><div class=\"grid2\">'+[['complete','تکمیل درس'],",
"['perfect','نمره کامل آزمون'],['early','تکمیل زودهنگام'],['weekly','همه درس‌های هفته']].map(function(x){return '<div><la",
"bel>'+x[1]+'</label><input type=\"number\" min=\"0\" id=\"p_'+x[0]+'\" value=\"'+(+P[x[0]])+'\" dir=\"ltr\"></div>'}).join('')+'</",
"div>'+\n    '<h2 style=\"margin-top:14px\">موضوعات آموزشی</h2><div class=\"checks\">'+Object.keys(St.topics).map(function(k){",
"return '<label><input type=\"checkbox\" class=\"tp\" value=\"'+k+'\" style=\"width:auto\"'+(c.topics.indexOf(k)>=0?' checked':''",
")+'> '+esc(St.topics[k])+'</label>'}).join('')+'</div>'+\n    '<label>حداکثر عمر مقاله منبع (روز)</label><input type=\"num",
"ber\" id=\"c_age\" value=\"'+(+c.maxAgeDays)+'\" dir=\"ltr\">'+\n    '<label>متن اعلان انتشار</label><textarea id=\"c_nt\" rows=\"3",
"\">'+esc(c.notifText)+'</textarea>'+\n    '<label><input type=\"checkbox\" id=\"c_board\" style=\"width:auto\"'+(c.showBoard?' c",
"hecked':'')+'> نمایش جدول رتبه‌بندی به کارکنان</label>'+\n    '<button class=\"btn full\" onclick=\"acSaveCfg()\">ذخیره تنظیم",
"ات</button></div>';\n  if(St.host==='wp') h+='<div class=\"card\"><h2>اتصال هوش مصنوعی</h2><div class=\"muted\">هوش مصنوعی را",
"یگان Cloudflare (Workers AI) برای ساخت درس، مربی و ادیتور ریلز. در Cloudflare: شناسه حساب (Account ID) از صفحه اصلی حساب",
"، و توکن از My Profile ← API Tokens ← Create Token با قالب «Workers AI». کلید فقط روی سرور ذخیره می‌شود و دیگر نمایش داد",
"ه نمی‌شود. هنگام قطع اینترنت بین‌الملل، هوش مصنوعی کار نمی‌کند ولی بقیه اپ کار می‌کند.</div>'+\n    (St.aiToken?'<div cla",
"ss=\"rep\">🔑 کلید ذخیره شده است (حساب '+esc(St.aiAccount)+')</div>':'')+\n    '<label>Account ID</label><input id=\"ai_acc\"",
" dir=\"ltr\" autocomplete=\"off\"><label>API Token</label><input id=\"ai_tok\" type=\"password\" dir=\"ltr\" autocomplete=\"off\">'+",
"\n    '<div class=\"row\"><button class=\"btn grow\" onclick=\"acSaveAI()\">ذخیره و آزمایش اتصال</button>'+(St.aiToken?'<button",
" class=\"btn danger\" onclick=\"acSaveAI(true)\">حذف کلید</button>':'')+'</div></div>';\n  return h;\n}\nasync function acSaveA",
"I(clear){\n  try{ await api('ac/admin/ai', clear?{clear:true}:{account:$('#ai_acc').value.trim(),token:$('#ai_tok').value",
".trim()}); acDrop('state'); render(); toast(clear?'کلید حذف شد':'✅ هوش مصنوعی وصل شد'); }catch(e){ toast(e.message); }\n}",
"\nasync function acCfg(b){ try{ await api('ac/admin/cfg',b); acDrop('state'); render(); toast('ذخیره شد'); }catch(e){ toa",
"st(e.message); } }\nfunction acSaveCfg(){\n  var t={}, p={};\n  ['gen','publish','rem1','rem2','deadline','early'].forEach(",
"function(k){ t[k]=$('#t_'+k).value; });\n  ['complete','perfect','early','weekly'].forEach(function(k){ p[k]=+en($('#p_'+",
"k).value); });\n  acCfg({times:t, points:p, topics:[].map.call(document.querySelectorAll('.tp:checked'),function(x){retur",
"n x.value}), maxAgeDays:+en($('#c_age').value), notifText:$('#c_nt').value, showBoard:$('#c_board').checked});\n}\n\n// ---",
"-- مدیر: منابع تحقیق -----\nfunction acSources(){\n  var St=acGet('state','ac/admin/state',{},30000);\n  if(St===undefined)",
" return LOADING; if(!St) return acErr('state');\n  var h='<div class=\"card\"><div class=\"muted\">موتور تحقیق هر روز این منا",
"بع را می‌خواند، مقاله‌های تازه و مرتبط را پیدا می‌کند و از معتبرترین آن‌ها درس می‌سازد. مقاله‌ای که تاریخ انتشار نامعلوم",
" یا قدیمی دارد، متنش در دسترس نیست یا تکراری است، کنار گذاشته می‌شود.</div><button class=\"btn full\" onclick=\"acSrcEdit(n",
"ull)\">+ منبع جدید</button></div><div class=\"card\">';\n  St.sources.forEach(function(s){\n    h+='<div class=\"rep\"><div cla",
"ss=\"row\"><span class=\"grow tt\">'+esc(s.name)+'</span><span class=\"chip '+(s.enabled?(s.last_error?'problem':'done'):'')+",
"'\">'+(s.enabled?(s.last_error?'خطا':'فعال'):'غیرفعال')+'</span></div>'+\n      '<div class=\"tg\" dir=\"ltr\" style=\"text-ali",
"gn:right\">'+esc(s.url)+'</div><div class=\"tg\">'+(s.kind==='html'?'صفحه وب':'فید RSS')+(s.last_ok_at?' · آخرین خواندن موف",
"ق: '+esc(jdt(s.last_ok_at))+' · '+fa(s.last_count||0)+' مورد':'')+(s.last_error?' · خطا: '+esc(s.last_error):'')+'</div>",
"'+\n      '<div class=\"row\" style=\"margin-top:6px\"><button class=\"btn ghost\" onclick=\"acSrcTest(\\''+sid(s.id)+'\\')\">آزمای",
"ش</button><button class=\"btn ghost\" onclick=\"acSrcEdit(\\''+sid(s.id)+'\\')\">ویرایش</button><button class=\"btn ghost\" oncl",
"ick=\"acSrcSave(\\''+sid(s.id)+'\\','+(s.enabled?'false':'true')+')\">'+(s.enabled?'غیرفعال کن':'فعال کن')+'</button></div><",
"/div>';\n  });\n  return h+'</div>';\n}\nfunction acSrcEdit(id){\n  var St=AC.data.state.v, s=id?St.sources.find(function(x){",
"return x.id===id}):{id:'src-'+uid(),name:'',url:'',kind:'rss',pattern:'',enabled:1};\n  showModal('<div class=\"sheet\"><h2",
">'+(id?'ویرایش منبع':'منبع جدید')+'</h2><label>نام</label><input id=\"sn\" value=\"'+esc(s.name)+'\"><label>آدرس (https)</la",
"bel><input id=\"su\" dir=\"ltr\" value=\"'+esc(s.url)+'\">'+\n    '<label>نوع</label><select id=\"sk\"><option value=\"rss\"'+(s.ki",
"nd!=='html'?' selected':'')+'>فید RSS یا Atom</option><option value=\"html\"'+(s.kind==='html'?' selected':'')+'>صفحه فهرس",
"ت مقاله‌ها (HTML)</option></select>'+\n    '<label>الگوی لینک مقاله (فقط برای HTML، عبارت منظم)</label><input id=\"sp\" dir",
"=\"ltr\" value=\"'+esc(s.pattern||'')+'\">'+\n    '<div class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=",
"\"acSrcSave(\\''+sid(s.id)+'\\',true,1)\">ذخیره</button>'+(id?'<button class=\"btn danger\" onclick=\"acSrcDel(\\''+sid(s.id)+'\\",
"')\">حذف</button>':'')+'<button class=\"btn sec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function ac",
"SrcSave(id, enabled, fromForm){\n  var St=AC.data.state.v, s=St.sources.find(function(x){return x.id===id})||{};\n  var b=",
"fromForm?{id:id,name:$('#sn').value.trim(),url:$('#su').value.trim(),kind:$('#sk').value,pattern:$('#sp').value.trim(),e",
"nabled:true}:{id:id,name:s.name,url:s.url,kind:s.kind,pattern:s.pattern,enabled:enabled};\n  try{ await api('ac/admin/sou",
"rce',b); closeModal(); acDrop('state'); render(); toast('ذخیره شد'); }catch(e){ toast(e.message); }\n}\nasync function acS",
"rcDel(id){ if(!confirm('این منبع حذف شود؟')) return; try{ await api('ac/admin/source',{id:id,delete:true}); closeModal()",
"; acDrop('state'); render(); }catch(e){ toast(e.message); } }\nasync function acSrcTest(id){\n  toast('در حال خواندن منبع…",
"');\n  try{ var r=await api('ac/admin/source',{id:id,test:true});\n    showModal('<div class=\"sheet\"><h2>آزمایش منبع</h2>'",
"+(r.ok?'<div class=\"muted\">'+fa(r.count)+' مورد پیدا شد. نمونه:</div>'+r.sample.map(function(x){return '<div class=\"rep\"",
"><div class=\"tt\">'+esc(x.title)+'</div><div class=\"tg\">'+(x.date?esc(jdate(x.date)):'تاریخ در فهرست نیست')+'</div></div>",
"'}).join(''):'<div class=\"err\">'+esc(r.error)+'</div>')+'<button class=\"btn full\" onclick=\"closeModal()\">بستن</button></",
"div>');\n  }catch(e){ toast(e.message); }\n}\n\n// ----- مدیر: گروه‌ها و تعطیلات -----\nfunction acGroupsView(){\n  var St=acG",
"et('state','ac/admin/state',{},30000);\n  if(St===undefined) return LOADING; if(!St) return acErr('state');\n  var mem={};",
" St.members.forEach(function(m){ mem[m.user_id]=m.group_id; });\n  var h='<div class=\"card\"><h2>گروه‌های آموزشی</h2><div ",
"class=\"muted\">هر گروه می‌تواند موضوعات و روزهای کاری خودش را داشته باشد. کسی که در گروهی نیست، در «همه کارکنان» است.</di",
"v>';\n  St.groups.forEach(function(g){\n    var ms=St.users.filter(function(u){return u.role!=='admin'&&u.active&&(mem[u.i",
"d]||'all')===g.id});\n    h+='<div class=\"rep\" role=\"button\" onclick=\"acGrpEdit(\\''+sid(g.id)+'\\')\"><div class=\"row\"><spa",
"n class=\"grow tt\">'+esc(g.name)+'</span><span class=\"muted\">'+fa(ms.length)+' نفر</span></div><div class=\"tg\">'+(g.topic",
"s?g.topics.split(',').map(function(t){return esc(St.topics[t]||t)}).join('، '):'همه موضوعات')+' · روزها: '+WDAYS.filter(",
"function(d){return (','+g.workdays+',').indexOf(','+d[0]+',')>=0}).map(function(d){return d[1]}).join('، ')+(g.active?''",
":' · غیرفعال')+'</div></div>';\n  });\n  h+='<button class=\"btn full\" onclick=\"acGrpEdit(null)\">+ گروه جدید</button></div>",
"';\n  h+='<div class=\"card\"><h2>تعطیلات</h2><div class=\"muted\">در روزهای تعطیل درسی منتشر نمی‌شود و یادآوری ارسال نمی‌شود",
".</div><div class=\"row\" style=\"margin-top:8px\"><input type=\"date\" id=\"hd\" dir=\"ltr\" style=\"flex:1\"><input id=\"hn\" placeh",
"older=\"مناسبت\" style=\"flex:1\"><button class=\"btn\" onclick=\"acHol()\">افزودن</button></div>'+\n    St.holidays.map(function",
"(x){return '<div class=\"rep row\"><span class=\"grow\">'+esc(jdate(x.date,{weekday:'long',day:'numeric',month:'long',year:'",
"numeric'}))+(x.note?' · '+esc(x.note):'')+'</span><button class=\"btn ghost\" onclick=\"acHol(\\''+esc(x.date)+'\\')\">حذف</bu",
"tton></div>'}).join('')+'</div>';\n  return h;\n}\nfunction acGrpEdit(id){\n  var St=AC.data.state.v, g=id?St.groups.find(fu",
"nction(x){return x.id===id}):{id:'g-'+uid(),name:'',topics:'',workdays:'6,0,1,2,3,4',active:1};\n  var mem={}; St.members",
".forEach(function(m){ mem[m.user_id]=m.group_id; });\n  var tp=(g.topics||'').split(',').filter(Boolean), wd=String(g.wor",
"kdays).split(',');\n  showModal('<div class=\"sheet\"><h2>'+(id?'ویرایش گروه':'گروه جدید')+'</h2><label>نام گروه</label><in",
"put id=\"gn\" value=\"'+esc(g.name)+'\">'+\n    '<label>موضوعات (هیچ‌کدام = همه موضوعات)</label><div class=\"checks\">'+Object.",
"keys(St.topics).map(function(k){return '<label><input type=\"checkbox\" class=\"gt\" value=\"'+k+'\" style=\"width:auto\"'+(tp.i",
"ndexOf(k)>=0?' checked':'')+'> '+esc(St.topics[k])+'</label>'}).join('')+'</div>'+\n    '<label>روزهای کاری</label><div c",
"lass=\"checks\">'+WDAYS.map(function(d){return '<label><input type=\"checkbox\" class=\"gw\" value=\"'+d[0]+'\" style=\"width:aut",
"o\"'+(wd.indexOf(String(d[0]))>=0?' checked':'')+'> '+d[1]+'</label>'}).join('')+'</div>'+\n    (g.id!=='all'?'<label>اعضا",
"</label><div class=\"checks\">'+St.users.filter(function(u){return u.role!=='admin'&&u.active}).map(function(u){return '<l",
"abel><input type=\"checkbox\" class=\"gm\" value=\"'+esc(u.id)+'\" style=\"width:auto\"'+(mem[u.id]===g.id?' checked':'')+'> '+e",
"sc(u.name)+(mem[u.id]&&mem[u.id]!==g.id?' <small class=\"muted\">(در گروه دیگر)</small>':'')+'</label>'}).join('')+'</div>",
"':'')+\n    '<label><input type=\"checkbox\" id=\"ga\" style=\"width:auto\"'+(g.active?' checked':'')+'> فعال</label>'+\n    '<d",
"iv class=\"row\" style=\"margin-top:12px\"><button class=\"btn grow\" onclick=\"acGrpSave(\\''+sid(g.id)+'\\')\">ذخیره</button>'+(",
"id&&id!=='all'?'<button class=\"btn danger\" onclick=\"acGrpDel(\\''+sid(g.id)+'\\')\">حذف</button>':'')+'<button class=\"btn s",
"ec\" onclick=\"closeModal()\">انصراف</button></div></div>');\n}\nasync function acGrpSave(id){\n  var q=function(c){return [].",
"map.call(document.querySelectorAll('.'+c+':checked'),function(x){return x.value})};\n  var b={id:id, name:$('#gn').value.",
"trim(), topics:q('gt'), workdays:q('gw').map(Number), active:$('#ga').checked};\n  if(id!=='all') b.members=q('gm');\n  tr",
"y{ await api('ac/admin/group',b); closeModal(); acDrop('state'); render(); toast('ذخیره شد'); }catch(e){ toast(e.message",
"); }\n}\nasync function acGrpDel(id){ if(!confirm('گروه حذف شود؟ اعضا به «همه کارکنان» برمی‌گردند.')) return; try{ await a",
"pi('ac/admin/group',{id:id,delete:true}); closeModal(); acDrop('state'); render(); }catch(e){ toast(e.message); } }\nasyn",
"c function acHol(del){\n  try{ if(del) await api('ac/admin/holiday',{date:del,delete:true}); else { if(!$('#hd').value) r",
"eturn toast('تاریخ را انتخاب کنید'); await api('ac/admin/holiday',{date:$('#hd').value,note:$('#hn').value}); }\n    acDr",
"op('state'); render(); }catch(e){ toast(e.message); }\n}\n\n// ----- مدیر: گزارش رویدادها -----\nfunction acLogView(){\n  var",
" Lg=acGet('log','ac/admin/log',{},20000);\n  if(Lg===undefined) return LOADING; if(!Lg) return acErr('log');\n  return '<d",
"iv class=\"card\"><div class=\"row\"><h2 class=\"grow\" style=\"margin:0\">🧾 رویدادهای سیستم</h2><button class=\"btn ghost\" oncl",
"ick=\"acDrop(\\'log\\');render()\">↻</button></div>'+\n    (Lg.items.length?Lg.items.map(function(x){return '<div class=\"rep\"",
"><span class=\"chip '+(x.level==='error'?'problem':x.level==='warn'?'partial':'')+'\">'+esc({error:'خطا',warn:'هشدار',info",
":'اطلاع'}[x.level]||x.level)+'</span> <span class=\"tg\">'+esc(jdt(x.ts))+(x.user_id?' · '+esc(userName(x.user_id)):'')+'<",
"/span><div style=\"font-size:13px;margin-top:4px\">'+esc(x.msg)+'</div></div>'}).join(''):'<div class=\"muted\">هنوز رویدادی",
" ثبت نشده.</div>')+'</div>';\n}\n\n// ---------- مودال و رندر ----------\nfunction showModal(h){ closeModal(); var m=documen",
"t.createElement('div'); m.className='modal'; m.id='modal'; m.innerHTML=h; m.onclick=function(e){ if(e.target===m) closeM",
"odal(); }; document.body.appendChild(m); }\nfunction closeModal(){ var m=$('#modal'); if(m) m.remove(); }\nfunction go(t){",
" S.tab=t; render(); window.scrollTo(0,0); }\nvar TABS_ADMIN=[['dash','📊','داشبورد'],['reports','📝','گزارش‌ها'],['learn'",
",'🎓','آموزش'],['content','🎬','محتوا'],['tasks','📋','کارها'],['team','👥','تیم'],['me','⚙️','حساب']];\nvar TABS_EMP=[['",
"today','✅','امروز'],['learn','🎓','آموزش'],['content','🎬','محتوا'],['reports','📝','گزارش‌ها'],['me','⚙️','حساب']];\nvar",
" VIEWS={dash:viewDash,reports:viewReports,tasks:viewTasks,team:viewTeam,me:viewMe,today:viewToday,learn:viewLearn,conten",
"t:viewContent};\n\n// اگر کش ذخیره‌شده خراب باشد و نمایش را بشکند، کش کنار گذاشته می‌شود (صف گزارش‌ها دست نمی‌خورد)\nasync ",
"function render(){\n  try{ await renderView(); }\n  catch(e){\n    if(S.data && !S.owner){ S.data=null; try{ localStorage.r",
"emoveItem('cache'); }catch(e2){} await renderView(); }\n    else throw e;\n  }\n}\nasync function renderView(){\n  var app=$(",
"'#app');\n  if(!S.server){ app.innerHTML=viewServer(); return; }\n  if(!S.token){\n    if(S.needsSetup===undefined){ try{ S",
".needsSetup=(await fetchStatus()).needsSetup }catch(e){ S.needsSetup=false } }\n    app.innerHTML=viewLogin(); return;\n  ",
"}\n  if(!S.data){ app.innerHTML='<div class=\"center muted\" style=\"text-align:center\">در حال بارگذاری…</div>'; return; }\n ",
" var tabs=isAdmin()?TABS_ADMIN:TABS_EMP;\n  if(!S.tab||!tabs.some(function(t){return t[0]===S.tab})) S.tab=tabs[0][0];\n  ",
"var title=tabs.find(function(t){return t[0]===S.tab})[2];\n  app.innerHTML=(!S.online?'<div class=\"offline\">آفلاین هستید؛",
" گزارش‌ها ذخیره و بعداً ارسال می‌شوند'+(pending()?' ('+fa(pending())+' در صف)':'')+'</div>'\n      :(pending()?'<div clas",
"s=\"offline\">'+fa(pending())+' گزارش هنوز به سرور نرسیده؛ دوباره تلاش می‌شود</div>':''))+\n    '<header><div class=\"hlogo\"",
">'+LOGO+'</div><div style=\"flex:1\"><h1>'+title+'</h1><div class=\"sub\">'+esc(me().name)+'</div></div>'+acBell()+'<button ",
"class=\"pill\" onclick=\"sync()\">↻ به‌روزرسانی</button></header>'+\n    '<main>'+VIEWS[S.tab]()+'</main><nav class=\"tabs\">'+",
"tabs.map(function(t){return '<button class=\"'+(t[0]===S.tab?'on':'')+'\" onclick=\"go(\\''+t[0]+'\\')\"><span class=\"i\">'+t[1",
"]+'</span>'+t[2]+'</button>'}).join('')+'</nav>';\n}\nwindow.onBack=function(){ if($('#modal')){closeModal();return true} ",
"if(S.data&&S.tab){var t=(isAdmin()?TABS_ADMIN:TABS_EMP)[0][0]; if(S.tab!==t){go(t);return true}} return false; };\nwindow",
".openLearn=function(){ if(!S.data) return; closeModal(); AC.sub=null; acDrop('home'); go('learn'); };\nif(location.hash==",
"='#learn' && S.data){ S.tab='learn'; history.replaceState(null,'',location.pathname); }\nrender();\nif(S.token) sync(true)",
";\nsetInterval(function(){ if(S.token && !$('#modal') && S.tab!=='content' && !(S.tab==='learn' && (AC.sub==='coach'||AC.",
"sub==='lessons'||AC.sub==='ai'))) sync(true); }, 120000); // در بخش محتوا، نوشتن پرامپت با رندر دوباره قطع نشود\ndocument",
".addEventListener('keydown',function(e){ var t=e.target; if((e.key==='Enter'||e.key===' ') && t && t.getAttribute && t.g",
"etAttribute('role')==='button'){ e.preventDefault(); t.click(); } });\nwindow.addEventListener('storage',function(e){ if(",
"e.key==='outbox'){ S.outbox=loadOutbox(); if(S.token) render(); } });\ndocument.addEventListener('visibilitychange',funct",
"ion(){ if(!document.hidden && S.token) sync(true); });\n</script>\n</body>\n</html>\n"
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
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Auth-Token',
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
    await acSeed(db, Date.now());
    const acUnread = (await db.prepare('SELECT COUNT(*) AS c FROM ac_notifs WHERE user_id = ? AND read_at IS NULL').bind(me.id).first()).c;
    return json({ user: pubUser(me), areas: areas.results, tasks: tasks.results, users: users.results.map(pubUser), reports: reports.results, lessons: lessons.results, lessonsDone: done.results, acUnread });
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

  // آکادمی هوشمند (درس روز، آزمون، امتیاز، مربی، پنل مدیر): مسیرهای ac/…
  const acRes = await academyApi(env, db, me, admin, path, body);
  if (acRes) return acRes;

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

// ================= آکادمی هوشمند آموزش روزانه =================
// این بخش در build.js داخل worker.js قرار می‌گیرد (پیش از export default).
// همه زمان‌بندی‌ها سمت سرور است: Cron Trigger هر ۱۵ دقیقه acTick را صدا می‌زند؛
// اگر Cron تعریف نشده باشد، درخواست‌های اپ هم (حداکثر هر ۱۰ دقیقه یک‌بار) همان کار را انجام می‌دهند.
// ایران از ۱۴۰۱ ساعت تابستانی ندارد: همیشه UTC+03:30.

const AC_SEED = JSON.parse([
"[{\"id\":\"AS-01\",\"topic\":\"marketing\",\"title\":\"جایگاه‌یابی: چرا مشتری باید از ما بخرد؟\",\"summary\":\"مشتری بین ده فروشنده مشا",
"به، کسی را انتخاب می‌کند که یک دلیل روشن و به‌یادماندنی در ذهنش ساخته باشد.\",\"body\":\"مشتری قصاب یا صاحب کافه هر روز با چ",
"ند فروشنده یخچال و تجهیزات صحبت می‌کند. اگر همه بگویند «کیفیت عالی، قیمت مناسب»، در ذهن او هیچ‌کدام جایی ندارند. جایگاه‌",
"یابی یعنی یک جمله روشن که بگوید ما برای چه کسی، چه مشکلی را بهتر از بقیه حل می‌کنیم.\\n\\nال ریز و جک تراوت در کتاب «جایگا",
"ه‌یابی» توضیح می‌دهند که نبرد بازاریابی در ذهن مشتری اتفاق می‌افتد، نه در کارخانه. ذهن مشتری شلوغ است و فقط یکی دو برند ",
"را در هر دسته به خاطر می‌سپارد. پس به‌جای اینکه همه‌چیز را بگوییم، باید یک چیز را آن‌قدر روشن و تکراری بگوییم که به اسم ",
"ما گره بخورد.\\n\\nبرای پیدا کردن جایگاه، سه سؤال را جواب بدهید. اول: مشتری اصلی ما کیست؟ مثلاً قصابی‌ها و پروتئینی‌های مح",
"له، نه «همه». دوم: بزرگ‌ترین نگرانی او چیست؟ برای قصاب معمولاً خراب شدن گوشت، مصرف برق و خرابی در تابستان است. سوم: ما د",
"ر کدام یک از این نگرانی‌ها واقعاً بهتریم و می‌توانیم ثابتش کنیم؟ شاید بدنه استیل باکیفیت، شاید خدمات پس از فروش سریع، شا",
"ید نصب در همان هفته.\\n\\nجمله جایگاه باید کوتاه، مشخص و قابل‌اثبات باشد. «یخچال ما بهترین است» قابل‌اثبات نیست. «اگر یخچا",
"لتان در تابستان خراب شود، تکنسین ما همان روز می‌آید» مشخص است و مشتری می‌تواند آن را از مشتریان قبلی بپرسد.\\n\\nوقتی جایگ",
"اه روشن شد، باید در همه جا تکرار شود: در اولین جمله تماس تلفنی، در کپشن اینستاگرام، در پیش‌فاکتور و حتی روی کارت ویزیت. ",
"جایگاهی که فقط مدیر بداند، جایگاه نیست؛ همه کارکنان باید آن را با یک زبان بگویند.\\n\\nیک اشتباه رایج این است که برای جلب ",
"همه مشتری‌ها، جایگاه را کلی کنیم. نتیجه این می‌شود که هیچ مشتری‌ای احساس نمی‌کند این پیام برای خود اوست. جایگاه دقیق، مش",
"تری‌های درست را جذب می‌کند و رقابت قیمتی را کم می‌کند.\",\"example\":\"علی با صاحب یک پروتئینی در شهرری تماس می‌گیرد. به‌جای",
" فهرست کردن همه مدل‌ها می‌گوید: «ما یخچال قصابی را طوری می‌سازیم که در گرمای مرداد هم دما ثابت بماند، و اگر مشکلی پیش بی",
"اید تکنسین همان روز می‌آید. چند قصابی همین منطقه از ما خریده‌اند؛ شماره‌شان را می‌دهم که خودتان بپرسید.» مشتری که دو سال",
" پیش یخچالش در تابستان خراب شده بود، همین جمله را به خاطر می‌سپارد و برای دیدن نمونه کار وقت می‌گذارد.\",\"technique\":\"۱. ",
"مشتری اصلی‌تان را در یک عبارت بنویسید (مثلاً «قصابی‌های تهران و حومه»).\\n۲. سه نگرانی بزرگ او را از تماس‌های اخیر فهرست ",
"کنید.\\n۳. نگرانی‌ای را انتخاب کنید که ما در آن واقعاً قوی‌تر هستیم و می‌توانیم ثابتش کنیم.\\n۴. یک جمله ۱۵ کلمه‌ای بسازید",
": «برای [مشتری] که نگران [مشکل] است، ما [راه‌حل قابل‌اثبات]».\\n۵. این جمله را در اولین دقیقه هر تماس امروز بگویید.\",\"exe",
"rcise\":\"جمله جایگاه خودتان را برای یکی از سه حوزه (یخچال، اسپرسوساز یا کافه) بنویسید و امروز در دست‌کم ۵ تماس یا پیام از",
" آن استفاده کنید. در گزارش بنویسید مشتری‌ها چه واکنشی نشان دادند و کدام نسخه جمله بهتر جواب داد.\",\"keypoints\":[\"جایگاه‌ی",
"ابی در ذهن مشتری اتفاق می‌افتد و فقط یک پیام روشن در آن می‌ماند.\",\"جمله جایگاه باید کوتاه، مشخص و قابل‌اثبات باشد.\",\"همه",
" کارکنان باید جایگاه را با یک زبان و در همه کانال‌ها تکرار کنند.\"],\"quiz\":[{\"q\":\"کدام جمله، جایگاه‌یابی بهتری برای فروش ",
"یخچال قصابی است؟\",\"options\":[\"ما انواع یخچال و تجهیزات را داریم\",\"قیمت ما از همه مناسب‌تر است\",\"یخچال‌های ما بهترین کیفی",
"ت را دارند\",\"اگر یخچالتان در تابستان خراب شود، تکنسین ما همان روز می‌آید\"],\"answer\":3,\"why\":\"این جمله مشخص است، به نگران",
"ی واقعی قصاب جواب می‌دهد و مشتری می‌تواند درستی‌اش را بررسی کند.\"},{\"q\":\"طبق درس، نبرد اصلی بازاریابی کجا اتفاق می‌افتد؟",
"\",\"options\":[\"در ذهن مشتری\",\"در قیمت‌گذاری\",\"در تعداد مدل‌های محصول\",\"در کارخانه و خط تولید\"],\"answer\":0,\"why\":\"ریز و تر",
"اوت می‌گویند مشتری فقط یکی دو برند را در ذهن نگه می‌دارد و رقابت برای همان جاست.\"},{\"q\":\"چرا جایگاه کلی مثل «برای همه مش",
"تری‌ها» خطرناک است؟\",\"options\":[\"چون هیچ مشتری‌ای احساس نمی‌کند پیام برای خود اوست\",\"چون هزینه تبلیغات را بالا می‌برد\",\"",
"چون قانونی نیست\",\"چون رقبا آن را کپی می‌کنند\"],\"answer\":0,\"why\":\"پیام کلی به نگرانی مشخص هیچ‌کس جواب نمی‌دهد و در ذهن نم",
"ی‌ماند.\"}],\"source_name\":\"کتاب Positioning: The Battle for Your Mind\",\"source_title\":\"Al Ries & Jack Trout\",\"source_date",
"\":\"1981-01-01\",\"source_url\":\"\"},{\"id\":\"AS-02\",\"topic\":\"sales\",\"title\":\"فروش با سؤال: روش SPIN برای مشتری‌های سازمانی\",\"s",
"ummary\":\"به‌جای معرفی محصول، با چهار نوع سؤال کاری کنید که مشتری خودش نیاز را ببیند و بگوید.\",\"body\":\"نیل رکهام و تیمش د",
"ر دهه ۱۹۸۰ هزاران جلسه فروش را بررسی کردند و نتیجه گرفتند که در فروش‌های بزرگ، فروشنده‌های موفق کمتر حرف می‌زنند و بیشتر",
" سؤال می‌پرسند. حاصل این پژوهش کتاب «فروش اسپین» است. SPIN مخفف چهار نوع سؤال است.\\n\\nسؤال‌های موقعیت (Situation): وضعیت",
" فعلی مشتری را روشن می‌کنند. «الان چند یخچال دارید؟ چند سال است کار می‌کنند؟» این سؤال‌ها لازم‌اند ولی زیادشان مشتری را ",
"خسته می‌کند؛ هر چه را می‌توانید از قبل بدانید، نپرسید.\\n\\nسؤال‌های مشکل (Problem): دنبال نارضایتی می‌گردند. «در تابستان ",
"دمای یخچال چطور است؟ قبض برق راضی‌تان می‌کند؟» اینجا مشتری شروع می‌کند به گفتن دردهایش.\\n\\nسؤال‌های پیامد (Implication):",
" مشکل کوچک را به اثر واقعی‌اش وصل می‌کنند. «وقتی دما بالا می‌رود، چقدر گوشت دور ریخته می‌شود؟ مشتری‌ها متوجه می‌شوند؟» ا",
"ین سؤال‌ها مهم‌ترین بخش‌اند، چون مشتری تازه می‌فهمد مشکلش چقدر برایش گران تمام می‌شود.\\n\\nسؤال‌های نیاز به راه‌حل (Need-",
"payoff): مشتری را وادار می‌کنند خودش ارزش راه‌حل را بگوید. «اگر دما همیشه ثابت بماند، چه چیزی برایتان عوض می‌شود؟» وقتی ",
"خود مشتری جواب می‌دهد «دیگر گوشت دور نمی‌ریزم»، قانع شده است؛ شما چیزی را به زور نفروخته‌اید.\\n\\nنکته مهم: محصول را فقط ",
"وقتی معرفی کنید که مشتری نیاز را با زبان خودش گفته باشد. معرفی زودهنگام، مشتری را به حالت دفاعی می‌برد و بحث را به قیمت ",
"می‌کشاند. در فروش یخچال صنعتی یا تجهیزات کافه که مبلغ بالاست و تصمیم چند روز طول می‌کشد، این روش اثر بیشتری دارد تا فروش",
"‌های کوچک و فوری.\",\"example\":\"مریم با کافه‌ای تازه‌تأسیس صحبت می‌کند. به‌جای فرستادن لیست قیمت آسیاب، می‌پرسد: «روزی چند",
" فنجان سرو می‌کنید؟» (موقعیت) «آسیاب فعلی در ساعت شلوغی عقب نمی‌ماند؟» (مشکل) «وقتی صف طولانی می‌شود، مشتری‌ها منتظر می‌",
"مانند یا می‌روند؟» (پیامد) صاحب کافه می‌گوید عصرها چند مشتری رفته‌اند. مریم می‌پرسد: «اگر سرعت آماده کردن هر فنجان نصف ش",
"ود، عصرها چقدر فروش بیشتری دارید؟» (نیاز به راه‌حل). حالا معرفی آسیاب جدید پاسخ به نیازی است که خود مشتری گفته.\",\"techni",
"que\":\"۱. قبل از تماس، دو سؤال موقعیت انتخاب کنید که واقعاً جوابشان را نمی‌دانید.\\n۲. دست‌کم دو سؤال مشکل بپرسید و جواب ر",
"ا یادداشت کنید.\\n۳. برای هر مشکل، یک سؤال پیامد بپرسید: «این موضوع چه هزینه‌ای برایتان دارد؟»\\n۴. با یک سؤال نیاز به راه",
"‌حل، از مشتری بخواهید ارزش راه‌حل را خودش بگوید.\\n۵. فقط بعد از آن، محصول را با همان کلمات مشتری معرفی کنید.\",\"exercise\"",
":\"برای تماس‌های امروز، یک برگه با ۸ سؤال SPIN (۲ از هر نوع) برای یکی از حوزه‌ها بنویسید و در دست‌کم ۳ تماس از آن استفاده",
" کنید. در گزارش بنویسید کدام سؤال پیامد بیشترین اطلاعات را از مشتری بیرون کشید.\",\"keypoints\":[\"در فروش‌های بزرگ، سؤال‌ها",
"ی درست از معرفی محصول قوی‌ترند.\",\"سؤال‌های پیامد مشکل کوچک را به هزینه واقعی وصل می‌کنند.\",\"محصول را وقتی معرفی کنید که ",
"مشتری نیاز را با زبان خودش گفته است.\"],\"quiz\":[{\"q\":\"«وقتی دمای یخچال بالا می‌رود، چقدر گوشت دور ریخته می‌شود؟» چه نوع س",
"ؤالی است؟\",\"options\":[\"نیاز به راه‌حل\",\"پیامد\",\"موقعیت\",\"مشکل\"],\"answer\":1,\"why\":\"این سؤال مشکل دما را به هزینه واقعی آن",
" (دور ریختن گوشت) وصل می‌کند.\"},{\"q\":\"بهترین زمان معرفی محصول در روش SPIN کی است؟\",\"options\":[\"وقتی مشتری قیمت پرسید\",\"ا",
"ول تماس، برای صرفه‌جویی در وقت\",\"بعد از اینکه مشتری نیاز را خودش گفته باشد\",\"فقط در جلسه حضوری\"],\"answer\":2,\"why\":\"معرفی",
" زودهنگام مشتری را دفاعی می‌کند؛ وقتی خودش نیاز را گفت، محصول پاسخ آن نیاز است.\"},{\"q\":\"چرا نباید سؤال‌های موقعیت زیادی ",
"پرسید؟\",\"options\":[\"چون رقبا هم می‌پرسند\",\"چون وقت تماس محدود است و باید قیمت گفت\",\"چون مشتری را خسته می‌کنند و ارزشی بر",
"ایش ندارند\",\"چون جوابشان مهم نیست\"],\"answer\":2,\"why\":\"رکهام نشان داد سؤال‌های موقعیت زیاد برای مشتری خسته‌کننده است؛ آنچ",
"ه را می‌توان از قبل دانست نباید پرسید.\"}],\"source_name\":\"کتاب SPIN Selling\",\"source_title\":\"Neil Rackham\",\"source_date\":",
"\"1988-01-01\",\"source_url\":\"\"},{\"id\":\"AS-03\",\"topic\":\"psychology\",\"title\":\"اثبات اجتماعی: مشتری به تجربه دیگران اعتماد می",
"‌کند\",\"summary\":\"وقتی مشتری مطمئن نیست، به کاری که افراد شبیه خودش کرده‌اند نگاه می‌کند؛ این تجربه‌ها را درست نشان دهید.",
"\",\"body\":\"رابرت چیالدینی در کتاب «تأثیر» شش اصل متقاعدسازی را توضیح می‌دهد. یکی از قوی‌ترین آن‌ها «اثبات اجتماعی» است: آ",
"دم‌ها وقتی درباره کاری مطمئن نیستند، نگاه می‌کنند دیگران، به‌خصوص کسانی که شبیه خودشان هستند، چه کرده‌اند.\\n\\nبرای صاحب ",
"یک قصابی، خرید یخچال ویترینی تصمیم بزرگی است. او نمی‌تواند کیفیت کمپرسور یا عایق را خودش بسنجد. پس دنبال نشانه می‌گردد: ",
"آیا قصاب‌های دیگر از این شرکت خریده‌اند؟ راضی‌اند؟ اینجا جمله «ما بهترینیم» اثری ندارد، اما «۱۲ قصابی در همین منطقه از م",
"ا خریده‌اند» اثر زیادی دارد.\\n\\nاثبات اجتماعی وقتی قوی‌تر است که سه ویژگی داشته باشد. اول، شباهت: نمونه باید شبیه مشتری ",
"باشد؛ برای پروتئینی، نمونه پروتئینی، نه هتل. دوم، مشخص بودن: نام فروشگاه، محله و عکس واقعی بیشتر از «مشتریان زیادی» اعتم",
"اد می‌سازد. سوم، قابل‌بررسی بودن: وقتی می‌گویید «شماره‌شان را می‌دهم که بپرسید»، مشتری احساس می‌کند چیزی پنهان نیست.\\n\\n",
"در اینستاگرام هم همین اصل کار می‌کند. ویدیوی کوتاه از نصب در یک فروشگاه واقعی، پیام رضایت مشتری با اجازه خودش، و تعداد س",
"فارش‌های این ماه، همه اثبات اجتماعی‌اند. برای اسپرسوساز خانگی، عکس قهوه‌ای که مشتری خودش در خانه درست کرده و فرستاده، از",
" عکس تبلیغاتی قانع‌کننده‌تر است.\\n\\nیک هشدار جدی: اثبات اجتماعی باید واقعی باشد. نظر ساختگی یا عدد اغراق‌آمیز، اگر لو بر",
"ود، اعتماد را برای همیشه از بین می‌برد. همیشه از مشتری اجازه بگیرید و فقط واقعیت را نشان دهید.\",\"example\":\"رضا در دایرکت",
" اینستاگرام از خریداری که برای اسپرسوساز مردد است، به‌جای تخفیف، سه چیز می‌فرستد: ویدیوی ۲۰ ثانیه‌ای خریدار دیگری که با ",
"همین دستگاه کاپوچینو درست می‌کند، اسکرین‌شات پیام رضایت او (با اجازه‌اش و بدون شماره تلفن)، و این جمله: «این ماه ۹ نفر ه",
"مین مدل را برای خانه گرفته‌اند.» خریدار می‌پرسد «برای مبتدی سخت نیست؟» و رضا ویدیوی آموزش یک‌دقیقه‌ای همان مشتری را می‌ف",
"رستد.\",\"technique\":\"۱. از ۵ مشتری راضی اخیر اجازه بگیرید که نامشان یا عکس کارشان را نشان دهید.\\n۲. برای هر حوزه، دست‌کم ",
"۲ نمونه شبیه به مشتری‌های اصلی آماده کنید (عکس، ویدیو یا پیام).\\n۳. در گفت‌وگو، نمونه‌ای را نشان دهید که بیشترین شباهت ر",
"ا به همان مشتری دارد.\\n۴. هر جا ممکن است، راه بررسی بدهید: آدرس فروشگاه یا شماره مشتری با اجازه خودش.\\n۵. هیچ‌وقت عدد یا",
" نظر ساختگی نسازید.\",\"exercise\":\"امروز با ۳ مشتری راضی تماس بگیرید یا پیام بدهید و اجازه بگیرید که از عکس یا نظرشان استف",
"اده کنید. نتیجه را در گزارش بنویسید: چند نفر موافقت کردند و چه نمونه‌ای جمع شد.\",\"keypoints\":[\"در عدم اطمینان، مشتری به ",
"رفتار افراد شبیه خودش نگاه می‌کند.\",\"اثبات اجتماعی باید شبیه، مشخص و قابل‌بررسی باشد.\",\"نظر یا عدد ساختگی اعتماد را برای",
" همیشه از بین می‌برد.\"],\"quiz\":[{\"q\":\"برای قانع کردن صاحب یک پروتئینی، کدام نمونه اثر بیشتری دارد؟\",\"options\":[\"نام و عک",
"س یک پروتئینی دیگر در همان منطقه که از ما خریده\",\"تعریف فروشنده از کیفیت محصول\",\"آمار کلی فروش سال گذشته\",\"عکس یخچال در ",
"یک هتل بزرگ\"],\"answer\":0,\"why\":\"اثبات اجتماعی وقتی قوی‌تر است که نمونه شبیه خود مشتری و مشخص باشد.\"},{\"q\":\"کدام کار اثبا",
"ت اجتماعی را قابل‌اعتمادتر می‌کند؟\",\"options\":[\"ارسال کاتالوگ کامل\",\"گفتن «مشتریان زیادی داریم»\",\"دادن تخفیف ویژه\",\"پیشن",
"هاد اینکه مشتری خودش از خریدار قبلی بپرسد (با اجازه او)\"],\"answer\":3,\"why\":\"قابل‌بررسی بودن نشان می‌دهد چیزی پنهان نیست ",
"و اعتماد می‌سازد.\"},{\"q\":\"چرا ساختن نظر مشتری جعلی، حتی یک بار، اشتباه بزرگی است؟\",\"options\":[\"چون اگر لو برود اعتماد بر",
"ای همیشه از بین می‌رود\",\"چون رقبا هم این کار را می‌کنند\",\"چون وقت‌گیر است\",\"چون اینستاگرام اجازه نمی‌دهد\"],\"answer\":0,\"w",
"hy\":\"اثبات اجتماعی بر اعتماد بنا شده و تقلب کشف‌شده آن را نابود می‌کند.\"}],\"source_name\":\"کتاب Influence: The Psychology",
" of Persuasion\",\"source_title\":\"Robert B. Cialdini\",\"source_date\":\"1984-01-01\",\"source_url\":\"\"},{\"id\":\"AS-04\",\"topic\":\"n",
"egotiation\",\"title\":\"مذاکره روی منافع، نه موضع\",\"summary\":\"پشت «فقط تخفیف می‌خواهم» معمولاً یک نیاز واقعی است؛ آن را پید",
"ا کنید تا بدون باختن سود به توافق برسید.\",\"body\":\"راجر فیشر و ویلیام یوری در کتاب «رسیدن به آری» که حاصل پروژه مذاکره دا",
"نشگاه هاروارد است، فرق «موضع» و «منفعت» را توضیح می‌دهند. موضع چیزی است که طرف مقابل می‌گوید می‌خواهد: «۲۰ درصد تخفیف». ",
"منفعت دلیل پشت آن است: شاید نقدینگی کم دارد، شاید از قیمت رقیب ترسیده، شاید می‌خواهد پیش شریکش ثابت کند معامله خوبی کرده",
".\\n\\nوقتی فقط روی موضع چانه می‌زنیم، بازی برد و باخت می‌شود: هر درصد تخفیف از سود ما کم می‌شود. اما وقتی منفعت را پیدا ک",
"نیم، راه‌های بیشتری باز می‌شود. اگر مشکل نقدینگی است، شاید پرداخت در دو قسط از تخفیف بهتر باشد. اگر از قیمت رقیب ترسیده،",
" شاید مقایسه دقیق گارانتی و خدمات کافی باشد.\\n\\nسؤال کلیدی این است: «برای اینکه این خرید برایتان درست باشد، چه چیزی مهم‌",
"تر از همه است؟» و بعد سکوت کنید و گوش بدهید.\\n\\nمفهوم دوم کتاب «بهترین جایگزین توافق» یا BATNA است: اگر این معامله سر نگ",
"یرد، شما و مشتری چه گزینه‌ای دارید؟ اگر جایگزین مشتری یک یخچال ارزان بی‌گارانتی است، باید هزینه واقعی آن گزینه را روشن ک",
"نید. و اگر جایگزین شما مشتری‌های دیگرند، لازم نیست زیر قیمت تمام‌شده بفروشید.\\n\\nسوم، به‌جای امتیاز دادن یک‌طرفه، امتیاز",
" را معامله کنید: «اگر پیش‌پرداخت را امروز بدهید، نصب را رایگان انجام می‌دهیم.» این‌طور مشتری احساس برد دارد و ما هم چیزی",
" بی‌دلیل نداده‌ایم.\\n\\nدر آخر، معیار منصفانه پیشنهاد کنید: لیست قیمت رسمی، قیمت مواد اولیه یا شرایط مشتری‌های مشابه. وقت",
"ی بحث از «من می‌گویم، تو می‌گویی» به «معیار منصفانه چیست» برود، فضای مذاکره آرام‌تر می‌شود.\",\"example\":\"صاحب یک فست‌فود ",
"برای خرید یخچال زیرکانتری و میز استیل ۱۵ درصد تخفیف می‌خواهد. حسین می‌پرسد: «چه چیزی برایتان مهم‌تر است، مبلغ کل یا زمان",
" پرداخت؟» مشتری می‌گوید تا افتتاح مغازه نقدینگی ندارد. حسین پیشنهاد می‌دهد ۴۰ درصد الان و بقیه یک ماه بعد از افتتاح، با ",
"قیمت لیست. مشتری می‌پذیرد، چون مشکل واقعی‌اش حل شده، و شرکت سودش را نگه داشته است.\",\"technique\":\"۱. وقتی مشتری عدد یا شر",
"طی گفت، فوراً جواب ندهید؛ بپرسید «چرا این برایتان مهم است؟»\\n۲. منفعت پشت موضع را یادداشت کنید (نقدینگی، اعتماد، زمان، ا",
"عتبار).\\n۳. دست‌کم دو گزینه بسازید که منفعت را پوشش دهد ولی سود را حفظ کند.\\n۴. هر امتیاز را مشروط کنید: «اگر شما …، ما ",
"…».\\n۵. از معیار منصفانه (لیست قیمت، شرایط مشتری‌های مشابه) کمک بگیرید.\",\"exercise\":\"آخرین مشتری‌ای را که تخفیف خواست به",
" یاد بیاورید و بنویسید منفعت احتمالی پشت درخواستش چه بود و دو پیشنهاد جایگزین تخفیف چه می‌توانست باشد. امروز در دست‌کم ی",
"ک مذاکره، سؤال «چه چیزی مهم‌تر است؟» را بپرسید و نتیجه را گزارش کنید.\",\"keypoints\":[\"موضع چیزی است که مشتری می‌گوید؛ منف",
"عت دلیلی است که پشت آن است.\",\"امتیاز را یک‌طرفه ندهید؛ آن را با چیزی معامله کنید.\",\"بهترین جایگزین توافق (BATNA) خودتان ",
"و مشتری را بشناسید.\"],\"quiz\":[{\"q\":\"مشتری می‌گوید «فقط با ۲۰ درصد تخفیف می‌خرم». این جمله چیست؟\",\"options\":[\"موضع\",\"معیا",
"ر منصفانه\",\"BATNA\",\"منفعت\"],\"answer\":0,\"why\":\"این خواسته اعلام‌شده است؛ منفعت دلیل پشت آن است که باید کشف شود.\"},{\"q\":\"ک",
"دام پاسخ با روش مذاکره روی منافع هماهنگ‌تر است؟\",\"options\":[\"«رقیب‌ها کیفیت ندارند»\",\"«کمتر از این نمی‌شود»\",\"«باشد، ۱۰ ",
"درصد می‌دهم»\",\"«چه چیزی برایتان مهم‌تر است، مبلغ کل یا زمان پرداخت؟»\"],\"answer\":3,\"why\":\"این سؤال منفعت واقعی مشتری را آ",
"شکار می‌کند و راه‌حل‌های بیشتری باز می‌کند.\"},{\"q\":\"«اگر پیش‌پرداخت را امروز بدهید، نصب رایگان است» نمونه چیست؟\",\"option",
"s\":[\"BATNA مشتری\",\"معامله امتیاز در برابر امتیاز\",\"تهدید\",\"امتیاز یک‌طرفه\"],\"answer\":1,\"why\":\"امتیاز مشروط است؛ هر دو طر",
"ف چیزی می‌گیرند.\"}],\"source_name\":\"کتاب Getting to Yes\",\"source_title\":\"Roger Fisher & William Ury\",\"source_date\":\"1981-",
"01-01\",\"source_url\":\"\"},{\"id\":\"AS-05\",\"topic\":\"objections\",\"title\":\"جواب دادن به «گران است» بدون دفاع کردن\",\"summary\":\"ا",
"عتراض قیمت معمولاً یعنی مشتری هنوز ارزش را ندیده؛ با گوش دادن و پرسیدن، اعتراض واقعی را پیدا کنید.\",\"body\":\"جب بلانت در ",
"کتاب «اعتراض‌ها» می‌گوید اعتراض بخش طبیعی فروش است و نشانه آن است که مشتری هنوز در گفت‌وگو مانده. مشکل از اعتراض نیست، ا",
"ز واکنش ماست: بیشتر فروشنده‌ها وقتی «گران است» می‌شنوند، فوراً دفاع می‌کنند یا تخفیف می‌دهند.\\n\\nیک روش ساده و پرکاربرد ",
"چهار مرحله دارد: گوش بده، تأیید کن، بپرس، پاسخ بده.\\n\\nگوش بده: حرف مشتری را قطع نکنید. بگذارید کامل بگوید. گاهی همین که",
" حرفش شنیده شود، نیمی از اعتراض حل شده است.\\n\\nتأیید کن: تأیید یعنی احترام به نگرانی، نه قبول کردن حرف. «حق دارید، خرید ",
"یخچال صنعتی هزینه کمی نیست.» این جمله مشتری را از حالت دفاعی بیرون می‌آورد.\\n\\nبپرس: «گران» نسبت به چه؟ نسبت به رقیب؟ نس",
"بت به بودجه؟ نسبت به ارزشی که فکر می‌کند می‌گیرد؟ سؤال خوب: «وقتی می‌گویید گران است، با چه چیزی مقایسه می‌کنید؟» جواب ای",
"ن سؤال اعتراض واقعی را نشان می‌دهد.\\n\\nپاسخ بده: حالا پاسخ متناسب بدهید. اگر مقایسه با رقیب است، تفاوت‌ها را شفاف کنید: ",
"ضخامت ورق استیل، نوع کمپرسور، گارانتی، خدمات. اگر مشکل بودجه است، گزینه کوچک‌تر یا شرایط پرداخت. اگر ارزش را نمی‌بیند، ه",
"زینه نداشتن محصول را با عدد خود او حساب کنید.\\n\\nبعد از پاسخ، حتماً بررسی کنید: «با این توضیح، نگرانی‌تان درباره قیمت بر",
"طرف شد؟» اگر نه، هنوز اعتراض اصلی را پیدا نکرده‌اید. یادتان باشد تخفیف فوری به مشتری می‌گوید قیمت اول واقعی نبود و اعتما",
"د را کم می‌کند.\",\"example\":\"مشتری کافه می‌گوید: «دستگاه اسپرسو شما ۳۰ درصد از فلان فروشگاه گران‌تر است.» سارا تأیید می‌ک",
"ند و می‌پرسد: «مدل آن‌ها را به من می‌گویید که دقیق مقایسه کنیم؟» معلوم می‌شود مدل ارزان‌تر یک گروپ دارد و گارانتی رسمی ن",
"دارد. سارا می‌گوید: «در ساعت شلوغی کافه شما، یک گروپ یعنی صف. حساب کنیم: اگر روزی ۲۰ سفارش به خاطر صف از دست برود، چقدر ",
"می‌شود؟» مشتری خودش حساب می‌کند و بحث از قیمت به ظرفیت می‌رسد.\",\"technique\":\"۱. بعد از شنیدن اعتراض، دو ثانیه مکث کنید و",
" حرف را قطع نکنید.\\n۲. یک جمله تأیید بگویید: «حق دارید، …».\\n۳. بپرسید: «با چه چیزی مقایسه می‌کنید؟» یا «غیر از قیمت، نگ",
"رانی دیگری هم هست؟»\\n۴. پاسخ را متناسب با اعتراض واقعی بدهید، نه اعتراض ظاهری.\\n۵. در آخر بپرسید: «این توضیح نگرانی‌تان ",
"را برطرف کرد؟»\",\"exercise\":\"سه اعتراض رایجی که این هفته شنیده‌اید بنویسید و برای هر کدام سؤال «بپرس» و پاسخ مناسب را آما",
"ده کنید. امروز در دست‌کم یک تماس روش چهارمرحله‌ای را اجرا کنید و در گزارش بنویسید اعتراض واقعی مشتری چه بود.\",\"keypoints",
"\":[\"اعتراض نشانه ادامه گفت‌وگوست، نه پایان آن.\",\"قبل از پاسخ، با سؤال اعتراض واقعی را پیدا کنید.\",\"تخفیف فوری اعتماد به ",
"قیمت را کم می‌کند.\"],\"quiz\":[{\"q\":\"مرحله «تأیید کن» یعنی چه؟\",\"options\":[\"حرف مشتری را تکرار کنیم و بحث را عوض کنیم\",\"فو",
"راً تخفیف بدهیم\",\"قبول کنیم که قیمت ما واقعاً گران است\",\"به نگرانی مشتری احترام بگذاریم بدون اینکه حرفش را قبول کنیم\"],\"",
"answer\":3,\"why\":\"تأیید یعنی نشان دادن درک نگرانی، که مشتری را از حالت دفاعی بیرون می‌آورد.\"},{\"q\":\"بهترین سؤال بعد از شن",
"یدن «گران است» کدام است؟\",\"options\":[\"«با چه چیزی مقایسه می‌کنید؟»\",\"«کیفیت را در نظر گرفته‌اید؟»\",\"«چقدر بودجه دارید؟»\"",
",\"«می‌خواهید تخفیف بدهم؟»\"],\"answer\":0,\"why\":\"این سؤال نشان می‌دهد اعتراض واقعی رقیب است، بودجه است یا ارزش.\"},{\"q\":\"چرا",
" دادن تخفیف فوری در برابر اعتراض قیمت توصیه نمی‌شود؟\",\"options\":[\"چون به مشتری می‌گوید قیمت اول واقعی نبود\",\"چون همیشه م",
"منوع است\",\"چون مشتری‌ها تخفیف دوست ندارند\",\"چون حسابداری را پیچیده می‌کند\"],\"answer\":0,\"why\":\"تخفیف بی‌مقدمه اعتبار قیمت",
" و اعتماد مشتری را کم می‌کند.\"}],\"source_name\":\"کتاب Objections: The Ultimate Guide for Mastering the Art and Science of",
" Getting Past No\",\"source_title\":\"Jeb Blount\",\"source_date\":\"2018-01-01\",\"source_url\":\"\"},{\"id\":\"AS-06\",\"topic\":\"loyalty",
"\",\"title\":\"تماس بعد از خرید: مشتری راضی، مشتری تکراری\",\"summary\":\"فروش با تحویل تمام نمی‌شود؛ یک تماس ساده بعد از خرید، ",
"رضایت را می‌سنجد، مشکل را زود پیدا می‌کند و معرفی می‌آورد.\",\"body\":\"فردریک رایکهلد در پژوهش‌هایش درباره وفاداری نشان داد",
" که نگه داشتن مشتری فعلی معمولاً بسیار کم‌هزینه‌تر از جذب مشتری جدید است و مشتری وفادار با خرید تکراری و معرفی دیگران، ب",
"یشترین سود را می‌سازد. او بعدها شاخص «خالص مروجان» یا NPS را معرفی کرد که با یک سؤال ساده کار می‌کند: «چقدر احتمال دارد ",
"ما را به دوستان یا همکارانتان معرفی کنید؟ از صفر تا ده.»\\n\\nبرای ما این یعنی بعد از هر فروش، یک برنامه تماس داشته باشیم.",
" یک هفته بعد از نصب یخچال یا تحویل دستگاه اسپرسو، تماس بگیرید. سه هدف دارید.\\n\\nاول، کشف زودهنگام مشکل. شاید دمای یخچال ",
"کمی بالاست یا مشتری کار با دستگاه را بلد نیست. مشکلی که هفته اول حل شود، یک داستان خوب می‌سازد؛ مشکلی که سه ماه بماند، ی",
"ک دشمن.\\n\\nدوم، سنجش رضایت با همان سؤال صفر تا ده. کسانی که ۹ یا ۱۰ می‌دهند مروج‌اند؛ ۷ و ۸ خنثی؛ صفر تا ۶ ناراضی. با هر",
" گروه کار جدایی دارید: از مروج‌ها معرفی و اجازه استفاده از نظرشان را بخواهید؛ از خنثی‌ها بپرسید «چه چیزی آن را ۱۰ می‌کرد",
"؟»؛ با ناراضی‌ها همان روز برای حل مشکل برنامه بگذارید.\\n\\nسوم، باز کردن در فروش بعدی. کافه‌ای که از دستگاهش راضی است، دا",
"ن قهوه و آسیاب را هم از شما می‌خرد. قصابی راضی وقتی شعبه دوم را باز می‌کند، اول به شما زنگ می‌زند.\\n\\nاین تماس باید کوتا",
"ه، صادقانه و بدون فشار فروش باشد. هدف اصلی خدمت است؛ فروش بعدی نتیجه طبیعی آن است.\",\"example\":\"یک هفته بعد از نصب یخچال ",
"ایستاده در یک سوپرمارکت، نیما تماس می‌گیرد. مشتری نمره ۷ می‌دهد. نیما می‌پرسد چه چیزی آن را ۱۰ می‌کرد. مشتری می‌گوید صدا",
"ی فن شب‌ها زیاد است. نیما همان روز تکنسین می‌فرستد و پایه لرزشگیر نصب می‌شود. هفته بعد مشتری یک همکارش را که یخچال می‌خو",
"اهد معرفی می‌کند.\",\"technique\":\"۱. فهرست خریداران ۷ تا ۱۴ روز گذشته را آماده کنید.\\n۲. تماس را با تشکر و یک سؤال باز شرو",
"ع کنید: «تجربه این هفته چطور بود؟»\\n۳. سؤال صفر تا ده را بپرسید و عدد را ثبت کنید.\\n۴. بر اساس نمره، کار بعدی را مشخص کن",
"ید: معرفی، بهبود یا رفع مشکل فوری.\\n۵. نتیجه و قول‌هایی که دادید را در گزارش ثبت کنید و پیگیری کنید.\",\"exercise\":\"امروز ",
"با دست‌کم ۳ خریدار اخیر تماس بگیرید، سؤال صفر تا ده را بپرسید و نمره و دلیلش را در گزارش بنویسید. اگر مشکلی گفتند، بنویس",
"ید چه اقدامی برای حلش انجام شد.\",\"keypoints\":[\"نگه داشتن مشتری کم‌هزینه‌تر از جذب مشتری جدید است.\",\"تماس هفته اول مشکل ر",
"ا زود پیدا می‌کند و رضایت را می‌سنجد.\",\"با مروج‌ها، خنثی‌ها و ناراضی‌ها کار متفاوتی دارید.\"],\"quiz\":[{\"q\":\"مشتری در سؤال",
" صفر تا ده نمره ۸ داده است. بهترین قدم بعدی چیست؟\",\"options\":[\"از او معرفی بخواهیم\",\"بپرسیم چه چیزی آن را ۱۰ می‌کرد\",\"تم",
"اس را تمام کنیم چون راضی است\",\"پیشنهاد خرید جدید بدهیم\"],\"answer\":1,\"why\":\"۷ و ۸ خنثی هستند؛ باید فهمید چه چیزی آن‌ها را",
" به مروج تبدیل می‌کند.\"},{\"q\":\"مهم‌ترین هدف تماس بعد از خرید چیست؟\",\"options\":[\"فروش فوری محصول دیگر\",\"جمع‌آوری اطلاعات ",
"رقبا\",\"خدمت به مشتری: کشف مشکل و سنجش رضایت\",\"گرفتن پول باقی‌مانده\"],\"answer\":2,\"why\":\"هدف اصلی خدمت است و فروش بعدی نتی",
"جه طبیعی آن.\"},{\"q\":\"چرا حل مشکل در هفته اول اهمیت دارد؟\",\"options\":[\"چون قانون می‌گوید\",\"چون گارانتی بعداً تمام می‌شود\"",
",\"چون مشکلی که زود حل شود داستان خوب می‌سازد و دیر حل شدنش مشتری را ناراضی می‌کند\",\"چون تکنسین بعداً وقت ندارد\"],\"answer",
"\":2,\"why\":\"تجربه حل سریع مشکل وفاداری می‌سازد؛ مشکل ماندگار مشتری را از دست می‌دهد.\"}],\"source_name\":\"کتاب The Ultimate ",
"Question / The Loyalty Effect\",\"source_title\":\"Frederick F. Reichheld\",\"source_date\":\"2006-01-01\",\"source_url\":\"\"},{\"id\"",
":\"AS-07\",\"topic\":\"digital\",\"title\":\"اینستاگرام برای فروش محلی: از بازدید تا دایرکت\",\"summary\":\"صفحه اینستاگرام وقتی فروش",
" می‌سازد که هر پست یک قدم بعدی روشن داشته باشد و هر دایرکت سریع و درست جواب بگیرد.\",\"body\":\"بیشتر کسب‌وکارهای کوچک در ای",
"نستاگرام دنبال فالوور بیشترند، اما فالوور به‌تنهایی فروش نیست. در بازاریابی دیجیتال، مسیر مشتری را مرحله‌به‌مرحله نگاه م",
"ی‌کنیم: دیده شدن، علاقه، پیام، خرید و خرید دوباره. ضعیف‌ترین حلقه این مسیر، فروش را محدود می‌کند.\\n\\nدیده شدن: ریلزهای ک",
"وتاه که یک مشکل واقعی مشتری را نشان می‌دهند، بیشتر از عکس‌های تبلیغاتی دیده می‌شوند. برای اسپرسوساز خانگی، «سه اشتباه را",
"یج در درست کردن اسپرسو» بیشتر از «دستگاه جدید رسید» بازدید می‌گیرد.\\n\\nعلاقه: وقتی کسی وارد صفحه شد، باید در چند ثانیه ب",
"فهمد شما چه می‌فروشید و چرا قابل‌اعتمادید. بیوی روشن، هایلایت‌های «نظر مشتری»، «ارسال و گارانتی» و «راهنمای انتخاب» این ",
"کار را می‌کنند.\\n\\nپیام: هر پست باید یک دعوت مشخص داشته باشد. «برای قیمت کلمه قیمت را دایرکت کنید» از «برای اطلاعات بیشت",
"ر تماس بگیرید» بهتر است، چون کار مشتری را ساده و قابل‌اندازه‌گیری می‌کند.\\n\\nخرید: اینجا سرعت حیاتی است. مشتری‌ای که قیم",
"ت می‌پرسد معمولاً از چند صفحه پرسیده. اگر یک ساعت بعد جواب بدهید، احتمالاً از دیگری خریده. پاسخ خوب سه بخش دارد: قیمت شف",
"اف، یک سؤال برای فهم نیاز، و قدم بعدی.\\n\\nخرید دوباره: خریداران قبلی بهترین مخاطب‌اند. پیام برای دان قهوه، فیلتر یا سروی",
"س دوره‌ای، با هزینه کم فروش می‌سازد.\\n\\nهر هفته این عددها را ثبت کنید: بازدید ریلزها، تعداد دایرکت، تعداد پاسخ زیر یک سا",
"عت، و تعداد خرید. عددی که از هفته قبل افت کرده، جایی است که باید کار کنید.\",\"example\":\"پیج اسپرسوساز در یک هفته ۸۰ دایرک",
"ت قیمت گرفت ولی فقط ۳ فروش داشت. بررسی نشان داد نیمی از دایرکت‌ها بعد از ۳ ساعت جواب گرفته بودند و جواب‌ها فقط عدد قیمت ",
"بود. هفته بعد، تیم پاسخ آماده سه‌بخشی نوشت: قیمت و شرایط ارسال، سؤال «برای خانه می‌خواهید یا محل کار؟ روزی چند فنجان؟»، ",
"و پیشنهاد ویدیوی مقایسه دو مدل. با پاسخ زیر ۳۰ دقیقه، فروش هفته به ۹ رسید.\",\"technique\":\"۱. مسیر را بنویسید: بازدید ← دا",
"یرکت ← پاسخ ← خرید.\\n۲. عدد هفته گذشته هر مرحله را از آمار پیج و گزارش‌ها دربیاورید.\\n۳. ضعیف‌ترین مرحله را پیدا کنید (ک",
"مترین نسبت تبدیل).\\n۴. یک تغییر کوچک برای همان مرحله امتحان کنید (پاسخ آماده، دعوت روشن‌تر، ریلز مسئله‌محور).\\n۵. هفته ب",
"عد همان عدد را دوباره بسنجید.\",\"exercise\":\"زمان پاسخ به ۱۰ دایرکت آخر را بررسی کنید و میانگین آن را در گزارش بنویسید. سپ",
"س یک پاسخ آماده سه‌بخشی (قیمت، سؤال نیاز، قدم بعدی) برای پرتکرارترین سؤال بنویسید و امروز از آن استفاده کنید.\",\"keypoint",
"s\":[\"فالوور فروش نیست؛ مسیر دیده شدن تا خرید را مرحله‌به‌مرحله بسنجید.\",\"هر پست یک دعوت مشخص و ساده لازم دارد.\",\"سرعت پا",
"سخ به دایرکت قیمت، فروش را مستقیماً تغییر می‌دهد.\"],\"quiz\":[{\"q\":\"کدام دعوت به اقدام در کپشن بهتر است؟\",\"options\":[\"«بهت",
"رین محصول بازار»\",\"«برای اطلاعات بیشتر تماس بگیرید»\",\"«ما را دنبال کنید»\",\"«برای قیمت، کلمه قیمت را دایرکت کنید»\"],\"answ",
"er\":3,\"why\":\"دعوت مشخص و ساده، کار مشتری را آسان و نتیجه را قابل‌اندازه‌گیری می‌کند.\"},{\"q\":\"پیج دایرکت زیادی می‌گیرد ول",
"ی فروش کم است. اول کجا را بررسی می‌کنید؟\",\"options\":[\"تعداد هشتگ‌ها\",\"سرعت و کیفیت پاسخ به دایرکت‌ها\",\"رنگ لوگو\",\"تعداد ",
"فالوورها\"],\"answer\":1,\"why\":\"مشکل در مرحله تبدیل پیام به خرید است، پس پاسخ‌ها باید بررسی شوند.\"},{\"q\":\"پاسخ خوب به دایرک",
"ت قیمت چه بخش‌هایی دارد؟\",\"options\":[\"فقط عدد قیمت\",\"لینک کاتالوگ کامل\",\"قیمت، یک سؤال برای فهم نیاز و قدم بعدی\",\"درخواس",
"ت شماره تلفن\"],\"answer\":2,\"why\":\"این سه بخش هم شفافیت می‌دهد، هم گفت‌وگو را ادامه می‌دهد، هم مسیر خرید را روشن می‌کند.\"}",
"],\"source_name\":\"کتاب Digital Marketing For Dummies\",\"source_title\":\"Ryan Deiss & Russ Henneberry\",\"source_date\":\"2017-0",
"1-01\",\"source_url\":\"\"},{\"id\":\"AS-08\",\"topic\":\"content\",\"title\":\"داستان‌گویی در محتوا: مشتری قهرمان است، نه ما\",\"summary\"",
":\"محتوایی که مشتری را قهرمان و ما را راهنما نشان می‌دهد، بیشتر دیده و باور می‌شود.\",\"body\":\"دونالد میلر در کتاب «ساختن ب",
"رند داستانی» می‌گوید اشتباه بیشتر برندها این است که خودشان را قهرمان داستان می‌کنند: «ما بهترین تولیدکننده‌ایم، ما ۲۰ سا",
"ل سابقه داریم.» اما مشتری دنبال قهرمان نیست؛ خودش قهرمان زندگی‌اش است و دنبال راهنمایی است که کمکش کند به هدفش برسد.\\n\\n",
"چارچوب ساده داستان این است: یک قهرمان (مشتری) مشکلی دارد. با راهنمایی (ما) آشنا می‌شود که مشکلش را می‌فهمد و برنامه‌ای ب",
"ه او می‌دهد. راهنما او را به اقدام دعوت می‌کند. نتیجه یا موفقیت است یا شکستی که از آن دوری کرده.\\n\\nبرای محتوای ما یعنی:",
" به‌جای «یخچال جدید ما با کمپرسور قوی»، داستان قصابی را بگوییم که تابستان پارسال گوشتش خراب شد، نگران بود، با ما صحبت کر",
"د، یخچال مناسب مغازه‌اش را گرفت و امسال بدون نگرانی از گرما کار می‌کند.\\n\\nسه نکته برای ریلز و پست: اول، در سه ثانیه اول",
" مشکل را نشان دهید، نه لوگو را. «گوشتت در گرما رنگ عوض می‌کند؟» توجه را نگه می‌دارد. دوم، همدلی و اعتبار را نشان دهید: ی",
"ک جمله که می‌فهمیم، و یک نشانه که بلدیم (نصب‌های واقعی، نظر مشتری). سوم، برنامه ساده بدهید: «سه قدم: مشاوره رایگان، بازد",
"ید مغازه، نصب در یک هفته.» و در آخر یک دعوت روشن.\\n\\nداستان‌ها باید واقعی باشند و با اجازه مشتری. داستان ساختگی شاید یک ",
"بار دیده شود، اما اعتماد را خراب می‌کند. بهترین منبع داستان، تماس‌های پیگیری و گزارش‌های نصب خود ماست.\",\"example\":\"برای ",
"پیج کافه، به‌جای پست «دان اتیوپی رسید»، فاطمه ریلز ۲۵ ثانیه‌ای می‌سازد: صاحب یک کافه کوچک می‌گوید مشتری‌ها از تلخی قهوه ",
"شکایت داشتند (مشکل). باریستای ما رست مناسب و تنظیم آسیاب را نشانش داد (راهنما و برنامه). حالا مشتری‌ها سفارش دوم می‌دهند",
" (موفقیت). آخر ویدیو: «برای تست رایگان دان، کلمه تست را دایرکت کنید.»\",\"technique\":\"۱. یک مشتری واقعی و مشکلش را انتخاب ",
"کنید (با اجازه او).\\n۲. جمله اول را با مشکل مشتری شروع کنید، نه با نام برند.\\n۳. یک جمله همدلی و یک نشانه اعتبار اضافه ک",
"نید.\\n۴. برنامه را در حداکثر سه قدم ساده بگویید.\\n۵. با یک دعوت مشخص تمام کنید و نتیجه را بعد از انتشار بسنجید.\",\"exerci",
"se\":\"یک داستان مشتری واقعی از این ماه را در قالب پنج‌بخشی (مشکل، همدلی، برنامه، دعوت، نتیجه) در حداکثر ۸ خط بنویسید و بر",
"ای تولید ریلز یا پست به مدیر بدهید. در گزارش بنویسید کدام بخش برایتان سخت‌تر بود.\",\"keypoints\":[\"مشتری قهرمان داستان است",
" و ما راهنما.\",\"سه ثانیه اول باید مشکل مشتری را نشان دهد.\",\"داستان‌ها باید واقعی و با اجازه مشتری باشند.\"],\"quiz\":[{\"q\":",
"\"طبق چارچوب داستان برند، نقش شرکت ما در محتوا چیست؟\",\"options\":[\"راهنما\",\"قهرمان\",\"راوی بی‌طرف\",\"شرور داستان\"],\"answer\":",
"0,\"why\":\"مشتری قهرمان است و برند راهنمایی است که برنامه و کمک می‌دهد.\"},{\"q\":\"بهترین شروع برای ریلز یخچال قصابی کدام است",
"؟\",\"options\":[\"لیست مشخصات فنی\",\"«۲۰ سال سابقه داریم»\",\"«گوشتت در گرما رنگ عوض می‌کند؟»\",\"نمایش لوگو و نام شرکت\"],\"answe",
"r\":2,\"why\":\"شروع با مشکل مشتری توجه او را در ثانیه‌های اول نگه می‌دارد.\"},{\"q\":\"بهترین منبع داستان‌های واقعی برای محتوا ",
"کجاست؟\",\"options\":[\"ساختن داستان نمونه\",\"داستان‌های اینترنتی\",\"محتوای رقبا\",\"تماس‌های پیگیری و گزارش‌های نصب خودمان، با ",
"اجازه مشتری\"],\"answer\":3,\"why\":\"تجربه واقعی مشتریان خودمان، باورپذیر و قابل‌بررسی است.\"}],\"source_name\":\"کتاب Building a",
" StoryBrand\",\"source_title\":\"Donald Miller\",\"source_date\":\"2017-01-01\",\"source_url\":\"\"},{\"id\":\"AS-09\",\"topic\":\"crm\",\"tit",
"le\":\"پیگیری منظم: فروشی که در دفترچه گم می‌شود\",\"summary\":\"بیشتر فروش‌ها در پیگیری دوم تا پنجم اتفاق می‌افتند؛ بدون ثبت ",
"و برنامه پیگیری، این فروش‌ها گم می‌شوند.\",\"body\":\"مدیریت ارتباط با مشتری (CRM) قبل از اینکه یک نرم‌افزار باشد، یک عادت ا",
"ست: هر تماس ثبت شود، هر مشتری قدم بعدی و تاریخ مشخص داشته باشد، و هیچ پیش‌فاکتوری بدون پیگیری نماند. پل گرینبرگ، از نویس",
"ندگان شناخته‌شده این حوزه، CRM را روشی برای مدیریت رابطه در طول زمان می‌داند، نه فقط فهرست شماره تلفن.\\n\\nمشتری صنعتی مع",
"مولاً در اولین تماس نمی‌خرد. او قیمت می‌گیرد، با شریکش مشورت می‌کند، از دو جای دیگر هم استعلام می‌کند و منتظر زمان مناسب",
" می‌ماند. اگر ما پیگیری نکنیم، کسی که پیگیری کرده می‌فروشد، حتی اگر محصولش ضعیف‌تر باشد.\\n\\nبرای هر مشتری بالقوه، حداقل ",
"این‌ها را ثبت کنید: نام و نوع کسب‌وکار، نیاز اصلی، بودجه یا محدودیت، تصمیم‌گیرنده واقعی، مرحله (تماس اول، پیش‌فاکتور، مذ",
"اکره، خرید، از دست رفته)، و مهم‌تر از همه «قدم بعدی و تاریخش».\\n\\nپیگیری خوب تکرار «خبری نشد؟» نیست. هر پیگیری باید یک ا",
"رزش تازه داشته باشد: عکس نصب مشابه، پاسخ به سؤالی که مشتری پرسیده بود، خبر موجودی یا تغییر قیمت، یا دعوت به بازدید از نم",
"ونه.\\n\\nوقتی مشتری از دست رفت، دلیلش را ثبت کنید: قیمت، زمان، رقیب، یا نیاز عوض شد. این دلیل‌ها بعد از یک ماه نشان می‌ده",
"ند کجای فروش ایراد دارد. همین اطلاعات به مدیر کمک می‌کند تصمیم درست بگیرد، مثلاً شرایط پرداخت را عوض کند یا نمونه کار بی",
"شتری تولید کند.\",\"example\":\"امیر هفته قبل برای یک رستوران پیش‌فاکتور میز و یخچال استیل فرستاده بود. در دفترش نوشته: «تصم",
"یم‌گیرنده: شریک دوم؛ نگرانی: زمان تحویل؛ قدم بعد: سه‌شنبه عکس پروژه رستوران مشابه.» سه‌شنبه عکس‌ها را با این پیام می‌فرس",
"تد: «این آشپزخانه را ۱۰ روزه تحویل دادیم.» شریک دوم برای بازدید نمونه وقت می‌گذارد و سفارش قطعی می‌شود.\",\"technique\":\"۱.",
" برای هر مشتری باز، مرحله و «قدم بعدی + تاریخ» را بنویسید.\\n۲. هر صبح فهرست پیگیری‌های امروز را از روی تاریخ‌ها دربیاوری",
"د.\\n۳. برای هر پیگیری یک ارزش تازه آماده کنید (عکس، پاسخ، خبر).\\n۴. بعد از هر تماس، نتیجه و قدم بعدی جدید را همان لحظه ث",
"بت کنید.\\n۵. برای مشتری از دست رفته، دلیل را در یک کلمه ثبت کنید.\",\"exercise\":\"همه پیش‌فاکتورهای باز را فهرست کنید و برا",
"ی هر کدام قدم بعدی و تاریخ بنویسید. امروز دست‌کم ۵ پیگیری با «ارزش تازه» انجام دهید و در گزارش تعداد و نتیجه آن‌ها را بن",
"ویسید.\",\"keypoints\":[\"CRM قبل از نرم‌افزار، عادتِ ثبت و برنامه‌ریزی پیگیری است.\",\"هر پیگیری باید یک ارزش تازه برای مشتری",
" داشته باشد.\",\"دلیل از دست رفتن مشتری‌ها را ثبت کنید تا مشکل اصلی پیدا شود.\"],\"quiz\":[{\"q\":\"مهم‌ترین چیزی که برای هر مشت",
"ری بالقوه باید ثبت شود چیست؟\",\"options\":[\"تعداد پیام‌های ارسالی\",\"رنگ مورد علاقه‌اش\",\"قدم بعدی و تاریخ آن\",\"نام کارمندی ",
"که اول تماس گرفته\"],\"answer\":2,\"why\":\"بدون قدم بعدی و تاریخ، پیگیری فراموش می‌شود و فروش گم می‌شود.\"},{\"q\":\"کدام پیام پی",
"گیری بهتر است؟\",\"options\":[\"«قیمت‌ها از فردا بالا می‌رود، زود باشید»\",\"«سلام، هنوز تصمیم نگرفتید؟»\",\"«عکس آشپزخانه مشابه",
"ی که ۱۰ روزه تحویل دادیم را فرستادم»\",\"«خبری نشد؟»\"],\"answer\":2,\"why\":\"این پیام ارزش تازه دارد و به نگرانی مشتری (زمان ت",
"حویل) جواب می‌دهد.\"},{\"q\":\"چرا ثبت دلیل از دست رفتن مشتری مفید است؟\",\"options\":[\"برای سرزنش فروشنده\",\"برای پیدا کردن الگ",
"وی مشکل و اصلاح آن\",\"برای گزارش به رقبا\",\"برای حذف مشتری از فهرست\"],\"answer\":1,\"why\":\"جمع این دلیل‌ها نشان می‌دهد کدام ب",
"خش فروش یا پیشنهاد باید بهتر شود.\"}],\"source_name\":\"کتاب CRM at the Speed of Light\",\"source_title\":\"Paul Greenberg\",\"sou",
"rce_date\":\"2009-01-01\",\"source_url\":\"\"},{\"id\":\"AS-10\",\"topic\":\"conversion\",\"title\":\"سرعت پاسخ: درخواست داغ را سرد نکنید\"",
",\"summary\":\"مشتری‌ای که همین الان پرسیده، همین الان بیشترین علاقه را دارد؛ با هر ساعت تأخیر، احتمال فروش کم می‌شود.\",\"bo",
"dy\":\"در سال ۲۰۱۱ مجله هاروارد بیزینس ریویو مقاله‌ای با عنوان «عمر کوتاه سرنخ‌های فروش آنلاین» منتشر کرد. نویسندگان، جیمز",
" اولدروید و همکارانش، زمان پاسخ شرکت‌ها به درخواست‌های آنلاین را بررسی کردند و نشان دادند شرکت‌هایی که در ساعت اول پاسخ ",
"می‌دادند، شانس بسیار بیشتری برای ارتباط مؤثر با مشتری داشتند تا آن‌هایی که چند ساعت یا یک روز بعد پاسخ می‌دادند. با این ",
"حال بسیاری از شرکت‌ها دیر پاسخ می‌دادند.\\n\\nدلیلش ساده است: وقتی مشتری فرمی پر می‌کند، دایرکت می‌دهد یا زنگ می‌زند، در ه",
"مان لحظه به موضوع فکر می‌کند. چند ساعت بعد، ذهنش جای دیگری است یا از رقیب جواب گرفته.\\n\\nنرخ تبدیل یعنی از هر ۱۰۰ نفری ک",
"ه علاقه نشان می‌دهند، چند نفر می‌خرند. برای بالا بردن آن، قبل از اینکه دنبال مشتری بیشتر باشیم، باید نشت‌های مسیر را ببن",
"دیم. اولین و ارزان‌ترین نشت، تأخیر در پاسخ است.\\n\\nسه کار عملی: اول، مسئول مشخص برای هر کانال (تلفن، واتساپ، دایرکت) در ",
"هر ساعت کاری؛ «همه مسئولند» یعنی هیچ‌کس. دوم، پاسخ‌های آماده برای سؤال‌های پرتکرار، تا پاسخ سریع کیفیت را پایین نیاورد. ",
"سوم، قانون «اول جواب، بعد کامل»: اگر اطلاعات کامل ندارید، در چند دقیقه اول بگویید «پیامتان رسید، تا ساعت ۱۲ قیمت دقیق را",
" می‌فرستم» و سر قولتان بمانید.\\n\\nدومین نشت، نبودن قدم بعدی است. هر پاسخ باید با یک قدم مشخص تمام شود: زمان تماس، ارسال ",
"نمونه، بازدید یا پیش‌فاکتور. پاسخی که فقط اطلاعات می‌دهد و هیچ قدم بعدی پیشنهاد نمی‌کند، مشتری را در هوا رها می‌کند.\",\"e",
"xample\":\"تیم یخچال بررسی کرد که میانگین زمان پاسخ به تماس‌های بی‌پاسخ ۴ ساعت است. قرار شد هر روز یک نفر «مسئول تماس‌های ",
"برگشتی» باشد و حداکثر ظرف ۳۰ دقیقه زنگ بزند. در دو هفته، تعداد مشتری‌هایی که به مرحله پیش‌فاکتور رسیدند بیشتر شد. تیم ای",
"ن را با عدد خودش اندازه گرفت، نه با حدس.\",\"technique\":\"۱. زمان پاسخ ۱۰ درخواست آخر (تلفن، واتساپ، دایرکت) را اندازه بگیر",
"ید.\\n۲. برای هر کانال و هر ساعت، یک مسئول مشخص تعیین کنید.\\n۳. برای ۵ سؤال پرتکرار، پاسخ آماده بنویسید.\\n۴. اگر جواب کام",
"ل آماده نیست، ظرف چند دقیقه پاسخ اولیه با زمان مشخص بدهید.\\n۵. هر پاسخ را با یک قدم بعدی مشخص تمام کنید.\",\"exercise\":\"زم",
"ان پاسخ به همه درخواست‌های امروز را ثبت کنید (از لحظه دریافت تا پاسخ). در گزارش میانگین زمان و تعداد پاسخ‌هایی که قدم بع",
"دی مشخص داشتند را بنویسید.\",\"keypoints\":[\"درخواست تازه بیشترین علاقه را دارد؛ تأخیر آن را سرد می‌کند.\",\"قبل از جذب مشتری",
" بیشتر، نشت‌های مسیر فروش را ببندید.\",\"هر پاسخ باید با یک قدم بعدی مشخص تمام شود.\"],\"quiz\":[{\"q\":\"طبق درس، ارزان‌ترین را",
"ه بالا بردن نرخ تبدیل چیست؟\",\"options\":[\"تبلیغات بیشتر\",\"کاهش زمان پاسخ به درخواست‌ها\",\"کاهش قیمت\",\"افزودن محصول جدید\"],",
"\"answer\":1,\"why\":\"تأخیر پاسخ اولین نشت مسیر فروش است و بستن آن هزینه کمی دارد.\"},{\"q\":\"اطلاعات کامل برای پاسخ ندارید. به",
"ترین کار چیست؟\",\"options\":[\"جواب ندهید تا مشتری دوباره بپرسد\",\"پاسخ اولیه سریع با زمان مشخص بدهید و سر قول بمانید\",\"مشتر",
"ی را به همکار دیگر بفرستید بدون توضیح\",\"صبر کنید تا اطلاعات کامل شود\"],\"answer\":1,\"why\":\"قانون «اول جواب، بعد کامل» علاق",
"ه مشتری را حفظ می‌کند.\"},{\"q\":\"چرا «همه مسئول پاسخ‌اند» روش خوبی نیست؟\",\"options\":[\"چون در عمل یعنی هیچ‌کس مسئول نیست\",\"",
"چون هزینه دارد\",\"چون مشتری گیج می‌شود\",\"چون مدیر باید همه را جواب دهد\"],\"answer\":0,\"why\":\"بدون مسئول مشخص، هر کس فکر می‌",
"کند دیگری جواب می‌دهد.\"}],\"source_name\":\"Harvard Business Review\",\"source_title\":\"The Short Life of Online Sales Leads —",
" James B. Oldroyd, Kristina McElheran, David Elkington\",\"source_date\":\"2011-03-01\",\"source_url\":\"https://hbr.org/2011/03",
"/the-short-life-of-online-sales-leads\"},{\"id\":\"AS-11\",\"topic\":\"salesmgmt\",\"title\":\"جلسه یک‌به‌یک هفتگی با هر فروشنده\",\"s",
"ummary\":\"۲۰ دقیقه گفت‌وگوی منظم با هر نفر، مشکل‌ها را زود نشان می‌دهد و فروشنده را رشد می‌دهد.\",\"body\":\"اندی گروو، مدیرع",
"امل سابق اینتل، در کتاب «مدیریت با بازده بالا» جلسه یک‌به‌یک را یکی از پربازده‌ترین کارهای مدیر می‌داند. ایده ساده است: ",
"مدیر هر هفته یا هر دو هفته، زمان کوتاه و ثابتی را فقط با یک نفر می‌گذراند. نکته مهم این است که این جلسه مال کارمند است، ",
"نه مدیر.\\n\\nدر تیم فروش، یک‌به‌یک جای «چند تا فروختی؟» نیست؛ آن عدد در گزارش‌ها هست. اینجا جای پاسخ به این سؤال‌هاست: کج",
"ا گیر کرده‌ای؟ کدام مشتری را نمی‌دانی چطور جلو ببری؟ چه چیزی وقتت را هدر می‌دهد؟ چه کمکی از من لازم داری؟\\n\\nساختار پیشن",
"هادی برای ۲۰ دقیقه: پنج دقیقه اول، کارمند از مهم‌ترین موضوع هفته‌اش می‌گوید. ده دقیقه بعد، با هم یک مورد مشخص را بررسی م",
"ی‌کنید؛ مثلاً یک تماس که به نتیجه نرسید. مدیر سؤال می‌پرسد و به‌جای دادن جواب آماده، کمک می‌کند کارمند خودش راه را پیدا ",
"کند. پنج دقیقه آخر، یک قدم مشخص برای هفته بعد و کمکی که مدیر قول می‌دهد ثبت می‌شود.\\n\\nچند قاعده: جلسه را لغو نکنید؛ جاب",
"ه‌جا کنید. موبایل را کنار بگذارید. بازخورد منفی را با مثال مشخص و بدون تحقیر بگویید. و هفته بعد اول قول‌های خودتان را پی",
"گیری کنید؛ اگر مدیر سر قولش نماند، کارمند هم جدی نمی‌گیرد.\\n\\nاثر یک‌به‌یک در کوتاه‌مدت دیده نمی‌شود، اما بعد از چند هفت",
"ه، مشکل‌ها زودتر به مدیر می‌رسند، کارمندها احساس می‌کنند دیده می‌شوند، و مهارت‌ها به شکل منظم رشد می‌کنند.\",\"example\":\"م",
"دیر در یک‌به‌یک با کارمند حوزه کافه، به‌جای پرسیدن عدد فروش، می‌پرسد: «این هفته کدام کافه را نمی‌دانستی چطور جلو ببری؟» ",
"کارمند از کافه‌ای می‌گوید که همیشه «فعلاً دان داریم» جواب می‌دهد. با هم یک برنامه می‌چینند: فرستادن نمونه رایگان ۲۵۰ گرم",
"ی و تماس سه روز بعد. مدیر قول می‌دهد مجوز نمونه را تا فردا بدهد و می‌دهد.\",\"technique\":\"۱. برای هر کارمند یک زمان ثابت ه",
"فتگی ۲۰ دقیقه‌ای تعیین کنید.\\n۲. شروع را به کارمند بدهید: «مهم‌ترین موضوع این هفته‌ات چیست؟»\\n۳. یک مورد مشخص را عمیق بر",
"رسی کنید و با سؤال کمک کنید.\\n۴. یک قدم برای کارمند و یک قول برای خودتان ثبت کنید.\\n۵. جلسه بعد را با پیگیری قول خودتان ",
"شروع کنید.\",\"exercise\":\"اگر مدیر یا سرپرست هستید، برنامه یک‌به‌یک این هفته را بنویسید. اگر کارمند هستید، سه موضوعی که دو",
"ست دارید در جلسه بعد با مدیر مطرح کنید (یک گیر، یک سؤال، یک پیشنهاد) را بنویسید و در گزارش ثبت کنید.\",\"keypoints\":[\"جلسه",
" یک‌به‌یک مال کارمند است، نه گزارش‌گیری مدیر.\",\"یک مورد مشخص را عمیق بررسی کنید و یک قدم بعدی ثبت کنید.\",\"مدیر باید اول ",
"قول‌های خودش را پیگیری کند.\"],\"quiz\":[{\"q\":\"طبق درس، جلسه یک‌به‌یک «مال» کیست؟\",\"options\":[\"کل تیم\",\"کارمند\",\"مشتری\",\"مد",
"یر\"],\"answer\":1,\"why\":\"گروو تأکید می‌کند دستور جلسه را کارمند تعیین می‌کند.\"},{\"q\":\"کدام سؤال برای یک‌به‌یک مناسب‌تر است",
"؟\",\"options\":[\"«چند تا فروختی؟»\",\"«چرا دیر آمدی؟»\",\"«کدام مشتری را نمی‌دانستی چطور جلو ببری؟»\",\"«گزارش‌هایت کجاست؟»\"],\"a",
"nswer\":2,\"why\":\"این سؤال گیرهای واقعی را آشکار می‌کند؛ عدد فروش در گزارش‌ها هست.\"},{\"q\":\"اگر مجبور شدید جلسه یک‌به‌یک را",
" تغییر دهید، چه کنید؟\",\"options\":[\"از کارمند بخواهید گزارش کتبی بدهد\",\"جابه‌جایش کنید ولی برگزارش کنید\",\"لغوش کنید\",\"آن ",
"را با جلسه تیمی ادغام کنید\"],\"answer\":1,\"why\":\"لغو مداوم به کارمند می‌گوید جلسه مهم نیست؛ جابه‌جایی نظم را حفظ می‌کند.\"}",
"],\"source_name\":\"کتاب High Output Management\",\"source_title\":\"Andrew S. Grove\",\"source_date\":\"1983-01-01\",\"source_url\":\"",
"\"},{\"id\":\"AS-12\",\"topic\":\"communication\",\"title\":\"گوش دادن فعال: مشتری باید احساس کند فهمیده شده\",\"summary\":\"با بازگو کر",
"دن حرف مشتری و سؤال‌های باز، هم اطلاعات بیشتری می‌گیرید و هم اعتماد می‌سازید.\",\"body\":\"کارل راجرز و ریچارد فارسون در مقا",
"له کلاسیک «گوش دادن فعال» (۱۹۵۷) توضیح می‌دهند که گوش دادن واقعی فقط ساکت ماندن نیست؛ یعنی تلاش برای فهمیدن معنای کامل ح",
"رف طرف مقابل، هم محتوا و هم احساس پشت آن، و نشان دادن این فهم به او.\\n\\nدر فروش، بیشتر ما در حالی که مشتری حرف می‌زند، ب",
"ه جواب خودمان فکر می‌کنیم. نتیجه این است که نکته مهم را از دست می‌دهیم و مشتری احساس می‌کند با یک ضبط‌صوت حرف می‌زند.\\n\\",
"nسه مهارت گوش دادن فعال:\\n\\nبازگو کردن: حرف مشتری را با کلمات خودتان خلاصه کنید. «یعنی اگر درست فهمیده باشم، نگرانی اصلی",
"‌تان این است که یخچال در ساعت‌های شلوغ که در زیاد باز و بسته می‌شود، سرما را نگه ندارد؟» این کار نشان می‌دهد شنیده‌اید و",
" اگر اشتباه فهمیده باشید، مشتری اصلاح می‌کند.\\n\\nنام بردن احساس: «به نظر می‌رسد از تجربه قبلی دلخورید.» وقتی احساس دیده ",
"شود، مشتری آرام‌تر و بازتر حرف می‌زند.\\n\\nسؤال باز: سؤال‌هایی که با «چطور»، «چه» و «کدام» شروع می‌شوند و جواب بله یا خیر",
" ندارند. «تجربه‌تان با یخچال قبلی چطور بود؟» خیلی بیشتر از «یخچال قبلی خوب بود؟» اطلاعات می‌دهد.\\n\\nدر تلفن که چهره دیده",
" نمی‌شود، این مهارت‌ها مهم‌ترند. کلمه‌های کوتاه مثل «بله، متوجهم» و مکث بعد از حرف مشتری، به او جا می‌دهد که ادامه دهد. ",
"قاعده ساده: در تماس اول، مشتری باید بیشتر از شما حرف بزند.\",\"example\":\"مشتری عصبانی تماس می‌گیرد که دستگاه اسپرسو «خراب ",
"است». زهرا به‌جای دفاع می‌گوید: «متوجهم که الان صبح‌تان بدون قهوه شروع شده و این واقعاً آزاردهنده است. دقیقاً چه اتفاقی ",
"می‌افتد وقتی دکمه را می‌زنید؟» مشتری توضیح می‌دهد که قهوه قطره‌قطره می‌آید. زهرا بازگو می‌کند و با دو سؤال می‌فهمد آسیاب",
" خیلی ریز است. با یک ویدیوی کوتاه تنظیم، مشکل حل می‌شود و مشتری از برخورد تشکر می‌کند.\",\"technique\":\"۱. وقتی مشتری حرف م",
"ی‌زند، جواب خودتان را آماده نکنید؛ فقط بفهمید.\\n۲. بعد از هر بخش مهم، با «یعنی اگر درست فهمیده باشم…» بازگو کنید.\\n۳. اگ",
"ر احساسی پشت حرف است، آن را نام ببرید.\\n۴. سؤال‌هایتان را با «چطور» و «چه» شروع کنید.\\n۵. بعد از هر جواب، دو ثانیه مکث ک",
"نید تا مشتری ادامه دهد.\",\"exercise\":\"در ۳ تماس امروز، دست‌کم یک بار بازگو کنید و دو سؤال باز بپرسید. در گزارش بنویسید با",
" این کار چه اطلاعات تازه‌ای از مشتری گرفتید که قبلاً نمی‌پرسیدید.\",\"keypoints\":[\"گوش دادن فعال یعنی فهمیدن محتوا و احساس",
"، و نشان دادن این فهم.\",\"بازگو کردن اشتباه‌ها را زود اصلاح می‌کند و اعتماد می‌سازد.\",\"در تماس اول، مشتری باید بیشتر از ش",
"ما حرف بزند.\"],\"quiz\":[{\"q\":\"کدام یک سؤال باز است؟\",\"options\":[\"«تجربه‌تان با یخچال قبلی چطور بود؟»\",\"«گارانتی می‌خواهید",
"؟»\",\"«یخچال قبلی خوب بود؟»\",\"«امروز خرید می‌کنید؟»\"],\"answer\":0,\"why\":\"سؤال باز جواب بله یا خیر ندارد و اطلاعات بیشتری م",
"ی‌دهد.\"},{\"q\":\"هدف اصلی بازگو کردن حرف مشتری چیست؟\",\"options\":[\"نشان دادن اینکه شنیده‌ایم و اصلاح سوءبرداشت\",\"تکرار برای",
" ضبط مکالمه\",\"وقت‌کشی\",\"قانع کردن مشتری\"],\"answer\":0,\"why\":\"بازگو کردن فهم را نشان می‌دهد و اگر اشتباه فهمیده باشیم، مشت",
"ری اصلاح می‌کند.\"},{\"q\":\"مشتری عصبانی است. اولین کار طبق گوش دادن فعال چیست؟\",\"options\":[\"نام بردن احساس او و پرسیدن جزئ",
"یات\",\"قطع کردن تماس تا آرام شود\",\"توضیح اینکه تقصیر شرکت نیست\",\"دادن تخفیف\"],\"answer\":0,\"why\":\"دیده شدن احساس، مشتری را ",
"آرام‌تر و آماده همکاری می‌کند.\"}],\"source_name\":\"مقاله Active Listening\",\"source_title\":\"Carl R. Rogers & Richard E. Far",
"son\",\"source_date\":\"1957-01-01\",\"source_url\":\"\"},{\"id\":\"AS-13\",\"topic\":\"time\",\"title\":\"ماتریس فوری و مهم: روز کاری را از",
" دست کارهای فوری پس بگیرید\",\"summary\":\"کارهای مهمِ غیرفوری مثل پیگیری و آموزش، اگر زمان مشخص نگیرند، همیشه قربانی کارهای",
" فوری می‌شوند.\",\"body\":\"استیون کاوی در کتاب «هفت عادت مردمان مؤثر» ماتریسی را رایج کرد که کارها را با دو معیار تقسیم می‌",
"کند: فوری بودن و مهم بودن. نتیجه چهار خانه است.\\n\\nخانه اول، فوری و مهم: بحران‌ها، مثل خرابی یخچال مشتری در تابستان یا س",
"فارشی که امروز باید ارسال شود. باید انجام شوند.\\n\\nخانه دوم، مهم ولی غیرفوری: پیگیری پیش‌فاکتورها، تماس رضایت‌سنجی، تولی",
"د محتوا، یادگیری، برنامه‌ریزی هفته. هیچ‌کدام امروز داد نمی‌زنند، اما فروش ماه بعد را می‌سازند. کاوی می‌گوید آدم‌های مؤثر",
" بیشترین وقت را اینجا می‌گذرانند.\\n\\nخانه سوم، فوری ولی غیرمهم: بیشتر پیام‌ها، تماس‌های بی‌هدف، درخواست‌های دیگران که به",
" هدف ما ربطی ندارند. احساس کار کردن می‌دهند ولی نتیجه کمی دارند.\\n\\nخانه چهارم، نه فوری نه مهم: گشت‌زنی بی‌هدف در شبکه‌ه",
"ای اجتماعی و کارهای اتلاف وقت.\\n\\nمشکل این است که روز کاری به طور طبیعی با خانه اول و سوم پر می‌شود و خانه دوم هیچ‌وقت ن",
"وبت نمی‌گیرد. راه‌حل: برای کارهای خانه دوم، قبل از شروع روز زمان ثابت در تقویم بگذارید؛ مثلاً ساعت ۱۰ تا ۱۱ فقط پیگیری پ",
"یش‌فاکتورها، بدون باز کردن پیام‌ها.\\n\\nبرای خانه سوم: پیام‌ها را در زمان‌های مشخص (مثلاً هر ساعت یک بار) جواب دهید، مگر ",
"کانال فروش فوری باشد. و قبل از قبول درخواستی که فوری به نظر می‌رسد، بپرسید: «اگر این را انجام ندهم، چه اتفاقی می‌افتد؟»\"",
",\"example\":\"کارمند حوزه یخچال متوجه شد هر روز تا ظهر با پیام‌ها و تماس‌های پراکنده درگیر است و پیگیری پیش‌فاکتورها به عص",
"ر و بعد به فردا موکول می‌شود. او ساعت ۹:۳۰ تا ۱۰:۳۰ را «ساعت پیگیری» گذاشت و تلفنش را روی پیام‌رسان بی‌صدا کرد. در دو هف",
"ته، تعداد پیگیری‌های انجام‌شده‌اش دو برابر شد و دو پیش‌فاکتور قدیمی به فروش رسید.\",\"technique\":\"۱. کارهای فردا را بنویسی",
"د و هر کدام را در یکی از چهار خانه بگذارید.\\n۲. دو کار مهمِ غیرفوری را انتخاب کنید.\\n۳. برای آن‌ها زمان ثابت در تقویم بگ",
"ذارید، ترجیحاً صبح.\\n۴. در آن زمان، اعلان‌های غیرضروری را خاموش کنید.\\n۵. آخر روز بررسی کنید چقدر از وقت در خانه دوم گذش",
"ت.\",\"exercise\":\"کارهای امروزتان را در چهار خانه ماتریس بنویسید و یک بلوک ۴۵ دقیقه‌ای برای یک کار خانه دوم بگذارید. در گز",
"ارش بنویسید آن کار چه بود و آیا بدون وقفه انجامش دادید.\",\"keypoints\":[\"کارهای مهمِ غیرفوری فروش آینده را می‌سازند.\",\"کار",
"های خانه دوم باید قبل از شروع روز زمان ثابت بگیرند.\",\"قبل از قبول کار فوری بپرسید: انجام ندادنش چه پیامدی دارد؟\"],\"quiz\"",
":[{\"q\":\"پیگیری پیش‌فاکتورهای هفته قبل در کدام خانه است؟\",\"options\":[\"فوری و مهم\",\"فوری ولی غیرمهم\",\"مهم ولی غیرفوری\",\"نه",
" فوری نه مهم\"],\"answer\":2,\"why\":\"امروز داد نمی‌زند ولی فروش آینده را می‌سازد.\"},{\"q\":\"بهترین راه محافظت از کارهای خانه د",
"وم چیست؟\",\"options\":[\"سپردن آن‌ها به همکار\",\"زمان ثابت در تقویم قبل از شروع روز\",\"انجامشان آخر هفته\",\"انجامشان در وقت آز",
"اد\"],\"answer\":1,\"why\":\"بدون زمان مشخص، کارهای فوری همیشه جای آن‌ها را می‌گیرند.\"},{\"q\":\"جواب دادن فوری به همه پیام‌های غ",
"یرکاری در کدام خانه است؟\",\"options\":[\"فوری و مهم\",\"مهم ولی غیرفوری\",\"فوری ولی غیرمهم\",\"در هیچ‌کدام\"],\"answer\":2,\"why\":\"ا",
"حساس فوریت دارد ولی به هدف اصلی کمک نمی‌کند.\"}],\"source_name\":\"کتاب The 7 Habits of Highly Effective People\",\"source_tit",
"le\":\"Stephen R. Covey\",\"source_date\":\"1989-01-01\",\"source_url\":\"\"},{\"id\":\"AS-14\",\"topic\":\"leadership\",\"title\":\"بازخورد م",
"ؤثر با مدل موقعیت، رفتار، اثر\",\"summary\":\"بازخوردی که موقعیت و رفتار مشخص و اثر آن را می‌گوید، قابل‌فهم و قابل‌اجراست و ",
"کسی را تحقیر نمی‌کند.\",\"body\":\"مرکز رهبری خلاق (Center for Creative Leadership) مدلی ساده برای بازخورد پیشنهاد می‌کند که",
" با نام SBI شناخته می‌شود: موقعیت (Situation)، رفتار (Behavior)، اثر (Impact).\\n\\nبیشتر بازخوردها کلی‌اند: «خوب کار نمی‌",
"کنی» یا «عالی بودی». بازخورد کلی منفی، دفاع و دلخوری می‌سازد و بازخورد کلی مثبت هم معلوم نمی‌کند چه کاری را باید تکرار ک",
"رد.\\n\\nموقعیت: دقیقاً کجا و کی. «در تماس دیروز صبح با رستوران ونک…»\\n\\nرفتار: کاری که دیدید یا شنیدید، نه برداشت شما از ",
"شخصیت فرد. «وقتی مشتری گفت قیمت بالاست، بلافاصله گفتید ۱۰ درصد تخفیف می‌دهیم…» به‌جای «شما در مذاکره ضعیفید».\\n\\nاثر: نت",
"یجه آن رفتار برای مشتری، تیم یا شرکت. «…مشتری بعد از آن درخواست تخفیف بیشتری کرد و سود این فروش نصف شد.»\\n\\nبعد از SBI، ",
"گفت‌وگو را باز کنید: «خودت چطور دیدی؟ دفعه بعد چه کار دیگری می‌شود کرد؟» این بخش بازخورد را از سرزنش به یادگیری تبدیل می",
"‌کند.\\n\\nهمین مدل برای تشویق هم کار می‌کند و اتفاقاً آنجا اثر بیشتری دارد: «در پیگیری کافه تجریش (موقعیت)، عکس نصب مشابه",
" را فرستادی (رفتار) و مشتری همان روز بازدید گذاشت (اثر).» حالا کارمند دقیقاً می‌داند چه چیزی را تکرار کند.\\n\\nبازخورد را",
" زود بدهید، خصوصی بدهید (به‌خصوص بازخورد منفی) و روی رفتار قابل‌تغییر تمرکز کنید. این مدل برای همه کاربرد دارد، نه فقط م",
"دیرها؛ همکاران هم می‌توانند با آن به هم کمک کنند.\",\"example\":\"مدیر می‌خواهد به کارمندی که گزارش‌هایش خیلی کوتاه است بازخ",
"ورد بدهد. به‌جای «گزارش‌هایت به درد نمی‌خورد» می‌گوید: «در گزارش‌های این هفته (موقعیت)، فقط نوشته بودی \\\"انجام شد\\\" بدون",
" نتیجه تماس‌ها (رفتار). من نمی‌توانم بفهمم کدام مشتری نیاز به کمک دارد و نمی‌توانم به موقع کمکت کنم (اثر). به نظرت چطور ",
"می‌شود در دو جمله نتیجه را نوشت؟» کارمند پیشنهاد می‌دهد برای هر تماس نتیجه و قدم بعد را بنویسد.\",\"technique\":\"۱. موقعیت ",
"را دقیق بگویید: کجا، کی، کدام کار.\\n۲. رفتار قابل‌مشاهده را توصیف کنید، نه شخصیت را.\\n۳. اثر آن رفتار را روی مشتری، تیم ",
"یا نتیجه بگویید.\\n۴. با یک سؤال باز، نظر طرف مقابل را بخواهید.\\n۵. با هم یک قدم مشخص برای دفعه بعد توافق کنید.\",\"exercis",
"e\":\"یک بازخورد مثبت به یک همکار با مدل موقعیت، رفتار، اثر بنویسید و امروز به او بگویید. در گزارش متن بازخورد و واکنش او ",
"را بنویسید.\",\"keypoints\":[\"بازخورد کلی، چه مثبت چه منفی، قابل‌اجرا نیست.\",\"رفتار را توصیف کنید، نه شخصیت را.\",\"بازخورد ر",
"ا با سؤال باز به گفت‌وگو و یادگیری تبدیل کنید.\"],\"quiz\":[{\"q\":\"کدام جمله «رفتار» را درست توصیف می‌کند؟\",\"options\":[\"«تو ",
"در مذاکره ضعیفی»\",\"«تو بی‌دقتی»\",\"«مثل همیشه عجله کردی»\",\"«وقتی مشتری گفت گران است، بلافاصله ۱۰ درصد تخفیف دادی»\"],\"answ",
"er\":3,\"why\":\"این جمله کار قابل‌مشاهده را می‌گوید، نه قضاوت درباره شخصیت.\"},{\"q\":\"بعد از گفتن موقعیت، رفتار و اثر، قدم بع",
"دی چیست؟\",\"options\":[\"جلسه را تمام کنیم\",\"تذکر کتبی بدهیم\",\"نظر طرف مقابل را با سؤال باز بپرسیم\",\"بازخورد را جلوی تیم تک",
"رار کنیم\"],\"answer\":2,\"why\":\"سؤال باز بازخورد را به گفت‌وگو و یادگیری تبدیل می‌کند.\"},{\"q\":\"چرا تشویق با مدل SBI مؤثرتر ",
"از «عالی بودی» است؟\",\"options\":[\"چون مدیر را مهم‌تر نشان می‌دهد\",\"چون رسمی‌تر است\",\"چون طولانی‌تر است\",\"چون فرد دقیقاً م",
"ی‌فهمد چه کاری را تکرار کند\"],\"answer\":3,\"why\":\"تشویق مشخص رفتار درست را روشن می‌کند تا تکرار شود.\"}],\"source_name\":\"Cen",
"ter for Creative Leadership\",\"source_title\":\"Situation-Behavior-Impact (SBI) Feedback Model\",\"source_date\":\"2000-01-01\",",
"\"source_url\":\"\"},{\"id\":\"AS-15\",\"topic\":\"ai\",\"title\":\"هوش مصنوعی، دستیار فروشنده: کجا کمک می‌کند و کجا نه\",\"summary\":\"از ",
"هوش مصنوعی برای پیش‌نویس، ایده و تمرین استفاده کنید؛ ولی هر عدد و وعده را خودتان بررسی کنید.\",\"body\":\"اتان مولیک، استاد ",
"مدرسه وارتون، در کتاب «هم‌هوشی» پیشنهاد می‌کند هوش مصنوعی را مثل یک همکار پرانرژی ولی گاهی بی‌دقت ببینیم: سریع پیش‌نویس ",
"می‌دهد و ایده تولید می‌کند، اما گاهی با اطمینان کامل چیزی اشتباه یا ساختگی می‌گوید. پس قاعده اول این است: انسان در حلقه ",
"بماند.\\n\\nجاهایی که هوش مصنوعی به فروشنده کمک واقعی می‌کند:\\n\\nپیش‌نویس پیام: پیام پیگیری، پاسخ به سؤال پرتکرار یا کپشن ",
"پست را در چند ثانیه پیش‌نویس می‌کند. شما باید لحن را با مشتری خودتان تطبیق دهید و اطلاعات را بررسی کنید.\\n\\nایده محتوا: ",
"«۱۰ ایده ریلز برای قصابی‌هایی که نگران مصرف برق‌اند» نقطه شروع خوبی است.\\n\\nتمرین: می‌توانید از آن بخواهید نقش یک مشتری ",
"سخت‌گیر را بازی کند تا پاسخ به اعتراض‌ها را تمرین کنید. مربی هوشمند همین اپ دقیقاً برای همین کار است.\\n\\nخلاصه و سازمان‌",
"دهی: یادداشت‌های پراکنده یک جلسه را به فهرست کارها تبدیل می‌کند.\\n\\nجاهایی که نباید به آن تکیه کرد: قیمت، مشخصات فنی، شر",
"ایط گارانتی و هر عددی که به مشتری می‌گویید. هوش مصنوعی ممکن است این‌ها را بسازد. همیشه از منبع رسمی شرکت بررسی کنید.\\n\\n",
"حریم خصوصی: اطلاعات شخصی مشتری (نام کامل، شماره، آدرس) یا اطلاعات محرمانه شرکت را در ابزارهای عمومی وارد نکنید. اگر لازم",
" است، اسم‌ها را حذف کنید و فقط موقعیت را توضیح دهید.\\n\\nدر نهایت، رابطه با مشتری انسانی است. هوش مصنوعی وقت شما را آزاد ",
"می‌کند تا آن وقت را صرف گفت‌وگوی واقعی کنید.\",\"example\":\"کارمند حوزه اسپرسو از هوش مصنوعی می‌خواهد پیام پیگیری برای خرید",
"اری بنویسد که سه روز پیش قیمت پرسیده. پیش‌نویس خوب است، اما در آن نوشته «گارانتی ۳ ساله»، در حالی که گارانتی واقعی ۱۸ ما",
"ه است. کارمند عدد را اصلاح می‌کند، اسم مشتری را خودش اضافه می‌کند و پیام را می‌فرستد. پنج دقیقه صرفه‌جویی، بدون یک وعده ",
"اشتباه.\",\"technique\":\"۱. کار تکراری‌ای را انتخاب کنید که پیش‌نویس می‌خواهد (پیام، کپشن، خلاصه).\\n۲. موقعیت را بدون اطلاع",
"ات شخصی مشتری توضیح دهید.\\n۳. از هوش مصنوعی دو یا سه نسخه بخواهید.\\n۴. هر عدد، قیمت، گارانتی و مشخصات را با منبع رسمی شر",
"کت تطبیق دهید.\\n۵. لحن را شخصی کنید و بعد بفرستید.\",\"exercise\":\"با مربی هوشمند همین اپ، ۵ دقیقه تمرین «پاسخ به اعتراض» ا",
"نجام دهید و یکی از پاسخ‌های بهترتان را در گزارش بنویسید. همچنین یک کار تکراری روزانه‌تان را که هوش مصنوعی می‌تواند در آن",
" کمک کند نام ببرید.\",\"keypoints\":[\"هوش مصنوعی برای پیش‌نویس، ایده و تمرین عالی است.\",\"قیمت، مشخصات و گارانتی را همیشه از",
" منبع رسمی بررسی کنید.\",\"اطلاعات شخصی مشتری را در ابزارهای عمومی وارد نکنید.\"],\"quiz\":[{\"q\":\"پیش‌نویس هوش مصنوعی گارانتی",
" را ۳ سال نوشته است. چه می‌کنید؟\",\"options\":[\"از مشتری می‌پرسم چند سال می‌خواهد\",\"عدد گارانتی را حذف می‌کنم و چیزی نمی‌گ",
"ویم\",\"همان را می‌فرستم چون هوش مصنوعی درست می‌گوید\",\"با شرایط رسمی شرکت مقایسه و اصلاح می‌کنم\"],\"answer\":3,\"why\":\"هوش مص",
"نوعی ممکن است عدد بسازد؛ هر وعده باید با منبع رسمی تطبیق داده شود.\"},{\"q\":\"کدام کار استفاده مناسبی از هوش مصنوعی است؟\",\"",
"options\":[\"تعیین قیمت نهایی برای مشتری\",\"قول دادن زمان تحویل\",\"وارد کردن فهرست کامل مشتری‌ها با شماره تلفن در یک ابزار ع",
"مومی\",\"تمرین پاسخ به اعتراض با نقش‌آفرینی مشتری\"],\"answer\":3,\"why\":\"تمرین بی‌خطر و مفید است؛ بقیه موارد یا حریم خصوصی را",
" نقض می‌کنند یا نیاز به اطلاعات رسمی دارند.\"},{\"q\":\"منظور از «انسان در حلقه» چیست؟\",\"options\":[\"هوش مصنوعی همه کار را ان",
"جام دهد\",\"فقط مدیر از هوش مصنوعی استفاده کند\",\"هوش مصنوعی فقط شب‌ها کار کند\",\"انسان خروجی را بررسی و تأیید کند\"],\"answer",
"\":3,\"why\":\"خروجی هوش مصنوعی پیش‌نویس است و تصمیم و بررسی نهایی با انسان است.\"}],\"source_name\":\"کتاب Co-Intelligence: Liv",
"ing and Working with AI\",\"source_title\":\"Ethan Mollick\",\"source_date\":\"2024-01-01\",\"source_url\":\"\"}]"
].join(''));
const TZ_MIN = 210;
const AC_TOPICS = {
  marketing: 'بازاریابی و مارکتینگ', sales: 'تکنیک‌های حرفه‌ای فروش', psychology: 'روان‌شناسی مشتری',
  negotiation: 'مذاکره و متقاعدسازی', objections: 'مدیریت اعتراضات مشتری', loyalty: 'مشتری‌مداری و وفادارسازی',
  digital: 'بازاریابی دیجیتال', content: 'تولید محتوا و تبلیغات', crm: 'مدیریت ارتباط با مشتری',
  conversion: 'افزایش نرخ تبدیل', salesmgmt: 'مدیریت تیم فروش', communication: 'مهارت‌های ارتباطی',
  time: 'مدیریت زمان و بهره‌وری', leadership: 'اصول مدیریت و رهبری', ai: 'هوش مصنوعی در کسب‌وکار',
};
const AC_TOPIC_IDS = Object.keys(AC_TOPICS);
// واژه‌های کلیدی برای پیدا کردن مقاله مناسب هر موضوع در منابع انگلیسی
const AC_KEYWORDS = {
  marketing: ['marketing', 'brand', 'positioning', 'segment', 'campaign', 'pricing', 'market share', 'go-to-market'],
  sales: ['sales', 'selling', 'prospect', 'pipeline', 'closing', 'close deals', 'quota', 'deal', 'cold call', 'outreach', 'discovery call', 'salesperson', 'reps'],
  psychology: ['psychology', 'behavior', 'behaviour', 'buyer', 'bias', 'emotion', 'trust', 'decision-making', 'consumer'],
  negotiation: ['negotiat', 'persua', 'influence', 'concession', 'bargain'],
  objections: ['objection', 'pushback', 'rejection', 'too expensive', 'handle no'],
  loyalty: ['loyalty', 'retention', 'customer experience', 'churn', 'satisfaction', 'referral', 'customer service', 'customer success'],
  digital: ['digital', 'seo', 'social media', 'advertis', 'search', 'instagram', 'email marketing', 'online', 'youtube', 'tiktok'],
  content: ['content', 'video', 'storytelling', 'copywriting', 'creative', 'blog', 'creator'],
  crm: ['crm', 'customer relationship', 'follow-up', 'follow up', 'customer data', 'database', 'lead management'],
  conversion: ['conversion', 'funnel', 'landing page', 'checkout', 'optimization', 'a/b', 'cro'],
  salesmgmt: ['sales team', 'sales manager', 'sales leader', 'coaching', 'compensation', 'forecast', 'sales enablement', 'sales process'],
  communication: ['communicat', 'listening', 'conversation', 'feedback', 'presentation', 'rapport', 'storytelling'],
  time: ['productivity', 'time management', 'focus', 'prioriti', 'habit', 'burnout', 'meeting'],
  leadership: ['leader', 'leadership', 'manager', 'management', 'culture', 'strategy', 'team'],
  ai: ['\\bai\\b', 'artificial intelligence', 'generative', 'chatgpt', 'automation', 'agentic', 'llm', 'machine learning'],
};
const AC_DEFAULT_SOURCES = [
  ['hubspot-sales', 'HubSpot Sales Blog', 'https://blog.hubspot.com/sales/rss.xml', 'rss', ''],
  ['hubspot-marketing', 'HubSpot Marketing Blog', 'https://blog.hubspot.com/marketing/rss.xml', 'rss', ''],
  ['hubspot-service', 'HubSpot Service Blog', 'https://blog.hubspot.com/service/rss.xml', 'rss', ''],
  ['salesforce', 'Salesforce Blog', 'https://www.salesforce.com/blog/feed/', 'rss', ''],
  ['mckinsey', 'McKinsey Insights', 'https://www.mckinsey.com/insights/rss', 'rss', ''],
  ['mitsmr', 'MIT Sloan Management Review', 'https://sloanreview.mit.edu/feed/', 'rss', ''],
  ['hbr', 'Harvard Business Review (Sales & Marketing)', 'https://hbr.org/topic/subject/sales-and-marketing?sort=newest', 'html', '^https://hbr\\.org/20\\d\\d/\\d\\d/[a-z0-9-]+$'],
  ['thinkgoogle', 'Think with Google', 'https://business.google.com/us/think/search-and-video/', 'html', '^https://business\\.google\\.com/us/think/[a-z-]+/[a-z0-9-]+/$'],
  ['shopify', 'Shopify Blog', 'https://www.shopify.com/blog', 'html', '^https://www\\.shopify\\.com/blog/[a-z0-9-]+$'],
];
const AC_DEFAULT_CFG = {
  times: { gen: '14:00', publish: '08:00', rem1: '18:00', rem2: '21:00', deadline: '22:00', early: '12:00' },
  mode: 'auto', paused: false, topics: AC_TOPIC_IDS.slice(),
  points: { complete: 10, perfect: 10, early: 5, weekly: 20 },
  maxAgeDays: 120, showBoard: true,
  notifText: 'درس جدید امروز منتشر شد! امروز فقط ۵ دقیقه برای یادگیری یک مهارت جدید وقت بگذارید. مهلت تکمیل درس تا ساعت ۲۲ است.',
};
const AC_BADGES = {
  first: ['🌱', 'اولین قدم', 'اولین درس را کامل کرد'],
  ten: ['📚', 'ده درس', '۱۰ درس کامل'],
  thirty: ['🏛', 'سی درس', '۳۰ درس کامل'],
  streak5: ['🔥', 'پنج روز پیاپی', '۵ درس پشت‌سرهم به‌موقع'],
  perfect3: ['🎯', 'دقیق', '۳ آزمون با نمره کامل'],
  early5: ['🌅', 'سحرخیز', '۵ درس قبل از ظهر'],
  master: ['🏅', 'استاد موضوع', 'میانگین ۹۰٪ در دست‌کم ۳ درس یک موضوع'],
};

SCHEMA.push(
  `CREATE TABLE IF NOT EXISTS ac_sources (id TEXT PRIMARY KEY, name TEXT, url TEXT, kind TEXT DEFAULT 'rss', pattern TEXT DEFAULT '', enabled INTEGER DEFAULT 1, last_at INTEGER, last_ok_at INTEGER, last_error TEXT DEFAULT '', last_count INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS ac_items (id TEXT PRIMARY KEY, source_id TEXT, url TEXT, title TEXT, norm TEXT, summary TEXT, body TEXT DEFAULT '', pub_date TEXT, fetched_at INTEGER, status TEXT DEFAULT 'new', reason TEXT DEFAULT '')`,
  `CREATE INDEX IF NOT EXISTS ac_items_st ON ac_items(status, pub_date)`,
  `CREATE TABLE IF NOT EXISTS ac_lessons (id TEXT PRIMARY KEY, topic TEXT, title TEXT, norm TEXT, summary TEXT, body TEXT, example TEXT, technique TEXT, exercise TEXT, keypoints TEXT, quiz TEXT, source_name TEXT DEFAULT '', source_url TEXT DEFAULT '', source_title TEXT DEFAULT '', source_date TEXT DEFAULT '', origin TEXT DEFAULT 'ai', status TEXT DEFAULT 'draft', model TEXT DEFAULT '', created_at INTEGER, reviewed_by TEXT DEFAULT '', reviewed_at INTEGER, edited INTEGER DEFAULT 0, note TEXT DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS ac_daily (id TEXT PRIMARY KEY, date TEXT, group_id TEXT, lesson_id TEXT, published_at INTEGER, deadline_at INTEGER, closed INTEGER DEFAULT 0, manual INTEGER DEFAULT 0, UNIQUE(date, group_id))`,
  `CREATE TABLE IF NOT EXISTS ac_progress (user_id TEXT, daily_id TEXT, lesson_id TEXT, date TEXT, viewed_at INTEGER, completed_at INTEGER, status TEXT, score INTEGER, total INTEGER, PRIMARY KEY (user_id, daily_id))`,
  `CREATE TABLE IF NOT EXISTS ac_attempts (id TEXT PRIMARY KEY, user_id TEXT, lesson_id TEXT, daily_id TEXT DEFAULT '', topic TEXT, answers TEXT, score INTEGER, total INTEGER, first INTEGER DEFAULT 0, created_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ac_att_user ON ac_attempts(user_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS ac_points (id TEXT PRIMARY KEY, user_id TEXT, date TEXT, kind TEXT, pts INTEGER, ref TEXT, created_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ac_pts_date ON ac_points(date)`,
  `CREATE TABLE IF NOT EXISTS ac_notifs (id TEXT PRIMARY KEY, user_id TEXT, kind TEXT, title TEXT, body TEXT, created_at INTEGER, read_at INTEGER, pushed_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ac_notif_user ON ac_notifs(user_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS ac_groups (id TEXT PRIMARY KEY, name TEXT, topics TEXT DEFAULT '', workdays TEXT DEFAULT '6,0,1,2,3,4', active INTEGER DEFAULT 1)`,
  `CREATE TABLE IF NOT EXISTS ac_members (user_id TEXT PRIMARY KEY, group_id TEXT)`,
  `CREATE TABLE IF NOT EXISTS ac_holidays (date TEXT PRIMARY KEY, note TEXT)`,
  `CREATE TABLE IF NOT EXISTS ac_jobs (k TEXT PRIMARY KEY, status TEXT, attempts INTEGER DEFAULT 0, last_error TEXT DEFAULT '', next_at INTEGER DEFAULT 0, updated_at INTEGER, data TEXT DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS ac_log (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, level TEXT, kind TEXT, msg TEXT, user_id TEXT DEFAULT '')`,
);

// ---------- ابزار زمان (تهران) ----------
const acNow = env => (env && typeof env.TEST_NOW === 'function') ? env.TEST_NOW() : Date.now(); // فقط تست‌ها تابع می‌دهند
function tparts(ms) { const d = new Date(ms + TZ_MIN * 60000), iso = d.toISOString(); return { date: iso.slice(0, 10), hm: iso.slice(11, 16), dow: d.getUTCDay() }; }
function tts(date, hm) { const [h, m] = String(hm).split(':').map(Number); return Date.parse(date + 'T00:00:00Z') + ((h * 60 + m) - TZ_MIN) * 60000; }
const addD = (d, n) => { const t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const dowOf = d => new Date(d + 'T00:00:00Z').getUTCDay();
const weekSat = d => addD(d, -((dowOf(d) + 1) % 7)); // هفته از شنبه
function jParts(d) { // روز و ماه شمسی
  try { const p = {}; new Intl.DateTimeFormat('en-US-u-ca-persian', { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date(d + 'T12:00:00Z')).forEach(x => { p[x.type] = x.value; }); return { y: +String(p.year).replace(/\D/g, ''), m: +p.month, d: +p.day }; }
  catch (e) { return { y: 0, m: 0, d: 1 }; }
}
function jMonthStart(d) { let x = d; for (let i = 0; i < 32 && jParts(x).d !== 1; i++) x = addD(x, -1); return x; }
const HM_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

// ---------- ابزار متن ----------
const acClean = (v, max) => String(v == null ? '' : v).replace(/<[^>]*>/g, ' ').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f<>]/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
const decodeEnt = s => String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const htmlText = h => decodeEnt(String(h || '').replace(/<(script|style|noscript|svg|nav|footer|header|form)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>|<\/p>|<\/h\d>|<\/li>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t\r\f\v]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
const normTitle = s => String(s || '').toLowerCase().replace(/[\u064B-\u065F\u200c]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
function similar(a, b) { // شباهت واژگانی دو عنوان (Jaccard)
  const A = new Set(normTitle(a).split(' ').filter(w => w.length > 2)), B = new Set(normTitle(b).split(' ').filter(w => w.length > 2));
  if (!A.size || !B.size) return 0;
  let n = 0; A.forEach(w => { if (B.has(w)) n++; });
  return n / (A.size + B.size - n);
}
async function sha(s) { const b = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s)); return [...new Uint8Array(b)].slice(0, 10).map(x => x.toString(16).padStart(2, '0')).join(''); }
const wordsOf = s => String(s || '').split(/\s+/).filter(Boolean).length;
const persianRatio = s => { const l = String(s).match(/\p{L}/gu) || []; if (!l.length) return 0; return (String(s).match(/[\u0600-\u06FF]/g) || []).length / l.length; };

// ---------- تنظیمات و لاگ ----------
async function acCfg(db) {
  const r = await db.prepare("SELECT v FROM meta WHERE k = 'ac_cfg'").first();
  let c = {}; try { c = r ? JSON.parse(r.v) : {}; } catch (e) { c = {}; }
  return { ...AC_DEFAULT_CFG, ...c, times: { ...AC_DEFAULT_CFG.times, ...(c.times || {}) }, points: { ...AC_DEFAULT_CFG.points, ...(c.points || {}) }, topics: Array.isArray(c.topics) && c.topics.length ? c.topics.filter(t => AC_TOPICS[t]) : AC_DEFAULT_CFG.topics.slice() };
}
function cleanCfg(b, old) {
  const c = { ...old }, t = { ...old.times }, p = { ...old.points };
  if (b.times && typeof b.times === 'object') for (const k of Object.keys(AC_DEFAULT_CFG.times)) if (HM_RE.test(String(b.times[k] || ''))) t[k] = b.times[k];
  if (!(t.publish < t.rem1 && t.rem1 <= t.rem2 && t.rem2 < t.deadline)) throw new Error('ترتیب ساعت‌ها باید این باشد: انتشار، یادآوری اول، یادآوری دوم، پایان مهلت.');
  if (b.points && typeof b.points === 'object') for (const k of Object.keys(p)) if (b.points[k] !== undefined) p[k] = Math.max(0, Math.min(1000, Math.round(Number(b.points[k]) || 0)));
  if (b.mode === 'auto' || b.mode === 'approve') c.mode = b.mode;
  if (typeof b.paused === 'boolean') c.paused = b.paused;
  if (typeof b.showBoard === 'boolean') c.showBoard = b.showBoard;
  if (Array.isArray(b.topics)) { const ts = b.topics.filter(x => AC_TOPICS[x]); if (!ts.length) throw new Error('دست‌کم یک موضوع آموزشی انتخاب کنید.'); c.topics = ts; }
  if (b.maxAgeDays !== undefined) c.maxAgeDays = Math.max(7, Math.min(730, Math.round(Number(b.maxAgeDays) || 120)));
  if (typeof b.notifText === 'string' && b.notifText.trim()) c.notifText = acClean(b.notifText, 300);
  c.times = t; c.points = p;
  return c;
}
async function acLog(db, level, kind, msg, user, now) {
  try { await db.prepare('INSERT INTO ac_log (ts, level, kind, msg, user_id) VALUES (?,?,?,?,?)').bind(now || Date.now(), level, kind, String(msg).slice(0, 1000), user || '').run(); } catch (e) { }
}
// اعلان به مدیرها (کلید یکتا: تکراری ثبت نمی‌شود)
async function notifyAdmins(db, key, title, body, now) {
  const ads = (await db.prepare("SELECT id FROM users WHERE role = 'admin' AND active = 1").all()).results;
  if (ads.length) await db.batch(ads.map(a => db.prepare('INSERT OR IGNORE INTO ac_notifs (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)').bind(key + ':' + a.id, a.id, 'sys', title, body, now)));
}

let acSeeded = false;
async function acSeed(db, now) {
  if (acSeeded) return;
  if (!(await db.prepare("SELECT v FROM meta WHERE k = 'ac_seed_v1'").first())) {
    const st = [];
    AC_DEFAULT_SOURCES.forEach(s => st.push(db.prepare('INSERT OR IGNORE INTO ac_sources (id,name,url,kind,pattern,enabled) VALUES (?,?,?,?,?,1)').bind(...s)));
    st.push(db.prepare("INSERT OR IGNORE INTO ac_groups (id,name,topics,workdays,active) VALUES ('all','همه کارکنان','','6,0,1,2,3,4',1)"));
    AC_SEED.forEach((l, i) => st.push(db.prepare(`INSERT OR IGNORE INTO ac_lessons (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'seed','approved',?)`).bind(l.id, l.topic, l.title, normTitle(l.title), l.summary, l.body, l.example, l.technique, l.exercise, JSON.stringify(l.keypoints), JSON.stringify(l.quiz), l.source_name || '', l.source_url || '', l.source_title || '', l.source_date || '', (now || Date.now()) - (AC_SEED.length - i) * 1000)));
    st.push(db.prepare("INSERT OR IGNORE INTO meta (k,v) VALUES ('ac_seed_v1','1')"));
    await db.batch(st);
  }
  acSeeded = true;
}

// ---------- گروه‌ها و اعضا ----------
async function acGroups(db) { return (await db.prepare('SELECT * FROM ac_groups ORDER BY rowid').all()).results; }
async function acLearners(db) { // کارکنان فعال (غیرمدیر) با گروهشان
  return (await db.prepare("SELECT u.id, u.name, u.created_at, COALESCE(m.group_id,'all') AS group_id FROM users u LEFT JOIN ac_members m ON m.user_id = u.id WHERE u.active = 1 AND u.role != 'admin' ORDER BY u.created_at").all()).results;
}
async function groupOf(db, uid) { const r = await db.prepare('SELECT group_id FROM ac_members WHERE user_id = ?').bind(uid).first(); return r ? r.group_id : 'all'; }
const workdaysOf = g => String(g.workdays || '').split(',').filter(x => /^[0-6]$/.test(x)).map(Number);
async function isWorkday(db, g, date) {
  if (!workdaysOf(g).includes(dowOf(date))) return false;
  return !(await db.prepare('SELECT 1 FROM ac_holidays WHERE date = ?').bind(date).first());
}

// ---------- موتور تحقیق: خواندن منابع ----------
async function readCapped(res, max) { // فقط ابتدای پاسخ خوانده می‌شود (فیدهای بزرگ، CPU محدود)
  if (!res.body || !res.body.getReader) return (await res.text()).slice(0, max);
  const rd = res.body.getReader(), dec = new TextDecoder(); let out = '';
  while (out.length < max) { const { done, value } = await rd.read(); if (done) break; out += dec.decode(value, { stream: true }); }
  try { rd.cancel(); } catch (e) { }
  return out.slice(0, max);
}
async function fetchText(url, max) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TeamAcademyBot/1.0)', 'Accept': 'application/rss+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.5' }, redirect: 'follow', cf: { cacheTtl: 1800 } });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return readCapped(res, max);
}
const tagVal = (blk, tag) => { const m = blk.match(new RegExp('<' + tag + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + tag + '>', 'i')); return m ? decodeEnt(m[1]).trim() : ''; };
function parseFeed(xml) {
  const items = [], blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (const b of blocks.slice(0, 40)) {
    let link = tagVal(b, 'link'); if (!link) { const m = b.match(/<link[^>]*href="([^"]+)"/i); link = m ? m[1] : ''; }
    const title = htmlText(tagVal(b, 'title'));
    const date = tagVal(b, 'pubDate') || tagVal(b, 'published') || tagVal(b, 'updated') || tagVal(b, 'dc:date');
    const full = tagVal(b, 'content:encoded') || tagVal(b, 'content');
    const desc = tagVal(b, 'description') || tagVal(b, 'summary');
    if (/^https?:\/\//.test(link) && title) items.push({ url: link.trim(), title, date, summary: htmlText(desc).slice(0, 600), body: htmlText(full).slice(0, 8000) });
  }
  return items;
}
function parseListing(html, base, pattern) {
  let re; try { re = new RegExp(pattern); } catch (e) { return []; }
  const seen = new Set(), items = [];
  const rx = /<a\s[^>]*href="([^"#]+)"[^>]*>([\s\S]*?)<\/a>/gi; let m;
  while ((m = rx.exec(html)) && items.length < 30) {
    let u; try { u = new URL(decodeEnt(m[1]), base).href; } catch (e) { continue; }
    if (!re.test(u) || seen.has(u)) continue;
    const t = htmlText(m[2]).replace(/\s+/g, ' ').trim();
    if (t.length < 12) continue;
    seen.add(u); items.push({ url: u, title: t.slice(0, 200), date: '', summary: '', body: '' });
  }
  return items;
}
const isoDate = s => { const t = Date.parse(s); return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : ''; };

async function acResearch(env, db, now) {
  const srcs = (await db.prepare('SELECT * FROM ac_sources WHERE enabled = 1 ORDER BY rowid').all()).results.slice(0, 12);
  let added = 0; const report = [];
  for (const s of srcs) {
    try {
      const txt = await fetchText(s.url, 300000);
      const items = s.kind === 'html' ? parseListing(txt, s.url, s.pattern) : parseFeed(txt);
      const st = [];
      for (const it of items) {
        const id = await sha(it.url);
        st.push(db.prepare('INSERT OR IGNORE INTO ac_items (id,source_id,url,title,norm,summary,body,pub_date,fetched_at,status) VALUES (?,?,?,?,?,?,?,?,?,?)')
          .bind(id, s.id, it.url, it.title.slice(0, 300), normTitle(it.title), it.summary, it.body, isoDate(it.date), now, 'new'));
      }
      st.push(db.prepare("UPDATE ac_sources SET last_at = ?, last_ok_at = ?, last_error = '', last_count = ? WHERE id = ?").bind(now, now, items.length, s.id));
      const res = await db.batch(st);
      const n = res.slice(0, -1).reduce((a, r) => a + ((r.meta && r.meta.changes) || 0), 0);
      added += n; report.push(s.name + ': ' + items.length + ' مورد، ' + n + ' جدید');
    } catch (e) {
      await db.prepare('UPDATE ac_sources SET last_at = ?, last_error = ? WHERE id = ?').bind(now, String(e && e.message || e).slice(0, 300), s.id).run();
      report.push(s.name + ': خطا (' + (e && e.message || e) + ')');
    }
  }
  await acLog(db, 'info', 'research', 'بررسی منابع: ' + report.join(' | '), '', now);
  return { added, report };
}

// ---------- انتخاب موضوع و مقاله ----------
function topicScore(it, topic) {
  const t = (it.title || '').toLowerCase(), s = ((it.summary || '') + ' ' + (it.body || '').slice(0, 1500)).toLowerCase();
  let n = 0;
  for (const k of AC_KEYWORDS[topic] || []) {
    const re = new RegExp(k.startsWith('\\b') ? k : k.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'), 'g');
    n += ((t.match(re) || []).length) * 3 + Math.min(3, (s.match(re) || []).length);
  }
  return n;
}
async function topicOrder(db, cfg, now) {
  // موضوعی که مدت بیشتری درس نداشته و تیم در آن ضعیف‌تر است جلوتر می‌آید
  // آخرین انتشار هر موضوع، و درس‌های آماده‌ای که هنوز منتشر نشده‌اند (تا چند درس هم‌موضوع پشت هم ساخته نشود)
  const last = Object.fromEntries((await db.prepare('SELECT l.topic, MAX(d.published_at) AS t FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id GROUP BY l.topic').all()).results.map(r => [r.topic, r.t]));
  const queued = new Set((await db.prepare("SELECT DISTINCT topic FROM ac_lessons l WHERE l.status IN ('approved','draft') AND l.origin != 'seed' AND NOT EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = l.id)").all()).results.map(r => r.topic));
  const weak = Object.fromEntries((await db.prepare('SELECT topic, AVG(score * 1.0 / total) AS a, COUNT(*) AS n FROM ac_attempts WHERE first = 1 AND total > 0 AND created_at > ? GROUP BY topic').bind(now - 60 * 864e5).all()).results.map(r => [r.topic, r]));
  return cfg.topics.map(t => {
    const days = last[t] ? (now - last[t]) / 864e5 : 60;
    const w = weak[t] && weak[t].n >= 2 ? (1 - weak[t].a) * 20 : 0;
    return { t, s: Math.min(days, 60) + w - (queued.has(t) ? 45 : 0) };
  }).sort((a, b) => b.s - a.s).map(x => x.t);
}
async function pickCandidates(db, cfg, now) {
  const from = new Date(now - cfg.maxAgeDays * 864e5).toISOString().slice(0, 10);
  const items = (await db.prepare("SELECT i.*, s.name AS source_name FROM ac_items i JOIN ac_sources s ON s.id = i.source_id WHERE i.status = 'new' AND (i.pub_date >= ? OR i.pub_date = '') ORDER BY i.fetched_at DESC LIMIT 200").bind(from).all()).results;
  const used = (await db.prepare("SELECT title FROM ac_items WHERE status = 'used' ORDER BY fetched_at DESC LIMIT 300").all()).results.map(r => r.title);
  const fresh = items.filter(it => !used.some(u => similar(u, it.title) > 0.6));
  const order = await topicOrder(db, cfg, now), out = [];
  for (const t of order) {
    const best = fresh.map(it => ({ it, s: topicScore(it, t) })).filter(x => x.s >= 3).sort((a, b) => b.s - a.s || (b.it.pub_date > a.it.pub_date ? 1 : -1)).slice(0, 2);
    best.forEach(b => out.push({ topic: t, item: b.it }));
    if (out.length >= 4) break;
  }
  return out;
}

// ---------- تولید درس با هوش مصنوعی ----------
const AC_COMPANY = 'An Iranian company with three businesses: (1) commercial refrigerators (butcher and protein-shop display fridges, single-door shop fridges, industrial stainless steel, fast-food and restaurant kitchen equipment) sold B2B to shop owners; (2) home espresso machines sold on Instagram; (3) cafe equipment and coffee beans sold to cafes. Staff do phone sales, follow-ups, Instagram DMs, store visits and content.';
function lessonPrompt(topic, it, text) {
  const sys = `You are the head of training for this company: ${AC_COMPANY}
Write ONE original daily micro-lesson in fluent, professional Persian (Farsi) for the sales and marketing staff, about the topic "${AC_TOPICS[topic]}", using the source article only as research input.
Rules:
- Do NOT translate or copy the article. Extract the most useful, practical idea and teach it in your own words, adapted to this company's customers in Iran.
- First judge the article: if it is an advertisement, too thin, not credible, or has nothing practical for this team, return {"usable": false, "reason": "..."} and nothing else.
- Never invent statistics, studies or numbers. If you mention a number from the article, say it comes from the source.
- Reading time about 5 minutes in total.
Return ONLY a JSON object with these keys:
"usable": true,
"title": Persian title, max 70 characters,
"summary": one Persian sentence,
"body": the main lesson, 350 to 600 Persian words, short paragraphs separated by blank lines, no markdown symbols,
"example": a concrete, realistic example from this company's daily work (a butcher shop buying a fridge, an Instagram customer asking about an espresso machine, or a cafe ordering beans), 60 to 150 words,
"technique": one step-by-step technique the staff can apply today, as 3 to 5 numbered lines,
"exercise": a practical exercise for today, about 10 minutes, with what to write in the report,
"keypoints": array of 3 to 5 short Persian sentences,
"quiz": array of exactly 3 multiple-choice questions, each {"q": question, "options": [4 different Persian options], "answer": index 0-3 of the correct option, "why": one-sentence Persian explanation}. Questions must test understanding and application, not memorising the article.`;
  const user = `Topic: ${AC_TOPICS[topic]} (${topic})\nSource: ${it.source_name}\nTitle: ${it.title}\nURL: ${it.url}\nPublished: ${it.pub_date || 'unknown'}\n\nArticle text:\n${text}`;
  return { sys, user };
}
function cleanLesson(raw) {
  if (!raw || typeof raw !== 'object') return { err: 'خروجی JSON نبود' };
  if (raw.usable === false) return { skip: acClean(raw.reason, 200) || 'مقاله کاربردی نبود' };
  const L = {
    title: acClean(raw.title, 90), summary: acClean(raw.summary, 300), body: acClean(raw.body, 9000), example: acClean(raw.example, 2500),
    technique: acClean(raw.technique, 2000), exercise: acClean(raw.exercise, 1500),
    keypoints: (Array.isArray(raw.keypoints) ? raw.keypoints : []).map(k => acClean(k, 240)).filter(Boolean).slice(0, 5),
  };
  const quiz = (Array.isArray(raw.quiz) ? raw.quiz : []).slice(0, 3).map(q => ({
    q: acClean(q && q.q, 300), options: (Array.isArray(q && q.options) ? q.options : []).slice(0, 4).map(o => acClean(o, 200)),
    answer: Math.round(Number(q && q.answer)), why: acClean(q && q.why, 400),
  }));
  const problems = [];
  if (L.title.length < 6) problems.push('عنوان');
  const w = wordsOf(L.body) + wordsOf(L.example) + wordsOf(L.technique);
  if (w < 330) problems.push('متن کوتاه (' + w + ' واژه)');
  if (w > 1300) problems.push('متن طولانی (' + w + ' واژه)');
  if (L.example.length < 40 || L.technique.length < 40 || L.exercise.length < 30) problems.push('مثال/تکنیک/تمرین');
  if (L.keypoints.length < 2) problems.push('نکات کلیدی');
  if (quiz.length !== 3 || quiz.some(q => q.q.length < 8 || q.options.length !== 4 || q.options.some(o => !o) || new Set(q.options).size !== 4 || !(q.answer >= 0 && q.answer <= 3) || q.why.length < 5)) problems.push('آزمون');
  if (persianRatio(L.title + L.body + L.example) < 0.75) problems.push('فارسی نیست');
  if (problems.length) return { err: 'درس ناقص: ' + problems.join('، ') };
  L.quiz = quiz;
  return { lesson: L };
}
function copiedFromSource(L, text) { // جلوگیری از کپی جمله‌های انگلیسی منبع
  const words = String(text).toLowerCase().split(/\s+/), body = (L.body + ' ' + L.example).toLowerCase();
  for (let i = 0; i + 10 <= words.length; i += 5) { const g = words.slice(i, i + 10).join(' '); if (/[a-z]/.test(g) && body.includes(g)) return true; }
  return false;
}
async function aiRun(env, sys, user, maxTokens, temp) {
  let lastErr = 'هوش مصنوعی وصل نیست (Binding با نام AI)';
  if (!env.AI || typeof env.AI.run !== 'function') throw new Error(lastErr);
  for (const model of AI_MODELS) {
    try {
      const r = await env.AI.run(model, { messages: [{ role: 'system', content: sys }, { role: 'user', content: user }], max_tokens: maxTokens, temperature: temp });
      const t = aiText(r);
      if (t) return { text: t, model };
      lastErr = model + ': پاسخ خالی';
    } catch (e) { lastErr = model + ': ' + (e && e.message || e); }
  }
  throw new Error(lastErr);
}
async function generateFrom(env, db, cfg, cand, now) {
  const it = cand.item;
  let text = it.body || '';
  if (text.length < 1500) {
    try {
      const html = await fetchText(it.url, 400000);
      const dm = html.match(/"datePublished"\s*:\s*"([^"]+)"/) || html.match(/<meta[^>]+property="article:published_time"[^>]+content="([^"]+)"/i) || html.match(/<time[^>]+datetime="([^"]+)"/i);
      if (dm && !it.pub_date) { it.pub_date = isoDate(dm[1]); await db.prepare('UPDATE ac_items SET pub_date = ? WHERE id = ?').bind(it.pub_date, it.id).run(); }
      const art = html.match(/<article[\s\S]*?<\/article>/i);
      const t2 = htmlText(art ? art[0] : html);
      if (t2.length > text.length) text = t2;
    } catch (e) { /* متن RSS کافی است یا نه، پایین بررسی می‌شود */ }
  }
  text = text.slice(0, 7000);
  // اعتبار: تاریخ انتشار معلوم و در بازه مجاز، و متن کافی
  const from = new Date(now - cfg.maxAgeDays * 864e5).toISOString().slice(0, 10);
  if (!it.pub_date || it.pub_date < from) return { reject: 'تاریخ انتشار نامعلوم یا قدیمی' };
  if (text.length < 1200) return { reject: 'متن مقاله در دسترس نبود یا خیلی کوتاه بود' };
  const { sys, user } = lessonPrompt(cand.topic, it, text);
  const r = await aiRun(env, sys, user, 6000, 0.5);
  const c = cleanLesson(parseJsonLoose(r.text));
  if (c.skip) return { reject: 'هوش مصنوعی: ' + c.skip };
  if (c.err) return { error: c.err + ' (' + r.model + ')' };
  const L = c.lesson;
  if (copiedFromSource(L, text)) return { error: 'متن درس از مقاله کپی شده بود' };
  const titles = (await db.prepare("SELECT title FROM ac_lessons WHERE status != 'rejected'").all()).results;
  if (titles.some(x => similar(x.title, L.title) > 0.6)) return { reject: 'درس تکراری: عنوان مشابه قبلاً ساخته شده' };
  const id = 'AC-' + tparts(now).date.replace(/-/g, '') + '-' + rid(3);
  const status = cfg.mode === 'approve' ? 'draft' : 'approved';
  await db.batch([
    db.prepare(`INSERT INTO ac_lessons (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,model,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'ai',?,?,?)`)
      .bind(id, cand.topic, L.title, normTitle(L.title), L.summary, L.body, L.example, L.technique, L.exercise, JSON.stringify(L.keypoints), JSON.stringify(L.quiz), it.source_name, it.url, it.title, it.pub_date, status, r.model, now),
    db.prepare("UPDATE ac_items SET status = 'used', reason = ? WHERE id = ?").bind(id, it.id),
  ]);
  return { id, status, title: L.title };
}
// یک مرحله تولید: تا ۳ مقاله را امتحان می‌کند؛ درس ناقص هرگز ذخیره نمی‌شود
async function acGenerate(env, db, cfg, now) {
  const cands = await pickCandidates(db, cfg, now);
  if (!cands.length) return { none: true, msg: 'مقاله تازه و مرتبطی در منابع پیدا نشد' };
  let lastErr = '';
  for (const cand of cands.slice(0, 3)) {
    try {
      const r = await generateFrom(env, db, cfg, cand, now);
      if (r.id) { await acLog(db, 'info', 'generate', 'درس ساخته شد (' + (r.status === 'draft' ? 'منتظر تأیید' : 'تأییدشده') + '): ' + r.title + ' | منبع: ' + cand.item.url, '', now); return r; }
      if (r.reject) { await db.prepare("UPDATE ac_items SET status = 'rejected', reason = ? WHERE id = ?").bind(r.reject, cand.item.id).run(); await acLog(db, 'info', 'generate', 'مقاله رد شد: ' + cand.item.title + ' — ' + r.reject, '', now); continue; }
      lastErr = r.error;
    } catch (e) { lastErr = String(e && e.message || e); if (/AI|هوش/.test(lastErr)) break; }
  }
  if (lastErr) throw new Error(lastErr);
  return { none: true, msg: 'هیچ‌کدام از مقاله‌های تازه برای درس مناسب نبود' };
}

// ---------- انتشار، یادآوری، مهلت ----------
async function chooseLesson(db, g, date) {
  const topics = String(g.topics || '').split(',').filter(Boolean);
  const tf = topics.length ? ' AND l.topic IN (' + topics.map(() => '?').join(',') + ')' : '';
  const recent = (await db.prepare('SELECT l.topic FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id WHERE d.group_id = ? ORDER BY d.date DESC LIMIT 2').bind(g.id).all()).results.map(r => r.topic);
  // ۱) درس تأییدشده‌ای که هنوز برای این گروه منتشر نشده (اول درس‌های تازه تحقیق، بعد بانک درس)
  const fresh = (await db.prepare(`SELECT l.id, l.topic, l.origin FROM ac_lessons l WHERE l.status = 'approved'${tf} AND NOT EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = l.id AND d.group_id = ?) ORDER BY CASE l.origin WHEN 'seed' THEN 1 ELSE 0 END, l.created_at LIMIT 30`).bind(...topics, g.id).all()).results;
  // اولویت: درس تازه تحقیق‌شده با موضوع متفاوت از دو روز اخیر، بعد هر درس تازه، بعد بانک درس
  const ok = l => !recent.includes(l.topic), ai = fresh.filter(l => l.origin !== 'seed'), bank = fresh.filter(l => l.origin === 'seed');
  const pick = ai.find(ok) || ai[0] || bank.find(ok) || bank[0];
  if (pick) return { id: pick.id, reuse: false };
  // ۲) بازانتشار آخرین محتوای معتبر: درسی که بیش از ۳۰ روز پیش برای این گروه منتشر شده
  const old = await db.prepare(`SELECT l.id FROM ac_lessons l JOIN ac_daily d ON d.lesson_id = l.id AND d.group_id = ? WHERE l.status = 'approved'${tf} GROUP BY l.id HAVING MAX(d.date) <= ? ORDER BY MAX(d.date) LIMIT 1`).bind(g.id, ...topics, addD(date, -30)).first();
  return old ? { id: old.id, reuse: true } : null;
}
async function publishFor(db, cfg, g, date, now, lessonId, manual) {
  const id = 'D-' + date.replace(/-/g, '') + '-' + g.id;
  const deadline = tts(date, cfg.times.deadline);
  const r = await db.prepare('INSERT OR IGNORE INTO ac_daily (id,date,group_id,lesson_id,published_at,deadline_at,closed,manual) VALUES (?,?,?,?,?,?,0,?)').bind(id, date, g.id, lessonId, now, deadline, manual ? 1 : 0).run();
  if (!r.meta || !r.meta.changes) return null;
  const members = (await acLearners(db)).filter(u => u.group_id === g.id);
  const l = await db.prepare('SELECT title FROM ac_lessons WHERE id = ?').bind(lessonId).first();
  if (members.length) await db.batch(members.map(u => db.prepare('INSERT OR IGNORE INTO ac_notifs (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)')
    .bind('pub:' + id + ':' + u.id, u.id, 'publish', '🎓 درس جدید امروز منتشر شد', cfg.notifText.replace('۲۲', faDigits(cfg.times.deadline.replace(/^0/, '').replace(/:00$/, ''))) + (l ? '\n«' + l.title + '»' : ''), now)));
  return id;
}
const faDigits = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

async function acTick(env, now, opt) {
  const db = env.DB; if (!db) return { error: 'no DB' };
  await init(db); await acSeed(db, now);
  const cfg = await acCfg(db), { date, hm } = tparts(now), T = cfg.times, out = { date, hm, did: [] };
  await db.prepare("INSERT INTO meta (k,v) VALUES ('ac_last_tick', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(String(now)).run();

  // ۱) تولید محتوا (روز قبل، تا مدیر فرصت تأیید داشته باشد): مرحله تحقیق و مرحله تولید در دو اجرای جدا (محدودیت CPU)
  if (!cfg.paused && !(opt && opt.skipGen) && hm >= T.gen) {
    const k = 'gen:' + date;
    const job = await db.prepare('SELECT * FROM ac_jobs WHERE k = ?').bind(k).first();
    const pool = (await db.prepare("SELECT COUNT(*) AS c FROM ac_lessons l WHERE l.status IN ('approved','draft') AND l.origin != 'seed' AND NOT EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = l.id)").first()).c;
    if (!job && pool >= 3) { await db.prepare("INSERT OR IGNORE INTO ac_jobs (k,status,updated_at) VALUES (?, 'skipped', ?)").bind(k, now).run(); out.did.push('gen-skip-pool'); }
    else if (!job || (['pending', 'researched', 'retry'].includes(job.status) && now >= (job.next_at || 0))) {
      if (!job) await db.prepare("INSERT OR IGNORE INTO ac_jobs (k,status,attempts,updated_at) VALUES (?, 'pending', 0, ?)").bind(k, now).run();
      const st = job ? job.status : 'pending';
      if (st === 'pending') {
        await acResearch(env, db, now);
        await db.prepare("UPDATE ac_jobs SET status = 'researched', updated_at = ? WHERE k = ?").bind(now, k).run();
        out.did.push('research');
      } else {
        const attempts = (job.attempts || 0) + 1;
        try {
          const r = await acGenerate(env, db, cfg, now);
          await db.prepare('UPDATE ac_jobs SET status = ?, attempts = ?, last_error = ?, updated_at = ? WHERE k = ?').bind(r.id ? 'done' : 'nothing', attempts, r.msg || '', now, k).run();
          if (r.id && r.status === 'draft') await notifyAdmins(db, 'draft:' + r.id, '📝 درس تازه منتظر تأیید شماست', '«' + r.title + '» — در تب آموزش ← درس‌ها تأیید یا رد کنید. اگر تا ساعت انتشار تأیید نشود، درس تأییدشده دیگری منتشر می‌شود.', now);
          if (r.none) { await acLog(db, 'warn', 'generate', r.msg + '؛ از درس‌های تأییدشده موجود استفاده می‌شود.', '', now); }
          out.did.push(r.id ? 'generated:' + r.id : 'gen-none');
        } catch (e) {
          const msg = String(e && e.message || e);
          const fin = attempts >= 3;
          await db.prepare('UPDATE ac_jobs SET status = ?, attempts = ?, last_error = ?, next_at = ?, updated_at = ? WHERE k = ?').bind(fin ? 'failed' : 'retry', attempts, msg.slice(0, 500), now + 30 * 60000, now, k).run();
          await acLog(db, 'error', 'generate', 'تلاش ' + attempts + ' از ۳ ناموفق: ' + msg, '', now);
          if (fin) await notifyAdmins(db, 'genfail:' + date, '⚠️ تولید درس امروز ناموفق بود', 'بعد از ۳ تلاش: ' + msg.slice(0, 200) + '\nدرس فردا از درس‌های تأییدشده موجود منتشر می‌شود. جزئیات در «گزارش رویدادها».', now);
          out.did.push('gen-error');
        }
      }
    }
  }

  // ۲) انتشار، یادآوری و بستن مهلت برای هر گروه
  const groups = (await acGroups(db)).filter(g => g.active);
  let learners = null;
  for (const g of groups) {
    const daily = await db.prepare('SELECT * FROM ac_daily WHERE date = ? AND group_id = ?').bind(date, g.id).first();
    if (!daily) {
      if (hm >= T.publish && hm < T.deadline && await isWorkday(db, g, date)) {
        learners = learners || await acLearners(db);
        if (!learners.some(u => u.group_id === g.id)) continue;
        const ch = await chooseLesson(db, g, date);
        if (!ch) {
          await acLog(db, 'error', 'publish', 'هیچ درس تأییدشده‌ای برای گروه «' + g.name + '» نیست؛ امروز درسی منتشر نشد.', '', now);
          await notifyAdmins(db, 'nolesson:' + date + ':' + g.id, '⚠️ درس امروز منتشر نشد', 'برای گروه «' + g.name + '» درس تأییدشده‌ای وجود ندارد. یک درس تأیید یا دستی منتشر کنید.', now);
          continue;
        }
        const id = await publishFor(db, cfg, g, date, now, ch.id, false);
        if (id) { await acLog(db, 'info', 'publish', 'انتشار درس برای «' + g.name + '»' + (ch.reuse ? ' (بازانتشار درس قدیمی)' : '') + ': ' + ch.id, '', now); out.did.push('publish:' + g.id); }
      }
      continue;
    }
    if (daily.closed) continue;
    learners = learners || await acLearners(db);
    const members = learners.filter(u => u.group_id === g.id);
    const done = new Set((await db.prepare("SELECT user_id FROM ac_progress WHERE daily_id = ? AND status IN ('done','late')").bind(daily.id).all()).results.map(r => r.user_id));
    const open = members.filter(u => !done.has(u.id));
    if (hm >= T.deadline) {
      // پایان مهلت: ثبت وضعیت نهایی (انجام‌نشده) و بستن درس روز
      const st = open.map(u => db.prepare("INSERT INTO ac_progress (user_id,daily_id,lesson_id,date,status) VALUES (?,?,?,?,'missed') ON CONFLICT(user_id,daily_id) DO UPDATE SET status = 'missed' WHERE ac_progress.status NOT IN ('done','late')").bind(u.id, daily.id, daily.lesson_id, date));
      st.push(db.prepare('UPDATE ac_daily SET closed = 1 WHERE id = ?').bind(daily.id));
      await db.batch(st);
      await acLog(db, 'info', 'deadline', 'پایان مهلت «' + g.name + '»: ' + (members.length - open.length) + ' از ' + members.length + ' نفر کامل کردند.', '', now);
      out.did.push('close:' + g.id);
      await weeklyBonus(db, cfg, g, date, now, members);
      continue;
    }
    for (const [key, at, title] of [['rem2', T.rem2, '⏰ آخرین یادآوری درس امروز'], ['rem1', T.rem1, '📚 درس امروز هنوز منتظر شماست']]) {
      if (hm < at) continue;
      if (open.length) {
        const left = Math.max(0, Math.round((daily.deadline_at - now) / 60000));
        const body = key === 'rem2' ? 'فقط ' + faDigits(Math.floor(left / 60)) + ' ساعت و ' + faDigits(left % 60) + ' دقیقه تا پایان مهلت مانده. ۵ دقیقه وقت بگذارید و درس و آزمون را کامل کنید.' : 'هنوز درس امروز را کامل نکرده‌اید. ۵ دقیقه وقت بگذارید؛ مهلت تا ساعت ' + faDigits(T.deadline) + ' است.';
        const res = await db.batch(open.map(u => db.prepare('INSERT OR IGNORE INTO ac_notifs (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)').bind(key + ':' + daily.id + ':' + u.id, u.id, key, title, body, now)));
        const n = res.reduce((a, r) => a + ((r.meta && r.meta.changes) || 0), 0);
        if (n) out.did.push(key + ':' + g.id + ':' + n);
      }
      break; // در یک اجرا فقط یادآوری آخرِ رسیده
    }
  }
  return out;
}
// امتیاز تشویقی هفته: اگر امروز آخرین روز کاری هفته گروه است، به کسانی که همه درس‌های هفته را به‌موقع کامل کرده‌اند
async function weeklyBonus(db, cfg, g, date, now, members) {
  for (let d = addD(date, 1); dowOf(d) !== 6; d = addD(d, 1)) if (await isWorkday(db, g, d)) return;
  const ws = weekSat(date);
  const dailies = (await db.prepare('SELECT id FROM ac_daily WHERE group_id = ? AND date >= ? AND date <= ?').bind(g.id, ws, date).all()).results;
  if (dailies.length < 2 || !cfg.points.weekly) return;
  const rows = (await db.prepare(`SELECT user_id, COUNT(*) AS n FROM ac_progress WHERE status = 'done' AND daily_id IN (${dailies.map(() => '?').join(',')}) GROUP BY user_id`).bind(...dailies.map(x => x.id)).all()).results;
  const full = rows.filter(r => r.n === dailies.length && members.some(u => u.id === r.user_id));
  if (!full.length) return;
  await db.batch(full.flatMap(r => [
    db.prepare('INSERT OR IGNORE INTO ac_points (id,user_id,date,kind,pts,ref,created_at) VALUES (?,?,?,?,?,?,?)').bind('w:' + g.id + ':' + ws + ':' + r.user_id, r.user_id, date, 'weekly', cfg.points.weekly, ws, now),
    db.prepare('INSERT OR IGNORE INTO ac_notifs (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)').bind('wk:' + ws + ':' + r.user_id, r.user_id, 'reward', '🏆 هفته کامل!', 'همه درس‌های این هفته را به‌موقع کامل کردید: ' + faDigits(cfg.points.weekly) + ' امتیاز تشویقی گرفتید.', now),
  ]));
  await acLog(db, 'info', 'points', 'امتیاز هفتگی «' + g.name + '» برای ' + full.length + ' نفر', '', now);
}

// اجرای خودکار بدون Cron: درخواست‌های اپ حداکثر هر ۱۰ دقیقه یک‌بار زمان‌بندی را جلو می‌برند (بدون تولید محتوا)
let acLastCheck = 0;
async function acMaybeTick(env) {
  const now = acNow(env);
  if (now - acLastCheck < 10 * 60000) return;
  acLastCheck = now;
  const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'ac_last_tick'").first();
  if (r && now - Number(r.v) < 10 * 60000) return;
  await acTick(env, now, { skipGen: true });
}

// ---------- داده‌های کارمند ----------
const parseJ = (s, d) => { try { const v = JSON.parse(s); return v == null ? d : v; } catch (e) { return d; } };
function lessonOut(l, withAnswers) {
  const quiz = parseJ(l.quiz, []);
  return {
    id: l.id, topic: l.topic, topicName: AC_TOPICS[l.topic] || '', title: l.title, summary: l.summary, body: l.body, example: l.example, technique: l.technique, exercise: l.exercise,
    keypoints: parseJ(l.keypoints, []), quiz: quiz.map(q => withAnswers ? q : { q: q.q, options: q.options }),
    source: { name: l.source_name, url: l.source_url, title: l.source_title, date: l.source_date }, origin: l.origin, status: l.status, created_at: l.created_at, model: l.model, edited: l.edited, note: l.note,
  };
}
async function canSee(db, me, lessonId) {
  if (me.role === 'admin') return true;
  const g = await groupOf(db, me.id);
  if (await db.prepare('SELECT 1 FROM ac_daily WHERE lesson_id = ? AND group_id = ?').bind(lessonId, g).first()) return true;
  // درس‌های تأییدشده‌ای که به‌عنوان آموزش تکمیلی پیشنهاد می‌شوند
  return !!(await db.prepare("SELECT 1 FROM ac_lessons WHERE id = ? AND status = 'approved' AND EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = ac_lessons.id)").bind(lessonId).first());
}
async function myPoints(db, uid, from, to) { return (await db.prepare('SELECT COALESCE(SUM(pts),0) AS p FROM ac_points WHERE user_id = ? AND date >= ? AND date <= ?').bind(uid, from, to).first()).p; }
async function board(db, from, to) {
  const learners = await acLearners(db);
  const pts = Object.fromEntries((await db.prepare('SELECT user_id, SUM(pts) AS p FROM ac_points WHERE date >= ? AND date <= ? GROUP BY user_id').bind(from, to).all()).results.map(r => [r.user_id, r.p]));
  const rows = learners.map(u => ({ id: u.id, name: u.name, pts: pts[u.id] || 0 })).sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name));
  let rank = 0, prev = null;
  rows.forEach((r, i) => { if (r.pts !== prev) { rank = i + 1; prev = r.pts; } r.rank = rank; });
  return rows;
}
async function acProfile(db, cfg, uid, now) {
  const { date } = tparts(now);
  const prog = (await db.prepare('SELECT p.*, l.topic, l.title FROM ac_progress p LEFT JOIN ac_lessons l ON l.id = p.lesson_id WHERE p.user_id = ? ORDER BY p.date DESC').bind(uid).all()).results;
  const atts = (await db.prepare('SELECT topic, score, total, created_at, lesson_id FROM ac_attempts WHERE user_id = ? AND first = 1 ORDER BY created_at').bind(uid).all()).results;
  const topics = {};
  atts.forEach(a => { const t = topics[a.topic] = topics[a.topic] || { n: 0, s: 0 }; t.n++; t.s += a.total ? a.score / a.total : 0; });
  const tstats = Object.entries(topics).map(([t, v]) => ({ topic: t, name: AC_TOPICS[t] || t, n: v.n, avg: Math.round(v.s * 100 / v.n) })).sort((a, b) => b.avg - a.avg);
  const strong = tstats.filter(t => t.n >= 2 && t.avg >= 80), weak = tstats.filter(t => t.avg < 60).sort((a, b) => a.avg - b.avg);
  // درس‌هایی که مهلتشان گذشته یا امروز تمام شده‌اند
  const due = prog.filter(p => p.status === 'done' || p.status === 'late' || p.status === 'missed' || p.date < date);
  const done = prog.filter(p => p.status === 'done' || p.status === 'late');
  const avg = atts.length ? Math.round(atts.reduce((a, x) => a + (x.total ? x.score / x.total : 0), 0) * 100 / atts.length) : null;
  const last30 = due.filter(p => p.date >= addD(date, -30));
  const participation = last30.length ? Math.round(last30.filter(p => p.status === 'done' || p.status === 'late').length * 100 / last30.length) : null;
  // روند ۸ هفته اخیر
  const trend = [];
  for (let i = 7; i >= 0; i--) {
    const ws = addD(weekSat(date), -7 * i), we = addD(ws, 6);
    const wp = due.filter(p => p.date >= ws && p.date <= we), wa = atts.filter(a => { const d = tparts(a.created_at).date; return d >= ws && d <= we; });
    trend.push({ week: ws, pub: wp.length, done: wp.filter(p => p.status === 'done' || p.status === 'late').length, avg: wa.length ? Math.round(wa.reduce((a, x) => a + x.score / x.total, 0) * 100 / wa.length) : null });
  }
  // نشان‌ها
  const badges = [];
  const onTime = prog.filter(p => p.status === 'done');
  if (done.length >= 1) badges.push('first');
  if (done.length >= 10) badges.push('ten');
  if (done.length >= 30) badges.push('thirty');
  let run = 0, best = 0; due.slice().reverse().forEach(p => { if (p.status === 'done') { run++; best = Math.max(best, run); } else if (p.date < date) run = 0; });
  if (best >= 5) badges.push('streak5');
  if (atts.filter(a => a.total && a.score === a.total).length >= 3) badges.push('perfect3');
  const earlyN = (await db.prepare("SELECT COUNT(*) AS c FROM ac_points WHERE user_id = ? AND kind = 'early'").bind(uid).first()).c;
  if (earlyN >= 5) badges.push('early5');
  const masters = tstats.filter(t => t.n >= 3 && t.avg >= 90).map(t => t.name);
  if (masters.length) badges.push('master');
  // آموزش تکمیلی: درس‌های منتشرشده در موضوع‌های ضعیف که هنوز آزمونش را نداده
  const tried = new Set(atts.map(a => a.lesson_id));
  let recs = [];
  if (weak.length) {
    const wt = weak.slice(0, 3).map(w => w.topic);
    recs = (await db.prepare(`SELECT l.id, l.title, l.topic FROM ac_lessons l WHERE l.status = 'approved' AND l.topic IN (${wt.map(() => '?').join(',')}) AND EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = l.id) ORDER BY l.created_at DESC LIMIT 20`).bind(...wt).all()).results
      .filter(l => !tried.has(l.id)).slice(0, 3).map(l => ({ ...l, topicName: AC_TOPICS[l.topic] }));
  }
  const missedRecent = prog.filter(p => p.status === 'missed').slice(0, 5).map(p => ({ lesson_id: p.lesson_id, title: p.title, date: p.date }));
  return {
    completed: done.length, onTime: onTime.length, avg, participation, strong, weak, topics: tstats, trend, badges, masters, recs, missedRecent,
    streak: run, history: prog.slice(0, 40).map(p => ({ date: p.date, lesson_id: p.lesson_id, title: p.title, topic: p.topic, status: p.status, score: p.score, total: p.total })),
  };
}

async function acHome(db, cfg, me, now) {
  const { date } = tparts(now);
  const g = await groupOf(db, me.id);
  const daily = await db.prepare('SELECT d.*, l.* , d.id AS daily_id FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id WHERE d.group_id = ? AND d.date = ?').bind(g, date).first();
  let today = null;
  if (daily) {
    const p = await db.prepare('SELECT * FROM ac_progress WHERE user_id = ? AND daily_id = ?').bind(me.id, daily.daily_id).first();
    const att = p && (p.status === 'done' || p.status === 'late') ? await db.prepare('SELECT answers FROM ac_attempts WHERE user_id = ? AND daily_id = ? AND first = 1').bind(me.id, daily.daily_id).first() : null;
    today = { daily_id: daily.daily_id, date, deadline_at: daily.deadline_at, closed: !!daily.closed, lesson: lessonOut(daily, !!att), progress: p || null, answers: att ? parseJ(att.answers, []) : null };
  }
  const ws = weekSat(date), ms = jMonthStart(date);
  const unread = (await db.prepare('SELECT COUNT(*) AS c FROM ac_notifs WHERE user_id = ? AND read_at IS NULL').bind(me.id).first()).c;
  const wkDailies = (await db.prepare('SELECT d.id FROM ac_daily d WHERE d.group_id = ? AND d.date >= ? AND d.date <= ?').bind(g, ws, date).all()).results.length;
  const wkDone = (await db.prepare("SELECT COUNT(*) AS c FROM ac_progress p JOIN ac_daily d ON d.id = p.daily_id WHERE p.user_id = ? AND d.group_id = ? AND d.date >= ? AND p.status IN ('done','late')").bind(me.id, g, ws).first()).c;
  const out = { now, date, today, unread, week: { published: wkDailies, done: wkDone, points: await myPoints(db, me.id, ws, date) }, month: { points: await myPoints(db, me.id, ms, date) }, times: cfg.times, pointsCfg: cfg.points, topics: AC_TOPICS };
  if (cfg.showBoard || me.role === 'admin') {
    const wb = await board(db, ws, date), mb = await board(db, ms, date);
    const mine = r => { const x = r.find(y => y.id === me.id); return x ? x.rank : null; };
    out.board = { week: wb.slice(0, 10), month: mb.slice(0, 10), myWeekRank: mine(wb), myMonthRank: mine(mb), n: wb.length };
  }
  return out;
}

async function acQuiz(db, cfg, me, body, now) {
  const lid = str(body.lesson_id, 60);
  if (!okId(lid)) throw new Error('شناسه درس نامعتبر است.');
  const l = await db.prepare('SELECT * FROM ac_lessons WHERE id = ?').bind(lid).first();
  if (!l || !(await canSee(db, me, lid))) throw new Error('این درس در دسترس شما نیست.');
  const quiz = parseJ(l.quiz, []);
  const ans = (Array.isArray(body.answers) ? body.answers : []).slice(0, quiz.length).map(a => Math.round(Number(a)));
  if (ans.length !== quiz.length || ans.some(a => !(a >= 0 && a <= 3))) throw new Error('به همه سؤال‌ها پاسخ بدهید.');
  const score = quiz.reduce((s, q, i) => s + (q.answer === ans[i] ? 1 : 0), 0), total = quiz.length;
  const { date, hm } = tparts(now);
  const g = await groupOf(db, me.id);
  const daily = await db.prepare('SELECT * FROM ac_daily WHERE lesson_id = ? AND group_id = ? ORDER BY date DESC LIMIT 1').bind(lid, g).first();
  const first = !(await db.prepare('SELECT 1 FROM ac_attempts WHERE user_id = ? AND lesson_id = ?').bind(me.id, lid).first());
  const st = [db.prepare('INSERT INTO ac_attempts (id,user_id,lesson_id,daily_id,topic,answers,score,total,first,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)').bind(rid(8), me.id, lid, daily ? daily.id : '', l.topic, JSON.stringify(ans), score, total, first ? 1 : 0, now)];
  const earned = [];
  let status = null;
  if (daily && first && me.role !== 'admin') {
    const prev = await db.prepare('SELECT status FROM ac_progress WHERE user_id = ? AND daily_id = ?').bind(me.id, daily.id).first();
    if (!prev || !['done', 'late'].includes(prev.status)) {
      // تکمیل بعد از مهلت فقط ثبت می‌شود (بدون امتیاز، بدون جریمه)
      status = now <= daily.deadline_at && prev?.status !== 'missed' ? 'done' : 'late';
      st.push(db.prepare(`INSERT INTO ac_progress (user_id,daily_id,lesson_id,date,viewed_at,completed_at,status,score,total) VALUES (?,?,?,?,?,?,?,?,?)
        ON CONFLICT(user_id,daily_id) DO UPDATE SET completed_at = excluded.completed_at, status = excluded.status, score = excluded.score, total = excluded.total, viewed_at = COALESCE(ac_progress.viewed_at, excluded.viewed_at)`)
        .bind(me.id, daily.id, lid, daily.date, now, now, status, score, total));
      if (status === 'done') {
        const P = cfg.points, add = (k, kind, pts, label) => { if (pts > 0) { st.push(db.prepare('INSERT OR IGNORE INTO ac_points (id,user_id,date,kind,pts,ref,created_at) VALUES (?,?,?,?,?,?,?)').bind(k + ':' + daily.id + ':' + me.id, me.id, date, kind, pts, daily.id, now)); earned.push({ kind, pts, label }); } };
        add('c', 'complete', P.complete, 'تکمیل درس');
        if (score === total) add('p', 'perfect', P.perfect, 'نمره کامل آزمون');
        if (daily.date === date && hm < cfg.times.early) add('e', 'early', P.early, 'تکمیل زودهنگام');
      }
    }
  }
  await db.batch(st);
  return { score, total, status, first, earned, correct: quiz.map(q => q.answer), why: quiz.map(q => q.why) };
}

// ---------- مربی هوشمند ----------
const COACH_MODES = {
  explain: 'Explain the concept again, more simply, with a short analogy.',
  examples: 'Give 2-3 more concrete examples from the company\'s daily work.',
  roleplay: 'Role-play a customer conversation. YOU play the customer (a butcher-shop owner, a cafe owner or an Instagram buyer, whichever fits). Stay in character, keep each turn short, and after the employee has replied 4-5 times, step out of character and give feedback: what was good, what to improve.',
  negotiation: 'Run a negotiation practice: you are a tough buyer who pushes on price and terms. Keep turns short. After a few rounds, give feedback.',
  objection: 'Train objection handling: state one realistic customer objection at a time, wait for the employee\'s answer, then rate it and suggest a better answer.',
  tips: 'Give practical suggestions to improve the employee\'s sales based on what they describe.',
  qa: 'Answer the employee\'s question.',
};
async function acCoach(env, db, me, body, now) {
  if (!env.AI || typeof env.AI.run !== 'function') return { reply: 'مربی هوشمند فعلاً در دسترس نیست (هوش مصنوعی به سرور وصل نشده). از مدیر بخواهید Binding با نام AI را اضافه کند.', off: true };
  const used = await db.prepare('INSERT INTO ai_usage (user_id, date, n) VALUES (?,?,1) ON CONFLICT(user_id, date) DO UPDATE SET n = n + 1 RETURNING n').bind('coach:' + me.id, tparts(now).date).first();
  if (used && used.n > 40) return { reply: 'سقف گفت‌وگوی امروز با مربی (۴۰ پیام) پر شده. فردا دوباره ادامه می‌دهیم.', limit: true };
  const mode = COACH_MODES[body.mode] ? body.mode : 'qa';
  const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-12)
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, 1500) }));
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') throw new Error('پیامی نوشته نشده.');
  let ctx = '';
  const lid = str(body.lesson_id, 60);
  if (lid && okId(lid) && await canSee(db, me, lid)) {
    const l = await db.prepare('SELECT * FROM ac_lessons WHERE id = ?').bind(lid).first();
    if (l) ctx = `\nThe lesson the employee is studying (Persian):\nTitle: ${l.title}\n${l.body}\nExample: ${l.example}\nTechnique: ${l.technique}\nKey points: ${parseJ(l.keypoints, []).join(' / ')}`.slice(0, 6000);
  }
  // فقط داده‌های خود همین کارمند (نه دیگران)
  const weak = (await db.prepare('SELECT topic, AVG(score * 1.0 / total) AS a, COUNT(*) AS n FROM ac_attempts WHERE user_id = ? AND first = 1 AND total > 0 GROUP BY topic').bind(me.id).all()).results.filter(r => r.a < 0.6).map(r => AC_TOPICS[r.topic]).filter(Boolean);
  const sys = `You are a friendly, professional sales and marketing coach for this company: ${AC_COMPANY}
You coach one employee, named ${String(me.name).slice(0, 40)}. Always answer in natural, fluent, professional Persian. Be practical and concise (usually under 180 words), use short paragraphs or numbered steps.
Task now: ${COACH_MODES[mode]}
${weak.length ? 'This employee recently scored low in: ' + weak.join('، ') + '. Where relevant, help them in these areas.' : ''}
Rules: Base your teaching on well-established sales, marketing and management practice and on the lesson content. Never invent statistics, prices, warranties or technical specs. You have no access to other employees' data, salaries or company secrets; if asked, say you cannot share that. If asked something unrelated to work skills, briefly steer back.${ctx}`;
  const r = await aiRun(env, sys, msgs.map(m => `${m.role === 'user' ? 'Employee' : 'Coach'}: ${m.content}`).join('\n\n') + '\n\nCoach:', 900, 0.6);
  const reply = acClean(String(r.text).replace(/^\s*Coach:\s*/i, ''), 4000);
  return { reply: reply || 'متأسفم، الان پاسخی آماده نشد. دوباره بپرسید.' };
}

// ---------- داشبورد مدیر ----------
function pearson(xs, ys) {
  const n = xs.length; if (n < 3) return null;
  const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sx = 0, sy = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sx += (xs[i] - mx) ** 2; sy += (ys[i] - my) ** 2; }
  return sx && sy ? sxy / Math.sqrt(sx * sy) : null;
}
async function acOverview(db, cfg, body, now) {
  const { date } = tparts(now);
  const to = /^\d{4}-\d{2}-\d{2}$/.test(body.to) ? body.to : date, from = /^\d{4}-\d{2}-\d{2}$/.test(body.from) ? body.from : addD(to, -29);
  const gf = okId(body.group, true) ? str(body.group, 40) : '', uf = okId(body.user, true) ? str(body.user, 40) : '';
  let learners = await acLearners(db);
  if (gf) learners = learners.filter(u => u.group_id === gf);
  if (uf) learners = learners.filter(u => u.id === uf);
  const ids = new Set(learners.map(u => u.id));
  const prog = (await db.prepare('SELECT p.*, l.topic FROM ac_progress p LEFT JOIN ac_lessons l ON l.id = p.lesson_id WHERE p.date >= ? AND p.date <= ?').bind(addD(from, -180), to).all()).results.filter(p => ids.has(p.user_id));
  const dailies = (await db.prepare('SELECT d.*, l.title, l.topic FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id WHERE d.date >= ? AND d.date <= ? ORDER BY d.date DESC').bind(addD(from, -180), to).all()).results.filter(d => !gf || d.group_id === gf);
  const atts = (await db.prepare('SELECT * FROM ac_attempts WHERE first = 1 AND created_at >= ?').bind(tts(addD(from, -180), '00:00')).all()).results.filter(a => ids.has(a.user_id));
  const inRange = d => d >= from && d <= to;
  // «انتظار»: برای هر عضو، هر درس منتشرشده گروهش (بعد از عضویت)
  const expected = [];
  learners.forEach(u => dailies.filter(d => d.group_id === u.group_id && d.published_at >= (u.created_at || 0) - 864e5).forEach(d => expected.push({ u: u.id, d })));
  const pmap = new Map(prog.map(p => [p.user_id + '|' + p.daily_id, p]));
  const isDone = e => { const p = pmap.get(e.u + '|' + e.d.id); return p && (p.status === 'done' || p.status === 'late'); };
  const exR = expected.filter(e => inRange(e.d.date) && (e.d.closed || e.d.date < date || isDone(e)));
  const doneR = exR.filter(isDone);
  const attR = atts.filter(a => inRange(tparts(a.created_at).date));
  const avg = attR.length ? Math.round(attR.reduce((a, x) => a + x.score / x.total, 0) * 100 / attR.length) : null;
  const active7 = new Set(prog.filter(p => (p.status === 'done' || p.status === 'late') && p.date >= addD(to, -6)).map(p => p.user_id));
  const behindUsers = learners.filter(u => expected.some(e => e.u === u.id && e.d.date >= addD(to, -6) && e.d.date <= to && (e.d.closed || e.d.date < date) && !isDone(e)));
  // نمودار هفتگی (۸ هفته) و ماهانه (۶ ماه شمسی)
  const bucket = (s, e) => { const ex = expected.filter(x => x.d.date >= s && x.d.date <= e && (x.d.closed || x.d.date < date || isDone(x))); const at = atts.filter(a => { const d = tparts(a.created_at).date; return d >= s && d <= e; }); return { pct: ex.length ? Math.round(ex.filter(isDone).length * 100 / ex.length) : null, avg: at.length ? Math.round(at.reduce((a, x) => a + x.score / x.total, 0) * 100 / at.length) : null, n: ex.length }; };
  const weekly = []; for (let i = 7; i >= 0; i--) { const s = addD(weekSat(to), -7 * i); weekly.push({ label: s, ...bucket(s, addD(s, 6)) }); }
  const monthly = []; let me_ = jMonthStart(to); const months = [];
  for (let i = 0; i < 6; i++) { months.unshift(me_); me_ = jMonthStart(addD(me_, -1)); }
  months.forEach((s, i) => { const e = i < 5 ? addD(months[i + 1], -1) : to; const jp = jParts(s); monthly.push({ label: s, jm: jp.m, ...bucket(s, e) }); });
  // مهارت‌های ضعیف مجموعه
  const tp = {}; attR.forEach(a => { const t = tp[a.topic] = tp[a.topic] || { n: 0, s: 0 }; t.n++; t.s += a.score / a.total; });
  const topics = Object.entries(tp).map(([t, v]) => ({ topic: t, name: AC_TOPICS[t] || t, n: v.n, avg: Math.round(v.s * 100 / v.n) })).sort((a, b) => a.avg - b.avg);
  // عملکرد هر کارمند + ارتباط با گزارش‌های کاری
  const reps = (await db.prepare("SELECT user_id, date, status, value, note, task_id FROM reports WHERE date >= ? AND date <= ? AND task_id NOT LIKE 'L-%'").bind(addD(from, -28), to).all()).results.filter(r => ids.has(r.user_id));
  const goalTasks = new Set((await db.prepare("SELECT id FROM tasks WHERE kind = 'goal'").all()).results.map(t => t.id));
  const pts = Object.fromEntries((await db.prepare('SELECT user_id, SUM(pts) AS p FROM ac_points WHERE date >= ? AND date <= ? GROUP BY user_id').bind(from, to).all()).results.map(r => [r.user_id, r.p]));
  const people = learners.map(u => {
    const ex = exR.filter(e => e.u === u.id), dn = ex.filter(isDone), at = attR.filter(a => a.user_id === u.id);
    const rr = reps.filter(r => inRange(r.date) && r.user_id === u.id), rb = reps.filter(r => r.date < from && r.user_id === u.id);
    const rate = a => a.length ? Math.round(a.filter(r => r.status === 'done').length * 100 / a.length) : null;
    const quality = a => a.length ? Math.round(a.reduce((s, r) => s + Math.min(1, String(r.note || '').trim().length / 80) * 0.6 + (String(r.value || '').trim() ? 0.4 : 0), 0) * 100 / a.length) : null;
    const sales = rr.filter(r => goalTasks.has(r.task_id) && /^\d+(\.\d+)?$/.test(String(r.value || '').trim())).reduce((s, r) => s + Number(r.value), 0);
    const ut = {}; at.forEach(a => { const t = ut[a.topic] = ut[a.topic] || { n: 0, s: 0 }; t.n++; t.s += a.score / a.total; });
    const weakT = Object.entries(ut).filter(([, v]) => v.s / v.n < 0.6).map(([t]) => AC_TOPICS[t]);
    return {
      id: u.id, name: u.name, group: u.group_id, expected: ex.length, done: dn.length, pct: ex.length ? Math.round(dn.length * 100 / ex.length) : null,
      avg: at.length ? Math.round(at.reduce((a, x) => a + x.score / x.total, 0) * 100 / at.length) : null, points: pts[u.id] || 0,
      missed: ex.length - dn.length, weak: weakT,
      tasks: { reports: rr.length, rate: rate(rr), quality: quality(rr), before: rate(rb), beforeN: rb.length, sales: sales || null },
    };
  }).sort((a, b) => b.points - a.points);
  // ارتباط آموزش و نتایج کاری: فقط با داده کافی و بدون ادعای علت‌ومعلول
  const both = people.filter(p => p.pct != null && p.tasks.rate != null && p.expected >= 5 && p.tasks.reports >= 5);
  const r = both.length >= 5 ? pearson(both.map(p => p.pct), both.map(p => p.tasks.rate)) : null;
  let corr;
  if (both.length < 5) corr = { enough: false, n: both.length, text: 'داده کافی نیست: برای بررسی ارتباط آموزش و عملکرد، دست‌کم ۵ نفر با حداقل ۵ درس و ۵ گزارش کاری در این بازه لازم است.' };
  else {
    const strength = Math.abs(r) < 0.3 ? 'ضعیف یا بدون ارتباط روشن' : Math.abs(r) < 0.6 ? 'متوسط' : 'قوی';
    corr = { enough: true, n: both.length, r: Math.round(r * 100) / 100, text: `هم‌بستگی بین درصد تکمیل آموزش و درصد انجام کارها در ${both.length} نفر: ${r >= 0 ? 'مثبت' : 'منفی'} و ${strength} (r = ${(Math.round(r * 100) / 100)}). این فقط هم‌زمانی را نشان می‌دهد، نه علت را؛ عوامل دیگر (فصل، حجم کار، بازار) هم اثر دارند.` };
  }
  const pubCount = dailies.filter(d => inRange(d.date)).length;
  return {
    from, to, groups: await acGroups(db), learners: learners.map(u => ({ id: u.id, name: u.name, group: u.group_id })),
    stats: { published: pubCount, completion: exR.length ? Math.round(doneR.length * 100 / exR.length) : null, active: active7.size, total: learners.length, behind: behindUsers.map(u => ({ id: u.id, name: u.name })), avg },
    weekly, monthly, topics, people, corr, board: (await board(db, from, to)).filter(x => ids.has(x.id)),
    recent: dailies.filter(d => inRange(d.date)).slice(0, 15).map(d => ({ date: d.date, group: d.group_id, title: d.title, topic: AC_TOPICS[d.topic], closed: !!d.closed, done: prog.filter(p => p.daily_id === d.id && (p.status === 'done' || p.status === 'late')).length, members: learners.filter(u => u.group_id === d.group_id).length })),
  };
}

// ---------- API آکادمی ----------
async function academyApi(env, db, me, admin, path, body) {
  if (!path.startsWith('ac/')) return null;
  const now = acNow(env);
  await acSeed(db, now);
  const cfg = await acCfg(db);
  const p = path.slice(3);
  try {
    if (p === 'home') return json(await acHome(db, cfg, me, now));
    if (p === 'lesson') {
      const id = str(body.id, 60);
      if (!okId(id)) return err('شناسه نامعتبر');
      const l = await db.prepare('SELECT * FROM ac_lessons WHERE id = ?').bind(id).first();
      if (!l || !(await canSee(db, me, id))) return err('این درس در دسترس شما نیست.', 404);
      const tried = await db.prepare('SELECT answers, score, total FROM ac_attempts WHERE user_id = ? AND lesson_id = ? AND first = 1').bind(me.id, id).first();
      return json({ lesson: lessonOut(l, admin || !!tried), attempt: tried ? { answers: parseJ(tried.answers, []), score: tried.score, total: tried.total } : null });
    }
    if (p === 'view') {
      const did = str(body.daily_id, 60); if (!okId(did)) return err('شناسه نامعتبر');
      const d = await db.prepare('SELECT * FROM ac_daily WHERE id = ?').bind(did).first();
      if (!d || d.group_id !== await groupOf(db, me.id)) return err('درس پیدا نشد', 404);
      await db.prepare("INSERT INTO ac_progress (user_id,daily_id,lesson_id,date,viewed_at,status) VALUES (?,?,?,?,?,'viewed') ON CONFLICT(user_id,daily_id) DO UPDATE SET viewed_at = COALESCE(ac_progress.viewed_at, excluded.viewed_at)").bind(me.id, did, d.lesson_id, d.date, now).run();
      return json({ ok: true });
    }
    if (p === 'quiz') return json(await acQuiz(db, cfg, me, body, now));
    if (p === 'archive') {
      const g = await groupOf(db, me.id);
      const rows = (await db.prepare("SELECT d.id AS daily_id, d.date, l.id, l.title, l.topic, l.source_name, p.status, p.score, p.total FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id LEFT JOIN ac_progress p ON p.daily_id = d.id AND p.user_id = ? WHERE d.group_id = ? ORDER BY d.date DESC LIMIT 120").bind(me.id, g).all()).results;
      return json({ items: rows.map(r => ({ ...r, topicName: AC_TOPICS[r.topic] })) });
    }
    if (p === 'profile') {
      const uid = admin && okId(body.user) ? str(body.user, 40) : me.id; // کارمند فقط پروفایل خودش
      return json(await acProfile(db, cfg, uid, now));
    }
    if (p === 'notifs') {
      if (body.read === 'all') await db.prepare('UPDATE ac_notifs SET read_at = ? WHERE user_id = ? AND read_at IS NULL').bind(now, me.id).run();
      const rows = (await db.prepare('SELECT id, kind, title, body, created_at, read_at FROM ac_notifs WHERE user_id = ? ORDER BY created_at DESC LIMIT 40').bind(me.id).all()).results;
      return json({ items: rows });
    }
    if (p === 'push') { // برای سرویس اعلان گوشی: اعلان‌های تحویل‌نشده ۲۴ ساعت اخیر، هر کدام فقط یک‌بار
      const rows = (await db.prepare('SELECT id, kind, title, body, created_at FROM ac_notifs WHERE user_id = ? AND pushed_at IS NULL AND created_at > ? ORDER BY created_at LIMIT 10').bind(me.id, now - 864e5).all()).results;
      if (rows.length) await db.batch(rows.map(r => db.prepare('UPDATE ac_notifs SET pushed_at = ? WHERE id = ? AND pushed_at IS NULL').bind(now, r.id)));
      return json({ items: rows });
    }
    if (p === 'coach') return json(await acCoach(env, db, me, body, now));

    // ----- فقط مدیر -----
    if (!admin) return err('این بخش فقط برای مدیر است.', 403);
    if (p === 'admin/overview') return json(await acOverview(db, cfg, body, now));
    if (p === 'admin/state') {
      const [lessons, sources, groups, members, holidays, jobs, users] = await Promise.all([
        db.prepare('SELECT l.id, l.topic, l.title, l.status, l.origin, l.source_name, l.source_url, l.source_date, l.created_at, l.model, l.edited, (SELECT MAX(date) FROM ac_daily d WHERE d.lesson_id = l.id) AS last_pub, (SELECT COUNT(*) FROM ac_daily d WHERE d.lesson_id = l.id) AS pubs FROM ac_lessons l ORDER BY l.created_at DESC LIMIT 300').all(),
        db.prepare('SELECT * FROM ac_sources ORDER BY rowid').all(), acGroups(db),
        db.prepare('SELECT * FROM ac_members').all(), db.prepare('SELECT * FROM ac_holidays ORDER BY date DESC LIMIT 100').all(),
        db.prepare('SELECT * FROM ac_jobs ORDER BY updated_at DESC LIMIT 15').all(),
        db.prepare("SELECT id, name, role, active FROM users ORDER BY created_at").all(),
      ]);
      const lt = await db.prepare("SELECT v FROM meta WHERE k = 'ac_last_tick'").first();
      return json({ cfg, topics: AC_TOPICS, lessons: lessons.results.map(l => ({ ...l, topicName: AC_TOPICS[l.topic] })), sources: sources.results, groups, members: members.results, holidays: holidays.results, jobs: jobs.results, users: users.results, lastTick: lt ? Number(lt.v) : null, ai: !!(env.AI && env.AI.run), now });
    }
    if (p === 'admin/cfg') {
      const c = cleanCfg(body, cfg);
      await db.prepare("INSERT INTO meta (k,v) VALUES ('ac_cfg', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify(c)).run();
      await acLog(db, 'info', 'admin', 'تنظیمات آکادمی تغییر کرد' + (c.paused !== cfg.paused ? (c.paused ? ' (موتور تولید متوقف شد)' : ' (موتور تولید فعال شد)') : ''), me.id, now);
      return json({ ok: true, cfg: c });
    }
    if (p === 'admin/log') return json({ items: (await db.prepare('SELECT * FROM ac_log ORDER BY id DESC LIMIT 150').all()).results });
    if (p === 'admin/lesson') {
      const id = str(body.id, 60);
      if (!okId(id)) return err('شناسه نامعتبر');
      if (body.action === 'approve' || body.action === 'reject') {
        await db.prepare('UPDATE ac_lessons SET status = ?, reviewed_by = ?, reviewed_at = ?, note = ? WHERE id = ?').bind(body.action === 'approve' ? 'approved' : 'rejected', me.id, now, acClean(body.note, 300), id).run();
        await acLog(db, 'info', 'review', (body.action === 'approve' ? 'تأیید' : 'رد') + ' درس ' + id, me.id, now);
        return json({ ok: true });
      }
      if (body.action === 'delete') {
        if (await db.prepare('SELECT 1 FROM ac_daily WHERE lesson_id = ?').bind(id).first()) return err('این درس منتشر شده و سوابق کارکنان به آن وابسته است؛ به‌جای حذف، آن را «رد» کنید تا دوباره منتشر نشود.');
        await db.prepare('DELETE FROM ac_lessons WHERE id = ?').bind(id).run();
        await acLog(db, 'info', 'review', 'حذف درس ' + id, me.id, now);
        return json({ ok: true });
      }
      // ویرایش یا ساخت درس دستی
      const c = cleanLesson({ ...body, usable: true });
      if (c.err && !body.force) return err(c.err.replace('درس ناقص', 'درس کامل نیست') + '. (برای ذخیره درس کوتاه‌تر، «ذخیره با وجود هشدار» را بزنید.)');
      const L = c.lesson || { title: acClean(body.title, 90), summary: acClean(body.summary, 300), body: acClean(body.body, 9000), example: acClean(body.example, 2500), technique: acClean(body.technique, 2000), exercise: acClean(body.exercise, 1500), keypoints: (body.keypoints || []).map(k => acClean(k, 240)).filter(Boolean), quiz: body.quiz };
      const quiz = (Array.isArray(L.quiz) ? L.quiz : []).slice(0, 3);
      if (quiz.length !== 3 || quiz.some(q => !q || !q.q || !Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer <= 3))) return err('آزمون باید ۳ سؤال چهارگزینه‌ای با پاسخ درست داشته باشد.');
      const topic = AC_TOPICS[body.topic] ? body.topic : 'sales';
      const ex = await db.prepare('SELECT id FROM ac_lessons WHERE id = ?').bind(id).first();
      if (ex) await db.prepare('UPDATE ac_lessons SET topic=?, title=?, norm=?, summary=?, body=?, example=?, technique=?, exercise=?, keypoints=?, quiz=?, edited=1, reviewed_by=?, reviewed_at=? WHERE id=?')
        .bind(topic, L.title, normTitle(L.title), L.summary, L.body, L.example, L.technique, L.exercise, JSON.stringify(L.keypoints), JSON.stringify(quiz), me.id, now, id).run();
      else await db.prepare(`INSERT INTO ac_lessons (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,created_at,reviewed_by,reviewed_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'manual','approved',?,?,?)`)
        .bind(id, topic, L.title, normTitle(L.title), L.summary, L.body, L.example, L.technique, L.exercise, JSON.stringify(L.keypoints), JSON.stringify(quiz), acClean(body.source_name, 120), /^https?:\/\//.test(String(body.source_url || '')) ? str(body.source_url, 500) : '', acClean(body.source_title, 200), /^\d{4}-\d{2}-\d{2}$/.test(body.source_date) ? body.source_date : '', now, me.id, now).run();
      await acLog(db, 'info', 'review', (ex ? 'ویرایش' : 'ساخت دستی') + ' درس ' + id, me.id, now);
      return json({ ok: true });
    }
    if (p === 'admin/publish') {
      const lid = str(body.lesson_id, 60), gid = str(body.group, 40) || 'all';
      if (!okId(lid) || !okId(gid)) return err('شناسه نامعتبر');
      const l = await db.prepare("SELECT * FROM ac_lessons WHERE id = ?").bind(lid).first();
      if (!l || l.status === 'rejected') return err('درس پیدا نشد یا رد شده است.');
      const g = await db.prepare('SELECT * FROM ac_groups WHERE id = ?').bind(gid).first();
      if (!g) return err('گروه پیدا نشد.');
      const { date, hm } = tparts(now);
      if (hm >= cfg.times.deadline) return err('مهلت امروز تمام شده؛ انتشار دستی برای امروز ممکن نیست.');
      const ex = await db.prepare('SELECT * FROM ac_daily WHERE date = ? AND group_id = ?').bind(date, gid).first();
      if (ex) {
        if (!body.replace) return err('امروز برای این گروه درسی منتشر شده است. برای جایگزینی، «جایگزین درس امروز» را بزنید.', 409);
        if ((await db.prepare("SELECT COUNT(*) AS c FROM ac_progress WHERE daily_id = ? AND status IN ('done','late')").bind(ex.id).first()).c) return err('بعضی از کارکنان درس امروز را کامل کرده‌اند؛ جایگزینی ممکن نیست.', 409);
        await db.batch([db.prepare('DELETE FROM ac_progress WHERE daily_id = ?').bind(ex.id), db.prepare('DELETE FROM ac_daily WHERE id = ?').bind(ex.id), db.prepare("DELETE FROM ac_notifs WHERE id LIKE ?").bind('pub:' + ex.id + ':%')]);
      }
      if (l.status === 'draft') await db.prepare("UPDATE ac_lessons SET status = 'approved', reviewed_by = ?, reviewed_at = ? WHERE id = ?").bind(me.id, now, lid).run();
      const id = await publishFor(db, cfg, g, date, now, lid, true);
      await acLog(db, 'info', 'publish', 'انتشار دستی ' + lid + ' برای «' + g.name + '»', me.id, now);
      return json({ ok: !!id, id });
    }
    if (p === 'admin/source') {
      const id = str(body.id, 40);
      if (!okId(id)) return err('شناسه نامعتبر');
      if (body.delete) { await db.prepare('DELETE FROM ac_sources WHERE id = ?').bind(id).run(); return json({ ok: true }); }
      if (body.test) {
        const s = await db.prepare('SELECT * FROM ac_sources WHERE id = ?').bind(id).first(); if (!s) return err('منبع پیدا نشد');
        try { const t = await fetchText(s.url, 300000); const items = s.kind === 'html' ? parseListing(t, s.url, s.pattern) : parseFeed(t); return json({ ok: true, count: items.length, sample: items.slice(0, 5).map(i => ({ title: i.title, url: i.url, date: isoDate(i.date) })) }); }
        catch (e) { return json({ ok: false, error: String(e && e.message || e) }); }
      }
      let u; try { u = new URL(String(body.url || '')); } catch (e) { return err('آدرس منبع نامعتبر است.'); }
      if (u.protocol !== 'https:') return err('آدرس منبع باید با https شروع شود.');
      const kind = body.kind === 'html' ? 'html' : 'rss', pattern = str(body.pattern, 300);
      if (kind === 'html') { try { new RegExp(pattern); } catch (e) { return err('الگوی لینک مقاله نامعتبر است.'); } if (!pattern) return err('برای صفحه HTML، الگوی لینک مقاله لازم است.'); }
      await db.prepare('INSERT INTO ac_sources (id,name,url,kind,pattern,enabled) VALUES (?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, url=excluded.url, kind=excluded.kind, pattern=excluded.pattern, enabled=excluded.enabled')
        .bind(id, acClean(body.name, 100) || u.hostname, u.href, kind, pattern, body.enabled === false ? 0 : 1).run();
      await acLog(db, 'info', 'admin', 'منبع ذخیره شد: ' + u.hostname, me.id, now);
      return json({ ok: true });
    }
    if (p === 'admin/group') {
      const id = str(body.id, 40);
      if (!okId(id)) return err('شناسه نامعتبر');
      if (body.delete) {
        if (id === 'all') return err('گروه «همه کارکنان» حذف نمی‌شود.');
        await db.batch([db.prepare('DELETE FROM ac_groups WHERE id = ?').bind(id), db.prepare('DELETE FROM ac_members WHERE group_id = ?').bind(id)]);
        return json({ ok: true });
      }
      const topics = (Array.isArray(body.topics) ? body.topics : []).filter(t => AC_TOPICS[t]).join(',');
      const wd = (Array.isArray(body.workdays) ? body.workdays : []).map(Number).filter(x => x >= 0 && x <= 6);
      if (!wd.length) return err('دست‌کم یک روز کاری انتخاب کنید.');
      await db.prepare('INSERT INTO ac_groups (id,name,topics,workdays,active) VALUES (?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, topics=excluded.topics, workdays=excluded.workdays, active=excluded.active')
        .bind(id, acClean(body.name, 60) || id, topics, [...new Set(wd)].join(','), body.active === false ? 0 : 1).run();
      if (Array.isArray(body.members)) {
        const ms = body.members.filter(x => okId(x)).slice(0, 200);
        const st = [db.prepare('DELETE FROM ac_members WHERE group_id = ?').bind(id)];
        if (id !== 'all') ms.forEach(m => st.push(db.prepare('INSERT INTO ac_members (user_id, group_id) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET group_id = excluded.group_id').bind(m, id)));
        else ms.forEach(m => st.push(db.prepare('DELETE FROM ac_members WHERE user_id = ?').bind(m)));
        await db.batch(st);
      }
      await acLog(db, 'info', 'admin', 'گروه ذخیره شد: ' + id, me.id, now);
      return json({ ok: true });
    }
    if (p === 'admin/holiday') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(body.date)) return err('تاریخ نامعتبر');
      if (body.delete) await db.prepare('DELETE FROM ac_holidays WHERE date = ?').bind(body.date).run();
      else await db.prepare('INSERT INTO ac_holidays (date, note) VALUES (?,?) ON CONFLICT(date) DO UPDATE SET note = excluded.note').bind(body.date, acClean(body.note, 100)).run();
      return json({ ok: true });
    }
    if (p === 'admin/run') {
      // اجرای دستی: research (بررسی منابع)، generate (ساخت یک درس)، tick (اجرای زمان‌بندی همین الان)
      if (body.step === 'research') return json(await acResearch(env, db, now));
      if (body.step === 'generate') {
        try { const r = await acGenerate(env, db, cfg, now); if (r.id && r.status === 'draft') await notifyAdmins(db, 'draft:' + r.id, '📝 درس تازه منتظر تأیید شماست', '«' + r.title + '»', now); return json(r); }
        catch (e) { await acLog(db, 'error', 'generate', 'ساخت دستی ناموفق: ' + (e && e.message || e), me.id, now); return err('ساخت درس ناموفق بود: ' + (e && e.message || e), 502); }
      }
      if (body.step === 'tick') return json(await acTick(env, now, { skipGen: true }));
      return err('مرحله نامعتبر');
    }
    return err('مسیر نامعتبر', 404);
  } catch (e) {
    if (e && e.message && !/D1|SQL/i.test(e.message)) return err(e.message);
    throw e;
  }
}


export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (url.pathname.startsWith('/api/')) {
      // اگر Cron Trigger تعریف نشده باشد، زمان‌بندی آکادمی با همین درخواست‌ها جلو می‌رود
      if (env.DB && ctx && ctx.waitUntil) ctx.waitUntil(acMaybeTick(env).catch(() => {}));
      try { return await handleApi(req, env, url.pathname.slice(5)); }
      catch (e) { return err('خطای سرور: ' + (e && e.message || e), 500); }
    }
    return new Response(APP_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' } });
  },
  // Cron Trigger (پیشنهاد: هر ۱۵ دقیقه، */15 * * * *): انتشار ۸ صبح، یادآوری ۱۸ و ۲۱، پایان مهلت ۲۲، تولید درس
  async scheduled(event, env, ctx) {
    const now = typeof env.TEST_NOW === 'function' ? env.TEST_NOW() : (event && event.scheduledTime) || Date.now();
    try { await acTick(env, now); }
    catch (e) { if (env.DB) await acLog(env.DB, 'error', 'cron', 'اجرای زمان‌بندی ناموفق: ' + (e && e.message || e), '', now); throw e; }
  },
};

// پایان فایل — اگر این خط را در Cloudflare نمی‌بینید، کپی ناقص بوده است
