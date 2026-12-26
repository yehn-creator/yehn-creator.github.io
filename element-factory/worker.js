// 변환 작업을 화면과 따로 돌려서 페이지가 멈추지 않게 해요.
import init, { to_svg } from './vtracer.js';
const ready = init({ module_or_path: new URL('./vtracer.wasm', import.meta.url) });
self.onmessage = async e => {
  const { id, pixels, width, height, config } = e.data;
  try {
    await ready;
    const svg = to_svg(pixels, width, height, config);
    self.postMessage({ id, svg });
  } catch (err) {
    self.postMessage({ id, error: String(err && err.message || err) });
  }
};
