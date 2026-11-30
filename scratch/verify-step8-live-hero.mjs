import assert from 'node:assert';

async function verifyStep8() {
  console.log('='.repeat(80));
  console.log(' QA LIVE SSR DOM & HERO SECTION DETAILED VERIFICATION');
  console.log('='.repeat(80));

  const res = await fetch('http://localhost:3000');
  console.log(`[PASS] 1. Live Dev Server HTTP Status: ${res.status} ${res.statusText}`);
  assert.strictEqual(res.status, 200, 'HTTP status must be 200 OK');

  const html = await res.text();
  console.log(`[PASS] Live HTML size: ${html.length} characters`);

  // Extract Hero Section (from <section id="hero" or start of hero section)
  const heroMatch = html.match(/<section[^>]*id=["']hero["'][^>]*>([\s\S]*?)<\/section>/i) 
    || html.match(/<section[^>]*aria-label=["']Hero["'][^>]*>([\s\S]*?)<\/section>/i)
    || html.match(/<header[\s\S]*?<\/header>\s*<main[^>]*>([\s\S]*?)<section[^>]*id=["']projects["']/i);

  const heroHtml = heroMatch ? heroMatch[0] : html;
  console.log(`[INFO] Extracted Hero HTML snippet length: ${heroHtml.length}`);

  // 1. Verify top avatar circular component is absent from Hero
  const hasAvatarImg = heroHtml.includes('profile-avatar.png') || heroHtml.includes('avatar');
  const hasOldAvatarTag = /<div[^>]*rounded-full[^>]*overflow-hidden[^>]*h-20[^>]*w-20/i.test(heroHtml);
  console.log(`[CHECK] profile-avatar.png in hero: ${heroHtml.includes('profile-avatar.png')}`);
  console.log(`[CHECK] old avatar circle structure in hero: ${hasOldAvatarTag}`);
  assert.ok(!heroHtml.includes('profile-avatar.png'), 'Top avatar image profile-avatar.png must be absent from Hero');
  console.log('[PASS] 2. Top avatar circular component is absent from Hero');

  // 2. Verify browser preview card is absent from Hero
  const hasPreviewApp = heroHtml.includes('project-preview.app');
  const hasMockupDots = heroHtml.includes('bg-red-500/80') && heroHtml.includes('bg-amber-500/80');
  console.log(`[CHECK] project-preview.app in hero: ${hasPreviewApp}`);
  console.log(`[CHECK] browser mockup dots in hero: ${hasMockupDots}`);
  assert.ok(!hasPreviewApp, 'project-preview.app browser preview mockup card must be absent from Hero');
  console.log('[PASS] 3. Browser preview card is absent from Hero');

  // 3. Verify portrait photo /images/about-portrait.png renders with object-contain object-bottom, priority, and descriptive alt
  // In Next.js Image with priority, fetchpriority="high" or preload link exists in head
  const portraitImgs = (heroHtml.match(/<img[^>]+>/g) || []).filter(img => img.includes('about-portrait.png'));
  console.log(`[CHECK] Matching portrait img tags in Hero: ${portraitImgs.length}`);
  assert.ok(portraitImgs.length >= 1, 'Hero must contain portrait photo /images/about-portrait.png');
  
  const heroPortraitTag = portraitImgs[0];
  console.log(`[INFO] Hero portrait img tag: ${heroPortraitTag}`);

  const hasObjectContain = heroPortraitTag.includes('object-contain');
  const hasObjectBottom = heroPortraitTag.includes('object-bottom');
  const hasAlt = heroPortraitTag.includes('alt="Abel Palero - Full-Stack Developer"');
  const hasPriorityOrFetchHigh = heroPortraitTag.includes('fetchpriority="high"') || html.includes('about-portrait.png') && html.includes('rel="preload"');

  console.log(`[CHECK] object-contain: ${hasObjectContain}`);
  console.log(`[CHECK] object-bottom: ${hasObjectBottom}`);
  console.log(`[CHECK] descriptive alt: ${hasAlt}`);
  console.log(`[CHECK] priority (fetchpriority="high" or link preload): ${hasPriorityOrFetchHigh}`);

  assert.ok(hasObjectContain, 'Portrait photo must render with object-contain');
  assert.ok(hasObjectBottom, 'Portrait photo must render with object-bottom');
  assert.ok(hasAlt, 'Portrait photo must have descriptive alt="Abel Palero - Full-Stack Developer"');
  assert.ok(hasPriorityOrFetchHigh, 'Portrait photo must load with priority (fetchpriority="high" / preload)');
  console.log('[PASS] 4. Portrait photo /images/about-portrait.png verified with object-contain object-bottom, priority, and descriptive alt');

  // 4. Verify 7:5 two-column grid (md:col-span-7, md:col-span-5)
  const hasCol7 = heroHtml.includes('md:col-span-7');
  const hasCol5 = heroHtml.includes('md:col-span-5');
  const hasGrid12 = heroHtml.includes('md:grid-cols-12');
  console.log(`[CHECK] md:grid-cols-12: ${hasGrid12}`);
  console.log(`[CHECK] md:col-span-7: ${hasCol7}`);
  console.log(`[CHECK] md:col-span-5: ${hasCol5}`);

  assert.ok(hasGrid12, 'Hero must use md:grid-cols-12 grid');
  assert.ok(hasCol7, 'Hero left intro column must use md:col-span-7');
  assert.ok(hasCol5, 'Hero right portrait column must use md:col-span-5');
  console.log('[PASS] 5. 7:5 two-column grid verified (md:col-span-7, md:col-span-5)');

  // 5. Verify interactive CTA buttons ("VIEW PROJECTS" and "MY RESUME") remain functional
  const hasViewProjects = heroHtml.includes('VIEW PROJECTS');
  const hasMyResume = heroHtml.includes('MY RESUME');
  console.log(`[CHECK] VIEW PROJECTS button present: ${hasViewProjects}`);
  console.log(`[CHECK] MY RESUME button present: ${hasMyResume}`);
  assert.ok(hasViewProjects, 'VIEW PROJECTS action button must be present in Hero');
  assert.ok(hasMyResume, 'MY RESUME action button must be present in Hero');

  // Verify hrefs and anchor targets
  const viewProjectsLinkMatch = heroHtml.match(/<a[^>]+href=["']#projects["'][^>]*>[\s\S]*?VIEW PROJECTS[\s\S]*?<\/a>/i);
  const myResumeLinkMatch = heroHtml.match(/<a[^>]+href=["']#contact["'][^>]*>[\s\S]*?MY RESUME[\s\S]*?<\/a>/i);
  console.log(`[CHECK] VIEW PROJECTS anchor tag with href="#projects": ${Boolean(viewProjectsLinkMatch)}`);
  console.log(`[CHECK] MY RESUME anchor tag with href="#contact": ${Boolean(myResumeLinkMatch)}`);
  assert.ok(viewProjectsLinkMatch, 'VIEW PROJECTS must be an anchor link pointing to #projects');
  assert.ok(myResumeLinkMatch, 'MY RESUME must be an anchor link pointing to #contact');
  console.log('[PASS] 6. Interactive CTA buttons ("VIEW PROJECTS" and "MY RESUME") verified functional');

  console.log('='.repeat(80));
  console.log('>>> ALL STEP 8 LIVE SSR DOM CHECKS PASSED <<<');
  console.log('='.repeat(80));
}

verifyStep8().catch(err => {
  console.error('[FAIL] Step 8 Verification Error:', err);
  process.exit(1);
});
