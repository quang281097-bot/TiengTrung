// node tools/dodo-map/build.cjs — ghép ảnh xem thử khu phố mở rộng 1512 × 1344.
// Chỉ đọc ảnh và atlas của game. Kết quả nằm trong output/dodo-map-mo-rong.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { spawnSync } = require('node:child_process');
const ts = require('typescript');

const root = path.resolve(__dirname, '../..');
const out = path.join(root, 'output/dodo-map-mo-rong');
const chrome = process.env.CHROME_BIN || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'dodo-map-'));
try {
  const atlas = ts.transpileModule(
    fs.readFileSync(path.join(root, 'src/app/game/map-editor/pixel/atlas.ts'), 'utf8'),
    { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } },
  ).outputText.replace(/^export /gm, '');
  const url = p => pathToFileURL(path.join(root, 'public/game', p)).href;
  const page = path.join(work, 'map.html');
  fs.writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;overflow:hidden}canvas{display:block}</style>
<canvas id="map" width="1512" height="1344"></canvas><script>
const SOURCE=${JSON.stringify(url('dodo-city-v2.jpg'))}, PLATE=${JSON.stringify(url('map-editor/pixel-ground.png'))};
${atlas}
${fs.readFileSync(path.join(__dirname, 'scene.js'), 'utf8')}
</script>`);
  fs.mkdirSync(out, { recursive: true });
  const image = path.join(out, 'ban-do-mo-rong.png');
  fs.rmSync(image, { force: true });
  const r = spawnSync(chrome, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--hide-scrollbars',
    '--force-device-scale-factor=1', '--force-color-profile=srgb', '--window-size=1512,1344', '--virtual-time-budget=20000',
    '--enable-logging=stderr', '--user-data-dir=' + path.join(work, 'profile'), '--screenshot=' + image, pathToFileURL(page).href],
  { encoding: 'utf8', windowsHide: true, timeout: 90000 });
  const errors = (r.stderr || '').split('\n').filter(l => l.includes('CONSOLE'));
  if (errors.length) throw new Error(errors.join('\n'));
  if (!fs.existsSync(image)) throw new Error('Chrome không tạo được ảnh. ' + (r.error ?? r.stderr));
  console.log(image);
} finally {
  fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
