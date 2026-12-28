import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const port = Number(process.env.PORT ?? 4000);
const app = createApp();

app.listen(port, '127.0.0.1', () => {
  console.log(`PayLedger API running on http://localhost:${port}`);
});
