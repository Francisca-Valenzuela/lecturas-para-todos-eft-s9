export default {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testPathIgnorePatterns: ['/node_modules/', '/cypress/'],
  moduleNameMapper: { '\\.css$': 'identity-obj-proxy' },
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx', '!src/mocks/browser.js', '!src/mocks/handlers.js'],
  coverageDirectory: 'coverage/unit',
  coverageThreshold: { global: { statements: 70, branches: 70, functions: 70, lines: 70 } },
}