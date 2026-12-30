# Kế hoạch sửa thư viện

**Spec:** `docs/specs/library.md`

Bản kỹ thuật do Codex lập. Chưa có xác nhận duyệt của sinh viên.

### Task 1: Danh sách sách

**Files:**
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Không phụ thuộc task khác
- Produces: Hàm tính số bản còn và định dạng dòng sách

Tính số bản còn từ các phiếu chưa trả, giữ thứ tự tệp.

Run: `node scripts/try.js books`
Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`, `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`, `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2`, `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`, `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2` → mã thoát 0

Dừng để người thực hiện đọc diff.

### Task 2: Mượn sách

**Files:**
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 1
- Produces: Phiếu mượn mới

Tra mã, kiểm lỗi theo thứ tự hợp đồng. Tạo mã từ số lớn nhất và cộng 14 ngày cho hạn trả. Chỉ ghi khi hợp lệ.

Run: `node scripts/try.js borrow s03 bd05`
Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0

Run: `node scripts/try.js borrow S01`
Expected: `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` → mã thoát 1

Run: `node scripts/try.js borrow s99 bd99`
Expected: `Không có sách s99` → mã thoát 1

Run: `node scripts/try.js borrow S02 bd09`
Expected: `Không có bạn đọc bd09` → mã thoát 1

Run: `node scripts/try.js borrow S02 BD04`
Expected: `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1

Run: `node scripts/try.js borrow S02 BD03`
Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1

Run: `node scripts/try.js borrow S02 BD05`
Expected: `Sách S02 đã hết bản` → mã thoát 1

Dừng để người thực hiện đọc diff.

### Task 3: Trả sách

**Files:**
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 2
- Produces: Cập nhật ngày trả

Kiểm tra mã và trạng thái phiếu trước khi ghi ngày trả. Chỉ thêm số ngày trễ khi đã qua hạn.

Run: `node scripts/try.js return pm004`
Expected: `Đã trả phiếu PM004: S03 của BD03` → mã thoát 0

Run: `node scripts/try.js return PM003`
Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0

Run: `node scripts/try.js return PM008`
Expected: `Đã trả phiếu PM008: S01 của BD05` → mã thoát 0

Run: `node scripts/try.js return`
Expected: `Cách dùng: node src/app.js return <mã phiếu>` → mã thoát 1

Run: `node scripts/try.js return pm999`
Expected: `Không có phiếu pm999` → mã thoát 1

Run: `node scripts/try.js return pm001`
Expected: `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1

Dừng để người thực hiện đọc diff.

### Task 4: Liệt kê phiếu quá hạn

**Files:**
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 3
- Produces: Danh sách quá hạn

Lọc phiếu chưa trả có hạn trước hôm nay. Sắp tăng theo hạn rồi mã.

Run: `node scripts/try.js overdue`
Expected: `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0

Run: `node scripts/try.js return PM003 + return PM009 + overdue`
Expected: `Không có phiếu quá hạn` → mã thoát 0

Dừng để người thực hiện đọc diff.

### Task 5: Tìm theo tên sách hoặc tác giả

**Files:**
- Modify: `src/app.js`
- Create: `test/search.test.js`

**Interfaces:**
- Consumes: Task 1
- Produces: Lệnh search

Chuẩn hóa từ khóa và từng trường, tìm chuỗi con. Thêm hướng dẫn CLI và kiểm thử tự động.

Run: `node scripts/try.js search mang`
Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0

Run: `node scripts/try.js search HUNG`
Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0

Run: `node scripts/try.js search do hoang`
Expected: `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1` → mã thoát 0

Run: `node scripts/try.js search web`
Expected: `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1` → mã thoát 0

Run: `node scripts/try.js search xyz`
Expected: `Không tìm thấy sách` → mã thoát 0

Run: `node scripts/try.js search`
Expected: `Cách dùng: node src/app.js search <từ khóa>` → mã thoát 1

Dừng để người thực hiện đọc diff.
