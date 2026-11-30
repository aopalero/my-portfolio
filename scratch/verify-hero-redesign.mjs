import fs from "node:fs";
import path from "node:path";

async function runVerification() {
  console.log("================================================================================");
  console.log("   QA TEST SUITE: HERO SECTION REDESIGN (AVATAR REMOVAL & PORTRAIT INTEGRATION)");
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
  // 1. DATA MODEL & CONFIG CONTRACT (lib/profile-config.ts)
  // =========================================================================
  console.log("\n--- SUITE 1: DATA CONFIGURATION CONTRACT (lib/profile-config.ts) ---");
  const configPath = path.resolve("lib/profile-config.ts");
  assert(fs.existsSync(configPath), "lib/profile-config.ts exists");

  const configContent = fs.readFileSync(configPath, "utf-8");

  assert(
    configContent.includes("export interface HeroPortraitConfig"),
    "Exports HeroPortraitConfig interface"
  );
  assert(
    /portrait\?:\s*HeroPortraitConfig/.test(configContent) || /portrait\?:\s*PortraitConfig/.test(configContent),
    "ProfileConfig defines portrait?: HeroPortraitConfig"
  );
  assert(
    /portrait:\s*\{[\s\S]*?src:\s*["']\/images\/about-portrait\.png["']/.test(configContent),
    "profileConfig.portrait.src defaults to '/images/about-portrait.png'"
  );
  assert(
    /portrait:\s*\{[\s\S]*?alt:\s*["']Abel Palero - Full-Stack Developer["']/.test(configContent),
    "profileConfig.portrait.alt is descriptive"
  );
  assert(
    /portrait:\s*\{[\s\S]*?fallbackInitials:\s*["']AP["']/.test(configContent),
    "profileConfig.portrait.fallbackInitials equals 'AP'"
  );
  assert(
    configContent.includes("@deprecated") && configContent.includes("avatar"),
    "profileConfig marks avatar as @deprecated for backward compatibility"
  );
  assert(
    configContent.includes("@deprecated") && configContent.includes("projectPreview"),
    "profileConfig marks projectPreview as @deprecated for backward compatibility"
  );

  // =========================================================================
  // 2. HERO PORTRAIT COMPONENT (components/hero/hero-portrait.tsx)
  // =========================================================================
  console.log("\n--- SUITE 2: HERO PORTRAIT COMPONENT (components/hero/hero-portrait.tsx) ---");
  const portraitPath = path.resolve("components/hero/hero-portrait.tsx");
  assert(fs.existsSync(portraitPath), "components/hero/hero-portrait.tsx exists");

  const portraitContent = fs.readFileSync(portraitPath, "utf-8");
  assert(
    portraitContent.includes("export function HeroPortrait"),
    "Exports HeroPortrait component"
  );
  assert(
    portraitContent.includes("export interface HeroPortraitProps"),
    "Exports HeroPortraitProps interface"
  );
  assert(
    portraitContent.includes("/images/about-portrait.png"),
    "HeroPortrait sets default src to '/images/about-portrait.png'"
  );
  assert(
    portraitContent.includes("priority = true") || portraitContent.includes("priority"),
    "HeroPortrait enables priority image loading"
  );
  assert(
    portraitContent.includes("fill"),
    "HeroPortrait uses fill layout"
  );
  assert(
    portraitContent.includes("object-contain object-bottom"),
    "HeroPortrait uses object-contain object-bottom baseline anchoring"
  );
  assert(
    portraitContent.includes("group-hover:scale-[1.02]"),
    "HeroPortrait applies group-hover:scale-[1.02] subtle hover zoom"
  );
  assert(
    portraitContent.includes("h-[320px] sm:h-[350px] md:h-[380px]"),
    "HeroPortrait enforces responsive height scale (h-[320px] sm:h-[350px] md:h-[380px])"
  );
  assert(
    portraitContent.includes("role=\"img\""),
    "HeroPortrait fallback provides accessible role='img'"
  );
  assert(
    portraitContent.includes("fallbackInitials"),
    "HeroPortrait implements accessible monogram fallback"
  );

  // =========================================================================
  // 3. HERO SECTION COMPONENT (components/hero/hero-section.tsx)
  // =========================================================================
  console.log("\n--- SUITE 3: HERO SECTION ARCHITECTURE (components/hero/hero-section.tsx) ---");
  const sectionPath = path.resolve("components/hero/hero-section.tsx");
  assert(fs.existsSync(sectionPath), "components/hero/hero-section.tsx exists");

  const sectionContent = fs.readFileSync(sectionPath, "utf-8");

  // Avatar Elimination
  assert(
    !sectionContent.includes("<HeroAvatar"),
    "HeroAvatar component is eliminated from HeroSection render"
  );
  assert(
    !sectionContent.includes("import { HeroAvatar }"),
    "HeroAvatar import is eliminated from hero-section.tsx"
  );

  // Mockup Card Elimination
  assert(
    !sectionContent.includes("project-preview.app"),
    "Browser mockup 'project-preview.app' is eliminated from hero-section.tsx"
  );

  // HeroPortrait Integration
  assert(
    sectionContent.includes("<HeroPortrait"),
    "HeroSection renders <HeroPortrait>"
  );

  // Responsive 7:5 Grid Structure
  assert(
    sectionContent.includes("max-w-[800px] mx-auto"),
    "HeroSection maintains max-w-[800px] mx-auto column constraint"
  );
  assert(
    sectionContent.includes("md:col-span-7"),
    "HeroSection allocates 7 columns to Intro copy & CTAs on desktop"
  );
  assert(
    sectionContent.includes("md:col-span-5"),
    "HeroSection allocates 5 columns to Portrait photo on desktop"
  );
  assert(
    sectionContent.includes("gap-6 md:gap-8"),
    "HeroSection specifies gap-6 md:gap-8 inter-column spacing"
  );
  assert(
    sectionContent.includes("VIEW PROJECTS"),
    "HeroSection renders VIEW PROJECTS action button"
  );
  assert(
    sectionContent.includes("MY RESUME"),
    "HeroSection renders MY RESUME action button"
  );

  // Skeleton Zero-CLS Verification
  assert(
    !sectionContent.includes("size-32 sm:size-36 rounded-full"),
    "HeroSectionSkeleton removes top circular avatar skeleton"
  );
  assert(
    sectionContent.includes("HeroSectionSkeleton"),
    "HeroSection exports HeroSectionSkeleton"
  );
  assert(
    sectionContent.includes("role=\"status\"") && sectionContent.includes("aria-busy=\"true\""),
    "HeroSectionSkeleton provides proper ARIA status attributes"
  );

  // Barrel Export Verification
  const indexPath = path.resolve("components/hero/index.ts");
  assert(fs.existsSync(indexPath), "components/hero/index.ts exists");
  const indexContent = fs.readFileSync(indexPath, "utf-8");
  assert(indexContent.includes("export * from \"./hero-portrait\""), "index.ts exports hero-portrait");
  assert(indexContent.includes("export * from \"./hero-avatar\""), "index.ts preserves hero-avatar export (backward-compat)");

  // =========================================================================
  // 4. LIVE SSR HTML VERIFICATION (http://localhost:3000)
  // =========================================================================
  console.log("\n--- SUITE 4: LIVE SSR HTML VERIFICATION (http://localhost:3000) ---");
  try {
    const res = await fetch("http://localhost:3000");
    assert(res.status === 200, `Live dev server responded with HTTP 200 (status: ${res.status})`);

    const html = await res.text();

    // Verify Avatar Absent from Hero
    assert(
      !html.includes("/images/profile-avatar.png"),
      "Live DOM does NOT contain previous circular avatar image (/images/profile-avatar.png)"
    );

    // Verify Mockup Card Absent
    assert(
      !html.includes("project-preview.app"),
      "Live DOM does NOT contain previous mockup URL (project-preview.app)"
    );

    // Verify Hero Portrait Present
    assert(
      html.includes("about-portrait") || html.includes("/images/about-portrait.png"),
      "Live DOM contains portrait image reference (/images/about-portrait.png)"
    );
    assert(
      html.includes("Abel Palero - Full-Stack Developer"),
      "Live DOM contains portrait alt 'Abel Palero - Full-Stack Developer'"
    );

    // Verify 7:5 Grid Classes Present
    assert(
      html.includes("md:col-span-7"),
      "Live DOM contains md:col-span-7 (Left Column)"
    );
    assert(
      html.includes("md:col-span-5"),
      "Live DOM contains md:col-span-5 (Right Column)"
    );

    // Verify Action Buttons
    assert(
      html.includes("VIEW PROJECTS"),
      "Live DOM renders 'VIEW PROJECTS' button"
    );
    assert(
      html.includes("MY RESUME"),
      "Live DOM renders 'MY RESUME' button"
    );

    // Verify Headline
    assert(
      html.includes("Abel Palero"),
      "Live DOM renders primary headline 'Abel Palero'"
    );

  } catch (err) {
    assert(false, "Live HTTP verification succeeded", err.message);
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
