const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    files: ['js/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser, module: 'writable' },
    },
  },
  {
    // app.js는 calc.js가 만든 calculate 함수를 가져다 씁니다.
    files: ['js/app.js'],
    languageOptions: { globals: { calculate: 'readonly' } },
  },
  {
    files: ['tests/**/*.js', 'eslint.config.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
];
