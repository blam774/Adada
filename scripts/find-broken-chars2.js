const fs = require('fs');

const content = fs.readFileSync('/vercel/share/v0-project/data/family-tree.ts', 'utf-8');

// Find all bio fields
const bioRegex = /bio:\s*[`'"]([\s\S]*?)[`'"]\s*[,}]/g;
let match;
let bioIndex = 0;

while ((match = bioRegex.exec(content)) !== null) {
  const bio = match[1];
  bioIndex++;
  
  // Check every character for non-ASCII
  let hasIssues = false;
  for (let i = 0; i < bio.length; i++) {
    const code = bio.charCodeAt(i);
    if (code > 127) {
      if (!hasIssues) {
        console.log(`\n=== Bio #${bioIndex} (starts at file pos ${match.index}) ===`);
        hasIssues = true;
      }
      const ctx = bio.substring(Math.max(0, i - 15), Math.min(bio.length, i + 15));
      console.log(`  pos ${i}: '${bio[i]}' U+${code.toString(16).toUpperCase().padStart(4, '0')} context: "${ctx}"`);
    }
  }
}

// Also search for specific problematic patterns in the raw content
console.log('\n=== Searching raw file for potential issues ===');

// Look for the specific text from screenshot
const searchTerms = ['já tinha', 'frente à', 'emocional', 'mês', 'depressão', 'reabilitação'];
for (const term of searchTerms) {
  const idx = content.indexOf(term);
  if (idx !== -1) {
    const ctx = content.substring(Math.max(0, idx - 5), Math.min(content.length, idx + term.length + 5));
    console.log(`Found '${term}' at ${idx}: "${ctx}"`);
  } else {
    console.log(`'${term}' NOT FOUND`);
  }
}

// Look for any character with code > 127 that might be broken
console.log('\n=== All non-ASCII chars in file ===');
const seen = new Set();
for (let i = 0; i < content.length; i++) {
  const code = content.charCodeAt(i);
  if (code > 127 && !seen.has(code)) {
    seen.add(code);
    console.log(`  '${content[i]}' U+${code.toString(16).toUpperCase().padStart(4, '0')} (first at pos ${i})`);
  }
}
