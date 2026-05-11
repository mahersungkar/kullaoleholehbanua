const fs = require('fs');
const content = fs.readFileSync('app/admin/settings/page.tsx', 'utf8');

let braceCount = 0;
let parenCount = 0;
let angleCount = 0;

for (let i = 0; i < content.length; i++) {
    const char = content[i];
    if (char === '{') braceCount++;
    if (char === '}') braceCount--;
    if (char === '(') parenCount++;
    if (char === ')') parenCount--;
}

console.log('Braces:', braceCount);
console.log('Parens:', parenCount);

// Simple JSX tag balance check would be harder, but let's see these first.
