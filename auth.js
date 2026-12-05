/* Shared by admin.html and login.html (loaded in <head>, no inline scripts anywhere):
   1) applies the saved appearance (theme / density / motion) before first paint,
   2) window.API: tiny same-origin client for the backend (cookie session set by the server). */
(function () {
  'use strict';
  try {
    var d = document.documentElement, g = function (k, v) { return localStorage.getItem('expo.admin.' + k) || v; }, t = g('theme', 'system');
    if (t === 'system') t = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    d.setAttribute('data-theme', t); d.setAttribute('data-density', g('density', 'comfortable')); d.setAttribute('data-motion', g('motion', 'full'));
  } catch (e) { /* ignore */ }

  function req(method, path, body) {
    var o = { method: method, credentials: 'same-origin', headers: {}, cache: 'no-store' };
    if (method !== 'GET') { o.headers['X-Requested-With'] = 'expo'; o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body == null ? {} : body); }
    return fetch(path, o).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
        return { status: r.status, ok: r.ok, json: j };
      });
    }, function () { return Promise.reject({ net: true }); });
  }
  /* server mode or local mode? 404 / network error / non-JSON answer => no backend (plain static server) */
  function probe() {
    return req('GET', '/api/me').then(function (r) {
      if (r.status === 200 && r.json && r.json.user) return { mode: 'server', user: r.json.user };
      if (r.status === 401 && r.json) return { mode: 'server', user: null };
      return { mode: 'local' };
    }, function () { return { mode: 'local' }; });
  }
  function msg(r, fallback) { var j = r && r.json; return (j && (j.message || j.error)) || fallback || 'تعذّر إتمام العملية.'; }
  window.API = { req: req, probe: probe, msg: msg };
})();
