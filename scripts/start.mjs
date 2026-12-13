import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const quizDir = path.join(rootDir, 'quiz-app');
const quizDistIndex = path.join(rootDir, 'public', 'stages', 'forever-cards-anniversary', 'index.html');
const rootDistIndex = path.join(rootDir, 'dist', 'index.html');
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

function getLatestMtimeMs(targetPath) {
  if (!fs.existsSync(targetPath)) return 0;
  const stat = fs.statSync(targetPath);
  if (!stat.isDirectory()) return stat.mtimeMs;
  let latest = stat.mtimeMs;
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
    const full = path.join(targetPath, entry.name);
    latest = Math.max(latest, getLatestMtimeMs(full));
  }
  return latest;
}

// 1. Install dependencies if missing
if (!fs.existsSync(path.join(rootDir, 'node_modules'))) {
  console.log('[start] Installing root dependencies...');
  run(npmCmd, ['install'], rootDir);
}

if (!fs.existsSync(path.join(quizDir, 'node_modules'))) {
  console.log('[start] Installing quiz-app dependencies...');
  run(npmCmd, ['install'], quizDir);
}

// 2. Build Stage 4 (quiz-app) if missing or stale
const quizBuildMtime = fs.existsSync(quizDistIndex) ? fs.statSync(quizDistIndex).mtimeMs : 0;
const quizSrcMtime = Math.max(
  getLatestMtimeMs(path.join(quizDir, 'src')),
  getLatestMtimeMs(path.join(quizDir, 'index.html')),
  getLatestMtimeMs(path.join(quizDir, 'vite.config.ts')),
  getLatestMtimeMs(path.join(quizDir, 'package.json'))
);

let builtQuiz = false;
if (!quizBuildMtime || quizSrcMtime > quizBuildMtime) {
  console.log('[start] Building quiz-app (missing or stale)...');
  run(npmCmd, ['run', 'build'], quizDir);
  builtQuiz = true;
}

// 3. Build root dist/ if missing or stale
const rootDistMtime = fs.existsSync(rootDistIndex) ? fs.statSync(rootDistIndex).mtimeMs : 0;
const rootSrcMtime = Math.max(
  getLatestMtimeMs(path.join(rootDir, 'index.html')),
  getLatestMtimeMs(path.join(rootDir, 'vite.config.mjs')),
  getLatestMtimeMs(path.join(rootDir, 'public'))
);

if (builtQuiz || !rootDistMtime || rootSrcMtime > rootDistMtime) {
  console.log('[start] Building static dist/ bundle...');
  run(npmCmd, ['exec', '--', 'vite', 'build'], rootDir);
}

// 4. Start the unified server
await import('../server.mjs');
