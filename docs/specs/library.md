# Thư viện câu lạc bộ Đọc sách

Người duyệt: (chờ) · Trạng thái: chờ duyệt

Codex đề xuất phần tìm kiếm dựa trên tin nhắn của chị Ngọc. Sinh viên chưa xác nhận thiết kế.

## User story

Là người phụ trách thư viện, mình muốn ghi nhận mượn trả, xem phiếu quá hạn và tìm sách theo tên hoặc tác giả, để trả lời ngay bạn đọc còn bao nhiêu bản.

## Tiêu chí chấp nhận

Dùng ngày 18/12/2026 trên bản sao dữ liệu. Các dòng kết quả được ghi theo thứ tự. Với chuỗi lệnh, đối chiếu kết quả lệnh cuối. Mọi lỗi đều giữ nguyên dữ liệu. Mã được cắt khoảng trắng hai đầu trước khi tra không phân biệt hoa thường. Phiếu đến hạn hôm nay vẫn được mượn thêm nếu đủ điều kiện khác.

Tìm chuỗi con trong tên hoặc tác giả, bỏ dấu tiếng Việt, coi đ như d, không phân biệt hoa thường. Giữ thứ tự của sách kể cả khi hết bản. Từ khóa trống được xử lý như thiếu tham số.

1. `node scripts/try.js books` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`, `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`, `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2`, `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`, `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2` → mã thoát 0
2. `node scripts/try.js borrow s03 bd05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0
3. `node scripts/try.js borrow S01` → `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` → mã thoát 1
4. `node scripts/try.js borrow s99 bd99` → `Không có sách s99` → mã thoát 1
5. `node scripts/try.js borrow S02 bd09` → `Không có bạn đọc bd09` → mã thoát 1
6. `node scripts/try.js borrow S02 BD04` → `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1
7. `node scripts/try.js borrow S02 BD03` → `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1
8. `node scripts/try.js borrow S02 BD05` → `Sách S02 đã hết bản` → mã thoát 1
9. `node scripts/try.js return pm004` → `Đã trả phiếu PM004: S03 của BD03` → mã thoát 0
10. `node scripts/try.js return PM003` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0
11. `node scripts/try.js return PM008` → `Đã trả phiếu PM008: S01 của BD05` → mã thoát 0
12. `node scripts/try.js return` → `Cách dùng: node src/app.js return <mã phiếu>` → mã thoát 1
13. `node scripts/try.js return pm999` → `Không có phiếu pm999` → mã thoát 1
14. `node scripts/try.js return pm001` → `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1
15. `node scripts/try.js overdue` → `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0
16. `node scripts/try.js return PM003 + return PM009 + overdue` → `Không có phiếu quá hạn` → mã thoát 0
17. `node scripts/try.js search mang` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0
18. `node scripts/try.js search HUNG` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0
19. `node scripts/try.js search do hoang` → `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1` → mã thoát 0
20. `node scripts/try.js search web` → `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1` → mã thoát 0
21. `node scripts/try.js search xyz` → `Không tìm thấy sách` → mã thoát 0
22. `node scripts/try.js search` → `Cách dùng: node src/app.js search <từ khóa>` → mã thoát 1

## Ngoài phạm vi

- Thêm sách hoặc chỉnh sửa thông tin sách qua CLI.
- Phân trang, xếp hạng và tìm gần đúng.
