import fs from "node:fs";
import path from "node:path";

const BASE_URL = "http://localhost:3000";

const TARGET_FILES = [
  "app/globals.css",
  "app/layout.tsx",
  "components/header/header.tsx",
  "components/header/theme-toggle.tsx",
  "components/hero/hero-section.tsx",
  "components/hero/connect-button.tsx",
  "components/hero/hero-portrait.tsx",
  "components/hero/hero-avatar.tsx",
  "components/hero/social-icon-button.tsx",
  "components/projects/project-card.tsx",
  "components/projects/case-study-dialog.tsx",
  "components/projects/tech-pill.tsx",
  "components/skills/skill-capsule.tsx",
  "components/skills/skill-card.tsx",
  "components/skills/skill-pill.tsx",
  "components/about/about-portrait.tsx",
  "components/about/narrative-pillar-card.tsx",
];

async function runVerification() {
  console.log("================================================================================");
  console.log("   QA TEST SUITE: CYAN PRIMARY REMEDIATION & STATE MATRIX VERIFICATION");
  console.log("================================================================================");

  let passedTests = 0;
  let failedTests = 0;

  function assert(condition, testName, details = "") {
    if (condition) {
      console.log(`  [PASS] ${testName}`);
      passedTests++;
    } else {
      console.error(`  [FAIL] ${testName}${details ? ` -> ${details}` : ""}`);
      failedTests++;
    }
  }

  // =========================================================================
  // SUITE 1: ZERO LEGACY TEAL TOKENS ACROSS ALL SOURCE CODE
  // =========================================================================
  console.log("\n--- SUITE 1: ZERO LEGACY TEAL TOKENS (#169B9B, #2DD4BF, rgba(22,155,155)) ---");

  function scanDir(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        if (file !== "node_modules" && file !== ".next" && file !== ".git") {
          scanDir(fullPath, fileList);
        }
      } else if (file.endsWith(".tsx") || file.endsWith(".ts") || file.endsWith(".css")) {
        fileList.push(fullPath);
      }
    }
    return fileList;
  }

  const allSourceFiles = [
    ...scanDir("app"),
    ...scanDir("components"),
    ...scanDir("lib"),
  ];

  let legacyTealHexOccurrences = 0;
  const legacyMatches = [];

  for (const filePath of allSourceFiles) {
    const content = fs.readFileSync(filePath, "utf-8");
    if (
      content.includes("#169B9B") ||
      content.includes("#2DD4BF") ||
      content.includes("rgba(22,155,155") ||
      content.includes("rgba(22, 155, 155")
    ) {
      legacyTealHexOccurrences++;
      legacyMatches.push(filePath);
    }
  }

  assert(
    legacyTealHexOccurrences === 0,
    "Zero remaining legacy Teal hexes (#169B9B, #2DD4BF, rgba(22,155,155)) in app/, components/, lib/",
    `Found legacy tokens in: ${legacyMatches.join(", ")}`
  );

  let strayTealClasses = 0;
  const strayTealMatches = [];
  const uiSourceFiles = [...scanDir("app"), ...scanDir("components")];
  for (const filePath of uiSourceFiles) {
    const content = fs.readFileSync(filePath, "utf-8");
    const match = content.match(/\b(bg|text|border|ring|hover:bg|hover:text|hover:border|dark:hover:border|dark:hover:text|dark:hover:bg|dark:bg|dark:text|dark:border|dark:ring)-teal-\d+/g);
    if (match) {
      strayTealClasses += match.length;
      strayTealMatches.push(`${filePath}: ${match.join(", ")}`);
    }
  }

  assert(
    strayTealClasses === 0,
    "Zero remaining stray teal-* Tailwind utility classes in app/ and components/",
    `Found: ${strayTealMatches.join("; ")}`
  );

  // =========================================================================
  // SUITE 2: APP/GLOBALS.CSS THEME TOKEN SPECIFICATION
  // =========================================================================
  console.log("\n--- SUITE 2: APP/GLOBALS.CSS THEME TOKEN SPECIFICATION ---");

  const globalsCss = fs.readFileSync(path.resolve("app/globals.css"), "utf-8");

  assert(
    globalsCss.includes("--primary: oklch(60.9% 0.126 221.723);"),
    ":root defines --primary as Cyan 600 oklch(60.9% 0.126 221.723)"
  );
  assert(
    globalsCss.includes("--primary-foreground: oklch(100% 0 0);"),
    ":root defines --primary-foreground as Pure White oklch(100% 0 0)"
  );
  assert(
    globalsCss.includes("--ring: oklch(60.9% 0.126 221.723);"),
    ":root defines --ring as Cyan 600 oklch(60.9% 0.126 221.723)"
  );

  assert(
    globalsCss.includes("--primary: oklch(78.9% 0.154 211.53);"),
    ".dark defines --primary as Cyan 400 oklch(78.9% 0.154 211.53)"
  );
  assert(
    globalsCss.includes("--primary-foreground: oklch(16.3% 0.021 261.7);"),
    ".dark defines --primary-foreground as Obsidian Slate oklch(16.3% 0.021 261.7)"
  );
  assert(
    globalsCss.includes("--ring: oklch(78.9% 0.154 211.53);"),
    ".dark defines --ring as Cyan 400 oklch(78.9% 0.154 211.53)"
  );

  // =========================================================================
  // SUITE 3: SOLID PRIMARY BUTTON DUAL-THEME STATE MATRIX
  // =========================================================================
  console.log("\n--- SUITE 3: SOLID PRIMARY BUTTON DUAL-THEME STATE MATRIX ---");

  const heroSectionContent = fs.readFileSync(path.resolve("components/hero/hero-section.tsx"), "utf-8");
  assert(
    heroSectionContent.includes("bg-[#0891B2]") &&
      heroSectionContent.includes("hover:bg-[#0E7490]") &&
      heroSectionContent.includes("active:bg-[#155E75]") &&
      heroSectionContent.includes("text-white") &&
      heroSectionContent.includes("dark:bg-[#22D3EE]") &&
      heroSectionContent.includes("dark:text-[#090E17]") &&
      heroSectionContent.includes("dark:hover:bg-[#06B6D4]") &&
      heroSectionContent.includes("dark:active:bg-[#0891B2]") &&
      heroSectionContent.includes("dark:active:text-white"),
    "hero-section.tsx View Projects CTA has full light + dark state matrix (#0891B2 / #22D3EE / #06B6D4 / #090E17)"
  );

  assert(
    heroSectionContent.includes("shadow-[0_4px_14px_0_rgba(8,145,178,0.32)]") &&
      heroSectionContent.includes("hover:shadow-[0_6px_18px_0_rgba(8,145,178,0.42)]") &&
      heroSectionContent.includes("dark:shadow-[0_4px_20px_0_rgba(34,211,238,0.35)]") &&
      heroSectionContent.includes("dark:hover:shadow-[0_6px_24px_0_rgba(34,211,238,0.45)]"),
    "hero-section.tsx View Projects CTA implements calibrated dual-mode shadows and glowing bloom"
  );

  const connectButtonContent = fs.readFileSync(path.resolve("components/hero/connect-button.tsx"), "utf-8");
  assert(
    connectButtonContent.includes("bg-[#0891B2]") &&
      connectButtonContent.includes("hover:bg-[#0E7490]") &&
      connectButtonContent.includes("dark:bg-[#22D3EE]") &&
      connectButtonContent.includes("dark:text-[#090E17]") &&
      connectButtonContent.includes("dark:hover:bg-[#06B6D4]") &&
      connectButtonContent.includes("dark:shadow-[0_4px_20px_0_rgba(34,211,238,0.35)]"),
    "connect-button.tsx Connect button implements full dual-mode solid CTA tokens and electric glow"
  );

  const caseStudyDialogContent = fs.readFileSync(path.resolve("components/projects/case-study-dialog.tsx"), "utf-8");
  assert(
    caseStudyDialogContent.includes("bg-[#0891B2]") &&
      caseStudyDialogContent.includes("dark:bg-[#22D3EE]") &&
      caseStudyDialogContent.includes("dark:text-[#090E17]") &&
      caseStudyDialogContent.includes("dark:hover:bg-[#06B6D4]") &&
      caseStudyDialogContent.includes("dark:shadow-[0_4px_20px_rgba(34,211,238,0.35)]"),
    "case-study-dialog.tsx Live Demo solid CTA button implements Cyan 400 dark mode and glow"
  );

  // =========================================================================
  // SUITE 4: OUTLINE BUTTON DUAL-THEME STATE MATRIX & AAA INVERSION
  // =========================================================================
  console.log("\n--- SUITE 4: OUTLINE BUTTON DUAL-THEME STATE MATRIX ---");

  assert(
    heroSectionContent.includes("border-2 border-[#0891B2]") &&
      heroSectionContent.includes("text-[#0891B2]") &&
      heroSectionContent.includes("dark:border-[#22D3EE]") &&
      heroSectionContent.includes("dark:text-[#22D3EE]") &&
      heroSectionContent.includes("dark:hover:bg-[#22D3EE]") &&
      heroSectionContent.includes("dark:hover:text-[#090E17]") &&
      heroSectionContent.includes("dark:hover:shadow-[0_6px_20px_0_rgba(34,211,238,0.35)]"),
    "hero-section.tsx Resume outline button implements AAA dark inversion with #090E17 text and glow"
  );

  const projectCardContent = fs.readFileSync(path.resolve("components/projects/project-card.tsx"), "utf-8");
  assert(
    projectCardContent.includes("border-2 border-[#0891B2]") &&
      projectCardContent.includes("dark:border-[#22D3EE]") &&
      projectCardContent.includes("dark:text-[#22D3EE]") &&
      projectCardContent.includes("dark:hover:bg-[#22D3EE]") &&
      projectCardContent.includes("dark:hover:text-[#090E17]") &&
      projectCardContent.includes("dark:hover:shadow-[0_6px_20px_0_rgba(34,211,238,0.35)]"),
    "project-card.tsx Case Study trigger button implements border-2 and AAA dark inverted hover fill"
  );

  // =========================================================================
  // SUITE 5: DARK MODE FOCUS-VISIBLE RING PARITY
  // =========================================================================
  console.log("\n--- SUITE 5: DARK MODE FOCUS-VISIBLE RING PARITY (dark:focus-visible:ring-[#22D3EE]) ---");

  assert(
    heroSectionContent.includes("dark:focus-visible:ring-[#22D3EE]"),
    "hero-section.tsx buttons have dark:focus-visible:ring-[#22D3EE]"
  );

  assert(
    connectButtonContent.includes("dark:focus-visible:ring-[#22D3EE]"),
    "connect-button.tsx has dark:focus-visible:ring-[#22D3EE]"
  );

  assert(
    caseStudyDialogContent.includes("dark:focus-visible:ring-[#22D3EE]"),
    "case-study-dialog.tsx has dark:focus-visible:ring-[#22D3EE]"
  );

  assert(
    projectCardContent.includes("dark:focus-visible:ring-[#22D3EE]"),
    "project-card.tsx has dark:focus-visible:ring-[#22D3EE]"
  );

  const headerContent = fs.readFileSync(path.resolve("components/header/header.tsx"), "utf-8");
  assert(
    headerContent.includes("dark:focus-visible:ring-[#22D3EE]"),
    "header.tsx has dark:focus-visible:ring-[#22D3EE]"
  );

  const themeToggleContent = fs.readFileSync(path.resolve("components/header/theme-toggle.tsx"), "utf-8");
  assert(
    themeToggleContent.includes("dark:focus-visible:ring-[#22D3EE]"),
    "theme-toggle.tsx has dark:focus-visible:ring-[#22D3EE]"
  );

  // =========================================================================
  // SUITE 6: LIVE DOM SSR VERIFICATION VIA HTTP GET
  // =========================================================================
  console.log("\n--- SUITE 6: LIVE DOM SSR AT HTTP://LOCALHOST:3000 ---");

  try {
    const res = await fetch(BASE_URL);
    assert(res.status === 200, `Live server returned HTTP ${res.status}`);

    const html = await res.text();

    assert(
      !html.includes("#169B9B") && !html.includes("#2DD4BF"),
      "Live SSR HTML contains zero occurrences of legacy Teal hexes (#169B9B, #2DD4BF)"
    );

    assert(
      html.includes("selection:bg-[#0891B2]/20") && html.includes("selection:text-[#0891B2]"),
      "Live SSR HTML body includes Cyan selection tokens"
    );

    assert(
      html.includes("bg-[#0891B2]") || html.includes("bg-\\[\\#0891B2\\]"),
      "Live SSR HTML includes Primary Cyan #0891B2 buttons/accents"
    );

    assert(
      html.includes("dark:border-[#22D3EE]") || html.includes("dark:border-\\[\\#22D3EE\\]"),
      "Live SSR HTML includes Dark Cyan #22D3EE tokens"
    );

    assert(
      html.includes("dark:bg-[#22D3EE]") || html.includes("dark:bg-\\[\\#22D3EE\\]"),
      "Live SSR HTML includes Dark Mode Cyan 400 solid button tokens (dark:bg-[#22D3EE])"
    );

    assert(
      html.includes("VIEW PROJECTS"),
      "Live SSR HTML renders 'VIEW PROJECTS' CTA"
    );

    assert(
      html.includes("MY RESUME"),
      "Live SSR HTML renders 'MY RESUME' CTA"
    );
  } catch (err) {
    assert(false, `Live SSR HTTP request failed: ${err.message}`);
  }

  // =========================================================================
  // SUMMARY
  // =========================================================================
  console.log("\n================================================================================");
  console.log(`   TOTAL TESTS: ${passedTests + failedTests} | PASSED: ${passedTests} | FAILED: ${failedTests}`);
  console.log("================================================================================");

  if (failedTests > 0) {
    process.exit(1);
  }
}

runVerification().catch((e) => {
  console.error("Verification execution error:", e);
  process.exit(1);
});
