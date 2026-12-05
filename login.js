(function () {
  'use strict';
  var API = window.API, $ = function (s) { return document.querySelector(s); };
  var setup = false, busy = false, tm = null, until = 0;
  var f = $('#f'), err = $('#err'), go = $('#go'), u = $('#u'), p = $('#p'), c2 = $('#c2'), tk = $('#tk');

  function setMode() {
    $('#tkw').hidden = !setup; $('#c2w').hidden = !setup; $('#hp').hidden = !setup;
    $('#kick').textContent = setup ? 'FIRST-TIME SETUP' : 'SIGN IN';
    $('#ttl').textContent = setup ? 'الإعداد الأول' : 'تسجيل الدخول';
    $('#sub').textContent = setup ? 'لا يوجد مستخدمون بعد. أنشئ حساب المدير الأول بالرمز السري (10 أحرف على الأقل لكلمة المرور).' : 'أدخل بيانات حسابك للدخول إلى لوحة الإدارة.';
    $('#path').textContent = setup ? 'expo --admin --setup' : 'expo --admin';
    go.textContent = setup ? 'إنشاء الحساب والدخول' : 'دخول';
    p.setAttribute('autocomplete', setup ? 'new-password' : 'current-password');
    document.title = (setup ? 'الإعداد الأول' : 'تسجيل الدخول') + ' · لوحة إدارة المعرض';
  }
  function show(m) { err.textContent = m || ''; }
  function tick() {
    var w = Math.ceil((until - Date.now()) / 1000);
    if (w > 0) { show('محاولات كثيرة. أعد المحاولة بعد ' + w + ' ثانية.'); go.disabled = true; tm = setTimeout(tick, 500); }
    else { go.disabled = false; if (tm) { tm = null; show(''); } }
  }
  function enter() { location.replace('admin.html'); }
  $('#eye').addEventListener('click', function () {
    var on = p.type === 'password'; p.type = on ? 'text' : 'password'; c2.type = p.type;
    this.setAttribute('aria-pressed', String(on)); this.textContent = on ? 'إخفاء' : 'إظهار'; this.setAttribute('aria-label', on ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور');
  });
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (busy || go.disabled) return;
    var name = u.value.trim().toLowerCase(), pw = p.value; show('');
    if (!name) { show('اسم المستخدم مطلوب.'); u.focus(); return; }
    if (setup) {
      if (!tk.value.trim()) { show('رمز الإعداد مطلوب.'); tk.focus(); return; }
      if (!/^[a-z0-9_.-]{3,32}$/.test(name)) { show('اسم المستخدم من 3 إلى 32 حرفًا: أحرف إنجليزية صغيرة وأرقام و . _ -'); u.focus(); return; }
      if (pw.length < 10) { show('كلمة المرور أقصر من 10 أحرف.'); p.focus(); return; }
      if (pw !== c2.value) { show('تأكيد كلمة المرور غير مطابق.'); c2.focus(); return; }
    } else if (!pw) { show('كلمة المرور مطلوبة.'); p.focus(); return; }
    busy = true; go.disabled = true;
    (setup ? API.req('POST', '/api/setup', { token: tk.value.trim(), username: name, password: pw }) : API.req('POST', '/api/login', { username: name, password: pw })).then(function (r) {
      busy = false; go.disabled = false;
      if (r.ok) { enter(); return; }
      if (r.status === 429) { until = Date.now() + ((r.json && r.json.retryAfter) || 30) * 1000; tick(); return; }
      if (r.status === 401) { show('اسم المستخدم أو كلمة المرور غير صحيحة.'); p.value = ''; p.focus(); return; }
      if (r.status === 403 && setup) { show('رمز الإعداد غير صحيح.'); tk.focus(); return; }
      if (r.status === 409) { show('تم الإعداد مسبقًا. حدّث الصفحة وسجّل الدخول.'); return; }
      show(API.msg(r));
    }, function () { busy = false; go.disabled = false; show('تعذّر الاتصال بالخادم. تحقق من الشبكة وأعد المحاولة.'); });
  });

  API.probe().then(function (pr) {
    if (pr.mode === 'local') { $('#local').hidden = false; go.disabled = true; u.disabled = p.disabled = true; show('لا يوجد خادم متاح.'); return; }
    if (pr.user) { enter(); return; }
    API.req('GET', '/api/needs-setup').then(function (r) { setup = !!(r.json && r.json.setup); setMode(); u.focus(); }, function () { setMode(); });
  });
  setMode();
})();
