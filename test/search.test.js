const test = require('node:test');
const assert = require('node:assert/strict');
const { run } = require('../src/app');

test('tìm tên không dấu và giữ số bản còn', () => {
  assert.deepEqual(run(['search', '  MANG  ', 'may']), {
    code: 0, lines: ['S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3'],
  });
});

test('tên tác giả có chữ Đ', () => {
  assert.deepEqual(run(['search', 'do hoang']).lines, ['S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1']);
});

test('giữ thứ tự và hiển thị cả sách hết bản', () => {
  assert.deepEqual(run(['search', 'Dữ liệu']).lines, [
    'S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1',
    'S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2',
  ]);
});

test('không tìm được sách', () => {
  assert.deepEqual(run(['search', 'xyz']), { code: 0, lines: ['Không tìm thấy sách'] });
});

test('từ khóa trống', () => {
  assert.deepEqual(run(['search', '  ']), {
    code: 1, errors: ['Cách dùng: node src/app.js search <từ khóa>'],
  });
});
