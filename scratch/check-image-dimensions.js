const fs = require('fs');
const path = require('path');

const publicDir = 'c:\\Users\\Dell\\Downloads\\kulla-web\\public';
const file = 'favicon.ico';
const filePath = path.join(publicDir, file);

if (fs.existsSync(filePath)) {
  const buffer = fs.readFileSync(filePath);
  const signature = buffer.slice(0, 8).toString('hex');
  console.log(`File: ${file}`);
  console.log(`Size: ${buffer.length} bytes`);
  console.log(`Hex Signature: ${signature}`);
  
  if (buffer.readUInt32BE(0) === 0x89504E47 && buffer.readUInt32BE(4) === 0x0D0A1A0A) {
    console.log('Format detected: PNG!');
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    console.log(`Dimensions: ${width}x${height}`);
  } else {
    console.log('Format detected: Not PNG.');
    // Let's print the first 6 bytes in LE/BE
    console.log('Bytes 0-1 (LE):', buffer.readUInt16LE(0));
    console.log('Bytes 2-3 (LE):', buffer.readUInt16LE(2));
    console.log('Bytes 4-5 (LE):', buffer.readUInt16LE(4));
  }
} else {
  console.log('favicon.ico not found');
}
