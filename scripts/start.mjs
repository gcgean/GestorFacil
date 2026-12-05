import { cpSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawn } from 'node:child_process';

const root = process.cwd();
const output = resolve(root, '.next/standalone');
if (!existsSync(resolve(output, 'server.js'))) {
  console.error('Execute npm run build antes de iniciar.');
  process.exit(1);
}
cpSync(resolve(root, 'public'), resolve(output, 'public'), { recursive: true });
cpSync(resolve(root, '.next/static'), resolve(output, '.next/static'), { recursive: true });
const server = spawn(process.execPath, [resolve(output, 'server.js')], {
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: process.env.PORT || '3180',
    HOSTNAME: '127.0.0.1',
    DATABASE_PATH: resolve(root, process.env.DATABASE_PATH || 'data/gestorfacil.sqlite'),
  },
});
server.on('exit', code => process.exit(code ?? 0));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.kill(signal));
