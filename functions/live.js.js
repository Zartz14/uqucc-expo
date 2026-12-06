import { jsLit } from '../server/lib.js';
/* /live.js: the saved data when there is some (written by the dashboard), the repo's data.js otherwise. Never cached, so edits show at once. */
export async function onRequestGet({ request, env }) {
  const H = { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  try {
    const d = env.EXPO && (await env.EXPO.get('data', 'json'));
    if (d && d.data) return new Response('window.EXPO_DATA = ' + jsLit(d.data) + ';\nwindow.EXPO_SERVER = ' + d.updated + ';\n', { headers: H });
  } catch (e) { /* fall through to the file */ }
  const r = await env.ASSETS.fetch(new Request(new URL('/data.js', request.url)));
  return new Response(r.body, { status: r.status, headers: H });
}
