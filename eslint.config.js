'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const vue = require( 'eslint-plugin-vue' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	resources: [ 'resources/**' ],
	tests: [ 'tests/jest/**' ]
};

// Shared by resources and tests (was resources/.eslintrc.json)
const resourcesConfig = {
	// The vue/ rules below also apply to .js files
	plugins: { vue },
	rules: {
		'no-jquery/no-global-selector': 'warn',
		'no-jquery/no-sizzle': 'warn',
		'compat/compat': 'warn',
		'mediawiki/class-doc': 'warn',
		'mediawiki/no-vue-dynamic-i18n': 'warn',
		'vue/html-self-closing': [
			'error',
			{
				html: {
					void: 'never',
					normal: 'never',
					component: 'never'
				},
				svg: 'never',
				math: 'never'
			}
		],
		'vue/multi-word-component-names': 'off',
		'vue/no-v-html': 'off',
		'vue/no-undef-properties': 'off',
		'mediawiki/msg-doc': 'warn',
		'vue/no-unused-properties': 'warn',
		'no-jquery/no-extend': 'warn'
	}
};

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'vendor/',
		'coverage/',

		// Third-party libraries
		'resources/lib/',

		// Not linted: Jest and Storybook set-up files
		'jest.config.js',
		'jest.setup.js',
		'stories/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// jest.resolver.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.resources,
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ), resourcesConfig ]
	},

	// Jest tests
	{
		files: rootDirs.tests,
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ), resourcesConfig, wikimedia( 'jest' ) ],
		languageOptions: {
			// wikimedia/jest resets this to 'script'
			sourceType: 'commonjs'
		}
	}
] );
