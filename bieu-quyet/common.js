/* Web app biểu quyết Đại hội CLB Ngoại khoa Trưng Vương (NKTV)
 * Phần dùng chung: danh mục, nội dung mặc định, cách đếm phiếu, cấu hình Firebase.
 * Phần "BQ" không dùng trình duyệt nên chạy thử được bằng Node.
 */
(function (root) {
  "use strict";

  var HOUSES = [
    // id giữ nguyên để dữ liệu đã lưu không đổi; name = tên tiếng Anh dùng ở mọi chỗ, vn = tên Việt (để khớp danh sách cũ).
    { id: 0, name: "Seiryu", vn: "Thanh Long", c: "#2A78B0", s: "#CFE3F2" },
    { id: 1, name: "Suzaku", vn: "Chu Tước", c: "#D4513A", s: "#F7D9D2" },
    { id: 2, name: "Byakko", vn: "Bạch Hổ", c: "#8A95A6", s: "#E4E8EE" },
    { id: 3, name: "Genbu", vn: "Huyền Vũ", c: "#3B8A59", s: "#D3EBDB" },
    { id: 4, name: "Kirin", vn: "Kỳ Lân", c: "#DB739F", s: "#F8DCE8" },
    { id: 5, name: "Yin Yang Kois", vn: "Song Ngư", c: "#7766D1", s: "#E1DCF7" }
  ];
  // Thứ tự hiển thị theo bảng chữ cái tên tiếng Anh.
  var HOUSE_ORDER = [2, 3, 4, 0, 1, 5];

  // Vai trò. vote: "yes" luôn có quyền, "g12" tuỳ đại hội chọn, "no" không biểu quyết.
  var ROLES = {
    tv: { name: "Senior", vote: "yes" },
    g12: { name: "Junior", vote: "g12" },     // mặc định chỉ góp ý; biểu quyết câu nào do Chủ trì bật theo từng câu
    bcv: { name: "BCV", vote: "no" },          // Ban cố vấn: chỉ ghi ý kiến
    // Hai mã cũ, chỉ giữ để đọc dữ liệu đã có; không còn hiện khi khai báo.
    bcn: { name: "Senior", vote: "yes" },
    khach: { name: "Khách mời", vote: "no" }
  };
  var ROLE_ORDER = ["tv", "g12", "bcv"];

  var YN3 = ["Đồng ý", "Không đồng ý", "Không ý kiến"];
  var AB_MASCOT = ["Đồng ý", "Cần chỉnh sửa"];

  // g12: true = Junior Gen12 được biểu quyết câu này (mặc định chỉ góp ý). el giữ "all" cho tương thích.
  // max: số lựa chọn tối đa mỗi người (1 = chọn một).
  function it(id, title, q, opts, extra) {
    var o = { id: id, title: title, q: q, opts: opts.slice(), max: 1, el: "all" };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  }
  var DEFAULT_ITEMS = [
    it("q01", "Chương trình và quy chế", "Đồng ý với chương trình và quy chế đại hội?", YN3, { part: "Khai mạc" }),
    it("nd1", "ND1. Logo CLB", "Có đổi logo CLB, thêm dòng “Since 2015” vào chuôi kim không?", ["A. Giữ nguyên, không thêm", "B. Thêm “Since 2015” vào chuôi kim", "C. Thiết kế lại logo"], { part: "Phần A · Nhận diện", note: "Hỏi ngay trong buổi, khớp slide ND1. Nếu chọn B: chốt cỡ chữ, vị trí và hạn Artgroup nộp tệp gốc. C: lập tổ thiết kế, trình Ban cố vấn. Chủ trì sửa câu chữ tại chỗ bằng Sửa nội dung, không có phiếu in. Chủ trì sửa câu chữ tại chỗ bằng nút Sửa nội dung." }),
    it("nd2", "ND2. 6 giá trị cốt lõi", "Bạn đồng ý với 6 giá trị cốt lõi đã chốt?", ["Đồng ý", "Không đồng ý", "Đồng ý nhưng góp ý câu chữ"], { part: "Phần A · Nhận diện", note: "Chuyên nghiệp, Trách nhiệm, Biết ơn, Bản lĩnh, Đồng hành, Liêm chính. Đây là giá trị chung của cả CLB, không riêng nhà nào." }),
    it("nd3", "ND3. Câu chuyện CLB", "Câu chuyện CLB là 3 từ: Đón nhận – Trưởng thành – Trao lại?", ["Đồng ý", "Không đồng ý", "Ý kiến khác"], { part: "Phần A · Nhận diện" }),
    it("nd4", "ND4. Mascot 6 nhà (bổ sung tại buổi)", "Bạn đồng ý với mascot 6 nhà?", ["Đồng ý", "Không đồng ý", "Ý kiến khác"], { part: "Phần A · Nhận diện", note: "Câu giữ chỗ. Chủ trì sửa câu chữ tại buổi bằng nút Sửa nội dung." }),
    it("nd5a", "ND5a. Font và bộ màu chung", "Bạn đồng ý dùng font và bộ màu chung này?", YN3, { part: "Phần A · Nhận diện", note: "Dùng chung font Be Vietnam Pro và bộ màu của CLB như trên webapp CLB cho mọi sản phẩm." }),
    it("nd5b", "ND5b. Bộ mẫu nhận diện cần làm thêm", "CLB cần làm thêm những mẫu nào?", ["Mẫu bài đăng Facebook", "Mẫu slide trình bày", "Mẫu poster sự kiện", "Mẫu giấy chứng nhận", "Chưa cần làm thêm"], { max: 5, part: "Phần A · Nhận diện", note: "Được chọn nhiều ô." }),
    it("nd6a", "ND6a. Tiêu chuẩn Senior", "Bạn đồng ý với tiêu chuẩn Senior?", YN3, { part: "Phần B · Nội quy" }),
    it("nd6b", "ND6b. Cách làm việc của Ban cố vấn", "Bạn đồng ý với cách làm việc của Ban cố vấn?", YN3, { part: "Phần B · Nội quy" }),
    it("nd6c", "ND6c. Hủy tư cách thành viên", "Ngưỡng vắng không phép để xét hủy tư cách?", ["A. 3 buổi liên tiếp hoặc 5 buổi/học kỳ", "B. 25% số buổi của học kỳ (HK1 4 buổi, HK2 6 buổi)", "Không ý kiến"], { part: "Phần B · Nội quy", note: "Xét hủy khi vắng không phép quá mức; tổn hại uy tín, lộ tài liệu nội bộ, gian lận; hoặc tự xin rút. Nhắc nhở, cảnh cáo, BCN đề xuất, giải trình 3 ngày, BCV quyết định. Số buổi là mức lấy ý kiến, BCV duyệt chốt." }),
    it("nd6d", "ND6d. Chi tiêu nội bộ", "Bạn đồng ý với quy định thu chi?", YN3, { part: "Phần B · Nội quy" }),
    it("nd6e", "ND6e. Đóng quỹ", "Mức quỹ hằng tháng?", ["A. 30.000 đồng một tháng", "B. Mức khác"], { part: "Phần B · Nội quy" }),
    it("nd6f", "ND6f. Tiêu chí Super Group", "Bạn đồng ý với tiêu chí Super Group?", YN3, { part: "Phần B · Nội quy", note: "40% chuyên cần nhóm + 30% chương trình + 30% chuyên môn + điểm cộng/trừ, tính theo tỷ lệ số thành viên nhà; công bố mỗi quý, trao tại Camping hè. Tỷ lệ do BCV thống nhất, phần thưởng do BCV quyết định." }),
    it("nd6g", "ND6g. Lịch sinh hoạt và nghỉ lễ", "Bạn đồng ý với lịch sinh hoạt và việc nghỉ các Chủ nhật trùng lễ, Tết?", YN3, { part: "Phần B · Nội quy", note: "Sinh hoạt Chủ nhật hằng tuần; HK1 17 buổi (06/09–27/12/2026), HK2 26 buổi (10/01–25/07/2027); nghỉ 03/01, 07/02, 18/04, 02/05/2027." }),
    it("nd6h1", "ND6h1. Giải thưởng Bộ đôi dẫn dắt xuất sắc", "CLB có nên có giải thưởng Bộ đôi dẫn dắt xuất sắc không?", ["Có", "Không", "Không ý kiến"], { part: "Phần B · Nội quy", note: "Dành cho cặp nhóm trưởng và nhóm phó quản lý nhà tốt nhất trong năm." }),
    it("nd6h2", "ND6h2. Tiêu chí Bộ đôi dẫn dắt xuất sắc", "Nếu có, bạn đồng ý với tiêu chí trên?", YN3, { part: "Phần B · Nội quy", note: "20% chuyên cần TB hai người + 20% chương trình TB hai người + 30% chuyên cần của nhà + 30% phiếu Ban cố vấn và Ban chủ nhiệm." }),
    it("nd6i", "ND6i. Bảo lưu tư cách thành viên", "Bạn đồng ý với quy định bảo lưu tư cách thành viên?", YN3, { part: "Phần B · Nội quy", note: "Lý do chính đáng, tối đa 1 năm, BCV duyệt; mỗi người 1 lần; giữ cấp bậc, tạm dừng đóng quỹ; quá hạn 1 tháng không trở lại thì xét hủy tư cách." }),
    it("nd6j", "ND6j. Quy chế: quy định chung, thành viên, tổ chức (Chương I–III)", "Bạn đồng ý với Chương I–III?", YN3, { part: "Phần B · Nội quy", note: "Thành viên là sinh viên y khoa các trường đại học y; cấp bậc Junior, Senior, Master; quyền và nghĩa vụ; Ban cố vấn, Ban chủ nhiệm (6 Phó chủ nhiệm, nhiệm kỳ 1 năm học), 6 nhà, nhóm trực luân phiên." }),
    it("nd6k", "ND6k. Quy chế: sinh hoạt và điểm danh (Chương IV)", "Bạn đồng ý với Chương IV?", YN3, { part: "Phần B · Nội quy", note: "Sinh hoạt Chủ nhật 14:00–18:00; xác nhận trình trước 12:00 thứ Hai, slide trước 12:00 thứ Sáu; điểm danh QR 4 trạng thái, đi trễ là đến sau giờ bắt đầu quá 30 phút." }),
    it("nd6l", "ND6l. Quy chế: điểm cộng và danh hiệu cá nhân (Chương VI)", "Bạn đồng ý với Chương VI?", YN3, { part: "Phần B · Nội quy", note: "Super Junior = 50% chuyên cần + 50% chương trình. Super Senior = 50% chuyên cần + 25% chương trình + 25% lượng giá + điểm cộng bài trình. Công bố mỗi quý, khiếu nại trong 3 ngày." }),
    it("nd6m", "ND6m. Quy chế: đại hội, kiến nghị và hiệu lực (Chương VIII–IX)", "Bạn đồng ý với Chương VIII–IX?", YN3, { part: "Phần B · Nội quy", note: "BCV quyết định tập thể, nêu lý do khi khác đa số; dưới 2/3 có mặt vẫn lấy ý kiến, Chủ trì và BCV kết luận; kiến nghị xem xét lại trong 14 ngày; từ 1/2 thành viên được đề nghị đại hội bất thường; hiệu lực khi BCV ký." }),
    it("nd7", "ND7. Xin nghỉ sinh hoạt", "Mức nghỉ có phép tối đa mỗi học kỳ?", ["A. 20% số buổi (HK1 3 buổi, HK2 5 buổi)", "B. 15% số buổi (HK1 2 buổi, HK2 3 buổi)", "Không ý kiến"], { part: "Phần B · Nội quy", note: "Đơn trên app quản lý thành viên trước 12:00 thứ Sáu; nhóm trưởng và Ban Nhân sự ghi nhận, BCV duyệt; không duyệt tính vắng không phép. Đột xuất báo trong 24 giờ. Nghỉ dài hạn thì bảo lưu (ND6i). Mức nghỉ là mức lấy ý kiến, BCV duyệt chốt." }),
    it("nd8", "ND8. Minh chứng khi xin nghỉ", "Khi nào cần minh chứng?", ["A. Chỉ khi nghỉ đột xuất hoặc dài hạn", "B. Mọi lần nghỉ đều cần"], { part: "Phần B · Nội quy" }),
    it("nd10", "ND10. Có lập web CLB không", "CLB có lập web riêng không?", ["A. Không, dùng các kênh hiện có", "B. Web giới thiệu gọn, dẫn vào các công cụ", "C. Web gộp với webapp thành viên"], { part: "Phần C · Vận hành", note: "Nếu chọn B: trang tĩnh GitHub Pages miễn phí trên GitHub của BS Long; tên miền riêng để sau (trước đó dùng github.io), nếu mua thì chốt người đứng tên và gia hạn. ND9 chỉ thông báo: Discord là kênh chính thức." })
  ];

  var CONCLUSIONS = {
    tq: "Thông qua",
    tqs: "Thông qua có chỉnh sửa",
    pak: "Chọn phương án khác",
    giao: "Giao hoàn thiện"
  };

  var DEFAULT_META = {
    title: "Đại hội CLB Ngoại khoa Trưng Vương · 20/12/2026",
    totalEligible: 0,      // số thành viên có quyền biểu quyết của CLB (mẫu số túc số)
    qNum: 2, qDen: 3,      // túc số: có mặt / tổng có quyền
    pNum: 2, pDen: 3,      // mốc đồng thuận
    basis: "present",      // "present" = chia cho số có mặt có quyền (người không bấm tính như chưa đồng ý); "voted" = chia cho số đã bấm
    g12: false,            // Junior Gen12 có quyền biểu quyết?
    regOpen: true,         // còn nhận khai báo mới
    presentSrc: "qr",      // "qr" = số đã quét QR; "list" = số trong danh sách điểm danh; "manual" = số Thư ký chốt
    presentManual: 0,
    liveResults: true,     // màn chiếu hiện tỉ lệ ngay khi đang mở
    showVoters: true,      // màn chiếu hiện tên người đã gửi
    showChoices: true,     // màn chiếu hiện ai chọn gì (công khai)
    cmtNames: true,        // màn chiếu hiện tên người kèm ý kiến
    dur: 0,                // hẹn giờ mỗi câu (giây), 0 = không hẹn giờ
    autoClose: true,       // tự đóng câu khi mọi người có mặt có quyền đã gửi
    projDark: true,        // màn chiếu dùng nền tối (Bộ 3 Ca trực đêm)
    confOpen: false        // đang mở bước Xác nhận kết quả đại hội
  };

  function norm(s) {
    return String(s || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/Đ/g, "d")
      .toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  }

  // Thời gian còn lại của câu đang mở (ms), null nếu không giới hạn. off = độ lệch giờ máy chủ.
  // Người đã khai báo, chưa bị loại, có quyền với câu này nhưng chưa gửi.
  function notVoted(members, votes, item, m) {
    var out = [];
    for (var u in (members || {})) {
      var mb = members[u];
      if (!mb || mb.x || !canVote(mb, item, m) || (votes && votes[u] != null)) continue;
      out.push(mb.n || "?");
    }
    return out.sort(function (a, b) { return a.localeCompare(b, "vi"); });
  }
  function hashStr(t) { var h = 5381; for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + "-" + t.length.toString(36); }
  function remain(cur, off, nowMs) {
    if (!cur || cur.st !== "open" || typeof cur.end !== "number") return null;
    return cur.end - ((nowMs == null ? Date.now() : nowMs) + (off || 0));
  }
  function fmtCd(ms) {
    var t = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(t / 60), x = t % 60;
    return m + ":" + (x < 10 ? "0" : "") + x;
  }
  function meta(m) {
    var o = {};
    for (var k in DEFAULT_META) o[k] = DEFAULT_META[k];
    for (var j in (m || {})) o[j] = m[j];
    return o;
  }

  // Người này có quyền biểu quyết câu hỏi này không?
  function canVote(member, item, m) {
    if (!member || member.x) return false; // x = Thư ký đã loại
    var r = ROLES[member.r];
    if (!r || r.vote === "no") return false;
    if (r.vote === "g12") return !!(item && item.g12 === true); // Chủ trì và Ban cố vấn bật theo từng câu
    return true;
  }

  function isMemberEligibleGeneral(member, m) {
    // dùng cho đếm "có mặt có quyền biểu quyết" (theo câu hỏi thường, el = all)
    return canVote(member, { el: "all" }, m);
  }

  function roleOfListRow(row, m) {
    return row.r && ROLES[row.r] ? row.r : (Number(row.g) === 12 ? "g12" : "tv");
  }

  // Đếm có mặt. members: {uid: member}; list: [{n,h,g,r}] danh sách điểm danh đã nhập.
  function presence(members, list, m, item) {
    m = meta(m);
    item = item || { el: "all" };
    var qr = 0, qrAll = 0;
    for (var u in (members || {})) {
      var mb = members[u];
      if (!mb || mb.x) continue;
      qrAll++;
      if (canVote(mb, item, m)) qr++;
    }
    var lst = 0, lstAll = 0;
    (list || []).forEach(function (row) {
      lstAll++;
      if (canVote({ r: roleOfListRow(row, m) }, item, m)) lst++;
    });
    var present;
    if (m.presentSrc === "manual" && m.presentManual > 0) present = Number(m.presentManual);
    else if (m.presentSrc === "list" && lstAll > 0) present = lst;
    else present = qr;
    var quorumNeed = m.totalEligible > 0 ? Math.ceil(m.totalEligible * m.qNum / m.qDen - 1e-9) : null;
    return {
      qr: qr, qrAll: qrAll, list: lst, listAll: lstAll, present: present,
      total: Number(m.totalEligible) || 0,
      quorumNeed: quorumNeed,
      quorumOk: quorumNeed == null ? null : present >= quorumNeed
    };
  }

  function parseVote(v) {
    if (v == null || v === "") return [];
    return String(v).split(",").map(function (x) { return parseInt(x, 10); })
      .filter(function (x) { return !isNaN(x); });
  }

  // Kiểm phiếu một câu hỏi. votes: {uid: "0" | "0,3,5"}; chỉ tính phiếu của người còn quyền.
  function tally(item, votes, members, m, presentCount) {
    m = meta(m);
    var n = item.opts.length;
    var counts = new Array(n).fill(0);
    var voters = 0, ignored = 0;
    for (var u in (votes || {})) {
      var mb = members ? members[u] : null;
      if (members && !canVote(mb, item, m)) { ignored++; continue; }
      var ch = parseVote(votes[u]).filter(function (i, k, a) { return i >= 0 && i < n && a.indexOf(i) === k; });
      if (ch.length === 0 || ch.length > (item.max || 1)) { ignored++; continue; }
      voters++;
      ch.forEach(function (i) { counts[i]++; });
    }
    var denom = m.basis === "voted" ? voters : (presentCount || 0);
    var need = denom > 0 ? Math.ceil(denom * m.pNum / m.pDen - 1e-9) : null;
    var rows = counts.map(function (c, i) {
      return {
        i: i, label: item.opts[i], count: c,
        pct: denom > 0 ? c / denom : 0,
        reach: need != null && c >= need
      };
    });
    var sorted = rows.slice().sort(function (a, b) { return b.count - a.count; });
    return {
      rows: rows, voters: voters, ignored: ignored, denom: denom, need: need,
      notVoted: m.basis === "present" ? Math.max(0, (presentCount || 0) - voters) : null,
      top2: sorted.slice(0, 2).map(function (r) { return r.i; }),
      anyReach: rows.some(function (r) { return r.reach; })
    };
  }

  // Đọc danh sách điểm danh dán từ Excel/CSV. Nhận dạng cột theo tiêu đề.
  function parseAttendance(text) {
    var lines = String(text || "").replace(/\r/g, "").split("\n").filter(function (l) { return l.trim() !== ""; });
    if (!lines.length) return { rows: [], cols: {}, warn: ["Chưa có dữ liệu."] };
    var sep = lines[0].indexOf("\t") >= 0 ? "\t" : (lines[0].split(";").length > lines[0].split(",").length ? ";" : ",");
    function split(l) {
      var out = [], cur = "", q = false;
      for (var i = 0; i < l.length; i++) {
        var ch = l[i];
        if (ch === '"') { if (q && l[i + 1] === '"') { cur += '"'; i++; } else q = !q; }
        else if (ch === sep && !q) { out.push(cur); cur = ""; }
        else cur += ch;
      }
      out.push(cur);
      return out.map(function (s) { return s.trim(); });
    }
    var head = split(lines[0]).map(norm);
    var cols = {};
    head.forEach(function (h, i) {
      if (cols.n == null && /(ho va ten|ho ten|^ten$|ten thanh vien|full ?name|^name$|ho ten thanh vien)/.test(h)) cols.n = i;
      else if (cols.h == null && /(^nha$|nhom|^house$|nha \/ nhom|nhom nha)/.test(h)) cols.h = i;
      else if (cols.g == null && /(^gen|^khoa$|^the he)/.test(h)) cols.g = i;
      else if (cols.r == null && /(vai tro|chuc vu|loai thanh vien|doi tuong|^role$)/.test(h)) cols.r = i;
      else if (cols.id == null && /(mssv|ma thanh vien|ma tv|^ma$|^id$|ma so)/.test(h)) cols.id = i;
    });
    var warn = [];
    var start = 1;
    if (cols.n == null) { warn.push("Không thấy cột Họ và tên, em dùng cột đầu tiên."); cols.n = 0; start = /[0-9]/.test(lines[0]) ? 0 : 1; }
    var rows = [];
    for (var i = start; i < lines.length; i++) {
      var c = split(lines[i]);
      var name = c[cols.n] || "";
      if (!name) continue;
      rows.push({
        n: name.slice(0, 60),
        h: cols.h != null ? houseIndex(c[cols.h]) : -1,
        g: cols.g != null ? (parseInt(String(c[cols.g]).replace(/[^0-9]/g, ""), 10) || 0) : 0,
        r: cols.r != null ? roleFromText(c[cols.r]) : "",
        id: cols.id != null ? String(c[cols.id] || "").slice(0, 30) : ""
      });
    }
    return { rows: rows, cols: cols, warn: warn };
  }

  function houseIndex(s) {
    var t = norm(s);
    if (!t) return -1;
    for (var i = 0; i < HOUSES.length; i++) if (t.indexOf(norm(HOUSES[i].name)) >= 0 || t.indexOf(norm(HOUSES[i].vn)) >= 0) return i;
    if (/yin ?yang|\bkois?\b/.test(t)) return 5;
    var num = parseInt(t.replace(/[^0-9]/g, ""), 10);
    if (num >= 1 && num <= 6) return num - 1;
    return -1;
  }

  function roleFromText(s) {
    var t = norm(s);
    if (!t) return "";
    if (/co van|bcv/.test(t)) return "bcv";
    if (/junior|gen ?12/.test(t)) return "g12";
    if (/senior|chu nhiem|bcn|chinh thuc|thanh vien|tv/.test(t)) return "tv";
    return "";
  }

  // Đối chiếu danh sách điểm danh với người đã quét QR.
  function reconcile(members, list) {
    var byKey = {};
    (list || []).forEach(function (row, i) {
      var k = norm(row.n);
      (byKey[k] = byKey[k] || []).push(i);
    });
    var matchedRows = {}, qrNotInList = [], dup = {};
    var seen = {};
    for (var u in (members || {})) {
      var mb = members[u];
      if (!mb || mb.x) continue;
      var k = norm(mb.n);
      var kk = k + "|" + (mb.g || "");
      if (seen[kk]) { dup[u] = true; dup[seen[kk]] = true; } else seen[kk] = u;
      var cand = byKey[k];
      if (cand && cand.length) {
        var pick = cand.filter(function (i) { return !list[i].g || !mb.g || Number(list[i].g) === Number(mb.g); });
        var i = (pick.length ? pick : cand).find(function (j) { return !matchedRows[j]; });
        if (i != null) { matchedRows[i] = u; continue; }
      }
      if (list && list.length) qrNotInList.push(u);
    }
    var listNotQr = [];
    (list || []).forEach(function (row, i) { if (!matchedRows[i]) listNotQr.push(i); });
    return { matched: Object.keys(matchedRows).length, qrNotInList: qrNotInList, listNotQr: listNotQr, dup: dup };
  }

  function csvCell(v) {
    var s = v == null ? "" : String(v);
    if (/^[=+\-@]/.test(s)) s = "'" + s; // tránh Excel hiểu là công thức
    return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCSV(rows) {
    return "\ufeff" + rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
  }

  function pctText(x) { return (Math.round(x * 1000) / 10).toLocaleString("vi-VN") + "%"; }

  // ---- Cấu hình Firebase ----
  function b64e(s) { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function b64d(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return decodeURIComponent(escape(atob(s))); }

  function parseFirebaseConfig(text) {
    // Nhận cả đoạn "const firebaseConfig = {...};" chép từ Firebase lẫn JSON.
    var t = String(text || "");
    var s = t.indexOf("{"), e = t.lastIndexOf("}");
    if (s < 0 || e < s) return null;
    var body = t.slice(s, e + 1);
    var out = {};
    var re = /["']?([A-Za-z]+)["']?\s*:\s*["']([^"']+)["']/g, mm;
    while ((mm = re.exec(body))) out[mm[1]] = mm[2];
    if (!out.apiKey || !out.databaseURL) return null;
    return pickCfg(out);
  }
  function pickCfg(c) {
    var o = {};
    ["apiKey", "authDomain", "databaseURL", "projectId", "appId"].forEach(function (k) { if (c && c[k]) o[k] = c[k]; });
    return o;
  }
  function encodeCfg(c) { var p = pickCfg(c); return b64e(JSON.stringify([p.apiKey, p.databaseURL, p.projectId || "", p.authDomain || "", p.appId || ""])); }
  function decodeCfg(s) {
    try { var a = JSON.parse(b64d(s)); return pickCfg({ apiKey: a[0], databaseURL: a[1], projectId: a[2], authDomain: a[3], appId: a[4] }); }
    catch (e) { return null; }
  }

  var BQ = {
    HOUSES: HOUSES, HOUSE_ORDER: HOUSE_ORDER, ROLES: ROLES, ROLE_ORDER: ROLE_ORDER, DEFAULT_ITEMS: DEFAULT_ITEMS,
    DEFAULT_META: DEFAULT_META, CONCLUSIONS: CONCLUSIONS, YN3: YN3,
    norm: norm, meta: meta, canVote: canVote, isMemberEligibleGeneral: isMemberEligibleGeneral,
    presence: presence, tally: tally, parseVote: parseVote, parseAttendance: parseAttendance,
    reconcile: reconcile, toCSV: toCSV, pctText: pctText, remain: remain, fmtCd: fmtCd, notVoted: notVoted, hashStr: hashStr, houseIndex: houseIndex, roleFromText: roleFromText,
    parseFirebaseConfig: parseFirebaseConfig, encodeCfg: encodeCfg, decodeCfg: decodeCfg, pickCfg: pickCfg
  };
  if (typeof module !== "undefined" && module.exports) module.exports = BQ;
  else root.BQ = BQ;

  // ---- Phần chỉ dùng trên trình duyệt ----
  if (typeof window === "undefined") return;

  BQ.qs = function (k) { return new URLSearchParams(location.search).get(k); };
  BQ.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  BQ.loadConfig = function () {
    var k = BQ.qs("k");
    if (k) { var c = BQ.decodeCfg(k); if (c && c.apiKey) { try { localStorage.setItem("bq_cfg", JSON.stringify(c)); } catch (e) {} return c; } }
    var w = window.FIREBASE_CONFIG;
    if (w && w.apiKey && w.databaseURL) return BQ.pickCfg(w);
    try { var s = JSON.parse(localStorage.getItem("bq_cfg") || "null"); if (s && s.apiKey) return s; } catch (e) {}
    return null;
  };
  BQ.saveConfig = function (c) { localStorage.setItem("bq_cfg", JSON.stringify(BQ.pickCfg(c))); };
  BQ.init = function (cfg) {
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    var emu = BQ.qs("emu"); // chỉ dùng khi chạy thử trên máy: ?emu=127.0.0.1
    if (emu && !BQ._emu) {
      BQ._emu = true;
      firebase.auth().useEmulator("http://" + emu + ":9099");
      firebase.database().useEmulator(emu, 9000);
    }
    return new Promise(function (res, rej) {
      var off = firebase.auth().onAuthStateChanged(function (u) {
        if (u) { off(); res(u); }
      });
      firebase.auth().signInAnonymously().catch(rej);
    });
  };
  BQ.validRoom = function (r) { return /^[a-z0-9]{4,12}(-[a-z0-9]{4,12})?$/.test(r || ""); };
  BQ.newRoom = function () {
    var a = "abcdefghjkmnpqrstuvwxyz23456789", s = "";
    var arr = new Uint32Array(6); crypto.getRandomValues(arr);
    for (var i = 0; i < 6; i++) s += a[arr[i] % a.length];
    return "dh20-" + s;
  };
})(typeof window !== "undefined" ? window : globalThis);
