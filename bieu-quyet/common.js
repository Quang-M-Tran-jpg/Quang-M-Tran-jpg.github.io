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
    it("nd1", "ND1. Logo CLB", "Có đổi logo CLB, thêm dòng “Since 2015” vào chuôi kim không?", ["A. Giữ nguyên, không thêm", "B. Thêm “Since 2015” vào chuôi kim", "C. Thiết kế lại logo"], { part: "Phần A · Nhận diện", note: "Hỏi ngay trong buổi, khớp slide ND1. Nếu chọn B: chốt cỡ chữ, vị trí và hạn Artgroup nộp tệp gốc. C: lập tổ thiết kế, trình Ban cố vấn. Chủ trì sửa câu chữ tại chỗ bằng Sửa nội dung, không có phiếu in. Chủ trì sửa câu chữ tại chỗ bằng nút Sửa nội dung." }),
    it("nd2", "ND2. 6 giá trị cốt lõi", "Bạn đồng ý với 6 giá trị cốt lõi đã chốt?", ["Đồng ý", "Không đồng ý", "Đồng ý nhưng góp ý câu chữ"], { part: "Phần A · Nhận diện", note: "Chuyên nghiệp, Trách nhiệm, Biết ơn, Bản lĩnh, Đồng hành, Liêm chính. Đây là giá trị chung của cả CLB, không riêng nhà nào." }),
    it("nd3", "ND3. Câu chuyện CLB", "Lấy “Đón nhận – Trưởng thành – Trao lại” làm câu chuyện chính thức, gắn với Junior, Senior, Master?", ["Đồng ý", "Không đồng ý", "Đồng ý nhưng sửa câu chữ"], { part: "Phần A · Nhận diện" }),
    it("nd4a", "ND4a. Mascot nhà Byakko", "Chốt mascot nhà Byakko (bản Junior, Senior, Master và bảng màu)?", ["Đồng ý chốt", "Chốt, cần chỉnh nhỏ", "Chưa chốt, làm lại"], { part: "Phần A · Nhận diện", note: "Mascot nhà Byakko theo thư mục Mascot (đã chỉnh). Nếu chỉnh nhỏ: ghi ý cần chỉnh vào ô ý kiến." }),
    it("nd4b", "ND4b. Mascot nhà Genbu", "Chốt mascot nhà Genbu (bản Junior, Senior, Master và bảng màu)?", ["Đồng ý chốt", "Chốt, cần chỉnh nhỏ", "Chưa chốt, làm lại"], { part: "Phần A · Nhận diện", note: "Mascot nhà Genbu theo thư mục Mascot (đã chỉnh). Nếu chỉnh nhỏ: ghi ý cần chỉnh vào ô ý kiến." }),
    it("nd4c", "ND4c. Mascot nhà Kirin", "Chốt mascot nhà Kirin (bản Junior, Senior, Master và bảng màu)?", ["Đồng ý chốt", "Chốt, cần chỉnh nhỏ", "Chưa chốt, làm lại"], { part: "Phần A · Nhận diện", note: "Mascot nhà Kirin theo thư mục Mascot (đã chỉnh). Nếu chỉnh nhỏ: ghi ý cần chỉnh vào ô ý kiến." }),
    it("nd4d", "ND4d. Mascot nhà Seiryu", "Chốt mascot nhà Seiryu (bản Junior, Senior, Master và bảng màu)?", ["Đồng ý chốt", "Chốt, cần chỉnh nhỏ", "Chưa chốt, làm lại"], { part: "Phần A · Nhận diện", note: "Mascot nhà Seiryu theo thư mục Mascot (đã chỉnh). Nếu chỉnh nhỏ: ghi ý cần chỉnh vào ô ý kiến." }),
    it("nd4e", "ND4e. Mascot nhà Suzaku", "Chốt mascot nhà Suzaku (bản Junior, Senior, Master và bảng màu)?", ["Đồng ý chốt", "Chốt, cần chỉnh nhỏ", "Chưa chốt, làm lại"], { part: "Phần A · Nhận diện", note: "Mascot nhà Suzaku theo thư mục Mascot (đã chỉnh). Nếu chỉnh nhỏ: ghi ý cần chỉnh vào ô ý kiến." }),
    it("nd4f", "ND4f. Mascot nhà Yin Yang Kois", "Chốt mascot nhà Yin Yang Kois (bản Junior, Senior, Master và bảng màu)?", ["Đồng ý chốt", "Chốt, cần chỉnh nhỏ", "Chưa chốt, làm lại"], { part: "Phần A · Nhận diện", note: "Mascot nhà Yin Yang Kois theo thư mục Mascot (đã chỉnh). Nếu chỉnh nhỏ: ghi ý cần chỉnh vào ô ý kiến." }),
    it("nd5a", "ND5a. Font và bộ màu chung", "Bạn đồng ý dùng font Be Vietnam Pro và bộ màu chung của CLB cho mọi sản phẩm?", YN3, { part: "Phần A · Nhận diện", note: "Dùng chung font Be Vietnam Pro và bộ màu của CLB như trên webapp CLB cho mọi sản phẩm." }),
    it("nd5b", "ND5b. Bộ mẫu nhận diện cần làm thêm", "CLB cần làm thêm những mẫu nào?", ["Mẫu bài đăng Facebook", "Mẫu slide trình bày", "Mẫu poster sự kiện", "Mẫu giấy chứng nhận", "Chưa cần làm thêm"], { max: 5, part: "Phần A · Nhận diện", note: "Được chọn nhiều ô." }),
    it("nd6a", "ND6a. Tiêu chuẩn Senior", "Bạn đồng ý với tiêu chuẩn Senior?", YN3, { part: "Phần B · Nội quy" }),
    it("nd6b", "ND6b. Cách làm việc của Ban cố vấn", "Bạn đồng ý với cách làm việc của Ban cố vấn?", YN3, { part: "Phần B · Nội quy" }),
    it("nd6c", "ND6c. Hủy tư cách thành viên", "Ngưỡng vắng không phép để xét hủy tư cách?", ["A. 3 buổi liên tiếp hoặc 5 buổi/học kỳ", "B. 25% số buổi của học kỳ (HK1 4 buổi, HK2 6 buổi)", "Không ý kiến"], { part: "Phần B · Nội quy", note: "Xét hủy khi vắng không phép quá mức; tổn hại uy tín, lộ tài liệu nội bộ, gian lận; hoặc tự xin rút. Nhắc nhở, cảnh cáo, BCN đề xuất, giải trình 3 ngày, BCV quyết định. Số buổi là mức lấy ý kiến, BCV duyệt chốt." }),
    it("nd6f", "ND6f. Tiêu chí Super Group", "Bạn đồng ý với tiêu chí Super Group?", YN3, { part: "Phần B · Nội quy", note: "40% chuyên cần nhóm + 30% chương trình + 30% chuyên môn + điểm cộng/trừ, tính theo tỷ lệ số thành viên nhà; công bố mỗi quý, trao tại Camping hè. Tỷ lệ do BCV thống nhất, phần thưởng do BCV quyết định." }),
    it("nd6g", "ND6g. Lịch sinh hoạt và nghỉ lễ", "Bạn đồng ý với lịch sinh hoạt và việc nghỉ các Chủ nhật trùng lễ, Tết?", YN3, { part: "Phần B · Nội quy", note: "Sinh hoạt Chủ nhật hằng tuần; HK1 17 buổi (06/09–27/12/2026), HK2 26 buổi (10/01–25/07/2027); nghỉ 03/01, 07/02, 18/04, 02/05/2027." }),
    it("nd6h1", "ND6h1. Giải thưởng Bộ đôi dẫn dắt xuất sắc", "CLB có nên có giải thưởng Bộ đôi dẫn dắt xuất sắc không?", ["Có", "Không", "Không ý kiến"], { part: "Phần B · Nội quy", note: "Dành cho cặp nhóm trưởng và nhóm phó quản lý nhà tốt nhất trong năm." }),
    it("nd6h2", "ND6h2. Tiêu chí Bộ đôi dẫn dắt xuất sắc", "Nếu có giải, bạn đồng ý với tiêu chí trên?", YN3, { part: "Phần B · Nội quy", note: "20% chuyên cần TB hai người + 20% chương trình TB hai người + 30% chuyên cần của nhà + 30% phiếu Ban cố vấn và Ban chủ nhiệm." }),
    it("nd6i", "ND6i. Bảo lưu tư cách thành viên", "Bạn đồng ý với quy định bảo lưu tư cách thành viên?", YN3, { part: "Phần B · Nội quy", note: "Lý do chính đáng, tối đa 1 năm, BCV duyệt; mỗi người 1 lần; giữ cấp bậc, tạm dừng đóng quỹ; quá hạn 1 tháng không trở lại thì xét hủy tư cách." }),
    it("nd6j", "ND6j. Quy chế: quy định chung, thành viên, tổ chức (Chương I–III)", "Bạn đồng ý với Chương I–III?", YN3, { part: "Phần B · Nội quy", note: "Thành viên là sinh viên y khoa các trường đại học y; cấp bậc Junior, Senior, Master; quyền và nghĩa vụ; Ban cố vấn, Ban chủ nhiệm (6 Phó chủ nhiệm, nhiệm kỳ 1 năm học), 6 nhà, nhóm trực luân phiên." }),
    it("nd6k", "ND6k. Quy chế: sinh hoạt và điểm danh (Chương IV)", "Bạn đồng ý với Chương IV?", YN3, { part: "Phần B · Nội quy", note: "Sinh hoạt Chủ nhật 14:00–18:00; xác nhận trình trước 12:00 thứ Hai, slide trước 12:00 thứ Sáu; điểm danh QR 4 trạng thái, đi trễ là đến sau giờ bắt đầu quá 30 phút." }),
    it("nd6l", "ND6l. Quy chế: điểm cộng và danh hiệu cá nhân (Chương VI)", "Bạn đồng ý với Chương VI?", YN3, { part: "Phần B · Nội quy", note: "Super Junior = 50% chuyên cần + 50% chương trình. Super Senior = 50% chuyên cần + 25% chương trình + 25% lượng giá + điểm cộng bài trình. Công bố mỗi quý, khiếu nại trong 3 ngày." }),
    it("nd6m", "ND6m. Quy chế: đại hội, kiến nghị và hiệu lực (Chương VIII–IX)", "Bạn đồng ý với Chương VIII–IX?", YN3, { part: "Phần B · Nội quy", note: "BCV quyết định tập thể, nêu lý do khi khác đa số; dưới 2/3 có mặt vẫn lấy ý kiến, Chủ trì và BCV kết luận; kiến nghị xem xét lại trong 14 ngày; từ 1/2 thành viên được đề nghị đại hội bất thường; hiệu lực khi BCV ký." }),
    it("nd6n", "ND6n. Cách chia năm sinh hoạt", "Tính chuyên cần, nghỉ có phép và ngưỡng hủy theo đơn vị thời gian nào?", ["A. Giữ 2 học kỳ theo Tết Dương lịch", "B. Tính theo cả năm sinh hoạt", "C. Chia 3 kỳ hoạt động"], { part: "Phần B · Nội quy", note: "Góp ý BCV mục 21–22. C: mỗi năm chia 3 kỳ hoạt động dài tương đương sau khi trừ nghỉ Tết, tên gọi kỳ hoạt động; mốc kỳ do BCN công bố đầu năm theo nguyên tắc BCV chốt." }),
    it("nd6o", "ND6o. Mốc kỳ 1 (nếu chia 3 kỳ)", "Nếu chia 3 kỳ hoạt động, kỳ 1 tính từ khi nào?", ["A. Từ đầu năm học đến cuối tháng 12 (BS Đức)", "B. Từ khoảng 01/10 đến khoảng 01/02 (BS Long)", "C. Để BCV chốt sau"], { part: "Phần B · Nội quy", note: "A: 31/08–27/12/2026, khoảng 17–14–17 buổi. B: kỳ 1 kết thúc khoảng 01/02 hoặc ngày phân Junior về 6 nhà, khoảng 21–14–13 buổi. Chỉ cần nếu ND6n chọn C." }),
    it("nd6p", "ND6p. Cảnh báo vắng không phép", "Vắng không phép 2 buổi liên tiếp: Nhóm trưởng nhắc và báo BCV phụ trách nhà?", YN3, { part: "Phần B · Nội quy", note: "Góp ý BCV mục 23. Đây là bước cảnh báo, chưa phải kỷ luật; ngưỡng xét hủy tư cách vẫn theo ND6c." }),
    it("nd6q", "ND6q. Junior ký cam kết", "Sau tập huấn, Junior được chọn tiếp tục đồng hành thì ký cam kết thực hiện Quy chế?", YN3, { part: "Phần B · Nội quy", note: "Góp ý BCV mục 24. BCV và BCN xét chọn Junior tiếp tục sau tập huấn; Junior không tiếp tục thì chấm dứt tư cách. Mẫu cam kết soạn sau đại hội." }),
    it("nd6r", "ND6r. Tài sản chung của CLB (Điều 1)", "Thêm khoản 4 Điều 1 về tài sản chung của CLB?", YN3, { part: "Phần B · Nội quy", note: "Góp ý BCV mục 25. Quyền quản trị cao nhất do BCV giám sát; bàn giao quyền quản trị giữa các nhiệm kỳ BCN phải lập biên bản." }),
    it("nd7", "ND7. Xin nghỉ sinh hoạt", "Mức nghỉ có phép tối đa mỗi học kỳ?", ["A. 20% số buổi (HK1 3 buổi, HK2 5 buổi)", "B. 15% số buổi (HK1 2 buổi, HK2 3 buổi)", "Không ý kiến"], { part: "Phần B · Nội quy", note: "Đơn trên app quản lý thành viên trước 12:00 thứ Sáu; nhóm trưởng và Ban Nhân sự ghi nhận, BCV duyệt; không duyệt tính vắng không phép. Đột xuất báo trong 24 giờ. Nghỉ dài hạn thì bảo lưu (ND6i). Mức nghỉ là mức lấy ý kiến, BCV duyệt chốt." }),
    it("nd8", "ND8. Minh chứng khi xin nghỉ", "Khi nào cần minh chứng?", ["A. Chỉ khi nghỉ đột xuất hoặc dài hạn", "B. Mọi lần nghỉ đều cần"], { part: "Phần B · Nội quy" }),
    it("nd10", "ND10. Web CLB: chọn mẫu giao diện", "Chọn mẫu giao diện web CLB (xem trang demo)", ["Không lập web", "Mẫu 01 · Tạp chí học thuật", "Mẫu 02 · Lưới Bento", "Mẫu 03 · Phòng đọc phim", "Mẫu 04 · Thư viện tối giản", "Mẫu 05 · Sổ tay minh họa", "Mẫu 06 · Sổ tay sáu nhà", "Mẫu 07 · Ngoại khoa lâm sàng", "Mẫu 08 · Nhịp đập ngoại khoa", "Mẫu 09 · Dấu ấn NKTV"], { part: "Phần C · Vận hành", note: "Các mẫu ở trang demo nktv-demo (bấm số 01–09 góc dưới). Web là trang tĩnh GitHub Pages miễn phí trên GitHub của BS Long; tên miền riêng để sau." })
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
  // Bổ sung câu mặc định mới vào phòng đang chạy, không đụng phiếu.
  // Câu đã có giữ nguyên (kể cả chỗ Chủ trì đã sửa), trừ ND10 chưa có phiếu được cập nhật;
  // câu giữ chỗ cũ (nd4) chưa có phiếu bị bỏ; câu thêm tay giữ lại, xếp cuối.
  var UPDATABLE = { nd3: true, nd5a: true, nd6h2: true, nd6p: true, nd6r: true, nd10: true }; // chỉ những câu này được thay nội dung khi chưa có phiếu
  function syncItems(items, votes, defs) {
    items = items || {}; votes = votes || {};
    var up = {}, added = [], changed = [], removed = [], ids = Object.keys(defs), n = 0;
    function hasVotes(id) { return votes[id] && Object.keys(votes[id]).length > 0; }
    function same(a, b) { return JSON.stringify([a.title, a.q, a.opts, a.note || "", a.part || ""]) === JSON.stringify([b.title, b.q, b.opts, b.note || "", b.part || ""]); }
    ids.forEach(function (id) {
      var d = defs[id], cur = items[id];
      if (!cur) { up[id] = d; added.push(d.title.split(".")[0]); }
      else if (UPDATABLE[id] && !hasVotes(id) && !same(cur, d)) { var c = JSON.parse(JSON.stringify(d)); if (typeof cur.g12 === "boolean") c.g12 = cur.g12; up[id] = c; changed.push(d.title.split(".")[0]); }
    });
    var extra = Object.keys(items).filter(function (id) { return !defs[id]; });
    extra.forEach(function (id) { if (id === "nd4" && !hasVotes(id)) { up[id] = null; removed.push("ND4 giữ chỗ"); } });
    n = added.length + changed.length + removed.length;
    if (!n) return { n: 0, up: {}, msg: "" };
    // xếp lại thứ tự: theo bản mặc định, câu thêm tay đứng sau
    var k = 0;
    ids.forEach(function (id) { if (up[id]) up[id].o = k; else up[id + "/o"] = k; k++; });
    extra.forEach(function (id) { if (up[id] !== null) up[id + "/o"] = k++; });
    var parts = [];
    if (added.length) parts.push("thêm " + added.join(", "));
    if (changed.length) parts.push("cập nhật " + changed.join(", "));
    if (removed.length) parts.push("bỏ " + removed.join(", "));
    return { n: n, up: up, msg: parts.join("; ") };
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


  // ---------- Biên bản đại hội (trang in A4, thể thức văn bản hành chính) ----------
  // Các mục chỉ thông báo, không lấy ý kiến trên web app (mục IV.4 của biên bản).
  var ANNOUNCE = [
    { code: "ND6d", name: "Chi tiêu nội bộ", text: "theo Quy chế thu chi đã được duyệt chính thức." },
    { code: "ND6e", name: "Đóng quỹ", text: "30.000 đồng một tháng, theo Quy chế thu chi đã được duyệt chính thức." },
    { code: "ND9", name: "Kênh liên lạc", text: "Discord là kênh thông báo, liên lạc nội bộ chính thức; Facebook để thông tin thêm, giao lưu, quảng bá; Storehouse để lưu trữ; app thành viên để quản lý thành viên." }
  ];
  var PART_TITLE = { "Phần A · Nhận diện": "Phần A. Bộ nhận diện", "Phần B · Nội quy": "Phần B. Quy chế hoạt động Câu lạc bộ", "Phần C · Vận hành": "Phần C. Vận hành" };
  // Ô Thư ký điền trên trang chủ trì, lưu ở concl/_bb_<khoá>. Thứ tự theo mẫu Biên bản dạng văn bản.
  var BB_FIELDS = [
    ["so", "Số biên bản (để trống nếu ghi tay)", 10], ["bd", "Giờ bắt đầu thực tế", 20], ["kth", "Giờ bế mạc", 20],
    ["tk", "Thư ký (họ tên)", 60], ["ktv", "Kỹ thuật, thành viên Ban cố vấn (họ tên)", 60],
    ["bcv", "Thành viên Ban cố vấn có mặt (để trống thì lấy theo khai báo BCV)", 300], ["bcn", "Ban chủ nhiệm có mặt", 300], ["khach", "Khách mời (nếu có)", 300],
    ["qct", "Giờ Ban cố vấn trình bày dự thảo Quy chế", 20], ["qcn", "Kết luận chung về Quy chế: ghi rõ", 300],
    ["yk", "Ý kiến phát biểu đáng chú ý (mỗi dòng một ý kiến)", 500], ["viec", "Việc giao hoàn thiện (mỗi dòng: nội dung | phụ trách | thời hạn)", 500],
    ["doc", "Giờ Thư ký đọc lại biên bản", 20], ["st", "Biên bản gồm mấy trang", 10], ["sb", "Số bản lập", 10],
    ["dbcn", "Đại diện Ban chủ nhiệm ký (họ tên)", 60], ["dbcv", "Đại diện Ban cố vấn ký (họ tên)", 60]
  ];
  // Ô trống để ghi tay: một đường chấm có bề rộng cố định, không làm vỡ dòng.
  function dots(v, n) { v = v == null ? "" : String(v).trim(); return v ? escHtml(v) : '<span class="dot" style="width:' + Math.min(85, Math.max(12, (n || 12) * 2.2)) + 'mm"></span>'; }
  function escHtml(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function splitTitle(t, k) { var m = /^\s*(ND[0-9]+[a-z0-9]*|Q[0-9]+)\.\s*(.*)$/i.exec(t || ""); return m ? { code: m[1].replace(/^nd/i, "ND").replace(/^q/i, "Q"), name: m[2] } : { code: String(k + 1), name: t || "" }; }
  function hhmmVN(ts) { if (!ts) return ""; var d = new Date(ts); function z(n) { return (n < 10 ? "0" : "") + n; } return z(d.getHours()) + ":" + z(d.getMinutes()) + " ngày " + z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + d.getFullYear(); }

  // d: { room, now, bb:{}, qcK, meta, counts:{senior,junior,bcv,total}, presentEligible, bcvNames:[], g12Items:[],
  //      rows:[{id,title,part,q,res:[{label,count,pct}],voters,denom,k,note}], confirmed:[{n,house,role,ts}], attendees, stale, cmtCount }
  function buildMinutes(d) {
    var bb = d.bb || {}, m = d.meta || DEFAULT_META, e = escHtml;
    var now = new Date(d.now || Date.now());
    var dd = now.getDate(), mm = now.getMonth() + 1, yy = now.getFullYear();
    var wd = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"][now.getDay()];
    var dateLong = "ngày " + dd + " tháng " + mm + " năm " + yy;
    var tot = Number(m.totalEligible) || 0, pe = d.presentEligible || 0;
    var qRatio = (Number(m.qNum) || 2) / (Number(m.qDen) || 3), c = d.counts || {};
    var box = function (on) { return on ? "☒" : "☐"; };
    var h = [];
    h.push('<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Biên bản Đại hội CLB NKTV · ' + e(d.room || "") + '</title><style>' +
      '@page{size:A4;margin:20mm 15mm 20mm 30mm}' +
      'body{font-family:"Times New Roman",Times,serif;font-size:13pt;line-height:1.4;color:#000;margin:0;background:#e9e9e9}' +
      '.page{background:#fff;width:210mm;min-height:297mm;box-sizing:border-box;padding:20mm 15mm 20mm 30mm;margin:12px auto;box-shadow:0 1px 6px rgba(0,0,0,.2)}' +
      '.bar{position:sticky;top:0;background:#384E41;color:#fff;padding:10px 16px;font-family:Arial,sans-serif;font-size:14px;display:flex;gap:12px;align-items:center;z-index:2}' +
      '.bar button{font:inherit;font-weight:700;padding:8px 16px;border:0;border-radius:8px;background:#fff;color:#384E41;cursor:pointer}' +
      'table.hd{width:100%;border-collapse:collapse;margin-bottom:6pt}table.hd td{vertical-align:top;text-align:center;font-size:12pt;padding:0;white-space:nowrap}' +
      '.hr{display:block;width:40%;margin:4pt auto 5pt;border-top:1px solid #000}.it{font-style:italic}' +
      'h1{font-size:14pt;text-align:center;margin:14pt 0 0;font-weight:700}.sub{text-align:center;font-weight:700;margin:0}.ln{text-align:center;margin:0 0 6pt;font-weight:700;font-size:10pt}' +
      'h2{font-size:13pt;margin:12pt 0 4pt;font-weight:700}h3{font-size:13pt;margin:8pt 0 3pt;font-weight:700}p{margin:3pt 0;text-align:justify}p.l{text-align:left}' +
      'table.g{width:100%;border-collapse:collapse;margin:4pt 0;font-size:11.5pt}table.g th,table.g td{border:1px solid #000;padding:3pt 4pt;vertical-align:top;text-align:left}' +
      'table.g th{text-align:center;font-weight:700}table.g td.c{text-align:center}tr{page-break-inside:avoid}' +
      'table.sg{width:100%;border-collapse:collapse;margin-top:12pt}table.sg td{width:50%;text-align:center;vertical-align:top;padding:0 4pt 10pt}' +
      '.sg .sp{height:24mm}.dot{display:inline-block;max-width:100%;height:1em;vertical-align:baseline;border-bottom:1px dotted #000}.nb{page-break-before:always}.sm{font-size:11.5pt}' +
      '@media print{body{background:#fff}.bar{display:none}.page{margin:0;box-shadow:none;width:auto;min-height:0;padding:0}}' +
      '</style></head><body>');
    h.push('<div class="bar"><button onclick="window.print()">In / Lưu PDF</button><span>Chỗ có đường chấm là để Thư ký điền tay. Khi in, chọn khổ A4, lề mặc định.</span></div>');
    h.push('<div class="page">');
    h.push('<table class="hd"><tr><td style="width:41%">HỘI SINH VIÊN TRƯỜNG ĐẠI HỌC<br>Y KHOA PHẠM NGỌC THẠCH<br><b>CLB NGOẠI KHOA TRƯNG VƯƠNG</b><span class="hr"></span>Số: ' + (bb.so ? e(bb.so) : "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;") + '/BB-NKTV</td>' +
      '<td><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b style="font-size:13pt">Độc lập - Tự do - Hạnh phúc</b><span class="hr"></span><span class="it">TP. Hồ Chí Minh, ' + dateLong + '</span></td></tr></table>');
    h.push('<h1>BIÊN BẢN</h1><p class="sub">Đại hội Câu lạc bộ Ngoại khoa Trưng Vương</p><p class="sub">năm học 2026–2027</p><p class="ln">________________</p>');

    h.push('<h2>I. THỜI GIAN, ĐỊA ĐIỂM, HÌNH THỨC</h2>');
    h.push('<p>1. Thời gian: bắt đầu lúc ' + dots(bb.bd, 8) + ', ' + wd + ', ' + dateLong + '.</p>');
    h.push('<p>2. Địa điểm: phòng 302, khu A2.</p>');
    h.push('<p>3. Hình thức: họp trực tiếp; lấy ý kiến công khai trên web app biểu quyết (mã phòng ' + e(d.room || "") + '), lựa chọn và ý kiến ghi kèm họ tên, hiện trên màn chiếu.</p>');

    h.push('<h2>II. THÀNH PHẦN</h2>');
    var bcvList = bb.bcv || (d.bcvNames || []).join(", ");
    h.push('<p>1. Chủ trì: ThS.BS. Lê Kim Long và Ban cố vấn Câu lạc bộ. Thành viên Ban cố vấn có mặt: ' + dots(bcvList, 30) + '.</p>');
    h.push('<p>2. Điều hành chương trình (MC): BS. Nguyễn Hồng Hưng, thay mặt Ban cố vấn.</p>');
    h.push('<p>3. Thư ký: ' + dots(bb.tk, 18) + '. Kỹ thuật (thành viên Ban cố vấn): ' + dots(bb.ktv, 18) + '.</p>');
    h.push('<p>4. Ban chủ nhiệm có mặt: ' + dots(bb.bcn, 26) + '. Khách mời (nếu có): ' + dots(bb.khach, 14) + '.</p>');
    h.push('<p>5. Số có mặt:</p>');
    var reach = tot ? (pe / tot + 1e-9 >= qRatio) : null;
    h.push('<table class="g"><thead><tr><th style="width:52%">Chỉ số</th><th>Số liệu</th></tr></thead><tbody>' +
      '<tr><td>Tổng số thành viên có quyền biểu quyết theo danh sách</td><td>' + (tot || dots("", 6)) + '</td></tr>' +
      '<tr><td>Có mặt và đã khai báo trên web app</td><td>' + (c.total || 0) + ' người (Senior ' + (c.senior || 0) + '; Junior ' + (c.junior || 0) + '; Ban cố vấn ' + (c.bcv || 0) + ')</td></tr>' +
      '<tr><td>Tỉ lệ có mặt so với danh sách</td><td>' + (tot ? pctText(pe / tot) + " (" + pe + "/" + tot + ")" : dots("", 5) + "%") + '; ' + box(reach === true) + ' đạt&nbsp; ' + box(reach === false) + ' chưa đạt mốc ' + (m.qNum || 2) + '/' + (m.qDen || 3) + ' (tham khảo)</td></tr>' +
      '<tr><td>Các câu Junior được biểu quyết (Chủ trì bật quyền)</td><td>' + (d.g12Items && d.g12Items.length ? e(d.g12Items.join(", ")) : "Không có") + '</td></tr></tbody></table>');
    h.push('<p class="it">Trường hợp số có mặt chưa đạt mốc ' + (m.qNum || 2) + '/' + (m.qDen || 3) + ', Đại hội vẫn lấy ý kiến; Chủ trì và Ban cố vấn kết luận tại chỗ.</p>');

    h.push('<h2>III. NGUYÊN TẮC LẤY Ý KIẾN VÀ QUYẾT ĐỊNH</h2>');
    h.push('<p>1. Kết quả lấy ý kiến trên web app là ý kiến tham vấn của thành viên. Chủ trì và Ban cố vấn quyết định phương án cuối cùng sau khi lắng nghe ý kiến.</p>');
    h.push('<p>2. Trước khi kết luận, Chủ trì mời phía chưa đồng ý nêu lý do. Ở câu nào kết luận khác ý kiến đa số, biên bản ghi rõ lý do.</p>');
    h.push('<p>3. Junior mặc định chỉ góp ý; ở câu Junior được biểu quyết, Chủ trì bật quyền trên web app và công bố trước câu đó. Không ủy quyền.</p>');

    h.push('<h2>IV. NỘI DUNG VÀ KẾT QUẢ</h2>');
    var rows = (d.rows || []), groups = [], byPart = {}, notVoted = [];
    rows.forEach(function (r, k) {
      if (!r.voters && !r.k && !r.note) { notVoted.push({ r: r, k: k }); return; }
      var p = r.part || "Nội dung khác";
      if (!byPart[p]) { byPart[p] = []; groups.push(p); }
      byPart[p].push({ r: r, k: k });
    });
    var sec = 0;
    function tableFor(list) {
      var t = '<table class="g"><thead><tr><th style="width:9%">Mã</th><th style="width:21%">Nội dung</th><th style="width:27%">Kết quả ý kiến</th><th style="width:25%">Kết luận của Chủ trì và Ban cố vấn</th><th>Ghi chú, lý do nếu khác đa số</th></tr></thead><tbody>';
      list.forEach(function (o) {
        var r = o.r, st = splitTitle(r.title, o.k);
        var res = (r.res || []).map(function (x) { return e(x.label) + ": " + x.count + (r.denom ? " (" + pctText(x.pct) + ")" : ""); }).join("<br>") +
          '<br>Đã gửi/mẫu số: ' + (r.voters || 0) + "/" + (r.denom || "–");
        var conc = ["tq", "tqs", "pak", "giao"].map(function (k) { return box(r.k === k) + " " + e(CONCLUSIONS[k]); }).join("<br>");
        t += '<tr><td class="c">' + e(st.code) + '</td><td>' + e(st.name) + '</td><td>' + res + '</td><td>' + conc + '</td><td>' + (r.note ? e(r.note) : dots("", 10)) + '</td></tr>';
      });
      return t + '</tbody></table>';
    }
    groups.forEach(function (p) {
      sec++;
      h.push('<h3>' + sec + '. ' + e(PART_TITLE[p] || String(p).replace(/\s*·\s*/, ". ")) + '</h3>');
      if (p === "Phần B · Nội quy") h.push('<p>Ban cố vấn trình bày dự thảo Quy chế (9 chương) lúc ' + dots(bb.qct, 8) + '. Đại hội lấy ý kiến ' + byPart[p].length + ' câu sau:</p>');
      h.push(tableFor(byPart[p]));
      if (p === "Phần B · Nội quy") {
        var qk = d.qcK || "";
        h.push('<p>Kết luận chung về Quy chế: ' + box(qk === "tq") + ' Thông qua&nbsp; ' + box(qk === "tqs") + ' Thông qua có chỉnh sửa&nbsp; ' + box(qk === "giao") + ' Giao hoàn thiện. Ban chủ nhiệm hoàn thiện câu chữ theo kết luận, trình Ban cố vấn ký ban hành trước ngày 27/12/2026. Ghi rõ: ' + dots(bb.qcn, 24) + '.</p>');
      }
    });
    sec++;
    h.push('<h3>' + sec + '. Nội dung chỉ thông báo, không lấy ý kiến</h3>');
    var letters = "abcdefghiklmnopq", li = 0;
    notVoted.forEach(function (o) { var st = splitTitle(o.r.title, o.k); h.push('<p>' + letters[li++] + ') ' + e(st.code) + '. ' + e(st.name.replace(/\s*\(bổ sung tại buổi\)\s*$/i, "")) + ': chưa lấy ý kiến tại Đại hội, bổ sung sau.</p>'); });
    ANNOUNCE.forEach(function (a) { h.push('<p>' + letters[li++] + ') ' + e(a.code) + '. ' + e(a.name) + ': ' + e(a.text) + '</p>'); });
    sec++;
    h.push('<h3>' + sec + '. Việc giao hoàn thiện sau Đại hội</h3>');
    h.push('<table class="g"><thead><tr><th>Nội dung giao hoàn thiện</th><th style="width:28%">Người, bộ phận phụ trách</th><th style="width:16%">Thời hạn</th></tr></thead><tbody>');
    var vl = String(bb.viec || "").split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    while (vl.length < 3) vl.push("");
    vl.forEach(function (line) { var p = line.split("|"); h.push('<tr><td>' + dots(p[0], 22) + '</td><td>' + dots(p[1], 12) + '</td><td class="c">' + dots(p[2], 6) + '</td></tr>'); });
    h.push('</tbody></table>');

    h.push('<h2>V. Ý KIẾN PHÁT BIỂU ĐÁNG CHÚ Ý</h2>');
    var yl = String(bb.yk || "").split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    while (yl.length < 3) yl.push("");
    yl.forEach(function (x, i) { h.push('<p>' + (i + 1) + '. ' + (x ? e(x) : dots("", 70)) + '</p>'); });
    h.push('<p class="sm it">Toàn bộ ' + (d.cmtCount || 0) + ' ý kiến bằng chữ của thành viên lưu ở file ý kiến xuất từ web app.</p>');

    h.push('<h2>VI. XÁC NHẬN BIÊN BẢN</h2>');
    h.push('<p>1. Biên bản được Thư ký đọc lại trước Đại hội lúc ' + dots(bb.doc, 8) + '.</p>');
    h.push('<p>2. Thành viên xác nhận trên web app: <b>' + ((d.confirmed || []).length) + ' / ' + (d.attendees || 0) + '</b> người có mặt. Danh sách xác nhận (họ tên, giờ xác nhận) kèm theo tại Phụ lục.' +
      (d.stale ? ' Có ' + d.stale + ' người xác nhận trước khi kết luận được sửa, cần xác nhận lại.' : "") + '</p>');
    h.push('<p>3. Ban chủ nhiệm và Ban cố vấn ký tay dưới đây.</p>');
    h.push('<p>Đại hội bế mạc lúc ' + dots(bb.kth, 8) + ' cùng ngày. Biên bản gồm ' + dots(bb.st, 3) + ' trang, lập thành ' + dots(bb.sb, 3) + ' bản, lưu tại Câu lạc bộ./.</p>');
    function sig(t, name) { return '<td><b>' + t + '</b><br><i>(Ký, ghi rõ họ tên)</i><div class="sp"></div>' + (name ? e(name) : "") + '</td>'; }
    h.push('<table class="sg"><tr>' + sig("THƯ KÝ", bb.tk) + sig("CHỦ TRÌ", "ThS.BS. Lê Kim Long") + '</tr><tr>' + sig("ĐẠI DIỆN BAN CHỦ NHIỆM", bb.dbcn) + sig("ĐẠI DIỆN BAN CỐ VẤN", bb.dbcv) + '</tr></table>');

    h.push('<div class="nb"></div><p class="sub">Phụ lục</p><p class="sub">DANH SÁCH THÀNH VIÊN XÁC NHẬN BIÊN BẢN TRÊN WEB APP</p>' +
      '<p class="it" style="text-align:center;margin:0;font-size:12pt">(Kèm theo Biên bản số ' + (bb.so ? e(bb.so) : "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;") + '/BB-NKTV ' + dateLong + ')</p><p class="ln">________________</p>');
    h.push('<table class="g"><thead><tr><th style="width:8%">STT</th><th>Họ và tên</th><th style="width:20%">Nhà</th><th style="width:15%">Vai trò</th><th style="width:26%">Giờ xác nhận</th></tr></thead><tbody>');
    (d.confirmed || []).forEach(function (x, i) { h.push('<tr><td class="c">' + (i + 1) + '</td><td>' + e(x.n) + '</td><td>' + e(x.house || "") + '</td><td>' + e(x.role || "") + '</td><td class="c">' + e(hhmmVN(x.ts)) + '</td></tr>'); });
    if (!(d.confirmed || []).length) h.push('<tr><td colspan="5" class="c"><i>Chưa có thành viên xác nhận.</i></td></tr>');
    h.push('</tbody></table>');
    h.push('<p class="sm it">Danh sách lấy từ dữ liệu xác nhận trên web app (mã phòng ' + e(d.room || "") + '), xuất lúc ' + e(hhmmVN(d.now || Date.now())) + '. Phụ lục có thông tin cá nhân, chỉ lưu nội bộ Ban tổ chức và Ban cố vấn.</p>');
    h.push('</div></body></html>');
    // Dòng có ô ghi tay canh trái, để khoảng trắng không bị giãn khi canh đều.
    h = h.map(function (x) { return /^<p>/.test(x) && x.indexOf('class="dot"') >= 0 ? '<p class="l">' + x.slice(3) : x; });
    return h.join("\n");
  }

  var BQ = {
    HOUSES: HOUSES, HOUSE_ORDER: HOUSE_ORDER, ROLES: ROLES, ROLE_ORDER: ROLE_ORDER, DEFAULT_ITEMS: DEFAULT_ITEMS,
    DEFAULT_META: DEFAULT_META, CONCLUSIONS: CONCLUSIONS, YN3: YN3,
    norm: norm, meta: meta, canVote: canVote, isMemberEligibleGeneral: isMemberEligibleGeneral,
    presence: presence, tally: tally, parseVote: parseVote, parseAttendance: parseAttendance,
    reconcile: reconcile, toCSV: toCSV, pctText: pctText, syncItems: syncItems, remain: remain, fmtCd: fmtCd, notVoted: notVoted, hashStr: hashStr, houseIndex: houseIndex, roleFromText: roleFromText,
    parseFirebaseConfig: parseFirebaseConfig, encodeCfg: encodeCfg, decodeCfg: decodeCfg, pickCfg: pickCfg,
    ANNOUNCE: ANNOUNCE, BB_FIELDS: BB_FIELDS, buildMinutes: buildMinutes, splitTitle: splitTitle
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
