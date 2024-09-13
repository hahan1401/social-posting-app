import pluginJs from '@eslint/js';
import pluginImport from 'eslint-plugin-import';
import pluginReact from 'eslint-plugin-react';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import pluginSimpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
  {
    files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: {
      import: pluginImport,
      'react-hooks': pluginReactHooks,
      'simple-import-sort': pluginSimpleImportSort,
    },
    rules: {
      'no-unused-vars': 2,
      '@typescript-eslint/naming-convention': [2, { selector: 'function', format: ['PascalCase', 'camelCase'] }],
      eqeqeq: 2,
      'no-lonely-if': 2,
      'no-restricted-imports': [2, { patterns: ['@/modules/*/*'] }],
      'no-unneeded-ternary': 2,
      'no-var': 2,
      'prefer-const': 2,
      'import/no-deprecated': 2,
      'import/no-duplicates': 2,
      'import/no-mutable-exports': 2,
      'import/no-unused-modules': 1,
      'simple-import-sort/exports': 2,
      'simple-import-sort/imports': [
        2,
        {
          groups: [['^react', '^@?\\w'], ['^(@\\/components)(/.*|$)', '^\\.((?!.(css|scss)).)*$'], ['^[^.]']],
        },
      ],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  pluginReact.configs.flat['jsx-runtime'],
];
