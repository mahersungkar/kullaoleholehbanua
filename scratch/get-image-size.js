const https = require('https');
const fs = require('fs');
const path = require('path');

const url = 'https://kysknrflvevmnzhaziey.supabase.co/storage/v1/object/public/banners/banners/0.5920832079007532.webp';
const dest = path.join(__dirname, 'temp_banner.webp');

const file = fs.createWriteStream(dest);
https.get(url, function(response) {
  response.pipe(file);
  file.on('finish', function() {
    file.close(() => {
      console.log('Downloaded image.');
      try {
        // Read dimensions using a simple approach or simple library if available
        // Let's try to see the size of the downloaded file.
        const stats = fs.statSync(dest);
        console.log('File size:', stats.size);
        
        // Since we don't have image-size, we can just read the first few bytes of WebP to get dimensions,
        // or check if we can run a shell command like `identify` or similar, or just read it in JS.
        // For WebP:
        const buffer = fs.readFileSync(dest);
        // WebP has a header. Let's parse WebP dimensions.
        if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
          const type = buffer.toString('ascii', 12, 16);
          if (type === 'VP8 ') {
            const width = buffer.readUInt16LE(26) & 0x3fff;
            const height = buffer.readUInt16LE(28) & 0x3fff;
            console.log('VP8 Width:', width, 'Height:', height);
          } else if (type === 'VP8L') {
            // Lossless WebP
            const val = buffer.readUInt32LE(21);
            const width = (val & 0x3fff) + 1;
            const height = ((val >> 14) & 0x3fff) + 1;
            console.log('VP8L Width:', width, 'Height:', height);
          } else if (type === 'VP8X') {
            const width = (buffer.readUInt32LE(24) & 0xffffff) + 1;
            const height = (buffer.readUInt32LE(27) & 0xffffff) + 1;
            console.log('VP8X Width:', width, 'Height:', height);
          }
        }
      } catch (e) {
        console.error(e);
      }
    });
  });
}).on('error', function(err) {
  fs.unlink(dest, () => {});
  console.error(err);
});
