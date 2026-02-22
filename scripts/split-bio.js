const { readFileSync, writeFileSync } = require('fs');
const { join } = require('path');

// The script runs in the project root
const filePath = join(process.cwd(), 'data', 'family-tree.ts');
console.log("Looking for:", filePath);

try {
  const content = readFileSync(filePath, 'utf-8');
  console.log("File found, length:", content.length);
  
  // Find the bio field
  const bioStart = content.indexOf("bio: '");
  if (bioStart === -1) {
    console.log("Bio not found");
    process.exit(1);
  }
  
  // Find end of bio string - look for closing quote + comma
  let bioEnd = -1;
  let i = bioStart + 6; // skip "bio: '"
  while (i < content.length) {
    if (content[i] === "'" && content[i-1] !== '\\') {
      bioEnd = i;
      break;
    }
    i++;
  }
  
  const bio = content.substring(bioStart + 6, bioEnd);
  console.log("Bio length:", bio.length);
  
  // Find all problematic characters
  for (let j = 0; j < bio.length; j++) {
    const code = bio.charCodeAt(j);
    if (code === 0xFFFD || (code >= 0xFFF0 && code <= 0xFFFF)) {
      const start = Math.max(0, j - 30);
      const end = Math.min(bio.length, j + 30);
      console.log(`\nU+${code.toString(16).toUpperCase()} at pos ${j}:`);
      console.log(`  Context: ${bio.substring(start, end)}`);
      console.log(`  Before: ${JSON.stringify(bio.substring(Math.max(0,j-10), j))}`);
      console.log(`  After: ${JSON.stringify(bio.substring(j+1, j+11))}`);
    }
  }
  
  // Write bio split by \n\n to a readable file
  const paragraphs = bio.split('\\n\\n');
  let output = '';
  paragraphs.forEach((p, idx) => {
    output += `=== PARAGRAPH ${idx} ===\n${p}\n\n`;
  });
  writeFileSync(join(process.cwd(), 'scripts', 'bio-output.txt'), output, 'utf-8');
  console.log("\nBio written to scripts/bio-output.txt with", paragraphs.length, "paragraphs");
  
} catch (e) {
  console.log("Error:", e.message);
  
  // Try to find the file
  const { execSync } = require('child_process');
  try {
    const result = execSync('find / -name "family-tree.ts" -not -path "*/node_modules/*" 2>/dev/null', { encoding: 'utf-8', timeout: 5000 });
    console.log("Found at:", result.trim());
  } catch (e2) {
    console.log("Find failed:", e2.message);
  }
}
