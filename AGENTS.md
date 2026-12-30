# Thư viện câu lạc bộ
Codex soạn cho bản sửa kỹ thuật. Sinh viên chưa thực hiện bước AI-0 trên bản này.

## Lệnh
- Chạy bộ kiểm bằng `npm test`.
- Thử danh sách trên dữ liệu tạm bằng `node scripts/try.js books`.
- Thử mượn rồi trả bằng `node scripts/try.js borrow S03 BD05 + return PM010`.

## Cấu trúc thư mục
- `src/app.js` nhận lệnh và trả kết quả cho CLI.
- `data/` lưu sách, bạn đọc và phiếu mượn.
- `docs/contract.md` quy định kết quả và thứ tự kiểm lỗi.
- `test/` chứa các ca kiểm thử.

## Quy ước code
- Dùng CommonJS và thư viện chuẩn của Node. Chỉ đọc ghi qua readData và writeData trong `src/store.js`.
- Lấy ngày bằng today() trong `src/dates.js`. Lưu YYYY-MM-DD và hiển thị dd/mm/yyyy.
- In đúng hợp đồng, thành công qua stdout với mã 0, lỗi qua stderr với mã 1.
- Kiểm đủ điều kiện trước khi ghi. Giữ nguyên chữ người dùng nhập sau khi cắt khoảng trắng để báo mã không tồn tại.

## Không được làm
- Không sửa tay dữ liệu thật, không thay `test/contract.test.js` hoặc `docs/contract.md`.
- Không cài gói npm, không tự commit khi chưa được giao quyền đẩy bản sửa.
