// node tools/dodo-animation/run.cjs — dựng lại toàn bộ chuyển động nhân vật.
const { spawnSync } = require('node:child_process');
const { existsSync, mkdirSync, readFileSync, rmSync } = require('node:fs');
const { join, resolve } = require('node:path');
const work = resolve(__dirname, '../../tmp/dodo-animation');
const blend = join(__dirname, 'DoDo-Nhan-vat.blend');
const venv = resolve(__dirname, '../../.venv-listening/Scripts/python.exe');
const python = process.env.PYTHON || (existsSync(venv) ? venv : 'python');
const blender = process.env.BLENDER_BIN || (process.platform === 'win32'
  ? join(process.env.LOCALAPPDATA, 'Microsoft/WindowsApps/blender-launcher.exe') : 'blender');
const report = join(work, 'result.txt');
function run(exe, args) {
  const r = spawnSync(exe, args, { stdio: 'inherit', windowsHide: true });
  if (r.error || r.status) throw r.error ?? Error(exe + ' ' + r.status);
}
(async () => {
  mkdirSync(work, { recursive: true });
  rmSync(report, { force: true });
  run(python, [join(__dirname, 'prepare.py'), work]);
  const r = spawnSync(blender, ['-b', '--factory-startup', '-P', join(__dirname, 'build.py'), '--', work, blend],
    { stdio: 'ignore', windowsHide: true });
  if (r.error) throw r.error;
  // The Microsoft Store launcher can exit before Blender does.
  for (let i = 0; !existsSync(report) && i < 600; i++) await new Promise(ok => setTimeout(ok, 500));
  const status = existsSync(report) ? readFileSync(report, 'utf8') : 'Blender không trả kết quả.';
  if (status !== 'ok') throw Error(status);
  run(python, [join(__dirname, 'pack.py'), work]);
})().catch(e => { console.error(e); process.exitCode = 1; });
