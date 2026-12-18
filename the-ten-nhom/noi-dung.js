// Nội dung chủ đề nghiên cứu mặc định của 8 nhóm, lấy từ bảng chia nhóm của BTC.
// t: tên lĩnh vực đúng như mẫu khảo sát (hiện trên ô vuông màn chiếu)
// d: chủ đề cụ thể người đăng ký ghi trong khảo sát (chỉ hiện trên điện thoại)
// c: "Cần thành viên có khả năng", mỗi dòng một tiêu chí (gộp các dòng trong bảng thuộc chủ đề này).
// Người chủ trì sửa bằng nút ✎ trên màn chiếu thì bản sửa được ưu tiên hơn file này.
window.APP_CONFIG = window.APP_CONFIG || {};
window.APP_CONFIG.title = "Sơ đồ khu vực";
window.APP_CONFIG.titleAccent = "khu vực";
window.APP_CONFIG.criteria = [
  "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
  "Tìm kiếm và quản lý tài liệu khoa học",
  "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
  "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
  "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
  "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
  "Tuyển người tham gia và thu thập dữ liệu theo quy trình",
  "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
  "Quản lý và làm sạch dữ liệu nghiên cứu",
  "Phân tích dữ liệu",
  "Viết và chỉnh sửa nội dung khoa học của bản thảo",
  "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
];
window.APP_CONFIG.plans = [
  {
    "need": "",
    "items": [
      {
        "t": "Hô hấp",
        "c": [
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Hô hấp, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Di truyền và hệ gen",
        "c": [
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Hô hấp, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Miễn dịch học",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Hô hấp, Di truyền và hệ gen, Miễn dịch học | Ung thư, Thần kinh, Giáo dục khối ngành sức khoẻ, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế, Y học đau và Gây mê hồi sức | Nội tiết – chuyển hoá, Nhi khoa, Dinh dưỡng, Sinh học tế bào và phân tử, Miễn dịch học, Y tế số và AI trong y tế."
      },
      {
        "t": "Nhi khoa",
        "c": [
          "Hỗ trợ ở tất cả các khâu nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Nhi khoa, Dinh dưỡng | Nội tiết – chuyển hoá, Nhi khoa, Dinh dưỡng, Sinh học tế bào và phân tử, Miễn dịch học, Y tế số và AI trong y tế | Nhi khoa tổng quát."
      },
      {
        "t": "Dinh dưỡng",
        "c": [
          "Hỗ trợ ở tất cả các khâu nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Nhi khoa, Dinh dưỡng | Nội tiết – chuyển hoá, Nhi khoa, Dinh dưỡng, Sinh học tế bào và phân tử, Miễn dịch học, Y tế số và AI trong y tế | Nhi khoa tổng quát."
      },
      {
        "t": "Thần kinh",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Thần kinh, Lão khoa, Gây mê hồi sức, neuroscience, polypharmacy, pain science | Ung thư, Thần kinh, Giáo dục khối ngành sức khoẻ, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế, Y học đau và Gây mê hồi sức."
      },
      {
        "t": "Lão khoa",
        "c": [
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Thần kinh, Lão khoa, Gây mê hồi sức, neuroscience, polypharmacy, pain science."
      },
      {
        "t": "Gây mê hồi sức",
        "c": [
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Thần kinh, Lão khoa, Gây mê hồi sức, neuroscience, polypharmacy, pain science."
      },
      {
        "t": "Tiêu hoá",
        "c": [
          "Hỗ trợ ở tất cả các khâu nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Tiêu hoá, Nội tiết – chuyển hoá | Nhi khoa tổng quát."
      },
      {
        "t": "Nội tiết – chuyển hoá",
        "c": [
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tiêu hoá, Nội tiết – chuyển hoá | Nội tiết – chuyển hoá, Nhi khoa, Dinh dưỡng, Sinh học tế bào và phân tử, Miễn dịch học, Y tế số và AI trong y tế."
      },
      {
        "t": "Tim mạch",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tim mạch, Y tế số và AI trong y tế."
      },
      {
        "t": "Y tế số và AI trong y tế",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tim mạch, Y tế số và AI trong y tế | Ung thư, Thần kinh, Giáo dục khối ngành sức khoẻ, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế, Y học đau và Gây mê hồi sức | Nội tiết – chuyển hoá, Nhi khoa, Dinh dưỡng, Sinh học tế bào và phân tử, Miễn dịch học, Y tế số và AI trong y tế."
      },
      {
        "t": "Ung thư",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Thần kinh, Giáo dục khối ngành sức khoẻ, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế, Y học đau và Gây mê hồi sức."
      },
      {
        "t": "Giáo dục khối ngành sức khoẻ",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Thần kinh, Giáo dục khối ngành sức khoẻ, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế, Y học đau và Gây mê hồi sức."
      },
      {
        "t": "Thuốc và sử dụng thuốc",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Thần kinh, Giáo dục khối ngành sức khoẻ, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế, Y học đau và Gây mê hồi sức."
      },
      {
        "t": "Y học đau và Gây mê hồi sức",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: đau cấp, đau mạn và quá trình chuyển từ đau cấp sang đau mạn; đau ung thư; đau hỗn hợp, đau thần kinh; đau trong bệnh khớp viêm; sử dụng thuốc giảm đau an toàn; rối loạn sử dụng chất ở nhân viên gây mê hồi sức; trí tuệ nhân tạo (AI) trong nghiên cứu y học."
      },
      {
        "t": "Sinh học tế bào và phân tử",
        "c": [],
        "d": "Chủ đề đăng ký: Nội tiết – chuyển hoá, Nhi khoa, Dinh dưỡng, Sinh học tế bào và phân tử, Miễn dịch học, Y tế số và AI trong y tế."
      },
      {
        "t": "Bệnh truyền nhiễm",
        "c": [
          "Hỗ trợ ở tất cả các khâu nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Nhi khoa tổng quát."
      },
      {
        "t": "Hệ thống và dịch vụ y tế",
        "c": [
          "Hỗ trợ ở tất cả các khâu nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Nhi khoa tổng quát."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Ung thư",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Tuyển người tham gia và thu thập dữ liệu theo quy trình",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư cổ tử cung, di truyền và hỗ trợ sinh sản | Ung thư, Thần kinh | Nghiên cứu mạch máu, thần kinh, nhân trắc."
      },
      {
        "t": "Sức khoẻ sinh sản",
        "c": [
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư cổ tử cung, di truyền và hỗ trợ sinh sản."
      },
      {
        "t": "Y tế số và AI trong y tế",
        "c": [
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư cổ tử cung, di truyền và hỗ trợ sinh sản | Hệ thống và dịch vụ y tế, Y tế số và AI trong y tế | Y tế số và AI trong y tế, Y học hạt nhân."
      },
      {
        "t": "Tiêu hoá",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tiêu hoá, Giáo dục khối ngành sức khoẻ, Giải phẫu | Nghiên cứu mạch máu, thần kinh, nhân trắc."
      },
      {
        "t": "Giáo dục khối ngành sức khoẻ",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương"
        ],
        "d": "Chủ đề đăng ký: Tiêu hoá, Giáo dục khối ngành sức khoẻ, Giải phẫu."
      },
      {
        "t": "Giải phẫu",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tiêu hoá, Giáo dục khối ngành sức khoẻ, Giải phẫu | Nghiên cứu mạch máu, thần kinh, nhân trắc."
      },
      {
        "t": "Thần kinh",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Tuyển người tham gia và thu thập dữ liệu theo quy trình",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Thần kinh."
      },
      {
        "t": "Hệ thống và dịch vụ y tế",
        "c": [],
        "d": "Chủ đề đăng ký: Hệ thống và dịch vụ y tế, Y tế số và AI trong y tế."
      },
      {
        "t": "Tim mạch",
        "c": [
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Nghiên cứu mạch máu, thần kinh, nhân trắc."
      },
      {
        "t": "Hô hấp",
        "c": [
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Nghiên cứu mạch máu, thần kinh, nhân trắc."
      },
      {
        "t": "Tạo hình",
        "c": [
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Nghiên cứu mạch máu, thần kinh, nhân trắc."
      },
      {
        "t": "Chẩn đoán hình ảnh",
        "c": [
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Nghiên cứu mạch máu, thần kinh, nhân trắc."
      },
      {
        "t": "Y học hạt nhân",
        "c": [],
        "d": "Chủ đề đăng ký: Y tế số và AI trong y tế, Y học hạt nhân."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Tim mạch",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ."
      },
      {
        "t": "Sức khoẻ tâm thần",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ | Sức khoẻ tâm thần, Nhi khoa, Y tế số và AI trong y tế, Quản lý y tế."
      },
      {
        "t": "Y tế công cộng / Y học dự phòng",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ."
      },
      {
        "t": "Giáo dục khối ngành sức khoẻ",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ."
      },
      {
        "t": "Y tế số và AI trong y tế",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ | Sức khoẻ tâm thần, Nhi khoa, Y tế số và AI trong y tế, Quản lý y tế."
      },
      {
        "t": "Năng lực sức khoẻ",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ."
      },
      {
        "t": "Nhi khoa",
        "c": [
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Sức khoẻ tâm thần, Nhi khoa, Y tế số và AI trong y tế, Quản lý y tế | Nhi khoa, Dinh dưỡng."
      },
      {
        "t": "Quản lý y tế",
        "c": [],
        "d": "Chủ đề đăng ký: Sức khoẻ tâm thần, Nhi khoa, Y tế số và AI trong y tế, Quản lý y tế."
      },
      {
        "t": "Dinh dưỡng",
        "c": [
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Nhi khoa, Dinh dưỡng."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Sinh học tế bào và phân tử",
        "c": [],
        "d": "Chủ đề đăng ký: Sinh học tế bào và phân tử, Di truyền và hệ gen | Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Di truyền và hệ gen",
        "c": [],
        "d": "Chủ đề đăng ký: Sinh học tế bào và phân tử, Di truyền và hệ gen | Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Ung thư",
        "c": [],
        "d": "Chủ đề đăng ký: Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Thần kinh",
        "c": [],
        "d": "Chủ đề đăng ký: Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Miễn dịch học",
        "c": [],
        "d": "Chủ đề đăng ký: Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Ung thư",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Tiêu hoá",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Sức khoẻ tâm thần",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Dinh dưỡng",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Y tế công cộng / Y học dự phòng",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Giáo dục khối ngành sức khoẻ",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Y học cổ truyền",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Y tế số và AI trong y tế",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Thần kinh",
        "c": [],
        "d": "Chủ đề đăng ký: Khoa học thần kinh, sức khoẻ tâm thần, AI trong tâm thần."
      },
      {
        "t": "Sức khoẻ tâm thần",
        "c": [],
        "d": "Chủ đề đăng ký: Khoa học thần kinh, sức khoẻ tâm thần, AI trong tâm thần."
      },
      {
        "t": "Sinh học tế bào và phân tử",
        "c": [],
        "d": "Chủ đề đăng ký: Khoa học thần kinh, sức khoẻ tâm thần, AI trong tâm thần."
      },
      {
        "t": "Y tế số và AI trong y tế",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Khoa học thần kinh, sức khoẻ tâm thần, AI trong tâm thần | Di truyền và hệ gen, Y tế số và AI trong y tế."
      },
      {
        "t": "Di truyền và hệ gen",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Di truyền và hệ gen, Y tế số và AI trong y tế | Di truyền và hệ gen, Nhãn khoa."
      },
      {
        "t": "Nhãn khoa",
        "c": [],
        "d": "Chủ đề đăng ký: Di truyền và hệ gen, Nhãn khoa."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Ung thư",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế | Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      },
      {
        "t": "Tiêu hoá",
        "c": [],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế."
      },
      {
        "t": "Y tế công cộng / Y học dự phòng",
        "c": [],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế."
      },
      {
        "t": "Giáo dục khối ngành sức khoẻ",
        "c": [],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế."
      },
      {
        "t": "Sinh học tế bào và phân tử",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế | Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      },
      {
        "t": "Di truyền và hệ gen",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế | Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      },
      {
        "t": "Miễn dịch học",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế | Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      },
      {
        "t": "Thuốc và sử dụng thuốc",
        "c": [],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế."
      },
      {
        "t": "Y tế số và AI trong y tế",
        "c": [],
        "d": "Chủ đề đăng ký: Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế."
      },
      {
        "t": "Hô hấp",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      },
      {
        "t": "Nội tiết – chuyển hoá",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      },
      {
        "t": "Bệnh truyền nhiễm",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      },
      {
        "t": "Hệ thống và dịch vụ y tế",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      },
      {
        "t": "Thiết bị y tế",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề đăng ký: Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Bệnh truyền nhiễm",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Phân tích dữ liệu",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo",
          "Viết bài báo tiếng Anh và nộp bài"
        ],
        "d": "Chủ đề đăng ký: Suy hô hấp, sốc sốt xuất huyết | Bệnh truyền nhiễm, Nhi khoa, Y tế số và AI trong y tế, Thiết bị y tế | Bệnh truyền nhiễm, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế."
      },
      {
        "t": "Y học dự phòng",
        "c": [
          "Phân tích dữ liệu",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo",
          "Viết bài báo tiếng Anh và nộp bài"
        ],
        "d": "Chủ đề đăng ký: Suy hô hấp, sốc sốt xuất huyết."
      },
      {
        "t": "Hệ thống và dịch vụ y tế",
        "c": [
          "Phân tích dữ liệu",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo",
          "Viết bài báo tiếng Anh và nộp bài"
        ],
        "d": "Chủ đề đăng ký: Suy hô hấp, sốc sốt xuất huyết."
      },
      {
        "t": "Y tế số và AI trong y tế",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Phân tích dữ liệu",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo",
          "Viết bài báo tiếng Anh và nộp bài"
        ],
        "d": "Chủ đề đăng ký: Suy hô hấp, sốc sốt xuất huyết | Bệnh truyền nhiễm, Nhi khoa, Y tế số và AI trong y tế, Thiết bị y tế | Bệnh truyền nhiễm, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế."
      },
      {
        "t": "Nhi khoa",
        "c": [],
        "d": "Chủ đề đăng ký: Bệnh truyền nhiễm, Nhi khoa, Y tế số và AI trong y tế, Thiết bị y tế."
      },
      {
        "t": "Thiết bị y tế",
        "c": [],
        "d": "Chủ đề đăng ký: Bệnh truyền nhiễm, Nhi khoa, Y tế số và AI trong y tế, Thiết bị y tế."
      },
      {
        "t": "Y tế công cộng / Y học dự phòng",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Bệnh truyền nhiễm, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế."
      },
      {
        "t": "Giáo dục khối ngành sức khoẻ",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu"
        ],
        "d": "Chủ đề đăng ký: Bệnh truyền nhiễm, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế."
      }
    ]
  }
];
