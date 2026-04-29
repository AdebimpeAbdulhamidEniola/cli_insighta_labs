export default {
  // Plain JavaScript — no ts-jest needed
  testEnvironment: 'node',

  // Look for test files in __tests__ folders or *.test.js files
  testMatch: ['**/__tests__/**/*.js', '**/*.test.js'],

  // Don't test compiled output
  modulePathIgnorePatterns: ['dist'],
}