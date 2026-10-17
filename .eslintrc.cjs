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
      files: ['**/*.ts', '**/*.tsx'],
      parser: '@typescript-eslint/parser',
      plugins: ['@typescript-eslint'],
      extends: ['plugin:@typescript-eslint/recommended'],
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
      rules: {
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      },
    },
    {
      files: [
        'apps/admin/**/*.{js,jsx,ts,tsx}',
        'apps/storefront/**/*.{js,jsx,ts,tsx}',
        'packages/ui/**/*.{js,jsx,ts,tsx}',
      ],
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
      files: ['apps/api/**/*.ts', 'packages/shared/**/*.ts'],
      env: { node: true },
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
