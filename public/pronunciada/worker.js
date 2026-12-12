let scorerPromise;

function initialize() {
  if (!scorerPromise) {
    scorerPromise = new Promise((resolve, reject) => {
      self.Module = {
        locateFile: (name) => `/pronunciada/${name}`,
        onAbort: reject,
        onRuntimeInitialized: async () => {
          try {
            const files = await Promise.all([
              fetch('/pronunciada/models/model.onnx'),
              fetch('/pronunciada/models/pronunciada-zh.bin'),
              fetch('/pronunciada/targets.json'),
            ]);
            if (files.some((response) => !response.ok)) throw new Error('Không tải được mô hình.');
            const [model, language, targets] = await Promise.all([
              files[0].arrayBuffer(), files[1].arrayBuffer(), files[2].json(),
            ]);
            resolve({ scorer: createPronunciationScorer(Module, new Uint8Array(model), new Uint8Array(language)), targets });
          } catch (error) { reject(error); }
        },
      };
      try {
        importScripts('/pronunciada/pronunciada.js', '/pronunciada/pronunciada-wasm-main.js');
      } catch (error) { reject(error); }
    });
  }
  return scorerPromise;
}

self.onmessage = async ({ data }) => {
  try {
    const { scorer, targets } = await initialize();
    const target = targets[data.text];
    if (!target) throw new Error('Chưa có dữ liệu chấm cho nội dung này.');
    const result = scorer.score(data.samples, 16000, target, 0.5);
    if (result.error) throw new Error(result.error);
    self.postMessage({ result });
  } catch (error) {
    self.postMessage({ error: String(error) });
  }
};
