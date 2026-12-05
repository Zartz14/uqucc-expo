/* Shared helpers for the Pages Functions: responses, headers, passwords, sessions, rate limits, validation.
   Storage is one KV namespace (binding EXPO): data, u:<name>, s:<hash>, rl:<key>, log. */
export const SEC = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Cache-Control': 'no-store',
};
export function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...SEC, ...extra } });
}
export const err = (status, error, message, extra = {}) => json({ error, message, ...extra }, status);

/* ───── encoding / crypto ───── */
const enc = new TextEncoder();
export const b64u = (buf) => { let s = ''; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
export const unb64u = (s) => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
export function rand(n = 32) { return b64u(crypto.getRandomValues(new Uint8Array(n))); }
export async function sha256(s) { return b64u(await crypto.subtle.digest('SHA-256', enc.encode(s))); }
export function safeEq(a, b) { a = String(a); b = String(b); let d = a.length ^ b.length; const n = Math.max(a.length, b.length); for (let i = 0; i < n; i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0); return d === 0; }
const ITER = 100000; /* the Workers runtime caps PBKDF2 at 100k iterations */
export async function hashPw(pw, salt) {
  salt = salt || rand(16);
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unb64u(salt), iterations: ITER }, key, 256);
  return { salt, hash: b64u(bits), iter: ITER };
}

/* ───── input rules ───── */
export const USER_RE = /^[a-z0-9_.-]{3,32}$/;
export function pwProblem(pw) {
  if (typeof pw !== 'string' || pw.length < 10) return 'كلمة المرور لازم تكون 10 أحرف على الأقل.';
  if (pw.length > 200) return 'كلمة المرور طويلة جدًا.';
  if (/^(.)\1+$/.test(pw) || /^(password|12345678|qwerty|admin)/i.test(pw)) return 'كلمة المرور ضعيفة جدًا.';
  return '';
}
export async function body(request, max = 512 * 1024) {
  const len = +request.headers.get('content-length') || 0;
  if (len > max) throw { status: 413, error: 'too_large', message: 'الحجم أكبر من المسموح.' };
  const ct = request.headers.get('content-type') || '';
  if (!ct.includes('application/json')) throw { status: 415, error: 'type', message: 'نوع المحتوى غير مدعوم.' };
  const txt = await request.text();
  if (txt.length > max) throw { status: 413, error: 'too_large', message: 'الحجم أكبر من المسموح.' };
  try { return JSON.parse(txt); } catch (e) { throw { status: 400, error: 'json', message: 'JSON غير صالح.' }; }
}

/* ───── CSRF: same-origin + custom header on every write ───── */
export function csrfOk(request) {
  if (request.method === 'GET' || request.method === 'HEAD') return true;
  if (request.headers.get('x-requested-with') !== 'expo') return false;
  const o = request.headers.get('origin'); if (!o) return true;
  try { return new URL(o).host === new URL(request.url).host; } catch (e) { return false; }
}

/* ───── sessions ───── */
const COOKIE = '__Host-expo';
const SESS_TTL = 8 * 3600;
export function cookieOf(request) { const m = (request.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + COOKIE + '=([^;]+)')); return m ? m[1] : ''; }
export const setCookie = (tok) => `${COOKIE}=${tok}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESS_TTL}`;
export const clearCookie = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
export async function newSession(env, username) {
  const tok = rand(32);
  await env.EXPO.put('s:' + await sha256(tok), JSON.stringify({ u: username, t: Date.now() }), { expirationTtl: SESS_TTL });
  return tok;
}
export async function auth(env, request) {
  const tok = cookieOf(request); if (!tok) return null;
  const s = await env.EXPO.get('s:' + await sha256(tok), 'json'); if (!s) return null;
  const u = await env.EXPO.get('u:' + s.u, 'json'); if (!u || u.disabled) return null;
  return { username: s.u, role: u.role, tok };
}
export async function endSession(env, request) { const tok = cookieOf(request); if (tok) await env.EXPO.delete('s:' + await sha256(tok)); }
export async function killUserSessions(env, username) { /* sessions are keyed by token hash; disabled/removed users fail auth() above, so no scan is needed */ }

/* ───── rate limit (per IP + name): 5 failures then 15 minutes ───── */
export const ip = (r) => r.headers.get('cf-connecting-ip') || 'x';
export async function rlCheck(env, key) { const v = await env.EXPO.get('rl:' + key, 'json'); return v && v.n >= 5 ? Math.max(1, Math.ceil((v.until - Date.now()) / 1000)) : 0; }
export async function rlFail(env, key) {
  const v = (await env.EXPO.get('rl:' + key, 'json')) || { n: 0 }; v.n++; if (v.n >= 5) v.until = Date.now() + 15 * 60 * 1000;
  await env.EXPO.put('rl:' + key, JSON.stringify(v), { expirationTtl: 15 * 60 });
}
export const rlClear = (env, key) => env.EXPO.delete('rl:' + key);

/* ───── audit log (last 100) ───── */
export async function logAdd(env, user, action, detail = '') {
  const l = (await env.EXPO.get('log', 'json')) || [];
  l.unshift({ t: Date.now(), user, action, detail: String(detail).slice(0, 200) }); l.length = Math.min(l.length, 100);
  await env.EXPO.put('log', JSON.stringify(l));
}

/* ───── data validation: whitelist every field, cap every length, only http(s) links ───── */
const S = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u2028\u2029]/g, '').trim().slice(0, n);
const KEYS = ['activity', 'sparkles', 'cursor', 'chart', 'briefcase', 'crosshair', 'key'];
const SAFE_PATH = /^(?:img\/[A-Za-z0-9_\-./]{1,120}|https:\/\/[^\s"'<>]{1,300})$/;
const ICON_RE = /^(?:[a-z0-9-]{1,30}|data:image\/(?:png|webp|svg\+xml);base64,[A-Za-z0-9+/=]{1,140000})$/;
export function url(v) { v = S(v, 300); if (!v) return ''; try { const u = new URL(v); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : ''; } catch (e) { return ''; } }
export function validate(d) {
  const bad = [];
  if (!d || typeof d !== 'object' || !Array.isArray(d.camps)) return { bad: ['البنية غير صحيحة'] };
  if (d.camps.length < 1 || d.camps.length > 12) bad.push('عدد المعسكرات 1 إلى 12');
  const ids = {}; let total = 0;
  const camps = (d.camps || []).slice(0, 12).map((c, ci) => {
    const id = S(c && c.id, 40).toLowerCase(); if (!/^[a-z0-9-]{1,40}$/.test(id)) bad.push('معرّف المعسكر ' + (ci + 1) + ' غير صالح'); if (ids[id]) bad.push('معرّف مكرر: ' + id); ids[id] = 1;
    const ranks = {};
    const subs = (Array.isArray(c.subs) ? c.subs : []).slice(0, 30).map((s) => ({
      name: S(s && s.name, 80) || 'عام', icon: KEYS.indexOf(s && s.icon) > -1 ? s.icon : 'sparkles', glyph: ICON_RE.test(String((s && s.glyph) || '')) ? String(s.glyph) : '',
      projects: (Array.isArray(s && s.projects) ? s.projects : []).slice(0, 300).map((p) => {
        total++; let w = parseInt(p && p.winner, 10) || 0; w = w >= 1 && w <= 3 ? w : 0; if (w) { if (ranks[w]) w = 0; else ranks[w] = 1; }
        const img = S(p && p.img, 300);
        return { name: S(p && p.name, 80), team: S(p && p.team, 80), link: url(p && p.link), desc: S(p && p.desc, 280), img: img && SAFE_PATH.test(img) ? img : '', winner: w, kind: p && p.kind === 'solo' ? 'solo' : 'team' };
      }).filter((p) => p.name),
    }));
    return { id, name: S(c.name, 60) || id, short: S(c.short, 24) || S(c.name, 24), theme: c.theme === 'tw' ? 'tw' : 'cc', glyph: ICON_RE.test(String(c.glyph || '')) ? String(c.glyph) : '', subs: subs.length ? subs : [{ name: 'عام', icon: 'sparkles', glyph: '', projects: [] }] };
  });
  if (total > 600) bad.push('عدد المشاريع كبير جدًا');
  const pl = d.partner || {};
  const out = {
    siteUrl: url(d.siteUrl), sample: !!d.sample, event: S(d.event, 100) || 'الحفل الختامي للمعسكرات',
    partner: { name: S(pl.name, 60), logo: SAFE_PATH.test(S(pl.logo, 200)) ? S(pl.logo, 200) : 'img/tuwaiq-club-white.png', logoLight: SAFE_PATH.test(S(pl.logoLight, 200)) ? S(pl.logoLight, 200) : 'img/tuwaiq-club-violet.png' },
    camps,
  };
  return bad.length ? { bad } : { data: out };
}
/* a JS literal that cannot break out of a <script> or a template */
export const jsLit = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
