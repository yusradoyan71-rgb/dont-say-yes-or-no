/**
 * Production Build Script for "KEEP OR PASS 🎲"
 * 1. Runs test suite, DOM verification, and end-to-end simulations
 * 2. Prepares 'public' output directory
 * 3. Copies all production assets (index.html, styles.css, app.js, audio.js, questions.js)
 * 4. Verifies output directory integrity
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = __dirname;
const outputDir = path.join(rootDir, 'public');

console.log("=================================================");
console.log("🚀 STARTING KEEP OR PASS PRODUCTION BUILD");
console.log("=================================================\n");

// Step 1: Run verification tests
console.log("🧪 Step 1: Running automated test suite...");
try {
  execSync('node test-runner.js', { stdio: 'inherit', cwd: rootDir });
  execSync('node verify-dom.js', { stdio: 'inherit', cwd: rootDir });
  execSync('node e2e-simulation.js', { stdio: 'inherit', cwd: rootDir });
  execSync('node verify-http.js', { stdio: 'inherit', cwd: rootDir });
  console.log("✅ All automated tests passed successfully.\n");
} catch (err) {
  console.error("❌ Build failed during test verification.");
  process.exit(1);
}

// Step 2: Prepare 'public' output directory
console.log("📁 Step 2: Preparing 'public' output directory...");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Step 3: Copy production assets into 'public'
console.log("📦 Step 3: Copying production assets to 'public' directory...");
const filesToCopy = [
  'index.html',
  'styles.css',
  'app.js',
  'audio.js',
  'questions.js'
];

filesToCopy.forEach(fileName => {
  const srcPath = path.join(rootDir, fileName);
  const destPath = path.join(outputDir, fileName);

  if (!fs.existsSync(srcPath)) {
    console.error(`❌ Missing source file: ${fileName}`);
    process.exit(1);
  }

  fs.copyFileSync(srcPath, destPath);
  const stats = fs.statSync(destPath);
  console.log(`  ✓ Copied ${fileName} (${stats.size} bytes) -> public/${fileName}`);
});

// Step 4: Verify build integrity
console.log("\n🔍 Step 4: Verifying 'public' directory integrity...");
const builtFiles = fs.readdirSync(outputDir);
console.log(`  Found ${builtFiles.length} files in public directory: ${builtFiles.join(', ')}`);

if (filesToCopy.every(f => builtFiles.includes(f))) {
  console.log("\n=================================================");
  console.log("🎉 PRODUCTION BUILD COMPLETED SUCCESSFULLY!");
  console.log("=================================================");
} else {
  console.error("\n❌ Build verification failed: Not all required files are present in public directory.");
  process.exit(1);
}
