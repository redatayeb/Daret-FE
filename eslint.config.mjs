import eslint from '@eslint/js';
import angular from 'angular-eslint';
import prettierConfig from 'eslint-config-prettier';
import boundaries from 'eslint-plugin-boundaries';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['dist/**', 'out-tsc/**', 'node_modules/**', '.angular/**'],
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.strictTypeChecked,
      ...angular.configs.tsRecommended,
      prettierConfig,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      boundaries,
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },
      },
      'boundaries/elements': [
        { type: 'core', pattern: 'src/app/core/*' },
        { type: 'shared', pattern: 'src/app/shared/*' },
        {
          type: 'domain',
          pattern: 'src/app/features/*/domain/*',
          capture: ['feature'],
        },
        {
          type: 'application',
          pattern: 'src/app/features/*/application/*',
          capture: ['feature'],
        },
        {
          type: 'infrastructure',
          pattern: 'src/app/features/*/infrastructure/*',
          capture: ['feature'],
        },
        {
          type: 'presentation',
          pattern: 'src/app/features/*/presentation/*',
          capture: ['feature'],
        },
      ],
    },
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'app', style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'app', style: 'kebab-case' },
      ],
      '@angular-eslint/component-max-inline-declarations': [
        'error',
        { template: 0, styles: 0 },
      ],
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              from: 'domain',
              allow: [['domain', { feature: '${from.feature}' }]],
            },
            {
              from: 'application',
              allow: [
                ['domain', { feature: '${from.feature}' }],
                ['application', { feature: '${from.feature}' }],
                'shared',
                'core',
              ],
            },
            {
              from: 'infrastructure',
              allow: [
                ['domain', { feature: '${from.feature}' }],
                ['infrastructure', { feature: '${from.feature}' }],
                'shared',
                'core',
              ],
            },
            {
              from: 'presentation',
              allow: [
                ['application', { feature: '${from.feature}' }],
                ['presentation', { feature: '${from.feature}' }],
                'shared',
                'core',
              ],
            },
            {
              from: 'shared',
              allow: ['shared'],
            },
            {
              from: 'core',
              allow: ['core', 'shared', 'application', 'infrastructure', 'presentation'],
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/app/features/*/domain/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@angular/*', 'rxjs', 'rxjs/*'],
              message: 'Domain layer must remain pure TypeScript with no Angular or RxJS imports.',
            },
            {
              group: ['../application/*', '../infrastructure/*', '../presentation/*'],
              message: 'Domain layer cannot depend on outer layers.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {},
  },
);
