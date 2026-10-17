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

  source = source.replace(/(constructor\(([^)]*)\) \{\r?\n)([\s\S]*?)(\r?\n  \})/gm, (match, start, params, body, end) => {
    const names = [...params.matchAll(/private readonly (\w+):/g)].map((m) => m[1]);
    for (const name of names) {
      body = body.replace(new RegExp(`^    this\\.${name} = ${name};\\r?\\n`, 'gm'), '');
    }
    return `${start}${body}${end}`;
  });

  source = source.replace(/class (\w+) \{\r?\n([\s\S]*?)constructor\(([^)]*)\)/gm, (match, className, beforeCtor, params) => {
    for (const [, fieldName] of [...beforeCtor.matchAll(/^  private readonly (\w+): [^;]+;\r?$/gm)]) {
      if (new RegExp(`private readonly ${fieldName}:`).test(params)) {
        beforeCtor = beforeCtor.replace(new RegExp(`^  private readonly ${fieldName}: [^;]+;\\r?\\n`, 'm'), '');
      }
    }
    return `class ${className} {\n${beforeCtor}constructor(${params})`;
  });

  source = source.replace(/\r?\nInject\([^)]+\)\([^;]+;\r?\nInjectable\(\)\([^;]+;\r?\n/g, '\n');

  if (source.includes('this._providerMap') && !source.includes('private readonly _providerMap')) {
    source = source.replace(/class DeliveryService \{\r?\n/, 'class DeliveryService {\n  private readonly _providerMap: Record<string, YalidineAdapter | ZrExpressAdapter>;\n');
  }

  fs.writeFileSync(file, source);
}
