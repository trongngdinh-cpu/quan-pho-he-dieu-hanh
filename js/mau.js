// Bài mẫu giải từng bước. Mỗi bài: t tên, de đề, b: [[tên bước, lời giải (chữ hoặc hàm trả về chữ)], ...]
const VE = {
  // thanh Gantt: [[tên, từ, tới, màu], ...]
  gantt: L => `<div class="gm" role="img" aria-label="${L.map(x => `${x[0]} từ ${x[1]} tới ${x[2]}`).join(', ')}">${L.map(([n, a, b, c]) => `<div style="flex:${b - a}"><b style="background:${c === 'x' ? 'var(--mut)' : `var(--p${c})`}">${n}</b><i>${a}</i></div>`).join('')}<u>${L.at(-1)[2]}</u></div>`,
  bang: (dau, dong, cls = '') => `<div class="scroll"><table class="bm ${cls}"><thead><tr>${dau.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${dong.map(d => `<tr>${d.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  p: i => `<span class="chip" style="background:var(--p${i - 1})">P${i}</span>`,
  // bảng khung trang sau mỗi lần truy xuất
  trang(ref, n, alg) {
    const G = Algo.pages(ref, n, alg);
    return `<div class="scroll"><table class="rep nho"><tbody><tr><th>Cần</th>${ref.map(p => `<th>${p}</th>`).join('')}</tr>${Array.from({ length: n }, (_, k) => `<tr><th>Khung ${k}</th>${G.steps.map(t => `<td class="${t.k === k ? (t.hit ? 'h' : 'f') : t.fr[k] === null ? 'e' : ''}">${t.fr[k] ?? ''}</td>`).join('')}</tr>`).join('')}<tr><th>Lỗi</th>${G.steps.map(t => `<th>${t.hit ? '·' : 'F'}</th>`).join('')}</tr></tbody></table></div>`;
  },
  do: (n, hot = [], path = []) => Lab.graph({ X: [60, 60], A: [180, 60], Y: [300, 60], C: [440, 60], B: [60, 200], T: [180, 200], D: [300, 200], Z: [440, 200] }, ['A', 'B', 'C', 'D'], 'X>A A>Y B>X B>T Y>C C>Z C>T Z>D D>Y'.split(' ').slice(0, n).map(x => x.split('>')), hot, path, 500, 262)
};
const DE_RR = `<p>Ba tiến trình cùng cần một CPU:</p>${VE.bang(['', 'Đến lúc', 'Cần CPU'], [[VE.p(1), 0, 23], [VE.p(2), 1, 2], [VE.p(3), 2, 5]], 'be')}`;
const DE_5 = VE.bang(['', 'Đến lúc', 'Cần CPU'], [[VE.p(1), 0, 10], [VE.p(2), 1, 1], [VE.p(3), 2, 2], [VE.p(4), 3, 1], [VE.p(5), 4, 5]], 'be');

const MAU = {
'1-3': [{ t: 'Ngăn này nằm ở khối nào?', de: '<p>RAM chia thành các khối 16 ngăn. Ngăn số <b>50</b> nằm ở khối thứ mấy, vị trí nào trong khối?</p>', b: [
  ['Chia địa chỉ cho cỡ khối', '50 chia 16 được thương <b>3</b>, dư <b>2</b>, vì 3 × 16 = 48 và 50 − 48 = 2.'],
  ['Đọc kết quả', 'Thương là số khối, dư là vị trí trong khối. Vậy ngăn 50 ở <b>khối 3, vị trí 2</b>. Đếm từ 0 nên khối 3 là khối thứ tư.'],
  ['Thử lại', '3 × 16 + 2 = 50. Khớp.']] }],

'2-4': [{ t: 'FCFS: tính thời gian chờ', de: DE_RR + '<p>Dùng <b>FCFS</b>. Thời gian chờ trung bình là bao nhiêu? (Slide 55)</p>', b: [
  ['Xếp theo thứ tự đến', 'P1 đến lúc 0, P2 lúc 1, P3 lúc 2. Vậy thứ tự chạy là P1, P2, P3.'],
  ['Vẽ sơ đồ Gantt', 'Gantt là thanh thời gian, mỗi khúc ghi ai đang dùng CPU. P1 chạy một mạch 23 đơn vị, xong mới tới P2, rồi P3.' + VE.gantt([['P1', 0, 23, 0], ['P2', 23, 25, 1], ['P3', 25, 30, 2]])],
  ['Tính thời gian lưu lại', 'Lấy <b>lúc kết thúc trừ lúc đến</b>. P1: 23 − 0 = 23. P2: 25 − 1 = 24. P3: 30 − 2 = 28.'],
  ['Tính thời gian chờ', 'Lấy <b>lưu lại trừ thời gian dùng CPU</b>. P1: 23 − 23 = 0. P2: 24 − 2 = 22. P3: 28 − 5 = 23.'],
  ['Lấy trung bình', '(0 + 22 + 23) / 3 = <b>15</b>. P2 chỉ cần 2 mà phải đợi 22: đó là nhược điểm của FCFS.']] }],

'2-4b': [{ t: 'Round Robin với q = 4', de: DE_RR + '<p>Vẫn đề đó, giờ dùng <b>RR, q = 4</b>. (Slide 60)</p>', b: [
  ['Lúc 0: P1 chạy lượt đầu', 'P1 chạy đủ 4, còn 19. Trong lúc đó P2 rồi P3 đến, đứng vào hàng. Lúc 4 hết lượt, P1 xuống cuối. Hàng giờ là: P2, P3, P1.'],
  ['Lúc 4: tới P2', 'P2 chỉ cần 2 nên xong luôn ở lúc 6, không dùng hết lượt. Hàng còn: P3, P1.'],
  ['Lúc 6: tới P3', 'P3 cần 5, chạy 4 thì hết lượt ở lúc 10, còn 1, xuống cuối. Hàng: P1, P3.'],
  ['Cứ thế quay vòng', 'P1 chạy 4 (tới 14). P3 chạy nốt 1 (tới 15, xong). Từ đó chỉ còn mình P1 nên nó chạy tới 30.' + VE.gantt([['P1', 0, 4, 0], ['P2', 4, 6, 1], ['P3', 6, 10, 2], ['P1', 10, 14, 0], ['P3', 14, 15, 2], ['P1', 15, 30, 0]])],
  ['Tính thời gian chờ', 'Chờ = kết thúc − lúc đến − dùng CPU.' + VE.bang(['', 'Kết thúc', 'Lưu lại', 'Chờ'], [[VE.p(1), 30, '30 − 0 = 30', '30 − 23 = <b>7</b>'], [VE.p(2), 6, '6 − 1 = 5', '5 − 2 = <b>3</b>'], [VE.p(3), 15, '15 − 2 = 13', '13 − 5 = <b>8</b>']])],
  ['Lấy trung bình', '(7 + 3 + 8) / 3 = <b>6</b>, so với 15 của FCFS. Quy ước cần nhớ: cùng một lúc vừa có đứa mới đến vừa có đứa hết lượt thì <b>đứa mới đến vào hàng trước</b>.']] }],

'2-5': [
{ t: 'SJF: chọn đứa ngắn nhất', de: '<p>Năm tiến trình:</p>' + DE_5 + '<p>Dùng <b>SJF</b>. (Slide 68)</p>', b: [
  ['Lúc 0 chỉ có P1', 'P1 lên CPU. SJF độc quyền, nên dù P2, P3, P4, P5 ngắn hơn lần lượt tới, P1 vẫn chạy một mạch tới lúc 10.'],
  ['Lúc 10: nhìn cả hàng', 'Đang chờ có P2 (1), P3 (2), P4 (1), P5 (5). Ngắn nhất là P2 và P4, bằng nhau thì đứa đến trước: P2, rồi P4, rồi P3, cuối cùng P5.' + VE.gantt([['P1', 0, 10, 0], ['P2', 10, 11, 1], ['P4', 11, 12, 3], ['P3', 12, 14, 2], ['P5', 14, 19, 4]])],
  ['Tính thời gian chờ', 'Kết thúc − lúc đến − dùng CPU. P1: 0. P2: 11 − 1 − 1 = 9. P3: 14 − 2 − 2 = 10. P4: 12 − 3 − 1 = 8. P5: 19 − 4 − 5 = 10.'],
  ['Lấy trung bình', '(0 + 9 + 10 + 8 + 10) / 5 = <b>7,4</b>.']] },
{ t: 'SRTN: cho chen ngang', de: '<p>Cùng đề đó:</p>' + DE_5 + '<p>Dùng <b>SRTN</b>. Mỗi khi có đứa mới đến, so nó với phần <b>còn lại</b> của đứa đang chạy. (Slide 73)</p>', b: [
  ['Lúc 1: P2 đến', 'P1 đã chạy 1, còn 9. P2 chỉ cần 1. Vì 1 &lt; 9 nên P2 chen vào, P1 quay về hàng.'],
  ['Lúc 2: P2 xong, P3 vừa đến', 'Trong hàng có P1 (còn 9) và P3 (2). Chọn P3.'],
  ['Lúc 3: P4 đến', 'P3 còn 1, P4 cần 1. Không ngắn hơn hẳn nên P3 được chạy tiếp, xong ở lúc 4.'],
  ['Lúc 4 trở đi', 'Trong hàng có P1 (9), P4 (1), P5 (5). Lần lượt P4, P5, rồi mới tới P1.' + VE.gantt([['P1', 0, 1, 0], ['P2', 1, 2, 1], ['P3', 2, 4, 2], ['P4', 4, 5, 3], ['P5', 5, 10, 4], ['P1', 10, 19, 0]])],
  ['Tính thời gian chờ', 'P1: 19 − 0 − 10 = 9. P2: 2 − 1 − 1 = 0. P3: 4 − 2 − 2 = 0. P4: 5 − 3 − 1 = 1. P5: 10 − 4 − 5 = 1.'],
  ['Lấy trung bình', '(9 + 0 + 0 + 1 + 1) / 5 = <b>2,2</b>, so với 7,4 của SJF. Cái giá là P1 phải chịu thiệt.']] }],

'3-2': [{ t: 'Từ đề bài tới kết luận', de: '<p>A giữ X, xin Y. B xin X và T. C giữ Y, xin Z và T. D giữ Z, xin Y. Hệ thống có bế tắc không, gồm ai? (Slide 19)</p>', b: [
  ['Đổi từng câu thành mũi tên', '“A giữ X” là X → A. “A xin Y” là A → Y. Làm tiếp: B → X, B → T, Y → C, C → Z, C → T, Z → D, D → Y.'],
  ['Vẽ sơ đồ', () => 'Tiến trình hình tròn, tài nguyên hình vuông.' + VE.do(9)],
  ['Đi theo mũi tên', () => 'Thử từ C: C → Z → D → Y → C. Quay lại đúng C, vậy là <b>có vòng kín</b>.' + VE.do(9, ['C', 'Z', 'D', 'Y'], ['C', 'Z', 'D', 'Y', 'C'])],
  ['Kết luận', '<b>C và D bế tắc.</b> A chờ Y mà Y nằm trong tay C, B chờ X mà X nằm trong tay A: cả hai không thuộc vòng nhưng cũng chờ mãi theo.']] },
{ t: 'Chạy tay giải thuật tìm vòng kín', de: '<p>Vẫn hệ 7 tiến trình ở slide 16: R → A, A → S, B → T, C → S, D → S, D → T, E → V, F → S, G → U, T → E, U → D, V → G, W → F. Lần lượt xét các nút R, A, B, C… Ghi danh sách L ở từng bước. (Slide 22 tới 25)</p>', b: [
  ['Bắt đầu từ R', 'L = [R]. Đi theo mũi tên tới A: L = [R, A]. Từ A tới S: L = [R, A, S].'],
  ['Gặp ngõ cụt thì lùi', 'S không có mũi tên đi ra. Lùi về A: L = [R, A]. A hết đường, lùi về R: L = [R]. R cũng hết đường, vậy nhánh này không có vòng.'],
  ['Bắt đầu lại từ A', 'Làm rỗng L. L = [A], rồi [A, S]. Lại ngõ cụt, lùi về A là hết. Không có vòng.'],
  ['Bắt đầu lại từ B', 'L = [B, T, E, V, G, U, D]. Tới D thì có hai đường: S và T, chọn cái nào trước cũng được.'],
  ['Nếu chọn S', 'S là ngõ cụt, lùi về D rồi đi tiếp sang T.'],
  ['Tới T', 'L = [B, T, E, V, G, U, D, <b>T</b>]. T xuất hiện hai lần nên <b>có vòng kín</b>, giải thuật dừng. Vòng là T → E → V → G → U → D → T, gồm các tiến trình <b>D, E, G</b>.']] }],

'3-5': [{ t: 'Có nên cấp cho P3 không?', de: '<p>Hệ thống có <b>12</b> chiếc của một loại tài nguyên, đang còn trống <b>3</b>:</p>' + VE.bang(['', 'Đang giữ', 'Cần tối đa'], [[VE.p(1), 4, 10], [VE.p(2), 3, 5], [VE.p(3), 2, 8]], 'be') + '<p>Trạng thái này có an toàn không? P3 xin thêm 2 chiếc thì có nên cấp không? (Đề tự ra, dạng bài trong sách)</p>', b: [
  ['Tính còn cần thêm', 'Lấy tối đa trừ đang giữ. P1: 10 − 4 = 6. P2: 5 − 3 = 2. P3: 8 − 2 = 6.'],
  ['Ai chạy xong được với 3 chiếc trống?', 'Chỉ P2, vì 2 ≤ 3. P2 chạy xong, trả lại 3 chiếc đang giữ. Còn trống 3 + 3 = <b>6</b>.'],
  ['Làm tiếp', '6 chiếc đủ cho P1. P1 xong, trả 4, còn trống 10. Giờ đủ cho P3. Có thứ tự <b>P2, P1, P3</b> nên trạng thái <b>an toàn</b>.'],
  ['Cấp thử 2 chiếc cho P3', 'P3 giữ 4, cần thêm 4. Còn trống <b>1</b>. Ba đứa cần 6, 2, 4: không đứa nào xong được với 1 chiếc.'],
  ['Kết luận', 'Cấp xong sẽ <b>không an toàn</b>, nên chưa cấp. Bắt P3 chờ, dù trong kho vẫn còn 3 chiếc.']] }],

'4-1b': [{ t: 'Chọn vùng trống nào?', de: '<p>Bộ nhớ có bốn vùng trống theo thứ tự <b>3, 8, 7, 10 MB</b>. Một tiến trình cần <b>6 MB</b>. (Slide 26)</p>', b: [
  ['Gạch bỏ vùng quá nhỏ', '3 &lt; 6 nên loại. Còn 8, 7, 10.'],
  ['First fit', 'Vùng đầu tiên đủ lớn tính từ trái: <b>8 MB</b>. Còn thừa 2 MB.'],
  ['Best fit', 'Vùng đủ lớn mà nhỏ nhất: <b>7 MB</b>. Còn thừa 1 MB.'],
  ['Worst fit', 'Vùng lớn nhất: <b>10 MB</b>. Còn thừa 4 MB, vẫn đủ cho một tiến trình nhỏ khác.']] }],

'4-2': [{ t: 'Đổi địa chỉ 381', de: '<p>Trang <b>512 byte</b>, mỗi ngăn nhớ <b>2 byte</b>. Bảng trang: trang 0 → khung 2, trang 1 → khung 6, trang 2 → khung 7, trang 3 → khung 9. Đổi địa chỉ logic <b>381</b> sang vật lý. (Slide 39)</p>', b: [
  ['Tính số ngăn trong một trang', 'Địa chỉ đếm theo <b>ngăn</b>, không phải theo byte. Một trang có 512 / 2 = <b>256 ngăn</b>. Đây là chỗ hay sai nhất.'],
  ['Tách địa chỉ', '381 chia 256 được thương 1, dư 125. Vậy trang p = <b>1</b>, độ dịch o = <b>125</b>.'],
  ['Tra bảng trang', 'Trang 1 nằm ở khung <b>6</b>.'],
  ['Ghép lại', 'Địa chỉ vật lý = 6 × 256 + 125 = 1536 + 125 = <b>1661</b>.']] },
{ t: 'Đề cho địa chỉ dạng nhị phân', de: '<p>Mỗi trang có <b>4 ngăn nhớ</b>. Bảng trang: trang 0 → khung 1, trang 1 → khung 3, trang 2 → khung 4, trang 3 → khung 6. Tìm địa chỉ vật lý của địa chỉ logic <b>0001</b> và <b>0110</b>. (Slide 35)</p>', b: [
  ['Mấy bit cho độ dịch?', 'Trang có 4 = 2² ngăn, nên <b>2 bit cuối</b> là độ dịch o. Hai bit đầu là số trang p.'],
  ['0001', 'Tách thành <b>00 | 01</b>: trang 0, độ dịch 1. Trang 0 ở khung 1. Địa chỉ vật lý = 1 × 4 + 1 = <b>5</b>.'],
  ['0110', 'Tách thành <b>01 | 10</b>: trang 1, độ dịch 2. Trang 1 ở khung 3. Địa chỉ vật lý = 3 × 4 + 2 = <b>14</b>.'],
  ['Kiểm tra bằng hình', 'Ngăn logic 1 chứa chữ b, ngăn vật lý 5 cũng chứa chữ b. Ngăn logic 6 chứa chữ g, ngăn vật lý 14 cũng chứa chữ g. Khớp.'],
  ['Làm nhanh ở hệ nhị phân', 'Chỉ cần thay số trang bằng số khung, giữ nguyên phần độ dịch. 00 | 01 thành 001 | 01 = 5. 01 | 10 thành 011 | 10 = 14.']] }],

'4-3': [{ t: 'So trước, cộng sau', de: '<p>Đoạn 0: cơ sở 219, dài 600. Đoạn 2: cơ sở 90, dài 100. Đổi hai địa chỉ logic <b>(0, 430)</b> và <b>(2, 500)</b>. (Slide 52)</p>', b: [
  ['(0, 430): so với độ dài', 'Đoạn 0 dài 600. Vì 430 &lt; 600 nên hợp lệ.'],
  ['(0, 430): cộng với cơ sở', '219 + 430 = <b>649</b>.'],
  ['(2, 500): so với độ dài', 'Đoạn 2 chỉ dài 100. Vì 500 ≥ 100 nên <b>lỗi truy cập</b>, dừng luôn. Cộng bừa ra 590 là sai, vì chỗ đó của đoạn khác.']] }],

'4-4': [{ t: 'Một chuỗi, ba thuật toán', de: '<p>Có <b>3 khung</b>, lần lượt cần các trang <b>1 2 3 1 4 1 2</b>. Đếm số lỗi trang của FIFO, LRU, OPT. Ô đỏ là vừa nạp vào (lỗi trang), ô xanh là đã có sẵn.</p>', b: [
  ['Bốn lần đầu giống nhau', 'Trang 1, 2, 3 chưa có nên lỗi ba lần và lấp đầy ba khung. Lần thứ tư cần trang 1: đã có, không lỗi. Tới trang 4 thì hết khung, phải đuổi một đứa. Từ đây mỗi thuật toán một khác.'],
  ['FIFO', () => 'Đuổi đứa vào trước nhất, là trang 1. Xui là ngay sau đó lại cần 1, phải nạp lại.' + VE.trang([1, 2, 3, 1, 4, 1, 2], 3, 'FIFO') + 'Tổng <b>6 lỗi</b>.'],
  ['LRU', () => 'Nhìn về quá khứ: trang 1 vừa dùng, trang 3 dùng trước đó, trang 2 lâu nhất chưa đụng tới. Đuổi 2.' + VE.trang([1, 2, 3, 1, 4, 1, 2], 3, 'LRU') + 'Tổng <b>5 lỗi</b>.'],
  ['OPT', () => 'Nhìn về tương lai: sắp cần 1, rồi 2, còn 3 thì không cần nữa. Đuổi 3.' + VE.trang([1, 2, 3, 1, 4, 1, 2], 3, 'OPT') + 'Tổng <b>4 lỗi</b>, ít nhất có thể.']] }],

'5-3b': [{ t: 'Ô này ứng với byte nào?', de: '<p>Chế độ văn bản, 80 cột × 25 dòng, mỗi ô 2 byte. Ô ở <b>dòng 2, cột 5</b> dùng những byte nào của bộ nhớ hiển thị?</p>', b: [
  ['Đếm số ô đứng trước nó', 'Trước nó có trọn 1 dòng, tức 80 ô, và 4 ô cùng dòng. Tổng <b>84 ô</b>. Viết thành công thức: (2 − 1) × 80 + (5 − 1) = 84.'],
  ['Nhân với 2 byte', '84 × 2 = 168. Vì byte đếm từ 0 nên ô này bắt đầu đúng ở <b>byte 168</b>.'],
  ['Kết quả', 'Ô dùng byte <b>168</b> (mã ASCII của chữ) và byte <b>169</b> (màu).']] }],

'5-4': [{ t: 'Một đề, ba cách đi', de: '<p>Đầu đọc đang ở cylinder <b>11</b>. Các yêu cầu đến theo thứ tự: <b>1, 36, 16, 34, 9, 12</b>. Cánh tay phải chạy qua bao nhiêu cylinder? (Slide 88)</p>', b: [
  ['FCFS: đúng thứ tự đến', '11 → 1 → 36 → 16 → 34 → 9 → 12. Cộng từng quãng: 10 + 35 + 20 + 18 + 25 + 3 = <b>111</b>.'],
  ['SSF: chỗ gần nhất trước', 'Từ 11, gần nhất là 12. Từ 12 thì 9 (cách 3) gần hơn 16 (cách 4). Từ 9 thì 16 (cách 7) gần hơn 1 (cách 8). Cứ thế: 11 → 12 → 9 → 16 → 1 → 34 → 36. Tổng 1 + 3 + 7 + 15 + 33 + 2 = <b>61</b>.'],
  ['Thang máy, hướng UP', 'Đi lên trước: 12, 16, 34, 36. Hết yêu cầu phía trên mới quay xuống: 9, 1. Tổng 1 + 4 + 18 + 2 + 27 + 8 = <b>60</b>.'],
  ['Nếu đề cho thời gian', 'Đề ghi “8 ms mỗi cylinder” thì nhân thêm: 60 × 8 = 480 ms. Đáp số phải là mili giây.']] }],

'6-3': [{ t: 'Phân khu FAT-12 to nhất bao nhiêu?', de: '<p>FAT-12, mỗi khối <b>4 KB</b>. Phân khu lớn nhất có thể là bao nhiêu?</p>', b: [
  ['Đếm được bao nhiêu khối', 'FAT-12 dùng 12 bit để đánh số khối, nên có 2¹² = <b>4096 khối</b>.'],
  ['Nhân với cỡ khối', '4096 × 4 KB = 16 384 KB.'],
  ['Đổi đơn vị', 'Chia 1024: 16 384 / 1024 = <b>16 MB</b>. Tính nhanh bằng số mũ: 2¹² × 2² KB = 2¹⁴ KB = 2⁴ MB.']] }],

'7-1': [{ t: 'Từ câu chữ ra con số', de: '<p>Chủ được làm mọi thứ, nhóm được đọc và chạy, người ngoài không được gì. Gõ <code>chmod</code> mấy?</p>', b: [
  ['Chủ', 'Đọc 4 + ghi 2 + chạy 1 = <b>7</b>.'],
  ['Nhóm', 'Đọc 4 + chạy 1 = <b>5</b>.'],
  ['Người ngoài', 'Không có gì = <b>0</b>.'],
  ['Ghép lại', '<code>chmod 750 file</code>. Đi ngược lại cũng vậy: gặp 644 thì tách 6 = 4 + 2 (đọc, ghi), 4 (đọc), 4 (đọc).']] }],

'7-4': [{ t: 'Dựng máy chủ web từ đầu', de: '<p>Tình huống ở slide 28: tạo user, phân quyền thư mục, bật Web Server, đặt IP tĩnh, bật tường lửa UFW trên máy chủ Ubuntu. Người quản web tên <b>an</b>, nhóm <b>web</b>, thư mục <code>/var/www/congty</code>.</p>', b: [
  ['Tạo nhóm và user', '<code>sudo groupadd web</code> tạo nhóm. <code>sudo adduser an</code> tạo user, máy hỏi mật khẩu. <code>sudo usermod -aG web an</code> cho an vào nhóm web. Nhớ có chữ a trong <code>-aG</code>, thiếu nó là an bị đá khỏi các nhóm cũ.'],
  ['Tạo thư mục và phân quyền', '<code>sudo mkdir -p /var/www/congty</code>, rồi <code>sudo chown an:web /var/www/congty</code> và <code>sudo chmod 2775 /var/www/congty</code>. 775: chủ và nhóm toàn quyền, người ngoài chỉ đọc và vào. Số 2 ở đầu là SGID: file mới tạo trong đó tự thuộc nhóm web.'],
  ['Bật web server', '<code>sudo apt update</code>, <code>sudo apt install nginx</code>, <code>sudo systemctl enable --now nginx</code>. enable để tự chạy khi khởi động, --now để chạy luôn. Xem bằng <code>systemctl status nginx</code>.'],
  ['Đặt IP tĩnh', 'Sửa file trong <code>/etc/netplan/</code>, <code>sudo netplan try</code>, ổn thì <code>sudo netplan apply</code>.'],
  ['Bật tường lửa', '<code>sudo ufw allow 22/tcp</code>, <code>sudo ufw allow 80/tcp</code>, rồi mới <code>sudo ufw enable</code>. Mở cổng 22 trước để khỏi tự nhốt mình.'],
  ['Kiểm tra và chụp màn hình', '<code>ls -ld /var/www/congty</code> xem quyền, <code>ip addr</code> xem địa chỉ, <code>ss -tulpn</code> xem cổng 22 và 80 đang mở, <code>sudo ufw status</code>, <code>journalctl -u nginx</code> xem nhật ký. Mở trình duyệt gõ địa chỉ IP là thấy trang nginx.']] }]
};
if (typeof module !== 'undefined') module.exports = { MAU, VE };
