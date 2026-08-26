/**
 * Local HTTP Server Endpoint & Asset Verification
 */
const http = require('http');

const assets = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/audio.js',
  '/questions.js'
];

let checked = 0;
let errors = 0;

console.log("=================================================");
console.log("🌐 VERIFYING LOCAL HTTP SERVER ASSETS (PORT 3000)");
console.log("=================================================\n");

assets.forEach(assetPath => {
  http.get(`http://localhost:3000${assetPath}`, res => {
    checked++;
    if (res.statusCode === 200) {
      console.log(`  ✅ HTTP 200 OK: ${assetPath} (${res.headers['content-type']})`);
    } else {
      console.error(`  ❌ HTTP ${res.statusCode}: ${assetPath}`);
      errors++;
    }

    if (checked === assets.length) {
      console.log("\n=================================================");
      console.log(`📊 HTTP Verification: ${checked - errors}/${checked} OK`);
      console.log("=================================================");
      if (errors > 0) process.exit(1);
    }
  }).on('error', err => {
    console.error(`  ❌ Connection Error on ${assetPath}:`, err.message);
    errors++;
  });
});
