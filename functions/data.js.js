import { jsLit } from '../server/lib.js';
/* /data.js is the saved data when there is some (written by the dashboard), the repo's data.js otherwise */
export async function onRequestGet({ request, env }) {
  const H = { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'public, max-age=20, must-revalidate', 'X-Content-Type-Options': 'nosniff' };
  try {
    const d = env.EXPO && (await env.EXPO.get('data', 'json'));
    if (d && d.data) return new Response('window.EXPO_DATA = ' + jsLit(d.data) + ';\nwindow.EXPO_SERVER = ' + d.updated + ';\n', { headers: H });
  } catch (e) { /* fall through to the file */ }
  return env.ASSETS.fetch(request);
}
