const fs = require('fs');
const content = fs.readFileSync('app/admin/settings/page.tsx', 'utf8');
const lines = content.split('\n');

let depth = 0;
lines.forEach((line, i) => {
    const opens = (line.match(/<div/g) || []).length;
    const closes = (line.match(/<\/div/g) || []).length;
    if (opens !== closes) {
        const oldDepth = depth;
        depth += opens - closes;
        console.log(`L${i+1} | D:${oldDepth}->${depth} | ${line.trim()}`);
    }
});
console.log('Final Depth:', depth);
