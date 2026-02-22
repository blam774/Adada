import { readFileSync } from 'fs';

const content = readFileSync('/vercel/share/v0-project/data/family-tree.ts', 'utf-8');

// Find the area around "tinha mais"
const idx = content.indexOf('tinha mais');
if (idx === -1) {
  console.log('Not found');
} else {
  // Show 30 chars before
  const start = Math.max(0, idx - 30);
  const end = Math.min(content.length, idx + 40);
  const slice = content.slice(start, end);
  console.log('Slice:', JSON.stringify(slice));
  
  // Show char codes
  for (let i = start; i < end; i++) {
    const ch = content[i];
    const code = content.charCodeAt(i);
    if (code > 127 || (code < 32 && code !== 10)) {
      console.log(`Position ${i - start}: char='${ch}' code=${code} hex=0x${code.toString(16)}`);
    }
  }
}

// Also find all occurrences of "j" followed by non-ascii near "tinha"
const regex = /j[^\x00-\x7F]+\s*tinha/g;
let match;
while ((match = regex.exec(content)) !== null) {
  console.log('Match:', JSON.stringify(match[0]), 'at index', match.index);
  for (let i = 0; i < match[0].length; i++) {
    console.log(`  char[${i}]='${match[0][i]}' code=${match[0].charCodeAt(i)} hex=0x${match[0].charCodeAt(i).toString(16)}`);
  }
}
