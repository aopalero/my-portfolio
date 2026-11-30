const res = await fetch("http://localhost:3000");
const html = await res.text();
const idx = html.indexOf('id="about"');
console.log(html.substring(idx, idx + 2500));

