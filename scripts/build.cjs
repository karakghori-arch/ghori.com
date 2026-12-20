const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'build');
const excluded = new Set(['.git', '.github', '.vs', 'build', 'dist', 'New folder', 'New folder (2)', 'scripts', 'test', 'tests', 'node_modules']);

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

function copyEntry(entry) {
  const source = path.join(root, entry.name);
  const destination = path.join(output, entry.name);
  fs.cpSync(source, destination, {
    recursive: true,
    force: true,
    preserveTimestamps: true,
    filter: (sourcePath) => !sourcePath.toLowerCase().endsWith('.mov'),
  });
}

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (!excluded.has(entry.name) && entry.name !== 'build.log') copyEntry(entry);
}

fs.copyFileSync(path.join(root, '.nojekyll'), path.join(output, '.nojekyll'));

let fileCount = 0;
function countFiles(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) countFiles(entryPath);
    else fileCount += 1;
  }
}
countFiles(output);
console.log(`Built ${fileCount} static files in ${output}`);
