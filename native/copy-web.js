// Copies the Field Notes web app (repo root) into www/ for the native build.
// The service worker and web manifest are left out: the native app does not use them.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), www = path.join(__dirname, 'www');
fs.rmSync(www, {recursive: true, force: true}); fs.mkdirSync(www);
for (const f of ['index.html', 'icon-192.png', 'icon-512.png']) fs.copyFileSync(path.join(root, f), path.join(www, f));
fs.mkdirSync(path.join(www, 'vendor'));
for (const f of fs.readdirSync(path.join(root, 'vendor'))) fs.copyFileSync(path.join(root, 'vendor', f), path.join(www, 'vendor', f));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const m = html.match(/const BUILD = '(\d+)'/); if (!m) throw new Error('BUILD not found in index.html');
fs.writeFileSync(path.join(__dirname, 'android', 'app', 'fn-version.properties'), 'fnBuild=' + parseInt(m[1], 10) + '\n');
console.log('copied web app into', www, '- build', m[1]);
