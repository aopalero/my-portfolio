const http = require('http');

http.get('http://localhost:3000', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('HTTP Status:', res.statusCode);
    console.log('HTML Length:', data.length);
    console.log('Contains id="contact":', data.includes('id="contact"'));
    console.log('Contains Hydration Error:', /Hydration failed|did not match/i.test(data));
    console.log('Contains Runtime Error:', /Unhandled Runtime Error/i.test(data));
    const sectionMatch = data.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/i);
    console.log('Found #contact section:', !!sectionMatch);
    if (sectionMatch) {
      console.log('Section HTML length:', sectionMatch[0].length);
      console.log('Forms found:', (sectionMatch[0].match(/<form/gi) || []).length);
      console.log('Inputs found:', (sectionMatch[0].match(/<input/gi) || []).length);
      console.log('Buttons found:', (sectionMatch[0].match(/<button/gi) || []).length);
      console.log('Anchor tags found:', (sectionMatch[0].match(/<a\b/gi) || []).length);
    }
  });
}).on('error', (err) => {
  console.error('Connection error:', err);
});
