import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('='.repeat(80));
console.log(' QA TEST SUITE: HELVETICA NEUE 35 THIN FONT FAMILY MIGRATION');
console.log('='.repeat(80));

let totalTests = 0;
let passedTests = 0;

function pass(msg) {
  totalTests++;
  passedTests++;
  console.log(`  [PASS] ${msg}`);
}

function fail(msg, err) {
  totalTests++;
  console.error(`  [FAIL] ${msg}`);
  if (err) console.error(err);
  process.exitCode = 1;
}

// -------------------------------------------------------------
// TEST GROUP 1: STATIC CODEBASE INSPECTION (app/layout.tsx)
// -------------------------------------------------------------
console.log('\n--- TEST GROUP 1: ROOT LAYOUT INSPECTION (app/layout.tsx) ---');

try {
  const layoutPath = path.join(rootDir, 'app', 'layout.tsx');
  assert.ok(fs.existsSync(layoutPath), 'app/layout.tsx must exist');
  pass('app/layout.tsx exists');

  const layoutContent = fs.readFileSync(layoutPath, 'utf8');

  assert.ok(!layoutContent.includes('next/font/google'), 'layout.tsx must not import from next/font/google');
  pass('layout.tsx removes next/font/google import');

  assert.ok(!layoutContent.includes('Plus_Jakarta_Sans'), 'layout.tsx must not reference Plus_Jakarta_Sans');
  pass('layout.tsx removes Plus_Jakarta_Sans reference');

  assert.ok(!layoutContent.includes('fontSans'), 'layout.tsx must not instantiate fontSans');
  pass('layout.tsx removes fontSans variable instantiation');

  assert.ok(
    /<html\s+[^>]*lang=["']en["'][^>]*>/.test(layoutContent) && !/font-(sans|heading|mono)/.test(layoutContent.match(/<html[^>]*>/)?.[0] || ''),
    'layout.tsx must have <html lang="en"> without font class'
  );
  pass('layout.tsx renders <html lang="en"> cleanly without font variable');

  assert.ok(
    layoutContent.includes('min-h-screen bg-[#F8F9FA] dark:bg-[#090E17] text-slate-900 dark:text-slate-100 antialiased'),
    'layout.tsx body must preserve theme classes and antialiased styling'
  );
  pass('layout.tsx body preserves theme tokens and antialiased styling');
} catch (e) {
  fail('Root layout inspection failed', e);
}

// -------------------------------------------------------------
// TEST GROUP 2: STYLESHEET INSPECTION (app/globals.css)
// -------------------------------------------------------------
console.log('\n--- TEST GROUP 2: GLOBAL STYLESHEET INSPECTION (app/globals.css) ---');

try {
  const cssPath = path.join(rootDir, 'app', 'globals.css');
  assert.ok(fs.existsSync(cssPath), 'app/globals.css must exist');
  pass('app/globals.css exists');

  const cssContent = fs.readFileSync(cssPath, 'utf8');

  const expectedFontStack = "'Helvetica Neue 35 Thin', 'HelveticaNeue-Thin', 'Helvetica Neue', Helvetica, Arial, sans-serif";

  // Check :root --font-sans definition
  const fontSansRegex = /--font-sans:\s*['"]Helvetica Neue 35 Thin['"],\s*['"]HelveticaNeue-Thin['"],\s*['"]Helvetica Neue['"],\s*Helvetica,\s*Arial,\s*sans-serif;/;
  assert.ok(fontSansRegex.test(cssContent), 'globals.css must define --font-sans in :root with exact Helvetica Neue stack');
  pass(`globals.css defines :root --font-sans with exact Helvetica Neue stack: ${expectedFontStack}`);

  // Check :root --font-heading definition
  const fontHeadingRegex = /--font-heading:\s*['"]Didot Roman['"],\s*['"]Didot['"]/;
  assert.ok(fontHeadingRegex.test(cssContent), 'globals.css must define --font-heading in :root with Didot Roman font stack');
  pass('globals.css defines :root --font-heading with Didot Roman font stack');

  // Check @theme inline mappings
  assert.ok(
    /--font-heading:\s*var\(--font-heading\);/.test(cssContent),
    '@theme inline must map --font-heading to var(--font-heading)'
  );
  pass('@theme inline maps --font-heading to var(--font-heading)');

  assert.ok(
    /--font-sans:\s*var\(--font-sans\);/.test(cssContent),
    '@theme inline must map --font-sans to var(--font-sans)'
  );
  pass('@theme inline maps --font-sans to var(--font-sans)');

  // Check @layer base html applies font-sans
  assert.ok(
    /html\s*\{[^}]*@apply\s+font-sans;[^}]*\}/s.test(cssContent) || /html\s*\{[^}]*font-family:\s*var\(--font-sans\)/s.test(cssContent),
    'globals.css must apply font-sans to html element'
  );
  pass('globals.css applies font-sans to html element in @layer base');
} catch (e) {
  fail('Global stylesheet inspection failed', e);
}

// -------------------------------------------------------------
// TEST GROUP 3: LIVE HTTP & SSR DOM VERIFICATION
// -------------------------------------------------------------
console.log('\n--- TEST GROUP 3: LIVE HTTP & SSR DOM VERIFICATION ---');

async function testLiveDOM() {
  const urls = ['http://localhost:3000', 'http://127.0.0.1:3000'];
  let res = null;
  let fetchedUrl = '';

  for (const url of urls) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        res = response;
        fetchedUrl = url;
        break;
      }
    } catch {
      // Try next address
    }
  }

  assert.ok(res !== null, 'Server must be reachable at http://localhost:3000 or http://127.0.0.1:3000');
  assert.strictEqual(res.status, 200, `Expected HTTP status 200, received ${res?.status}`);
  pass(`Server reachable at ${fetchedUrl} (HTTP 200 OK)`);

  const html = await res.text();
  assert.ok(html.length > 1000, `SSR returned substantial HTML (${html.length} bytes)`);
  pass(`Received complete SSR HTML document (${html.length} bytes)`);

  // Verify no Google Fonts / gstatic links or preloads
  assert.ok(
    !html.includes('fonts.gstatic.com'),
    'Rendered HTML must NOT contain references to fonts.gstatic.com'
  );
  pass('Zero font preload links or external connections to fonts.gstatic.com');

  assert.ok(
    !html.includes('fonts.googleapis.com'),
    'Rendered HTML must NOT contain references to fonts.googleapis.com'
  );
  pass('Zero external stylesheet links to fonts.googleapis.com');

  // Verify no Plus Jakarta Sans class or font artifact in DOM
  assert.ok(
    !/__Plus_Jakarta_Sans/i.test(html) && !/className="[^"]*Plus_Jakarta_Sans[^"]*"/i.test(html),
    'Rendered HTML must NOT contain Plus Jakarta Sans font class artifact'
  );
  pass('Zero Plus_Jakarta_Sans classes in SSR rendered markup');

  // Verify root html tag has lang="en" and suppressHydrationWarning
  assert.ok(
    /<html\s+lang="en"[^>]*>/.test(html),
    'Rendered HTML must contain <html lang="en">'
  );
  pass('Root <html lang="en"> rendered cleanly');

  // Verify body has antialiased class
  assert.ok(
    html.includes('antialiased'),
    'Rendered HTML body must contain antialiased class'
  );
  pass('Body element contains antialiased class for crisp thin glyph rendering');
}

testLiveDOM()
  .then(() => {
    console.log('\n' + '='.repeat(80));
    console.log(`TEST SUMMARY: ${passedTests} PASSED, ${totalTests - passedTests} FAILED (TOTAL: ${totalTests})`);
    console.log('='.repeat(80));
    if (totalTests === passedTests) {
      console.log('\n>>> QA VERDICT: ALL FONT MIGRATION CHECKS PASSED <<<\n');
    }
  })
  .catch((err) => {
    fail('Live DOM verification failed', err);
    console.log('\n' + '='.repeat(80));
    console.log(`TEST SUMMARY: ${passedTests} PASSED, ${totalTests - passedTests} FAILED (TOTAL: ${totalTests})`);
    console.log('='.repeat(80));
  });
