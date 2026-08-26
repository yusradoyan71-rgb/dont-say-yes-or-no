/**
 * Production Build Script for "DON'T SAY YES OR NO!"
 * 1. Runs validation tests
 * 2. Creates the 'public' output directory
 * 3. Copies all production assets (index.html, styles.css, app.js, audio.js, questions.js)
 * 4. Verifies output directory integrity
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = __dirname;
const outputDir = path.join(rootDir, 'public');

console.log("=================================================");
console.log("🚀 STARTING PRODUCTION BUILD");
console.log("=================================================\n");

// Step 1: Run verification tests
console.log("🧪 Step 1: Running automated test suite...");
try {
  execSync('node test-runner.js', { stdio: 'inherit', cwd: rootDir });
  execSync('node verify-dom.js', { stdio: 'inherit', cwd: rootDir });
  execSync('node e2e-simulation.js', { stdio: 'inherit', cwd: rootDir });
  console.log("✅ All tests passed successfully.\n");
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

// Step 4: Verify production output directory
console.log("\n🔍 Step 4: Verifying 'public' directory integrity...");
const outputFiles = fs.readdirSync(outputDir);
console.log(`  Output directory contents (${outputDir}):`, outputFiles);

const allCopied = filesToCopy.every(f => outputFiles.includes(f));
if (!allCopied) {
  console.error("❌ Output directory is missing required files!");
  process.exit(1);
}

console.log("\n=================================================");
console.log("✨ PRODUCTION BUILD COMPLETED SUCCESSFULLY!");
console.log(`📂 Output Directory: ${outputDir}`);
console.log("=================================================\n");
