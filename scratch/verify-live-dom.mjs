import fs from "node:fs";

async function verifyLiveDom() {
  console.log("================================================================================");
  console.log("   QA TEST SUITE: LIVE DOM & REGRESSION VALIDATION");
  console.log("================================================================================");

  let failedTests = 0;
  let passedTests = 0;

  function assert(condition, testName, details = "") {
    if (condition) {
      console.log(`  [PASS] ${testName}`);
      passedTests++;
    } else {
      console.error(`  [FAIL] ${testName}${details ? ` -> ${details}` : ""}`);
      failedTests++;
    }
  }

  const res = await fetch("http://localhost:3000");
  assert(res.status === 200, "Live server responds with status 200");
  const html = await res.text();

  // Extract section #about
  const aboutIdx = html.indexOf('id="about"');
  assert(aboutIdx !== -1, "DOM contains section id='about'");
  const aboutEndIdx = html.indexOf('</section>', aboutIdx);
  const aboutHtml = html.substring(aboutIdx, aboutEndIdx + 10);

  // 1. Cardless verification
  assert(
    !aboutHtml.includes("bg-white dark:bg-[#0D1520]"),
    "Section #about DOES NOT contain card background 'bg-white dark:bg-[#0D1520]'"
  );
  assert(
    !aboutHtml.includes("border-slate-200") && !aboutHtml.includes("border-[#203247]"),
    "Section #about DOES NOT contain card border styling (border-slate-200 / border-[#203247])"
  );
  assert(
    !aboutHtml.includes("shadow-sm"),
    "Section #about DOES NOT contain card elevation shadow (shadow-sm)"
  );
  assert(
    aboutHtml.includes('class="w-full"'),
    "AboutCard renders as clean 'w-full' unboxed container"
  );

  // 2. Portrait container stroke verification
  // Find portrait container div
  const portraitMatch = aboutHtml.match(/<div[^>]*aspect-\[4\/5\][^>]*>/);
  assert(Boolean(portraitMatch), "Portrait container element found with aspect-[4/5]");
  if (portraitMatch) {
    const portraitTag = portraitMatch[0];
    console.log("  [INFO] Portrait Container Tag:", portraitTag);
    assert(
      !portraitTag.includes("border ") &&
      !portraitTag.includes("border-") &&
      !portraitTag.includes("border\t") &&
      !portraitTag.includes('class="border') &&
      !portraitTag.includes(' border"'),
      "Portrait container renders WITHOUT border stroke"
    );
    assert(
      portraitTag.includes("rounded-2xl"),
      "Portrait container maintains rounded-2xl curvature"
    );
    assert(
      portraitTag.includes("overflow-hidden"),
      "Portrait container has overflow-hidden for clean asset masking"
    );
  }

  // 3. Grid & Responsive layout
  assert(
    aboutHtml.includes("grid-cols-1 sm:grid-cols-12"),
    "About grid maintains 'grid-cols-1 sm:grid-cols-12'"
  );
  assert(
    aboutHtml.includes("sm:col-span-7"),
    "Prose column maintains 'sm:col-span-7'"
  );
  assert(
    aboutHtml.includes("sm:col-span-5"),
    "Portrait column maintains 'sm:col-span-5'"
  );
  assert(
    aboutHtml.includes("order-1 sm:order-2"),
    "Portrait column has mobile order-1 and desktop order-2"
  );
  assert(
    aboutHtml.includes("order-2 sm:order-1"),
    "Prose column has mobile order-2 and desktop order-1"
  );

  // 4. Bio Copy Formatting
  assert(
    aboutHtml.includes("I&#x27;m a") || aboutHtml.includes("I'm a") || aboutHtml.includes("I&apos;m a"),
    "Stanza 1 bio copy rendered"
  );
  assert(
    aboutHtml.includes("simple, reliable web applications"),
    "Stanza 1 bold emphasis 'simple, reliable web applications' rendered"
  );
  assert(
    aboutHtml.includes("modern technologies and AI-powered tools"),
    "Stanza 2 bold emphasis 'modern technologies and AI-powered tools' rendered"
  );

  // 5. Image element attributes
  assert(
    aboutHtml.includes('alt="Abel Palero - Full-Stack Developer"'),
    "Portrait image has correct accessibility alt text"
  );
  assert(
    aboutHtml.includes('about-portrait.png') || aboutHtml.includes('about-portrait'),
    "Portrait image src correctly references about-portrait"
  );

  // 6. Navigation Anchors & Section Regression
  assert(html.includes('href="#about"'), "Header navigation contains link href='#about'");
  assert(html.includes('href="#projects"'), "Header navigation contains link href='#projects'");
  assert(html.includes('href="#skills"'), "Header navigation contains link href='#skills'");
  assert(html.includes('id="projects"'), "Section id='projects' present and intact");
  assert(html.includes('id="skills"'), "Section id='skills' present and intact");
  assert(html.includes('id="hero"') || (html.includes('Abel Palero') && html.includes('Full-Stack Web Developer')), "Hero section present and intact");

  console.log("\n================================================================================");
  console.log(`   LIVE DOM VERIFICATION SUMMARY: ${failedTests === 0 ? "PASSED (100%)" : "FAILED"}`);
  console.log(`   Passed: ${passedTests} | Failed: ${failedTests} | Total: ${passedTests + failedTests}`);
  console.log("================================================================================");

  if (failedTests > 0) {
    process.exit(1);
  }
}

verifyLiveDom().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
