const fs = require('fs');
const path = require('path');

const publicDir = 'c:\\Users\\Dell\\Downloads\\kulla-web\\public';
const scratchDir = 'c:\\Users\\Dell\\Downloads\\kulla-web\\scratch';

const pngFiles = [
  { path: path.join(scratchDir, 'icon-16.png'), width: 16, height: 16 },
  { path: path.join(scratchDir, 'icon-32.png'), width: 32, height: 32 },
  { path: path.join(publicDir, 'icon-48.png'), width: 48, height: 48 }
];

try {
  // Read all PNG files
  const images = pngFiles.map(img => {
    const data = fs.readFileSync(img.path);
    return {
      ...img,
      data,
      size: data.length
    };
  });

  const numImages = images.length;
  // Header size: 6 bytes
  // Directory entries: 16 bytes per image
  const headerSize = 6;
  const dirEntrySize = 16;
  const directorySize = numImages * dirEntrySize;
  const totalHeaderSize = headerSize + directorySize;

  // Allocate header buffer
  const outBuffer = Buffer.alloc(totalHeaderSize + images.reduce((acc, img) => acc + img.size, 0));

  // Write ICO header
  outBuffer.writeUInt16LE(0, 0); // Reserved
  outBuffer.writeUInt16LE(1, 2); // Image type (1 = ICO)
  outBuffer.writeUInt16LE(numImages, 4); // Number of images

  let currentOffset = totalHeaderSize;

  // Write directory entries
  images.forEach((img, index) => {
    const entryOffset = headerSize + index * dirEntrySize;
    
    // Width and height (0 means 256)
    outBuffer.writeUInt8(img.width === 256 ? 0 : img.width, entryOffset);
    outBuffer.writeUInt8(img.height === 256 ? 0 : img.height, entryOffset + 1);
    
    outBuffer.writeUInt8(0, entryOffset + 2); // Color palette count (0 if no palette)
    outBuffer.writeUInt8(0, entryOffset + 3); // Reserved
    outBuffer.writeUInt16LE(1, entryOffset + 4); // Color planes (1)
    outBuffer.writeUInt16LE(32, entryOffset + 6); // Bits per pixel (32)
    outBuffer.writeUInt32LE(img.size, entryOffset + 8); // Size of the image data in bytes
    outBuffer.writeUInt32LE(currentOffset, entryOffset + 12); // Offset of the image data from beginning of ICO

    // Copy PNG data into output buffer at current offset
    img.data.copy(outBuffer, currentOffset);
    currentOffset += img.size;
  });

  const targetPath = path.join(publicDir, 'favicon.ico');
  fs.writeFileSync(targetPath, outBuffer);
  console.log(`Successfully bundled and wrote true multi-res favicon.ico to ${targetPath}`);
  console.log(`Total ICO size: ${outBuffer.length} bytes`);
} catch (err) {
  console.error('Failed to bundle ICO file:', err);
  process.exit(1);
}
