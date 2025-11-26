const fs = require('fs');
const path = 'src/pages/TalentPage.tsx';
const content = fs.readFileSync(path, 'utf8');
const lines = content.split(/\r?\n/);

// Lines to remove: 331 to 525 (1-based)
// Array indices: 330 to 524
const startLine = 331;
const endLine = 525;
const startIndex = startLine - 1;
const deleteCount = endLine - startLine + 1;

console.log(`Deleting lines ${startLine} to ${endLine} (${deleteCount} lines)`);
console.log(`Line ${startLine}: ${lines[startIndex]}`);
console.log(`Line ${endLine}: ${lines[startIndex + deleteCount - 1]}`);

lines.splice(startIndex, deleteCount);

fs.writeFileSync(path, lines.join('\n'));
console.log('Done.');
