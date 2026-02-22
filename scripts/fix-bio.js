import { readFileSync, writeFileSync } from 'fs';

const filePath = './data/family-tree.ts';
const content = readFileSync(filePath, 'utf-8');

// Find the markers
const newEndIdx = content.indexOf('NEW_END_MARKER');
const oldEndIdx = content.indexOf('END_MARKER_TEMP');

console.log('NEW_END_MARKER at:', newEndIdx);
console.log('END_MARKER_TEMP at:', oldEndIdx);

if (newEndIdx < 0 || oldEndIdx < 0) {
  console.log('ERROR: Markers not found');
  console.log('Content around search area:');
  const searchIdx = content.indexOf('Terraplanagem');
  if (searchIdx >= 0) {
    console.log('Found Terraplanagem at:', searchIdx);
    console.log('Context:', JSON.stringify(content.substring(searchIdx - 50, searchIdx + 200)));
  }
  process.exit(1);
}

// Show what's between the markers (the old text to remove)
const oldText = content.substring(newEndIdx + 'NEW_END_MARKER'.length, oldEndIdx + 'END_MARKER_TEMP'.length);
console.log('\nOld text to remove:', JSON.stringify(oldText));

// Remove from NEW_END_MARKER through END_MARKER_TEMP (remove both markers and the old text between them)
const newContent = content.substring(0, newEndIdx) + content.substring(oldEndIdx + 'END_MARKER_TEMP'.length);

writeFileSync(filePath, newContent, 'utf-8');
console.log('\nFile updated successfully!');

// Verify
const verify = readFileSync(filePath, 'utf-8');
const terraIdx = verify.indexOf('Terraplanagem');
if (terraIdx >= 0) {
  console.log('\nVerification - text around Terraplanagem:');
  console.log(JSON.stringify(verify.substring(terraIdx - 20, terraIdx + 100)));
}
