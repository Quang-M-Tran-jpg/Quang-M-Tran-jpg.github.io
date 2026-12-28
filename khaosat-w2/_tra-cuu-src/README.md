# Mã nguồn trang tra cứu nhóm nghiên cứu – Workshop 2

Đây là mã của web app Apps Script "Tra cứu nhóm NCKH – Workshop 2", gắn với một Google Sheet riêng tư (tab `DuLieu`). Thư mục này chỉ để lưu mã nguồn, không chứa dữ liệu thành viên.

- `Code.gs`: gửi mã xác nhận 6 số qua email (hiệu lực 10 phút, tối đa 3 lần/email/giờ, sai tối đa 5 lần/mã) và trả về nhóm của người đã xác nhận.
- `Index.html`: giao diện cũ chạy ngay trên Apps Script (link /exec mở bằng trình duyệt vẫn dùng được).
- Từ bản 4, ô "Nhóm nghiên cứu của tôi" trên trang khaosat-w2 gọi thẳng web app qua `doPost` (JSON `{action: 'request'|'verify', email, code}`), nên thành viên tra cứu ngay trên GitHub Pages.
- Từ bản 5, email không có trong danh sách sẽ thấy thông báo rõ (không gửi mã), thay cho câu chung.

Triển khai: Execute as = Me, Who has access = Anyone. Sửa dữ liệu trực tiếp trong tab `DuLieu` của Sheet, không cần triển khai lại.

Dự án cần được cấp quyền gửi email (`script.send_mail`). Nếu thiếu quyền này, trang báo "Hệ thống chưa gửi được email" và lỗi được ghi trong mục Thực thi của Apps Script.

Thư mục bắt đầu bằng dấu gạch dưới nên GitHub Pages không đăng các file này thành trang web.
- Từ bản 6, nhóm = nhóm lớn kèm chủ đề (cột G `NhomChuDe` trong tab DuLieu, mỗi mục dạng `Nhóm X · ... » Chủ đề`, cách nhau bằng dấu `;`). Thành viên chỉ thấy người cùng nhóm lớn và cùng chủ đề. Nếu cột G trống, trang dùng cột F (chỉ theo chủ đề) như trước.
