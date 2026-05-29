const fs = require('fs');
const path = require('path');

const rootDir = 'c:\\Users\\Dell\\Downloads\\kulla-web';
const excludeDirs = ['node_modules', '.next', '.git'];
const imageExtensions = ['.png', '.jpg', '.jpeg', '.svg', '.webp', '.ico'];

function walkDir(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      if (!excludeDirs.includes(file)) {
        walkDir(filePath, fileList);
      }
    } else {
      const ext = path.extname(file).toLowerCase();
      if (imageExtensions.includes(ext)) {
        fileList.push({
          path: path.relative(rootDir, filePath),
          size: stat.size
        });
      }
    }
  }
  return fileList;
}

console.log('=== LIST OF IMAGE ASSETS ===');
const images = walkDir(rootDir);
images.forEach(img => {
  console.log(`- ${img.path} (${img.size} bytes)`);
});
