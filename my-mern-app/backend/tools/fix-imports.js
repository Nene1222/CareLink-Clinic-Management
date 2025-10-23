import fs from 'fs';
import path from 'path';

const root = path.resolve('.');
const extensions = ['.js'];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules') continue;
      walk(full);
    } else if (e.isFile() && full.endsWith('.js')) {
      fixFile(full);
    }
  }
}

function fixFile(file) {
  let src = fs.readFileSync(file, 'utf8');
  const regex = /from\s+(['"])(\.\/[^'";]+?)\1/g;
  let changed = false;
  src = src.replace(regex, (match, quote, relPath) => {
    if (relPath.endsWith('.js')) return match;
    changed = true;
    return `from ${quote}${relPath}.js${quote}`;
  });
  if (changed) {
    fs.writeFileSync(file, src, 'utf8');
    console.log('Updated imports in', file);
  }
}

walk(root);
console.log('Done.');