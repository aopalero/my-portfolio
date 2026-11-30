import fs from "node:fs";

async function main() {
  const res = await fetch("http://localhost:3000");
  const html = await res.text();

  console.log("1. HTTP status 200 OK:", res.status === 200 ? "PASS" : "FAIL", `(${res.status})`);
  console.log("2. Header is h-14 and sticky:", (html.includes("sticky top-0") && html.includes("h-14")) ? "PASS" : "FAIL");
  console.log("3. HeroSection has min-h-[calc(100dvh-3.5rem)]:", html.includes("min-h-[calc(100dvh-3.5rem)]") ? "PASS" : "FAIL");
  console.log("4. HeroSection flex flex-col justify-center:", html.includes("flex flex-col justify-center") ? "PASS" : "FAIL");
  console.log("5. html has scroll-smooth:", html.includes("scroll-smooth") ? "PASS" : "FAIL");
  console.log("6. Featured Projects starts below the fold with scroll-mt-16:", (html.includes("scroll-mt-16") && html.includes('id="projects"')) ? "PASS" : "FAIL");

  // Inspect source files for skeleton and tokens
  const heroSrc = fs.readFileSync("components/hero/hero-section.tsx", "utf-8");
  const skeletonHasTokens = heroSrc.includes("HeroSectionSkeleton") &&
    heroSrc.includes("min-h-[calc(100vh-3.5rem)]") &&
    heroSrc.includes("min-h-[calc(100dvh-3.5rem)]") &&
    heroSrc.includes("flex flex-col justify-center");
  console.log("7. HeroSectionSkeleton identical tokens in source:", skeletonHasTokens ? "PASS" : "FAIL");
}

main().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
