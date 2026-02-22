import { readFileSync } from 'fs';

const content = readFileSync('data/family-tree.ts', 'utf-8');

// Find the bio string
const bioMatch = content.match(/bio: '(.*?)(?:',\n|\n\s*location)/s);
if (bioMatch) {
  const bio = bioMatch[1];
  
  // Find the area around "Fez e ensinou"
  const idx1 = bio.indexOf('Fez e ensinou o mercado');
  const idx2 = bio.indexOf('Fez e ensinou Antonio');
  const idx3 = bio.indexOf('Conseguiu os primeiros cargos');
  
  console.log("=== Around 'Fez e ensinou o mercado' ===");
  if (idx1 !== -1) {
    console.log("BEFORE (100 chars):", JSON.stringify(bio.substring(idx1 - 100, idx1)));
    console.log("TEXT:", JSON.stringify(bio.substring(idx1, idx1 + 120)));
  }
  
  console.log("\n=== Around 'Fez e ensinou Antonio' ===");
  if (idx2 !== -1) {
    console.log("BEFORE (100 chars):", JSON.stringify(bio.substring(idx2 - 100, idx2)));
    console.log("TEXT:", JSON.stringify(bio.substring(idx2, idx2 + 120)));
  }
  
  console.log("\n=== Around 'Conseguiu os primeiros' ===");
  if (idx3 !== -1) {
    console.log("BEFORE (100 chars):", JSON.stringify(bio.substring(idx3 - 100, idx3)));
    console.log("TEXT:", JSON.stringify(bio.substring(idx3, idx3 + 200)));
  }

  // Find the full paragraph containing these sentences
  const paragraphs = bio.split('\\n\\n');
  console.log("\n=== Number of paragraphs ===", paragraphs.length);
  paragraphs.forEach((p, i) => {
    if (p.includes('Fez e ensinou') || p.includes('Conseguiu os primeiros')) {
      console.log(`\n=== Paragraph ${i} (full) ===`);
      console.log(JSON.stringify(p));
    }
  });
}
