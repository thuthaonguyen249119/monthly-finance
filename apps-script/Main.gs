/**
 * Main.gs — điểm vào web app (ARCHITECTURE 6.1, 7, 14).
 * T-103 (spike): chỉ có action `spike.echo`, KHÔNG đọc/ghi Sheets, KHÔNG trả dữ liệu tài chính.
 * Không log body, token hay nội dung người dùng gửi (RULES 8).
 */

const API_VERSION = '0.1.0-spike';
/** Giới hạn kích thước body (ký tự). PROPOSED, chốt lại ở T-104. */
const MAX_BODY_CHARS = 20000;
/** Độ dài tối đa của chuỗi được echo lại. */
const MAX_ECHO_CHARS = 200;

/**
 * Bảng action. Mỗi handler nhận payload (object) và trả `data`.
 * TODO(T-104): gỡ `spike.echo` hoặc đặt sau kiểm tra phiên; mọi action trừ `auth.login` phải có phiên hợp lệ.
 */
const ACTIONS_ = {
  'spike.echo': function (payload) {
    const msg = typeof payload.message === 'string' ? payload.message.slice(0, MAX_ECHO_CHARS) : '';
    return { echo: msg, serverTime: new Date().toISOString() };
  }
};

/**
 * GET chỉ báo dịch vụ đang chạy, không trả dữ liệu.
 * @return {GoogleAppsScript.Content.TextOutput}
 */
function doGet() {
  return jsonOut_({ ok: true, data: { status: 'alive', apiVersion: API_VERSION } });
}

/**
 * POST: body là chuỗi JSON gửi với Content-Type text/plain.
 * @param {GoogleAppsScript.Events.DoPost} e
 * @return {GoogleAppsScript.Content.TextOutput}
 */
function doPost(e) {
  const raw = e && e.postData && typeof e.postData.contents === 'string' ? e.postData.contents : '';
  return jsonOut_(handleRequest_(raw));
}

/**
 * Xử lý một request. Hàm không gọi dịch vụ Google để kiểm thử được bằng Node.
 * @param {string} raw Body thô
 * @return {{ok: boolean, data?: Object, error?: {code: string, message: string}, apiVersion: string}}
 */
function handleRequest_(raw) {
  try {
    if (!raw) return fail_('VALIDATION_ERROR', 'Thiếu nội dung yêu cầu.');
    if (raw.length > MAX_BODY_CHARS) return fail_('VALIDATION_ERROR', 'Yêu cầu quá lớn.');
    let req;
    try {
      req = JSON.parse(raw);
    } catch (err) {
      return fail_('VALIDATION_ERROR', 'Yêu cầu không phải JSON hợp lệ.');
    }
    if (!req || typeof req !== 'object' || Array.isArray(req)) {
      return fail_('VALIDATION_ERROR', 'Yêu cầu phải là một object JSON.');
    }
    if (typeof req.action !== 'string' || !Object.prototype.hasOwnProperty.call(ACTIONS_, req.action)) {
      return fail_('VALIDATION_ERROR', 'Action không hợp lệ.');
    }
    const payload = req.payload && typeof req.payload === 'object' && !Array.isArray(req.payload) ? req.payload : {};
    return { ok: true, data: ACTIONS_[req.action](payload), apiVersion: API_VERSION };
  } catch (err) {
    return fail_('INTERNAL', 'Lỗi máy chủ.');
  }
}

/**
 * @param {string} code Mã lỗi theo ARCHITECTURE 14
 * @param {string} message Thông báo cho người dùng
 */
function fail_(code, message) {
  return { ok: false, error: { code: code, message: message }, apiVersion: API_VERSION };
}

/** @param {Object} obj */
function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

if (typeof module !== 'undefined') {
  module.exports = { handleRequest_: handleRequest_, API_VERSION: API_VERSION, MAX_BODY_CHARS: MAX_BODY_CHARS };
}
