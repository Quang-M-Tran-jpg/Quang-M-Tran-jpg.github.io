# Web app biểu quyết Đại hội CLB NKTV (20/12/2026)

Biểu quyết trên app là **lấy ý kiến thành viên**. App hiện số ý kiến, tỉ lệ và mốc 2/3 để tham khảo; **Chủ trì và Ban cố vấn kết luận cuối cùng**, ghi vào ô "Kết luận" của từng câu.

## Các file
- `index.html`: trang điện thoại (thành viên quét QR, khai báo, biểu quyết).
- `chu-tri.html`: trang Chủ trì, Thư ký và màn chiếu.
- `common.js`: 31 câu hỏi mặc định lấy từ kế hoạch v2, cách đếm phiếu.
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
3. **Sửa nội dung**: sửa câu chữ nếu kế hoạch thay đổi (các câu đã khớp phiếu in ngày 19/12).
4. Nếu Thư ký muốn điều khiển bằng điện thoại: mở `chu-tri.html?p=<mã phòng>` trên điện thoại đó, gửi yêu cầu; trên máy chính vào **Cài đặt → Cho phép**.

## 3. Trong buổi họp
1. **13:30**: bấm **Trình chiếu**, màn chiếu hiện mã QR. Mỗi người quét bằng điện thoại của mình, khai họ tên, nhà, gen, vai trò.
2. **Sau khi điểm danh**: **Danh sách điểm danh** → dán bảng từ Excel (kể cả dòng tiêu đề) → Lưu. App đối chiếu và tô vàng người trùng tên hoặc không có trong danh sách. Vào **Người tham dự** để sửa vai trò hoặc bấm **Loại**.
3. **Cài đặt → Số có mặt lấy theo**: chọn số quét QR, danh sách điểm danh, hoặc số Thư ký chốt. Bỏ chọn **Còn nhận khai báo mới** trước câu biểu quyết đầu tiên, để một người không khai hai lần.
4. **Mỗi câu hỏi** (giải quyết từng câu một): chọn câu ở cột trái → **Mở biểu quyết**. Điện thoại và màn chiếu đếm ngược theo **Cài đặt → Thời gian mỗi câu** (mặc định 60 giây); bấm **+30 giây** nếu cần thêm, hoặc **Bỏ giới hạn giờ**. Hết giờ app tự đóng câu và dừng nhận phiếu, câu sau chỉ bắt đầu khi Chủ trì bấm mở. Màn chiếu hiện câu hỏi, tỉ lệ % cập nhật ngay, ai chọn gì (tên dưới từng lựa chọn) và ý kiến kèm tên, đúng tinh thần lấy ý kiến công khai. Muốn ẩn tên thì vào **Cài đặt**, bỏ chọn **Công khai ai chọn gì** hoặc **Công khai tên người ghi ý kiến**. Chủ trì kết luận, Thư ký chọn loại kết luận, ghi chú, **Lưu kết luận**.
5. **Ý kiến bằng chữ**: khi câu đang mở, mỗi người (kể cả Ban cố vấn, khách mời, Junior Gen12 chỉ góp ý) ghi được ý kiến tối đa 200 ký tự, sửa được đến khi đóng. Màn chiếu hiện 5 ý kiến mới nhất, kèm tên (đổi trong Cài đặt). Trong khung **Ý kiến bằng chữ** của câu, bấm **Ẩn** để gỡ một ý kiến khỏi màn chiếu, hoặc **Ẩn tất cả ý kiến khỏi màn chiếu**.
6. **ND1 Logo** hỏi ngay trong buổi: Chủ trì sửa câu chữ tại chỗ bằng **Sửa nội dung**, điện thoại thấy ngay. **ND9 Kênh liên lạc** chỉ thông báo, không có trên app.
7. Sau câu "Quyền của Junior Gen12": nếu đại hội chọn A, vào **Cài đặt** bật **Junior Gen12 được biểu quyết**.
8. **Cuối buổi**: **Xuất file** lấy 4 file .csv cho biên bản (kết quả và kết luận, chi tiết ai chọn gì, người tham dự, ý kiến bằng chữ).

## Chống phiếu trùng
- Mỗi điện thoại một tài khoản ẩn danh; mỗi tài khoản một phiếu cho mỗi câu, bấm lại chỉ thay phiếu cũ.
- Chỉ ghi được phiếu khi câu đó đang mở, người đó đã khai báo, chưa bị loại và có quyền (Ban cố vấn và khách mời không biểu quyết; Junior Gen12 theo cài đặt; hai câu đầu chỉ thành viên chính thức).
- Khoá khai báo mới trước khi biểu quyết; người khai trùng hiện tô vàng để Thư ký loại.
- Ai đổi điện thoại hoặc xoá dữ liệu trình duyệt sau khi đã khoá: Thư ký mở lại khai báo vài giây cho người đó, rồi loại bản khai cũ.

## Chạy thử trên máy (cho người kỹ thuật)
Dùng Firebase Emulator, mở trang với `?emu=127.0.0.1`.
