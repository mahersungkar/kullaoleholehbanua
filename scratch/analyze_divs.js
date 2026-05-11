const fs = require('fs');
const content = fs.readFileSync('app/admin/settings/page.tsx', 'utf8');
const returnIndex = content.indexOf('return (');
const returnPart = content.substring(returnIndex);
const lines = returnPart.split('\n');

let depth = 0;
lines.forEach((line, i) => {
    const opens = (line.match(/<div/g) || []).length;
    const closes = (line.match(/<\/div/g) || []).length;
    const oldDepth = depth;
    depth += opens - closes;
    if (opens !== closes) {
        console.log(`Line ${i + 363}: depth ${oldDepth} -> ${depth} | ${line.trim()}`);
    }
});

console.log('Final depth:', depth);
