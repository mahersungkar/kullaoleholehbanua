const fs = require('fs');
const path = require('path');

const logoPath = path.join(__dirname, '..', 'public', 'kulla_logo.png');

if (!fs.existsSync(logoPath)) {
  console.log('Logo file not found at:', logoPath);
  process.exit(1);
}

const buffer = fs.readFileSync(logoPath);

// Let's check PNG dimensions
if (buffer.toString('ascii', 1, 4) === 'PNG') {
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  console.log('PNG Logo dimensions:', width, 'x', height);
} else {
  console.log('Not a standard PNG file.');
}
