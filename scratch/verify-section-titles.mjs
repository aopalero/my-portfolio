/**
 * QA Verification Suite: Section Titles Update ("About Me" & "My Skills")
 * Validates:
 * 1. Static Configuration invariants in lib/about-config.ts and lib/skills-config.ts
 * 2. Component fallback strings, IDs, and ARIA labels in about-section.tsx and skills-section.tsx
 * 3. Navigation anchor links in header.tsx
 * 4. Live SSR/DOM output at http://localhost:3000
 * 5. Accessibility, styling, and regression invariants
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const BASE_URL = "http://localhost:3000";

async function runTestSuite() {
  console.log("==================================================================");
  console.log("   QA TEST SUITE: SECTION TITLE UPDATES & REGRESSION VERIFICATION");
  console.log("==================================================================");

  let passedTests = 0;
  let failedTests = 0;

  function assert(condition, testName, details = "") {
    if (condition) {
      console.log(`  [PASS] ${testName}`);
      passedTests++;
    } else {
      console.error(`  [FAIL] ${testName}`);
      if (details) console.error(`         -> ${details}`);
      failedTests++;
    }
  }

  // =========================================================================
  // 1. STATIC CONFIGURATION VERIFICATION
  // =========================================================================
  console.log("\n--- TEST GROUP 1: STATIC CONFIGURATION (lib/*-config.ts) ---");

  // 1.1 About Config
  const aboutConfigPath = path.resolve("lib/about-config.ts");
  assert(fs.existsSync(aboutConfigPath), "lib/about-config.ts exists");

  const aboutConfigContent = fs.readFileSync(aboutConfigPath, "utf-8");
  assert(
    aboutConfigContent.includes('sectionTitle: "About Me"'),
    "aboutConfig sets sectionTitle to 'About Me'"
  );
  assert(
    aboutConfigContent.includes("export const aboutConfig"),
    "aboutConfig is exported"
  );
  assert(
    aboutConfigContent.includes("export const defaultAboutConfig = aboutConfig"),
    "defaultAboutConfig alias is maintained for backwards compatibility"
  );

  // 1.2 Skills Config
  const skillsConfigPath = path.resolve("lib/skills-config.ts");
  assert(fs.existsSync(skillsConfigPath), "lib/skills-config.ts exists");

  const skillsConfigContent = fs.readFileSync(skillsConfigPath, "utf-8");
  assert(
    skillsConfigContent.includes('sectionTitle: "My Skills"'),
    "skillsConfig sets sectionTitle to 'My Skills'"
  );
  assert(
    skillsConfigContent.includes("export const skillsConfig"),
    "skillsConfig is exported"
  );
  assert(
    skillsConfigContent.includes("export const defaultSkillsConfig = skillsConfig"),
    "defaultSkillsConfig alias is maintained for backwards compatibility"
  );

  // =========================================================================
  // 2. COMPONENT FALLBACK & ACCESSIBILITY INVARIANTS
  // =========================================================================
  console.log("\n--- TEST GROUP 2: COMPONENT FALLBACKS & ARIA INVARIANTS ---");

  // 2.1 About Section Component
  const aboutSectionPath = path.resolve("components/about/about-section.tsx");
  assert(fs.existsSync(aboutSectionPath), "components/about/about-section.tsx exists");

  const aboutSectionContent = fs.readFileSync(aboutSectionPath, "utf-8");
  assert(
    aboutSectionContent.includes('title ?? config?.sectionTitle ?? "About Me"'),
    "AboutSection resolves title with fallback to 'About Me'"
  );
  assert(
    aboutSectionContent.includes('id="about"'),
    "AboutSection preserves root anchor id='about'"
  );
  assert(
    aboutSectionContent.includes('aria-labelledby="about-heading"'),
    "AboutSection preserves aria-labelledby='about-heading'"
  );
  assert(
    aboutSectionContent.includes('id="about-heading"'),
    "AboutSection h2 heading preserves id='about-heading'"
  );
  assert(
    aboutSectionContent.includes("{sectionTitle}"),
    "AboutSection heading binds dynamically to {sectionTitle}"
  );

  // 2.2 Skills Section Component
  const skillsSectionPath = path.resolve("components/skills/skills-section.tsx");
  assert(fs.existsSync(skillsSectionPath), "components/skills/skills-section.tsx exists");

  const skillsSectionContent = fs.readFileSync(skillsSectionPath, "utf-8");
  assert(
    skillsSectionContent.includes('title ?? config?.sectionTitle ?? "My Skills"'),
    "SkillsSection resolves title with fallback to 'My Skills'"
  );
  assert(
    skillsSectionContent.includes('id="skills"'),
    "SkillsSection preserves root anchor id='skills'"
  );
  assert(
    skillsSectionContent.includes('aria-labelledby="skills-heading"'),
    "SkillsSection preserves aria-labelledby='skills-heading'"
  );
  assert(
    skillsSectionContent.includes('id="skills-heading"'),
    "SkillsSection h2 heading preserves id='skills-heading'"
  );
  assert(
    skillsSectionContent.includes("{sectionTitle}"),
    "SkillsSection heading binds dynamically to {sectionTitle}"
  );

  // =========================================================================
  // 3. HEADER NAVIGATION ANCHOR INVARIANTS
  // =========================================================================
  console.log("\n--- TEST GROUP 3: HEADER NAVIGATION ANCHOR INVARIANTS ---");

  const headerPath = path.resolve("components/header/header.tsx");
  assert(fs.existsSync(headerPath), "components/header/header.tsx exists");

  const headerContent = fs.readFileSync(headerPath, "utf-8");
  assert(
    headerContent.includes('{ label: "Skills", href: "#skills" }'),
    "Header navItems contains href '#skills'"
  );
  assert(
    headerContent.includes('{ label: "About", href: "#about" }'),
    "Header navItems contains href '#about'"
  );
  assert(
    headerContent.includes("ThemeToggle"),
    "Header includes ThemeToggle component"
  );

  // =========================================================================
  // 4. LIVE HTTP & SSR DOM VERIFICATION (http://localhost:3000)
  // =========================================================================
  console.log("\n--- TEST GROUP 4: LIVE HTTP & SSR DOM VERIFICATION ---");

  let html = "";
  try {
    const res = await fetch(BASE_URL);
    assert(res.status === 200, `Live server reachable at ${BASE_URL} (HTTP ${res.status})`);
    html = await res.text();
    assert(html.length > 5000, `Received complete HTML document (${html.length} bytes)`);
  } catch (err) {
    assert(false, `Live server reachable at ${BASE_URL}`, err.message);
  }

  if (html) {
    // 4.1 Section Tags & Anchor IDs
    assert(
      html.includes('id="about"'),
      "Rendered DOM contains <section ... id='about'>"
    );
    assert(
      html.includes('id="skills"'),
      "Rendered DOM contains <section ... id='skills'>"
    );

    // 4.2 Heading Tags & Exact Title Text
    const aboutHeadingMatch = html.match(/<h2[^>]*id=["']about-heading["'][^>]*>(.*?)<\/h2>/s);
    assert(
      Boolean(aboutHeadingMatch),
      "Rendered DOM contains <h2 id='about-heading'>",
      aboutHeadingMatch ? undefined : "Heading element with id='about-heading' not found"
    );
    if (aboutHeadingMatch) {
      const text = aboutHeadingMatch[1].trim();
      assert(
        text === "About Me",
        `About heading text equals exact string "About Me" (received: "${text}")`
      );
    }

    const skillsHeadingMatch = html.match(/<h2[^>]*id=["']skills-heading["'][^>]*>(.*?)<\/h2>/s);
    assert(
      Boolean(skillsHeadingMatch),
      "Rendered DOM contains <h2 id='skills-heading'>",
      skillsHeadingMatch ? undefined : "Heading element with id='skills-heading' not found"
    );
    if (skillsHeadingMatch) {
      const text = skillsHeadingMatch[1].trim();
      assert(
        text === "My Skills",
        `Skills heading text equals exact string "My Skills" (received: "${text}")`
      );
    }

    // 4.3 ARIA Association Invariants
    assert(
      html.includes('aria-labelledby="about-heading"'),
      "Section id='about' has aria-labelledby='about-heading'"
    );
    assert(
      html.includes('aria-labelledby="skills-heading"'),
      "Section id='skills' has aria-labelledby='skills-heading'"
    );

    // 4.4 Header Nav Links in Rendered HTML
    assert(
      html.includes('href="#about"'),
      "Rendered header navigation includes link href='#about'"
    );
    assert(
      html.includes('href="#skills"'),
      "Rendered header navigation includes link href='#skills'"
    );

    // 4.5 Absence of Legacy Titles in Headings
    const legacyTitlesFound = [];
    if (html.includes(">About</span>") || html.includes(">About<")) {
      // note: nav link text is "About", which is expected, but no h2 should be just "About"
    }
    const h2Tags = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gs)].map((m) => m[1].trim());
    console.log("  [INFO] Detected H2 Headings in Rendered DOM:", JSON.stringify(h2Tags));

    assert(
      !h2Tags.includes("About"),
      "No H2 element with deprecated title 'About'"
    );
    assert(
      !h2Tags.includes("Skills"),
      "No H2 element with deprecated title 'Skills'"
    );
    assert(
      !h2Tags.includes("Core Narrative"),
      "No H2 element with legacy title 'Core Narrative'"
    );
    assert(
      !h2Tags.includes("Narrative Pillars"),
      "No H2 element with legacy title 'Narrative Pillars'"
    );
    assert(
      !h2Tags.includes("Technical Skills"),
      "No H2 element with legacy title 'Technical Skills'"
    );

    // =========================================================================
    // 5. REGRESSION VERIFICATION (Hero, Projects, Theme Toggle)
    // =========================================================================
    console.log("\n--- TEST GROUP 5: REGRESSION & CORE FEATURE INTEGRITY ---");

    // 5.1 Hero Section
    assert(
      html.includes("Abel Palero"),
      "Hero section displays developer name 'Abel Palero'"
    );
    assert(
      html.includes("Full-Stack Web Developer"),
      "Hero section displays developer role"
    );

    // 5.2 Featured Projects Section
    assert(
      html.includes('id="projects"'),
      "Featured Projects section anchor id='projects' present"
    );
    assert(
      h2Tags.some((h) => h.includes("Projects")),
      "Projects heading rendered"
    );

    // 5.3 Theme Toggle Button
    assert(
      html.includes("Toggle theme") || html.includes("theme-toggle") || html.includes("dark:"),
      "Theme toggle / dark mode styling infrastructure present"
    );
  }

  // =========================================================================
  // SUMMARY & VERDICT
  // =========================================================================
  console.log("\n==================================================================");
  console.log(`TEST SUMMARY: ${passedTests} PASSED, ${failedTests} FAILED (TOTAL: ${passedTests + failedTests})`);
  console.log("==================================================================");

  if (failedTests === 0) {
    console.log("\n>>> FINAL QA VERDICT: PASSED <<<\n");
    process.exit(0);
  } else {
    console.error(`\n>>> FINAL QA VERDICT: FAILED (${failedTests} failures) <<<\n`);
    process.exit(1);
  }
}

runTestSuite().catch((err) => {
  console.error("Fatal test runner error:", err);
  process.exit(1);
});
