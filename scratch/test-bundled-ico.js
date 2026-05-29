const fs = require('fs');
const path = require('path');

const filePath = 'c:\\Users\\Dell\\Downloads\\kulla-web\\public\\favicon.ico';
const buffer = fs.readFileSync(filePath);

console.log('=== ICO VERIFICATION ===');
console.log('File size:', buffer.length, 'bytes');

const reserved = buffer.readUInt16LE(0);
const type = buffer.readUInt16LE(2);
const numImages = buffer.readUInt16LE(4);

console.log('Reserved (should be 0):', reserved);
console.log('Type (should be 1 for ICO):', type);
console.log('Number of images:', numImages);

for (let i = 0; i < numImages; i++) {
  const offset = 6 + i * 16;
  const width = buffer.readUInt8(offset) || 256;
  const height = buffer.readUInt8(offset + 1) || 256;
  const bpp = buffer.readUInt16LE(offset + 6);
  const size = buffer.readUInt32LE(offset + 8);
  const dataOffset = buffer.readUInt32LE(offset + 12);
  
  console.log(`Image #${i + 1}: ${width}x${height} (${bpp} bpp) - Size: ${size} bytes, Offset: ${dataOffset}`);
  
  // Verify PNG header for this image
  const pngHeader = buffer.slice(dataOffset, dataOffset + 8).toString('hex');
  const isPng = pngHeader === '89504e470d0a1a0a';
  console.log(`  Valid PNG header inside: ${isPng} (Signature: ${pngHeader})`);
}
