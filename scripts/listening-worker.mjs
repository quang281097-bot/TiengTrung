import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import nextEnv from '@next/env';

nextEnv.loadEnvConfig(process.cwd(), true);
const python = resolve('.venv-listening', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
if (!existsSync(python)) {
  console.error('Chưa cài môi trường nhận diện. Xem docs/listening.md.');
  process.exit(1);
}
const worker = spawn(python, [
  '-m', 'uvicorn', 'server:app', '--app-dir', 'workers/listening',
  '--host', '127.0.0.1', '--port', '8765', '--no-access-log',
], { stdio: 'inherit', windowsHide: true });
worker.on('exit', code => { process.exitCode = code ?? 1; });
for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => worker.kill(signal));
