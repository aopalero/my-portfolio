import assert from 'node:assert';

async function testLiveSSR() {
  console.log('Fetching http://localhost:3000 ...');
  const res = await fetch('http://localhost:3000');
  assert.strictEqual(res.status, 200, `Expected status 200, got ${res.status}`);
  const html = await res.text();

  const aboutStart = html.indexOf('id="about"');
  assert.ok(aboutStart !== -1, 'Live DOM must contain id="about"');
  const aboutEnd = html.indexOf('</section>', aboutStart);
  assert.ok(aboutEnd !== -1, 'Live DOM must contain closing </section> for about');
  const aboutSection = html.substring(aboutStart, aboutEnd);

  // 1. Grid structure
  assert.ok(aboutSection.includes('grid-cols-1 sm:grid-cols-12'), 'Must have grid-cols-1 sm:grid-cols-12');
  
  // Count sm:col-span-6 occurrences (should be 2: one for portrait, one for prose)
  const colMatches = aboutSection.match(/sm:col-span-6/g) || [];
  assert.strictEqual(colMatches.length, 2, `Expected 2 sm:col-span-6 columns, found ${colMatches.length}`);

  // 2. Portrait container dimensions
  assert.ok(aboutSection.includes('min-h-[320px] sm:min-h-[350px]'), 'Must include min-h-[320px] sm:min-h-[350px]');
  assert.ok(aboutSection.includes('w-full'), 'Must include w-full container');
  assert.ok(aboutSection.includes('object-contain object-bottom'), 'Must include object-contain object-bottom');
  assert.ok(!aboutSection.includes('rounded-2xl'), 'Must NOT have rounded-2xl in about section');

  // 3. Typography scale & styling
  const typoClass = 'text-sm sm:text-base leading-relaxed font-normal text-slate-900 dark:text-white';
  assert.ok(aboutSection.includes(typoClass), `Must include prose styling: ${typoClass}`);

  // 4. Zero bold spans or bold tags
  assert.ok(!aboutSection.includes('<strong>'), 'Must NOT have <strong> tags');
  assert.ok(!aboutSection.includes('<b>'), 'Must NOT have <b> tags');
  assert.ok(!/<span[^>]*font-(semibold|bold)[^>]*>/.test(aboutSection), 'Must NOT have font-semibold or font-bold span tags');
  assert.ok(!aboutSection.includes('font-semibold'), 'Must NOT have font-semibold in narrative');

  // 5. Zero card border
  assert.ok(!/border\s+border-border/.test(aboutSection), 'Must NOT have card border');
  assert.ok(!/bg-card/.test(aboutSection), 'Must NOT have bg-card styling');
  assert.ok(!aboutSection.includes('shadow-sm'), 'Must NOT have shadow-sm card elevation');

  // 6. Image source check
  assert.ok(/about-portrait\.png/.test(aboutSection), 'Must reference about-portrait.png');

  console.log('All Step 7 assertions PASSED successfully!');
}

testLiveSSR().catch(err => {
  console.error('Step 7 verification failed:', err);
  process.exit(1);
});
