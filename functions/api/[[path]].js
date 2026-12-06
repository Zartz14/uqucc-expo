import { json, err, body, csrfOk, auth, newSession, endSession, setCookie, clearCookie, hashPw, safeEq, pwProblem, USER_RE, ip, rlCheck, rlFail, rlClear, logAdd, validate, rand } from '../../server/lib.js';

const ROLES = ['admin', 'editor'];
const fail = (e) => (e && e.status ? err(e.status, e.error, e.message) : err(500, 'server', 'خطأ في الخادم.'));
const pub = (u) => ({ username: u.username, role: u.role, disabled: !!u.disabled, created: u.created, lastLogin: u.lastLogin || 0 });
async function allUsers(env) {
  const out = []; let cursor;
  do { const l = await env.EXPO.list({ prefix: 'u:', cursor }); for (const k of l.keys) { const u = await env.EXPO.get(k.name, 'json'); if (u) out.push(u); } cursor = l.list_complete ? null : l.cursor; } while (cursor);
  return out;
}
const activeAdmins = (us) => us.filter((u) => u.role === 'admin' && !u.disabled).length;

export async function onRequest({ request, env, params }) {
  try {
    if (!env.EXPO) return err(503, 'config', 'التخزين غير مربوط.');
    if (!csrfOk(request)) return err(403, 'csrf', 'طلب غير مسموح.');
    const path = '/' + [].concat(params.path || []).join('/'), m = request.method;
    const me = await auth(env, request);

    if (path === '/me' && m === 'GET') return me ? json({ user: { username: me.username, role: me.role } }) : err(401, 'auth', 'غير مسجّل الدخول.');

    if (path === '/needs-setup' && m === 'GET') { if (await env.EXPO.get('setupdone')) return json({ setup: false }); const l = await env.EXPO.list({ prefix: 'u:', limit: 1 }); return json({ setup: l.keys.length === 0 }); }

    if (path === '/setup' && m === 'POST') {
      const b = await body(request), l = await env.EXPO.list({ prefix: 'u:', limit: 1 });
      if (l.keys.length || await env.EXPO.get('setupdone')) return err(409, 'done', 'تم الإعداد مسبقًا.');
      const key = 'setup:' + ip(request), wait = await rlCheck(env, key); if (wait) return err(429, 'rate', 'محاولات كثيرة.', { retryAfter: wait });
      if (!env.SETUP_TOKEN || !safeEq(String(b.token || ''), env.SETUP_TOKEN)) { await rlFail(env, key); return err(403, 'token', 'رمز الإعداد غير صحيح.'); }
      const name = String(b.username || '').toLowerCase(); if (!USER_RE.test(name)) return err(400, 'user', 'اسم المستخدم 3–32 حرفًا (a-z 0-9 . _ -).');
      const pp = pwProblem(b.password); if (pp) return err(400, 'pw', pp);
      const h = await hashPw(b.password);
      await env.EXPO.put('u:' + name, JSON.stringify({ username: name, role: 'admin', created: Date.now(), ...h }));
      await env.EXPO.put('setupdone', '1'); await logAdd(env, name, 'setup', 'first admin created');
      const tok = await newSession(env, name);
      return json({ user: { username: name, role: 'admin' } }, 200, { 'Set-Cookie': setCookie(tok) });
    }

    if (path === '/login' && m === 'POST') {
      const b = await body(request, 4096), name = String(b.username || '').toLowerCase(), key = ip(request) + ':' + name;
      const wait = await rlCheck(env, key); if (wait) return err(429, 'rate', 'محاولات كثيرة، حاول لاحقًا.', { retryAfter: wait });
      const u = USER_RE.test(name) ? await env.EXPO.get('u:' + name, 'json') : null;
      /* always burn one PBKDF2 so a missing user and a wrong password take the same time */
      const h = await hashPw(String(b.password || ''), u ? u.salt : 'AAAAAAAAAAAAAAAAAAAAAA');
      if (!u || u.disabled || !safeEq(h.hash, u.hash)) { await rlFail(env, key); return err(401, 'bad', 'اسم المستخدم أو كلمة المرور غير صحيحة.'); }
      await rlClear(env, key); u.lastLogin = Date.now(); await env.EXPO.put('u:' + name, JSON.stringify(u));
      await logAdd(env, name, 'login', '');
      return json({ user: { username: name, role: u.role } }, 200, { 'Set-Cookie': setCookie(await newSession(env, name)) });
    }

    if (path === '/logout' && m === 'POST') { await endSession(env, request); return json({ ok: true }, 200, { 'Set-Cookie': clearCookie() }); }

    if (path === '/data' && m === 'GET') {
      const d = await env.EXPO.get('data', 'json');
      return json(d ? { data: d.data, updated: d.updated, by: d.by } : { data: null, updated: 0, by: '' });
    }
    if (path === '/data' && m === 'PUT') {
      if (!me) return err(401, 'auth', 'سجّل الدخول أولًا.');
      const b = await body(request, 900 * 1024), cur = await env.EXPO.get('data', 'json');
      if (cur && b.base !== cur.updated) return err(409, 'conflict', 'عدّل شخص آخر البيانات قبلك.', { updated: cur.updated, by: cur.by });
      const v = validate(b.data); if (v.bad) return json({ error: 'invalid', message: 'بيانات غير صالحة.', details: v.bad }, 400);
      const rec = { data: v.data, updated: Date.now(), by: me.username };
      await env.EXPO.put('data', JSON.stringify(rec));
      await logAdd(env, me.username, 'save', v.data.camps.reduce((n, c) => n + c.subs.reduce((k, s) => k + s.projects.length, 0), 0) + ' projects');
      return json({ ok: true, updated: rec.updated, by: rec.by });
    }

    if (path === '/log' && m === 'GET') { if (!me) return err(401, 'auth', 'سجّل الدخول أولًا.'); return json({ log: (await env.EXPO.get('log', 'json')) || [] }); }

    if (path === '/password' && m === 'POST') {
      if (!me) return err(401, 'auth', 'سجّل الدخول أولًا.');
      const b = await body(request, 4096), u = await env.EXPO.get('u:' + me.username, 'json');
      const key = 'pw:' + me.username, wait = await rlCheck(env, key); if (wait) return err(429, 'rate', 'محاولات كثيرة.', { retryAfter: wait });
      const h = await hashPw(String(b.old || ''), u.salt);
      if (!safeEq(h.hash, u.hash)) { await rlFail(env, key); return err(401, 'bad', 'كلمة المرور الحالية غير صحيحة.'); }
      const pp = pwProblem(b.new); if (pp) return err(400, 'pw', pp);
      Object.assign(u, await hashPw(b.new)); await env.EXPO.put('u:' + me.username, JSON.stringify(u)); await rlClear(env, key);
      await logAdd(env, me.username, 'password', 'own password changed');
      return json({ ok: true });
    }

    /* user management: admins only */
    if (path === '/users' || path.startsWith('/users/')) {
      if (!me) return err(401, 'auth', 'سجّل الدخول أولًا.');
      if (me.role !== 'admin') return err(403, 'role', 'للمسؤولين فقط.');
      const target = path.startsWith('/users/') ? decodeURIComponent(path.slice(7)).toLowerCase() : '';
      if (path === '/users' && m === 'GET') return json({ users: (await allUsers(env)).map(pub).sort((a, b) => a.created - b.created) });
      if (path === '/users' && m === 'POST') {
        const b = await body(request, 4096), name = String(b.username || '').toLowerCase();
        if (!USER_RE.test(name)) return err(400, 'user', 'اسم المستخدم 3–32 حرفًا (a-z 0-9 . _ -).');
        if (ROLES.indexOf(b.role) < 0) return err(400, 'role', 'الدور غير صالح.');
        const pp = pwProblem(b.password); if (pp) return err(400, 'pw', pp);
        if (await env.EXPO.get('u:' + name)) return err(409, 'exists', 'اسم المستخدم موجود.');
        await env.EXPO.put('u:' + name, JSON.stringify({ username: name, role: b.role, created: Date.now(), ...(await hashPw(b.password)) }));
        await logAdd(env, me.username, 'user+', name + ' (' + b.role + ')');
        return json({ ok: true, user: { username: name, role: b.role } }, 201);
      }
      if (target && USER_RE.test(target)) {
        const u = await env.EXPO.get('u:' + target, 'json'); if (!u) return err(404, 'none', 'المستخدم غير موجود.');
        const users = await allUsers(env);
        if (m === 'PATCH') {
          const b = await body(request, 4096); const was = { role: u.role, disabled: !!u.disabled };
          if (b.role !== undefined) { if (ROLES.indexOf(b.role) < 0) return err(400, 'role', 'الدور غير صالح.'); u.role = b.role; }
          if (b.disabled !== undefined) u.disabled = !!b.disabled;
          if (b.password !== undefined) { const pp = pwProblem(b.password); if (pp) return err(400, 'pw', pp); Object.assign(u, await hashPw(b.password)); }
          const lose = was.role === 'admin' && !was.disabled && (u.role !== 'admin' || u.disabled);
          if (lose && activeAdmins(users) <= 1) return err(409, 'last', 'لا يمكن إزالة آخر مسؤول فعّال.');
          if (target === me.username && (u.disabled || u.role !== 'admin')) return err(409, 'self', 'لا يمكنك تعطيل نفسك أو تخفيض دورك.');
          await env.EXPO.put('u:' + target, JSON.stringify(u)); await logAdd(env, me.username, 'user~', target);
          return json({ ok: true, user: pub(u) });
        }
        if (m === 'DELETE') {
          if (target === me.username) return err(409, 'self', 'لا يمكنك حذف نفسك.');
          if (u.role === 'admin' && !u.disabled && activeAdmins(users) <= 1) return err(409, 'last', 'لا يمكن حذف آخر مسؤول فعّال.');
          await env.EXPO.delete('u:' + target); await logAdd(env, me.username, 'user-', target);
          return json({ ok: true });
        }
      }
    }
    return err(404, 'none', 'غير موجود.');
  } catch (e) { return fail(e); }
}
