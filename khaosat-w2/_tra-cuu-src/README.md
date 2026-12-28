# Mã nguồn trang tra cứu nhóm nghiên cứu – Workshop 2

Đây là mã của web app Apps Script "Tra cứu nhóm NCKH – Workshop 2", gắn với một Google Sheet riêng tư (tab `DuLieu`). Thư mục này chỉ để lưu mã nguồn, không chứa dữ liệu thành viên.

- `Code.gs`: gửi mã xác nhận 6 số qua email (hiệu lực 10 phút, tối đa 3 lần/email/giờ, sai tối đa 5 lần/mã) và trả về nhóm của người đã xác nhận.
- `Index.html`: giao diện nhập email, nhập mã và xem nhóm.

Triển khai: Execute as = Me, Who has access = Anyone. Sửa dữ liệu trực tiếp trong tab `DuLieu` của Sheet, không cần triển khai lại.

Dự án cần được cấp quyền gửi email (`script.send_mail`). Nếu thiếu quyền này, trang báo "Hệ thống chưa gửi được email" và lỗi được ghi trong mục Thực thi của Apps Script.

Thư mục bắt đầu bằng dấu gạch dưới nên GitHub Pages không đăng các file này thành trang web.
