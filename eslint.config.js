import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
	globalIgnores(['dist']),
	{
		files: ['**/*.{js,jsx}'],
		extends: [
			js.configs.recommended,
			reactHooks.configs.flat.recommended,
			reactRefresh.configs.vite,
		],
		languageOptions: {
			globals: globals.browser,
			parserOptions: { ecmaFeatures: { jsx: true } },
		},
	},
	{
		// Customer code must never import from src/admin. main.jsx is the one
		// allowed bridge: it lazy-loads the admin app at /admin.
		files: ['src/**/*.{js,jsx}'],
		ignores: ['src/admin/**', 'src/main.jsx'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						{
							regex: '(^|/)admin(/|$)',
							message:
								'Customer code cannot import from src/admin. Put shared code in src/components or src/lib.',
						},
					],
				},
			],
		},
	},
]);
