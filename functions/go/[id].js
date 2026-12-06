/* /go/<number>: short link printed in each project's QR. Sends the phone straight to the project's own link,
   or to the project card on this site when it has no link. Short URL = small, easy-to-scan QR. */
export async function onRequestGet({ params, request, env }) {
  const id = parseInt(params.id, 10);
  const home = new URL('/', request.url);
  const fallback = (n) => Response.redirect(new URL('/#p' + (n || ''), home).href, 302);
  if (!(id >= 1 && id <= 5000)) return Response.redirect(home.href, 302);
  try {
    const d = env.EXPO && (await env.EXPO.get('data', 'json'));
    let n = 0;
    for (const c of (d && d.data && d.data.camps) || []) for (const s of c.subs || []) for (const p of s.projects || []) {
      if (!p || !String(p.name || '').trim()) continue;
      if (++n === id) {
        let u = null; try { u = new URL(String(p.link || '')); } catch (e) { /* no link */ }
        if (u && (u.protocol === 'https:' || u.protocol === 'http:')) return Response.redirect(u.href, 302);
        return fallback(id);
      }
    }
  } catch (e) { /* fall back to the card */ }
  return fallback(id);
}
