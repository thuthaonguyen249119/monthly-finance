// spike.js — trang thử kết nối của T-103. Gỡ khi có giao diện thật (T-302).
import { API_URL } from '../config.js';
import { callApi, ApiError } from './api.js';

const out = document.getElementById('spike-result');

/** Hiển thị kết quả bằng textContent (chống XSS, ARCHITECTURE 6). */
function show(lines) {
  out.textContent = lines.join('\n');
}

async function run(action, payload, expectOk) {
  show(['Đang gọi máy chủ…']);
  const started = performance.now();
  try {
    const { data, apiVersion } = await callApi(API_URL, action, payload);
    const ms = Math.round(performance.now() - started);
    show([
      expectOk ? 'ĐẠT: nhận được JSON thành công.' : 'KHÔNG ĐẠT: lẽ ra máy chủ phải báo lỗi.',
      `Thời gian: ${ms} ms`,
      `apiVersion: ${apiVersion}`,
      `Dữ liệu: ${JSON.stringify(data)}`,
    ]);
  } catch (err) {
    const ms = Math.round(performance.now() - started);
    if (err instanceof ApiError && err.kind === 'server' && !expectOk) {
      show(['ĐẠT: máy chủ trả JSON lỗi đúng cách.', `Thời gian: ${ms} ms`, `Mã lỗi: ${err.code}`, `Thông báo: ${err.message}`]);
    } else {
      const kind = err instanceof ApiError ? err.kind : 'unknown';
      show(['KHÔNG ĐẠT.', `Loại lỗi: ${kind}`, `Mã lỗi: ${err.code || '-'}`, `Thông báo: ${err.message}`]);
    }
  }
}

document.getElementById('spike-ok').addEventListener('click', () => run('spike.echo', { message: 'xin chào' }, true));
document.getElementById('spike-bad').addEventListener('click', () => run('khong.ton.tai', {}, false));

if (!API_URL) show(['Chưa cấu hình API_URL trong web/config.js.']);
