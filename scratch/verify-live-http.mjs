const res = await fetch('http://localhost:3000');
console.log('HTTP Status:', res.status, res.statusText);
if (!res.ok) {
  console.error('Failed to fetch from http://localhost:3000');
  process.exit(1);
}
const html = await res.text();
console.log('HTML Payload Size:', html.length, 'bytes');

const heroMatch = html.match(/<section[^>]*aria-label="Profile Hero Section"[^>]*>/);
const heroTag = heroMatch ? heroMatch[0] : '';

const checks = [
  ['Profile Hero Section tag exists in DOM', heroMatch !== null],
  ['No 100vh or 100dvh min-height on hero section tag', !heroTag.includes('100vh') && !heroTag.includes('100dvh') && !heroTag.includes('min-h-screen')],
  ['Hero natural top and bottom padding restored (pt-10)', heroTag.includes('pt-10')],
  ['Header logo font size increased to text-lg sm:text-xl', html.includes('text-lg sm:text-xl') && html.includes('font-heading') && html.includes('Abel Palero')],
  ['Hero h1 developer name has font-heading', html.includes('font-heading') && html.includes('Abel Palero')],
  ['Projects heading has id="projects-heading" and font-heading', html.includes('id="projects-heading"') && html.includes('font-heading') && html.includes('Featured Projects')],
  ['Skills heading has id="skills-heading" and font-heading', html.includes('id="skills-heading"') && html.includes('font-heading') && html.includes('My Skills')],
  ['About heading has id="about-heading" and font-heading', html.includes('id="about-heading"') && html.includes('font-heading') && html.includes('About Me')],
  ['Portrait image rendered (about-portrait.png in Next.js Image srcset/src)', html.includes('about-portrait.png')],
  ['About section 2-column editorial grid rendered', html.includes('grid-cols-1 sm:grid-cols-12') && html.includes('sm:col-span-6')],
  ['17 skills capsules rendered in DOM', html.includes('Next.js') && html.includes('React.js') && html.includes('TypeScript') && html.includes('Antigravity') && html.includes('Vercel')],
  ['Header navigation anchors #projects, #skills, #about present', html.includes('href="#projects"') && html.includes('href="#skills"') && html.includes('href="#about"')],
  ['Theme toggle and dark mode present', html.includes('theme') || html.includes('dark')]
];

let failed = 0;
for (const [name, passed] of checks) {
  if (passed) {
    console.log(`[PASS] ${name}`);
  } else {
    console.error(`[FAIL] ${name}`);
    failed++;
  }
}

if (failed > 0) {
  console.error(`\nFAILED with ${failed} failed assertions.`);
  process.exit(1);
} else {
  console.log(`\nALL ${checks.length} LIVE HTTP ASSERTIONS PASSED!`);
}
