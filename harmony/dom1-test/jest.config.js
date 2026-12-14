module.exports = {
    testTimeout: 20000,
    reporters: [
        'default'
    ],
    watchPathIgnorePatterns: ['/node_modules/', '/dist/', '/.git/'],
    moduleFileExtensions: ['js', 'json'],
    rootDir: __dirname,
    testMatch: [
      "<rootDir>/pages/index/index.test.js"
    ],
    testPathIgnorePatterns: ['/node_modules/'],
		setupFilesAfterEnv: ['<rootDir>/jest-setup.js']
}
