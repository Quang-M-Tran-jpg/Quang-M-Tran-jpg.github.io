# Web app biểu quyết Đại hội CLB NKTV (20/12/2026)

Biểu quyết trên app là **lấy ý kiến thành viên**. App hiện số ý kiến, tỉ lệ và mốc 2/3 để tham khảo; **Chủ trì và Ban cố vấn kết luận cuối cùng**, ghi vào ô "Kết luận" của từng câu.

## Các file
- `index.html`: trang điện thoại (thành viên quét QR, khai báo, biểu quyết).
- `chu-tri.html`: trang Chủ trì, Thư ký và màn chiếu.
- `common.js`: 26 câu hỏi mặc định lấy từ kế hoạch v2, cách đếm phiếu.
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
Người vận hành trang chủ trì là 1 thành viên Ban cố vấn, dùng một laptop nối máy chiếu.
1. Mở `chu-tri.html`, bấm **Tạo phòng mới**. Máy này là máy chủ trì chính.
2. **Cài đặt**: điền tổng số thành viên có quyền biểu quyết (để tính túc số 2/3), kiểm tra mốc 2/3.
3. **Sửa nội dung**: sửa câu chữ nếu kế hoạch thay đổi (các câu đã khớp phiếu in ngày 19/12).
4. Nếu Thư ký muốn điều khiển bằng điện thoại: mở `chu-tri.html?p=<mã phòng>` trên điện thoại đó, gửi yêu cầu; trên máy chính vào **Cài đặt → Cho phép**.

## 3. Trong buổi họp
1. **14:30**: bấm **Trình chiếu**, màn chiếu hiện mã QR. Mỗi người quét bằng điện thoại của mình, khai họ tên, vai trò (Senior, Junior hoặc BCV), nhà và gen. Senior và Junior phải chọn nhà; BCV chọn nhà hoặc chọn "Không thuộc nhà nào".
2. **Sau khi điểm danh**: **Danh sách điểm danh** → dán bảng từ Excel (kể cả dòng tiêu đề) → Lưu. App đối chiếu và tô vàng người trùng tên hoặc không có trong danh sách. Vào **Người tham dự** để sửa vai trò hoặc bấm **Loại**.
3. **Cài đặt → Số có mặt lấy theo**: chọn số quét QR, danh sách điểm danh, hoặc số Thư ký chốt. Bỏ chọn **Còn nhận khai báo mới** trước câu biểu quyết đầu tiên, để một người không khai hai lần.
4. **Mỗi câu hỏi** (giải quyết từng câu một): chọn câu ở cột trái → **Mở biểu quyết**. Màn chiếu hiện câu hỏi, "Đã vote x/y", danh sách người chưa vote, tỉ lệ % cập nhật ngay, ai chọn gì và ý kiến kèm tên. Khi mọi người có mặt có quyền đã vote, app chờ 3 giây rồi tự đóng câu; nếu có người không vote, Chủ trì bấm **Đóng biểu quyết**. Câu sau chỉ bắt đầu khi Chủ trì bấm mở. Hẹn giờ là tuỳ chọn: **Đặt giờ**, **+30 giây**, hoặc đặt sẵn trong **Cài đặt**. Chủ trì kết luận, Thư ký chọn loại kết luận, ghi chú, **Lưu kết luận**.
5. **Ý kiến bằng chữ**: khi câu đang mở, mỗi người (kể cả BCV, và Junior ở câu chỉ góp ý) ghi được ý kiến tối đa 200 ký tự, sửa được đến khi đóng. Màn chiếu hiện 5 ý kiến mới nhất, kèm tên (đổi trong Cài đặt). Trong khung **Ý kiến bằng chữ** của câu, bấm **Ẩn** để gỡ một ý kiến khỏi màn chiếu, hoặc **Ẩn tất cả ý kiến khỏi màn chiếu**.
6. **ND1 Logo** hỏi ngay trong buổi: Chủ trì sửa câu chữ tại chỗ bằng **Sửa nội dung**, điện thoại thấy ngay. **ND9 Kênh liên lạc** chỉ thông báo, không có trên app.
7. **Junior**: mặc định chỉ góp ý. Ở câu nào Chủ trì và Ban cố vấn cho Junior biểu quyết, bấm nút **Junior: chỉ góp ý (bấm để bật)** trong khung câu đó trước khi mở. App tự tính lại số người có quyền và điều kiện tự đóng.
8. **Xác nhận kết quả** (sau câu cuối): bấm **Xác nhận kết quả** trên thanh công cụ. Điện thoại hiện toàn bộ nội dung: từng câu, câu hỏi, tỉ lệ ý kiến, kết luận và ghi chú của Chủ trì và Ban cố vấn. Thành viên cuộn hết, tích **Tôi đã đọc toàn bộ nội dung trên**, rồi bấm **Tôi xác nhận đã tham dự và nắm kết quả** (ghi tên và giờ). Màn chiếu hiện số đã xác nhận và tên. Nếu Chủ trì sửa kết luận lúc này, ai đã xác nhận sẽ được báo xác nhận lại. Ban chủ nhiệm và Ban cố vấn ký tay trên biên bản.
9. **Cuối buổi**: **Xuất file** lấy 5 file .csv cho biên bản (kết quả và kết luận, chi tiết ai chọn gì, người tham dự, ý kiến bằng chữ, danh sách xác nhận).

## Chống phiếu trùng
- Mỗi điện thoại một tài khoản ẩn danh; mỗi tài khoản một phiếu cho mỗi câu, bấm lại chỉ thay phiếu cũ.
- Chỉ ghi được phiếu khi câu đó đang mở, người đó đã khai báo, chưa bị loại và có quyền (Senior biểu quyết; BCV chỉ ghi ý kiến; Junior chỉ khi câu đó được bật).
- Khoá khai báo mới trước khi biểu quyết; người khai trùng hiện tô vàng để Thư ký loại.
- Ai đổi điện thoại hoặc xoá dữ liệu trình duyệt sau khi đã khoá: Thư ký mở lại khai báo vài giây cho người đó, rồi loại bản khai cũ.

## Chạy thử trên máy (cho người kỹ thuật)
Dùng Firebase Emulator, mở trang với `?emu=127.0.0.1`.

## Biên bản cuối buổi
Bấm **Biên bản** trên thanh công cụ của trang chủ trì.
1. Thư ký điền các ô: số biên bản, giờ bắt đầu và bế mạc, Thư ký, Kỹ thuật, Ban cố vấn, Ban chủ nhiệm và khách mời có mặt, giờ trình bày Quy chế, kết luận chung về Quy chế, ý kiến phát biểu đáng chú ý (mỗi dòng một ý), việc giao hoàn thiện, giờ đọc biên bản, số trang, số bản, người đại diện ký. Ô nào để trống thì bản in có đường chấm để ghi tay. Các ô này lưu vào phòng, nên mở lại vẫn còn.
2. Bấm **Lưu và mở biên bản để in**. Biên bản mở ở cửa sổ mới, theo mẫu Biên bản Đại hội dạng văn bản (A4, Times New Roman): quốc hiệu, tên đơn vị, số …/BB-NKTV, mục I đến VI, bảng kết quả từng phần có ô kết luận và cột lý do khi khác đa số, 4 ô ký (Thư ký, Chủ trì, đại diện Ban chủ nhiệm, đại diện Ban cố vấn) và phụ lục danh sách xác nhận. App tự điền số có mặt theo Senior, Junior, BCV, kết quả và kết luận từng câu, các mục chỉ thông báo (ND4 nếu chưa lấy ý kiến, ND6d, ND6e, ND9) và số người đã xác nhận.
3. Bấm **In / Lưu PDF**, chọn khổ A4. Nếu trình duyệt chặn cửa sổ mới, cho phép cửa sổ bật lên cho trang này rồi bấm lại.
Nút **Xuất file** vẫn giữ để lấy các file .csv chi tiết.

## Logo
Logo là file `logo.png` trong thư mục bieu-quyet (logo gốc của CLB, 512 px, nền trong). App đặt logo trên nền tròn trắng để nét đen và chữ xanh vẫn rõ khi màn chiếu nền tối. Muốn đổi logo thì thay file này bằng file mới cùng tên rồi tải lại trang.
