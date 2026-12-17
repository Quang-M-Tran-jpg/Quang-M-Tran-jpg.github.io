// Nội dung chủ đề nghiên cứu mặc định của 8 nhóm, lấy từ bảng chia nhóm của BTC.
// t: tên chủ đề ngắn (hiện trên ô vuông màn chiếu)
// d: lĩnh vực và chủ đề cụ thể đầy đủ (chỉ hiện trên điện thoại)
// c: "Cần thành viên có khả năng", mỗi dòng một tiêu chí (gộp các dòng trong bảng thuộc chủ đề này).
// Người chủ trì sửa bằng nút ✎ trên màn chiếu thì bản sửa được ưu tiên hơn file này.
window.APP_CONFIG = window.APP_CONFIG || {};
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
        "t": "Tim mạch – Hô hấp",
        "c": [
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Lĩnh vực: Hô hấp, Di truyền và hệ gen, Miễn dịch học, Tim mạch, Y tế số và AI trong y tế."
      },
      {
        "t": "Miễn dịch – Di truyền",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Lĩnh vực: Miễn dịch học, Di truyền và hệ gen, Sinh học tế bào và phân tử."
      },
      {
        "t": "Nhi khoa – Dinh dưỡng",
        "c": [
          "Hỗ trợ ở tất cả các khâu nghiên cứu"
        ],
        "d": "Lĩnh vực: Nhi khoa, Dinh dưỡng, Bệnh truyền nhiễm, Tiêu hoá. Chủ đề cụ thể: Nhi khoa tổng quát."
      },
      {
        "t": "Thần kinh – Lão khoa",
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
        "d": "Lĩnh vực: Thần kinh, Lão khoa, Gây mê hồi sức. Chủ đề cụ thể: neuroscience, polypharmacy, pain science."
      },
      {
        "t": "Gây mê – Y học đau",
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
        "d": "Lĩnh vực: Gây mê hồi sức, Y học đau, Thần kinh, Thuốc và sử dụng thuốc. Chủ đề cụ thể: đau cấp, đau mạn và quá trình chuyển từ đau cấp sang đau mạn; đau ung thư; đau hỗn hợp, đau thần kinh; đau trong bệnh khớp viêm; sử dụng thuốc giảm đau an toàn; rối loạn sử dụng chất ở nhân viên gây mê hồi sức; trí tuệ nhân tạo (AI) trong nghiên cứu y học."
      },
      {
        "t": "Tiêu hoá – Nội tiết",
        "c": [
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Lĩnh vực: Tiêu hoá, Nội tiết – chuyển hoá, Dinh dưỡng."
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
        "d": "Lĩnh vực: Ung thư, Y học đau và Gây mê hồi sức, Miễn dịch học."
      },
      {
        "t": "AI và y tế số",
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
        "d": "Lĩnh vực: Y tế số và AI trong y tế, Tim mạch, Giáo dục khối ngành sức khoẻ."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Ung thư cổ tử cung – Sinh sản",
        "c": [
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu"
        ],
        "d": "Lĩnh vực: Ung thư, Sức khoẻ sinh sản, Y tế số và AI trong y tế. Chủ đề cụ thể: Ung thư cổ tử cung, di truyền và hỗ trợ sinh sản."
      },
      {
        "t": "Ung thư – Thần kinh",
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
        "d": "Lĩnh vực: Ung thư, Thần kinh."
      },
      {
        "t": "Giải phẫu – Mạch máu – Nhân trắc",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Lĩnh vực: Tiêu hoá, Giáo dục khối ngành sức khoẻ, Giải phẫu, Ung thư, Tim mạch, Hô hấp, Tạo hình, Chẩn đoán hình ảnh. Chủ đề cụ thể: Nghiên cứu mạch máu, thần kinh, nhân trắc."
      },
      {
        "t": "Tiêu hoá – Giáo dục y khoa",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương"
        ],
        "d": "Lĩnh vực: Tiêu hoá, Giáo dục khối ngành sức khoẻ, Giải phẫu."
      },
      {
        "t": "Chẩn đoán hình ảnh – Y học hạt nhân",
        "c": [
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Lĩnh vực: Ung thư, Tim mạch, Hô hấp, Tiêu hoá, Giải phẫu, Tạo hình, Chẩn đoán hình ảnh, Y tế số và AI trong y tế, Y học hạt nhân."
      },
      {
        "t": "AI và hệ thống y tế",
        "c": [
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu"
        ],
        "d": "Lĩnh vực: Ung thư, Sức khoẻ sinh sản, Y tế số và AI trong y tế, Hệ thống và dịch vụ y tế, Y học hạt nhân."
      }
    ]
  },
  {
    "need": "",
    "items": [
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
        "d": "Lĩnh vực: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ, Nhi khoa, Quản lý y tế."
      },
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
        "d": "Lĩnh vực: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ."
      },
      {
        "t": "Y tế công cộng – Dự phòng",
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
        "d": "Lĩnh vực: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ."
      },
      {
        "t": "Giáo dục y khoa – Năng lực sức khoẻ",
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
        "d": "Lĩnh vực: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ."
      },
      {
        "t": "Nhi khoa – Dinh dưỡng",
        "c": [
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu"
        ],
        "d": "Lĩnh vực: Sức khoẻ tâm thần, Nhi khoa, Y tế số và AI trong y tế, Quản lý y tế, Dinh dưỡng."
      },
      {
        "t": "Quản lý y tế",
        "c": [],
        "d": "Lĩnh vực: Sức khoẻ tâm thần, Nhi khoa, Y tế số và AI trong y tế, Quản lý y tế."
      },
      {
        "t": "AI và y tế số",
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
        "d": "Lĩnh vực: Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ, Nhi khoa, Quản lý y tế."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Sinh học phân tử – Di truyền",
        "c": [],
        "d": "Lĩnh vực: Sinh học tế bào và phân tử, Di truyền và hệ gen, Ung thư, Thần kinh, Miễn dịch học."
      },
      {
        "t": "Ung thư",
        "c": [],
        "d": "Lĩnh vực: Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Thần kinh",
        "c": [],
        "d": "Lĩnh vực: Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Miễn dịch học",
        "c": [],
        "d": "Lĩnh vực: Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Ung thư – Tiêu hoá",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Lĩnh vực: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Sức khoẻ tâm thần",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Lĩnh vực: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Dinh dưỡng – Y học cổ truyền",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Lĩnh vực: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "Y tế công cộng – Giáo dục y khoa",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Lĩnh vực: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      },
      {
        "t": "AI và y tế số",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": "Lĩnh vực: Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Thần kinh – Tâm thần",
        "c": [],
        "d": "Lĩnh vực: Thần kinh, Sức khoẻ tâm thần, Sinh học tế bào và phân tử, Y tế số và AI trong y tế. Chủ đề cụ thể: Khoa học thần kinh, sức khoẻ tâm thần, AI trong tâm thần."
      },
      {
        "t": "AI trong tâm thần và y tế",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu"
        ],
        "d": "Lĩnh vực: Thần kinh, Sức khoẻ tâm thần, Sinh học tế bào và phân tử, Y tế số và AI trong y tế, Di truyền và hệ gen."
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
        "d": "Lĩnh vực: Di truyền và hệ gen, Y tế số và AI trong y tế, Nhãn khoa."
      },
      {
        "t": "Nhãn khoa",
        "c": [],
        "d": "Lĩnh vực: Di truyền và hệ gen, Nhãn khoa."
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
        "d": "Lĩnh vực: Ung thư, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học."
      },
      {
        "t": "Sinh học phân tử – Di truyền",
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
        "d": "Lĩnh vực: Sinh học tế bào và phân tử, Di truyền và hệ gen."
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
        "d": "Lĩnh vực: Miễn dịch học, Sinh học tế bào và phân tử."
      },
      {
        "t": "Tiêu hoá – Hô hấp – Nội tiết",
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
        "d": "Lĩnh vực: Tiêu hoá, Hô hấp, Nội tiết – chuyển hoá."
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
        "d": "Lĩnh vực: Bệnh truyền nhiễm, Miễn dịch học, Hệ thống và dịch vụ y tế."
      },
      {
        "t": "Thuốc và sử dụng thuốc",
        "c": [],
        "d": "Lĩnh vực: Thuốc và sử dụng thuốc, Sinh học tế bào và phân tử."
      },
      {
        "t": "Y tế công cộng – Giáo dục y khoa",
        "c": [],
        "d": "Lĩnh vực: Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ."
      },
      {
        "t": "AI và thiết bị y tế",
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
        "d": "Lĩnh vực: Y tế số và AI trong y tế, Thiết bị y tế, Hệ thống và dịch vụ y tế."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Sốt xuất huyết – Suy hô hấp",
        "c": [
          "Phân tích dữ liệu",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo",
          "Viết bài báo tiếng Anh và nộp bài"
        ],
        "d": "Lĩnh vực: Bệnh truyền nhiễm, Y học dự phòng, Hệ thống và dịch vụ y tế, Y tế số và AI trong y tế. Chủ đề cụ thể: Suy hô hấp, sốc sốt xuất huyết."
      },
      {
        "t": "Truyền nhiễm nhi",
        "c": [],
        "d": "Lĩnh vực: Bệnh truyền nhiễm, Nhi khoa, Y tế số và AI trong y tế, Thiết bị y tế."
      },
      {
        "t": "Y tế công cộng – Dự phòng",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Phân tích dữ liệu",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo",
          "Viết bài báo tiếng Anh và nộp bài"
        ],
        "d": "Lĩnh vực: Bệnh truyền nhiễm, Y học dự phòng, Hệ thống và dịch vụ y tế, Y tế số và AI trong y tế, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ."
      },
      {
        "t": "Giáo dục y khoa",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu"
        ],
        "d": "Lĩnh vực: Bệnh truyền nhiễm, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế."
      },
      {
        "t": "AI và thiết bị y tế",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Phân tích dữ liệu",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo",
          "Viết bài báo tiếng Anh và nộp bài"
        ],
        "d": "Lĩnh vực: Bệnh truyền nhiễm, Y học dự phòng, Hệ thống và dịch vụ y tế, Y tế số và AI trong y tế, Nhi khoa, Thiết bị y tế, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ."
      }
    ]
  }
];
