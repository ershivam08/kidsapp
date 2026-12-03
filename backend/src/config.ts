import 'dotenv/config';

export function getConfig() {
  const jwtSecret = process.env.JWT_SECRET ?? '';
  if (jwtSecret.length < 32) throw new Error('JWT_SECRET must be set to at least 32 characters (see .env.example)');
  return {
    port: Number(process.env.PORT ?? 4000),
    mongoUri: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/little-genius-kids',
    jwtSecret,
    setupToken: process.env.SETUP_TOKEN ?? '',
    corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(',').map((s) => s.trim()).filter(Boolean),
  };
}
