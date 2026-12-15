import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));

function run(program, args, capture = false) {
  const result = spawnSync(program, args, {
    stdio: ['inherit', capture ? 'pipe' : 'inherit', 'inherit'],
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${program} kết thúc với mã ${result.status ?? result.signal}.`);
  return result.stdout;
}

const git = (...args) => run('git', args, true).trimEnd();
const branch = () => git('symbolic-ref', '--short', 'HEAD');

// Windows launches npm and npx through .cmd wrappers. Only fixed commands go to cmd.exe.
function npm(command, args) {
  if (process.platform === 'win32') {
    run('cmd.exe', ['/d', '/c', command + '.cmd', ...args]);
  } else {
    run(command, args);
  }
}

function snapshot() {
  const status = git('status', '--porcelain=v1', '--no-renames', '-z', '-uall');
  const hash = createHash('sha256').update(status);
  for (const entry of status.split('\0').filter(Boolean)) {
    const file = entry.slice(3);
    if (!existsSync(file)) continue;
    if (/(^|\/)\.env(?!\.example$)|\.(pem|p12|pfx|key)$/i.test(file)) {
      throw new Error('Hãy loại file cấu hình riêng tư khỏi danh sách commit. ' + file);
    }
    hash.update(readFileSync(file));
  }
  return hash.digest('hex');
}

function deploy() {
  const project = JSON.parse(readFileSync('.vercel/project.json', 'utf8'));
  if (project.projectName !== 'chinese-learning-learner' || !project.projectId || !project.orgId) {
    throw new Error('Kiểm tra liên kết Vercel của dự án DoDo.');
  }
  const current = branch();
  const head = git('rev-parse', 'HEAD');
  git('remote', 'get-url', '--push', 'origin');
  if (git('rev-parse', '--show-prefix') || git('ls-files', '--unmerged') ||
      ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'rebase-apply', 'rebase-merge']
        .some(name => existsSync(git('rev-parse', '--git-path', name)))) {
    throw new Error('Kiểm tra thư mục gốc và hoàn tất thao tác Git đang dang dở.');
  }

  console.log(`DoDo • ${current} → origin/${current} → Vercel Production`);
  run('git', ['status', '--short']);
  const before = snapshot();
  console.log('\n[1/3] Build');
  npm('npm', ['run', 'build']);
  if (branch() !== current || git('rev-parse', 'HEAD') !== head || snapshot() !== before) {
    throw new Error('Mã nguồn hoặc nhánh đã thay đổi trong lúc build. Hãy chạy lại.');
  }

  console.log('\n[2/3] Commit và push');
  run('git', ['add', '--all']);
  if (git('diff', '--cached', '--name-only')) {
    run('git', ['commit', '-m', `deploy: ${current} ${new Date().toISOString()}`]);
  }
  const commit = git('rev-parse', 'HEAD');
  run('git', ['push', 'origin', `${commit}:refs/heads/${current}`]);
  if (branch() !== current || git('rev-parse', 'HEAD') !== commit || git('status', '--porcelain')) {
    throw new Error('Đã push nhưng thư mục làm việc đã thay đổi. Hãy chạy lại để triển khai đúng bản.');
  }

  console.log('\n[3/3] Vercel Production');
  npm('npx', ['--yes', 'vercel@69.2.0', 'deploy', '--prod', '--yes', '--non-interactive']);
  console.log(`\nĐã triển khai ${commit.slice(0, 8)} lên https://dodotiengtrung.com`);
}

try {
  deploy();
} catch (error) {
  console.error('\nĐã dừng triển khai.', error.message);
  process.exitCode = 1;
}
