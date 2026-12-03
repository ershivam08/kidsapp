import mongoose from 'mongoose';
import fs from 'fs';
import { createApp } from './app';
import { getConfig } from './config';

async function main() {
  const cfg = getConfig();
  fs.mkdirSync('uploads', { recursive: true });
  await mongoose.connect(cfg.mongoUri);
  createApp(cfg).listen(cfg.port, () => console.log(`API listening on :${cfg.port}`));
}
main().catch((e) => { console.error(e.message); process.exit(1); });
