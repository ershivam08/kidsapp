module.exports = { preset: 'ts-jest', testEnvironment: 'node', roots: ['<rootDir>/__tests__'], globals: { 'ts-jest': { tsconfig: { rootDir: '.', esModuleInterop: true, strict: true } } } };
