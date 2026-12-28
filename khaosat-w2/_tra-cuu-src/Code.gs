// Tra cứu nhóm NCKH – Workshop 2 (v6: mã gửi qua email; trang GitHub Pages gọi qua doPost; báo rõ khi email không có trong danh sách; nhóm = Nhóm lớn » Chủ đề, cột G NhomChuDe)
// Triển khai: Execute as = Me; Who has access = Anyone
const SHEET_NAME = 'DuLieu';
const CODE_TTL = 600;          // mã có hiệu lực 10 phút
const MAX_SEND_PER_HOUR = 3;   // tối đa 3 mã/email/giờ
const MAX_TRIES = 5;           // nhập sai tối đa 5 lần/mã
const NOT_FOUND_MSG = 'Email không nằm trong danh sách thành viên được xếp nhóm. Nếu bạn có tham gia ghép nhóm và cung cấp thông tin cho BTC, vui lòng sử dụng email đã cung cấp cho BTC hoặc liên hệ lại BTC chương trình.';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Nhóm nghiên cứu của tôi')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Trang khảo sát W2 trên GitHub Pages gọi vào đây (POST, nội dung JSON dạng text/plain)
function doPost(e) {
  let r;
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.action === 'request') r = requestCode(d.email);
    else if (d.action === 'verify') r = verifyCode(d.email, d.code);
    else r = { ok: false, msg: 'Yêu cầu không hợp lệ.' };
  } catch (err) {
    console.error('doPost: ' + err);
    r = { ok: false, msg: 'Có lỗi, vui lòng thử lại.' };
  }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

function rows_() {
  return SpreadsheetApp.getActive().getSheetByName(SHEET_NAME)
    .getDataRange().getDisplayValues().slice(1)
    .filter(r => r[0])
    .map(r => ({ name: r[1], login: norm_(r[2]), phone: r[3], mail: r[4], mailNorm: norm_(r[4]),
                 topics: r[5].split('·').map(s => s.trim()).filter(Boolean),
                 subs: String(r[6] || '').split(';').map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean) }));
}
function norm_(s) { return String(s || '').trim().toLowerCase(); }
function findMe_(rows, email) {
  return rows.find(r => email && (r.login === email ||
    r.mailNorm.split(/[\/;,\s]+/).filter(Boolean).indexOf(email) >= 0));
}

function requestCode(emailRaw) {
  const email = norm_(emailRaw);
  const generic = { ok: true, msg: 'Mã xác nhận đã được gửi tới email của bạn. Vui lòng kiểm tra hộp thư (cả mục Spam).' };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, msg: 'Email chưa đúng định dạng.' };
  const cache = CacheService.getScriptCache();
  const cntKey = 'cnt_' + email;
  const cnt = Number(cache.get(cntKey) || 0);
  if (cnt >= MAX_SEND_PER_HOUR) return { ok: false, msg: 'Bạn đã yêu cầu mã quá nhiều lần. Vui lòng thử lại sau 1 giờ.' };
  cache.put(cntKey, String(cnt + 1), 3600);
  const me = findMe_(rows_(), email);
  if (!me) return { ok: false, msg: NOT_FOUND_MSG };
  const code = String(Math.floor(100000 + Math.random() * 900000));
  cache.put('code_' + email, JSON.stringify({ code: code, tries: 0 }), CODE_TTL);
  try {
    MailApp.sendEmail({
      to: email,
      subject: 'Mã xác nhận tra cứu nhóm nghiên cứu – Workshop 2: ' + code,
      htmlBody: 'Chào ' + me.name + ',<br><br>Mã xác nhận để xem nhóm nghiên cứu của bạn là: <b style="font-size:20px">' + code +
        '</b><br>Mã có hiệu lực trong 10 phút. Nếu bạn không yêu cầu, vui lòng bỏ qua email này.<br><br>Ban Tổ chức Workshop Nâng cao năng lực công bố quốc tế – Khoa Y',
      name: 'BTC Workshop – Khoa Y'
    });
  } catch (e) {
    console.error('requestCode: gui email that bai: ' + e);
    cache.remove('code_' + email);
    return { ok: false, msg: 'Hệ thống chưa gửi được email lúc này. Vui lòng thử lại sau ít phút hoặc liên hệ Ban Tổ chức.' };
  }
  return generic;
}

function verifyCode(emailRaw, codeRaw) {
  const email = norm_(emailRaw), code = String(codeRaw || '').replace(/\D/g, '');
  const cache = CacheService.getScriptCache();
  const raw = cache.get('code_' + email);
  if (!raw) return { ok: false, msg: 'Mã đã hết hạn hoặc chưa được gửi. Vui lòng yêu cầu mã mới.' };
  const st = JSON.parse(raw);
  if (st.code !== code) {
    st.tries++;
    if (st.tries >= MAX_TRIES) { cache.remove('code_' + email); return { ok: false, msg: 'Nhập sai quá nhiều lần. Vui lòng yêu cầu mã mới.' }; }
    cache.put('code_' + email, JSON.stringify(st), CODE_TTL);
    return { ok: false, msg: 'Mã chưa đúng, vui lòng kiểm tra lại.' };
  }
  cache.remove('code_' + email);
  const rows = rows_();
  const me = findMe_(rows, email);
  if (!me) return { ok: false, msg: 'Không tìm thấy thông tin. Vui lòng liên hệ Ban Tổ chức.' };
  const card = r => ({ name: r.name, phone: r.phone, mail: r.login || r.mail });
  // Cột G (NhomChuDe): mỗi mục "Nhóm X · ... » Chủ đề", cách nhau bằng dấu ;
  // Thành viên cùng nhóm = cùng nhóm lớn VÀ cùng chủ đề.
  if (me.subs.length) return { ok: true, name: me.name, email: email, groups: me.subs.map(s => {
    const i = s.indexOf('»');
    return { group: i < 0 ? '' : s.slice(0, i).trim(), topic: i < 0 ? s : s.slice(i + 1).trim(),
      members: rows.filter(r => r !== me && r.subs.includes(s)).map(card) };
  }) };
  return { ok: true, name: me.name, email: email, groups: me.topics.map(t => ({
    topic: t, members: rows.filter(r => r !== me && r.topics.includes(t)).map(card)
  })) };
}
