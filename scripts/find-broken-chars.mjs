import fs from 'fs';

const content = fs.readFileSync('/vercel/share/v0-project/data/family-tree.ts', 'utf-8');

// Find the bio for 'self' member
const bioMatch = content.match(/id:\s*'self'[\s\S]*?bio:\s*'([\s\S]*?)(?:',\n\s*location)/);
if (bioMatch) {
  const bio = bioMatch[1];
  
  // Find characters that are outside normal ASCII/Latin range or are replacement chars
  for (let i = 0; i < bio.length; i++) {
    const code = bio.charCodeAt(i);
    const char = bio[i];
    
    // Check for replacement character, zero-width chars, or other problematic Unicode
    if (code === 0xFFFD || // replacement character
        (code >= 0x80 && code <= 0x9F) || // C1 control characters
        code === 0x200B || // zero-width space
        code === 0x200C || // zero-width non-joiner
        code === 0x200D || // zero-width joiner
        code === 0xFEFF || // BOM
        (code >= 0xD800 && code <= 0xDFFF) // surrogate pairs
    ) {
      const context = bio.substring(Math.max(0, i - 20), Math.min(bio.length, i + 20));
      console.log(`Position ${i}: char='${char}' code=U+${code.toString(16).toUpperCase().padStart(4, '0')} context="...${context}..."`);
    }
  }
  
  // Also search for common mojibake patterns
  const mojibakePatterns = [
    /[Ã][¡-¼]/g,  // Common UTF-8 decoded as Latin-1
    /\uFFFD/g,     // Replacement character
    /[\x80-\x9F]/g, // C1 control characters
  ];
  
  for (const pattern of mojibakePatterns) {
    let match;
    while ((match = pattern.exec(bio)) !== null) {
      const context = bio.substring(Math.max(0, match.index - 30), Math.min(bio.length, match.index + 30));
      console.log(`Mojibake at ${match.index}: matched='${match[0]}' context="...${context}..."`);
    }
  }
  
  // Check for the specific words from the screenshot
  const keywords = ['já', 'frente', 'emocional', 'mês', 'à praia'];
  for (const kw of keywords) {
    const idx = bio.indexOf(kw);
    if (idx !== -1) {
      const context = bio.substring(Math.max(0, idx - 10), Math.min(bio.length, idx + kw.length + 10));
      console.log(`Found '${kw}' at ${idx}: "${context}"`);
      // Print char codes around the match
      for (let j = idx; j < idx + kw.length; j++) {
        console.log(`  char[${j}]='${bio[j]}' code=U+${bio.charCodeAt(j).toString(16).toUpperCase().padStart(4, '0')}`);
      }
    } else {
      console.log(`'${kw}' NOT FOUND in bio`);
    }
  }
  
  // Print the paragraph about depression
  const paragraphs = bio.split('\\n\\n');
  console.log(`\nTotal paragraphs: ${paragraphs.length}`);
  for (let p = 0; p < paragraphs.length; p++) {
    if (paragraphs[p].includes('depress') || paragraphs[p].includes('R$ 1.000.000')) {
      console.log(`\n--- Paragraph ${p} ---`);
      console.log(paragraphs[p]);
      console.log('\n--- Char codes for this paragraph ---');
      for (let i = 0; i < paragraphs[p].length; i++) {
        const code = paragraphs[p].charCodeAt(i);
        if (code > 127) {
          console.log(`  pos ${i}: '${paragraphs[p][i]}' = U+${code.toString(16).toUpperCase().padStart(4, '0')}`);
        }
      }
    }
  }
} else {
  console.log('Bio not found');
}
