// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const USAGE = [
  'Cách dùng:',
  '  node src/app.js books                           danh sách sách và số bản còn',
  '  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js return <mã phiếu>               trả sách',
  '  node src/app.js overdue                         phiếu quá hạn chưa trả',
  '  node src/app.js search <từ khóa>                tìm theo tên sách hoặc tác giả',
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

function error(message) {
  return { code: 1, errors: [message] };
}

function lookup(items, input) {
  const code = input.trim().toUpperCase();
  return items.find(item => item.code === code);
}

function borrow(bookId = '', readerId = '') {
  if (!bookId.trim() || !readerId.trim()) {
    return error('Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>');
  }
  const book = lookup(readData('books'), bookId);
  if (!book) return error(`Không có sách ${bookId.trim()}`);
  const reader = lookup(readData('readers'), readerId);
  if (!reader) return error(`Không có bạn đọc ${readerId.trim()}`);

  const loans = readData('loans');
  const date = today();
  const active = loans.filter(l => l.reader === reader.code && l.return_date === null);
  if (active.some(l => l.due_date < date)) {
    return error(`${reader.code} có sách quá hạn, cần trả trước khi mượn`);
  }
  if (active.length >= 3) {
    return error(`${reader.code} đang mượn 3 cuốn, không mượn thêm được`);
  }
  if (available(book, loans) <= 0) return error(`Sách ${book.code} đã hết bản`);

  const maxId = loans.reduce((max, l) => Math.max(max, Number(l.code.slice(2))), 0);
  const code = 'PM' + String(maxId + 1).padStart(3, '0');
  const due = addDays(date, 14);
  loans.push({
    code, book: book.code, reader: reader.code,
    borrow_date: date, due_date: due, return_date: null,
  });
  writeData('loans', loans);
  return { code: 0, lines: [`Đã tạo phiếu ${code}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(due)}`] };
}

function returnBook(id = '') {
  if (!id.trim()) return error('Cách dùng: node src/app.js return <mã phiếu>');
  const loans = readData('loans');
  const loan = lookup(loans, id);
  if (!loan) return error(`Không có phiếu ${id.trim()}`);
  if (loan.return_date) {
    return error(`Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`);
  }

  loan.return_date = today();
  const late = daysBetween(loan.due_date, loan.return_date);
  const suffix = late > 0 ? ` (trễ ${late} ngày)` : '';
  writeData('loans', loans);
  return { code: 0, lines: [`Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${suffix}`] };
}

function overdue() {
  const date = today();
  const lines = readData('loans')
    .filter(l => l.return_date === null && l.due_date < date)
    .sort((a, b) => a.due_date.localeCompare(b.due_date) || a.code.localeCompare(b.code))
    .map(l => `${l.code} | ${l.book} | ${l.reader} | hạn ${formatDate(l.due_date)} | trễ ${daysBetween(l.due_date, date)} ngày`);
  return { code: 0, lines: lines.length ? lines : ['Không có phiếu quá hạn'] };
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd').trim().replace(/\s+/g, ' ');
}

function search(args) {
  const query = normalize(args.join(' '));
  if (!query) return error('Cách dùng: node src/app.js search <từ khóa>');
  const matches = readData('books').filter(book =>
    normalize(book.name).includes(query) || normalize(book.author).includes(query)
  );
  return matches.length ? listBooks(matches) : { code: 0, lines: ['Không tìm thấy sách'] };
}

function run([command, ...args]) {
  switch (command) {
    case 'books': return listBooks(readData('books'));
    case 'borrow': return borrow(...args);
    case 'return': return returnBook(...args);
    case 'overdue': return overdue();
    case 'search': return search(args);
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
