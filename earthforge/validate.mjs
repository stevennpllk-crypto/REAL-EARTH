import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const requiredFiles = ['earthforge/index.html', 'earthforge/style.css', 'earthforge/engine.js'];
for (const file of requiredFiles) assert.ok(existsSync(file), `Missing required file: ${file}`);

const html = readFileSync('earthforge/index.html', 'utf8');
const js = readFileSync('earthforge/engine.js', 'utf8');
const css = readFileSync('earthforge/style.css', 'utf8');

const requiredIds = ['view', 'console', 'tree', 'properties', 'newScene', 'saveScene', 'addCube', 'addSphere', 'addCylinder', 'addLight'];
for (const id of requiredIds) {
  assert.ok(html.includes(`id="${id}"`), `HTML is missing element id: ${id}`);
  assert.ok(js.includes(`#${id}`), `Engine does not reference expected element: #${id}`);
}
assert.match(html, /type="module"[^>]+src="\.\/engine\.js"/, 'Engine module script is missing');
assert.match(js, /three@0\.161\.0/, 'Three.js version pin is missing');
assert.match(css, /@media\s*\(max-width:\s*760px\)/, 'Mobile responsive breakpoint is missing');
assert.match(html, /lang="ar"\s+dir="rtl"/, 'Arabic RTL document metadata is missing');

console.log('EarthForge static validation passed.');
console.log(`Validated ${requiredFiles.length} required files and ${requiredIds.length} UI bindings.`);
