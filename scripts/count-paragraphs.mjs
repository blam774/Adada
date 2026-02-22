import { readFileSync } from 'fs';

const file = readFileSync('/vercel/share/v0-project/data/family-tree.ts', 'utf-8');

// Extract the bio string
const bioMatch = file.match(/bio: '([\s\S]*?)(?:',\n)/);
if (bioMatch) {
  const bio = bioMatch[1];
  const sections = bio.split('\\n\\n');
  sections.forEach((s, i) => {
    const preview = s.substring(0, 80).replace(/\\n/g, ' ');
    console.log(`[${i}]: ${preview}...`);
  });
  console.log(`\nTotal paragraphs: ${sections.length}`);
}
