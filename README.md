# App của Minh Thái

App học Toán, Tiếng Việt (Ngữ văn), Tiếng Anh từ lớp 1 đến lớp 9, chọn theo tuổi và học kỳ. Chạy ngay trên trình duyệt, không cần loader hay phần mềm phụ.

## Đưa lên GitHub Pages

1. Tạo kho mới trên GitHub, ví dụ `app-minh-thai`.
2. Giải nén gói này, tải **mọi thứ bên trong** (cả thư mục `fonts`) lên kho.
3. Vào Settings, Pages, mục Branch chọn `main`, thư mục `/ (root)`, bấm Save.
4. Đợi GitHub báo địa chỉ trang rồi mở bằng điện thoại.

## Cài vào máy

- Android: mở link bằng Chrome, bấm "Cài về máy".
- iPhone, iPad: mở bằng Safari, bấm Chia sẻ, chọn Thêm vào MH chính.
- Windows, MacBook: mở link bằng Chrome hoặc Edge, bấm "Cài về máy".
- MacBook dùng Safari: menu Tệp, chọn Thêm vào Dock.

Mở một lần khi có mạng, các lần sau chạy được khi mất mạng.

## Cấu trúc mã

Không cần build. Sửa file nào, tải lại trang là thấy.

| File | Nội dung |
|---|---|
| `bai*.js`, `k1.js`, `k2.js` | Bộ sinh câu hỏi Toán, Tiếng Việt; `k2.js` có bảng đối chiếu sách |
| `tv*.js`, `ta*.js` | Tiếng Việt, Tiếng Anh lớp 3, 4 |
| `them.js`, `lop*.js`, `viet*.js`, `anh1.js`, `anh5.js` | Lớp 1, 2, 3 kỳ 1 và lớp 5 |
| `cap2*.js`, `van*.js`, `anh6.js` | Lớp 6 đến lớp 9 |
| `hoc*.js` | Bài giảng từng cảnh |
| `art.js` | Hình vẽ |
| `app.js`, `style.css` | Giao diện, lưu điểm, thi, ôn đúng hẹn |
| `sw.js`, `caidat.js` | Cài vào máy, chạy khi mất mạng |
| `giong/`, `giong.js` | Giọng đọc thu sẵn và bảng vị trí từng câu |
| `kiem-tra/` | Kiểm thử, chạy bằng Node |

Sửa xong thì đổi số phiên bản ở dòng đầu `sw.js` để máy đã cài tải bản mới. Kiểm thử: `node kiem-tra/kiem-tra.js` và `node kiem-tra/doi-chieu-sach.js`.

Bảng bài trong sách và bến tương ứng nằm ở `CHUONG-TRINH.md`.

## Khác với bản trong Claude

- Không có "Nhờ Beo giảng cách khác" và không tự đồng bộ giữa các máy.
- Điểm lưu trên từng máy. Muốn chuyển máy, vào mục Mẹ Giang, Chuyển sang máy khác.

Giọng đọc do máy tạo, thu sẵn. Tiếng Việt: Supertonic 3 của Supertone Inc. (mô hình theo giấy phép OpenRAIL-M). Tiếng Anh: Kokoro 1.0, giọng Heart (giấy phép Apache 2.0).

Phông chữ Baloo 2 và Be Vietnam Pro dùng theo giấy phép SIL Open Font License 1.1.
