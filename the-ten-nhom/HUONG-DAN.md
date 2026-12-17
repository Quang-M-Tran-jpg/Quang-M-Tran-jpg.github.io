# Thẻ tên chia nhóm (8 nhóm, sơ đồ dãy): hướng dẫn cài đặt

Người tham gia quét mã QR, chọn nhóm, nhập tên trên điện thoại. Thẻ tên bay vào đúng ô nhóm trên màn chiếu ngay lập tức.

## Các file

| File | Dùng để |
|---|---|
| `index.html` | Trang điện thoại (mã QR dẫn tới đây) |
| `man-hinh.html` | Trang màn chiếu, mở trên máy tính nối máy chiếu |
| `config.js` | Cài đặt: tiêu đề, tên nhóm, chủ đề, màu, ô nhập, khoá Firebase. Chỉ cần sửa file này |
| `database.rules.json` | Luật bảo vệ dữ liệu, dán vào Firebase ở bước 2 |
| `app.js`, `app.css`, `firebase.js`, `qrcode.js` | Mã chạy, không cần sửa |

## Vì sao dùng Firebase

- Miễn phí (gói Spark), không cần thẻ thanh toán.
- Chạy qua cổng HTTPS thường nên mạng bệnh viện, trường học ít khi chặn.
- Điện thoại chỉ gửi một lần khi bấm Gửi, không giữ kết nối, nên giới hạn 100 kết nối cùng lúc của gói miễn phí chỉ tính màn chiếu.
- Thẻ được lưu lại: tải lại màn chiếu không mất thẻ.
- Số điện thoại và email nằm ở chỗ riêng, chỉ máy chủ trì đọc được, không hiện trên màn chiếu.

Không ghi thẳng vào phòng Excalidraw được: nội dung phòng Excalidraw được mã hoá đầu cuối và Excalidraw không có cách chính thức để trang khác thêm hình vào phòng, nên công cụ này tự vẽ bảng 6 ô giống bảng Excalidraw.

## Bước 1. Tạo dự án Firebase (khoảng 2 phút)

1. Vào https://console.firebase.google.com bằng Gmail (của anh hoặc Gmail chung của CLB).
2. Bấm **Create a project** (Tạo dự án), đặt tên, ví dụ `the-ten-nhom`.
3. Tắt Google Analytics, bấm **Create project**.

## Bước 2. Tạo cơ sở dữ liệu và dán luật

1. Menu trái: **Build → Realtime Database → Create Database**.
2. Chọn vị trí **Singapore (asia-southeast1)**, bấm Next.
3. Chọn **Start in locked mode**, bấm Enable.
4. Mở tab **Rules**, xoá hết nội dung cũ, dán toàn bộ nội dung file `database.rules.json`, bấm **Publish**.

## Bước 3. Bật đăng nhập ẩn danh

Để chỉ máy chủ trì được chuyển, xoá thẻ và xem số điện thoại, email.

1. Menu trái: **Build → Authentication → Get started**.
2. Tab **Sign-in method → Anonymous → Enable → Save**.

## Bước 4. Lấy khoá Firebase

1. Bấm bánh răng cạnh Project Overview → **Project settings**.
2. Kéo xuống **Your apps**, bấm biểu tượng web `</>`, đặt tên bất kỳ, bấm **Register app** (không cần chọn Firebase Hosting).
3. Chép cả đoạn mã `firebaseConfig` hiện ra. Có hai cách dùng:
   - **Cách nhanh:** mở `man-hinh.html`, trang hiện ô "Cài đặt một lần", dán cả đoạn vào và bấm Lưu. Khoá được lưu trong trình duyệt của máy đó, mã QR tự mang theo địa chỉ cơ sở dữ liệu.
   - **Cách cố định:** chép 2 giá trị `apiKey` và `databaseURL` vào `config.js`, để máy nào mở cũng chạy:

```js
firebase: {
  apiKey: "AIza...",
  databaseURL: "https://the-ten-nhom-default-rtdb.asia-southeast1.firebasedatabase.app"
}
```

Nếu đoạn mã không có `databaseURL`, hãy làm xong bước 2 rồi mở lại Project settings, dòng này sẽ có.

`apiKey` của ứng dụng web Firebase không phải mật khẩu, để công khai trong trang được; dữ liệu được bảo vệ bằng luật ở bước 2.

## Bước 5. Đưa lên GitHub Pages

1. Tạo kho (repository) mới trên GitHub, tải tất cả file trong thư mục này lên.
2. **Settings → Pages → Build and deployment**: Source chọn **Deploy from a branch**, branch `main`, thư mục `/ (root)`, bấm Save.
3. Sau 1 đến 2 phút, trang màn chiếu ở địa chỉ `https://<tên-tài-khoản>.github.io/<tên-kho>/man-hinh.html`.

## Dùng trong buổi sinh hoạt

1. Trên máy tính nối máy chiếu, mở `man-hinh.html`. Trang tự tạo một phòng mới, mã phòng nằm sau `?phong=` trên thanh địa chỉ. **Lưu lại đường dẫn này** (đánh dấu trang) để lần sau mở lại đúng phòng.
2. Máy đầu tiên mở phòng là máy chủ trì. Mở cùng đường dẫn trên máy khác thì chỉ xem, không chuyển hay xoá được thẻ.
3. Bấm **Mã QR** để phóng to mã cho mọi người quét. Mã nhỏ luôn ở góc phải trên.
4. **Đổi tên nhóm**: sửa tiêu đề, tên 8 nhóm và phần tóm tắt từng nhóm. Điện thoại thấy tên và tóm tắt mới khi mở trang.

### Cách viết tóm tắt nhóm (trong `config.js` hoặc ô Đổi tên nhóm)

Mỗi dòng một chủ đề nghiên cứu:

- `Chủ đề | cần gì` : phần "cần gì" hiện thành nhãn vàng ngay bên cạnh chủ đề.
- `Cần: ...` : nhu cầu chung của cả nhóm, hiện một lần ở cuối ô (dùng khi các chủ đề cần giống nhau).
- `~...` : dòng phụ ngay dưới tên nhóm, ví dụ `~Sinh hoá, hoá sinh, dược lý…`.

Sơ đồ chỗ ngồi nằm ở mục `layout` trong `config.js`: mỗi cột là một dãy, ghi số nhóm từ trên xuống. Xoá mục `layout` thì màn chiếu quay về lưới đều.
5. Bấm vào một thẻ để chuyển nhóm hoặc xoá thẻ.
6. **Danh sách**: xem, chép hoặc tải file CSV gồm nhóm, tên, số điện thoại, email. Mở bằng Excel hoặc Google Sheets. Đừng bấm khi đang chiếu.
7. **Xoá hết**: xoá toàn bộ thẻ, không lấy lại được. Tải danh sách trước.
8. Không đụng chuột 4 giây thì thanh nút tự ẩn. Bấm **Toàn màn hình** để chiếu gọn.
9. Chấm tròn cạnh số thẻ: xanh là đang nhận thẻ, vàng là đang nối lại, đỏ là mất kết nối.

## Đổi ô nhập

Trong `config.js`, phần `fields`:

- `note: true` thêm một dòng ngắn hiện dưới tên trên thẻ (đặt nhãn ở `noteLabel`, ví dụ "Đơn vị / khoá").
- `phone: false` hoặc `email: false` để bỏ ô số điện thoại hoặc email.

## Giới hạn cần biết

- Ai có đường dẫn phòng cũng gửi được thẻ, và tên trên màn chiếu thì ai có đường dẫn cũng đọc được. Mỗi buổi nên mở phòng mới.
- Tên tối đa 40 ký tự. Mỗi lần bấm Gửi là một thẻ mới; người gửi nhầm thì người chủ trì xoá trên màn chiếu.
- Nếu đổi trình duyệt hoặc xoá dữ liệu trình duyệt trên máy chủ trì, máy đó mất quyền chủ trì phòng cũ; mở phòng mới là xong.
