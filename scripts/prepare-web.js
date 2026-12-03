const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const dest = path.join(root, 'www');
fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });
for (const item of ['index.html', 'manifest.webmanifest', 'sw.js', 'assets']) {
  fs.cpSync(path.join(root, item), path.join(dest, item), { recursive: true });
}
console.log('Prepared offline web app in www/');
