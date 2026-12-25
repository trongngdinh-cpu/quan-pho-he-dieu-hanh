// Toàn bộ bài học. Mỗi bước trong bài là một màn hình.
// Bài: t tên | hoc: học xong trả lời được gì | nho: từ cũ cần nhớ lại (mã trong tu.js) | b: các bước | vo: ghi vào vở | bay: bẫy đi thi
// Bước: ly: số thứ tự mục trong LY[id] | mau: số thứ tự bài mẫu trong MAU[id] | phim: mã phim
//   sim: mã mô phỏng, dat: đặt trước trạng thái, viec: [nhiệm vụ, điều kiện xong], goi: gợi ý theo thứ tự
//   q/o/a/w: câu hỏi, lựa chọn, đáp án, giải thích (doan: câu đoán thử, không tính điểm) | cap: nối cặp | gio: chia giỏ | xep: xếp thứ tự
const CH = {
  1: { ten: 'Đầu Phố', mon: 'Làm quen với máy tính', mau: 'c1' }, 2: { ten: 'Phố Tiến Trình', mon: 'Tiến trình và luồng', mau: 'c2' }, 3: { ten: 'Ngõ Bế Tắc', mon: 'Bế tắc', mau: 'c3' }, 4: { ten: 'Phố Bộ Nhớ', mon: 'Quản lý bộ nhớ', mau: 'c4' },
  5: { ten: 'Phố Vào Ra', mon: 'Quản lý vào/ra', mau: 'c5' }, 6: { ten: 'Ngõ Kho File', mon: 'Hệ thống file', mau: 'c6' }, 7: { ten: 'Quầy Chủ Quán', mon: 'Thực hành Linux', mau: 'c7' }
};
const CHUONG = [1, 2, 3, 4, 5, 6, 7];

const BAI = [
/* ===== chương 1: phần nền ===== */
{ id: '1-1', t: 'Trong máy có gì', hoc: ['CPU, RAM, ổ đĩa khác nhau ở đâu?', 'File và chương trình là gì?', 'Bấm đúp vào một chương trình thì chuyện gì xảy ra?'], b: [
  { ly: 0 },
  { cap: 'Mỗi thứ giống cái gì trong quán phở?', doi: [['CPU', 'Đầu bếp: người làm'], ['RAM', 'Mặt bếp: nơi bày đồ đang dùng'], ['Ổ đĩa', 'Nhà kho: chứa nhiều, lấy ra lâu'], ['Bàn phím, màn hình', 'Quầy: nơi nhận món và trả món']] },
  { ly: 1 },
  { q: 'File nào chứa lệnh cho CPU chạy?', o: ['baitap.docx', 'chrome.exe', 'anh.jpg'], a: 1, w: 'Hai file kia là dữ liệu. Word và trình xem ảnh mới là chương trình, chúng đọc hai file đó.' },
  { ly: 2 },
  { xep: 'Mở một game rồi tắt đi. Xếp đúng thứ tự.', day: ['Game nằm yên trên ổ đĩa', 'Hệ điều hành chép game vào RAM', 'CPU đọc từng lệnh và làm theo', 'Tắt game, RAM được dọn'] },
  { q: 'Đang gõ Word thì mất điện, phần chưa lưu bị mất. Vì sao?', o: ['Nó mới chỉ nằm trong RAM', 'Ổ đĩa bị hỏng', 'CPU quên mất'], a: 0, w: 'RAM cần có điện mới giữ được dữ liệu. Bấm Lưu chính là chép từ RAM ra ổ đĩa.' }],
  vo: ['CPU: đọc từng lệnh và làm theo.', 'RAM: nơi để chương trình và dữ liệu đang dùng. Nhanh, tắt máy là mất.', 'Ổ đĩa: nơi cất file lâu dài. Chậm hơn RAM nhiều lần.', 'Chương trình là file chứa các lệnh. Muốn chạy phải được chép vào RAM, vì CPU chỉ lấy lệnh từ RAM.'] },
{ id: '1-2', t: 'Hệ điều hành làm gì', hoc: ['Hệ điều hành sinh ra để làm gì?', 'Mỗi chương sau học về việc nào của nó?', 'Nhân, lời gọi hệ thống, driver, ngắt nghĩa là gì?'], nho: ['cpu', 'ram', 'o-dia'], b: [
  { ly: 0 },
  { q: 'Cái nào KHÔNG phải là hệ điều hành?', o: ['Windows', 'Chrome', 'Android'], a: 1, w: 'Chrome là một chương trình chạy trên hệ điều hành. Nó nhờ hệ điều hành cấp RAM, mở file, nối mạng.' },
  { ly: 1 },
  { cap: 'Chuyện này học ở chương nào?', doi: [['Mười chương trình, một CPU', 'Tiến trình (chương 2)'], ['RAM đầy, chia cho ai?', 'Bộ nhớ (chương 4)'], ['In ra máy in', 'Vào/ra (chương 5)'], ['Tìm lại file đã lưu', 'Hệ thống file (chương 6)']] },
  { ly: 2 },
  { cap: 'Bốn từ này nghĩa là gì?', doi: [['Nhân', 'Phần lõi, toàn quyền với phần cứng'], ['Lời gọi hệ thống', 'Chương trình nhờ nhân làm hộ'], ['Driver', 'Biết cách điều khiển một loại thiết bị'], ['Ngắt', 'Báo CPU dừng lại, có chuyện vừa xảy ra']] },
  { q: 'Mày viết code mở một file. Ai thật sự đi đọc ổ đĩa?', o: ['Chương trình của mày tự đọc', 'Nhân đọc hộ, qua lời gọi hệ thống', 'Màn hình'], a: 1, w: 'Chương trình thường không được đụng thẳng vào phần cứng. Nó nhờ, nhân làm rồi trả dữ liệu về.' }],
  vo: ['Hệ điều hành đứng giữa chương trình và phần cứng: lo phần cứng hộ, và chia tài nguyên cho các chương trình.', 'Năm việc chính: tiến trình, bế tắc, bộ nhớ, vào/ra, file.', 'Nhân (kernel): phần lõi, toàn quyền với phần cứng.', 'Lời gọi hệ thống: cách chương trình nhờ nhân làm hộ.', 'Ngắt: tín hiệu bắt CPU dừng việc đang làm để xử lý chuyện vừa xảy ra.'] },
{ id: '1-3', t: 'Số má cần biết', hoc: ['n bit thì đếm được bao nhiêu thứ?', 'Địa chỉ là gì, thương và dư dùng để làm gì?', '0110 và 3B0h là số mấy?'], nho: ['ram'], b: [
  { ly: 0 },
  { q: '10 bit đánh số được bao nhiêu khối?', o: ['10', '100', '1024'], a: 2, w: '2 mũ 10 bằng 1024. Cứ thêm một bit thì gấp đôi.' },
  { ly: 1 },
  { mau: 0 },
  { q: 'Mỗi khối 8 ngăn. Ngăn số 27 ở đâu?', o: ['Khối 3, vị trí 3', 'Khối 4, vị trí 3', 'Khối 3, vị trí 8'], a: 0, w: '27 chia 8 được thương 3, dư 3. Thử lại: 3 × 8 + 3 = 27.' },
  { ly: 2 },
  { q: '0101 trong hệ nhị phân là số mấy?', o: ['101', '5', '3'], a: 1, w: 'Từ phải sang: 1 × 1 + 0 × 2 + 1 × 4 + 0 × 8 = 5.' }],
  vo: ['1 byte = 8 bit. 1 KB = 1024 byte, 1 MB = 1024 KB, 1 GB = 1024 MB.', 'n bit đếm được 2ⁿ thứ. Nhớ 2¹⁰ = 1024 (1 K), 2¹² = 4096 (4 K), 2¹⁶ = 65 536 (64 K).', 'Địa chỉ là số thứ tự của ngăn nhớ, đếm từ 0.', 'Địa chỉ chia cho cỡ khối: thương là số khối, dư là vị trí trong khối.', 'Nhị phân: từ phải sang trái đáng giá 1, 2, 4, 8. Số có chữ h ở cuối là hệ 16.'] },

/* ===== chương 2 ===== */
{ id: '2-1', t: 'Chương trình và tiến trình', hoc: ['Tiến trình là gì, khác chương trình ở đâu?', 'Trong RAM, một tiến trình gồm những ngăn nào?', 'Biến khai báo ở chỗ này thì nằm ngăn nào?'], nho: ['cpu', 'ram', 'file'], b: [
  { q: 'Mày chạy file bai1.exe ba lần, không tắt cái nào. Có mấy thứ đang chạy?', o: ['Một, vì chỉ có một file', 'Ba, mỗi lần chạy là một thứ riêng'], a: 1, doan: 1, w: 'File chỉ là bản ghi các lệnh. Mỗi lần chạy, hệ điều hành dựng một bản riêng trong RAM. Mỗi bản đó gọi là một tiến trình.' },
  { h: 'Một tờ công thức, ba nồi phở', phim: 'cong-thuc' },
  { ly: 0 },
  { gio: 'Đang nói về chương trình hay tiến trình?', ten: ['Chương trình', 'Tiến trình'], mon: [['Nằm yên trên ổ đĩa', 0], ['Đang chiếm RAM', 1], ['Tắt máy vẫn còn', 0], ['Được cấp CPU', 1], ['Chạy ba lần thì có ba cái', 1]] },
  { ly: 1 },
  { h: 'Biến này nằm ở ngăn nào?', p: 'Bấm từng dòng code, xem ngăn nhớ nào sáng lên.', sim: 'mem', dat: { i: 5 }, viec: ['Bấm dòng khai báo biến toàn cục đã gán giá trị', s => s.i === 1], goi: ['Biến toàn cục khai báo ngoài mọi hàm, tức là nằm phía trên dòng int main.', 'Có hai biến như vậy. Cái đã gán giá trị là cái có dấu bằng: int y = 15;'] },
  { q: 'Trong hàm main có dòng int i; thì i nằm ở đâu?', o: ['Heap', 'Ngăn xếp', 'Vùng dữ liệu'], a: 1, w: 'Khai báo trong hàm là biến cục bộ, nằm trong ngăn xếp. Hàm kết thúc là mất.' },
  { q: 'Dòng int* p = new int[100]; trong main tạo ra 100 số và một con trỏ p. Chúng nằm ở đâu?', o: ['Cả hai ở heap', '100 số ở heap, p ở ngăn xếp', 'Cả hai ở ngăn xếp'], a: 1, w: 'new xin chỗ ở heap. Còn p là biến cục bộ, chỉ giữ địa chỉ của chỗ đó, nên nằm trong ngăn xếp.' },
  { ly: 2 }],
  vo: ['Chương trình là file chứa các lệnh cho CPU, nằm trên ổ đĩa. Chưa chạy thì không chiếm RAM, không dùng CPU.', 'Tiến trình là chương trình đang chạy: đã nạp vào RAM và được cấp CPU. Chạy một chương trình ba lần là ba tiến trình.', 'Tiến trình gồm: mã lệnh, dữ liệu (biến toàn cục), ngăn xếp (tham số, biến cục bộ), heap (malloc, new), con trỏ lệnh và thanh ghi.', 'Khác nhau: chương trình tĩnh, không được cấp tài nguyên. Tiến trình động, được cấp bộ nhớ, thiết bị vào/ra, CPU.', 'Mỗi tiến trình có vùng nhớ riêng để không phá nhau và không đọc trộm nhau.'],
  bay: '<code>malloc</code> hay <code>new</code> xin chỗ trong heap, nhưng bản thân con trỏ là biến cục bộ nên nằm trong ngăn xếp.' },
{ id: '2-2', t: 'Năm trạng thái', hoc: ['Một CPU mà sao nhiều chương trình như chạy cùng lúc?', 'Sẵn sàng khác chờ đợi ở đâu?', 'Tự vẽ lại sơ đồ năm trạng thái với sáu mũi tên.'], nho: ['tien-trinh', 'cpu', 'ngat'], b: [
  { h: 'Một bếp, ba món', phim: 'trang-thai' },
  { ly: 0 },
  { ly: 1 },
  { cap: 'Nó đang ở trạng thái nào?', doi: [['Có đủ mọi thứ, chỉ thiếu CPU', 'Sẵn sàng'], ['CPU đang làm lệnh của nó', 'Chạy'], ['Đợi mày gõ phím', 'Chờ đợi'], ['Hệ điều hành đang ghi hồ sơ cho nó', 'Khởi tạo']] },
  { ly: 2 },
  { h: 'Giờ mày làm quản lý', p: 'P1 đang chạy, P2 xếp hàng, P3 chờ đọc đĩa. Mỗi nút là một chuyện có thể xảy ra.', sim: 'state', dat: { p: [{ i: 0, st: 'run', pc: 104 }, { i: 1, st: 'ready', pc: 100 }, { i: 2, st: 'wait', pc: 212 }], n: 3, m: 'Bấm thử một nút rồi nhìn sơ đồ. Bấm nhầm cũng không sao, sẽ có lời giải thích ở đây.' }, viec: ['Đưa P3 từ Chờ đợi lên tới Chạy', s => s.p.some(p => p.i === 2 && p.st === 'run')], goi: ['P3 đang chờ đọc đĩa. Chuyện gì phải xảy ra thì nó mới hết chờ? Bấm nút đó trước.', 'P3 đã về Sẵn sàng nhưng CPU đang bận với P1. Phải lấy CPU lại đã: bấm “Ngắt: hết lượt”.', 'Bấm “Điều độ CPU”. P2 xếp hàng trước nên lên trước. Ngắt P2, rồi điều độ lần nữa là tới P3.'] },
  { q: 'P vừa đọc đĩa xong. Nó chuyển sang trạng thái nào?', o: ['Chạy', 'Sẵn sàng', 'Kết thúc'], a: 1, w: 'CPU đang phục vụ đứa khác. Đọc xong chỉ có nghĩa là được xếp hàng lại.' },
  { q: 'Hết lượt CPU nhưng vẫn muốn chạy tiếp thì về đâu?', o: ['Sẵn sàng', 'Chờ đợi', 'Khởi tạo'], a: 0, w: 'Nó không chờ sự kiện nào cả, chỉ thiếu CPU.' }],
  vo: ['Đa chương trình: mỗi lúc CPU chỉ chạy một tiến trình, nhưng đổi rất nhanh nên nhìn như chạy cùng lúc (giả song song).', 'Năm trạng thái: khởi tạo, sẵn sàng, chạy, chờ đợi, kết thúc.', 'Sẵn sàng: đủ mọi thứ, chỉ thiếu CPU. Chờ đợi: đang chờ một sự kiện như đọc đĩa xong, có CPU cũng chưa chạy được.', 'Sáu mũi tên: khởi tạo → sẵn sàng, sẵn sàng → chạy, chạy → sẵn sàng (hết lượt), chạy → chờ đợi (xin vào/ra), chờ đợi → sẵn sàng (vào/ra xong), chạy → kết thúc.'],
  bay: 'Không có mũi tên Chờ đợi → Chạy. Mọi con đường lên CPU đều phải đi qua Sẵn sàng.' },
{ id: '2-2b', t: 'Hồ sơ PCB và chuyển ngữ cảnh', hoc: ['PCB ghi những gì, để làm gì?', 'CPU đổi từ P1 sang P2 thì phải làm mấy bước?', 'Tiến trình được tạo ra và kết thúc khi nào?'], nho: ['tien-trinh', 'ctl', 'thanh-ghi'], b: [
  { ly: 0 },
  { q: 'Vì sao PCB phải ghi lại con trỏ lệnh?', o: ['Để lần sau chạy tiếp đúng chỗ đang dở', 'Để biết file nằm ở đâu trên đĩa', 'Để người dùng đọc'], a: 0, w: 'Con trỏ lệnh cho biết đang làm tới đâu. Không ghi lại thì lần sau phải chạy lại từ đầu.' },
  { ly: 1 },
  { xep: 'CPU đổi từ P1 sang P2. Xếp đúng thứ tự.', day: ['P1 đang chạy thì bị ngắt', 'Ghi con trỏ lệnh, thanh ghi vào PCB của P1', 'Bộ điều độ chọn P2', 'Nạp con trỏ lệnh, thanh ghi từ PCB của P2', 'P2 chạy tiếp từ chỗ nó đang dở'] },
  { q: 'P3 đang chờ máy in. Nó nằm ở hàng đợi nào?', o: ['Hàng đợi sẵn sàng', 'Hàng đợi thiết bị'], a: 1, w: 'Hàng sẵn sàng chỉ dành cho đứa đang chờ CPU. Chờ máy in thì nằm ở hàng của máy in.' },
  { ly: 2 },
  { q: 'Trên Linux, tiến trình muốn tạo thêm tiến trình con thì gọi gì?', o: ['exit()', 'fork()', 'malloc()'], a: 1, w: 'exit() là kết thúc, malloc() là xin thêm heap. Windows thì dùng CreateProcess().' }],
  vo: ['PCB (khối quản lý tiến trình) là hồ sơ của một tiến trình: PID, trạng thái, con trỏ lệnh, thanh ghi, bộ nhớ, mức ưu tiên, file đang mở.', 'Chuyển ngữ cảnh gồm hai bước: ghi trạng thái của tiến trình đang chạy vào PCB của nó, rồi nạp trạng thái từ PCB của tiến trình kế tiếp.', 'Ba hàng đợi: công việc (mọi tiến trình), sẵn sàng (chờ CPU), thiết bị (chờ vào/ra).', 'Tạo: fork() trên Unix, CreateProcess() trên Windows. Bốn bước: cấp bộ nhớ, gán PID, điền PCB, đưa vào danh sách.', 'Kết thúc: xong việc hoặc gọi exit(), bị cha kết thúc, gặp lỗi, xin quá nhiều bộ nhớ, chạy quá giờ.'],
  bay: 'Trong lúc chuyển ngữ cảnh, CPU không làm việc cho tiến trình nào cả. Đổi càng nhiều thì càng phí.' },
{ id: '2-3', t: 'Luồng', hoc: ['Luồng khác tiến trình ở đâu?', 'Các luồng dùng chung gì, giữ riêng gì?', 'Kể năm ưu điểm của đa luồng.'], nho: ['tien-trinh', 'ngan-xep', 'heap'], b: [
  { ly: 0 },
  { q: 'Trình soạn thảo vừa lưu file vừa cho mày gõ chữ. Cách nào đỡ tốn nhất?', o: ['Mở hai tiến trình', 'Một tiến trình, hai luồng'], a: 1, w: 'Hai luồng dùng chung văn bản đang mở, khỏi phải dựng thêm một vùng nhớ rồi chép qua chép lại.' },
  { ly: 1 },
  { h: 'Thuê thêm người vào cùng một bếp', p: 'Kéo thanh để thêm luồng. Để ý hàng trên cùng không đổi, còn mỗi luồng mới lại có ba ngăn riêng.', sim: 'thread', dat: { n: 1 }, viec: ['Thêm cho đủ 4 luồng', s => s.n >= 4], goi: ['Kéo chấm tròn trên thanh “Số luồng” sang phải.'] },
  { gio: 'Cái gì dùng chung, cái gì riêng?', ten: ['Chung cả tiến trình', 'Riêng từng luồng'], mon: [['Heap', 0], ['Ngăn xếp', 1], ['File đang mở', 0], ['Con trỏ lệnh', 1], ['Mã lệnh', 0], ['Thanh ghi', 1]] },
  { ly: 2 }],
  vo: ['Luồng là một dãy lệnh trong tiến trình, được cấp CPU để chạy độc lập.', 'Tiến trình là đơn vị được cấp tài nguyên. Luồng là đơn vị được cấp CPU.', 'Dùng chung: mã lệnh, dữ liệu, heap, file đang mở.', 'Riêng từng luồng: ngăn xếp, thanh ghi, con trỏ lệnh.', 'Năm ưu điểm: tăng hiệu năng, dễ chia sẻ tài nguyên, tăng tính đáp ứng, tận dụng nhiều CPU, dễ tổ chức chương trình.'],
  bay: 'Một luồng ghi bậy vào bộ nhớ có thể làm sập cả tiến trình, vì tất cả ở chung một không gian nhớ.' },
{ id: '2-3b', t: 'Đoạn găng', hoc: ['Vì sao hai luồng cùng sửa một biến lại ra sai?', 'Tài nguyên găng và đoạn găng là gì?', 'Kể ba yêu cầu của đoạn găng.'], nho: ['luong', 'bien-tc'], b: [
  { q: 'Biến tong đang bằng 0. Hai luồng cùng chạy tong = tong + 1. Kết quả là mấy?', o: ['Chắc chắn là 2', 'Thường là 2, đôi khi là 1'], a: 1, doan: 1, w: 'Cộng 1 gồm ba việc: đọc ra, cộng, ghi lại. Cả hai cùng đọc ra 0 thì cùng ghi lại 1. Lỗi này lúc có lúc không nên rất khó tìm.' },
  { ly: 0 },
  { gio: 'Cái nào phải canh cho mỗi lúc một đứa?', ten: ['Phải canh', 'Dùng thoải mái'], mon: [['Máy in', 0], ['Biến toàn cục hai luồng cùng sửa', 0], ['Biến cục bộ của từng luồng', 1], ['Hằng số chỉ để đọc', 1]] },
  { q: 'Điều nào KHÔNG nằm trong ba yêu cầu của đoạn găng?', o: ['Mỗi lúc chỉ một tiến trình ở trong', 'Không ai chờ vô hạn bên ngoài', 'Tiến trình ngắn hơn được vào trước'], a: 2, w: 'Ba yêu cầu là: một mình bên trong, không ở lì bên trong, không chờ mãi bên ngoài. Ngắn dài không liên quan.' }],
  vo: ['Tài nguyên găng: tại một thời điểm chỉ phục vụ được một đối tượng, như CPU, một ô nhớ, máy in.', 'Đoạn găng: đoạn chương trình có sử dụng tài nguyên găng.', 'Ba yêu cầu: (1) mỗi lúc chỉ một tiến trình trong đoạn găng; (2) không ở vô hạn trong đoạn găng; (3) không chờ vô hạn trước đoạn găng.'],
  bay: 'Tài nguyên găng là “thứ” (máy in). Đoạn găng là “đoạn code” dùng thứ đó. Đừng viết lẫn.' },
{ id: '2-4', t: 'Điều độ và FCFS', hoc: ['Điều độ là làm gì?', 'FCFS và RR khác nhau thế nào?', 'Vẽ sơ đồ Gantt và tính thời gian chờ trung bình cho FCFS.'], nho: ['san-sang', 'ngat'], b: [
  { ly: 0 },
  { ly: 1 },
  { mau: 0 },
  { q: 'P1 đến lúc 0, cần 8. P2 đến lúc 3, cần 2. Dùng FCFS thì P2 chờ bao lâu?', o: ['8', '5', '7'], a: 1, w: 'P1 chạy từ 0 tới 8. P2 chạy từ 8 tới 10. Lưu lại 10 − 3 = 7, trừ 2 đơn vị chạy thật, còn 5.' },
  { q: 'FCFS dở nhất ở chỗ nào?', o: ['Khó cài đặt', 'Đứa ngắn phải đợi đứa dài đứng trước', 'Chuyển ngữ cảnh quá nhiều'], a: 1, w: 'Vì đã lên CPU là giữ tới xong, nên một đứa dài làm cả hàng phía sau phải đợi.' }],
  vo: ['Điều độ CPU là chọn một tiến trình trong hàng sẵn sàng để cấp CPU. Bộ phận chọn gọi là bộ điều độ.', 'FCFS: đến trước phục vụ trước, giữ CPU tới khi xong (độc quyền).', 'RR: mỗi lượt tối đa q đơn vị thời gian, hết lượt thì xuống cuối hàng.', 'Thời gian lưu lại = lúc kết thúc − lúc xuất hiện.', 'Thời gian chờ = thời gian lưu lại − thời gian dùng CPU.'],
  bay: 'Đừng quên trừ lúc xuất hiện. P2 kết thúc ở 25 nhưng đến ở 1, nên lưu lại là 24 chứ không phải 25.' },
{ id: '2-4b', t: 'Round Robin', hoc: ['Tự làm một bài RR từ đầu tới cuối.', 'Độc quyền và không độc quyền khác nhau ở đâu?', 'Kể năm tiêu chuẩn đánh giá.'], nho: ['rr', 'fcfs', 'gantt'], b: [
  { mau: 0 },
  { h: 'So hai luật trên cùng một đề', p: 'Đây là đề vừa giải. Bấm “Chạy từ đầu” để xem từng đơn vị thời gian trôi qua.', sim: 'cpu', dat: { pre: 0, p: [[0, 23], [1, 2], [2, 5]], q: 4, alg: 'FCFS', t: 999, hide: false, adv: false, algs: ['FCFS', 'RR'] }, viec: ['Chuyển sang RR rồi so thời gian chờ trung bình', s => s.alg === 'RR'], goi: ['Bấm nút RR ở hàng trên cùng.', 'Nhìn hai thanh ở cuối: FCFS chờ trung bình 15, RR chỉ còn 6.'] },
  { q: 'P đến lúc 2, dùng CPU 5, kết thúc lúc 15. Thời gian chờ là bao nhiêu?', o: ['13', '8', '10'], a: 1, w: 'Lưu lại 15 − 2 = 13, trừ 5 đơn vị chạy thật, còn 8.' },
  { q: 'Cho q lớn vô cùng thì RR biến thành gì?', o: ['FCFS', 'Không chạy được nữa'], a: 0, w: 'Không ai bị ngắt giữa chừng nữa, ai đến trước chạy tới xong.' },
  { ly: 0 },
  { q: 'Đang chạy mà bị lấy lại CPU giữa chừng. Đó là kiểu gì?', o: ['Độc quyền', 'Không độc quyền'], a: 1, w: 'Độc quyền là giữ tới khi tự nhả. RR lấy lại CPU khi hết lượt nên là không độc quyền.' },
  { ly: 1 },
  { cap: 'Mỗi thước đo đo cái gì?', doi: [['Thời gian chờ', 'Tổng thời gian nằm trong hàng sẵn sàng'], ['Thời gian đáp ứng', 'Tới lúc có phản hồi đầu tiên'], ['Thời gian hoàn thành', 'Từ lúc gửi vào tới lúc xong'], ['Thông lượng', 'Số tiến trình xong mỗi đơn vị thời gian']] }],
  vo: ['Làm bài RR: giữ một hàng đợi, mỗi lượt lấy đứa đầu hàng chạy tối đa q, chưa xong thì cho xuống cuối.', 'Cùng một lúc vừa có đứa mới đến, vừa có đứa hết lượt: đứa mới đến vào hàng trước.', 'Độc quyền: giữ CPU tới khi tự nhả (FCFS). Không độc quyền: có thể bị lấy lại giữa chừng (RR).', 'Chọn lại ở bốn thời điểm: chạy → chờ, chạy → sẵn sàng, chờ → sẵn sàng, kết thúc.', 'Năm tiêu chuẩn: độ sử dụng CPU và thông lượng (muốn lớn); thời gian hoàn thành, chờ, đáp ứng (muốn nhỏ).'],
  bay: 'Đề này với q = 2 thì slide 62 ghi thời gian chờ trung bình 4,66. Chỉ ra đúng số đó khi cho đứa mới đến vào hàng trước; xếp ngược lại sẽ ra 5,33.' },
{ id: '2-5', t: 'SJF và SRTN', hoc: ['SJF và SRTN khác nhau ở đâu?', 'Tự làm một bài SRTN có chen ngang.', 'Vì sao slide nói SJF không khả thi?'], nho: ['doc-quyen', 'gantt', 'cho'], b: [
  { ly: 0 },
  { ly: 1 },
  { mau: 0 },
  { mau: 1 },
  { h: 'Xem lại bằng hình', p: 'Vẫn đề vừa giải. Bấm qua lại SJF và SRTN, để ý P1 (màu xanh) bị cắt làm hai khúc.', sim: 'cpu', dat: { pre: 1, p: [[0, 10], [1, 1], [2, 2], [3, 1], [4, 5]], q: 2, alg: 'SJF', t: 999, hide: false, adv: false, algs: null }, viec: ['Chuyển sang SRTN', s => s.alg === 'SRTN'], goi: ['Bấm nút SRTN ở hàng trên cùng.'] },
  { gio: 'Thuật toán nào lấy lại CPU giữa chừng được?', ten: ['Không, độc quyền', 'Có, không độc quyền'], mon: [['FCFS', 0], ['RR', 1], ['SJF', 0], ['SRTN', 1]] },
  { ly: 2 },
  { q: 'Vì sao slide nói SJF không khả thi?', o: ['Chạy quá chậm', 'Phải biết trước tiến trình chạy bao lâu', 'Chỉ dùng được cho hai tiến trình'], a: 1, w: 'Không ai biết trước một chương trình sẽ cần CPU bao lâu. Chỉ dự đoán được thôi.' },
  { h: 'Tự làm như đi thi', p: 'Vẽ sơ đồ Gantt theo SRTN ra giấy, rồi nhập thời gian chờ trung bình.', sim: 'cpu', dat: { pre: 2, p: [[0, 6], [1, 3], [2, 4], [3, 2]], q: 2, alg: 'SRTN', hide: true, adv: false, g: '', m: '', ok: false, algs: ['SRTN'] }, viec: ['Nhập đúng thời gian chờ trung bình', s => s.ok], goi: ['Lúc 1: P2 cần 3, P1 còn 5. P2 ngắn hơn nên chen vào, và chạy tới lúc 4 thì xong.', 'Lúc 4 trong hàng có P1 (còn 5), P3 (4), P4 (2). Thứ tự tiếp là P4, P3, rồi P1.', 'Lúc kết thúc: P1 là 15, P2 là 4, P3 là 10, P4 là 6. Chờ = kết thúc − lúc đến − dùng CPU, rồi lấy trung bình.'] }],
  vo: ['Tiến trình chạy xen kẽ chu kỳ CPU và chu kỳ vào/ra. Hướng vào/ra: nhiều chu kỳ CPU ngắn. Hướng xử lý: ít mà dài.', 'SJF: khi CPU rảnh thì chọn đứa có chu kỳ CPU ngắn nhất, chạy tới xong. Độc quyền.', 'SRTN: đứa mới đến ngắn hơn phần còn lại của đứa đang chạy thì được chen vào. Không độc quyền.', 'Cả hai cho thời gian chờ trung bình nhỏ, nhưng phải biết hoặc đoán trước thời gian chạy.'],
  bay: 'Với SRTN, so đứa mới đến với phần CÒN LẠI của đứa đang chạy, không phải với tổng thời gian ban đầu của nó.' },

/* ===== chương 3 ===== */
{ id: '3-1', t: 'Bế tắc là gì', hoc: ['Định nghĩa bế tắc, và nó khác chờ bình thường ở đâu?', 'Kể bốn điều kiện của Coffman.', 'Phá một điều kiện thì chuyện gì xảy ra?'], nho: ['tien-trinh', 'tai-nguyen'], b: [
  { h: 'Dao chờ thớt, thớt chờ dao', phim: 'dao-thot' },
  { ly: 0 },
  { h: 'Máy quét và máy ghi CD', p: 'A và B đều muốn quét ảnh rồi ghi ra đĩa CD, nên cần cả hai máy. Hình tròn là tiến trình, hình vuông là thiết bị.', sim: 'coff', dat: { k: 0, i: 0, an: 1 }, viec: ['Bấm “Bước tiếp” tới lúc cả hai cùng kẹt', s => s.k === 0 && s.i === 4], goi: ['Bấm nút đỏ “Bước tiếp” bốn lần, đọc dòng chữ bên dưới sau mỗi lần.'] },
  { ly: 1 },
  { cap: 'Trong bếp, mỗi điều kiện trông thế nào?', doi: [['Loại trừ tương hỗ', 'Dao chỉ một người cầm được'], ['Giữ và chờ', 'Cầm dao rồi vẫn đòi thêm thớt'], ['Không giải phóng', 'Không ai được giật khỏi tay ai'], ['Chờ đợi vòng tròn', 'Người này chờ người kia, khép kín']] },
  { h: 'Phá một là thoát', p: 'Vẫn A, B và hai cái máy. Chọn một điều kiện để phá, xem hai đứa chạy trót lọt.', sim: 'coff', dat: { k: 0, i: 4, an: 0 }, viec: ['Chọn một nút “Phá…” rồi đi tới bước cuối', s => s.k > 0 && s.i >= [4, 2, 3, 2, 4][s.k]], goi: ['Bấm một trong bốn nút bắt đầu bằng chữ “Phá”. Nút nào cũng được.', 'Rồi bấm “Bước tiếp” tới khi hết bước.'] }],
  vo: ['Bế tắc: một tập tiến trình mà mỗi đứa chờ một sự kiện chỉ do đứa khác trong chính tập đó tạo ra được, nên chờ mãi mãi.', 'Bốn điều kiện (Coffman 1971): loại trừ tương hỗ, giữ và chờ, không giải phóng, chờ đợi vòng tròn.', 'Phải đủ cả bốn mới có bế tắc. Phá một điều kiện là không xảy ra nữa.'],
  bay: 'Hai tiến trình tranh một máy in mới chỉ là xung đột: đứa kia in xong là tới lượt. Phải có chờ vòng tròn mới là bế tắc.' },
{ id: '3-2', t: 'Đi tìm vòng kín', hoc: ['Đổi đề bài bằng chữ thành sơ đồ.', 'Nhìn sơ đồ kết luận ai bế tắc, ai không.', 'Nói lại năm bước dò vòng kín.'], nho: ['be-tac', 'tai-nguyen'], b: [
  { ly: 0 },
  { q: 'Mũi tên từ ô vuông R tới hình tròn A nghĩa là gì?', o: ['A đang giữ R', 'A đang xin R'], a: 0, w: 'R → A đọc là “R nằm trong tay A”. Còn A → R là “A đang với tới R”.' },
  { mau: 0 },
  { ly: 1 },
  { h: 'Xem máy dò từng bước', p: 'Danh sách L ghi những nút đang đi qua. Một nút xuất hiện hai lần trong L là đã đi thành vòng.', sim: 'rag', dat: { k: 0, i: 0, kill: [] }, viec: ['Đi tới lúc phát hiện vòng kín', s => s.fin], goi: ['Bấm “Bước tiếp” vài lần, xem nút nào được thêm vào L, nút nào bị xoá khi gặp ngõ cụt.', 'Hiểu cách đi rồi thì bấm “Tới kết quả” cho nhanh.'] },
  { ly: 2 },
  { q: 'B chờ T, T do E giữ, E nằm trong vòng kín. Nói về B thế nào mới đúng?', o: ['B thuộc vòng kín', 'B không thuộc vòng nhưng vẫn chờ mãi', 'B vẫn chạy xong được'], a: 1, w: 'E không bao giờ chạy xong nên không trả T. B không nằm trong vòng, nhưng bị chờ lây.' },
  { h: 'Gỡ kẹt', p: 'D, E, G đang thành vòng. Huỷ một đứa thì mọi thứ nó giữ được trả lại.', sim: 'rag', dat: { k: 0, i: 999, kill: [] }, viec: ['Huỷ một tiến trình trong vòng, xem còn kẹt không', s => s.kill.length > 0], goi: ['Bấm “Huỷ D”, “Huỷ E” hoặc “Huỷ G” ở phía trên sơ đồ.'] }],
  vo: ['Sơ đồ Holt: tròn là tiến trình, vuông là tài nguyên.', 'Tài nguyên → tiến trình: đang giữ. Tiến trình → tài nguyên: đang xin.', 'Đi theo mũi tên mà quay lại chỗ cũ là vòng kín, tức là bế tắc (khi mỗi loại tài nguyên chỉ có một chiếc).', 'Dò vòng kín: đi theo mũi tên, ghi các nút vào danh sách L. Nút xuất hiện hai lần thì có vòng. Ngõ cụt thì lùi lại.', 'Kết luận phải nêu tên: đứa trong vòng thì bế tắc; đứa chờ thứ do người trong vòng giữ thì chờ lây.'],
  bay: '“Có vòng kín thì có bế tắc” chỉ đúng khi mỗi loại tài nguyên có đúng một chiếc. Nhớ viết điều kiện này vào bài.' },
{ id: '3-3', t: 'Năm triết gia', hoc: ['Vì sao năm người cùng nhấc đũa trái thì kẹt?', 'Mutex và semaphore là gì?', 'Hai cách làm cho họ không bao giờ kẹt.'], nho: ['be-tac', 'luong', 'gang'], b: [
  { ly: 0 },
  { h: 'Ai cũng nhấc đũa trái trước', p: 'Đũa được đánh số từ 1 tới 5. Người 1 ngồi giữa đũa 1 và đũa 2, cứ thế.', sim: 'phil', dat: { k: 0, t: 0, dead: false, ch: [-1, -1, -1, -1, -1], ph: [0, 1, 2, 3, 4].map(() => ({ st: 0, t: 1, eat: 0 })) }, viec: ['Bấm “Dọn cơm” và xem chuyện gì xảy ra', s => s.dead], goi: ['Bấm nút đỏ “Dọn cơm” rồi chờ vài giây.'] },
  { ly: 1 },
  { h: 'Đổi luật cho họ ăn được', p: 'Chọn một trong hai luật vừa học rồi cho họ ăn.', sim: 'phil', viec: ['Chọn luật khác và cho họ ăn ít nhất 5 bát', s => s.k > 0 && s.ph.reduce((n, p) => n + p.eat, 0) >= 5], goi: ['Bấm “Nhấc đũa số nhỏ trước”, rồi bấm “Dọn cơm”.', 'Chờ tới khi dòng “đã ăn” đếm được 5 bát.'] },
  { q: 'Bắt ai cũng nhấc đũa số nhỏ trước là phá điều kiện nào?', o: ['Loại trừ tương hỗ', 'Không giải phóng', 'Chờ đợi vòng tròn'], a: 2, w: 'Muốn thành vòng thì phải có người giữ số lớn mà đòi số nhỏ. Luật này cấm đúng chuyện đó.' }],
  vo: ['Bài toán: 5 người, 5 đũa, ăn phải có 2 đũa hai bên. Cả năm cùng cầm đũa trái là bế tắc.', 'Mutex: khoá mà mỗi lúc chỉ một luồng cầm được. Mỗi chiếc đũa là một mutex.', 'Semaphore: biến đếm số chỗ. Vào thì giảm 1, ra thì tăng 1, về 0 thì chờ.', 'Cách 1: ai cũng lấy đũa số nhỏ trước, phá chờ đợi vòng tròn.', 'Cách 2: semaphore bằng 4, chỉ bốn người được cầm đũa cùng lúc.'],
  bay: 'Chạy thử không kẹt chưa có nghĩa là hết bế tắc. Nó chỉ xảy ra khi các luồng tình cờ xen kẽ đúng nhịp.' },
{ id: '3-4', t: 'Gỡ bế tắc', hoc: ['Kể bốn chiến lược với bế tắc.', 'Ba biện pháp gỡ khi đã kẹt, mỗi cái hạn chế gì?', 'Phòng tránh khác ngăn chặn ở đâu?'], nho: ['be-tac'], b: [
  { ly: 0 },
  { cap: 'Bốn chiến lược với bế tắc', doi: [['Bỏ qua (đà điểu)', 'Mặc kệ, coi như không thấy'], ['Phát hiện và xử lý', 'Để xảy ra rồi dò vòng kín'], ['Phòng tránh', 'Xét kỹ trước mỗi lần cấp phát'], ['Ngăn chặn', 'Xoá hẳn một trong bốn điều kiện']] },
  { ly: 1 },
  { cap: 'Ba cách gỡ, ngoài đời là gì?', doi: [['Giải phóng tài nguyên', 'Tạm lấy lại RAM giao cho đứa khác'], ['Quay trở lại', 'Load lại file save lúc trước khi kẹt'], ['Huỷ bỏ tiến trình', 'Mở Task Manager, bấm End task']] },
  { q: 'Hai chương trình trên Windows chờ nhau tới treo. Windows thường làm gì?', o: ['Mặc kệ, để mày tự tắt', 'Tự dò vòng kín rồi gỡ', 'Đưa cả hai về lúc trước khi kẹt'], a: 0, w: 'Đó là giải thuật đà điểu. Bế tắc hiếm khi xảy ra, mà dò liên tục thì tốn, nên mặc kệ là rẻ nhất.' }],
  vo: ['Bốn chiến lược: bỏ qua (đà điểu), phát hiện và xử lý, phòng tránh, ngăn chặn.', 'Ba biện pháp gỡ: giải phóng tài nguyên, quay trở lại, huỷ bỏ tiến trình.', 'Giải phóng tài nguyên chỉ dùng được với thứ lấy lại được như bộ nhớ; đĩa CD thì không.', 'Quay trở lại thì mất việc đã làm và phải lưu sẵn trạng thái. Huỷ bỏ thì thô bạo nhất nhưng đơn giản nhất.'],
  bay: 'Phòng tránh khác ngăn chặn. Phòng tránh là cẩn thận từng lần cấp. Ngăn chặn là thiết kế để không thể xảy ra.' },

/* ===== chương 4 ===== */
{ id: '4-1', t: 'Địa chỉ logic và vật lý', hoc: ['Từ code tới lúc chạy có mấy bước?', 'Địa chỉ logic khác địa chỉ vật lý ở đâu, ai đổi?', 'Dùng thanh ghi cơ sở và giới hạn để đổi một địa chỉ.'], nho: ['ram', 'dia-chi', 'thanh-ghi'], b: [
  { ly: 0 },
  { xep: 'Từ file code tới lúc chạy. Xếp đúng thứ tự.', day: ['Dịch: đổi code sang mã máy', 'Biên tập: ghép các phần thành một chương trình', 'Nạp chương trình vào RAM', 'CPU lấy từng lệnh ra chạy'] },
  { ly: 1 },
  { q: 'Tiến trình bị dời từ chỗ này sang chỗ khác trong RAM. Địa chỉ nào thay đổi?', o: ['Địa chỉ logic', 'Địa chỉ vật lý', 'Cả hai'], a: 1, w: 'Địa chỉ logic tính từ đầu tiến trình nên giữ nguyên. Chỗ thật trong RAM thì đổi.' },
  { ly: 2 },
  { q: 'Cơ sở 3000, giới hạn 500. Địa chỉ logic 120 thành bao nhiêu?', o: ['3120', '620', 'Lỗi truy cập'], a: 0, w: '120 nhỏ hơn 500 nên hợp lệ. Cộng cơ sở: 3000 + 120 = 3120.' },
  { q: 'Vẫn cơ sở 3000, giới hạn 500. Địa chỉ logic 700 thì sao?', o: ['3700', 'Lỗi truy cập', '3500'], a: 1, w: '700 không nhỏ hơn 500 nên bị chặn ngay, không cộng nữa.' }],
  vo: ['Memory manager lo năm việc: quản lý vùng trống, cấp phát, giải phóng, đổi địa chỉ logic sang vật lý, ngăn truy cập trái phép.', 'Ba bước để chương trình chạy: dịch, biên tập (ghép), thi hành.', 'Địa chỉ logic (tương đối): tính từ đầu tiến trình, CPU dùng. Địa chỉ vật lý (tuyệt đối): chỗ thật trong RAM.', 'MMU là phần cứng đổi địa chỉ logic sang vật lý.', 'Nếu địa chỉ logic < giới hạn thì địa chỉ vật lý = cơ sở + địa chỉ logic. Ngược lại: báo lỗi.'],
  bay: 'So với giới hạn trước, cộng cơ sở sau. Cộng trước rồi mới so là sai.' },
{ id: '4-1b', t: 'Phân chương', hoc: ['Phân mảnh trong và phân mảnh ngoài khác nhau ở đâu?', 'Chọn vùng trống theo first fit, best fit, worst fit.', 'Dồn bộ nhớ để làm gì?'], nho: ['ram', 'tien-trinh'], b: [
  { h: 'Còn sáu ghế mà vẫn phải về', phim: 'ghe-trong' },
  { ly: 0 },
  { h: 'Phí ở bên trong', p: 'Bốn chương xây sẵn: 150, 200, 300, 500 MB. Kéo thanh để đổi cỡ tiến trình, phần trắng còn lại trong chương là chỗ phí.', sim: 'fix', dat: { z: 190 }, viec: ['Kéo sao cho bỏ phí hơn 100 MB', s => { const P = [150, 200, 300, 500].find(x => x >= s.z); return P - s.z > 100; }], goi: ['Tiến trình chỉ to hơn 300 MB một chút thì phải vào chương nào?', 'Kéo tới khoảng 310 MB: phải vào chương 500 MB, phí 190 MB.'] },
  { ly: 1 },
  { mau: 0 },
  { h: 'Phí ở bên ngoài', p: 'Ô có chữ là tiến trình, ô trống là chỗ rảnh. Giờ có một tiến trình cần 14 MB.', sim: 'fit', dat: { how: 'best', z: 14, n: 1, m: '', L: [['', 3], ['X', 4], ['', 8], ['Y', 3], ['', 7], ['Z', 5], ['', 10]].map(([n, z]) => ({ n, z })) }, viec: ['Tìm cách cấp được 14 MB', s => s.L.some(x => x.n && x.z === 14)], goi: ['Tổng trống 28 MB nhưng mẩu to nhất chỉ 10 MB. Phải làm cho các mẩu liền lại.', 'Bấm “Dồn bộ nhớ”, rồi bấm “Cấp phát”.'] },
  { gio: 'Phân mảnh trong hay ngoài?', ten: ['Trong', 'Ngoài'], mon: [['Chương 200 MB chứa tiến trình 160 MB', 0], ['Tổng trống 28 MB nhưng vụn', 1], ['Chỗ thừa trong phần đã cấp', 0], ['Chữa bằng dồn bộ nhớ', 1]] },
  { q: 'Vùng trống 5, 12, 9, 20 MB. Xin 8 MB theo best fit thì lấy vùng nào?', o: ['12 MB', '9 MB', '20 MB'], a: 1, w: 'Best fit lấy vùng nhỏ nhất mà vẫn vừa. First fit lấy 12, worst fit lấy 20.' }],
  vo: ['Phân chương cố định: RAM chia sẵn thành n chương, mỗi chương một tiến trình. Đơn giản nhưng bị phân mảnh trong.', 'Phân chương động: cấp đúng bằng phần cần. Hết phân mảnh trong nhưng bị phân mảnh ngoài.', 'Phân mảnh trong: thừa bên trong phần đã cấp. Phân mảnh ngoài: tổng trống đủ nhưng vụn.', 'First fit: vùng đầu tiên đủ lớn. Best fit: vùng đủ lớn nhỏ nhất. Worst fit: vùng lớn nhất.', 'Dồn bộ nhớ chữa phân mảnh ngoài, nhưng tốn công chép dữ liệu.'],
  bay: 'First fit phụ thuộc thứ tự các vùng trống trong đề. Đừng tự sắp xếp lại từ nhỏ tới lớn.' },
{ id: '4-2', t: 'Phân trang', hoc: ['Trang, khung, bảng trang là gì?', 'Đổi một địa chỉ logic sang vật lý.', 'Vì sao phân trang hết phân mảnh ngoài?'], nho: ['logic', 'vat-ly', 'pm-ngoai'], b: [
  { h: 'Chặt nhỏ ra là vừa hết', phim: 'phan-trang' },
  { ly: 0 },
  { ly: 1 },
  { h: 'Tự đổi một địa chỉ nhỏ', p: 'Mỗi trang 4 ngăn. Phần cam là số trang, phần xanh là độ dịch. Đổi địa chỉ thì chỉ phần cam bị thay.', sim: 'page', dat: { k: 0, z: 4, t: [1, 3, 4, 6], a: 6 }, viec: ['Đổi địa chỉ logic thành 1, xem ra bao nhiêu', s => s.a === 1 && s.z === 4], goi: ['Xoá số 6 trong ô “Địa chỉ logic”, gõ số 1 rồi bấm Enter.'] },
  { mau: 0 },
  { q: 'Cùng đề đó: trang 512 byte, ngăn 2 byte, trang 0 ở khung 2. Địa chỉ logic 205 thành bao nhiêu?', o: ['1229', '717', '207'], a: 1, w: 'Một trang có 512 / 2 = 256 ngăn. 205 nằm ở trang 0, độ dịch 205. Vậy 2 × 256 + 205 = 717. Ai lấy 512 sẽ ra 1229.' },
  { q: 'Vì sao phân trang hết phân mảnh ngoài?', o: ['Vì trang nào vào khung nào cũng được', 'Vì RAM to ra', 'Vì tiến trình nhỏ lại'], a: 0, w: 'Không cần chỗ liền nhau nữa, còn khung trống ở đâu là dùng được khung đó.' }],
  vo: ['RAM chia thành khung bằng nhau. Tiến trình chia thành trang, cùng cỡ với khung.', 'Bảng trang ghi trang nào nằm ở khung nào. Các trang không cần nằm liền nhau.', 'Đổi địa chỉ: p = địa chỉ chia lấy thương cho s, o = phần dư. Tra bảng trang được f.', 'Địa chỉ vật lý = f × s + o, với s là số ngăn nhớ trong một trang.'],
  bay: 'Cỡ trang phải tính bằng số NGĂN NHỚ, không phải số byte. Trang 512 byte, ngăn 2 byte thì s = 256.' },
{ id: '4-3', t: 'Phân đoạn', hoc: ['Phân đoạn khác phân trang ở đâu?', 'Đổi địa chỉ dạng (đoạn, độ dịch).', 'Khi nào thì báo lỗi truy cập?'], nho: ['phan-trang', 'co-so', 'do-dich'], b: [
  { ly: 0 },
  { ly: 1 },
  { mau: 0 },
  { h: 'Thử vượt rào', p: 'Bảng bên dưới có năm đoạn. Chọn đoạn và gõ độ dịch, máy sẽ so với độ dài rồi mới cộng.', sim: 'seg', dat: { s: 0, o: 430 }, viec: ['Tìm một địa chỉ bị chặn vì vượt độ dài', s => s.o >= [600, 14, 100, 580, 96][s.s]], goi: ['Nhìn cột “Độ dài”: đoạn nào ngắn nhất?', 'Chọn đoạn 1 (dài 14) rồi gõ độ dịch 20.'] },
  { q: 'Đoạn 1 có cơ sở 2300, độ dài 14. Địa chỉ (1, 10) thành bao nhiêu?', o: ['2310', '2314', 'Lỗi truy cập'], a: 0, w: '10 < 14 nên hợp lệ, cộng vào được 2310.' },
  { gio: 'Đặc điểm của trang hay của đoạn?', ten: ['Trang', 'Đoạn'], mon: [['Cái nào cũng bằng nhau', 0], ['Chia theo mã, dữ liệu, ngăn xếp', 1], ['Bảng có cột độ dài', 1], ['Hết phân mảnh ngoài', 0]] },
  { ly: 2 }],
  vo: ['Đoạn là một phần của chương trình chia theo ý nghĩa: mã lệnh, dữ liệu, ngăn xếp. Dài ngắn khác nhau.', 'Bảng đoạn (SCB) có ba cột: Mark (đã trong RAM chưa), Address (cơ sở), Length (độ dài).', 'Địa chỉ logic là cặp (s, o). Nếu o < độ dài thì địa chỉ vật lý = cơ sở + o. Ngược lại: lỗi truy cập.', 'Kết hợp: chia theo đoạn trước, mỗi đoạn lại chia thành trang và có bảng trang riêng.'],
  bay: '(2, 500) với đoạn 2 dài 100 là lỗi truy cập, không phải 90 + 500 = 590.' },
{ id: '4-4', t: 'Thay trang', hoc: ['Thiếu trang là gì, xử lý qua mấy bước?', 'FIFO, LRU, OPT chọn đuổi trang nào?', 'Lập bảng và đếm số lỗi trang.'], nho: ['phan-trang', 'khung', 'ngat'], b: [
  { ly: 0 },
  { xep: 'Chạm vào trang chưa có trong RAM. Chuyện gì xảy ra, theo thứ tự?', day: ['Phần cứng gây ngắt thiếu trang', 'Hệ điều hành tìm khung trống', 'Đọc trang từ đĩa vào khung', 'Sửa bảng trang, đặt M = 1', 'Chạy lại đúng lệnh vừa vấp'] },
  { ly: 1 },
  { mau: 0 },
  { h: 'Khi không còn khung trống', p: 'Hàng trên cùng là các trang lần lượt cần tới. Ô đỏ là vừa nạp vào (lỗi trang, ghi chữ F), ô xanh là đã có sẵn.', sim: 'rep', dat: { ref: '7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1', n: 3, alg: 'FIFO', i: 0, adv: false, che: 1, xem: {} }, viec: ['Đi tới lần đầu có trang bị đuổi', s => s.out !== null && s.out !== undefined], goi: ['Bấm “Bước tiếp”. Ba lần đầu chỉ là lấp vào khung trống, chưa đuổi ai.'] },
  { h: 'Ai ít lỗi nhất?', p: 'Cùng một chuỗi, ba thuật toán. Bấm xem kết quả của từng cái.', sim: 'rep', dat: { ref: '7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1', n: 3, alg: 'FIFO', i: 99, adv: false, che: 1, xem: { FIFO: 1 } }, viec: ['Xem đủ kết quả của FIFO, LRU và OPT', s => s.xem.FIFO && s.xem.LRU && s.xem.OPT], goi: ['Bấm nút LRU, rồi bấm nút OPT. Tổng số lỗi hiện ở thanh bên dưới.'] },
  { q: 'Vì sao không máy nào dùng OPT thật?', o: ['Tốn nhiều khung', 'Phải biết trước tương lai', 'Nhiều lỗi trang hơn FIFO'], a: 1, w: 'Nó cần biết trang nào sắp được dùng. Người ta chỉ lấy nó làm mốc để so.' }],
  vo: ['Bit M = 1: trang đang trong RAM. M = 0: trang còn trên đĩa, chạm vào thì thiếu trang (page fault).', 'Xử lý thiếu trang: ngắt → tìm khung trống → đọc trang từ đĩa → sửa bảng trang, M = 1 → chạy lại lệnh.', 'Hết khung thì phải đuổi một trang. Trang đã bị sửa phải ghi ra đĩa trước; chưa sửa thì ghi đè luôn.', 'FIFO đuổi trang vào trước nhất. LRU đuổi trang lâu nhất chưa dùng. OPT đuổi trang lâu nữa mới dùng.'],
  bay: 'Thêm khung chưa chắc bớt lỗi. Với FIFO, chuỗi 1 2 3 4 1 2 5 1 2 3 4 5 có 3 khung ra 9 lỗi, 4 khung lại ra 10 (hiện tượng Belady).' },

/* ===== chương 5 ===== */
{ id: '5-1', t: 'Ba cách vào/ra', hoc: ['Vào/ra là gì?', 'Ba cách vào/ra khác nhau ở chỗ CPU làm gì lúc chờ.', 'In 1000 ký tự thì mỗi cách bị ngắt mấy lần?'], nho: ['ngat', 'nhan', 'thiet-bi'], b: [
  { h: 'Đứng canh, chờ chuông, hay thuê người', phim: 'chuong' },
  { ly: 0 },
  { ly: 1 },
  { h: 'CPU đang làm gì lúc đó?', p: 'Mỗi thanh ngang là thời gian của CPU. Đỏ là đứng hỏi “xong chưa”, xanh là làm việc thật, xám là rảnh để chạy tiến trình khác.', sim: 'io', dat: { n: 4 }, viec: ['Kéo lên hơn 15 ký tự, để ý số lần ngắt', s => s.n > 15], goi: ['Kéo chấm tròn trên thanh “In … ký tự” sang phải.', 'Bằng ngắt thì số lần ngắt bằng số ký tự. DMA thì vẫn chỉ một lần.'] },
  { q: 'In 1000 ký tự bằng DMA thì CPU nhận mấy ngắt báo xong?', o: ['1000', '1', '0'], a: 1, w: 'DMA lo hết từng byte, xong cả khối mới báo một lần.' },
  { q: 'Cách nào làm CPU bận suốt mà không được việc gì?', o: ['Theo chương trình', 'Bằng ngắt', 'Bằng DMA'], a: 0, w: 'CPU cứ hỏi đi hỏi lại “xong chưa” tới khi thiết bị xong.' }],
  vo: ['Vào/ra là trao đổi thông tin giữa bộ nhớ trong hoặc CPU với thiết bị.', 'Theo chương trình: CPU làm hết, hỏi trạng thái liên tục. Đơn giản nhưng CPU bận suốt.', 'Bằng ngắt: CPU gửi một ký tự rồi chạy việc khác. Mỗi ký tự một lần ngắt.', 'Bằng DMA: DMA controller chép cả khối. Chỉ ngắt một lần khi xong.', 'Phần mềm vào/ra cần: độc lập thiết bị, đặt tên đồng nhất, xử lý lỗi, lưu đệm.'],
  bay: 'DMA không phải lúc nào cũng hơn. CPU đằng nào cũng rảnh thì dùng DMA chẳng lợi gì, lại tốn thêm phần cứng.' },
{ id: '5-2', t: 'DMA từng bước', hoc: ['Có DMA thì ai chép dữ liệu vào RAM?', 'Kể lại các bước của DMA.', 'Khi nào không nên dùng DMA?'], nho: ['controller', 'bo-dem', 'ngat'], b: [
  { ly: 0 },
  { h: 'Dữ liệu đi thẳng vào RAM', p: 'Count là số phần còn phải chép. Để ý mỗi vòng nó giảm một.', sim: 'dma', dat: { i: 0 }, viec: ['Đi tới lúc CPU nhận ngắt', s => s.i === 10], goi: ['Bấm “Bước tiếp” tới hết. Bước 2, 3, 4 lặp lại ba vòng vì có ba phần dữ liệu.'] },
  { xep: 'Xếp lại các bước của DMA', day: ['CPU ghi địa chỉ và Count vào DMA controller', 'DMA xin bộ điều khiển đĩa chuyển dữ liệu', 'Dữ liệu từ bộ đệm vào thẳng RAM', 'Bộ điều khiển đĩa báo xong (ACK), Count giảm', 'Count = 0, DMA ngắt CPU'] },
  { q: 'Trong lúc DMA chép dữ liệu, CPU làm gì?', o: ['Chép cùng cho nhanh', 'Chạy tiến trình khác', 'Dừng hẳn'], a: 1, w: 'Đó là toàn bộ lý do DMA tồn tại.' },
  { ly: 1 }],
  vo: ['DMA cho phép chép dữ liệu giữa thiết bị và bộ nhớ mà CPU không phải chép từng byte.', 'Bước 1: CPU ghi địa chỉ, số byte vào DMA controller, và bảo bộ điều khiển đĩa đọc dữ liệu vào bộ đệm.', 'Bước 2 tới 4, lặp lại: DMA xin dữ liệu → dữ liệu vào RAM → báo ACK, tăng địa chỉ, giảm bộ đếm.', 'Bộ đếm về 0 thì DMA controller gửi ngắt cho CPU.', 'Nhược điểm: thêm tiền phần cứng; CPU không có việc khác thì chẳng lợi gì.'],
  bay: 'Dù có DMA hay không, việc đọc từ thiết bị vào bộ đệm vẫn do controller của thiết bị làm. DMA chỉ thay CPU ở quãng từ bộ đệm vào RAM.' },
{ id: '5-3', t: 'Thiết bị và driver', hoc: ['Thiết bị khối và thiết bị ký tự khác nhau ở đâu?', 'Hai cách CPU nói chuyện với thiết bị.', 'printf đi qua những lớp phần mềm nào?'], nho: ['driver', 'loi-goi', 'hex'], b: [
  { ly: 0 },
  { gio: 'Thiết bị khối hay ký tự?', ten: ['Khối', 'Ký tự'], mon: [['Ổ cứng', 0], ['Chuột', 1], ['Máy in', 1], ['Card mạng', 1], ['Ổ SSD', 0]] },
  { ly: 1 },
  { q: 'CPU dùng lệnh IN và OUT để nói chuyện với thiết bị. Đó là cách nào?', o: ['Dùng địa chỉ cổng', 'Ánh xạ vào bộ nhớ'], a: 0, w: 'Cổng có không gian địa chỉ riêng nên phải có lệnh riêng. Ánh xạ vào bộ nhớ thì dùng lệnh bộ nhớ bình thường.' },
  { ly: 2 },
  { xep: 'printf đi qua các lớp nào, từ trên xuống?', dan: 'Bấm lần lượt, bắt đầu từ lớp trên cùng.', day: ['Phần mềm vào/ra của người dùng', 'Phần mềm độc lập thiết bị', 'Trình điều khiển thiết bị (driver)', 'Trình xử lý ngắt', 'Phần cứng'] }],
  vo: ['Thiết bị khối: dữ liệu theo khối có địa chỉ, đọc khối nào cũng được (ổ đĩa). Thiết bị ký tự: dòng ký tự, không có địa chỉ (chuột, máy in, card mạng).', 'Bộ điều khiển thiết bị (controller): phần điện tử, CPU ra lệnh bằng cách ghi vào thanh ghi của nó.', 'Địa chỉ cổng: không gian riêng, dùng lệnh IN, OUT. Ánh xạ bộ nhớ: mỗi thanh ghi có một địa chỉ bộ nhớ, dùng lệnh bình thường.', 'Bốn lớp phần mềm từ trên xuống: người dùng, độc lập thiết bị, driver, xử lý ngắt. Dưới cùng là phần cứng.'],
  bay: 'Card mạng là thiết bị ký tự theo slide, dù nó gửi cả gói dữ liệu.' },
{ id: '5-3b', t: 'Màn hình', hoc: ['Màn hình lấy hình từ đâu ra?', 'Ô ở dòng r, cột c ứng với byte nào?', 'Mỗi điểm sáng tốn mấy byte?'], nho: ['byte', 'ascii', 'ngan-nho'], b: [
  { ly: 0 },
  { mau: 0 },
  { h: 'Mỗi ô là 2 byte', p: 'Đổi dòng và cột, xem ô vàng nhảy tới đâu và dùng byte nào.', sim: 'txt', dat: { r: 1, c: 4 }, viec: ['Tìm ô dùng byte 3998 và 3999', s => s.r === 25 && s.c === 80], goi: ['Cả màn hình có 2000 ô, mỗi ô 2 byte, tức 4000 byte đánh số từ 0 tới 3999.', 'Byte 3998, 3999 là hai byte cuối cùng, nên là ô cuối cùng: dòng 25, cột 80.'] },
  { q: 'Chế độ 256 màu, màn hình 320 × 200 điểm sáng cần bao nhiêu byte?', o: ['64 000', '128 000', '192 000'], a: 0, w: '320 × 200 = 64 000 điểm, mỗi điểm 1 byte. Chế độ 16 triệu màu mới nhân 3.' }],
  vo: ['Vỉ mạch màn hình gồm bộ nhớ hiển thị (chứa thứ sẽ hiện) và mạch điều khiển (đọc ra để vẽ).', 'Chế độ văn bản: 80 cột × 25 dòng = 2000 ô, mỗi ô 2 byte: byte thấp là mã ASCII, byte cao là màu.', 'Byte đầu của ô = ((dòng − 1) × 80 + (cột − 1)) × 2.', 'Đồ hoạ 256 màu: 1 byte mỗi điểm sáng. 16 triệu màu: 3 byte (R, G, B).'],
  bay: 'Dòng và cột đếm từ 1, còn byte đếm từ 0. Vì vậy mới có hai chỗ trừ 1 trong công thức.' },
{ id: '5-4', t: 'Cánh tay đĩa', hoc: ['Track, cylinder, sector là gì?', 'Tính quãng đường đầu đọc theo FCFS, SSF, thang máy.', 'Ba công đoạn định dạng đĩa.'], nho: ['o-dia', 'fcfs', 'dieu-do'], b: [
  { ly: 0 },
  { cap: 'Phần nào của đĩa?', doi: [['Track', 'Một vòng tròn trên mặt đĩa'], ['Sector', 'Một khúc nhỏ của vòng tròn đó'], ['Cylinder', 'Các vòng tròn cùng vị trí trên mọi mặt đĩa'], ['Head', 'Đầu đọc, tức là mặt đĩa nào']] },
  { ly: 1 },
  { mau: 0 },
  { h: 'Xem đầu đọc chạy', p: 'Vẫn đề vừa giải. FCFS chạy đúng theo thứ tự gọi nên cứ đi tới đi lui.', sim: 'disk', dat: { k: 0, h: 11, r: '1 36 16 34 9 12', ms: 1, max: 49, alg: 'FCFS', tie: 'first', i: 0, adv: false, che: 1, xem: {} }, viec: ['Bấm “Chạy từ đầu” và xem tới hết', s => s.alg === 'FCFS' && s.tot === 111], goi: ['Bấm nút đỏ “Chạy từ đầu”, đừng đổi thuật toán, chờ tới khi chạy hết.'] },
  { h: 'Còn cách nào ngắn hơn nữa?', p: 'FCFS đi 111, SSF đi 61, thang máy hướng UP đi 60. Thang máy còn một hướng chưa thử.', sim: 'disk', dat: { k: 0, h: 11, r: '1 36 16 34 9 12', ms: 1, max: 49, alg: 'UP', tie: 'first', i: 99, adv: false, che: 1, xem: { FCFS: 1, SSF: 1, UP: 1 } }, viec: ['Tìm cách đi ít hơn 60 cylinder', s => s.tot > 0 && s.tot < 60], goi: ['Bấm “Thang máy DOWN”: đi xuống phía số nhỏ trước.', 'Đi 11 → 9 → 1 rồi mới quay lên tới 36: tổng 10 + 35 = 45.'] },
  { q: 'Thuật toán nào dễ bỏ quên yêu cầu ở xa?', o: ['SSF', 'FCFS', 'Thang máy'], a: 0, w: 'Yêu cầu gần cứ đến liên tục thì đầu đọc quanh quẩn một chỗ, chỗ xa chờ mãi. Người ta gọi là bị bỏ đói.' },
  { q: 'Đi hết 56 cylinder, mỗi cylinder mất 8 ms. Đáp số?', o: ['56', '448 ms', '7 ms'], a: 1, w: '56 × 8 = 448 ms. Đề đã cho ms thì đừng dừng ở số cylinder.' },
  { ly: 2 }],
  vo: ['Track: vòng tròn trên mặt đĩa. Sector: khúc của track, thường 512 byte. Cylinder: các track cùng vị trí trên mọi mặt đĩa.', 'Thời gian đọc = tìm kiếm + trễ quay + truyền dữ liệu. Tìm kiếm quan trọng nhất.', 'FCFS: theo thứ tự đến. SSF: chỗ gần nhất trước. Thang máy: đi hết một hướng (UP hoặc DOWN) rồi mới quay đầu.', 'Tổng quãng đường = cộng trị tuyệt đối của từng quãng. Đề cho ms/cylinder thì nhân thêm.', 'Định dạng đĩa: format cấp thấp (track, sector) → phân khu (MBR, bảng phân khu) → format cấp cao (hệ thống file).'],
  bay: 'SSF có lúc hai chỗ cách đều nhau. Ví dụ đầu đọc ở 36, yêu cầu ở 33 và 39: chọn đi đâu trước cũng được, nhưng phải ghi rõ mày chọn thế nào.' },

/* ===== chương 6 ===== */
{ id: '6-1', t: 'File là gì', hoc: ['Vì sao phải có file?', 'File có những kiểu nào, đọc kiểu gì?', 'Kể thuộc tính và thao tác với file.'], nho: ['ram', 'o-dia', 'tien-trinh'], b: [
  { ly: 0 },
  { ly: 1 },
  { gio: 'Truy cập tuần tự hay trực tiếp?', ten: ['Tuần tự', 'Trực tiếp'], mon: [['Tua băng cát-xét', 0], ['Kéo phim tới phút 45', 1], ['Nhảy thẳng tới khối số 7', 1], ['Đọc từ đầu tới cuối', 0]] },
  { ly: 2 },
  { q: 'Cái nào KHÔNG phải thuộc tính của file?', o: ['Kích thước', 'Thời gian sửa cuối', 'Nội dung bên trong'], a: 2, w: 'Thuộc tính là thông tin về file: tên, cỡ, ngày giờ, ai được đọc. Nội dung là dữ liệu của file.' }],
  vo: ['File: tập hợp thông tin có quan hệ với nhau, ghi trên bộ nhớ ngoài. Tiến trình kết thúc thì file vẫn còn.', 'Hệ thống file: phần của hệ điều hành quản lý file, gồm các file và cấu trúc thư mục.', 'Ba cấu trúc: chuỗi byte, chuỗi bản ghi dài cố định, cây bản ghi.', 'Bốn kiểu: thông thường, thư mục, đặc biệt ký tự, đặc biệt khối.', 'Hai cách truy cập: tuần tự (từ đầu) và trực tiếp (khối bất kỳ).', 'Thuộc tính: tên, định danh, kiểu, vị trí, kích thước, bảo vệ, thời gian.'] },
{ id: '6-1b', t: 'Thư mục và đường dẫn', hoc: ['Thư mục thật ra chứa gì?', 'i-node là gì?', 'Đường dẫn tuyệt đối khác tương đối ở đâu?'], nho: ['file', 'ht-file'], b: [
  { h: 'Cuốn sổ và những cái thùng', phim: 'so-kho' },
  { ly: 0 },
  { q: 'Chuyển file 50 GB sang thư mục khác trên cùng một ổ, xong trong nháy mắt. Vì sao?', o: ['Ổ đĩa quá nhanh', 'Chỉ sửa sổ, dữ liệu nằm yên', 'File được nén lại'], a: 1, w: 'Chỉ dòng ghi trong thư mục đổi chỗ. Chuyển sang ổ khác thì phải chép thật nên mới lâu.' },
  { gio: 'Kiểu UNIX: thông tin này ghi ở đâu?', ten: ['Dòng thư mục', 'i-node'], mon: [['Tên file', 0], ['Kích thước', 1], ['Quyền truy cập', 1], ['Số i-node', 0], ['Địa chỉ các khối', 1]] },
  { q: 'Đang đứng ở /home. Muốn chỉ tới /home/trong/bai1.cpp bằng đường dẫn tương đối thì viết gì?', o: ['/trong/bai1.cpp', 'trong/bai1.cpp', '/home/trong/bai1.cpp'], a: 1, w: 'Tương đối thì không có dấu / ở đầu, đi tiếp từ chỗ đang đứng. Câu cuối là đường dẫn tuyệt đối.' }],
  vo: ['Thư mục gồm các khoản mục (entry), mỗi dòng ứng với một file. Thư mục không chứa dữ liệu của file.', 'Kiểu MS-DOS: dòng thư mục ghi toàn bộ thuộc tính. Kiểu UNIX: chỉ ghi tên và số i-node.', 'i-node: phiếu của một file, ghi thuộc tính và địa chỉ các khối. Không ghi tên file.', 'Đường dẫn tuyệt đối đi từ gốc, bắt đầu bằng /. Tương đối đi từ thư mục đang đứng.'],
  bay: 'Slide 21 ghi thuộc tính của EXT2/EXT3 “lưu cùng dữ liệu của file”, slide 47 ghi “lưu trong i-node”. Trả lời theo slide 47: trong i-node.' },
{ id: '6-2', t: 'Bốn cách tìm khối', hoc: ['Khối là gì, vì sao file 1 byte chiếm 4 KB?', 'Bốn cách nhớ file nằm ở khối nào.', 'So sánh FAT với i-node.'], nho: ['sector', 'inode', 'con-tro'], b: [
  { ly: 0 },
  { q: 'Mỗi khối 4 KB. File 10 KB chiếm mấy khối?', o: ['2', '2 rưỡi', '3'], a: 2, w: 'Hai khối mới được 8 KB, còn 2 KB phải lấy thêm một khối nguyên. Khối thứ ba thừa 2 KB.' },
  { ly: 1 },
  { h: 'Tìm khối thứ 5 của một file', p: 'File jeep có năm khối. Mỗi ô đỏ là một lượt phải đọc đĩa. Danh sách liên kết phải lần từng khối một.', sim: 'alloc', dat: { f: 'jeep', m: 'll', k: 5 }, viec: ['Đổi sang cách chỉ cần 1 lượt đọc đĩa', s => s.m !== 'll'], goi: ['Bấm một trong ba nút còn lại: Liên tục, FAT hoặc i-node. Đếm số ô đỏ.'] },
  { cap: 'Thư mục cần ghi gì để tìm ra file?', doi: [['Liên tục', 'Khối đầu và độ dài'], ['Danh sách liên kết', 'Khối đầu và khối cuối'], ['i-node', 'Số i-node']] },
  { ly: 2 },
  { q: 'Vì sao i-node đỡ tốn RAM hơn FAT?', o: ['Chỉ nạp i-node của file đang mở', 'i-node nhỏ hơn 1 byte', 'i-node không lưu địa chỉ'], a: 0, w: 'FAT phải giữ một mục cho mọi khối của đĩa, dù chẳng file nào mở.' }],
  vo: ['Khối (block): nhóm nhiều sector, đơn vị nhỏ nhất để cấp phát đĩa. File 1 byte vẫn chiếm trọn một khối.', 'Liên tục: các khối liền nhau. Đọc nhanh, nhưng phân mảnh ngoài và phải biết trước cỡ file.', 'Danh sách liên kết: mỗi khối chỉ tới khối sau. Không phân mảnh ngoài, nhưng muốn đọc khối thứ k phải đọc k lần.', 'FAT: gom con trỏ vào một bảng luôn nằm trong RAM.', 'i-node: mỗi file một phiếu ghi địa chỉ các khối, chỉ vào RAM khi file mở.'],
  bay: 'Đơn vị cấp phát là block, không phải sector. Một block gồm một hoặc nhiều sector.' },
{ id: '6-3', t: 'FAT và UNIX V7', hoc: ['Số 12, 16, 32 trong FAT nghĩa là gì?', 'Tính cỡ phân khu lớn nhất.', 'Dòng thư mục của UNIX V7 gồm những gì?'], nho: ['fat', 'bit', 'phan-khu'], b: [
  { ly: 0 },
  { mau: 0 },
  { q: 'FAT-16, khối 8 KB. Phân khu tối đa bao nhiêu?', o: ['128 MB', '512 MB', '2 GB'], a: 1, w: '2 mũ 16 là 65 536 khối, nhân 8 KB được 524 288 KB, tức 512 MB.' },
  { q: 'USB còn trống 20 GB mà báo “file quá lớn” khi chép phim 5 GB. Vì sao?', o: ['FAT32 giới hạn một file dưới 4 GB', 'USB sắp hỏng', 'Hết i-node'], a: 0, w: 'FAT32 ghi cỡ file bằng 32 bit, đếm được tới 4 GB là hết. Format lại thành exFAT là chép được (nhớ là format sẽ xoá sạch USB).' },
  { ly: 1 },
  { q: 'Dòng thư mục của UNIX V7 dài 16 byte. Gồm những gì?', o: ['2 byte số i-node và 14 byte tên', '8 byte tên và 8 byte cỡ file', 'Toàn bộ thuộc tính'], a: 0, w: 'Mọi thứ khác nằm trong i-node. Vì chỉ có 14 byte nên tên file tối đa 14 ký tự.' }],
  vo: ['Con số sau FAT là số bit để đánh số khối. FAT-32 chỉ dùng thật 28 bit.', 'Phân khu tối đa = 2 mũ số bit × cỡ khối. FAT-12 với khối 4 KB: 4096 × 4 KB = 16 MB.', 'UNIX V7: cây thư mục từ gốc, thêm liên kết thì thành đồ thị có hướng không chu trình.', 'Mỗi dòng thư mục UNIX V7 dài 16 byte: 2 byte số i-node, 14 byte tên.'],
  bay: 'Phân khu FAT-32 bị chặn ở 2 TB, dù phép nhân ra to hơn.' },

/* ===== chương 7 ===== */
{ id: '7-1', t: 'Quyền đọc, ghi, chạy', hoc: ['root, user, nhóm, sudo là gì?', '755 và 640 nghĩa là gì?', 'SUID, Sticky Bit, ACL dùng khi nào?'], nho: ['file', 'nhi-phan'], b: [
  { h: 'Ba người, ba chùm chìa', phim: 'chia-khoa' },
  { ly: 0 },
  { ly: 1 },
  { mau: 0 },
  { h: 'Bật từng công tắc', p: 'Đọc 4, ghi 2, chạy 1. Mỗi hàng cộng lại ra một chữ số.', sim: 'chmod', dat: { m: 0, an: 1 }, viec: ['Chủ được đọc và ghi, nhóm chỉ đọc, người ngoài không được gì', s => (s.m & 511) === 0o640], goi: ['Hàng “Chủ”: bật Đọc và Ghi, cộng lại được 6.', 'Hàng “Nhóm”: chỉ bật Đọc, được 4. Hàng “Người ngoài” để nguyên, được 0. Vậy là 640.'] },
  { q: 'chmod 755 cho người ngoài làm gì?', o: ['Đọc và chạy', 'Đọc và ghi', 'Không gì cả'], a: 0, w: 'Số cuối cùng dành cho người ngoài: 5 = 4 + 1, tức đọc và chạy.' },
  { ly: 2 },
  { q: 'Alice cần quyền riêng trên một file, mà Alice không phải chủ, cũng không thuộc nhóm. Dùng gì?', o: ['setfacl', 'chmod 777', 'Sticky Bit'], a: 0, w: 'Quyền rwx chỉ có một chủ và một nhóm. ACL thêm được từng người. Còn 777 là mở toang cho tất cả.' }],
  vo: ['root có UID 0, toàn quyền. User thường có UID từ 1000. sudo: chạy một lệnh với quyền root.', '/etc/passwd: thông tin user. /etc/shadow: mật khẩu đã băm. /etc/group: nhóm.', 'r = 4, w = 2, x = 1. Ba chữ số theo thứ tự: chủ, nhóm, người ngoài. 755 = rwxr-xr-x.', 'chmod đổi quyền. chown đổi chủ và nhóm.', 'SUID: chạy với quyền của chủ file. Sticky Bit: chỉ chủ mới xoá được file của mình. ACL: cấp quyền cho từng người.'],
  bay: 'Quyền x trên thư mục là được đi vào (cd), không phải “chạy” thư mục.' },
{ id: '7-2', t: 'Gõ lệnh Linux', hoc: ['Nhân, shell, distro khác nhau ở đâu?', 'Tạo, chép, tìm file bằng lệnh.', 'Bật một dịch vụ và mở tường lửa mà không tự nhốt mình.'], nho: ['nhan', 'root', 'duong-dan'], b: [
  { ly: 0 },
  { q: 'Trong lệnh ls -la /var/log, phần nào là đối số?', o: ['ls', '-la', '/var/log'], a: 2, w: 'ls là lệnh, -la là tuỳ chọn (có dấu gạch), /var/log là đối số: thứ mà lệnh làm việc với nó.' },
  { ly: 1 },
  { h: 'Mày vừa nhận một máy chủ', p: 'Gõ lệnh vào khung đen rồi bấm Enter. Đây là máy giả lập, gõ sai không hỏng gì. Bí thì bấm Gợi ý ở từng việc để xem lệnh và ý nghĩa.', sim: 'term', viec: ['Làm xong ít nhất 3 việc trong danh sách', () => Lab.QS.filter(q => q[1](Lab.S.term)).length >= 3], goi: ['Bấm nút “Gợi ý” cạnh việc đầu tiên, gõ y như dòng lệnh hiện ra rồi bấm Enter.', 'Gõ help để xem các lệnh máy này hiểu. Báo “Permission denied” thì thử thêm sudo vào đầu lệnh.'] },
  { ly: 2 },
  { xep: 'Bật tường lửa trên máy chủ ở xa. Thứ tự nào không tự nhốt mình?', day: ['Đăng nhập vào máy qua SSH (cổng 22)', 'Mở cổng 22 và 80: sudo ufw allow …', 'Bật tường lửa: sudo ufw enable', 'Xem lại: sudo ufw status'] },
  { q: 'Muốn nginx tự chạy sau mỗi lần khởi động lại máy thì dùng lệnh nào?', o: ['systemctl start nginx', 'systemctl status nginx', 'systemctl enable nginx'], a: 2, w: 'start chỉ chạy lần này. enable mới hẹn cho các lần sau.' }],
  vo: ['Nhân điều khiển phần cứng. Shell nhận lệnh mày gõ. Distro là nhân đóng gói kèm phần mềm.', 'Cú pháp: lệnh -tuỳ_chọn đối_số. Dấu nhắc $ là user thường, # là root.', 'pwd, cd, ls: đi lại. mkdir, touch, cp, mv, rm: tạo, chép, chuyển, xoá. cat, tail, grep, find: xem và tìm.', '/etc: cấu hình. /var: log và dữ liệu thay đổi. /home: đồ của người dùng.', 'systemctl start: chạy ngay. systemctl enable: tự chạy khi khởi động máy.', 'Mở cổng 22 (SSH) trước, bật tường lửa sau.'],
  bay: 'Slide 23 viết <code>ufw enable</code> trước <code>allow 22</code>. Làm y vậy trên máy ở xa là mất kết nối.' },
{ id: '7-3', t: 'Xem máy đang làm gì', hoc: ['Tìm và tắt một chương trình bị treo.', 'Xem RAM, ổ đĩa còn bao nhiêu.', 'Gắn thêm một ổ đĩa vào máy.'], nho: ['pid', 'swap', 'phan-khu'], b: [
  { ly: 0 },
  { q: 'Một chương trình bị treo. Nên thử gì trước?', o: ['kill PID', 'kill -9 PID', 'Rút điện'], a: 0, w: 'kill gửi tín hiệu 15, cho nó cơ hội lưu dữ liệu rồi thoát. Không được mới dùng -9.' },
  { ly: 1 },
  { xep: 'Lắp thêm một ổ đĩa mới. Xếp đúng thứ tự.', day: ['Xem máy đã nhận ổ chưa: lsblk', 'Tạo hệ thống file: mkfs.ext4 /dev/sdb1', 'Gắn vào thư mục: mount /dev/sdb1 /data', 'Ghi vào /etc/fstab để lần sau tự gắn'] },
  { ly: 2 },
  { cap: 'Muốn biết cái này thì gõ gì?', doi: [['ps aux', 'Các tiến trình đang chạy'], ['free -h', 'RAM và swap còn bao nhiêu'], ['df -h', 'Phân vùng còn trống bao nhiêu'], ['ss -tulpn', 'Cổng mạng nào đang mở']] }],
  vo: ['ps aux, top: xem tiến trình. kill PID: nhờ thoát (tín hiệu 15). kill -9 PID: diệt ngay.', 'free -h: RAM và swap. uptime: tải CPU trong 1, 5, 15 phút.', 'lsblk, df -h: phân vùng và chỗ trống. du -sh: cỡ một thư mục.', 'Lắp ổ mới: mkfs.ext4 (tạo hệ thống file, xoá sạch dữ liệu cũ) → mount (gắn vào thư mục) → /etc/fstab (tự gắn khi khởi động).', 'ip addr: địa chỉ IP. ping: thử kết nối. ss -tulpn: cổng đang mở.', 'Symlink (ln -s) là file riêng chứa đường dẫn tới file khác.'],
  bay: 'Trên Ubuntu dịch vụ SSH tên là <code>ssh</code>, nên gõ <code>journalctl -u ssh</code> chắc ăn hơn <code>-u sshd</code> như trong slide.' }
];

// Trong phim, cái gì là cái gì
const VAI = {
  'cong-thuc': [['Tờ công thức', 'Chương trình: một file nằm trên ổ đĩa'], ['Mỗi nồi đang nấu', 'Một tiến trình, nằm trong RAM'], ['“Bước 7”, “bước 3”', 'Con trỏ lệnh: đang làm tới đâu']],
  'trang-thai': [['P1, P2, P3', 'Ba tiến trình'], ['Cái bếp', 'CPU: mỗi lúc một món'], ['Thiếu hành, chờ hành', 'Chờ vào/ra: đọc đĩa, gõ phím']],
  'dao-thot': [['A và B', 'Hai tiến trình'], ['Dao, thớt', 'Hai tài nguyên, mỗi thứ một chiếc'], ['Đứng chờ mãi', 'Bế tắc']],
  'ghe-trong': [['Dãy ghế', 'RAM'], ['Nhóm khách', 'Tiến trình, phải ngồi liền một chỗ'], ['Dồn bàn', 'Dồn bộ nhớ']],
  'phan-trang': [['Hàng ô có chữ', 'Chương trình, cắt thành các trang'], ['Dãy ô đánh số', 'RAM, cắt thành các khung'], ['Cuốn sổ nhỏ', 'Bảng trang']],
  chuong: [['Người phục vụ', 'CPU'], ['Máy in bill', 'Thiết bị vào/ra, rất chậm'], ['Tiếng chuông', 'Ngắt'], ['Người phụ việc', 'DMA controller']],
  'so-kho': [['Cuốn sổ', 'Thư mục'], ['Mỗi dòng ghi', 'Một khoản mục: tên file và chỗ tìm'], ['Cái thùng', 'Khối dữ liệu trên đĩa']],
  'chia-khoa': [['Ba người', 'Chủ, nhóm, người ngoài'], ['Ba chìa', 'Đọc, ghi, chạy'], ['Cánh cửa', 'File hoặc thư mục']]
};

// Bài ôn cuối chương: [câu, lựa chọn, đáp án, vì sao, mục cần đọc lại]. Trộn thêm vài câu chương trước.
const ON = {
  1: [['Thứ nào mất hết dữ liệu khi tắt máy?', ['RAM', 'Ổ đĩa', 'USB'], 0, 'RAM cần điện để giữ dữ liệu. Ổ đĩa và USB thì không.', '1-1.0'], ['CPU lấy lệnh để chạy từ đâu?', ['Thẳng từ ổ đĩa', 'Từ RAM', 'Từ bàn phím'], 1, 'Vì vậy chương trình phải được chép từ ổ đĩa vào RAM trước.', '1-1.2'], ['Lời gọi hệ thống dùng để làm gì?', ['Chương trình nhờ nhân làm hộ', 'Gọi điện cho kỹ thuật viên', 'Khởi động lại máy'], 0, 'Chương trình không được tự đụng vào phần cứng nên phải nhờ.', '1-2.2'], ['12 bit đánh số được bao nhiêu khối?', ['12', '1024', '4096'], 2, '2¹² = 4096.', '1-3.0'], ['Mỗi trang 100 ngăn. Ngăn 235 nằm ở trang nào, vị trí nào?', ['Trang 2, vị trí 35', 'Trang 3, vị trí 35', 'Trang 2, vị trí 135'], 0, '235 chia 100 được thương 2, dư 35. Đây chính là phép tính của bài phân trang ở chương 4.', '1-3.1']],
  2: [['Hai luồng cùng tiến trình KHÔNG dùng chung gì?', ['Heap', 'File đang mở', 'Ngăn xếp'], 2, 'Mỗi luồng gọi hàm riêng nên cần ngăn xếp riêng.', '2-3.1'], ['Tiến trình nào đang nằm trong hàng đợi thiết bị?', ['Đang chờ đọc đĩa', 'Đang chờ CPU', 'Đang chạy'], 0, 'Chờ CPU thì nằm ở hàng sẵn sàng.', '2-2b.1'], ['Thời gian đáp ứng tính tới lúc nào?', ['Tiến trình kết thúc', 'Có phản hồi đầu tiên', 'Vào RAM'], 1, 'Tính tới lúc xong thì gọi là thời gian hoàn thành.', '2-4b.1'], ['Biến khai báo ngoài mọi hàm thì nằm ở đâu?', ['Ngăn xếp', 'Vùng dữ liệu', 'Heap'], 1, 'Đó là biến toàn cục. Khai báo trong hàm mới nằm ở ngăn xếp.', '2-1.1'], ['P đến lúc 4, dùng CPU 3, kết thúc lúc 12. Thời gian chờ?', ['8', '5', '9'], 1, 'Lưu lại 12 − 4 = 8. Trừ 3 đơn vị chạy thật, còn 5.', '2-5.2'], ['Hai thuật toán nào độc quyền?', ['RR và SRTN', 'FCFS và SJF', 'FCFS và RR'], 1, 'FCFS và SJF đã cho lên CPU là chạy tới xong.', '2-5.2']],
  3: [['Thiếu một trong bốn điều kiện thì sao?', ['Vẫn có thể bế tắc', 'Không bế tắc được nữa', 'Máy tắt'], 1, 'Bế tắc cần đủ cả bốn điều kiện cùng lúc.', '3-1.1'], ['Trong sơ đồ có D → Y và Y → C. Nói gì mới đúng?', ['C đang giữ Y, D đang xin Y', 'D đang giữ Y, C đang xin Y'], 0, 'Y → C là Y nằm trong tay C. D → Y là D đứng chờ Y.', '3-2.0'], ['Đưa tiến trình về lúc trước khi nó giành tài nguyên là biện pháp nào?', ['Quay trở lại', 'Đà điểu', 'Giải phóng tài nguyên'], 0, 'Cái giá là mất việc đã làm từ lúc đó.', '3-4.1'], ['A giữ R và xin S. B giữ S và xin R. Kết luận?', ['A và B bế tắc', 'Chỉ A bế tắc', 'Không ai bế tắc'], 0, 'A → S → B → R → A là vòng khép kín.', '3-2.0'], ['Luật “ai cũng nhấc đũa số nhỏ trước” phá điều kiện nào?', ['Giữ và chờ', 'Chờ đợi vòng tròn'], 1, 'Vẫn giữ và chờ, nhưng không khép thành vòng được.', '3-3.1']],
  4: [['Khối nào đổi địa chỉ logic sang vật lý?', ['MMU', 'DMA', 'PCB'], 0, 'MMU nằm giữa CPU và RAM. DMA chép dữ liệu hộ CPU, PCB là hồ sơ tiến trình.', '4-1.1'], ['Trang có 1024 ngăn, trang 2 ở khung 5. Địa chỉ logic 2100 thành?', ['5172', '7220', '2100'], 0, '2100 = 2 × 1024 + 52, vậy 5 × 1024 + 52 = 5172.', '4-2.1'], ['Bit M = 0 nghĩa là gì?', ['Trang đang ở trên đĩa', 'Trang đã bị sửa', 'Trang bị cấm'], 0, 'Chạm vào là thiếu trang, phải đọc từ đĩa vào.', '4-4.0'], ['Tổng trống 30 MB mà không cấp được 12 MB. Bệnh gì?', ['Phân mảnh trong', 'Phân mảnh ngoài'], 1, 'Chỗ trống đủ nhưng vụn. Chữa bằng dồn bộ nhớ, hoặc dùng phân trang.', '4-1b.1'], ['Kết hợp đoạn và trang: cột Address của bảng đoạn chỉ tới đâu?', ['Bảng trang của đoạn đó', 'Khung đầu tiên', 'Đĩa'], 0, 'Mỗi đoạn có bảng trang riêng.', '4-3.2']],
  5: [['Vào/ra theo chương trình phí ở chỗ nào?', ['CPU lặp hỏi trạng thái', 'Tốn RAM', 'Phải mua thêm phần cứng'], 0, 'CPU bận mà không làm được việc gì.', '5-1.1'], ['Phần nào quan trọng nhất khi đọc một khối đĩa?', ['Di chuyển cánh tay', 'Truyền dữ liệu', 'Kiểm tra lỗi'], 0, 'Vì vậy mới cần lập lịch cánh tay đĩa.', '5-4.1'], ['Đầu đọc ở 20, thang máy hướng DOWN, yêu cầu 25, 10, 5. Đi tổng cộng bao nhiêu?', ['35', '20', '45'], 0, '20 → 10 → 5 là 15, rồi 5 → 25 là 20, tổng 35.', '5-4.1'], ['Format cấp thấp làm gì?', ['Tạo track và sector', 'Tạo thư mục gốc', 'Chia phân khu'], 0, 'Tạo hệ thống file là format cấp cao.', '5-4.2'], ['Không có DMA thì ai chép dữ liệu từ bộ đệm vào RAM?', ['CPU', 'Ổ đĩa', 'Màn hình'], 0, 'Nên CPU bận. Có DMA thì DMA controller chép thay.', '5-2.0']],
  6: [['File B nằm ở khối 6 → 3 → 11 → 14. Trong bảng FAT, mục số 3 ghi gì?', ['6', '11', '14'], 1, 'Mỗi mục ghi số của khối tiếp theo. Sau khối 3 là khối 11.', '6-2.1'], ['Cấp phát liên tục mắc bệnh gì?', ['Phân mảnh ngoài', 'Đọc chậm', 'Tốn RAM'], 0, 'Và phải biết trước cỡ file.', '6-2.2'], ['Đang ở /usr, ast/mailbox là gì?', ['Đường dẫn tuyệt đối', 'Đường dẫn tương đối', 'Một i-node'], 1, 'Không bắt đầu bằng dấu / nên là tương đối. Đầy đủ là /usr/ast/mailbox.', '6-1b.0'], ['Sector 0 của đĩa chứa gì?', ['MBR và bảng phân khu', 'Thư mục gốc', 'File đầu tiên'], 0, 'Máy đọc nó đầu tiên khi khởi động.', '6-2.0'], ['Tên file trong UNIX nằm ở đâu?', ['Trong i-node', 'Trong dòng thư mục'], 1, 'i-node ghi mọi thứ trừ tên. Nhờ vậy một file có được nhiều tên.', '6-1b.0']],
  7: [['chmod 640 nghĩa là gì?', ['Chủ đọc ghi, nhóm đọc, ngoài không', 'Ai cũng đọc được', 'Chủ chạy, nhóm ghi'], 0, '6 = 4 + 2, 4 là đọc, 0 là không.', '7-1.1'], ['Mật khẩu đã băm nằm ở đâu?', ['/etc/passwd', '/etc/shadow', '/home'], 1, 'passwd chỉ chứa thông tin user.', '7-1.0'], ['root có UID bao nhiêu?', ['0', '1', '1000'], 0, 'Người dùng thường bắt đầu từ 1000.', '7-1.0'], ['Sticky Bit trên /tmp để làm gì?', ['Chỉ chủ mới xoá được file của mình', 'Cấm ghi', 'Chạy bằng quyền root'], 0, 'Chạy bằng quyền của chủ file là SUID.', '7-1.2'], ['Lệnh nào lọc ra các dòng có chữ error trong một file log?', ['find', 'grep', 'tail'], 1, 'find tìm file theo tên, tail xem đuôi file, grep lọc dòng theo chữ.', '7-2.1']]
};

const LABS = [
  [0, [['boot', 'Một cú bấm đúp', 'Tám bước từ lúc bấm icon tới lúc thoát game']]],
  [2, [['mem', 'Biến nằm ngăn nào', 'Bấm dòng code, xem vùng nhớ'], ['state', 'Năm trạng thái', 'Tự điều hành ba tiến trình'], ['thread', 'Luồng', 'Cái gì chung, cái gì riêng'], ['cpu', 'Lập lịch CPU', 'FCFS, RR, SJF, SRTN trên đề của slide']]],
  [3, [['coff', 'Bốn điều kiện', 'Phá từng cái, xem ai thoát'], ['rag', 'Vòng kín', 'Giải thuật 5 bước ở slide 21'], ['phil', 'Năm triết gia', 'Ba luật chơi khác nhau']]],
  [4, [['fix', 'Chương cố định', 'Phân mảnh trong'], ['fit', 'Chương động', 'First, best, worst fit'], ['page', 'Phân trang', 'Đổi địa chỉ từng bước'], ['seg', 'Phân đoạn', 'Bảng ở slide 52'], ['rep', 'Thay trang', 'FIFO, LRU, OPT']]],
  [5, [['io', 'Ba cách vào/ra', 'Hỏi liên tục, ngắt, DMA'], ['dma', 'DMA', 'Từng bước tới Count = 0'], ['txt', 'Ô màn hình', 'Ô nào ứng với byte nào'], ['disk', 'Cánh tay đĩa', 'FCFS, SSF, thang máy, SCAN']]],
  [6, [['alloc', 'Cấp phát file', 'Bốn cách tìm khối thứ k']]],
  [7, [['chmod', 'Tính quyền', 'Bật tắt rwx ra số'], ['term', 'Terminal giả lập', 'Chín việc của một ca trực']]]
];

const VID = [
  [2, 'gq6g31usk0k', 'CPU Scheduling Explained', 'Under the Terminal, tiếng Anh'], [2, 'THqcAa1bbFU', 'Process Scheduling', 'Hoạt hình về các hàng đợi'], [2, 'zFnrUVqtiOY', 'Preemption vs Non-Preemption', 'Gate Smashers, giảng để đi thi'],
  [3, 'rWFH6PLOIEI', 'Deadlock concept', 'Gate Smashers, bốn điều kiện'], [3, 'aGkotuSPX_E', 'Dining Philosophers: 3 ways to stop deadlock', 'Dùng cho module 3'],
  [4, 'A9WLYbE0p-I', 'But, what is Virtual Memory?', 'Tech With Nikola, tiếng Anh'], [4, 'qqzG1dDVZwU', 'Hệ điều hành PTIT: OPT, FIFO, LRU', 'Tiếng Việt, giải tay từng thuật toán'],
  [5, 'wtdnatmVdIg', 'How do Hard Disk Drives work?', 'Branch Education, hoạt hình 3D'], [6, '6KjMlm8hhFA', 'Linux inodes explained', 'Chuyện gì xảy ra khi gõ ls -l'], [6, '9AROttJ39TQ', 'Inode table, hardlink, softlink', 'Nối chương 6 với lệnh ln'],
  [7, 'PmgRzXnK6c8', 'Phân quyền CHMOD trong Linux', 'Tiếng Việt'], [7, '-xXdHWIeftU', 'Linux File Permissions Explained', 'Tiếng Anh']
];

const CAP = [
  ['Chương trình: tĩnh, nằm trong file, không có tài nguyên', 'Tiến trình: động, được cấp bộ nhớ và CPU'],
  ['Sẵn sàng: đủ mọi thứ, chỉ thiếu CPU', 'Chờ đợi: còn chờ một sự kiện, có CPU cũng chưa chạy được'],
  ['Tài nguyên găng: thứ mỗi lúc chỉ một đứa dùng được', 'Đoạn găng: đoạn code có dùng thứ đó'],
  ['SJF: đã được CPU thì chạy một mạch tới xong', 'SRTN: bị chen ngang nếu có đứa ngắn hơn phần còn lại'],
  ['Phòng tránh: cẩn thận từng lần cấp tài nguyên', 'Ngăn chặn: xoá hẳn một trong bốn điều kiện'],
  ['Phân mảnh trong: phí bên trong phần đã cấp', 'Phân mảnh ngoài: vùng trống bị vụn'],
  ['Trang: cỡ bằng nhau, chia máy móc', 'Đoạn: cỡ khác nhau, chia theo ý nghĩa'],
  ['Vào/ra bằng ngắt: mỗi ký tự một lần ngắt', 'DMA: ngắt một lần khi xong cả khối'],
  ['Địa chỉ cổng: không gian riêng, dùng lệnh IN và OUT', 'Ánh xạ bộ nhớ: dùng lệnh truy cập bộ nhớ bình thường'],
  ['Sector: đơn vị của phần cứng đĩa', 'Block: đơn vị cấp phát của hệ thống file'],
  ['Format cấp thấp: tạo track và sector', 'Format cấp cao: tạo cấu trúc quản lý file'],
  ['FAT: bảng con trỏ của cả đĩa, luôn trong RAM', 'i-node: danh sách khối của một file, vào RAM khi mở']
];
if (typeof module !== 'undefined') module.exports = { CH, CHUONG, BAI, VAI, ON, LABS, VID, CAP };
