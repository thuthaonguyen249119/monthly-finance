// api.js — nơi DUY NHẤT gọi máy chủ (RULES 3, ARCHITECTURE 6.1).
// POST text/plain để tránh preflight; token không bao giờ đặt trên URL.

/** Lỗi khi gọi API. kind: 'config' | 'network' | 'parse' | 'server'. code chỉ có khi kind = 'server'. */
export class ApiError extends Error {
  constructor(kind, message, code = null) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.code = code;
  }
}

/** Tạo requestId mới. Gửi lại một lệnh ghi thì dùng lại requestId cũ (ARCHITECTURE 14). */
export function newRequestId() {
  return crypto.randomUUID();
}

/**
 * Gọi một action.
 * @param {string} apiUrl Địa chỉ /exec
 * @param {string} action Ví dụ 'spike.echo'
 * @param {object} [payload]
 * @param {{session?: string|null, requestId?: string, fetchImpl?: typeof fetch}} [opts]
 * @returns {Promise<{data: any, apiVersion: string|undefined}>}
 */
export async function callApi(apiUrl, action, payload = {}, opts = {}) {
  if (!apiUrl) throw new ApiError('config', 'Chưa cấu hình địa chỉ máy chủ (API_URL).');
  const fetchImpl = opts.fetchImpl || fetch;
  const body = JSON.stringify({
    action,
    session: opts.session ?? null,
    requestId: opts.requestId || newRequestId(),
    payload,
  });

  let res;
  try {
    res = await fetchImpl(apiUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body,
    });
  } catch (err) {
    throw new ApiError('network', 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.');
  }

  let json;
  try {
    json = await res.json();
  } catch (err) {
    throw new ApiError('parse', `Máy chủ trả về dữ liệu không đọc được (HTTP ${res.status}).`);
  }
  if (!json || typeof json !== 'object') {
    throw new ApiError('parse', 'Máy chủ trả về dữ liệu không đúng định dạng.');
  }
  if (json.ok !== true) {
    const e = json.error || {};
    throw new ApiError('server', e.message || 'Máy chủ báo lỗi.', e.code || 'INTERNAL');
  }
  return { data: json.data, apiVersion: json.apiVersion };
}
