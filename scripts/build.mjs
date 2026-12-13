import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const quizDir = path.join(rootDir, 'quiz-app');
const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

function run(cmd, args, cwd) {
  const result = isWin
    ? spawnSync('cmd.exe', ['/d', '/s', '/c', [cmd, ...args].join(' ')], {
        cwd,
        stdio: 'inherit'
      })
    : spawnSync(cmd, args, {
        cwd,
        stdio: 'inherit'
      });
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

if (!fs.existsSync(path.join(rootDir, 'node_modules'))) {
  console.log('[build] Installing root dependencies...');
  run(npmCmd, ['install'], rootDir);
}

if (!fs.existsSync(path.join(quizDir, 'node_modules'))) {
  console.log('[build] Installing quiz-app dependencies...');
  run(npmCmd, ['install'], quizDir);
}

console.log('[build] Building Stage 4 (quiz-app) into public/stages/forever-cards-anniversary...');
run(npmCmd, ['run', 'build'], quizDir);

console.log('[build] Building my-own-web static dist/...');
run(npmCmd, ['exec', '--', 'vite', 'build'], rootDir);

console.log('[build] Static production bundle ready at dist/');
