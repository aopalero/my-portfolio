import fs from "node:fs";
import path from "node:path";

const BASE_URL = "http://localhost:3000";

async function runVerification() {
  console.log("================================================================================");
  console.log("   QA TEST SUITE: UNDO 100VH & DIDOT ROMAN TYPOGRAPHY VERIFICATION");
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

  // =========================================================================
  // 1. GLOBALS.CSS CONFIGURATION
  // =========================================================================
  console.log("\n--- SUITE 1: GLOBALS.CSS FONT TOKEN & BASE STYLES ---");
  const globalsCssPath = path.resolve("app/globals.css");
  assert(fs.existsSync(globalsCssPath), "app/globals.css exists");

  const globalsCss = fs.readFileSync(globalsCssPath, "utf-8");

  assert(
    globalsCss.includes("--font-heading: 'Didot Roman', 'Didot', 'Bodoni MT', 'Bodoni 72', 'Playfair Display', 'Times New Roman', serif;"),
    "--font-heading in :root includes Didot Roman font stack"
  );
  assert(
    globalsCss.includes("--font-sans: 'Helvetica Neue 35 Thin', 'HelveticaNeue-Thin', 'Helvetica Neue', Helvetica, Arial, sans-serif;"),
    "--font-sans remains Helvetica Neue 35 Thin"
  );
  assert(
    /h1,\s*h2,\s*h3\s*\{\s*font-family:\s*var\(--font-heading\);?\s*\}/.test(globalsCss),
    "@layer base sets font-family: var(--font-heading) for h1, h2, h3"
  );

  // =========================================================================
  // 2. HERO SECTION COMPONENT (components/hero/hero-section.tsx)
  // =========================================================================
  console.log("\n--- SUITE 2: HERO SECTION REVERT 100VH & DIDOT ROMAN ---");
  const heroPath = path.resolve("components/hero/hero-section.tsx");
  assert(fs.existsSync(heroPath), "components/hero/hero-section.tsx exists");

  const heroContent = fs.readFileSync(heroPath, "utf-8");

  assert(
    !heroContent.includes("100vh") && !heroContent.includes("100dvh"),
    "HeroSection does NOT contain 100vh or 100dvh min-height constraints"
  );

  const heroPadding = "pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6";
  assert(
    heroContent.includes(heroPadding),
    "HeroSection has restored natural padding (pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6)"
  );

  assert(
    heroContent.includes("HeroSectionSkeleton") && heroContent.split(heroPadding).length >= 3,
    "HeroSection and HeroSectionSkeleton have matching padding for zero-CLS"
  );

  assert(
    /<h1[^>]*font-heading[^>]*>\s*\{name\}\s*<\/h1>/.test(heroContent),
    "Hero headline h1 explicitly includes font-heading utility class"
  );

  // =========================================================================
  // 3. HEADER LOGO BRANDING (components/header/header.tsx)
  // =========================================================================
  console.log("\n--- SUITE 3: HEADER LOGO BRANDING TYPOGRAPHY ---");
  const headerPath = path.resolve("components/header/header.tsx");
  assert(fs.existsSync(headerPath), "components/header/header.tsx exists");

  const headerContent = fs.readFileSync(headerPath, "utf-8");
  assert(
    /<span[^>]*font-heading[^>]*>\s*\{fullName\}\s*<\/span>/.test(headerContent),
    "Header logo branding span explicitly uses font-heading"
  );
  assert(
    headerContent.includes("text-lg sm:text-xl"),
    "Header logo branding font size is increased to text-lg sm:text-xl"
  );

  // =========================================================================
  // 4. SECTION TITLES (PROJECTS, SKILLS, ABOUT)
  // =========================================================================
  console.log("\n--- SUITE 4: SECTION TITLES TYPOGRAPHY ---");

  // Featured Projects
  const projectsPath = path.resolve("components/projects/featured-projects-section.tsx");
  assert(fs.existsSync(projectsPath), "featured-projects-section.tsx exists");
  const projectsContent = fs.readFileSync(projectsPath, "utf-8");
  assert(
    /<h2[^>]*id=["']projects-heading["'][^>]*font-heading[^>]*>/.test(projectsContent),
    "Featured Projects h2 has id='projects-heading' and font-heading class"
  );

  // Skills
  const skillsPath = path.resolve("components/skills/skills-section.tsx");
  assert(fs.existsSync(skillsPath), "skills-section.tsx exists");
  const skillsContent = fs.readFileSync(skillsPath, "utf-8");
  assert(
    /<h2[^>]*id=["']skills-heading["'][^>]*font-heading[^>]*>/.test(skillsContent),
    "Skills section h2 has id='skills-heading' and font-heading class"
  );

  // About
  const aboutPath = path.resolve("components/about/about-section.tsx");
  assert(fs.existsSync(aboutPath), "about-section.tsx exists");
  const aboutContent = fs.readFileSync(aboutPath, "utf-8");
  assert(
    /<h2[^>]*id=["']about-heading["'][^>]*font-heading[^>]*>/.test(aboutContent),
    "About section h2 has id='about-heading' and font-heading class"
  );

  // =========================================================================
  // 5. LIVE SSR HTML VERIFICATION (http://localhost:3000)
  // =========================================================================
  console.log("\n--- SUITE 5: LIVE SSR DOM VERIFICATION (http://localhost:3000) ---");
  try {
    const res = await fetch(BASE_URL);
    assert(res.status === 200, `Live server reachable at ${BASE_URL} (HTTP ${res.status})`);

    const html = await res.text();

    // Verify 100vh is NOT on the hero section element in rendered HTML
    const heroSectionMatch = html.match(/<section[^>]*aria-label=["']Profile Hero Section["'][^>]*>/);
    assert(
      Boolean(heroSectionMatch),
      "Live DOM renders Profile Hero Section tag"
    );
    if (heroSectionMatch) {
      assert(
        !heroSectionMatch[0].includes("100vh") && !heroSectionMatch[0].includes("100dvh"),
        "Hero section tag in DOM does NOT contain 100vh or 100dvh"
      );
      assert(
        heroSectionMatch[0].includes("pt-10"),
        "Hero section tag contains restored natural top padding (pt-10)"
      );
    }

    // Verify Header Logo Name in DOM
    assert(
      html.includes("font-heading") && html.includes("Abel Palero"),
      "Live DOM contains font-heading styling for developer name"
    );
    assert(
      html.includes("text-lg sm:text-xl"),
      "Live DOM renders increased logo font size (text-lg sm:text-xl)"
    );

    // Verify Section Headings have font-heading class
    const projectsH2Match = html.match(/<h2[^>]*id=["']projects-heading["'][^>]*>(.*?)<\/h2>/s);
    assert(
      Boolean(projectsH2Match),
      "Live DOM contains <h2 id='projects-heading'>"
    );
    if (projectsH2Match) {
      assert(
        projectsH2Match[0].includes("font-heading"),
        "Live DOM projects heading includes font-heading class"
      );
    }

    const skillsH2Match = html.match(/<h2[^>]*id=["']skills-heading["'][^>]*>(.*?)<\/h2>/s);
    assert(
      Boolean(skillsH2Match),
      "Live DOM contains <h2 id='skills-heading'>"
    );
    if (skillsH2Match) {
      assert(
        skillsH2Match[0].includes("font-heading"),
        "Live DOM skills heading includes font-heading class"
      );
    }

    const aboutH2Match = html.match(/<h2[^>]*id=["']about-heading["'][^>]*>(.*?)<\/h2>/s);
    assert(
      Boolean(aboutH2Match),
      "Live DOM contains <h2 id='about-heading'>"
    );
    if (aboutH2Match) {
      assert(
        aboutH2Match[0].includes("font-heading"),
        "Live DOM about heading includes font-heading class"
      );
    }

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
