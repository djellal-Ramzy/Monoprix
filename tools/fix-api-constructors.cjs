const fs = require('fs');
const path = require('path');

const root = path.join('apps', 'api', 'src');
const paramTypes = {
  addressesService: 'AddressesService',
  authService: 'AuthService',
  brandsService: 'BrandsService',
  cartsService: 'CartsService',
  categoriesService: 'CategoriesService',
  cloudinaryService: 'CloudinaryService',
  codAdapter: 'CodAdapter',
  configService: 'ConfigService',
  jwtService: 'JwtService',
  mediaService: 'MediaService',
  ordersService: 'OrdersService',
  prisma: 'PrismaService',
  productsService: 'ProductsService',
  reflector: 'Reflector',
  reviewsService: 'ReviewsService',
  yalidineAdapter: 'YalidineAdapter',
  zrExpressAdapter: 'ZrExpressAdapter',
};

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

function fieldForAssignment(name, rhs, className) {
  if (name === 'logger') {
    if (rhs.startsWith('new Logger(')) {
      return '  private readonly logger: Logger;\n';
    }
    if (rhs.startsWith('winston.createLogger(')) {
      return '  private readonly logger: winston.Logger;\n';
    }
  }

  if (name === 'client') {
    return '  private readonly client: Redis;\n';
  }

  if (name === '_providerMap') {
    return '  private readonly _providerMap: Record<string, unknown>;\n';
  }

  if (name === 'baseUrl' || name === 'apiId' || name === 'apiToken') {
    return `  private readonly ${name}: string;\n`;
  }

  if (name === 'configService') {
    return '  private readonly configService: ConfigService;\n';
  }

  return null;
}

walk(root);

for (const file of files) {
  let source = fs.readFileSync(file, 'utf8');

  source = source.replace(
    /(class\s+(\w+)(?:\s+extends\s+[^{]+)?\s*\{\r?\n)([\s\S]*?)(  constructor\(([^)]*)\) \{\r?\n)([\s\S]*?)(\r?\n  \})/m,
    (match, classStart, className, beforeCtor, ctorStart, params, body, ctorEnd) => {
      const rawParams = params
        .split(',')
        .map((param) => param.trim())
        .filter(Boolean);

      const typedParams = rawParams.map((param) => {
        if (param.includes(':') || param.startsWith('private ') || param.startsWith('protected ') || param.startsWith('public ')) {
          return param;
        }

        const type = paramTypes[param];
        return type ? `private readonly ${param}: ${type}` : param;
      });

      let updatedBody = body;
      const fields = new Map();

      for (const param of rawParams) {
        if (paramTypes[param]) {
          updatedBody = updatedBody.replace(new RegExp(`^    this\\.${param} = ${param};\\r?\\n`, 'm'), '');
        }
      }

      updatedBody = updatedBody.replace(/^    this\.(\w+) = ([^\n;]+);/gm, (assignment, name, rhs) => {
        const field = fieldForAssignment(name, rhs, className);
        if (field && !beforeCtor.includes(` ${name}:`) && !beforeCtor.includes(` ${name} =`)) {
          fields.set(name, field);
        }
        return assignment;
      });

      const fieldBlock = [...fields.values()].join('');
      return `${classStart}${beforeCtor}${fieldBlock}${ctorStart.replace(params, typedParams.join(', '))}${updatedBody}${ctorEnd}`;
    },
  );

  fs.writeFileSync(file, source);
}
