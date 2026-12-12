/** @type {import('jest').Config} */
module.exports = {
  // TypeScript is transpiled by babel-jest using the Babel config in
  // package.json (the same one webpack uses). Type checking is performed
  // separately by `npm run typecheck` (tsc --noEmit), which `npm test` runs
  // first, since TypeScript 7 no longer exposes the compiler API ts-jest needs.
  testEnvironment: 'jsdom',
  testEnvironmentOptions: {
    customExportConditions: [''],
  },
  setupFiles: ['<rootDir>/spec/jest.setup.js'],
  // css-what >= 8 (forced via package.json overrides to fix a security
  // advisory) is ESM-only, and Jest can't require() it from inline-css's CJS
  // dependency chain (cheerio-select/css-select). Compile just that package to
  // CJS. It needs an inline Babel config because the package.json "babel" key
  // doesn't apply inside node_modules.
  transform: {
    'node_modules/css-what/.+\\.js$': [
      'babel-jest',
      { configFile: false, babelrc: false, presets: [['@babel/preset-env', { targets: { node: 'current' } }]] },
    ],
    '\\.[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/(?!css-what/)'],
};
