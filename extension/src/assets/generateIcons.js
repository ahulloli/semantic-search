// Simple script to generate placeholder icons for the extension
// In a real extension, you'd replace these with proper designed icons

const fs = require('fs');
const path = require('path');

// Create a simple SVG icon with text
function createSVGIcon(size, text) {
  return `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#2563eb" rx="8" ry="8"/>
    <text x="50%" y="50%" font-family="Arial" font-size="${size/2.5}" 
      fill="white" text-anchor="middle" dominant-baseline="central">${text}</text>
  </svg>`;
}

// Generate icons of different sizes
const sizes = [16, 48, 128];
const publicDir = path.resolve(__dirname, '../../public');

sizes.forEach(size => {
  const svg = createSVGIcon(size, 'Q&A');
  fs.writeFileSync(path.join(publicDir, `icon${size}.svg`), svg);
  console.log(`Created icon${size}.svg`);
});

console.log('Icon generation complete. Convert SVGs to PNGs for production use.');
