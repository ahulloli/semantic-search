/**
 * Development setup script for Semantic Search Q&A Chrome extension
 * This script helps with preparing the extension for development mode
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Directories
const rootDir = path.resolve(__dirname, '..');
const buildDir = path.join(rootDir, 'build');

// Ensure the directories exist
if (!fs.existsSync(path.join(rootDir, 'scripts'))) {
  fs.mkdirSync(path.join(rootDir, 'scripts'));
}

// Log Chrome loading instructions
console.log('\n=== Loading the extension in Chrome ===');
console.log('1. Open Chrome and go to chrome://extensions/');
console.log('2. Enable "Developer mode" in the top right');
console.log('3. Click "Load unpacked" and select the "build" folder');
console.log('4. The extension should now appear in your extensions list');
console.log('5. Click on the extension icon in the toolbar to use it\n');

// Log development workflow
console.log('=== Development Workflow ===');
console.log('1. Make changes to the source code');
console.log('2. Run "npm run build:extension" to rebuild');
console.log('3. If the extension is already loaded in Chrome, click the refresh icon on the extension card');
console.log('4. Test your changes\n');

// Log backend information
console.log('=== Backend Configuration ===');
console.log('1. Update the REACT_APP_API_URL in .env with your Cloudflare Worker URL');
console.log('2. Deploy the backend with "cd ../backend && npm run deploy"\n');

console.log('Happy coding! 🚀');
