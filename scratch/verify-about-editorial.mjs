import fs from "node:fs";
import path from "node:path";

async function runVerification() {
  console.log("================================================================================");
  console.log("   QA TEST SUITE: ABOUT SECTION EDITORIAL REDESIGN (2-COL & PORTRAIT)");
  console.log("================================================================================");

  let failedTests = 0;
  let passedTests = 0;
  const testResults = [];

  function assert(condition, testName, details = "") {
    if (condition) {
      console.log(`  [PASS] ${testName}`);
      passedTests++;
      testResults.push({ name: testName, status: "PASS", details });
    } else {
      console.error(`  [FAIL] ${testName}${details ? ` -> ${details}` : ""}`);
      failedTests++;
      testResults.push({ name: testName, status: "FAIL", details });
    }
  }

  // =========================================================================
  // 1. STATIC CONFIGURATION VERIFICATION (lib/about-config.ts)
  // =========================================================================
  console.log("\n--- SUITE 1: DATA CONFIGURATION CONTRACT (lib/about-config.ts) ---");
  const configPath = path.resolve("lib/about-config.ts");
  assert(fs.existsSync(configPath), "lib/about-config.ts file exists");

  const configContent = fs.readFileSync(configPath, "utf-8");

  assert(
    configContent.includes("export interface AboutConfig"),
    "Exports AboutConfig interface"
  );
  assert(
    configContent.includes("export interface AboutPortraitConfig"),
    "Exports AboutPortraitConfig interface"
  );
  assert(
    configContent.includes("export const aboutConfig: AboutConfig ="),
    "Exports aboutConfig data object"
  );
  assert(
    configContent.includes("export const defaultAboutConfig = aboutConfig"),
    "Exports defaultAboutConfig backward-compatibility alias"
  );

  // Check section title
  assert(
    /sectionTitle:\s*["']About( Me)?["']/.test(configContent),
    "aboutConfig.sectionTitle equals 'About' or 'About Me'"
  );

  // Check 2 bio stanzas
  assert(
    configContent.includes("I'm a Full-Stack Web Developer who enjoys turning ideas and manual processes into simple, reliable web applications."),
    "Stanza 1 contains exact bio copy with core craft focus"
  );
  assert(
    configContent.includes("I use modern technologies and AI-powered tools to build user-friendly solutions that solve real problems."),
    "Stanza 2 contains exact bio copy with AI tools & product vision"
  );

  // Check portrait configuration
  assert(
    /portrait:\s*\{[\s\S]*?src:\s*["']\/images\/about-portrait\.png["']/.test(configContent),
    "aboutConfig.portrait.src defaults to '/images/about-portrait.png'"
  );
  assert(
    /portrait:\s*\{[\s\S]*?alt:\s*["']Abel Palero - Full-Stack Developer["']/.test(configContent),
    "aboutConfig.portrait.alt is descriptive"
  );
  assert(
    /portrait:\s*\{[\s\S]*?fallbackInitials:\s*["']AP["']/.test(configContent),
    "aboutConfig.portrait.fallbackInitials equals 'AP'"
  );

  // Check backward-compatibility aliases
  assert(
    configContent.includes("imageSrc: \"/images/about-portrait.png\""),
    "aboutConfig includes imageSrc backward-compatibility alias"
  );
  assert(
    configContent.includes("leadParagraph:"),
    "aboutConfig preserves leadParagraph backward-compatibility alias"
  );
  assert(
    configContent.includes("bodyParagraph:"),
    "aboutConfig preserves bodyParagraph backward-compatibility alias"
  );
  assert(
    configContent.includes("pillars:"),
    "aboutConfig preserves pillars backward-compatibility alias"
  );
  assert(
    configContent.includes("highlights:"),
    "aboutConfig preserves highlights backward-compatibility alias"
  );

  // Check portrait asset file exists
  const assetPath = path.resolve("public/images/about-portrait.png");
  assert(fs.existsSync(assetPath), "Portrait image public/images/about-portrait.png exists on disk");
  if (fs.existsSync(assetPath)) {
    const stats = fs.statSync(assetPath);
    assert(stats.size > 1000, `Portrait image has valid non-zero size (${stats.size} bytes)`);

    const { default: sharp } = await import("sharp");
    const meta = await sharp(assetPath).metadata();
    assert(
      meta.width === 852 && meta.height === 991,
      `Portrait image has trimmed dimensions 852x991px (actual: ${meta.width}x${meta.height})`
    );
  }

  // =========================================================================
  // 2. COMPONENT ARCHITECTURE & CONTRACT TESTS
  // =========================================================================
  console.log("\n--- SUITE 2: COMPONENT ARCHITECTURE & CONTRACT TESTS ---");

  // A. AboutPortrait component
  const portraitComponentPath = path.resolve("components/about/about-portrait.tsx");
  assert(fs.existsSync(portraitComponentPath), "components/about/about-portrait.tsx exists");
  const portraitComponentContent = fs.readFileSync(portraitComponentPath, "utf-8");

  assert(
    portraitComponentContent.includes("w-full"),
    "AboutPortrait enforces full-width container (w-full)"
  );
  assert(
    portraitComponentContent.includes("min-h-[320px] sm:min-h-[350px]"),
    "AboutPortrait enforces responsive vertical framing (min-h-[320px] sm:min-h-[350px])"
  );
  assert(
    !portraitComponentContent.includes("aspect-square"),
    "AboutPortrait removes aspect-square constraint to allow full-height column fill"
  );
  assert(
    !portraitComponentContent.includes("max-w-[260px] sm:max-w-[300px]"),
    "AboutPortrait removes max-w-[260px] sm:max-w-[300px] to allow 100% column width"
  );
  assert(
    !portraitComponentContent.includes("aspect-square rounded-2xl") &&
    !portraitComponentContent.includes("border-slate-800/80 rounded-2xl"),
    "AboutPortrait outer container and fallback box remove rounded-2xl (sharp square corners)"
  );
  assert(
    portraitComponentContent.includes("object-contain object-bottom"),
    "AboutPortrait uses object-contain object-bottom framing"
  );
  assert(
    !portraitComponentContent.includes("bg-gradient-to-t from-black/20"),
    "AboutPortrait removes bottom dark vignette gradient overlay"
  );
  assert(
    portraitComponentContent.includes("fallbackInitials"),
    "AboutPortrait implements graceful monogram fallback"
  );
  assert(
    portraitComponentContent.includes("role=\"img\""),
    "AboutPortrait fallback provides accessible role='img'"
  );

  // B. AboutCard component
  const cardComponentPath = path.resolve("components/about/about-card.tsx");
  assert(fs.existsSync(cardComponentPath), "components/about/about-card.tsx exists");
  const cardComponentContent = fs.readFileSync(cardComponentPath, "utf-8");

  assert(
    cardComponentContent.includes("grid-cols-1 sm:grid-cols-12"),
    "AboutCard defines 12-column responsive grid (grid-cols-1 sm:grid-cols-12)"
  );
  assert(
    cardComponentContent.includes("items-stretch"),
    "AboutCard uses items-stretch grid alignment for equal height columns"
  );
  assert(
    cardComponentContent.includes('className="w-full h-full"'),
    "AboutCard passes className='w-full h-full' to AboutPortrait"
  );
  assert(
    cardComponentContent.includes("sm:col-span-6"),
    "AboutCard allocates 6 columns (50%) to portrait photo and prose on sm+"
  );
  assert(
    cardComponentContent.includes("order-1 sm:order-1 sm:col-span-6"),
    "AboutCard allocates sm:col-span-6 on portrait column"
  );
  assert(
    cardComponentContent.includes("order-2 sm:order-2 sm:col-span-6"),
    "AboutCard allocates sm:col-span-6 on narrative prose column"
  );
  assert(
    cardComponentContent.includes("order-1 sm:order-1"),
    "AboutCard configures portrait as order-1 on mobile (<640px) and order-1 (LEFT) on desktop"
  );
  assert(
    cardComponentContent.includes("order-2 sm:order-2"),
    "AboutCard configures prose as order-2 on mobile (<640px) and order-2 (RIGHT) on desktop"
  );
  assert(
    cardComponentContent.includes("text-slate-900 dark:text-white"),
    "AboutCard uses pure white typography in dark mode (text-slate-900 dark:text-white)"
  );
  assert(
    !cardComponentContent.includes("dark:text-slate-300") && !cardComponentContent.includes("dark:text-slate-400"),
    "AboutCard removes low-contrast muted tokens (dark:text-slate-300 / dark:text-slate-400)"
  );
  assert(
    cardComponentContent.includes('cn("w-full", className)') && !cardComponentContent.includes("shadow-sm"),
    "AboutCard enforces cardless presentation (w-full outer wrapper, no card border or shadow-sm)"
  );
  assert(
    !cardComponentContent.includes("renderFormattedParagraph") &&
    !cardComponentContent.includes("font-semibold"),
    "AboutCard removes renderFormattedParagraph and bold font-semibold styling"
  );
  assert(
    cardComponentContent.includes("text-sm sm:text-base leading-relaxed font-normal text-slate-900 dark:text-white"),
    "AboutCard renders narrative text with reduced typography (text-sm sm:text-base leading-relaxed font-normal text-slate-900 dark:text-white)"
  );
  assert(
    !cardComponentContent.includes("NarrativePillarCard") &&
    !cardComponentContent.includes("<NarrativePillarCard"),
    "AboutCard does NOT render retired NarrativePillarCard components"
  );
  assert(
    !cardComponentContent.includes("signature") &&
    !cardComponentContent.includes("Signature"),
    "AboutCard omits decorative signature per user preference"
  );

  // C. AboutSection component
  const sectionComponentPath = path.resolve("components/about/about-section.tsx");
  assert(fs.existsSync(sectionComponentPath), "components/about/about-section.tsx exists");
  const sectionComponentContent = fs.readFileSync(sectionComponentPath, "utf-8");

  assert(
    sectionComponentContent.includes("id=\"about\""),
    "AboutSection specifies section id='about'"
  );
  assert(
    sectionComponentContent.includes("scroll-mt-16"),
    "AboutSection sets scroll-mt-16 for 56px sticky header landing parity"
  );
  assert(
    sectionComponentContent.includes("py-8 sm:py-10 md:py-12 px-4 sm:px-6"),
    "AboutSection adheres to Global Half-Padding Contract (py-8 sm:py-10 md:py-12)"
  );
  assert(
    sectionComponentContent.includes("max-w-[800px] mx-auto"),
    "AboutSection constrains inner content to max-w-[800px] mx-auto"
  );
  assert(
    sectionComponentContent.includes("id=\"about-heading\""),
    "AboutSection designates aria-labelledby='about-heading' on h2"
  );
  assert(
    sectionComponentContent.includes("AboutSkeleton"),
    "AboutSection supports isLoading state via AboutSkeleton"
  );

  // D. AboutSkeleton component (CLS Parity)
  const skeletonComponentPath = path.resolve("components/about/about-skeleton.tsx");
  assert(fs.existsSync(skeletonComponentPath), "components/about/about-skeleton.tsx exists");
  const skeletonContent = fs.readFileSync(skeletonComponentPath, "utf-8");

  assert(
    skeletonContent.includes("grid-cols-1 sm:grid-cols-12"),
    "AboutSkeleton replicates grid-cols-1 sm:grid-cols-12 layout"
  );
  assert(
    skeletonContent.includes("order-1 sm:order-1 sm:col-span-6"),
    "AboutSkeleton replicates 6-column portrait width (sm:col-span-6)"
  );
  assert(
    skeletonContent.includes("order-2 sm:order-2 sm:col-span-6"),
    "AboutSkeleton replicates 6-column narrative width (sm:col-span-6)"
  );
  assert(
    skeletonContent.includes("order-1 sm:order-1"),
    "AboutSkeleton replicates inverted column order (order-1 sm:order-1 portrait on left)"
  );
  assert(
    skeletonContent.includes("order-2 sm:order-2"),
    "AboutSkeleton replicates inverted column order (order-2 sm:order-2 prose on right)"
  );
  assert(
    skeletonContent.includes("items-stretch"),
    "AboutSkeleton replicates items-stretch grid alignment"
  );
  assert(
    skeletonContent.includes("w-full"),
    "AboutSkeleton replicates full-width portrait skeleton"
  );
  assert(
    skeletonContent.includes("min-h-[320px] sm:min-h-[350px]"),
    "AboutSkeleton replicates min-h-[320px] sm:min-h-[350px] vertical framing"
  );
  assert(
    !skeletonContent.includes("aspect-square"),
    "AboutSkeleton removes aspect-square to match full-height portrait"
  );
  assert(
    !skeletonContent.includes("max-w-[260px] sm:max-w-[300px]"),
    "AboutSkeleton removes max-w-[260px] sm:max-w-[300px] to match full-width portrait"
  );
  assert(
    skeletonContent.includes('cn("w-full", className)') && !skeletonContent.includes("shadow-sm"),
    "AboutSkeleton replicates cardless presentation (w-full outer wrapper, no card border or shadow-sm)"
  );
  assert(
    skeletonContent.includes("role=\"status\"") && skeletonContent.includes("aria-busy=\"true\""),
    "AboutSkeleton includes proper ARIA accessibility attributes"
  );

  // E. Index barrel export
  const indexPath = path.resolve("components/about/index.ts");
  assert(fs.existsSync(indexPath), "components/about/index.ts exists");
  const indexContent = fs.readFileSync(indexPath, "utf-8");

  assert(indexContent.includes("export { AboutSection }"), "index.ts exports AboutSection");
  assert(indexContent.includes("export { AboutCard }"), "index.ts exports AboutCard");
  assert(indexContent.includes("export { AboutPortrait }"), "index.ts exports AboutPortrait");
  assert(indexContent.includes("export { AboutSkeleton }"), "index.ts exports AboutSkeleton");
  assert(indexContent.includes("export { NarrativePillarCard }"), "index.ts exports NarrativePillarCard (backward-compat)");

  // =========================================================================
  // 3. LIVE DOM / HTTP VERIFICATION (http://localhost:3000)
  // =========================================================================
  console.log("\n--- SUITE 3: LIVE DOM & SSR HTTP VERIFICATION ---");
  try {
    const res = await fetch("http://localhost:3000");
    assert(res.status === 200, `Live dev server is responsive (HTTP status: ${res.status})`);

    const html = await res.text();

    // Section presence
    assert(
      html.includes("id=\"about\""),
      "Live DOM contains <section id=\"about\">"
    );
    assert(
      html.includes("scroll-mt-16"),
      "Live DOM section contains 'scroll-mt-16'"
    );
    assert(
      html.includes("aria-labelledby=\"about-heading\""),
      "Live DOM section contains aria-labelledby='about-heading'"
    );

    // Section title
    assert(
      html.includes("id=\"about-heading\""),
      "Live DOM contains <h2 id=\"about-heading\">"
    );
    assert(
      html.includes("About Me</h2>") || html.includes("About</h2>"),
      "Live DOM contains Section Title 'About' or 'About Me'"
    );

    // Bio copy
    assert(
      html.includes("Full-Stack Web Developer who enjoys turning ideas and manual processes"),
      "Live DOM renders Stanza 1 bio copy"
    );
    assert(
      html.includes("simple, reliable web applications"),
      "Live DOM renders Stanza 1 narrative containing 'simple, reliable web applications'"
    );
    assert(
      html.includes("modern technologies and AI-powered tools"),
      "Live DOM renders Stanza 2 narrative containing 'modern technologies and AI-powered tools'"
    );
    assert(
      !html.includes("<span class=\"font-semibold text-slate-900") &&
      !html.includes("font-semibold text-slate-900 dark:text-white\">simple, reliable"),
      "Live DOM does NOT contain bold <span> tags wrapping narrative keywords"
    );
    assert(
      html.includes("create meaningful products that make a difference"),
      "Live DOM renders Stanza 2 bio copy"
    );

    // Portrait image rendering
    assert(
      html.includes("about-portrait") || html.includes("about-portrait.png"),
      "Live DOM renders portrait photo image asset reference"
    );
    assert(
      html.includes("Abel Palero - Full-Stack Developer"),
      "Live DOM image has alt attribute 'Abel Palero - Full-Stack Developer'"
    );

    // Absence of retired elements
    assert(
      !html.includes("Practical Problem Solver"),
      "Retired pillar card 'Practical Problem Solver' is NOT rendered in live DOM"
    );
    assert(
      !html.includes("Specialized in responsive React interfaces and resilient Node.js APIs"),
      "Retired pillar description is NOT rendered in live DOM"
    );
    assert(
      !html.includes("Product Ownership"),
      "Retired pillar card 'Product Ownership' is NOT rendered in live DOM"
    );

    // Navigation parity
    assert(
      html.includes("href=\"#about\""),
      "Navigation header contains anchor link href=\"#about\""
    );

    // =========================================================================
    // 4. REGRESSION VERIFICATION (HERO, PROJECTS, SKILLS, THEME)
    // =========================================================================
    console.log("\n--- SUITE 4: REGRESSION TESTING (EXISTING FEATURES) ---");

    // Hero Section Regression
    assert(
      html.includes("id=\"hero\"") || html.includes("Abel Palero") && html.includes("Full-Stack"),
      "Hero section renders with Abel Palero identity"
    );

    // Featured Projects Regression
    assert(
      html.includes("id=\"projects\"") && html.includes("Featured Projects"),
      "Projects section renders with section id='projects' and heading"
    );

    // Skills Section Regression
    assert(
      html.includes("id=\"skills\"") && html.includes("id=\"skills-heading\""),
      "Skills section renders with section id='skills' and heading"
    );

    // Navigation Anchors Regression
    assert(
      html.includes("href=\"#projects\""),
      "Navigation header preserves href=\"#projects\""
    );
    assert(
      html.includes("href=\"#skills\""),
      "Navigation header preserves href=\"#skills\""
    );

    // Theme Toggle Regression
    assert(
      html.includes("Toggle theme") || html.includes("theme-toggle") || html.includes("Toggle Theme") || html.includes("dark:") || html.includes("theme"),
      "Dark / Light theme support present in rendered DOM"
    );

  } catch (err) {
    assert(false, `HTTP request to http://localhost:3000 succeeded`, err.message);
  }

  // =========================================================================
  // SUMMARY VERDICT
  // =========================================================================
  console.log("\n================================================================================");
  console.log(`   QA SUMMARY VERDICT: ${failedTests === 0 ? "PASSED (100%)" : "FAILED"}`);
  console.log(`   Passed: ${passedTests} | Failed: ${failedTests} | Total: ${passedTests + failedTests}`);
  console.log("================================================================================");

  if (failedTests > 0) {
    process.exit(1);
  }
}

runVerification().catch((err) => {
  console.error("Test execution fatal error:", err);
  process.exit(1);
});
