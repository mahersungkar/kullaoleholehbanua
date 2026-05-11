const fs = require('fs');
const content = fs.readFileSync('app/admin/settings/page.tsx', 'utf8');

const tags = content.match(/<\/?([a-z0-9]+)/gi) || [];
const stack = [];

for (const tag of tags) {
    if (tag.startsWith('</')) {
        const tagName = tag.substring(2);
        if (stack.length === 0) {
            console.log('Extra closing tag:', tag);
        } else {
            const last = stack.pop();
            if (last !== tagName) {
                console.log('Mismatched tags:', last, tagName);
            }
        }
    } else {
        const tagName = tag.substring(1);
        // Ignore self-closing tags if they are in the list (but match only matches the start)
        // This is a bit naive because it doesn't check for />
        stack.push(tagName);
    }
}

console.log('Unclosed tags:', stack);
