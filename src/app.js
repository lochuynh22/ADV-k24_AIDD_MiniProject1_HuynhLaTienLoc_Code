// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const USAGE = [
  'Cách dùng:',
  '  node src/app.js books                           danh sách sách và số bản còn',
  '  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js return <mã phiếu>               trả sách',
  '  node src/app.js overdue                         phiếu quá hạn chưa trả',
];

const { readData, writeData } = require('./store');
const { today, addDays, daysBetween, formatDate } = require('./dates');

function available(book, loans) {
  const borrowed = loans.filter(loan => loan.book === book.code && loan.return_date === null);
  return book.copies - borrowed.length;
}

function listBooks(books) {
  const loans = readData('loans');
  const lines = books.map(book =>
    `${book.code} | ${book.name} | ${book.author} | còn ${available(book, loans)}/${book.copies}`
  );
  return { code: 0, lines };
}

function run([command, ...args]) {
  switch (command) {
    case 'books': return listBooks(readData('books'));
    default: return { code: 1, errors: USAGE };
  }
}

if (require.main === module) {
  const result = run(process.argv.slice(2));
  if (result.lines) console.log(result.lines.join('\n'));
  if (result.errors) console.error(result.errors.join('\n'));
  process.exitCode = result.code;
}

module.exports = { run, USAGE };
