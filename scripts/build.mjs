/* copies only the public site into dist/ (never server code, notes or node_modules) */
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
const FILES = ['index.html', 'admin.html', 'login.html', 'app.js', 'admin.js', 'auth.js', 'login.js', 'poster.js', 'qr.js', 'store.js', 'data.js', 'boot-skip.js', 'style.css', 'admin.css', 'login.css', 'favicon.svg', 'apple-touch-icon.png', 'og.png', 'robots.txt', '_headers', '404.html'];
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist');
for (const f of FILES) if (existsSync(f)) cpSync(f, 'dist/' + f);
for (const d of ['fonts', 'img']) cpSync(d, 'dist/' + d, { recursive: true });
console.log('dist ready');
/* the zone caches css/js for hours: stamp every local asset url with the build time so a deploy shows at once */
import { readFileSync, writeFileSync } from 'node:fs';
const v = Date.now().toString(36);
for (const h of ['index.html', 'admin.html', 'login.html']) {
  const p = 'dist/' + h; let s = readFileSync(p, 'utf8');
  s = s.replace(/((?:src|href)=")((?!live\.js)[\w-]+\.(?:js|css))(")/g, '$1$2?v=' + v + '$3');
  writeFileSync(p, s);
}
