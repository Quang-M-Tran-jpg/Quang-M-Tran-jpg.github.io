// Nội dung chủ đề nghiên cứu mặc định của 8 nhóm, lấy từ bảng chia nhóm của BTC.
// t: một dòng của bảng chia nhóm (hiện trên ô vuông màn chiếu)
// d: chủ đề cụ thể người đăng ký ghi trong khảo sát (chỉ hiện trên điện thoại)
// c: "Cần thành viên có khả năng" của dòng đó, mỗi dòng một tiêu chí.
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
        "t": "Hô hấp, Di truyền và hệ gen, Miễn dịch học",
        "c": [
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": ""
      },
      {
        "t": "Nhi khoa, Dinh dưỡng",
        "c": [
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": ""
      },
      {
        "t": "Thần kinh, Lão khoa, Gây mê hồi sức, neuroscience, polypharmacy, pain science",
        "c": [
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": ""
      },
      {
        "t": "Tiêu hoá, Nội tiết – chuyển hoá",
        "c": [
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": ""
      },
      {
        "t": "Tim mạch, Y tế số và AI trong y tế",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": ""
      },
      {
        "t": "Ung thư, Thần kinh, Giáo dục khối ngành sức khoẻ, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế, Y học đau và Gây mê hồi sức",
        "c": [
          "Trích xuất và tóm tắt thông tin từ tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu",
          "Viết và chỉnh sửa nội dung khoa học của bản thảo",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Chủ đề cụ thể: đau cấp, đau mạn và quá trình chuyển từ đau cấp sang đau mạn; đau ung thư; đau hỗn hợp, đau thần kinh; đau trong bệnh khớp viêm; sử dụng thuốc giảm đau an toàn; rối loạn sử dụng chất ở nhân viên gây mê hồi sức; trí tuệ nhân tạo (AI) trong nghiên cứu y học."
      },
      {
        "t": "Nội tiết – chuyển hoá, Nhi khoa, Dinh dưỡng, Sinh học tế bào và phân tử, Miễn dịch học, Y tế số và AI trong y tế",
        "c": [],
        "d": ""
      },
      {
        "t": "Nhi khoa tổng quát",
        "c": [
          "Hỗ trợ ở tất cả các khâu nghiên cứu"
        ],
        "d": "Lĩnh vực: Tiêu hoá, Bệnh truyền nhiễm, Nhi khoa, Dinh dưỡng, Hệ thống và dịch vụ y tế."
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Ung thư cổ tử cung, di truyền và hỗ trợ sinh sản",
        "c": [
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Phân tích dữ liệu"
        ],
        "d": "Lĩnh vực: Ung thư, Sức khoẻ sinh sản, Y tế số và AI trong y tế."
      },
      {
        "t": "Tiêu hoá, Giáo dục khối ngành sức khoẻ, Giải phẫu",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương"
        ],
        "d": ""
      },
      {
        "t": "Ung thư, Thần kinh",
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
        "d": ""
      },
      {
        "t": "Hệ thống và dịch vụ y tế, Y tế số và AI trong y tế",
        "c": [],
        "d": ""
      },
      {
        "t": "Nghiên cứu mạch máu, thần kinh, nhân trắc",
        "c": [
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
        ],
        "d": "Lĩnh vực: Ung thư, Tim mạch, Hô hấp, Tiêu hoá, Giải phẫu, Tạo hình, Chẩn đoán hình ảnh."
      },
      {
        "t": "Y tế số và AI trong y tế, Y học hạt nhân",
        "c": [],
        "d": ""
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Tim mạch, Sức khoẻ tâm thần, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế, Năng lực sức khoẻ",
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
        "d": ""
      },
      {
        "t": "Sức khoẻ tâm thần, Nhi khoa, Y tế số và AI trong y tế, Quản lý y tế",
        "c": [],
        "d": ""
      },
      {
        "t": "Nhi khoa, Dinh dưỡng",
        "c": [
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu"
        ],
        "d": ""
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Sinh học tế bào và phân tử, Di truyền và hệ gen",
        "c": [],
        "d": ""
      },
      {
        "t": "Ung thư, Thần kinh, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học",
        "c": [],
        "d": ""
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Ung thư, Tiêu hoá, Sức khoẻ tâm thần, Dinh dưỡng, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y học cổ truyền, Y tế số và AI trong y tế",
        "c": [
          "Tìm kiếm và quản lý tài liệu khoa học",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Phân tích dữ liệu"
        ],
        "d": ""
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Khoa học thần kinh, sức khoẻ tâm thần, AI trong tâm thần",
        "c": [],
        "d": "Lĩnh vực: Thần kinh, Sức khoẻ tâm thần, Sinh học tế bào và phân tử, Y tế số và AI trong y tế."
      },
      {
        "t": "Di truyền và hệ gen, Y tế số và AI trong y tế",
        "c": [
          "Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn",
          "Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương",
          "Xây dựng công cụ và hướng dẫn thu thập dữ liệu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu",
          "Quản lý và làm sạch dữ liệu nghiên cứu"
        ],
        "d": ""
      },
      {
        "t": "Di truyền và hệ gen, Nhãn khoa",
        "c": [],
        "d": ""
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Ung thư, Tiêu hoá, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thuốc và sử dụng thuốc, Y tế số và AI trong y tế",
        "c": [],
        "d": ""
      },
      {
        "t": "Ung thư, Hô hấp, Nội tiết – chuyển hoá, Bệnh truyền nhiễm, Hệ thống và dịch vụ y tế, Sinh học tế bào và phân tử, Di truyền và hệ gen, Miễn dịch học, Thiết bị y tế",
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
        "d": ""
      }
    ]
  },
  {
    "need": "",
    "items": [
      {
        "t": "Suy hô hấp, sốc sốt xuất huyết",
        "c": [
          "Phân tích dữ liệu",
          "Hiệu đính và biên tập tiếng Anh học thuật của bản thảo",
          "Viết bài báo tiếng Anh và nộp bài"
        ],
        "d": "Lĩnh vực: Bệnh truyền nhiễm, Y học dự phòng, Hệ thống và dịch vụ y tế, Y tế số và AI trong y tế."
      },
      {
        "t": "Bệnh truyền nhiễm, Nhi khoa, Y tế số và AI trong y tế, Thiết bị y tế",
        "c": [],
        "d": ""
      },
      {
        "t": "Bệnh truyền nhiễm, Y tế công cộng / Y học dự phòng, Giáo dục khối ngành sức khoẻ, Y tế số và AI trong y tế",
        "c": [
          "Kết nối với cơ sở hoặc đầu mối nghiên cứu",
          "Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu"
        ],
        "d": ""
      }
    ]
  }
];
