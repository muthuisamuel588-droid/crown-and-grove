import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('branding/crown-and-grove');
const PNG = path.join(ROOT, 'export', 'png-transparent');

const logos = {
  LOGO_PRIMARY:   'crown-grove-primary-transparent-512x512.png',
  LOGO_DARK:      'crown-grove-dark-transparent-512x512.png',
  LOGO_MONO:      'crown-grove-mono-transparent-512x512.png',
  LOGO_WORDMARK:  'crown-grove-wordmark-transparent-1120x220.png',
  LOGO_LOCKUP_H:  'crown-grove-lockup-horizontal-transparent-1200x340.png',
  LOGO_LOCKUP_V:  'crown-grove-lockup-stacked-transparent-840x660.png',
};

let html = await fs.readFile(path.join(ROOT, 'canvas-editor.template.html'), 'utf8');

for (const [token, file] of Object.entries(logos)) {
  const buf = await fs.readFile(path.join(PNG, file));
  const uri = 'data:image/png;base64,' + buf.toString('base64');
  html = html.replace('__' + token + '__', uri);
  console.log(`Embedded ${file}  ${(buf.length / 1024).toFixed(1)} KB`);
}

const out = path.join(ROOT, 'export', 'canvas-editor.html');
await fs.writeFile(out, html);
console.log(`\nWrote ${out}  ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`);
