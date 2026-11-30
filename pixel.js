/* Sport Share — Meta Pixel (đo hiệu quả quảng cáo Facebook/Instagram).
   - Dán mã Pixel ID (một dãy số) vào META_PIXEL_ID bên dưới. Để trống = tắt hoàn toàn.
   - Tự chạy, không hiện khung hỏi. Người dùng tắt được trong app: Tài khoản → Cookie đo lường quảng cáo.
   - Không gửi email, tên, số điện thoại hay dữ liệu hội lên Meta.
   Dùng chung cho landing (/) và app (/app/). */
(function () {
  var META_PIXEL_ID = '1175939798288632';

  var KEY = 'sportshare.consent.v1';
  var queue = [], loaded = false;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (loaded || !META_PIXEL_ID) return; loaded = true;
    /* mã chuẩn của Meta */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; t.onload = function () { status('ok'); }; t.onerror = function () { status('blocked'); }; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
    queue.forEach(function (a) { window.fbq.apply(null, a); }); queue = [];
  }

  /* ?pixeltest trên địa chỉ trang: hiện trạng thái Pixel để kiểm tra (không cần F12) */
  var TEST = /[?&]pixeltest/.test(location.search);
  function status(st) {
    if (!TEST) return;
    var d = document.getElementById('ss-pxtest') || document.createElement('div'); d.id = 'ss-pxtest';
    d.style.cssText = 'position:fixed;left:12px;right:12px;top:12px;z-index:10000;max-width:560px;margin:0 auto;border-radius:14px;padding:12px 16px;font:700 15px/1.45 system-ui,sans-serif;color:#fff;box-shadow:0 12px 30px -10px rgba(0,0,0,.6);background:' + (st === 'ok' ? '#12A150' : st === 'blocked' ? '#E5383B' : '#0B1D33');
    d.textContent = st === 'ok' ? '✅ Meta Pixel ' + META_PIXEL_ID + ' đã chạy, đã gửi PageView. Xem tab "Thử nghiệm sự kiện".'
      : st === 'blocked' ? '⛔ Trình duyệt hoặc tiện ích chặn quảng cáo đã chặn Meta Pixel. Thử tắt tiện ích chặn quảng cáo hoặc dùng điện thoại.'
      : st === 'no' ? 'ℹ️ Pixel đang tắt trên máy này (Tài khoản → Cookie đo lường quảng cáo).'
      : 'ℹ️ Đang tải Meta Pixel ' + (META_PIXEL_ID || '(chưa có ID)') + '…';
    document.body.appendChild(d);
  }

  /* SSPixel.track('CompleteRegistration', {...}) — sự kiện chuẩn; SSPixel.custom('CreateClub', {...}) — sự kiện tự đặt */
  function send(kind, name, params) {
    if (!META_PIXEL_ID || get() === 'no') return;
    var a = [kind, name, params || {}];
    if (loaded && window.fbq) window.fbq.apply(null, a); else queue.push(a);
  }

  window.SSPixel = {
    enabled: function () { return !!META_PIXEL_ID; },
    choice: function () { return get(); },
    track: function (n, p) { send('track', n, p); },
    custom: function (n, p) { send('trackCustom', n, p); },
    on: function () { return get() !== 'no'; },
    toggle: function () { if (get() === 'no') { set('yes'); load(); } else { set('no'); location.reload(); } }
  };

  function start() {
    if (TEST) { try { localStorage.removeItem(KEY); } catch (e) {} status('wait'); }
    if (get() !== 'no') load(); else status('no');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
