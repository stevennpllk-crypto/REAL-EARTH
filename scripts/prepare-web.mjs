import { cp, mkdir, copyFile, access, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const web = join(root, 'www');
await mkdir(web, { recursive: true });
for (const file of ['index.html', 'app.js', 'styles.css', 'manifest.webmanifest', 'sw.js']) {
  await copyFile(join(root, file), join(web, file));
}
try {
  await access(join(root, 'app-config.js'), constants.R_OK);
  await copyFile(join(root, 'app-config.js'), join(web, 'app-config.js'));
} catch {
  await writeFile(join(web, 'app-config.js'), 'window.REAL_EARTH_CONFIG = window.REAL_EARTH_CONFIG || {};\n');
}
try { await cp(join(root, 'assets'), join(web, 'assets'), { recursive: true }); } catch {}
console.log('REAL EARTH web assets prepared in ./www');
