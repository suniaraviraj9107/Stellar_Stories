const fs = require('fs-extra');
const path = require('path');

// Define paths
const gameSourceDir = path.resolve(__dirname, '..', 'ecoquest-game-main');
const destDir = path.join(__dirname, 'app', 'game');
const launcherSrc = path.join(__dirname, 'build', 'launch.bat');
const launcherDest = path.join(__dirname, 'dist', 'launch.bat');

// Copy all game files from source to destination
async function copyGameFiles() {
  try {
    // Ensure destination directory exists
    await fs.ensureDir(destDir);
    
    // Copy all HTML, CSS, JS, and asset files
    console.log(`Copying game files to ${destDir}`);
    
    // Copy files selectively to avoid copying node_modules and other unnecessary files
    const filesToCopy = [
      'index.html',
      'game.js',
      'auth.html',
      'connection-test.html',
      'dashboard.html',
      'game-hub.html',
      'learning-space.html',
      'manifest.json',
      'solar-flare-lesson.html',
      'solar-system-explorer.html',
      'space-journey.html',
      'space-quiz.html',
      'sw.js',
      'assets',
      'css',
      'data',
      'js'
    ];
    
    for (const file of filesToCopy) {
      const src = path.join(gameSourceDir, file);
      const dst = path.join(destDir, file);
      if (await fs.pathExists(src)) {
        await fs.copy(src, dst);
        console.log(`Copied ${file}`);
      } else {
        console.log(`Warning: ${file} not found in source directory`);
      }
    }
    
    console.log('Game files copied successfully!');
  } catch (err) {
    console.error('Error copying game files:', err);
    process.exit(1);
  }
}

// Copy the launcher file to the dist directory after packaging
async function copyLauncher() {
  try {
    // Make sure the dist directory exists
    if (await fs.pathExists(path.dirname(launcherDest))) {
      await fs.copy(launcherSrc, launcherDest);
      console.log('Launcher file copied successfully!');
    } else {
      console.log('Dist directory does not exist yet, skipping launcher copy');
    }
  } catch (err) {
    console.error('Error copying launcher file:', err);
  }
}

// Execute
async function run() {
  await copyGameFiles();
  // The launcher will be copied after the packaging is complete
  // This is typically handled in the package.json script
}

run();