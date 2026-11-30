/**
 * QA Test Suite: Formless Contact Section Hub & Interactive State Matrix Verification
 *
 * Verifies:
 * 1. Strict Formless Guarantee (ZERO <form>, <input>, <textarea>, <select>, <button type="submit">)
 * 2. Static Configuration Invariants (lib/contact-config.ts)
 * 3. Component Architecture & Barrel Exports (components/contact/*)
 * 4. Authoritative Cyan 600/Cyan 400 Dual-Theme State Matrix
 * 5. Editorial Typography (Didot Roman font-heading) & Half-Padding Cadence
 * 6. Availability Pulsing Emerald Beacon
 * 7. Copy Email Pill with aria-live="polite" and Type="button"
 * 8. Social Connect Cards (LinkedIn, GitHub) with External Indicators
 * 9. Minimalist Integrated Footer
 * 10. Zero-CLS Loading Skeleton Contract
 * 11. Page Integration in app/page.tsx
 * 12. Live Server SSR DOM Verification at http://localhost:3000
 */

import fs from "node:fs";
import path from "node:path";

const BASE_URL = "http://localhost:3000";

async function runTestSuite() {
  console.log("================================================================================");
  console.log("   QA TEST SUITE: FORMLESS CONTACT SECTION HUB & COMPONENT MATRIX");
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
  // SUITE 1: STRICT FORMLESS GUARANTEE
  // =========================================================================
  console.log("\n--- SUITE 1: STRICT FORMLESS GUARANTEE ---");

  const contactDir = path.resolve("components/contact");
  const contactFiles = fs.readdirSync(contactDir).map((f) => path.join(contactDir, f));

  let hasFormTag = false;
  let hasInputTag = false;
  let hasTextareaTag = false;
  let hasSelectTag = false;
  let hasSubmitButton = false;

  for (const filePath of contactFiles) {
    if (!filePath.endsWith(".tsx") && !filePath.endsWith(".ts")) continue;
    const content = fs.readFileSync(filePath, "utf-8");

    // Check JSX elements
    if (/<form[\s>]/i.test(content)) hasFormTag = true;
    if (/<input[\s>/]/i.test(content)) hasInputTag = true;
    if (/<textarea[\s>]/i.test(content)) hasTextareaTag = true;
    if (/<select[\s>]/i.test(content)) hasSelectTag = true;
    if (/type=["']submit["']/i.test(content)) hasSubmitButton = true;
  }

  assert(!hasFormTag, "ZERO <form> elements in components/contact/*");
  assert(!hasInputTag, "ZERO <input> elements in components/contact/*");
  assert(!hasTextareaTag, "ZERO JSX <textarea> elements in components/contact/*");
  assert(!hasSelectTag, "ZERO <select> elements in components/contact/*");
  assert(!hasSubmitButton, "ZERO <button type=\"submit\"> elements in components/contact/*");

  // =========================================================================
  // SUITE 2: DATA CONFIGURATION (lib/contact-config.ts)
  // =========================================================================
  console.log("\n--- SUITE 2: DATA CONFIGURATION (lib/contact-config.ts) ---");

  const configPath = path.resolve("lib/contact-config.ts");
  assert(fs.existsSync(configPath), "lib/contact-config.ts exists");

  const configContent = fs.readFileSync(configPath, "utf-8");

  assert(
    configContent.includes('email: "abelochavillo.palero@gmail.com"'),
    "contactConfig email is 'abelochavillo.palero@gmail.com'"
  );
  assert(
    configContent.includes('emailSubject: "Hello Abel - Project Inquiry"'),
    "contactConfig default subject is 'Hello Abel - Project Inquiry'"
  );
  assert(
    configContent.includes('sectionTitle: "Get in Touch"'),
    "contactConfig sectionTitle is 'Get in Touch'"
  );
  assert(
    configContent.includes("Available for freelance & full-time opportunities"),
    "contactConfig availability label indicates freelance & full-time"
  );
  assert(
    configContent.includes("linkedin.com/in/aopalero"),
    "contactConfig contains LinkedIn URL 'https://linkedin.com/in/aopalero'"
  );
  assert(
    configContent.includes("github.com/aopalero"),
    "contactConfig contains GitHub URL 'https://github.com/aopalero'"
  );
  assert(
    configContent.includes("export const contactConfig"),
    "contactConfig is exported"
  );
  assert(
    configContent.includes("export const defaultContactConfig = contactConfig"),
    "defaultContactConfig fallback alias is exported"
  );

  // =========================================================================
  // SUITE 3: COMPONENT ARCHITECTURE & BARREL EXPORTS
  // =========================================================================
  console.log("\n--- SUITE 3: COMPONENT ARCHITECTURE & BARREL EXPORTS ---");

  const expectedComponents = [
    "contact-section.tsx",
    "contact-card.tsx",
    "availability-badge.tsx",
    "direct-email-cta.tsx",
    "copy-email-pill.tsx",
    "social-connect-card.tsx",
    "contact-footer.tsx",
    "contact-skeleton.tsx",
    "index.ts",
  ];

  for (const comp of expectedComponents) {
    const compPath = path.join(contactDir, comp);
    assert(fs.existsSync(compPath), `components/contact/${comp} exists`);
  }

  const barrelContent = fs.readFileSync(path.join(contactDir, "index.ts"), "utf-8");
  assert(barrelContent.includes('export * from "./contact-section"'), "Barrel exports contact-section");
  assert(barrelContent.includes('export * from "./contact-card"'), "Barrel exports contact-card");
  assert(barrelContent.includes('export * from "./availability-badge"'), "Barrel exports availability-badge");
  assert(barrelContent.includes('export * from "./direct-email-cta"'), "Barrel exports direct-email-cta");
  assert(barrelContent.includes('export * from "./copy-email-pill"'), "Barrel exports copy-email-pill");
  assert(barrelContent.includes('export * from "./social-connect-card"'), "Barrel exports social-connect-card");
  assert(barrelContent.includes('export * from "./contact-footer"'), "Barrel exports contact-footer");
  assert(barrelContent.includes('export * from "./contact-skeleton"'), "Barrel exports contact-skeleton");

  // =========================================================================
  // SUITE 4: SECTION GEOMETRY, TYPOGRAPHY & STREAMLINED HEADER
  // =========================================================================
  console.log("\n--- SUITE 4: SECTION GEOMETRY, TYPOGRAPHY & STREAMLINED HEADER ---");

  const sectionContent = fs.readFileSync(path.join(contactDir, "contact-section.tsx"), "utf-8");

  assert(
    sectionContent.includes('id="contact"'),
    "ContactSection sets id=\"contact\""
  );
  assert(
    sectionContent.includes("scroll-mt-16"),
    "ContactSection includes scroll-mt-16 anchor margin"
  );
  assert(
    sectionContent.includes("py-8 sm:py-10 md:py-12"),
    "ContactSection enforces Symmetric Half-Padding Contract (py-8 sm:py-10 md:py-12)"
  );
  assert(
    sectionContent.includes("px-4 sm:px-6"),
    "ContactSection includes horizontal padding (px-4 sm:px-6)"
  );
  assert(
    sectionContent.includes("max-w-[800px] mx-auto"),
    "ContactSection enforces max-w-[800px] container constraint"
  );
  assert(
    sectionContent.includes('id="contact-heading"'),
    "ContactSection sets id=\"contact-heading\""
  );
  assert(
    sectionContent.includes("font-heading font-bold text-2xl sm:text-3xl text-[#0D2137] dark:text-white"),
    "ContactSection heading applies Didot Roman font-heading and dual-mode color tokens"
  );
  assert(
    !sectionContent.includes("sectionSubtitle &&"),
    "ContactSection header does NOT render any subtitle/description paragraph"
  );

  // =========================================================================
  // SUITE 5: AUTHORITATIVE DUAL-THEME CYAN PRIMARY CTA
  // =========================================================================
  console.log("\n--- SUITE 5: AUTHORITATIVE DUAL-THEME CYAN PRIMARY CTA ---");

  const ctaContent = fs.readFileSync(path.join(contactDir, "direct-email-cta.tsx"), "utf-8");

  assert(
    ctaContent.includes("bg-[#0891B2]") &&
    ctaContent.includes("hover:bg-[#0E7490]") &&
    ctaContent.includes("active:bg-[#155E75]") &&
    ctaContent.includes("text-white"),
    "DirectEmailCTA implements light mode Cyan 600 tokens and white text"
  );
  assert(
    ctaContent.includes("dark:bg-[#22D3EE]") &&
    ctaContent.includes("dark:text-[#090E17]") &&
    ctaContent.includes("dark:hover:bg-[#06B6D4]") &&
    ctaContent.includes("dark:active:bg-[#0891B2]"),
    "DirectEmailCTA implements dark mode Cyan 400 tokens and obsidian slate text"
  );
  assert(
    ctaContent.includes("shadow-[0_4px_14px_0_rgba(8,145,178,0.32)]") &&
    ctaContent.includes("dark:shadow-[0_4px_20px_0_rgba(34,211,238,0.35)]"),
    "DirectEmailCTA implements calibrated dual-theme shadow glows"
  );
  assert(
    ctaContent.includes("focus-visible:ring-[#0891B2]") &&
    ctaContent.includes("dark:focus-visible:ring-[#22D3EE]"),
    "DirectEmailCTA implements dual-mode focus-visible ring parity"
  );
  assert(
    ctaContent.includes("mailto:"),
    "DirectEmailCTA renders mailto: protocol link"
  );

  // =========================================================================
  // SUITE 6: STREAMLINED CONTACT CARD & COPY EMAIL PILL
  // =========================================================================
  console.log("\n--- SUITE 6: STREAMLINED CONTACT CARD & COPY EMAIL PILL ---");

  const cardContent = fs.readFileSync(path.join(contactDir, "contact-card.tsx"), "utf-8");
  assert(
    !cardContent.includes("AvailabilityBadge"),
    "ContactCard does NOT import or render AvailabilityBadge"
  );
  assert(
    !cardContent.includes("availability"),
    "ContactCard does NOT reference availability prop"
  );
  assert(
    cardContent.includes('cardHeading = "Let\'s build something remarkable together."'),
    "ContactCard maintains editorial headline default"
  );

  const beaconContent = fs.readFileSync(path.join(contactDir, "availability-badge.tsx"), "utf-8");
  assert(
    beaconContent.includes("bg-emerald-500") &&
    beaconContent.includes("animate-pulse") &&
    beaconContent.includes("ring-4 ring-emerald-500/20 dark:ring-emerald-400/20"),
    "AvailabilityBadge standalone component implements active pulsing beacon and emerald rings"
  );
  assert(
    beaconContent.includes("animate-ping") &&
    beaconContent.includes("motion-reduce:hidden"),
    "AvailabilityBadge standalone component implements radar ping with reduced-motion suppression"
  );

  const copyContent = fs.readFileSync(path.join(contactDir, "copy-email-pill.tsx"), "utf-8");
  assert(
    copyContent.includes('type="button"'),
    "CopyEmailPill explicitly uses type=\"button\""
  );
  assert(
    copyContent.includes('aria-live="polite"'),
    "CopyEmailPill includes aria-live=\"polite\" live announcement"
  );
  assert(
    copyContent.includes("navigator.clipboard.writeText"),
    "CopyEmailPill uses Clipboard API writeText"
  );
  assert(
    copyContent.includes("Copied!"),
    "CopyEmailPill renders 'Copied!' label state"
  );

  // =========================================================================
  // SUITE 7: SOCIAL CONNECT CARDS & MINIMALIST FOOTER
  // =========================================================================
  console.log("\n--- SUITE 7: SOCIAL CONNECT CARDS & MINIMALIST FOOTER ---");

  const socialContent = fs.readFileSync(path.join(contactDir, "social-connect-card.tsx"), "utf-8");
  assert(
    socialContent.includes('target="_blank"') &&
    socialContent.includes('rel="noopener noreferrer"'),
    "SocialConnectCard uses secure target=\"_blank\" and rel=\"noopener noreferrer\""
  );
  assert(
    socialContent.includes("ArrowUpRight"),
    "SocialConnectCard renders diagonal ArrowUpRight indicator"
  );

  const footerContent = fs.readFileSync(path.join(contactDir, "contact-footer.tsx"), "utf-8");
  assert(
    footerContent.includes("role=\"contentinfo\"") ||
    footerContent.includes("<footer"),
    "ContactFooter renders semantic footer element"
  );
  assert(
    footerContent.includes("Abel Palero. All rights reserved"),
    "ContactFooter includes default copyright text"
  );

  // =========================================================================
  // SUITE 8: ZERO-CLS LOADING SKELETON CONTRACT
  // =========================================================================
  console.log("\n--- SUITE 8: ZERO-CLS LOADING SKELETON CONTRACT ---");

  const skeletonContent = fs.readFileSync(path.join(contactDir, "contact-skeleton.tsx"), "utf-8");
  assert(
    skeletonContent.includes('role="status"') &&
    skeletonContent.includes('aria-busy="true"'),
    "ContactSkeleton implements role=\"status\" and aria-busy=\"true\""
  );
  assert(
    skeletonContent.includes("rounded-2xl p-6 sm:p-8 md:p-10"),
    "ContactSkeleton replicates exact card geometry (rounded-2xl p-6 sm:p-8 md:p-10)"
  );
  assert(
    !skeletonContent.includes("h-7 w-60 sm:w-72 rounded-full"),
    "ContactSkeleton cardSkeleton does NOT contain badge placeholder bar"
  );
  assert(
    !skeletonContent.includes("h-4 w-64 sm:w-96 rounded"),
    "ContactSkeleton showHeader does NOT contain subtitle placeholder bar"
  );

  // =========================================================================
  // SUITE 9: PAGE INTEGRATION (app/page.tsx)
  // =========================================================================
  console.log("\n--- SUITE 9: PAGE INTEGRATION (app/page.tsx) ---");

  const pagePath = path.resolve("app/page.tsx");
  const pageContent = fs.readFileSync(pagePath, "utf-8");

  assert(
    pageContent.includes('import { ContactSection } from "@/components/contact"'),
    "app/page.tsx imports ContactSection"
  );
  assert(
    pageContent.includes("<ContactSection />"),
    "app/page.tsx renders <ContactSection />"
  );
  assert(
    pageContent.indexOf("<AboutSection />") < pageContent.indexOf("<ContactSection />"),
    "<ContactSection /> is mounted directly after <AboutSection />"
  );

  // =========================================================================
  // SUITE 10: LIVE SERVER SSR DOM VERIFICATION (http://localhost:3000)
  // =========================================================================
  console.log("\n--- SUITE 10: LIVE SERVER SSR DOM VERIFICATION ---");

  try {
    const res = await fetch(BASE_URL, { headers: { "User-Agent": "QA-Test-Agent" } });
    assert(res.status === 200, `Live server returned HTTP ${res.status}`);

    const html = await res.text();

    // 10.1 Formless check in live DOM
    const contactSectionMatch = html.match(/<section[^>]*id="contact"[^>]*>([\s\S]*?)<\/section>/i);
    assert(Boolean(contactSectionMatch), "Live HTML includes <section id=\"contact\"> element");

    if (contactSectionMatch) {
      const contactSectionHtml = contactSectionMatch[0];
      assert(!/<form[\s>]/i.test(contactSectionHtml), "Live DOM #contact contains ZERO <form> tags");
      assert(!/<input[\s>/]/i.test(contactSectionHtml), "Live DOM #contact contains ZERO <input> tags");
      assert(!/<textarea[\s>]/i.test(contactSectionHtml), "Live DOM #contact contains ZERO <textarea> tags");
      assert(!/<select[\s>]/i.test(contactSectionHtml), "Live DOM #contact contains ZERO <select> tags");
      assert(!/type=["']submit["']/i.test(contactSectionHtml), "Live DOM #contact contains ZERO type=\"submit\" buttons");
    }

    // 10.2 Heading & Didot Roman font
    assert(html.includes("Get in Touch"), "Live SSR HTML renders 'Get in Touch' heading");
    assert(html.includes("contact-heading"), "Live SSR HTML includes 'contact-heading' anchor ID");

    // 10.3 Direct Email CTA & Mailto
    assert(html.includes("mailto:abelochavillo.palero@gmail.com"), "Live SSR HTML contains direct mailto: link to Abel's email");
    assert(html.includes("Send an Email"), "Live SSR HTML renders 'Send an Email' CTA");

    // 10.4 Copy Pill
    assert(html.includes("abelochavillo.palero@gmail.com"), "Live SSR HTML contains 'abelochavillo.palero@gmail.com'");
    assert(html.includes("Copy"), "Live SSR HTML renders Copy button");

    // 10.5 Streamlined Header & Badge Removal Verification
    if (contactSectionMatch) {
      const contactSectionHtml = contactSectionMatch[0];
      assert(
        !contactSectionHtml.includes("Have a project in mind"),
        "Live SSR HTML #contact does NOT render section subtitle/description paragraph"
      );
    }
    assert(
      !html.includes("Available for freelance &amp; full-time opportunities") &&
      !html.includes("Available for freelance & full-time opportunities"),
      "Live SSR HTML does NOT render availability status badge"
    );

    // 10.6 Social Channels
    assert(html.includes("https://linkedin.com/in/aopalero"), "Live SSR HTML renders LinkedIn link");
    assert(html.includes("https://github.com/aopalero"), "Live SSR HTML renders GitHub link");

    // 10.7 Footer
    assert(html.includes("Abel Palero. All rights reserved"), "Live SSR HTML renders footer copyright");

    // 10.8 Cyan Color Tokens in Contact section
    assert(html.includes("bg-[#0891B2]"), "Live SSR HTML contains Cyan 600 light mode class");
    assert(html.includes("dark:bg-[#22D3EE]"), "Live SSR HTML contains Cyan 400 dark mode class");
  } catch (err) {
    console.error("  [FAIL] Failed to fetch from live server:", err.message);
    failedTests++;
  }

  // =========================================================================
  // SUMMARY REPORT
  // =========================================================================
  console.log("\n================================================================================");
  console.log(`   TOTAL TESTS: ${passedTests + failedTests} | PASSED: ${passedTests} | FAILED: ${failedTests}`);
  console.log("================================================================================");

  if (failedTests > 0) {
    process.exit(1);
  }
}

runTestSuite().catch((err) => {
  console.error("Test execution threw error:", err);
  process.exit(1);
});
