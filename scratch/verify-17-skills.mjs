import fs from "node:fs";
import path from "node:path";

const EXPECTED_SKILLS = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Tailwind CSS",
  "Shadcn UI",
  "UI/UX Design",
  "PHP",
  "Laravel",
  "Zod",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "Database Design",
  "AI Integration",
  "Antigravity",
  "Git & GitHub",
  "Vercel",
];

async function runVerification() {
  console.log("=========================================================");
  console.log("   QA TEST SUITE: 17-SKILL MERGED CAPSULE CLOUD");
  console.log("=========================================================");

  let failedTests = 0;
  let passedTests = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`[PASS] ${message}`);
      passedTests++;
    } else {
      console.error(`[FAIL] ${message}`);
      failedTests++;
    }
  }

  // --- PART 1: File & Code Analysis of lib/skills-config.ts ---
  console.log("\n--- 1. STATIC CONFIG VERIFICATION (lib/skills-config.ts) ---");
  const configPath = path.resolve("lib/skills-config.ts");
  assert(fs.existsSync(configPath), "lib/skills-config.ts exists");

  const configContent = fs.readFileSync(configPath, "utf-8");

  // Verify exports exist
  assert(
    configContent.includes("export const skillCapsuleList: SkillItem[] ="),
    "lib/skills-config.ts exports skillCapsuleList"
  );
  assert(
    configContent.includes("export const SKELETON_CAPSULE_WIDTHS ="),
    "lib/skills-config.ts exports SKELETON_CAPSULE_WIDTHS"
  );
  assert(
    configContent.includes("export const defaultSkillsList = skillCapsuleList"),
    "lib/skills-config.ts exports defaultSkillsList"
  );

  // Extract SKELETON_CAPSULE_WIDTHS array items
  const widthsMatch = configContent.match(
    /export const SKELETON_CAPSULE_WIDTHS = \[\s*([\s\S]*?)\] as const/
  );
  assert(Boolean(widthsMatch), "Found SKELETON_CAPSULE_WIDTHS array in config");

  const extractedWidths = widthsMatch[1]
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith('"w-') || line.startsWith("'w-"))
    .map((line) => line.replace(/['",]/g, "").split("//")[0].trim());

  assert(
    extractedWidths.length === 17,
    `SKELETON_CAPSULE_WIDTHS contains exactly 17 entries (found: ${extractedWidths.length})`
  );

  // Extract skill items from skillCapsuleList
  const skillListMatch = configContent.match(
    /export const skillCapsuleList: SkillItem\[\] = \[([\s\S]*?)\]\n\n/
  );
  assert(Boolean(skillListMatch), "Found skillCapsuleList array in config");

  const skillItemRegex = /{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)",[\s\S]*?badgeColor:\s*"([^"]+)",/g;
  const parsedSkills = [];
  let match;
  while ((match = skillItemRegex.exec(skillListMatch[1])) !== null) {
    parsedSkills.push({
      id: match[1],
      name: match[2],
      badgeColor: match[3],
    });
  }

  assert(
    parsedSkills.length === 17,
    `skillCapsuleList parsed exactly 17 skills (found: ${parsedSkills.length})`
  );

  // Verify all 17 skill names match exact expected names
  const parsedNames = parsedSkills.map((s) => s.name);
  const namesExactMatch =
    parsedNames.length === EXPECTED_SKILLS.length &&
    EXPECTED_SKILLS.every((exp, idx) => exp === parsedNames[idx]);

  assert(
    namesExactMatch,
    `All 17 skill names match the exact approved sequence:\n       [${parsedNames.join(", ")}]`
  );

  // Verify 0 duplicate skill names and 0 duplicate IDs
  const uniqueNames = new Set(parsedNames);
  assert(
    uniqueNames.size === 17,
    `0 duplicate skill names (unique: ${uniqueNames.size}/17)`
  );

  const uniqueIds = new Set(parsedSkills.map((s) => s.id));
  assert(
    uniqueIds.size === 17,
    `0 duplicate skill IDs (unique: ${uniqueIds.size}/17)`
  );

  // Check 0 adjacent color collisions
  let colorCollisions = [];
  for (let i = 0; i < parsedSkills.length - 1; i++) {
    const cur = parsedSkills[i];
    const next = parsedSkills[i + 1];
    if (cur.badgeColor === next.badgeColor) {
      colorCollisions.push(
        `Index ${i}->${i + 1}: ${cur.name} (${cur.badgeColor}) == ${next.name} (${next.badgeColor})`
      );
    }
  }

  assert(
    colorCollisions.length === 0,
    `0 adjacent color collisions detected across 17 skills (collisions: ${colorCollisions.length}${
      colorCollisions.length ? ` -> ${colorCollisions.join("; ")}` : ""
    })`
  );

  console.log("\n--- 2. COMPONENT ARCHITECTURE & CONTRACT CHECKS ---");
  const sectionCompPath = path.resolve("components/skills/skills-section.tsx");
  const sectionCode = fs.readFileSync(sectionCompPath, "utf-8");

  assert(
    sectionCode.includes('id="skills"'),
    'SkillsSection container assigns id="skills"'
  );
  assert(
    sectionCode.includes("max-w-[800px]"),
    "SkillsSection bounds content to max-w-[800px]"
  );
  assert(
    sectionCode.includes("text-center"),
    "SkillsSection header centers title with text-center"
  );
  assert(
    sectionCode.includes("SkillsSkeleton"),
    "SkillsSection integrates SkillsSkeleton loading state"
  );
  assert(
    !sectionCode.includes("SkillsMarquee"),
    "SkillsSection does NOT render SkillsMarquee (streamlined static layout)"
  );

  // Header specifically only contains the h2 title without subtitle paragraph
  const headerMatch = sectionCode.match(/{\/\* Section Header \*\/}[\s\S]*?<\/div>/);
  assert(
    Boolean(headerMatch) && !headerMatch[0].includes("<p"),
    "SkillsSection header does NOT render any subtitle/description paragraph (clean minimalist title)"
  );

  console.log("\n--- 3. LIVE DOM / HTTP SERVER VERIFICATION (http://localhost:3000) ---");
  try {
    const res = await fetch("http://localhost:3000", {
      headers: { "User-Agent": "portfolio-tester" },
    });
    assert(
      res.status === 200,
      `HTTP GET http://localhost:3000 returned status 200 OK`
    );

    const html = await res.text();

    // Check Skills section presence
    assert(
      html.includes('id="skills"'),
      'DOM contains section element with id="skills"'
    );
    assert(
      html.includes("Skills") && html.includes("max-w-[800px]"),
      'DOM contains "Skills" heading inside max-w-[800px] container'
    );

    // Assert all 17 skills are rendered in DOM (accounting for HTML entity escaping)
    const missingSkillsInDom = EXPECTED_SKILLS.filter((skill) => {
      const htmlEscaped = skill.replace(/&/g, "&amp;");
      return !html.includes(skill) && !html.includes(htmlEscaped);
    });
    assert(
      missingSkillsInDom.length === 0,
      `All 17 skills are rendered in the live DOM (missing: ${
        missingSkillsInDom.length > 0 ? missingSkillsInDom.join(", ") : "none"
      })`
    );

    // Count capsule listitems rendered in skills section
    const capsuleMatches = html.match(/role="listitem"/g);
    assert(
      Boolean(capsuleMatches) && capsuleMatches.length >= 17,
      `Exactly/at least 17 capsule listitems rendered in live DOM (found: ${capsuleMatches?.length})`
    );

    // Assert NO marquee animation classes in rendered output
    const hasMarqueeStyles =
      html.includes("animate-marquee") || html.includes("animate-scroll");
    assert(
      !hasMarqueeStyles,
      "Live DOM has NO marquee or continuous scroll animations"
    );

    // Assert NO old description subtitle present in DOM
    const hasOldSubtitle =
      html.includes("A comprehensive showcase of my technical expertise") ||
      html.includes("Full-stack engineering capabilities");
    assert(
      !hasOldSubtitle,
      "Live DOM has NO redundant description subtitle"
    );

    // Verify role="list" and role="listitem"
    assert(
      html.includes('role="list"') && html.includes('role="listitem"'),
      'Accessibility: role="list" and role="listitem" are rendered'
    );

  } catch (err) {
    assert(
      false,
      `Live HTTP verification encountered error: ${err.message}`
    );
  }

  console.log("\n=========================================================");
  console.log(`TEST SUMMARY: ${passedTests} PASSED, ${failedTests} FAILED`);
  console.log("=========================================================");

  if (failedTests > 0) {
    console.error("\nQA STATUS: FAILED");
    process.exit(1);
  } else {
    console.log("\nQA STATUS: PASSED");
    process.exit(0);
  }
}

runVerification().catch((err) => {
  console.error("Fatal test execution error:", err);
  process.exit(1);
});
