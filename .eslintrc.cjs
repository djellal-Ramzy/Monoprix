module.exports = {
  root: true,
  ignorePatterns: ['node_modules/', 'dist/', '.next/', 'coverage/'],
  env: {
    node: true,
    es2022: true,
  },
  extends: ['eslint:recommended', 'plugin:@next/next/recommended'],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  settings: {
    react: {
      version: 'detect',
    },
    next: {
      rootDir: ['apps/admin/', 'apps/storefront/'],
    },
  },
  rules: {
    '@next/next/no-html-link-for-pages': 'off',
    'no-console': 'off',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
  },
  overrides: [
    {
      files: ['apps/admin/**/*.js', 'apps/storefront/**/*.js', 'packages/ui/**/*.js'],
      extends: ['plugin:react/recommended', 'plugin:react/jsx-runtime'],
      env: {
        browser: true,
        node: true,
      },
      rules: {
        'react/prop-types': 'off',
      },
    },
    {
      files: ['apps/api/**/*.js'],
      parser: '@babel/eslint-parser',
      env: { node: true },
      parserOptions: {
        requireConfigFile: false,
        sourceType: 'script',
        babelOptions: {
          plugins: [['@babel/plugin-syntax-decorators', { legacy: true }]],
        },
      },
      rules: {
        'no-unused-vars': 'off',
      },
    },
  ],
};
