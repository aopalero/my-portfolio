import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

async function verifyLiveDom() {
  console.log("==================================================================");
  console.log("   QA TEST SUITE: LIVE DOM & ABOUT ME ASSET CHECKS");
  console.log("==================================================================");

  let passed = 0;
  let failed = 0;

  function assert(cond, name, details = "") {
    if (cond) {
      console.log(`  [PASS] ${name}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${name} ${details ? `-> ${details}` : ""}`);
      failed++;
    }
  }

  // 1. Image Asset dimensions
  const imagePath = path.resolve("public/images/about-portrait.png");
  assert(fs.existsSync(imagePath), "public/images/about-portrait.png exists");
  const meta = await sharp(imagePath).metadata();
  console.log(`  [INFO] Image dimensions: ${meta.width}x${meta.height}, format: ${meta.format}, size: ${fs.statSync(imagePath).size} bytes`);
  assert(meta.width === 852 && meta.height === 991, `Trimmed image asset public/images/about-portrait.png has dimensions 852x991px (actual: ${meta.width}x${meta.height})`);

  // 2. Fetch live DOM
  const res = await fetch("http://localhost:3000");
  assert(res.status === 200, "Live server responds with HTTP 200 OK");
  const html = await res.text();

  const aboutStart = html.indexOf('id="about"');
  assert(aboutStart !== -1, "About section exists in live DOM");
  const aboutEnd = html.indexOf("</section>", aboutStart);
  const aboutHtml = html.slice(aboutStart, aboutEnd + 10);

  // 3. Layout checks
  assert(
    aboutHtml.includes("grid-cols-1") && aboutHtml.includes("sm:grid-cols-12"),
    "About card layout renders 'grid-cols-1 sm:grid-cols-12'"
  );
  assert(
    aboutHtml.includes("items-stretch"),
    "About card layout renders 'items-stretch'"
  );

  // 4. Portrait container checks
  assert(
    aboutHtml.includes("w-full") && aboutHtml.includes("h-full"),
    "Portrait container is 'w-full h-full'"
  );
  assert(
    aboutHtml.includes("min-h-[320px]") && aboutHtml.includes("sm:min-h-[350px]"),
    "Portrait container includes 'min-h-[320px] sm:min-h-[350px]'"
  );

  // 5. Image styling checks
  assert(
    aboutHtml.includes("object-contain") && aboutHtml.includes("object-bottom"),
    "Image uses 'object-contain object-bottom'"
  );
  // Specifically verify the portrait container inside About section does not have rounded corners (rounded-2xl)
  const portraitSectionPart = aboutHtml.slice(0, aboutHtml.indexOf("I&#x27;m a Full-Stack") !== -1 ? aboutHtml.indexOf("I&#x27;m a Full-Stack") : aboutHtml.indexOf("Full-Stack"));
  assert(
    !portraitSectionPart.includes("rounded-2xl") && !portraitSectionPart.includes("rounded-xl"),
    "Portrait container in About section has no rounded corners (sharp square edges)"
  );

  // 6. Text styling checks
  assert(
    aboutHtml.includes("font-normal text-slate-900 dark:text-white"),
    "Text is uniform 'font-normal text-slate-900 dark:text-white'"
  );
  assert(
    !aboutHtml.includes("<span class=\"font-semibold") && !aboutHtml.includes("font-semibold"),
    "Text has NO bold spans or font-semibold weights in narrative body"
  );

  console.log("==================================================================");
  console.log(`DOM CHECK RESULTS: ${passed} PASSED, ${failed} FAILED (TOTAL: ${passed + failed})`);
  console.log("==================================================================");

  if (failed > 0) process.exit(1);
}

verifyLiveDom().catch((err) => {
  console.error("DOM verification error:", err);
  process.exit(1);
});
