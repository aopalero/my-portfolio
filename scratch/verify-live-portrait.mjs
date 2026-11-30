// Live DOM check for about-portrait
async function verifyLivePortrait() {
  try {
    const res = await fetch('http://localhost:3000');
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    const html = await res.text();
    
    // Find img tags
    const imgRegex = /<img[^>]+>/g;
    const allImgs = html.match(imgRegex) || [];
    const aboutPortraitImgs = allImgs.filter(tag => tag.includes('about-portrait'));

    console.log('--- LIVE PORTRAIT DOM INSPECTION ---');
    console.log(`Found ${aboutPortraitImgs.length} matching image tag(s):`);
    aboutPortraitImgs.forEach((tag, idx) => console.log(`[${idx + 1}] ${tag}`));

    if (aboutPortraitImgs.length === 0) {
      console.error('FAIL: No about portrait img tag found in live DOM.');
      process.exit(1);
    }

    const tag = aboutPortraitImgs[0];
    const checks = {
      hasObjectContain: tag.includes('object-contain'),
      hasObjectBottom: tag.includes('object-bottom'),
      hasProperSrc: tag.includes('about-portrait.png'),
      hasAltText: tag.includes('alt="Abel Palero - Full-Stack Developer"')
    };

    console.log('\nAssertion Results:');
    for (const [key, val] of Object.entries(checks)) {
      console.log(`  [${val ? 'PASS' : 'FAIL'}] ${key}: ${val}`);
      if (!val) {
        process.exit(1);
      }
    }

    console.log('\n>>> LIVE DOM PORTRAIT CHECK PASSED <<<');
  } catch (err) {
    console.error('Error verifying live portrait:', err.message);
    process.exit(1);
  }
}

verifyLivePortrait();
