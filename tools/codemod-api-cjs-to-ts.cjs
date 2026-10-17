const fs = require('fs');
const path = require('path');

const root = path.join('apps', 'api', 'src');
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const filePath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(filePath);
    } else if (filePath.endsWith('.ts')) {
      files.push(filePath);
    }
  }
}

walk(root);

for (const file of files) {
  let source = fs.readFileSync(file, 'utf8');

  source = source.replace(
    /^const \{([\s\S]*?)\} = require\('cloudinary'\)\.v2;$/gm,
    (_match, name) => `import { v2 as ${name.trim()} } from 'cloudinary';`,
  );

  source = source.replace(
    /^const \{([\s\S]*?)\} = require\('([^']+)'\);$/gm,
    (_match, names, moduleName) =>
      `import { ${names.replace(/\s+/g, ' ').trim()} } from '${moduleName}';`,
  );

  source = source.replace(
    /^const (\w+) = require\('crypto'\);$/gm,
    (_match, name) => `import * as ${name} from 'crypto';`,
  );

  source = source.replace(
    /^const (\w+) = require\('([^']+)'\);$/gm,
    (_match, name, moduleName) => `import ${name} from '${moduleName}';`,
  );

  source = source.replace(/\nmodule\.exports = \{([\s\S]*?)\};\s*$/m, (match, names) => {
    const compact = names.replace(/\s+/g, '').replace(/,$/, '');
    if (!/^[A-Za-z_$][\w$]*(,[A-Za-z_$][\w$]*)*$/.test(compact)) {
      return match;
    }

    return `\nexport { ${compact.split(',').join(', ')} };\n`;
  });

  fs.writeFileSync(file, source);
}
