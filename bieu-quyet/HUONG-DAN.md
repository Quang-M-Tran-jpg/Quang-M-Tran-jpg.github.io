# Web app biểu quyết Đại hội CLB NKTV (20/12/2026)

Biểu quyết trên app là **lấy ý kiến thành viên**. App hiện số ý kiến, tỉ lệ và mốc 2/3 để tham khảo; **Chủ trì và Ban cố vấn kết luận cuối cùng**, ghi vào ô "Kết luận" của từng câu.

## Các file
- `index.html`: trang điện thoại (thành viên quét QR, khai báo, biểu quyết).
- `chu-tri.html`: trang Chủ trì, Thư ký và màn chiếu.
- `common.js`: 25 câu hỏi mặc định lấy từ kế hoạch v2, cách đếm phiếu.
- `database.rules.json`: luật bảo vệ dữ liệu, dán vào Firebase.
- `mau-diem-danh.csv`: mẫu cột cho file điểm danh.
- `config.js`: để trống là được.

## 1. Tạo Firebase (khoảng 7 phút, làm một lần)
1. Vào console.firebase.google.com, **Create a project**, đặt tên ví dụ `bieu-quyet-nktv`, tắt Google Analytics.
2. **Build → Realtime Database → Create Database**, chọn **Singapore**, chọn **Start in locked mode**. Mở tab **Rules**, xoá hết, dán toàn bộ `database.rules.json`, bấm **Publish**.
3. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable → Save**.
4. Bánh răng → **Project settings → Your apps → </>**, đặt tên bất kỳ, **Register app**, chép đoạn `firebaseConfig`.
5. Mở `chu-tri.html` trên laptop sẽ dùng ở đại hội, dán đoạn đó vào ô **Cài đặt một lần**, bấm Lưu. Điện thoại nhận cài đặt qua mã QR.

Gói miễn phí của Firebase cho tối đa **100 thiết bị kết nối cùng lúc**. Đủ cho khoảng 95 người quét QR cùng với máy chủ trì.

## 2. Trước giờ họp
1. Mở `chu-tri.html`, bấm **Tạo phòng mới**. Máy này là máy chủ trì chính.
2. **Cài đặt**: điền tổng số thành viên có quyền biểu quyết (để tính túc số 2/3), kiểm tra mốc 2/3.
3. **Sửa nội dung**: sửa câu chữ nếu kế hoạch thay đổi (ND2 đã ghi sẵn 6 giá trị cốt lõi đã chốt).
4. Nếu Thư ký muốn điều khiển bằng điện thoại: mở `chu-tri.html?p=<mã phòng>` trên điện thoại đó, gửi yêu cầu; trên máy chính vào **Cài đặt → Cho phép**.

## 3. Trong buổi họp
1. **13:30**: bấm **Trình chiếu**, màn chiếu hiện mã QR. Mỗi người quét bằng điện thoại của mình, khai họ tên, nhà, gen, vai trò.
2. **Sau khi điểm danh**: **Danh sách điểm danh** → dán bảng từ Excel (kể cả dòng tiêu đề) → Lưu. App đối chiếu và tô vàng người trùng tên hoặc không có trong danh sách. Vào **Người tham dự** để sửa vai trò hoặc bấm **Loại**.
3. **Cài đặt → Số có mặt lấy theo**: chọn số quét QR, danh sách điểm danh, hoặc số Thư ký chốt. Bỏ chọn **Còn nhận khai báo mới** trước câu biểu quyết đầu tiên, để một người không khai hai lần.
4. **Mỗi câu hỏi**: chọn câu ở cột trái → **Mở biểu quyết** → mọi người bấm trên điện thoại (đổi được đến khi đóng) → **Đóng biểu quyết** → **Hiện kết quả trên màn chiếu** → Chủ trì kết luận, Thư ký chọn loại kết luận, ghi chú, **Lưu kết luận**.
5. Sau câu "Quyền của Junior Gen12": nếu đại hội chọn A, vào **Cài đặt** bật **Junior Gen12 được biểu quyết**.
6. **Cuối buổi**: **Xuất file** lấy 3 file .csv cho biên bản (kết quả và kết luận, chi tiết ai chọn gì, người tham dự).

## Chống phiếu trùng
- Mỗi điện thoại một tài khoản ẩn danh; mỗi tài khoản một phiếu cho mỗi câu, bấm lại chỉ thay phiếu cũ.
- Chỉ ghi được phiếu khi câu đó đang mở, người đó đã khai báo, chưa bị loại và có quyền (Ban cố vấn và khách mời không biểu quyết; Junior Gen12 theo cài đặt; hai câu đầu chỉ thành viên chính thức).
- Khoá khai báo mới trước khi biểu quyết; người khai trùng hiện tô vàng để Thư ký loại.
- Ai đổi điện thoại hoặc xoá dữ liệu trình duyệt sau khi đã khoá: Thư ký mở lại khai báo vài giây cho người đó, rồi loại bản khai cũ.

## Chạy thử trên máy (cho người kỹ thuật)
Dùng Firebase Emulator, mở trang với `?emu=127.0.0.1`.
