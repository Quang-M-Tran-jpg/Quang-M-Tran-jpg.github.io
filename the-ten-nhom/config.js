// Cài đặt của công cụ thẻ tên chia nhóm.
// Chỉ cần sửa file này. Xem HUONG-DAN.md để lấy apiKey và databaseURL từ Firebase.
window.APP_CONFIG = {
  // Tiêu đề màn chiếu và điện thoại (đổi được ngay trên màn chiếu).
  title: "Sơ đồ khu vực nhóm",
  // Phần chữ trong tiêu đề được tô vàng, và dòng nhỏ phía trên tiêu đề
  titleAccent: "khu vực nhóm",
  tag: "10:00 · Di chuyển về khu vực nhóm",

  // Tên nhóm, theo thứ tự số nhóm (tối đa 8). Đổi được ngay trên màn chiếu.
  groups: ["Nội – Nhi – Gây mê", "Sản – Giải phẫu – CĐHA", "Y tế công cộng – Quản lý y tế", "Di truyền – SHPT", "Ngoại – CTCH", "Tai mũi họng – Mắt – Tâm thần", "Y học cơ bản", "Nhiễm – Vi sinh – Ký sinh"],

  // Dòng nhỏ dưới tên nhóm trên màn chiếu (để trống nếu không cần). Bắt đầu bằng "~".
  topics: ["", "", "", "", "", "", "~Sinh hoá, hoá sinh, dược lý…", ""],

  // Chủ đề nghiên cứu chi tiết, chỉ hiện trên điện thoại sau khi chọn nhóm.
  // Người tham gia đánh dấu một hoặc nhiều chủ đề.
  //   "Chủ đề | đang cần gì" : mỗi dòng một chủ đề
  //   "Cần: ..."             : nhu cầu chung của cả nhóm
  // Tên ngắn của từng ô chủ đề trên màn chiếu, cùng thứ tự với các chủ đề trong details
  tiles: [
      [
          "Tiêu hoá – nội tiết",
          "Tim mạch – hô hấp",
          "Nhi khoa – dinh dưỡng",
          "Thần kinh – lão khoa",
          "Đau – gây mê hồi sức"
      ],
      [
          "Ung thư CTC – sinh sản",
          "Giải phẫu – nhân trắc",
          "Ung thư – thần kinh",
          "CĐHA – YH hạt nhân",
          "Hệ thống y tế – giáo dục"
      ],
      [
          "Y tế dự phòng",
          "Tâm thần – quản lý y tế",
          "Nhi khoa – dinh dưỡng",
          "Tim mạch – giáo dục y khoa"
      ],
      [
          "Di truyền – hệ gen",
          "Sinh học phân tử",
          "Ung thư – thần kinh – miễn dịch"
      ],
      [
          "Ung thư – tiêu hoá",
          "Tâm thần – y tế công cộng",
          "YHCT – giáo dục – AI"
      ],
      [
          "Thần kinh – tâm thần",
          "Di truyền – AI",
          "Nhãn khoa – di truyền"
      ],
      [
          "Ung thư – tiêu hoá – thuốc",
          "Sinh học phân tử – miễn dịch",
          "Hô hấp – nội tiết – nhiễm"
      ],
      [
          "Sốt xuất huyết",
          "Truyền nhiễm nhi",
          "Dự phòng – giáo dục y khoa"
      ]
  ],

  details: [
    "Cần: viết bài, hiệu đính tiếng Anh\nTiêu hoá, nội tiết – chuyển hoá: tổng quan hệ thống, phân tích gộp\nTim mạch, hô hấp, AI trong y tế | kết nối cơ sở nghiên cứu, xử lý dữ liệu\nNhi khoa, dinh dưỡng | thiết kế nghiên cứu\nThần kinh, lão khoa, dùng nhiều thuốc | thu thập dữ liệu, làm xét nghiệm\nĐau cấp – mạn, đau ung thư, gây mê hồi sức | phân tích số liệu",
    "Ung thư cổ tử cung, hỗ trợ sinh sản | xây công cụ thu thập, phân tích số liệu\nGiải phẫu, nhân trắc, mạch máu – thần kinh | hiệu đính tiếng Anh\nUng thư, thần kinh | hỗ trợ trọn quy trình nghiên cứu\nChẩn đoán hình ảnh, y học hạt nhân, AI trong y tế\nHệ thống y tế, giáo dục y khoa | thiết kế nghiên cứu",
    "Y tế công cộng, dự phòng, năng lực sức khoẻ | phân tích số liệu, viết bài\nSức khoẻ tâm thần, quản lý y tế, AI trong y tế\nNhi khoa, dinh dưỡng | thiết kế nghiên cứu, kết nối cơ sở nghiên cứu\nTim mạch, giáo dục y khoa",
    "Cần: đưa ý tưởng đề tài để cùng làm (nhóm góp được xét nghiệm, thiết kế nghiên cứu)\nDi truyền, hệ gen\nSinh học tế bào – phân tử\nUng thư, thần kinh, miễn dịch",
    "Cần: tìm tài liệu, thiết kế nghiên cứu, phân tích số liệu\nUng thư, tiêu hoá, dinh dưỡng\nSức khoẻ tâm thần, y tế công cộng\nY học cổ truyền, giáo dục y khoa, AI trong y tế",
    "Khoa học thần kinh, sức khoẻ tâm thần, AI trong tâm thần\nDi truyền, hệ gen, AI trong y tế | thiết kế nghiên cứu, làm xét nghiệm, xử lý dữ liệu\nNhãn khoa – di truyền: đang thu thập dữ liệu",
    "Ung thư, tiêu hoá, thuốc và sử dụng thuốc: đã có bản thảo\nSinh học tế bào – phân tử, di truyền, miễn dịch\nHô hấp, nội tiết, truyền nhiễm, thiết bị y tế | phân tích số liệu, viết bài",
    "Sốt xuất huyết: suy hô hấp, sốc | phân tích số liệu, viết bài tiếng Anh\nTruyền nhiễm nhi, thiết bị y tế, AI trong y tế\nY học dự phòng, giáo dục y khoa | kết nối cơ sở nghiên cứu, làm xét nghiệm"
  ],

  // Sơ đồ chỗ ngồi theo dãy (giống sơ đồ BTC). Mỗi cột ghi số nhóm từ trên xuống.
  // Xoá cả mục layout để quay về lưới đều.
  layout: [
    { labels: ["Dãy 1"], groups: [1, 3] },
    { labels: ["Dãy 2", "Dãy 3"], wide: true, banner: "Đại diện Ban lãnh đạo khoa", groups: [7, 5, 6, 8] },
    { labels: ["Dãy 4"], groups: [2, 4] }
  ],

  // Màu từng nhóm, theo số nhóm
  colors: ["#1d4ed8", "#b91c1c", "#047857", "#6d28d9", "#b45309", "#0e7490", "#be185d", "#4d7c0f"],

  // Ô nhập trên điện thoại.
  //  - Tên luôn có và luôn hiện trên thẻ.
  //  - note: một dòng ngắn hiện dưới tên trên thẻ (ví dụ: đơn vị, khoá). false = ẩn.
  //  - phone, email: chỉ người chủ trì xem được (không hiện trên màn chiếu). false = ẩn.
  fields: {
    note: false,
    noteLabel: "Đơn vị / khoá",
    phone: true,
    email: true
  },

  // Dán 2 giá trị từ Firebase vào đây (xem HUONG-DAN.md, bước 4).
  // Nếu để trống, trang màn chiếu sẽ hiện ô để dán đoạn firebaseConfig.
  firebase: {
    apiKey: "AIzaSyD_•••••••••••••••••••••••••••••••",
    databaseURL: "https://the-ten-nhom-workshop02-default-rtdb.asia-southeast1.firebasedatabase.app"
  }
};
