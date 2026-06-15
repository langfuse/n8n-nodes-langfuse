import baseConfig from './eslint.config.mjs';

/**
 * Stricter config used by `prepublishOnly`: re-enables the checks that are
 * tolerated during development but must pass before publishing to npm.
 */
export default [
	...baseConfig,
	{
		files: ['package.json'],
		rules: {
			'n8n-nodes-base/community-package-json-name-still-default': 'error',
		},
	},
];
