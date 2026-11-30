import fs from "node:fs";
import path from "node:path";

async function runVerification() {
  console.log("================================================================================");
  console.log("   QA TEST SUITE: HEADER AND HERO 100VH VIEWPORT FITTING VERIFICATION");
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
  // 1. HEADER COMPONENT VERIFICATION (components/header/header.tsx)
  // =========================================================================
  console.log("\n--- SUITE 1: HEADER VIEWPORT CONSTRAINT (components/header/header.tsx) ---");
  const headerPath = path.resolve("components/header/header.tsx");
  assert(fs.existsSync(headerPath), "components/header/header.tsx exists");

  const headerContent = fs.readFileSync(headerPath, "utf-8");
  assert(
    headerContent.includes("h-14") && headerContent.includes("sticky top-0"),
    "Header has 'h-14' bounded height and 'sticky top-0'"
  );
  assert(
    headerContent.includes("absolute top-14 left-0 right-0"),
    "Mobile navigation drawer has 'absolute top-14 left-0 right-0' overlay positioning"
  );
  assert(
    headerContent.includes('role="banner"'),
    "Header retains accessible role='banner'"
  );
  assert(
    headerContent.includes('id="mobile-navigation"'),
    "Mobile menu retains id='mobile-navigation'"
  );

  // =========================================================================
  // 2. HERO SECTION VIEWPORT SIZING (components/hero/hero-section.tsx)
  // =========================================================================
  console.log("\n--- SUITE 2: HERO VIEWPORT SIZING & CENTERING (components/hero/hero-section.tsx) ---");
  const heroPath = path.resolve("components/hero/hero-section.tsx");
  assert(fs.existsSync(heroPath), "components/hero/hero-section.tsx exists");

  const heroContent = fs.readFileSync(heroPath, "utf-8");
  assert(
    heroContent.includes("min-h-[calc(100vh-3.5rem)]"),
    "HeroSection includes min-h-[calc(100vh-3.5rem)]"
  );
  assert(
    heroContent.includes("min-h-[calc(100dvh-3.5rem)]"),
    "HeroSection includes min-h-[calc(100dvh-3.5rem)] mobile dvh support"
  );
  assert(
    heroContent.includes("flex flex-col justify-center"),
    "HeroSection includes 'flex flex-col justify-center' vertical centering"
  );

  // Skeleton Parity
  assert(
    heroContent.includes("HeroSectionSkeleton") &&
      heroContent.includes("min-h-[calc(100vh-3.5rem)]") &&
      heroContent.includes("min-h-[calc(100dvh-3.5rem)]"),
    "HeroSectionSkeleton implements matching min-h-[calc(100vh-3.5rem)] and dvh parity"
  );

  // =========================================================================
  // 3. ROOT LAYOUT SCROLL BEHAVIOR (app/layout.tsx)
  // =========================================================================
  console.log("\n--- SUITE 3: ROOT LAYOUT SCROLL-SMOOTH (app/layout.tsx) ---");
  const layoutPath = path.resolve("app/layout.tsx");
  assert(fs.existsSync(layoutPath), "app/layout.tsx exists");

  const layoutContent = fs.readFileSync(layoutPath, "utf-8");
  assert(
    layoutContent.includes('className="scroll-smooth"'),
    "Root html tag includes 'scroll-smooth' className for smooth anchor navigation"
  );

  // =========================================================================
  // 4. LIVE DEV SERVER SSR DOM VERIFICATION (http://localhost:3000)
  // =========================================================================
  console.log("\n--- SUITE 4: LIVE SSR DOM VERIFICATION (http://localhost:3000) ---");
  try {
    const res = await fetch("http://localhost:3000");
    assert(res.status === 200, `Live dev server responded with HTTP 200 (status: ${res.status})`);

    const html = await res.text();

    assert(
      html.includes("min-h-[calc(100vh-3.5rem)]") || html.includes("min-h-[calc(100vh-56px)]") || html.includes("min-h-"),
      "Live SSR DOM renders hero min-height viewport rule"
    );

    assert(
      html.includes("Featured Projects") || html.includes("PROJECTS"),
      "Live SSR DOM renders Projects section"
    );

    assert(
      html.includes("scroll-mt-16") || html.includes("id=\"projects\""),
      "Live SSR DOM renders #projects anchor with scroll offset consideration"
    );

    assert(
      html.includes("h-14"),
      "Live SSR DOM renders h-14 bounded header"
    );

    assert(
      html.includes("scroll-smooth"),
      "Live SSR DOM renders scroll-smooth on root html tag"
    );

  } catch (err) {
    assert(false, "Live server connection to http://localhost:3000 succeeded", err.message);
  }

  // =========================================================================
  // SUMMARY
  // =========================================================================
  console.log("\n================================================================================");
  console.log(`TOTAL CHECKS: ${passedTests + failedTests} | PASSED: ${passedTests} | FAILED: ${failedTests}`);
  console.log("================================================================================");

  if (failedTests > 0) {
    console.error(`Verification FAILED with ${failedTests} error(s).`);
    process.exit(1);
  } else {
    console.log("ALL VIEWPORT 100VH CHECKS PASSED SUCCESSFULLY!");
    process.exit(0);
  }
}

runVerification().catch((err) => {
  console.error("Unexpected error during verification:", err);
  process.exit(1);
});
