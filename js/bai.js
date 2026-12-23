// Toàn bộ bài học. Mỗi bước trong bài là một màn hình.
// phim: mã phim | sim: mã mô phỏng, dat: đặt trước trạng thái, viec: [nhiệm vụ, điều kiện xong]
// q/o/a/w: câu hỏi, lựa chọn, đáp án, giải thích | cap: nối cặp | gio: chia giỏ | xep: xếp thứ tự | ghi: chốt lại, bay: bẫy thi
const CH = {
  2: { ten: 'Phố Tiến Trình', mon: 'Tiến trình và luồng', mau: 'c2' }, 3: { ten: 'Ngõ Bế Tắc', mon: 'Bế tắc', mau: 'c3' }, 4: { ten: 'Phố Bộ Nhớ', mon: 'Quản lý bộ nhớ', mau: 'c4' },
  5: { ten: 'Phố Vào Ra', mon: 'Quản lý vào/ra', mau: 'c5' }, 6: { ten: 'Ngõ Kho File', mon: 'Hệ thống file', mau: 'c6' }, 7: { ten: 'Quầy Chủ Quán', mon: 'Thực hành Linux', mau: 'c7' }
};

const BAI = [
/* ===== chương 2 ===== */
{ id: '2-1', t: 'Công thức và nồi phở', b: [
  { q: 'Mày mở Chrome ba lần từ cùng một file chrome.exe. Có mấy thứ đang chạy?', o: ['Một, vì chỉ có một file', 'Ba, mỗi lần mở là một thứ riêng'], a: 1, w: 'File chỉ là công thức. Mỗi lần nấu theo nó là một nồi riêng, gọi là tiến trình.' },
  { h: 'Công thức nằm yên, nồi thì sôi', phim: 'cong-thuc' },
  { h: 'Mỗi nồi chia làm nhiều ngăn', p: 'Biến của mày rơi vào ngăn nào là câu rất hay thi. Bấm từng dòng code để xem.', sim: 'mem', dat: { i: 5 }, viec: ['Bấm dòng khai báo biến toàn cục đã gán giá trị', s => s.i === 1] },
  { q: 'Trong hàm main có dòng int i; thì i nằm ở đâu?', o: ['Heap', 'Ngăn xếp', 'Vùng dữ liệu'], a: 1, w: 'Biến cục bộ nằm trong ngăn xếp, hàm kết thúc là mất.' },
  { ghi: 'Chương trình tĩnh, không có tài nguyên. Tiến trình động, được cấp bộ nhớ và CPU.', bay: 'malloc xin chỗ trong heap, nhưng bản thân con trỏ là biến cục bộ nên nằm trong ngăn xếp.' }] },
{ id: '2-2', t: 'Năm trạng thái', b: [
  { h: 'Món thiếu hành thì sao?', phim: 'trang-thai' },
  { h: 'Giờ mày làm quản lý', p: 'P1 đang nấu, P2 xếp hàng, P3 chờ đọc đĩa.', sim: 'state', dat: { p: [{ i: 0, st: 'run', pc: 104 }, { i: 1, st: 'ready', pc: 100 }, { i: 2, st: 'wait', pc: 212 }], n: 3, m: '' }, viec: ['Đưa P3 lên trạng thái Chạy', s => s.p.some(p => p.i === 2 && p.st === 'run')] },
  { q: 'P vừa đọc đĩa xong. Nó chuyển sang trạng thái nào?', o: ['Chạy', 'Sẵn sàng', 'Kết thúc'], a: 1, w: 'CPU đang phục vụ đứa khác. Đọc xong chỉ có nghĩa là được xếp hàng lại.' },
  { q: 'Hết lượt CPU nhưng vẫn muốn chạy tiếp thì về đâu?', o: ['Sẵn sàng', 'Chờ đợi', 'Mới khởi tạo'], a: 0, w: 'Nó không chờ sự kiện nào cả, chỉ thiếu CPU.' },
  { ghi: 'Đổi món phải cất phiếu cũ, mở phiếu mới. Phiếu là PCB, việc đổi gọi là chuyển ngữ cảnh.', bay: 'Không có mũi tên Chờ đợi → Chạy. Mọi con đường lên CPU đều đi qua hàng sẵn sàng.' }] },
{ id: '2-3', t: 'Luồng: nhiều tay, một bếp', b: [
  { q: 'Trình soạn thảo vừa lưu file vừa cho mày gõ chữ. Cách rẻ nhất là gì?', o: ['Mở hai bản của chương trình', 'Một tiến trình, hai luồng'], a: 1, w: 'Hai luồng dùng chung dữ liệu sẵn có, khỏi sắm lại cả bộ nồi niêu.' },
  { h: 'Thuê thêm người vào cùng một bếp', p: 'Nguyên liệu dùng chung, mỗi người có sổ tay riêng.', sim: 'thread', dat: { n: 1 }, viec: ['Thuê cho đủ 4 luồng', s => s.n >= 4] },
  { gio: 'Cái gì dùng chung, cái gì riêng?', ten: ['Chung cả tiến trình', 'Riêng từng luồng'], mon: [['Heap', 0], ['Ngăn xếp', 1], ['File đang mở', 0], ['Con trỏ lệnh', 1], ['Mã lệnh', 0], ['Thanh ghi', 1]] },
  { ghi: 'Tiến trình là đơn vị được cấp tài nguyên. Luồng là đơn vị được cấp CPU.', bay: 'Một luồng ghi bậy vào bộ nhớ có thể làm sập cả tiến trình, vì tất cả ở chung một không gian nhớ.' }] },
{ id: '2-4', t: 'FCFS và Round Robin', b: [
  { q: 'Khách 1 gọi món 23 phút. Khách 2 đến sau 1 phút, chỉ cần 2 phút. Ai đến trước nấu trước thì khách 2 đợi bao lâu?', o: ['1 phút', '22 phút', '2 phút'], a: 1, w: 'Khách 1 xong ở phút 23, khách 2 đến ở phút 1, nên đợi 22 phút cho một món 2 phút.' },
  { h: 'Đổi luật, đổi luôn số phút đợi', p: 'RR cho mỗi món nấu q phút rồi xoay vòng.', sim: 'cpu', dat: { pre: 0, p: [[0, 23], [1, 2], [2, 5]], q: 4, alg: 'FCFS', t: 999, hide: false, adv: false }, viec: ['Chuyển sang RR rồi so thời gian chờ trung bình', s => s.alg === 'RR'] },
  { q: 'P đến lúc 2, dùng CPU 5, kết thúc lúc 15. Thời gian chờ là bao nhiêu?', o: ['13', '8', '10'], a: 1, w: 'Lưu lại 15 − 2 = 13, trừ 5 đơn vị chạy thật, còn 8.' },
  { q: 'Cho q lớn vô cùng thì RR biến thành gì?', o: ['FCFS', 'SJF', 'SRTN'], a: 0, w: 'Không ai bị ngắt giữa chừng nữa, ai đến trước chạy tới xong.' },
  { ghi: 'Thời gian chờ = thời gian lưu lại − thời gian dùng CPU.', bay: 'Khi hoà, đứa mới đến vào hàng trước đứa vừa hết lượt. Chỉ quy ước này mới ra 4,66 như slide 62.' }] },
{ id: '2-5', t: 'SJF và SRTN', b: [
  { h: 'Món ngắn lên trước', p: 'SJF chọn món ngắn nhất rồi nấu một mạch. SRTN cho món mới chen ngang nếu ngắn hơn phần còn lại.', sim: 'cpu', dat: { pre: 1, p: [[0, 10], [1, 1], [2, 2], [3, 1], [4, 5]], q: 2, alg: 'SJF', t: 999, hide: false, adv: false }, viec: ['Chuyển sang SRTN, xem P1 bị chen ngang ở đâu', s => s.alg === 'SRTN'] },
  { gio: 'Thuật toán nào lấy lại CPU giữa chừng được?', ten: ['Không, độc quyền', 'Có, không độc quyền'], mon: [['FCFS', 0], ['RR', 1], ['SJF', 0], ['SRTN', 1]] },
  { q: 'Vì sao slide nói SJF không khả thi?', o: ['Chạy quá chậm', 'Phải biết trước tiến trình chạy bao lâu', 'Chỉ dùng được cho hai tiến trình'], a: 1, w: 'Không ai biết trước một chương trình sẽ cần CPU bao lâu. Chỉ dự đoán được thôi.' },
  { h: 'Làm thật như đi thi', p: 'Vẽ Gantt SRTN ra giấy rồi nhập thời gian chờ trung bình.', sim: 'cpu', dat: { pre: 2, p: [[0, 6], [1, 3], [2, 4], [3, 2]], q: 2, alg: 'SRTN', hide: true, adv: false, g: '', m: '', ok: false }, viec: ['Nhập đúng thời gian chờ trung bình', s => s.ok] },
  { ghi: 'SRTN cho thời gian chờ trung bình nhỏ, nhưng cũng phải đoán trước thời gian chạy.', bay: 'Với SRTN, so đứa mới đến với phần CÒN LẠI của đứa đang chạy, không phải với tổng thời gian ban đầu.' }] },
/* ===== chương 3 ===== */
{ id: '3-1', t: 'Dao chờ thớt, thớt chờ dao', b: [
  { h: 'Không ai sai, mà cả hai đứng im', phim: 'dao-thot' },
  { h: 'Máy quét và máy ghi CD', p: 'Ví dụ ở slide 5. Hình tròn là tiến trình, hình vuông là thiết bị.', sim: 'coff', dat: { k: 0, i: 0 }, viec: ['Đi hết kịch bản gốc tới lúc kẹt', s => s.k === 0 && s.i === 4] },
  { cap: 'Bốn điều kiện, ở quán trông thế nào?', doi: [['Loại trừ tương hỗ', 'Dao chỉ một người cầm được'], ['Giữ và chờ', 'Cầm dao rồi vẫn đòi thêm thớt'], ['Không giải phóng', 'Không ai được giật khỏi tay ai'], ['Chờ đợi vòng tròn', 'Người này chờ người kia, khép kín']] },
  { h: 'Phá một là thoát', p: 'Chọn một điều kiện để phá, xem hai tiến trình chạy trót lọt.', sim: 'coff', dat: { k: 0, i: 4 }, viec: ['Chọn một nút “Phá” rồi đi tới bước cuối', s => s.k > 0 && s.i >= [4, 2, 3, 2, 4][s.k]] },
  { ghi: 'Bế tắc cần đủ cả bốn điều kiện. Thiếu một là không xảy ra.', bay: 'Hai tiến trình tranh một máy in mới chỉ là xung đột. Phải có chờ vòng tròn mới là bế tắc.' }] },
{ id: '3-2', t: 'Đi tìm vòng kín', b: [
  { q: 'Mũi tên từ ô vuông R tới hình tròn A nghĩa là gì?', o: ['A đang giữ R', 'A đang xin R'], a: 0, w: 'R → A đọc là “R nằm trong tay A”. Còn A → R là “A đang với tới R”.' },
  { h: 'Gặp lại vết chân của mình', p: 'Danh sách L ghi những nút đã đi qua. Một nút xuất hiện hai lần là đã đi thành vòng.', sim: 'rag', dat: { k: 0, i: 0, kill: [] }, viec: ['Đi tới lúc phát hiện vòng kín', s => s.fin] },
  { q: 'B chờ T, T do E giữ, E nằm trong vòng kín. Nói về B thế nào mới đúng?', o: ['B thuộc vòng kín', 'B không thuộc vòng nhưng vẫn chờ mãi', 'B vẫn chạy xong được'], a: 1, w: 'Slide chỉ kết luận D, E, G bế tắc và bỏ lửng B. Viết rõ B bị chờ lây là chặt chẽ nhất.' },
  { h: 'Gỡ kẹt', p: 'Huỷ một tiến trình thì mọi thứ nó giữ được trả lại.', sim: 'rag', dat: { k: 0, i: 999, kill: [] }, viec: ['Huỷ một tiến trình trong vòng', s => s.kill.length > 0] },
  { ghi: 'Vẽ được vòng kín thì có bế tắc.', bay: 'Chỉ đúng khi mỗi loại tài nguyên có đúng một chiếc. Nhớ viết điều kiện này vào bài.' }] },
{ id: '3-3', t: 'Năm triết gia', b: [
  { h: 'Ai cũng nhấc đũa trái trước', p: 'Mỗi người cần hai chiếc đũa hai bên mới ăn được.', sim: 'phil', dat: { k: 0, t: 0, dead: false, ch: [-1, -1, -1, -1, -1], ph: [0, 1, 2, 3, 4].map(() => ({ st: 0, t: 1, eat: 0 })) }, viec: ['Bấm “Dọn cơm” và xem chuyện gì xảy ra', s => s.dead] },
  { h: 'Đổi luật cho họ ăn được', p: 'Hai luật còn lại đều phá được vòng tròn.', sim: 'phil', viec: ['Chọn luật khác và cho họ ăn ít nhất 5 bát', s => s.k > 0 && s.ph.reduce((n, p) => n + p.eat, 0) >= 5] },
  { q: 'Bắt ai cũng nhấc đũa số nhỏ trước là phá điều kiện nào?', o: ['Loại trừ tương hỗ', 'Không giải phóng', 'Chờ đợi vòng tròn'], a: 2, w: 'Muốn thành vòng thì phải có người giữ số lớn mà đòi số nhỏ. Luật này cấm đúng chuyện đó.' },
  { ghi: 'Khoá nhiều thứ thì luôn khoá theo cùng một thứ tự.', bay: 'Chạy thử không kẹt chưa có nghĩa là hết bế tắc. Nó chỉ xảy ra khi các luồng xen kẽ đúng nhịp.' }] },
{ id: '3-4', t: 'Kẹt rồi thì gỡ', b: [
  { cap: 'Ba cách gỡ, ngoài đời là gì?', doi: [['Giải phóng tài nguyên', 'Tạm lấy lại RAM giao cho đứa khác'], ['Quay trở lại', 'MySQL rollback một transaction'], ['Huỷ bỏ tiến trình', 'Mở Task Manager, End task']] },
  { cap: 'Bốn chiến lược với bế tắc', doi: [['Đà điểu', 'Mặc kệ, coi như không thấy'], ['Phát hiện', 'Để xảy ra rồi dò vòng kín'], ['Phòng tránh', 'Xét kỹ trước mỗi lần cấp phát'], ['Ngăn chặn', 'Xoá hẳn một trong bốn điều kiện']] },
  { q: 'Windows đối phó với bế tắc giữa các chương trình của mày kiểu nào là chính?', o: ['Đà điểu', 'Ngăn chặn', 'Quay trở lại'], a: 0, w: 'Bế tắc hiếm, mà dò liên tục thì tốn. Mặc kệ rồi để mày tự tắt là rẻ nhất.' },
  { ghi: 'Lấy lại tài nguyên chỉ dùng được với thứ cất được trạng thái, như RAM.', bay: 'Phòng tránh khác ngăn chặn. Một bên là cẩn thận từng lần cấp, một bên là thiết kế để không thể xảy ra.' }] },
/* ===== chương 4 ===== */
{ id: '4-1', t: 'Còn ghế mà vẫn phải về', b: [
  { h: 'Sáu ghế trống, đoàn sáu người', phim: 'ghe-trong' },
  { h: 'Phí ở bên trong', p: 'Chương cố định giống phòng riêng xây sẵn: thừa ghế cũng không cho ai ngồi ké.', sim: 'fix', dat: { z: 190 }, viec: ['Kéo sao cho bỏ phí hơn 100 MB', s => { const P = [150, 200, 300, 500].find(x => x >= s.z); return P - s.z > 100; }] },
  { h: 'Phí ở bên ngoài', p: 'Chương động cấp vừa khít, nhưng lâu dần chỗ trống vụn ra. Đoàn này xin 14 MB.', sim: 'fit', dat: { how: 'best', z: 14, n: 1, m: '', L: [['', 3], ['X', 4], ['', 8], ['Y', 3], ['', 7], ['Z', 5], ['', 10]].map(([n, z]) => ({ n, z })) }, viec: ['Tìm cách cấp được 14 MB', s => s.L.some(x => x.n && x.z === 14)] },
  { gio: 'Phân mảnh trong hay ngoài?', ten: ['Trong', 'Ngoài'], mon: [['Chương 200 MB chứa tiến trình 160 MB', 0], ['Trống 28 MB nhưng vụn', 1], ['Trang cuối còn thừa vài byte', 0], ['Chữa bằng dồn bộ nhớ', 1]] },
  { q: 'Vùng trống 3, 8, 7, 10 MB. Xin 6 MB theo best fit thì lấy vùng nào?', o: ['8 MB', '7 MB', '10 MB'], a: 1, w: 'Best fit lấy vùng nhỏ nhất mà vẫn vừa. First fit lấy 8, worst fit lấy 10.' }] },
{ id: '4-2', t: 'Phân trang', b: [
  { h: 'Chặt nhỏ ra là vừa hết', phim: 'phan-trang' },
  { h: 'Tự dịch một địa chỉ', p: 'Phần cam là số trang, phần xanh là độ dịch. Chỉ phần cam bị thay.', sim: 'page', dat: { k: 0, z: 4, t: [1, 3, 4, 6], a: 6 }, viec: ['Đổi địa chỉ logic thành 1, xem ra bao nhiêu', s => s.a === 1 && s.z === 4] },
  { q: 'Slide 39: trang 512 B, mỗi ngăn 2 B, trang 0 ở khung 2. Địa chỉ logic 205 thành bao nhiêu?', o: ['1229', '717', '207'], a: 1, w: 'Một trang có 512 / 2 = 256 ngăn. Vậy 2 × 256 + 205 = 717. Ai lấy 512 sẽ ra 1229.' },
  { ghi: 'Địa chỉ vật lý = số khung × cỡ trang + độ dịch.', bay: 'Cỡ trang tính bằng số NGĂN NHỚ, không phải số byte. Hai thứ chỉ trùng nhau khi ngăn 1 byte.' }] },
{ id: '4-3', t: 'Phân đoạn', b: [
  { h: 'Chặt theo ý nghĩa', p: 'Đoạn mã, đoạn dữ liệu, đoạn ngăn xếp dài ngắn khác nhau, nên phải kiểm tra thêm độ dài.', sim: 'seg', dat: { s: 0, o: 430 }, viec: ['Tìm một địa chỉ bị chặn vì vượt độ dài', s => s.o >= [600, 14, 100, 580, 96][s.s]] },
  { q: 'Đoạn 1 có cơ sở 2300, độ dài 14. Địa chỉ (1, 10) thành bao nhiêu?', o: ['2310', '2314', 'Lỗi truy cập'], a: 0, w: '10 < 14 nên hợp lệ, cộng vào được 2310.' },
  { gio: 'Của trang hay của đoạn?', ten: ['Trang', 'Đoạn'], mon: [['Cỡ nào cũng bằng nhau', 0], ['Chia theo vai trò mã, dữ liệu', 1], ['Bảng có cột độ dài', 1], ['Hết phân mảnh ngoài', 0]] },
  { ghi: 'Phân đoạn: so độ dịch với độ dài trước, hợp lệ mới cộng với cơ sở.', bay: '(2, 500) với độ dài 100 là lỗi truy cập, không phải 590.' }] },
{ id: '4-4', t: 'Hết chỗ thì đuổi ai', b: [
  { xep: 'Chạm vào trang chưa có trong RAM. Chuyện gì xảy ra, theo thứ tự?', day: ['Phần cứng gây ngắt thiếu trang', 'Hệ điều hành tìm khung trống', 'Đọc trang từ đĩa vào khung', 'Sửa bảng trang, đặt M = 1', 'Chạy lại đúng lệnh vừa vấp'] },
  { h: 'Khi không còn khung trống', p: 'FIFO đuổi trang vào sớm nhất. Đỏ là lỗi trang, xanh là có sẵn.', sim: 'rep', dat: { ref: '7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1', n: 3, alg: 'FIFO', i: 0, adv: false }, viec: ['Đi tới lần đầu có trang bị đuổi', s => s.out !== null && s.out !== undefined] },
  { h: 'Ai đoán giỏi nhất?', p: 'LRU đuổi trang lâu nhất chưa đụng tới. OPT đuổi trang lâu nữa mới cần.', sim: 'rep', dat: { ref: '7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1', n: 3, alg: 'FIFO', i: 99, adv: false }, viec: ['Chọn thuật toán ít lỗi trang nhất', s => s.alg === 'OPT'] },
  { q: 'Vì sao không ai cài OPT thật?', o: ['Tốn nhiều khung', 'Phải biết trước tương lai', 'Nhiều lỗi trang hơn FIFO'], a: 1, w: 'Nó cần biết trang nào sắp được dùng. Người ta chỉ lấy nó làm mốc để so.' },
  { ghi: 'Trang đã bị sửa thì phải ghi ra đĩa trước khi đuổi. Chưa sửa thì ghi đè luôn.', bay: 'Thêm khung chưa chắc bớt lỗi. Với FIFO, chuỗi Belady 3 khung ra 9 lỗi, 4 khung lại ra 10.' }] },
/* ===== chương 5 ===== */
{ id: '5-1', t: 'Để máy in gọi', b: [
  { h: 'Đứng canh, chờ chuông, hay thuê người', phim: 'chuong' },
  { h: 'CPU đang làm gì lúc đó?', p: 'Đỏ là đứng hỏi “xong chưa”. Xám là rảnh để làm việc khác.', sim: 'io', dat: { n: 4 }, viec: ['Kéo lên hơn 15 ký tự, để ý số lần ngắt', s => s.n > 15] },
  { q: 'In 1000 ký tự bằng DMA thì CPU nhận mấy ngắt báo xong?', o: ['1000', '1', '0'], a: 1, w: 'DMA lo hết từng byte, đếm về 0 mới bấm chuông một lần.' },
  { ghi: 'Theo chương trình: hỏi liên tục. Bằng ngắt: mỗi ký tự một lần chuông. DMA: cả khối một lần chuông.', bay: 'DMA không phải lúc nào cũng hơn. CPU đằng nào cũng rảnh thì dùng DMA chẳng lợi gì.' }] },
{ id: '5-2', t: 'DMA từng bước', b: [
  { h: 'Dữ liệu đi thẳng vào RAM', p: 'Để ý ô Count: mỗi vòng giảm một.', sim: 'dma', dat: { i: 0 }, viec: ['Đi tới lúc CPU nhận ngắt', s => s.i === 10] },
  { xep: 'Xếp lại các bước của DMA', day: ['CPU ghi địa chỉ và Count vào DMA controller', 'DMA xin bộ điều khiển đĩa chuyển dữ liệu', 'Dữ liệu từ bộ đệm vào thẳng RAM', 'Bộ điều khiển đĩa báo ACK, Count giảm', 'Count = 0, DMA ngắt CPU'] },
  { q: 'Trong lúc DMA chép dữ liệu, CPU làm gì?', o: ['Chép cùng cho nhanh', 'Chạy tiến trình khác', 'Dừng hẳn'], a: 1, w: 'Đó là toàn bộ lý do DMA tồn tại.' }] },
{ id: '5-3', t: 'Từ printf tới màn hình', b: [
  { xep: 'printf đi qua các tầng nào, từ trên xuống?', day: ['Phần mềm vào/ra của người dùng', 'Phần mềm độc lập thiết bị', 'Trình điều khiển thiết bị (driver)', 'Trình xử lý ngắt', 'Phần cứng'] },
  { gio: 'Thiết bị khối hay ký tự?', ten: ['Khối', 'Ký tự'], mon: [['Ổ cứng', 0], ['Chuột', 1], ['Máy in', 1], ['Card mạng', 1], ['Ổ SSD', 0]] },
  { h: 'Mỗi ô màn hình là 2 byte', p: 'Byte thấp giữ mã ASCII, byte cao giữ màu.', sim: 'txt', dat: { r: 1, c: 4 }, viec: ['Tìm ô dùng byte 3998 và 3999', s => s.r === 25 && s.c === 80] },
  { ghi: 'Byte đầu của ô = ((dòng − 1) × 80 + (cột − 1)) × 2.', bay: 'Địa chỉ cổng dùng lệnh IN, OUT và có không gian riêng. Ánh xạ bộ nhớ thì dùng lệnh bộ nhớ bình thường.' }] },
{ id: '5-4', t: 'Cánh tay đĩa', b: [
  { h: 'Thang máy ngớ ngẩn', p: 'FCFS chạy đúng theo thứ tự gọi, nên cánh tay phải đi tới đi lui.', sim: 'disk', dat: { k: 0, h: 11, r: '1 36 16 34 9 12', ms: 1, max: 49, alg: 'FCFS', tie: 'first', i: 0, adv: false }, viec: ['Bấm “Chạy từ đầu” và xem tới hết', s => s.alg === 'FCFS' && s.tot === 111] },
  { h: 'Tìm đường ngắn hơn', p: 'SSF đi 61 cylinder. Vẫn chưa phải ngắn nhất cho đề này.', sim: 'disk', dat: { k: 0, h: 11, r: '1 36 16 34 9 12', ms: 1, max: 49, alg: 'SSF', tie: 'first', i: 99, adv: false }, viec: ['Tìm thuật toán đi dưới 60 cylinder', s => s.tot > 0 && s.tot < 60] },
  { q: 'Thuật toán nào dễ bỏ đói yêu cầu ở xa?', o: ['SSF', 'FCFS', 'Thang máy'], a: 0, w: 'Yêu cầu gần cứ đến liên tục thì đầu đọc quanh quẩn một chỗ.' },
  { q: 'Đi hết 56 cylinder, mỗi cylinder 8 ms. Đáp số?', o: ['56', '448 ms', '7 ms'], a: 1, w: '56 × 8 = 448 ms. Đề đã cho ms thì đừng dừng ở số cylinder.' },
  { ghi: 'Thang máy trong slide quay đầu ở yêu cầu cuối cùng, tức là LOOK. SCAN thì đi tới tận mép đĩa.', bay: 'Slide 94: đầu đọc ở 36, 33 và 39 cách đều. Chọn 33 ra 46, chọn 39 ra 40. Ghi rõ quy ước mày chọn.' }] },
/* ===== chương 6 ===== */
{ id: '6-1', t: 'Cuốn sổ kho', b: [
  { h: 'Thư mục không chứa file', phim: 'so-kho' },
  { q: 'Chuyển file 50 GB sang thư mục khác trên cùng phân khu xong trong nháy mắt. Vì sao?', o: ['Ổ đĩa quá nhanh', 'Chỉ sửa sổ, không bưng thùng', 'File được nén lại'], a: 1, w: 'Dữ liệu nằm yên. Chỉ dòng ghi trong thư mục đổi chỗ.' },
  { gio: 'Trong UNIX, thông tin này ghi ở đâu?', ten: ['Dòng thư mục', 'i-node'], mon: [['Tên file', 0], ['Kích thước', 1], ['Quyền truy cập', 1], ['Số i-node', 0], ['Địa chỉ các khối', 1]] },
  { ghi: 'Khối (block) là đơn vị nhỏ nhất để cấp phát. File 1 byte vẫn chiếm trọn một khối.', bay: 'Đơn vị cấp phát là block, không phải sector. Một block gồm một hoặc nhiều sector.' }] },
{ id: '6-2', t: 'Bốn cách tìm khối', b: [
  { h: 'Tìm khối thứ 5 của một file', p: 'Danh sách liên kết phải lần từng khối một. Mỗi khối đỏ là một lượt đọc đĩa.', sim: 'alloc', dat: { f: 'jeep', m: 'll', k: 5 }, viec: ['Đổi sang cách chỉ cần 1 lượt đọc đĩa', s => s.m !== 'll'] },
  { cap: 'Mỗi cách cần ghi gì vào sổ?', doi: [['Liên tục', 'Khối đầu và độ dài'], ['Danh sách liên kết', 'Khối đầu và khối cuối'], ['i-node', 'Số i-node']] },
  { q: 'Vì sao i-node đỡ tốn RAM hơn FAT?', o: ['Chỉ nạp i-node của file đang mở', 'i-node nhỏ hơn 1 byte', 'i-node không lưu địa chỉ'], a: 0, w: 'FAT phải giữ một mục cho mọi khối của đĩa, dù chẳng file nào mở.' },
  { ghi: 'FAT nằm trọn trong RAM. i-node chỉ vào RAM khi file được mở.', bay: 'Danh sách liên kết: khối thứ k cần k lượt đọc, vì địa chỉ khối sau nằm trong khối trước.' }] },
{ id: '6-3', t: 'Tự tính bảng FAT', b: [
  { ghi: 'Phân khu tối đa = số khối đánh số được × cỡ khối. FAT-12 với khối 4 KB: 4096 × 4 KB = 16 MB.' },
  { q: 'FAT-16, khối 8 KB. Phân khu tối đa bao nhiêu?', o: ['128 MB', '512 MB', '2 GB'], a: 1, w: '2 mũ 16 là 65 536 khối, nhân 8 KB được 512 MB.' },
  { q: 'USB còn trống 20 GB mà báo “file quá lớn” khi chép phim 5 GB. Vì sao?', o: ['FAT32 giới hạn một file dưới 4 GB', 'USB sắp hỏng', 'Hết i-node'], a: 0, w: 'FAT32 lưu cỡ file bằng 32 bit. Định dạng lại thành exFAT là chép được.' },
  { ghi: 'FAT-32 chỉ dùng 28 bit đánh số khối, và bị chặn ở 2 TB.', bay: 'UNIX V7: mỗi dòng thư mục 16 byte, gồm 2 byte số i-node và 14 byte tên.' }] },
/* ===== chương 7 ===== */
{ id: '7-1', t: 'Ba chùm chìa khoá', b: [
  { h: 'Ai được cầm chìa nào', phim: 'chia-khoa' },
  { h: 'Bật từng quyền', p: 'Đọc 4, ghi 2, chạy 1. Cộng lại theo từng hàng.', sim: 'chmod', dat: { m: 0 }, viec: ['Bật cho ra đúng 640', s => (s.m & 511) === 0o640] },
  { q: 'chmod 755 cho người ngoài làm gì?', o: ['Đọc và chạy', 'Đọc và ghi', 'Không gì cả'], a: 0, w: 'Số cuối là 5 = 4 + 1, tức đọc và chạy.' },
  { ghi: 'Ba chữ số theo thứ tự: chủ, nhóm, người ngoài.', bay: 'Quyền x trên thư mục là được cd vào, không phải “chạy” thư mục.' }] },
{ id: '7-2', t: 'Ca trực đầu tiên', b: [
  { h: 'Mày vừa nhận một máy chủ', p: 'Gõ lệnh vào khung đen. Bí thì bấm Gợi ý.', sim: 'term', viec: ['Làm xong ít nhất 3 việc trong ca', () => Lab.QS.filter(q => q[1](Lab.S.term)).length >= 3] },
  { xep: 'Bật tường lửa trên máy chủ ở xa. Thứ tự nào không tự nhốt mình?', day: ['sudo ufw allow 22/tcp', 'sudo ufw allow 80/tcp', 'sudo ufw enable', 'sudo ufw status'] },
  { q: 'Muốn nginx tự chạy sau mỗi lần khởi động lại máy?', o: ['systemctl start nginx', 'systemctl status nginx', 'systemctl enable nginx'], a: 2, w: 'start chỉ chạy lần này. enable mới hẹn cho các lần sau.' },
  { ghi: 'Mở cổng SSH trước, bật tường lửa sau.', bay: 'Slide 23 viết ufw enable trước allow 22. Làm y vậy trên máy ở xa là mất kết nối.' }] },
{ id: '7-3', t: 'Lệnh nào nhìn vào đâu', b: [
  { cap: 'Nối lệnh với thứ nó cho xem', doi: [['ps aux', 'Các PCB đang có'], ['free -h', 'RAM và vùng swap'], ['df -h', 'Dung lượng phân khu'], ['ls -i', 'Số i-node của file']] },
  { q: 'Một chương trình bị treo. Nên thử gì trước?', o: ['kill PID', 'kill -9 PID', 'rm -rf /'], a: 0, w: 'kill gửi tín hiệu 15, cho nó cơ hội lưu dữ liệu rồi thoát. Không được mới dùng -9.' },
  { q: 'Alice cần quyền riêng trên một file, không phải chủ, không thuộc nhóm. Dùng gì?', o: ['setfacl', 'chmod 777', 'Sticky Bit'], a: 0, w: 'Quyền rwx chỉ có một chủ và một nhóm. ACL thêm được từng người.' },
  { ghi: 'Symlink là file riêng chứa một đường dẫn. Hard link là hai tên cùng trỏ một i-node.', bay: 'journalctl -u ssh chắc ăn hơn -u sshd trên Ubuntu, vì dịch vụ tên là ssh.' }] }
];

// Bài ôn cuối chương: câu của chương đó trộn với vài câu chương trước.
const ON = {
  2: [['Hai luồng cùng tiến trình KHÔNG dùng chung gì?', ['Heap', 'File đang mở', 'Ngăn xếp'], 2, 'Mỗi luồng gọi hàm riêng nên cần ngăn xếp riêng.'], ['Tiến trình nào đang nằm trong hàng đợi thiết bị?', ['Đang chờ đọc đĩa', 'Đang chờ CPU', 'Đang chạy'], 0, 'Chờ CPU thì nằm ở hàng sẵn sàng.'], ['Thời gian đáp ứng tính tới lúc nào?', ['Tiến trình kết thúc', 'Có phản hồi đầu tiên', 'Vào RAM'], 1, 'Tính tới xong là thời gian hoàn thành.'], ['fork() dùng để làm gì?', ['Tạo tiến trình', 'Tạo file', 'Cấp phát heap'], 0, 'Trên Windows, hàm tương ứng là CreateProcess().'], ['Yêu cầu nào KHÔNG thuộc điều độ đoạn găng?', ['Mỗi lúc một tiến trình ở trong', 'Không ai chờ vô hạn', 'Tiến trình ngắn vào trước'], 2, 'Đó là SJF. Đoạn găng chỉ cần: một mình bên trong, không ở lì, không chờ vô hạn.']],
  3: [['Thiếu điều kiện nào thì vẫn có thể bế tắc?', ['Thiếu giữ và chờ', 'Thiếu chờ vòng tròn', 'Không thiếu điều kiện nào'], 2, 'Bế tắc cần đủ cả bốn.'], ['Hệ quản trị CSDL rollback một transaction là biện pháp nào?', ['Quay trở lại', 'Đà điểu', 'Giải phóng tài nguyên'], 0, 'Trả về lúc trước khi giành khoá, mất phần việc đã làm.'], ['Slide 19: vòng kín gồm những tiến trình nào?', ['A và B', 'C và D', 'Cả bốn'], 1, 'C → Z → D → Y → C. A và B chỉ chờ lây.'], ['Spooling cho máy in phá điều kiện nào?', ['Loại trừ tương hỗ', 'Chờ vòng tròn', 'Không giải phóng'], 0, 'Không tiến trình nào cầm trực tiếp máy in nữa.']],
  4: [['Khối nào dịch địa chỉ logic sang vật lý?', ['MMU', 'DMA', 'PCB'], 0, 'MMU nằm giữa CPU và RAM.'], ['Trang 1 KB, ngăn 1 byte, trang 2 ở khung 5. Địa chỉ 2100 thành?', ['5172', '7220', '2100'], 0, '2100 = 2 × 1024 + 52, vậy 5 × 1024 + 52 = 5172.'], ['Bit M = 0 nghĩa là gì?', ['Trang đang ở đĩa', 'Trang đã bị sửa', 'Trang bị cấm'], 0, 'Chạm vào là thiếu trang.'], ['Kết hợp đoạn và trang: cột Address của bảng đoạn trỏ tới đâu?', ['Bảng trang của đoạn đó', 'Khung đầu tiên', 'Đĩa'], 0, 'Mỗi đoạn có bảng trang riêng.']],
  5: [['Vào/ra theo chương trình phí ở chỗ nào?', ['CPU lặp hỏi trạng thái', 'Tốn RAM', 'Phải mua thêm phần cứng'], 0, 'CPU bận mà không làm được việc gì.'], ['Yếu tố nào tốn nhất khi đọc một khối đĩa?', ['Di chuyển cánh tay', 'Truyền dữ liệu', 'Tính checksum'], 0, 'Vì vậy mới cần lập lịch cánh tay.'], ['Đầu đọc ở 11, bit hướng DOWN, yêu cầu 1 36 16 34 9 12. Tổng?', ['60', '45', '61'], 1, '11 → 9 → 1 là 10, rồi 1 → 36 là 35, tổng 45.'], ['Format cấp thấp làm gì?', ['Tạo track và sector', 'Tạo thư mục gốc', 'Chia phân khu'], 0, 'Tạo hệ thống file là format cấp cao.']],
  6: [['File B: 6 → 3 → 11 → 14. FAT tại mục 3 ghi gì?', ['6', '11', '14'], 1, 'Mỗi mục ghi số của khối tiếp theo.'], ['Cấp phát liên tục mắc bệnh gì?', ['Phân mảnh ngoài', 'Đọc chậm', 'Tốn RAM'], 0, 'Và phải biết trước cỡ file.'], ['Đang ở /usr, ast/mailbox là gì?', ['Đường dẫn tuyệt đối', 'Đường dẫn tương đối', 'Một i-node'], 1, 'Đường dẫn đầy đủ là /usr/ast/mailbox.'], ['Sector 0 của đĩa chứa gì?', ['MBR và bảng phân khu', 'Thư mục gốc', 'Swap'], 0, 'Máy đọc nó đầu tiên khi khởi động.']],
  7: [['chmod 640 nghĩa là gì?', ['Chủ đọc ghi, nhóm đọc, ngoài không', 'Ai cũng đọc được', 'Chủ chạy, nhóm ghi'], 0, '6 = 4 + 2, 4 là đọc, 0 là không.'], ['Mật khẩu đã băm nằm ở đâu?', ['/etc/passwd', '/etc/shadow', '/home'], 1, 'passwd chỉ chứa thông tin user.'], ['root có UID bao nhiêu?', ['0', '1', '1000'], 0, 'Người dùng thường bắt đầu từ 1000.'], ['Sticky Bit trên /tmp để làm gì?', ['Chỉ chủ mới xoá được file của mình', 'Cấm ghi', 'Chạy bằng quyền root'], 0, 'Chạy bằng quyền của chủ file là SUID.']]
};

const LABS = [
  [0, [['boot', 'Một cú bấm đúp', 'Tám bước từ lúc bấm icon tới lúc thoát game']]],
  [2, [['mem', 'Biến nằm ngăn nào', 'Bấm dòng code, xem vùng nhớ'], ['state', 'Năm trạng thái', 'Tự điều hành ba tiến trình'], ['thread', 'Luồng', 'Cái gì chung, cái gì riêng'], ['cpu', 'Lập lịch CPU', 'FCFS, RR, SJF, SRTN trên đề của slide']]],
  [3, [['coff', 'Bốn điều kiện', 'Phá từng cái, xem ai thoát'], ['rag', 'Vòng kín', 'Giải thuật 5 bước ở slide 21'], ['phil', 'Năm triết gia', 'Ba luật chơi khác nhau']]],
  [4, [['fix', 'Chương cố định', 'Phân mảnh trong'], ['fit', 'Chương động', 'First, best, worst fit'], ['page', 'Phân trang', 'Dịch địa chỉ từng bước'], ['seg', 'Phân đoạn', 'Bảng ở slide 52'], ['rep', 'Thay trang', 'FIFO, LRU, OPT']]],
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
  ['SJF: đã được CPU thì chạy một mạch tới xong', 'SRTN: bị chen ngang nếu có đứa ngắn hơn phần còn lại'],
  ['Phân mảnh trong: phí bên trong phần đã cấp', 'Phân mảnh ngoài: vùng trống bị vụn'],
  ['Trang: cỡ bằng nhau, chia máy móc', 'Đoạn: cỡ khác nhau, chia theo ý nghĩa'],
  ['Vào/ra bằng ngắt: mỗi ký tự một lần ngắt', 'DMA: ngắt một lần khi xong cả khối'],
  ['Địa chỉ cổng: không gian riêng, dùng lệnh IN và OUT', 'Ánh xạ bộ nhớ: dùng lệnh truy cập bộ nhớ bình thường'],
  ['Sector: đơn vị của phần cứng đĩa', 'Block: đơn vị cấp phát của hệ thống file'],
  ['Format cấp thấp: tạo track và sector', 'Format cấp cao: tạo cấu trúc quản lý file'],
  ['FAT: bảng con trỏ của cả đĩa, luôn trong RAM', 'i-node: danh sách khối của một file, vào RAM khi mở']
];
if (typeof module !== 'undefined') module.exports = { CH, BAI, ON, LABS, VID, CAP };
