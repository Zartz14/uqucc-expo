/* copies only the public site into dist/ (never server code, notes or node_modules) */
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
const FILES = ['index.html', 'admin.html', 'login.html', 'app.js', 'admin.js', 'auth.js', 'login.js', 'poster.js', 'qr.js', 'store.js', 'data.js', 'boot-skip.js', 'style.css', 'admin.css', 'login.css', 'favicon.svg', 'apple-touch-icon.png', 'og.png', 'robots.txt', '_headers', '404.html'];
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist');
for (const f of FILES) if (existsSync(f)) cpSync(f, 'dist/' + f);
for (const d of ['fonts', 'img']) cpSync(d, 'dist/' + d, { recursive: true });
console.log('dist ready');
