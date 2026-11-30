import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('='.repeat(80));
console.log(' QA DEEP VERIFICATION: LIVE SSR DOM & ASSET CHECK');
console.log('='.repeat(80));

async function run() {
  const res = await fetch('http://localhost:3000');
  console.log(`[PASS] HTTP Status: ${res.status} ${res.statusText}`);
  assert.strictEqual(res.status, 200, 'Must return 200 OK');

  const html = await res.text();
  console.log(`[PASS] SSR Body Length: ${html.length} bytes`);

  // 1. Zero Google Fonts preloads / links
  const hasGstatic = html.includes('fonts.gstatic.com');
  const hasGoogleapis = html.includes('fonts.googleapis.com');
  console.log(`[CHECK] fonts.gstatic.com present: ${hasGstatic}`);
  console.log(`[CHECK] fonts.googleapis.com present: ${hasGoogleapis}`);
  assert.ok(!hasGstatic, 'Must have zero references to fonts.gstatic.com');
  assert.ok(!hasGoogleapis, 'Must have zero references to fonts.googleapis.com');
  console.log('[PASS] Zero external Google Fonts preloads or links detected in rendered HTML');

  // 2. Root <html lang="en"> with no deprecated font class names
  const htmlTagMatch = html.match(/<html\s+([^>]+)>/i);
  assert.ok(htmlTagMatch, 'Must find <html> tag');
  const htmlTagAttrs = htmlTagMatch[1];
  console.log(`[CHECK] <html> tag attributes: ${htmlTagAttrs}`);
  assert.ok(/lang=["']en["']/.test(htmlTagAttrs), 'Must specify lang="en"');
  assert.ok(!/class=["'][^"']*fontSans/i.test(htmlTagAttrs), 'Must NOT contain fontSans class');
  assert.ok(!/class=["'][^"']*Plus_Jakarta_Sans/i.test(htmlTagAttrs), 'Must NOT contain Plus_Jakarta_Sans class');
  assert.ok(!htmlTagAttrs.includes('className'), 'Must NOT have className attribute on raw html tag');
  console.log('[PASS] Root <html lang="en"> verified with zero font class remnants');

  // 3. Body has antialiased utility class
  const bodyTagMatch = html.match(/<body\s+([^>]+)>/i);
  assert.ok(bodyTagMatch, 'Must find <body> tag');
  const bodyTagAttrs = bodyTagMatch[1];
  console.log(`[CHECK] <body> tag attributes: ${bodyTagAttrs}`);
  assert.ok(bodyTagAttrs.includes('antialiased'), '<body> tag must include "antialiased"');
  console.log('[PASS] Body element contains "antialiased" class for crisp thin glyph rendering');

  // 4. Primary sections render cleanly
  const sections = ['projects', 'skills', 'about'];
  for (const id of sections) {
    const hasSection = html.includes(`id="${id}"`) || html.includes(`id='${id}'`);
    assert.ok(hasSection, `DOM must render section id="${id}"`);
    console.log(`[PASS] Section "${id}" rendered cleanly in DOM`);
  }

  // 5. Verify Production CSS Chunks
  const chunksDir = path.join(rootDir, '.next', 'static', 'chunks');
  assert.ok(fs.existsSync(chunksDir), '.next/static/chunks directory must exist');
  const cssFiles = fs.readdirSync(chunksDir).filter(f => f.endsWith('.css'));
  assert.ok(cssFiles.length > 0, 'Production build must emit at least one CSS bundle');
  
  for (const file of cssFiles) {
    const cssPath = path.join(chunksDir, file);
    const css = fs.readFileSync(cssPath, 'utf8');
    assert.ok(css.includes('Helvetica Neue 35 Thin'), `${file} must contain 'Helvetica Neue 35 Thin'`);
    assert.ok(!css.includes('Plus_Jakarta_Sans'), `${file} must not contain 'Plus_Jakarta_Sans'`);
    console.log(`[PASS] Production CSS ${file} compiled with Helvetica Neue 35 Thin font stack and 0 Plus_Jakarta_Sans references`);
  }

  console.log('='.repeat(80));
  console.log('>>> DEEP LIVE SSR DOM & ASSET CHECK: ALL VERIFICATIONS PASSED <<<');
  console.log('='.repeat(80));
}

run().catch((e) => {
  console.error('[FAIL] Verification error:', e);
  process.exit(1);
});
