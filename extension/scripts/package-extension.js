/**
 * Package the extension for Chrome Web Store submission
 */

const fs = require('fs');
const path = require('path');
const archiver = require('archiver');
const { execSync } = require('child_process');

console.log('Building extension for production...');

try {
  // First build the extension
  execSync('npm run build:extension', { stdio: 'inherit' });
  
  const rootDir = path.resolve(__dirname, '..');
  const buildDir = path.join(rootDir, 'build');
  const distDir = path.join(rootDir, 'dist');
  
  // Create dist directory if it doesn't exist
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
  }
  
  const output = fs.createWriteStream(path.join(distDir, 'semantic-search-qa.zip'));
  const archive = archiver('zip', {
    zlib: { level: 9 } // Maximum compression
  });
  
  output.on('close', () => {
    console.log(`Extension packaged successfully: ${archive.pointer()} total bytes`);
    console.log(`Zip file created at: ${path.join(distDir, 'semantic-search-qa.zip')}`);
    console.log('\nYou can now upload this zip file to the Chrome Web Store Developer Dashboard.');
    console.log('Visit: https://chrome.google.com/webstore/devconsole/');
  });
  
  archive.on('error', (err) => {
    throw err;
  });
  
  archive.pipe(output);
  
  // Add all files from the build directory
  archive.directory(buildDir, false);
  
  archive.finalize();
  
} catch (error) {
  console.error('Error packaging extension:', error);
  process.exit(1);
}
