// Hình động bổ sung cho chương 4 tới 7 (đi với ly2.js).
{
const { HINH: Z, HV } = Dong, { MAU: C, NEN, VIEN, DO, XANH, chu, ma, o, vung, bien, bien2, nhan, phieu, P, dai, cua, tin, x, ok, tron, net, mui, tep, dia, may, mayIn, banPhim, nguoi, chuong, khoa, xoay, sang } = HV;
const LA = '#1c8a4c', XAM = '#7f8da1', MO = 'var(--mut)', INK = 'var(--ink)', XX = 'var(--link)', CO = 'var(--cobg)', S = '#e8ecf3', SX = '#5fd08a';
const kh = (w, h, t, m, z = 19) => o(w, h, t, { f: m, c: '#fff', s: 'none', r: 4, z });
const ve = (c, m, d = .6, t = 0) => { const k = c.v(m, 0, 0, { d: 0 }); c.m(k, { d: 1 }, d, t); return k; };
const giuCach = s => s.replace('<text', '<text xml:space="preserve"');
const so = (t, z = 24, m = INK) => ma(t, z, m, 'middle');
const kyTu = (t, m = C[1]) => `<rect class="hh" x="-15" y="-17" width="30" height="34" rx="5" fill="${m}" stroke="#fff" stroke-width="2"/>${chu(t, 20, '#fff', 'middle', 700)}`;
/* khung code: các dòng + vệt sáng chạy theo dòng */
const khungMa = (c, X, Y, w, L, z = 17, b = 25) => { c.v(`<rect width="${w}" height="${L.length * b + 20}" rx="10" fill="#171b22"/>`, X, Y); const v = c.v(`<rect width="${w - 8}" height="${b}" rx="5" fill="#f6c13a" opacity=".32"/>`, X + 4, Y + 10, 0); L.forEach((t, i) => c.v(giuCach(ma(t, z, S)), X + 12, Y + 10 + b * (i + .5))); return (i, d = .18) => { c.m(v, { o: 1 }, .01); c.m(v, { y: Y + 10 + b * i }, d); }; };

/* ===== 4-0 ===== */
Z['4-0.0'] = c => {
  const T = [['thanh ghi', 96, C[1]], ['cache', 150, C[1]], ['bộ nhớ chính (RAM)', 204, C[1]], ['đĩa từ, CD, DVD', 262, C[0]], ['băng từ', 320, C[2]]].map(([t, w, m], i) => c.v(kh(w, 42, t, m, i ? 18 : 17), 190, 44 + i * 47));
  c.s('Càng lên cao càng nhanh và càng nhỏ. Càng xuống thấp càng chậm và càng chứa được nhiều.', '0', () => { ve(c, mui(390, 250, 390, 40, DO, 0, 5), 1); c.v(chu('nhanh hơn', 19, INK, 'start'), 406, 60); ve(c, mui(530, 40, 530, 250, XX, 0, 5), 1, .8); c.v(chu('to hơn', 19, INK, 'start'), 546, 236); c.n(2.2); });
  c.s('Trong bảng mạch: thanh ghi, cache, RAM.', '1', () => { c.v(sang(222, 148), 190, 92); T.slice(0, 3).forEach((k, i) => c.nhay(k, .2 + i * .3)); c.v(nhan('trong bảng mạch', C[1]), 470, 92); c.n(1.4); });
  c.s('Ngoài bảng mạch: đĩa từ, CD, DVD, Blu-ray.', '2', () => { c.v(sang(280, 52), 190, 185); c.nhay(T[3], .2); c.v(nhan('ngoài bảng mạch', C[0]), 470, 185); c.n(1.2); });
  c.s('Off-line: băng từ, cất trong tủ, cần thì mang ra lắp.', '3', () => { c.v(sang(336, 52), 190, 232); c.nhay(T[4], .2); c.v(nhan('off-line', C[2]), 480, 232); c.n(1.2); });
  c.s('Chương trình nằm trên đĩa phải leo lên RAM thì CPU mới với tới.', '4', () => { const p = c.v(tep('', XANH, 34, 42), 38, 185); c.v(bien(96, 80, 'CPU', 22), 520, 110); c.n(.5); c.m(p, { y: 138 }, .8); c.n(1); c.nhay(T[2]); [0, 1, 2].forEach(i => { c.g(300, 138, 466, 116, tin(C[1]), .4); c.n(.45); }); });
  c.s('Ba bus: địa chỉ nói ngăn nào, dữ liệu chở nội dung, điều khiển nói đọc hay ghi.', '5', () => { c.an(T); c.n(.3); c.v(bien(110, 210, 'CPU', 24), 80, 150); c.v(vung(120, 210, 'RAM'), 500, 45); [['địa chỉ', '12', XAM], ['dữ liệu', '65', C[4]], ['điều khiển', 'đọc', '#b8860b']].forEach(([t, v, m], i) => { const y = 90 + i * 64; c.v(`<rect y="-9" width="350" height="18" rx="4" fill="${m}" opacity=".55"/>`, 142, y); c.v(chu(t, 18, INK), 316, y - 24); const d = i === 1; c.g(d ? 470 : 160, y, d ? 160 : 470, y, nhan(v, m), .9, d ? 1.5 : i * .15); }); c.n(2.9); });
};
Z['4-0.1'] = c => {
  const hop = (t, X, y, f = NEN) => c.v(o(t.length > 10 ? 164 : 132, 48, t, { z: 18, f, r: 5, ...(f !== NEN ? { c: '#fff', s: 'none' } : {}) }), X, y, 0), vg = (t, X, y) => c.v(tron(38, t, { f: XANH, s: 'none', c: '#fff', z: 17 }), X, y, 0);
  const ng = hop('main.cpp', 84, 60), d = vg('Dịch', 214, 60), dt = hop('main.o', 344, 60, C[0]), khac = hop('math.o', 344, 136, C[2]), lk = vg('Liên kết', 492, 98);
  c.s('Dịch: từ chương trình nguồn ra modul đối tượng, toàn mã máy.', '0.0', () => { c.hien(ng); c.n(.5); ve(c, mui(152, 60, 174, 60)); c.hien(d, .2); c.n(.6); c.g(214, 60, 280, 60, tin(C[0]), .4); ve(c, mui(254, 60, 276, 60)); c.hien(dt, .4); c.n(1); }, 1);
  c.s('Liên kết: ghép với các modul đối tượng khác, ra modul thực hiện là file chạy được.', '0.1', () => { c.hien(khac); c.n(.5); ve(c, mui(412, 66, 452, 86)); ve(c, mui(412, 130, 452, 112)); c.hien(lk, .3); c.n(.9); }, 1);
  const th = hop('app (chạy được)', 520, 200, C[1]); c.m(th, { s: 1 }, .01);
  const nap = vg('Nạp', 344, 236), ram = c.v(vung(176, 96, 'bộ nhớ trong'), 26, 190, 0), app = c.v(kh(140, 44, 'app', C[1]), 114, 252, 0);
  c.s('Nạp: đưa vào bộ nhớ trong, đổi địa chỉ logic sang vật lý, rồi thi hành.', '0.2', () => { c.hien(th); ve(c, mui(494, 134, 510, 170)); c.n(.7); ve(c, mui(450, 210, 382, 230)); c.hien(nap, .3); c.n(.7); c.hien(ram); ve(c, mui(308, 238, 210, 246)); c.n(.6); c.hien(app); c.nhay(app, .2); c.n(.7); });
  c.s('Liên kết động: thư viện dùng chung để riêng, lúc chạy mới nạp vào rồi nối với app.', '1', () => { c.an([ng, d, dt, khac, lk, th, nap, ram, app]); c.n(.3); c.v(vung(300, 230, 'bộ nhớ trong'), 60, 36); c.v(kh(240, 56, 'app', C[1], 21), 210, 104); const t = c.v(kh(240, 56, 'thư viện .dll', C[2], 20), 520, 216, { s: .7 }); c.v(chu('trên đĩa', 18, MO), 520, 264); c.n(.6); c.m(t, { x: 210, y: 216, s: 1 }, .9); c.n(1); ve(c, mui(210, 134, 210, 184, DO, 0, 5)); c.n(.8); });
};
Z['4-0.2'] = c => {
  const M = [['12', 'ADD [40]'], ['16', 'STORE [44]']], W = c.v(vung(236, 268, 'bộ nhớ'), 384, 16), D = [...M, ['40', '3'], ['44', ' ']].map(([a, t], i) => { const y = 72 + i * 56; c.v(ma(a, 19, MO, 'end'), 434, y); return c.v(o(166, 42, t, { ma: 1, r: 0, z: 18 }), 528, y); });
  c.v(vung(270, 268, 'CPU'), 20, 16); c.v(chu('PC', 20, INK, 'start', 700), 44, 76); const pc = c.v(o(130, 40, '12', { ma: 1 }), 190, 76); c.v(chu('lệnh', 20, INK, 'start', 700), 44, 130); const ir = c.v(o(130, 40, ' ', { ma: 1, z: 17 }), 190, 130); c.v(chu('AX', 20, INK, 'start', 700), 44, 184); const ax = c.v(o(130, 40, '7', { ma: 1 }), 190, 184); c.v(chu('số cần tính', 18, INK, 'start', 700), 44, 238); const op = c.v(o(90, 40, ' ', { ma: 1 }), 210, 238);
  c.s('Lấy lệnh: PC đang ghi 12, nên lấy lệnh ở ngăn 12 về.', '0.0', () => { c.nhay(pc); c.n(.4); c.g(260, 76, 440, 72, nhan('12'), .5); c.n(.6); c.nhay(D[0]); c.g(440, 72, 200, 130, nhan('ADD', C[0]), .7, .2); c.n(1); c.m(ir, { t: 'ADD [40]' }, .01); c.nhay(ir); c.n(.4); });
  c.s('Giải mã: đây là lệnh cộng, số cần cộng nằm ở ngăn 40.', '0.1', () => { c.v(sang(142, 52), 190, 130); c.nhay(ir, .3); c.n(1.2); });
  c.s('Lấy toán hạng: mang số 3 từ ngăn 40 về.', '0.2', () => { c.nhay(D[2]); c.g(440, 184, 220, 238, nhan('3', C[2]), .8, .2); c.n(1.1); c.m(op, { t: '3' }, .01); c.nhay(op); c.n(.3); });
  c.s('Thực hiện: 7 + 3 = 10. PC nhảy sang lệnh kế tiếp, ngăn 16.', '0.3', () => { c.nhay(ax); c.nhay(op); c.n(.5); c.m(ax, { t: '10' }, .01); c.nhay(ax); c.n(.6); c.m(pc, { t: '16' }, .01); c.nhay(pc); c.n(.6); });
  c.s('Lệnh sau là STORE: cất 10 vào ngăn 44.', '0.4', () => { c.m(ir, { t: 'STORE [44]' }, .01); c.m(op, { t: ' ' }, .01); c.nhay(ir); c.n(.5); c.g(260, 184, 520, 240, nhan('10', LA), .9); c.n(1); c.m(D[3], { t: '10' }, .01); c.nhay(D[3]); c.n(.5); });
  c.s('Trên máy Intel, PC là cặp CS:IP. Chạy hết thì vùng nhớ được trả lại.', '1', () => { c.nhay(pc); c.v(nhan('CS:IP', XANH), 254, 40); c.n(1); D.forEach((k, i) => c.m(k, { t: ' ' }, .01, .4 + i * .15)); c.n(1.2); });
};

/* ===== 4-4: sáu bước ===== */
Z['4-4.2'] = c => {
  c.v(kh(110, 42, 'tiến trình', C[0], 18), 72, 40); c.v(vung(150, 170, 'bảng trang'), 16, 112); c.v(chu('khung', 17, MO), 92, 156); c.v(chu('M', 17, MO, 'middle', 700), 140, 156); const B = [['4', '1'], ['–', '0'], ['6', '1']].map((r, i) => { const y = 184 + i * 34; c.v(chu(i, 18, MO), 40, y); return r.map((t, j) => c.v(so(t, 20), j ? 140 : 92, y)); });
  const hd = c.v(bien2(130, 60, 'Hệ', 'điều hành', 17), 280, 48); c.v(chu('RAM', 18, MO), 390, 100); const R = [['4', 'A', C[0]], ['5', '', ''], ['6', 'C', C[2]]].map(([n, t, m], i) => { const y = 136 + i * 52; c.v(chu(n, 18, MO), 318, y); return c.v(t ? kh(110, 44, 'trang ' + t, m, 18) : o(110, 44, '', { r: 4, gach: 1 }), 390, y); });
  c.v(dia('Đĩa', 116, 130), 564, 170); const b = c.v(kh(84, 34, 'trang B', C[1], 17), 564, 176);
  const co = c.v(kh(110, 44, 'trang B', C[1], 18), 390, 188, 0);
  c.s('1. Cần trang số 1 (trang B). Tra bảng trang: M = 0, tức là chưa có trong bộ nhớ.', '0.0', () => { ve(c, mui(72, 64, 72, 108, XX, 0, 4)); c.n(.5); c.v(sang(142, 34), 91, 218); c.nhay(B[1][1], .3); c.n(1.1); });
  c.s('2. Phần cứng phát ngắt, gọi hệ điều hành vào xử lý.', '0.1', () => { c.g(150, 200, 250, 84, chuong(), .8); c.n(.9); c.nhay(hd); c.v(nhan('thiếu trang', DO), 430, 48); c.n(.9); });
  c.s('3. Tìm khung trống: khung 5 đang bỏ không.', '0.2', () => { ve(c, mui(300, 80, 344, 172, XX, 0, 4)); c.n(.6); c.v(sang(122, 54), 390, 188); c.n(.9); });
  c.s('4. Đọc trang B từ đĩa vào khung 5. Đây là bước lâu nhất.', '0.3', () => { const k = c.v(kh(110, 44, 'trang B', C[1], 18), 564, 176, { s: .75 }); c.m(k, { x: 390, y: 188, s: 1 }, 1.6, .2); c.n(1.9); c.hien(co); c.n(.4); });
  c.s('5. Sửa bảng trang: trang 1 nằm ở khung 5, M = 1.', '0.4', () => { c.m(B[1][0], { t: '5' }, .01, .3); c.nhay(B[1][0], .3); c.m(B[1][1], { t: '1' }, .01, .8); c.nhay(B[1][1], .8); c.n(1.5); });
  c.s('6. Chạy lại đúng lệnh lúc nãy. Lần này tra ra khung 5, đọc được.', '0.5', () => { ve(c, mui(72, 64, 72, 108, XX, 0, 4)); c.n(.5); ve(c, mui(162, 218, 330, 194, LA, 0, 5)); c.n(.7); c.v(ok(15), 454, 166); c.n(.6); });
  c.s('Bước 3 mà hết khung trống thì phải đuổi một trang ra trước, rồi mới nạp vào.', '1', () => { c.m(R[2], { x: 564, y: 230, s: .7 }, 1, .4); c.m(B[2][1], { t: '0' }, .01, 1); c.nhay(B[2][1], 1); c.n(1.8); });
};

/* ===== 5-1b: ba đoạn code ===== */
const inChuoi = (c, X, y) => { c.v(mayIn(''), X, y); c.v(o(140, 40, '', { f: '#fff', r: 3 }), X, y + 62); return c.v(ma(' ', 21, '#1a1d28', 'middle'), X, y + 62); };
Z['5-1.2'] = c => {
  const tro = khungMa(c, 16, 14, 372, ['copy_from_user(buffer,p,count);', 'for (i = 0; i < count; i++) {', '  while (*status != READY) ;', '  *data = p[i];', '}', 'return_to_user();'], 17);
  c.v(o(170, 50, '', { r: 5 }), 101, 232); c.v(chu('người dùng', 17, MO), 101, 276); const u = c.v(ma('ABCDEFGH', 20, INK, 'middle'), 101, 232); c.v(o(170, 50, '', { r: 5, f: CO }), 303, 232); c.v(chu('trong nhân: p', 17, MO), 303, 276); const p = c.v(ma(' ', 20, INK, 'middle'), 303, 232);
  const cpu = c.v(bien(100, 56, 'CPU', 21), 510, 42), ra = inChuoi(c, 510, 150);
  c.s('Chuỗi ABCDEFGH đang nằm trong bộ đệm của tiến trình. Nó gọi hệ điều hành xin in.', '0.0', () => { c.nhay(u, .2); c.n(1.4); });
  c.s('Chép chuỗi sang bộ đệm p trong nhân.', '0.1', () => { tro(0); c.g(190, 232, 230, 232, tin(C[0]), .5, .2); c.n(.8); c.m(p, { t: 'ABCDEFGH' }, .01); c.nhay(p); c.n(.5); });
  const hoi = (lan) => { tro(2); for (let i = 0; i < lan; i++) { c.g(510, 72, 510, 124, nhan('xong chưa?', C[4], 17), .28); c.m(cpu, { s: 1.05 }, .1); c.m(cpu, { s: 1 }, .1, .12); c.n(.42); } };
  c.s('Hỏi máy in: sẵn sàng chưa? Chưa thì hỏi lại. CPU quay tại chỗ, không làm gì khác được.', '0.2', () => { hoi(6); });
  c.s('Sẵn sàng thì gửi một chữ. In được A, chữ tiếp theo là B.', '0.3', () => { tro(3); c.g(340, 232, 510, 160, kyTu('A'), .6); c.n(.7); c.m(ra, { t: 'A' }, .01); c.nhay(ra); c.n(.6); });
  c.s('Lặp lại cho từng chữ. In được 8 chữ thì CPU đã hỏi không biết bao nhiêu lần.', '0.4', () => { 'BCDEFGH'.split('').forEach((t, i) => { hoi(i < 2 ? 2 : 1); tro(3, .05); c.m(ra, { t: 'ABCDEFGH'.slice(0, i + 2) }, .01, .1); c.n(.2); }); tro(5); c.n(.6); });
};
Z['5-1.3'] = c => {
  const L = [], g = (...a) => { const k = c.v(...a); L.push(k); return k; }; const t0 = 0;
  const a = khungMa(c, 14, 12, 330, ['copy_from_user(buffer,p,count);', 'enable_interrupts();', 'while (*status != READY) ;', '*data = p[0];', 'scheduler();'], 16, 23), b = khungMa(c, 14, 154, 330, ['if (count == 0) unblock_user();', 'else { *data=p[i]; count--; i++; }', 'acknowledge_interrupt();', 'return_from_interrupt();'], 15, 23);
  const cpu = c.v(bien(120, 50, 'CPU', 20), 444, 40), viec = c.v(nhan('lời gọi hệ thống', C[0], 17), 444, 86), ra = inChuoi(c, 566, 150);
  c.s('Chép chuỗi vào nhân, bật ngắt lên.', '1.0', () => { a(0); c.n(.8); a(1); c.n(.8); });
  c.s('Gửi chữ đầu tiên khi máy in chấp nhận.', '1.1', () => { a(2); c.n(.7); a(3); c.g(464, 60, 566, 140, kyTu('A'), .6); c.n(.8); c.m(ra, { t: 'A' }, .01); });
  c.s('Rồi gọi bộ điều độ. CPU đi chạy tiến trình khác, không đứng canh.', '1.2', () => { a(4); c.n(.5); c.m(viec, { t: 'chạy P2' }, .01); for (let i = 0; i < 4; i++) { c.m(cpu, { s: 1.06 }, .14, i * .36); c.m(cpu, { s: 1 }, .16, i * .36 + .15); } c.n(1.7); });
  const ngat = (t, s, d = 1) => { c.g(566, 110, 464, 60, chuong(), .5 * d); c.n(.55 * d); c.m(viec, { t: 'xử lý ngắt' }, .01); b(1); c.n(.35 * d); c.g(464, 60, 566, 140, kyTu(t), .45 * d); c.n(.5 * d); c.m(ra, { t: s }, .01); b(2); c.n(.25 * d); b(3); c.m(viec, { t: 'chạy P2' }, .01, .2); c.n(.45 * d); };
  c.s('Máy in xong chữ A thì gửi ngắt. Thủ tục ngắt gửi chữ B, giảm count, tăng i.', '3.1', () => { ngat('B', 'AB', 1.3); });
  c.s('Báo đã xử lý xong ngắt, rồi quay về tiến trình đang chạy dở. Mỗi chữ một lần như vậy.', '3.2', () => { ngat('C', 'ABC'); ngat('D', 'ABCD', .8); });
  c.s('In hết rồi, count = 0: đánh thức tiến trình người dùng.', '3.0', () => { c.m(ra, { t: 'ABCDEFGH' }, .01); c.g(566, 110, 464, 60, chuong(), .5); c.n(.6); b(0); c.m(viec, { t: 'đánh thức P1' }, .01); c.nhay(cpu); c.n(1.1); });
};
Z['5-1.4'] = c => {
  const a = khungMa(c, 14, 20, 330, ['copy_from_user(buffer,p,count);', 'set_up_DMA_controller();', 'scheduler();'], 16, 26), b = khungMa(c, 14, 168, 330, ['acknowledge_interrupt();', 'unblock_user();', 'return_from_interrupt();'], 16, 26);
  const cpu = c.v(bien(110, 50, 'CPU', 20), 432, 40), viec = c.v(nhan('lời gọi hệ thống', C[0], 17), 444, 86), d = c.v(bien2(110, 56, 'DMA', 'controller', 17), 432, 190), n = c.v(chu(' ', 19, INK, 'middle', 700), 432, 238), ra = inChuoi(c, 566, 150);
  c.s('Chép chuỗi vào nhân.', '1.0', () => { a(0); c.n(1); });
  c.s('Dặn DMA controller: chuỗi ở đây, dài 8 chữ, gửi ra máy in giúp.', '1.1', () => { a(1); c.g(432, 66, 432, 160, nhan('p, 8 byte', C[1], 17), .8); c.n(.9); c.m(n, { t: 'còn 8' }, .01); c.nhay(d); c.n(.6); });
  c.s('CPU đi chạy tiến trình khác. DMA tự gửi từng chữ, không gọi CPU lần nào.', '1.2', () => { a(2); c.m(viec, { t: 'chạy P2' }, .01, .2); c.n(.4); 'ABCDEFGH'.split('').forEach((t, i) => { c.g(486, 180, 558, 150, kyTu(t), .26); c.n(.3); c.m(ra, { t: 'ABCDEFGH'.slice(0, i + 1) }, .01); c.m(n, { t: 'còn ' + (7 - i) }, .01); if (i % 2) { c.m(cpu, { s: 1.05 }, .1); c.m(cpu, { s: 1 }, .1, .1); } }); });
  c.s('Xong cả chuỗi mới có một ngắt duy nhất.', '3.0', () => { c.g(432, 160, 432, 66, chuong(), .7); c.n(.8); c.m(viec, { t: 'xử lý ngắt' }, .01); b(0); c.n(.7); });
  c.s('Đánh thức tiến trình đã nhờ in, rồi trở về việc đang làm.', '3.1 3.2', () => { b(1); c.m(viec, { t: 'đánh thức P1' }, .01); c.n(1); b(2); c.m(viec, { t: 'chạy tiếp P2' }, .01); c.n(.8); });
};

/* ===== 5-2: có và không có DMA ===== */
const bonHop = (c, dma) => { const H = {}; c.v('<rect width="600" height="12" rx="4" fill="#7f8da1"/>', 20, 252); H.cpu = c.v(bien(104, 60, 'CPU', 21), 80, 150); if (dma) { H.dma = c.v(vung(124, 126, 'DMA'), 160, 92); } H.ctl = c.v(vung(150, 126, 'Controller đĩa'), 312, 92); H.dem = c.v(o(110, 44, '', { r: 4 }), 387, 168); c.v(chu('bộ đệm', 17, MO), 387, 204); H.dia = c.v(dia('', 70, 46), 387, 40); H.ram = c.v(vung(124, 126, 'Bộ nhớ'), 496, 92); [80, ...(dma ? [222] : []), 387, 558].forEach((X, i) => c.v(net(`M${X} ${X === 80 ? 182 : 220}V252`, '#7f8da1', 8))); return H; };
Z['5-2.2'] = c => {
  const khoi = (t = '') => kh(26, 30, t, C[1], 16);
  const o4 = (X, Y) => [0, 1, 2, 3].map(i => [X - 39 + i * 26, Y]);
  c.s('Không có DMA: controller đọc một khối từ đĩa vào bộ đệm của nó.', '1.0', () => { bonHop(c); o4(387, 168).forEach(([X, y], i) => { const k = c.v(khoi(), 387, 60, 0); c.m(k, { o: 1 }, .05, .3 + i * .3); c.m(k, { x: X, y }, .5, .35 + i * .3); }); c.n(2); });
  c.s('Kiểm tra lỗi xong, nó phát ngắt gọi CPU.', '1.1', () => { bonHop(c); o4(387, 168).forEach(([X, y]) => c.v(khoi(), X, y)); c.v(ok(13), 452, 146); c.n(.6); c.g(387, 252, 80, 252, chuong(), .9); c.n(1); c.g(80, 246, 80, 184, chuong(), .4); c.n(.6); });
  c.s('CPU phải tự tay chép từng phần từ bộ đệm vào bộ nhớ.', '1.2', () => { const H = bonHop(c), K = o4(387, 168).map(([X, y]) => c.v(khoi(), X, y)); K.forEach((k, i) => { c.m(k, { x: 80, y: 224 }, .4); c.m(H.cpu, { s: 1.06 }, .1, .4); c.m(H.cpu, { s: 1 }, .1, .5); c.m(k, { x: 519 + i * 26, y: 168 }, .55, .5); c.n(1.1); }); });
  let H; const nen = () => { H = bonHop(c, 1); const t = c.v(ma('đ.chỉ 100', 17, INK, 'middle'), 222, 146), n = c.v(ma('đếm 4', 17, INK, 'middle'), 222, 180); return [t, n]; };
  c.s('Có DMA: CPU ghi địa chỉ và số byte vào thanh ghi của DMA, bảo controller đĩa đọc vào bộ đệm và kiểm tra checksum.', '3.0', () => { const [t, n] = nen(); c.g(130, 140, 200, 146, nhan('100, 4', C[0], 17), .7); c.nhay(t, .8); c.nhay(n, .8); c.n(1.1); c.g(80, 252, 387, 252, nhan('đọc đĩa', C[0], 17), .8); c.n(.9); o4(387, 168).forEach(([X, y], i) => { const k = c.v(khoi(), 387, 60, 0); c.m(k, { o: 1 }, .05, i * .15); c.m(k, { x: X, y }, .4, .05 + i * .15); }); c.n(1); c.v(ok(13), 452, 146); });
  c.s('DMA xin controller đĩa đưa dữ liệu ra.', '3.1', () => { nen(); o4(387, 168).forEach(([X, y]) => c.v(khoi(), X, y)); c.g(222, 252, 387, 252, nhan('đọc', C[4], 17), .8, .2); c.n(1.3); c.nhay(H.dem); c.n(.3); });
  c.s('Dữ liệu đi thẳng từ bộ đệm vào bộ nhớ, không qua CPU.', '3.2', () => { nen(); const K = o4(387, 168).map(([X, y]) => c.v(khoi(), X, y)); c.m(K[0], { y: 252 }, .3, .2); c.m(K[0], { x: 519 }, .6, .5); c.m(K[0], { y: 168 }, .3, 1.1); c.n(1.7); });
  c.s('Controller đĩa báo ACK. DMA tăng địa chỉ, giảm bộ đếm. Lặp tới khi đếm về 0 thì gửi ngắt cho CPU.', '3.3', () => { const [t, n] = nen(), K = o4(387, 168).map(([X, y], i) => c.v(khoi(), i ? X : 519, y)); for (let i = 0; i < 4; i++) { if (i) { c.m(K[i], { x: 519 + i * 26 }, .4); c.n(.42); } c.g(387, 252, 222, 252, nhan('ACK', LA, 17), .35); c.n(.4); c.m(t, { t: 'đ.chỉ ' + (101 + i) }, .01); c.m(n, { t: 'đếm ' + (3 - i) }, .01); c.nhay(n); c.n(.25); } c.g(222, 252, 80, 252, chuong(), .5); c.n(.55); c.g(80, 246, 80, 184, chuong(), .35); c.n(.6); });
};

/* ===== 5-2b: ngắt ===== */
Z['5-2.3'] = c => {
  const cpu = c.v(bien(130, 150, 'CPU', 26), 90, 140), ch = c.v(vung(150, 210, 'chip ngắt'), 260, 34), D = [['Đĩa', () => dia('', 54, 34), 50], ['Bàn phím', () => banPhim(''), 116], ['Đồng hồ', () => tron(21, '', { f: '#fff' }) + '<path d="M0-13V0L9 6" fill="none" stroke="#1a1d28" stroke-width="3" stroke-linecap="round"/>', 180], ['Máy in', () => mayIn(''), 248]].map(([t, f, y], i) => { c.v(f(), 502, y, { s: .78 }); c.v(chu(t, 17, MO, 'start'), 546, y); c.v(net(`M412 ${88 + i * 40}L460 ${y}`, VIEN, 3)); return c.v(o(96, 30, '', { r: 4 }), 335, 88 + i * 40); });
  c.s('Máy in làm xong việc, gửi tín hiệu tới chip điều khiển ngắt.', '0.0', () => { c.g(460, 248, 412, 208, tin(), .7, .2); c.n(1); c.m(D[3], { f: DO }, .1); c.nhay(D[3]); c.n(.7); });
  c.s('Chip phát ngắt cho CPU. CPU đang làm gì cũng phải dừng.', '0.1', () => { ve(c, mui(256, 174, 162, 174, DO, 0, 5)); c.g(256, 174, 170, 174, chuong(), .7); c.n(.9); c.nhay(cpu); c.n(.6); });
  c.s('CPU báo lại là đã nhận, rồi chạy trình xử lý ngắt của máy in.', '0.2', () => { ve(c, mui(158, 96, 256, 96, LA, 0, 5)); c.v(chu('ack', 19, INK, 'middle', 700), 208, 76); c.n(.8); c.m(D[3], { f: 'var(--bg)' }, .1); c.v(nhan('chạy trình xử lý ngắt', C[0], 17), 132, 250); c.n(1.1); });
};
Z['5-2.4'] = c => {
  const cpu = c.v(vung(190, 124, 'thanh ghi CPU'), 20, 20), rg = c.v(so('của P1', 22), 115, 90), mm = c.v(vung(190, 124, 'MMU, bảng trang'), 20, 160), rm = c.v(so('của P1', 22), 115, 230);
  const st = c.v(vung(180, 124, 'ngăn xếp'), 230, 20), rs = c.v(so('của P1', 22), 320, 90), ch = c.v(vung(180, 124, 'chip ngắt'), 230, 160), rc = c.v(so('máy in xong', 19), 320, 230), bt = c.v(vung(190, 124, 'bảng tiến trình'), 430, 20), rb = c.v(so('–', 22), 525, 90), dg = c.v(vung(190, 124, 'đang chạy'), 430, 160), rd = c.v(so('P1', 26, 'var(--hot)'), 525, 230);
  const doi = (k, t, tre = .3) => { c.m(k, { t }, .01, tre); c.nhay(k, tre); }, vien = (X, y, w = 190) => c.v(sang(w + 6, 130), X, y);
  c.s('Cất đồ. 1: lưu trạng thái các thanh ghi của P1.', '0.0', () => { vien(115, 82); doi(rg, 'đã lưu'); c.n(1.2); });
  c.s('Dọn chỗ. 2: đặt ngữ cảnh MMU và bảng trang cho thủ tục ngắt. 3: đặt ngăn xếp cho nó.', '0.1 0.2', () => { vien(115, 222); doi(rm, 'của thủ tục'); c.n(1.4); const k = vien(320, 82, 180); doi(rs, 'của thủ tục'); c.n(1.1); });
  c.s('4: báo cho khối điều khiển ngắt. 5: chép thanh ghi đã lưu vào bảng tiến trình.', '0.3 0.4', () => { vien(320, 222, 180); c.nhay(rc, .3); c.v(ok(13), 392, 190); c.n(1.4); vien(525, 82); c.g(115, 90, 525, 90, nhan('thanh ghi P1', C[0], 17), .9); c.n(1); doi(rb, 'đã ghi P1', 0); c.n(.6); });
  c.s('Xử lý. 6: chạy thủ tục dịch vụ ngắt, hỏi chip xem ai gọi: máy in.', '0.5', () => { vien(525, 222); doi(rd, 'xử lý ngắt', .1); c.g(320, 230, 480, 230, nhan('máy in', C[1], 17), .8, .5); c.n(1.7); });
  c.s('Đổi người. 7: chọn tiến trình chạy tiếp, lần này là P2. 8: đặt MMU cho P2.', '0.6 0.7', () => { vien(525, 222); doi(rd, 'chọn P2'); c.n(1.2); vien(115, 222); doi(rm, 'của P2'); c.n(1.1); });
  c.s('9: tải thanh ghi của P2. 10: P2 bắt đầu chạy.', '0.8 0.9', () => { vien(115, 82); doi(rg, 'của P2'); c.n(1.2); vien(525, 222); doi(rd, 'P2'); c.m(rs, { t: 'của P2' }, .01, .3); c.n(1.2); });
};

/* ===== 5-3: sơ đồ, module, driver ===== */
Z['5-3.4'] = c => {
  c.v('<rect width="604" height="14" rx="4" fill="#7f8da1"/>', 18, 262); c.v(chu('bus', 18, MO), 596, 288); const cpu = c.v(bien(84, 56, 'CPU', 20), 64, 200), ram = c.v(bien2(84, 56, 'Bộ', 'nhớ', 18), 164, 200); [64, 164, 290, 420, 550].forEach(X => c.v(net(`M${X} 230V262`, '#7f8da1', 8)));
  const K = [['màn hình', 290], ['bàn phím', 420], ['ổ đĩa', 550]].map(([t, X], i) => { c.v(net(`M${X} 104V170`, VIEN, 4)); return [c.v([may(92, 60), banPhim(''), dia('', 74, 46)][i], X, 66), c.v(bien2(112, 56, 'Controller', t, 16), X, 200)]; });
  c.s('Mỗi thiết bị nói chuyện với CPU qua bộ điều khiển của nó, tất cả bám chung một bus.', '0', () => { c.g(420, 90, 420, 168, tin(C[1]), .5, .2); c.n(.8); c.g(420, 232, 420, 266, tin(C[1]), .2); c.n(.25); c.g(420, 268, 64, 268, tin(C[1]), .8); c.n(.9); c.g(64, 262, 64, 230, tin(C[1]), .2); c.n(.3); c.nhay(cpu); c.n(.6); });
  c.s('Thành phần cơ khí: chính cái màn hình, bàn phím, ổ đĩa mày nhìn thấy.', '1', () => { c.v(sang(400, 104), 420, 62); K.forEach((k, i) => c.nhay(k[0], .2 + i * .3)); c.n(1.4); });
  c.s('Thành phần điện tử: bộ điều khiển, một vỉ mạch cắm trong máy, có cổng để nối cáp ra thiết bị.', '2', () => { c.v(sang(400, 72), 420, 200); K.forEach((k, i) => c.nhay(k[1], .2 + i * .3)); c.n(1.6); });
  c.s('Một controller lo được nhiều thiết bị cùng loại, ví dụ hai ổ đĩa.', '3', () => { const d = c.v(dia('', 60, 38), 604, 330); c.m(K[2][0], { x: 516, s: .82 }, .4); c.m(d, { y: 66, x: 598 }, .6, .2); c.n(.8); ve(c, net('M598 100L566 170', VIEN, 4)); c.n(1); c.m(K[2][0], { x: 550, s: 1 }, .3); });
  c.s('Giao diện theo chuẩn (IDE, SCSI) nên thay ổ của hãng khác vẫn cắm vừa.', '4', () => { c.m(K[2][0], { y: -60 }, .5, .2); c.n(.8); const d = c.v(dia('', 74, 46).replace('#7f8da1', '#a8553a').replace('#c5cfdc', '#e9b59f'), 550, -60); c.m(d, { y: 66 }, .6); c.n(.8); c.v(ok(14), 604, 44); c.n(.8); c.m(d, { o: 0 }, .1); c.m(K[2][0], { y: 66 }, .1); });
};
Z['5-3.5'] = c => {
  c.v(vung(330, 250, 'module vào/ra'), 120, 20); const dem = c.v(bien(130, 66, '') + `<g transform="translate(0 -17)">${chu('đệm dữ liệu', 16, '#fff', 'middle', 700)}</g>`, 202, 88), tt = c.v(bien2(130, 52, 'thanh ghi', 'trạng thái', 16), 202, 158), lg = c.v(bien2(130, 52, 'khối logic', 'điều khiển', 16), 202, 230), C1 = c.v(o(76, 78, 'cổng 1', { z: 17, f: CO }), 396, 96), C2 = c.v(o(76, 78, 'cổng 2', { z: 17, f: CO }), 396, 214);
  c.v(net('M270 86H356M312 86V204H356', VIEN, 3)); c.v(net('M202 186V203', VIEN, 3)); c.v(net('M270 240H356', VIEN, 3)); c.v(chu('từ CPU', 18, MO), 60, 40); c.v(net('M8 86H134', VIEN, 3)); c.v(net('M8 230H134', VIEN, 3)); c.v(mayIn(''), 592, 96); const bp = c.v(banPhim(''), 560, 214); c.v(net('M436 96H546', VIEN, 3)); c.v(net('M436 214H510', VIEN, 3));
  c.s('Dữ liệu từ bus đổ vào thanh ghi đệm rất nhanh, rồi nhỏ giọt ra máy in.', '0', () => { ['A', 'B', 'C'].forEach((t, i) => { const k = c.v(kyTu(t), 10, 99, { o: 0, s: .72 }); c.m(k, { o: 1 }, .05, i * .12); c.m(k, { x: 172 + i * 30 }, .4, i * .12); }); c.n(.9); c.nhay(dem); [0, 1, 2].forEach(i => { c.g(270, 90, 570, 90, kyTu('ABC'[i]), .7); c.n(.8); }); });
  c.s('CPU đọc thanh ghi này để biết máy in rảnh hay bận, ghi vào đó để ra lệnh.', '1', () => { c.v(sang(140, 62), 202, 158); const b = c.v(nhan('đang bận', DO, 17), 64, 158); c.n(1); c.an(b); c.n(.3); c.v(nhan('sẵn sàng', LA, 17), 64, 158); c.n(1); });
  c.s('Khối logic nhận địa chỉ và lệnh từ CPU: việc này cho cổng 2.', '2', () => { c.g(10, 230, 134, 230, nhan('cổng 2, đọc', C[0], 17), .8); c.n(.9); c.nhay(lg); c.g(270, 240, 356, 240, tin(C[0]), .5); c.n(.6); c.nhay(C2); c.n(.6); });
  c.s('Mỗi cổng có ba loại đường tới thiết bị: dữ liệu, điều khiển, trạng thái.', '3', () => { c.v(sang(86, 88), 396, 96); [['dữ liệu', 58], ['điều khiển', 96], ['trạng thái', 134]].forEach(([t, y], i) => { const k = c.v(nhan(t, [C[0], C[1], C[2]][i], 16), 494, y, 0); c.hien(k, .2 + i * .45); }); c.n(2); });
  c.s('Trong thiết bị có bộ chuyển đổi: ngón tay bấm phím biến thành tín hiệu điện.', '4', () => { const f = c.v('<path d="M-9-30v26q0 9 9 9t9-9v-26z" fill="#eab98c"/>', 560, 176); c.m(f, { y: 198 }, .25, .3); c.m(f, { y: 176 }, .25, .6); c.n(.7); c.nhay(bp); c.g(512, 214, 440, 214, nhan('01001000', C[2], 16), .9); c.n(1.4); });
};
Z['5-3.6'] = c => {
  c.v(vung(520, 60, ''), 110, 10); c.v(chu('người dùng', 17, MO, 'start'), 8, 40); c.v(kh(150, 40, 'chương trình', C[0], 18), 370, 40); c.v(vung(520, 128, ''), 110, 80); c.v(chu('nhân', 17, MO, 'start'), 8, 144); const os = c.v(bien(470, 38, 'phần còn lại của hệ điều hành', 18), 370, 108), X = [210, 370, 530], D = ['máy in', 'camera', 'ổ đĩa'].map((t, i) => c.v(kh(140, 38, 'driver ' + t, C[i + 1], 17), X[i], 176)); c.v(chu('thiết bị', 17, MO, 'start'), 8, 254); c.v(mayIn(''), X[0], 252, { s: .9 }); c.v(may(76, 48), X[1], 248); c.v(dia('', 64, 40), X[2], 250); X.forEach(q => { c.v(net(`M${q} 128V156`, VIEN, 3)); c.v(net(`M${q} 196V220`, VIEN, 3)); });
  c.s('Hệ điều hành nói một câu chung: in cái này. Driver dịch ra đúng lệnh riêng của máy in đó.', '0', () => { c.g(370, 60, 370, 94, nhan('in đi', C[0], 17), .5); c.n(.6); c.g(X[0], 124, X[0], 160, nhan('in', XANH, 17), .5); c.n(.6); c.nhay(D[0]); c.g(X[0], 196, X[0], 236, nhan('1B 40 0A', C[1], 16), .7); c.n(1.1); });
  c.s('Một driver lo cả một họ: ba ổ SCSI khác dung lượng vẫn dùng chung một driver.', '1', () => { [440, 530, 610].forEach((q, i) => { c.v(dia('', 50, 30), q, 250); ve(c, net(`M530 196L${q} 226`, DO, 3), .4, .2 + i * .25); }); c.nhay(D[2], .3); c.n(1.4); });
  c.s('Driver nằm trong nhân. Cắm thiết bị mới thì cài thêm driver của nó vào đây.', '2', () => { c.v(sang(530, 138), 370, 144); c.m(D[1], { o: 0 }, .1); c.n(.5); c.m(D[1], { o: 1, y: 330 }, .01); c.m(D[1], { y: 176 }, .7, .05); c.n(1); c.v(ok(13), 452, 160); c.n(.6); });
  c.s('Driver ký tự cho máy in, bàn phím. Driver khối cho ổ đĩa.', '3', () => { c.v(nhan('ký tự', C[1], 17), X[0], 214); c.v(nhan('khối', C[3], 17), X[2], 214); c.nhay(D[0], .3); c.nhay(D[2], .9); c.n(1.6); });
};

/* ===== 5-4: SCAN, C-SCAN, LOOK ===== */
Z['5-4.3'] = c => {
  const R = [1, 36, 16, 34, 9, 12], H = 11, xx = v => 40 + v * 11.4;
  const duong = (alg, ten, dong, cap) => c.s(cap, dong, () => {
    const p = Algo.disk(R, H, alg, { max: 49 }).path; let T = 0; c.v(net(`M${xx(0)} 60H${xx(49)}`, VIEN, 4)); [0, 49].forEach(v => { c.v(net(`M${xx(v)} 48V72`, INK, 4)); c.v(chu(v, 17, MO), xx(v), 34); }); R.concat(H).forEach(v => { c.v(tron(5, '', { f: v === H ? DO : XANH, s: 'none' }), xx(v), 60); if (v !== 1 || 1) c.v(chu(v, 16, v === H ? 'var(--hot)' : INK), xx(v) + (v === 9 ? -7 : v === 12 ? 9 : v === 1 ? 3 : v === 34 ? -5 : v === 36 ? 7 : 0), v === 1 ? 88 : 34); });
    const moc = p.filter((v, i) => !i || i === p.length - 1 || (v - p[i - 1]) * (p[i + 1] - v) < 0), dy = 130 / (moc.length - 1), h = c.v(`<path d="M0 0l-11-19h22z" fill="${DO}"/>`, xx(H), 112), kq = c.v(chu(ten + ': 0', 24, INK, 'start', 700), 40, 280);
    moc.slice(1).forEach((v, i) => { const a = moc[i], d = Math.max(.5, Math.abs(v - a) * .035), ve0 = alg === 'C-SCAN' && a === 49; ve(c, `<path class="net" pathLength="1" d="M${xx(a)} ${112 + i * dy}L${xx(v)} ${112 + (i + 1) * dy}" fill="none" stroke="${ve0 ? XAM : C[0]}" stroke-width="5" stroke-linecap="round"/>`, d); c.m(h, { x: xx(v), y: 112 + (i + 1) * dy }, d); T += Math.abs(v - a); c.m(kq, { t: `${ten}: ${T} cylinder` }, .01, d); c.n(d + .25); });
    c.nhay(kq); c.n(.5); });
  duong('SCAN', 'SCAN', '0', 'SCAN: đi lên tới tận mép 49 dù ở đó không ai đợi, rồi mới quay xuống.');
  duong('C-SCAN', 'C-SCAN', '1', 'C-SCAN: tới mép thì chạy thẳng về 0 (đường xám, không phục vụ ai), rồi lại đi lên.');
  duong('LOOK', 'LOOK', '2', 'LOOK: quay đầu ngay ở 36 vì phía trên hết người đợi. Đây là thang máy trong slide.');
  duong('SSF', 'SSTF', '3', 'SSTF là SSF: luôn tới chỗ gần nhất.');
};

/* ===== 6 ===== */
Z['6-2.3'] = c => {
  c.v(vung(250, 210, 'bảng thư mục'), 20, 50); const F = [['games', 'A'], ['mail', 'B'], ['work', 'C']], N = F.map(([t], i) => { c.v(o(120, 44, t, { r: 0, z: 18 }), 88, 118 + i * 50); return c.v(o(110, 44, '…', { r: 0, z: 18 }), 203, 118 + i * 50); });
  c.s('Mày đưa đường dẫn /usr/mail.', '0.0', () => { c.v(nhan('/usr/mail', XANH), 145, 26); c.n(1.2); });
  c.s('Hệ điều hành mở bảng thư mục usr, dò từng dòng tới khi gặp tên mail.', '0.1', () => { const s = c.v(sang(236, 50), 145, 118); c.n(.6); c.m(s, { y: 168 }, .4); c.n(.6); c.nhay(N[1]); c.n(.7); });
  const luoi = (hot, m) => Array.from({ length: 15 }, (_, i) => { const h = hot.indexOf(i); return c.v(o(50, 44, String(i), h >= 0 ? { f: m, c: '#fff', s: 'none', r: 3, z: 18 } : { r: 3, z: 17, c: MO }), 354 + i % 5 * 58, 92 + Math.floor(i / 5) * 54); }), vt = i => [354 + i % 5 * 58, 92 + Math.floor(i / 5) * 54];
  c.s('Đọc phần thông tin bên cạnh tên, từ đó lần ra các khối trên đĩa.', '0.2', () => { luoi([6, 7, 8], C[0]); c.v(sang(236, 50), 145, 168); ve(c, mui(264, 173, 400, 172, DO, 0, 5)); c.n(1.5); });
  c.s('Liên tục: dòng ghi “6, dài 3”. Biết ngay cả ba khối 6, 7, 8.', '1.0', () => { const L = luoi([6, 7, 8], C[0]); c.m(N[1], { t: '6, dài 3' }, .01); c.nhay(N[1]); c.n(.6); ve(c, mui(264, 173, 400, 172, DO, 0, 5)); c.n(.5); c.v(sang(174, 54), 470, 146); c.n(1); });
  c.s('FAT: dòng chỉ ghi khối đầu là 6. Tra bảng FAT để biết sau 6 là 3, sau 3 là 11.', '1.1', () => { luoi([6, 3, 11], C[2]); c.m(N[1], { t: '6' }, .01); c.nhay(N[1]); c.n(.5); ve(c, mui(264, 173, 400, 172, DO, 0, 5)); c.n(.7); [[6, 3], [3, 11]].forEach(([a, b], i) => { const [p, q] = vt(a), [r, s] = vt(b); ve(c, mui(p, q - (i ? -22 : 22), r, s + (i ? -22 : 22), INK, .12, 4), .5); c.n(.6); }); c.v(nhan('FAT: 6 → 3 → 11 → hết', C[2], 17), 470, 262); c.n(.8); });
  c.s('i-node: dòng ghi số i-node 21. Mở i-node 21 ra là thấy đủ danh sách khối.', '1.2', () => { luoi([6, 3, 11], C[4]); c.m(N[1], { t: 'i-node 21' }, .01); c.nhay(N[1]); c.n(.5); const k = c.v(bien2(200, 54, 'i-node 21', 'khối 6, 3, 11', 17), 470, 262, 0); ve(c, mui(203, 192, 366, 258, DO, -.1, 5)); c.hien(k, .5); c.n(1); [6, 3, 11].forEach((b, i) => { const [p, q] = vt(b); c.v(sang(56, 50), p, q); c.n(.3); }); });
};
Z['6-3.2'] = c => {
  const T = [['Tên', 8, C[0], 'BAOCAO'], ['Mở rộng', 3, C[1], 'DOC'], ['Thuộc tính', 1, C[4], 'chỉ đọc'], ['Dành riêng', 10, XAM, ''], ['Giờ', 2, C[2], '14:36'], ['Ngày', 2, C[3], '25/12'], ['Khối đầu', 2, DO, '6'], ['Kích thước', 4, XANH, '2048']]; let b = 0; const w = 18.4, K = T.map(([t, n, m]) => { const k = c.v(o(n * w - 2, 60, String(n), { f: m, c: '#fff', s: 'none', r: 3, z: 19 }), 26 + (b + n / 2) * w, 110); const X = 26 + (b + n / 2) * w; b += n; return [k, X]; });
  c.v(chu('BAOCAO.DOC', 22, INK, 'middle', 700), 320, 30); let T0 = 0;
  const canh = [['Tên file: 8 byte, nên tên dài nhất 8 ký tự.', 0], ['Phần mở rộng: 3 byte, như DOC, TXT, EXE.', 1], ['Thuộc tính: 1 byte, ghi chỉ đọc, ẩn, hệ thống, thư mục…', 2], ['10 byte dành riêng, chưa dùng tới.', 3], ['Giờ: 2 byte.', 4], ['Ngày: 2 byte.', 5], ['Số hiệu khối đầu tiên: 2 byte. Từ đây tra tiếp bảng FAT.', 6], ['Kích thước file: 4 byte.', 7]];
  canh.forEach(([cap, i]) => c.s(cap, '0.' + i, () => { const [k, X] = K[i], [t, n, m, v] = T[i]; c.v(`<rect x="${-(n * w + 4) / 2}" y="-36" width="${n * w + 4}" height="72" rx="6" fill="none" stroke="var(--ink)" stroke-width="4"/>`, X, 110); c.nhay(k); const X1 = Math.max(110, Math.min(530, X)); ve(c, mui(X, 150, X1, 186, INK, 0, 3), .3); c.v(chu(t, 22, INK, 'middle', 700), X1, 206); if (v) c.v(so(v, 21, XX), X1, 240); T0 += n; c.v(chu(`đã đếm ${T0} byte`, 18, MO), 320, 280); c.n(.7); }));
  c.s('Tổng cộng 32 byte cho mỗi file.', '1', () => { K.forEach(([k], i) => c.nhay(k, i * .1)); c.v(chu('8 + 3 + 1 + 10 + 2 + 2 + 2 + 4 = 32', 26, INK, 'middle', 700), 320, 220); c.n(1.4); });
};

/* ===== 7 ===== */
Z['7-0.0'] = c => {
  c.v(cua(600, 270, 'VirtualBox trên máy thật'), 20, 14); const v = c.v(o(270, 170, '', { f: '#2c3442', s: '#5d687a' }), 190, 180), ten = c.v(chu(' ', 21, S, 'middle', 700), 190, 118);
  const thanh = (t, y, f, i) => { c.v(chu(t, 18, S, 'start'), 360, y); return c.v(chu(' ', 20, '#f6c13a', 'end', 700), 596, y); };
  const R = thanh('RAM', 110), Q = thanh('vCPU', 150), D = thanh('đĩa VDI', 190), I = thanh('ISO', 70);
  c.s('Tạo một máy ảo, đặt tên, đưa cho nó file ISO của Ubuntu.', '0.0', () => { c.go(ten, 'ubuntu-hdh', .2); c.n(1); c.m(I, { t: '24.04 LTS' }, .01); c.nhay(I); c.n(.8); });
  c.s('Chia cho nó ít nhất 4096 MB RAM và 2 vCPU, lấy từ máy thật.', '0.1', () => { c.m(R, { t: '4096 MB' }, .01, .3); c.nhay(R, .3); c.m(Q, { t: '2' }, .01, 1); c.nhay(Q, 1); c.n(1.7); });
  c.s('Tạo đĩa ảo 25 GB. Thật ra nó chỉ là một file trên ổ của mày.', '0.2', () => { c.m(D, { t: '25 GB' }, .01, .3); c.nhay(D, .3); c.v(dia('', 70, 44), 190, 190); c.n(1.4); });
  c.s('Cài Guest Additions để cửa sổ Ubuntu phóng được toàn màn hình.', '0.3', () => { const k = c.v(o(150, 90, 'Ubuntu', { f: '#7a2650', c: '#fff', s: 'none', z: 24 }), 190, 190); c.n(.7); c.m(k, { s: 1.75, y: 180 }, .8); c.n(1.2); });
};
Z['7-0.1'] = c => {
  c.v(cua(560, 170, 'Terminal'), 40, 80); const L = [['trong', SX, 58], ['@', S, 121], ['ubuntu', SX, 134], [':', S, 210], ['~', '#7fb2ff', 222], ['$', '#f6c13a', 235]], K = L.map(([t, m, X]) => c.v(ma(t, 21, m), X, 142, 0)), g = c.v(ma(' ', 21, S), 266, 142);
  c.s('Bấm Ctrl + Alt + T là cửa sổ Terminal bật lên.', '0', () => { ['Ctrl', 'Alt', 'T'].forEach((t, i) => { const k = c.v(o(76, 46, t, { z: 20, w: 700 }), 220 + i * 100, 40); c.nhay(k, .3 + i * .25); }); c.n(1.3); c.hien(K); c.n(.5); });
  const chi = (dong, cap, i, X, w, t) => c.s(cap, dong, () => { c.v(sang(w, 36, '#f6c13a'), X, 142); c.v(chu(t, 20, S), 320, 214); c.nhay(K[i]); c.n(1.1); });
  chi('1', 'Trước dấu @ là tên người đang dùng.', 0, 89, 72, 'người dùng: trong'); chi('2', 'Sau dấu @ là tên máy.', 2, 172, 86, 'tên máy: ubuntu'); chi('3', 'Dấu ngã là thư mục nhà: /home/trong.', 4, 228, 24, 'đang đứng ở /home/trong');
  c.s('Dấu $ là người dùng thường. Vào root thì nó đổi thành #, gõ gì cũng phải cẩn thận.', '4', () => { c.v(sang(24, 36, '#f6c13a'), 241, 142); c.n(1); c.m(K[0], { t: 'root' }, .01); c.m(K[5], { t: '#', tc: '#ff7a66' }, .01); c.nhay(K[5]); c.v(chu('root: làm được mọi thứ, kể cả phá máy', 20, '#ff9c8c'), 320, 214); c.n(1.5); });
};
Z['7-2.3'] = c => {
  const lenh = t => c.v(ma(t, 24, INK, 'middle'), 320, 34);
  c.s('Dấu >: chữ không ra màn hình mà chảy vào file. Nội dung cũ mất hết.', '0', () => { lenh('ls > a.txt'); c.v(bien(110, 64, 'ls', 24), 110, 150); c.v(tep('a.txt', XANH, 110, 120), 500, 146); const cu = c.v(chu('nội dung cũ', 17, MO), 500, 160); ve(c, mui(172, 150, 430, 150, DO, 0, 5)); c.n(.7); c.an(cu); [0, 1, 2].forEach(i => { c.g(180, 150, 480, 150, tin(C[0]), .45); c.n(.35); }); c.v(chu('bai1.cpp', 18), 500, 150); c.v(chu('anh.png', 18), 500, 176); c.n(.7); });
  c.s('Dấu >>: ghi thêm vào cuối, nội dung cũ còn nguyên.', '1', () => { lenh('echo xong >> a.txt'); c.v(bien(110, 64, 'echo', 24), 110, 150); c.v(tep('a.txt', XANH, 110, 120), 500, 146); c.v(chu('bai1.cpp', 18), 500, 146); ve(c, mui(172, 150, 430, 150, DO, 0, 5)); c.n(.7); c.g(180, 150, 480, 172, nhan('xong'), .7); c.n(.8); c.nhay(c.v(chu('xong', 18, 'var(--hot)', 'middle', 700), 500, 172)); c.n(.7); });
  c.s('Dấu <: lệnh đọc từ file thay vì chờ mày gõ phím.', '2', () => { lenh('sort < diem.txt'); c.v(tep('diem.txt', XANH, 90, 100), 120, 146); c.v(bien(120, 64, 'sort', 24), 470, 150); ve(c, mui(176, 150, 400, 150, DO, 0, 5)); c.n(.6); ['9', '4', '7'].forEach(t => { c.g(180, 150, 430, 150, nhan(t), .5); c.n(.45); }); c.v(nhan('4 7 9', LA), 470, 220); c.n(.8); });
  c.s('Dấu |: đầu ra của lệnh trước chảy thẳng vào lệnh sau, không cần file trung gian.', '3', () => { lenh('ps aux | grep nginx'); c.v(bien(120, 64, 'ps aux', 22), 90, 150); c.v(bien(120, 64, 'grep', 22), 400, 150); c.v('<rect x="-86" y="-17" width="172" height="34" rx="17" fill="#7f8da1"/><rect x="-80" y="-10" width="160" height="20" rx="10" fill="var(--bg)"/>', 245, 150); ['bash', 'nginx', 'vim', 'nginx'].forEach((t, i) => { const n = t === 'nginx'; c.g(150, 150, 344, 150, nhan(t, n ? LA : XAM, 16), .6); c.n(.62); if (n) { c.g(462, 150, 570, 120 + i * 18, nhan(t, LA, 16), .5); } }); c.n(.6); c.v(chu('nginx', 20), 570, 138); c.v(chu('nginx', 20), 570, 174); c.n(.7); });
};
Z['7-2.4'] = c => {
  c.v(cua(560, 210, 'kiemtra.sh'), 40, 8); const L = ['#!/bin/bash', 'echo "Kiem tra he thong..."', 'uptime -p'].map((t, i) => c.v(ma(' ', 20, i ? S : '#f6c13a').replace('<text', '<text xml:space="preserve"'), 62, 62 + i * 32)); const q = c.v(o(130, 40, 'rw-r--r--', { ma: 1, z: 18 }), 520, 252), g = c.v(giuCach(ma(' ', 20, INK)), 48, 252);
  c.s('Dòng đầu là #!/bin/bash: file này đưa cho Bash chạy.', '0.0', () => { c.go(L[0], '#!/bin/bash', .2, .07); c.n(1.5); });
  c.s('Rồi tới các lệnh, mỗi dòng một lệnh.', '0.1', () => { c.go(L[1], 'echo "Kiem tra he thong..."', .1, .035); c.n(1.2); c.go(L[2], 'uptime -p', .1, .06); c.n(1); });
  c.s('File mới chưa có quyền x. chmod +x để cho phép chạy.', '0.2', () => { c.nhay(q, .2); c.n(.6); c.go(g, 'chmod +x kiemtra.sh', .1, .05); c.n(1.3); c.m(q, { t: 'rwxr-xr-x', f: '#ffe9a8', tc: '#1a1d28' }, .01); c.nhay(q); c.n(.7); });
  c.s('Chạy: Bash làm lần lượt từng dòng từ trên xuống.', '0.3', () => { c.m(g, { t: ' ' }, .01); c.go(g, './kiemtra.sh', .1, .06); c.n(1); const s = c.v('<rect width="540" height="30" rx="5" fill="#f6c13a" opacity=".28"/>', 50, 79); c.v(ma('Kiem tra he thong...', 19, SX), 62, 164); c.n(.8); c.m(s, { y: 111 }, .2); c.n(.3); c.v(ma('up 2 hours, 5 minutes', 19, SX), 62, 194); c.n(1); });
};
Z['7-3.3'] = c => {
  const kM = c.v(bien2(150, 64, 'máy chủ', 'Ubuntu', 19), 110, 60), ip = c.v(nhan('192.168.1.37', XAM, 18), 110, 120), r = c.v(bien(120, 56, 'router', 20), 520, 60); c.v(net('M188 60H458', VIEN, 4));
  c.s('Lúc này địa chỉ do router phát (DHCP). Khởi động lại có thể thành số khác.', '0.0', () => { c.g(458, 60, 190, 60, nhan('37', XAM), .8, .2); c.n(1.1); c.g(458, 60, 190, 60, nhan('52', XAM), .8); c.n(.9); c.m(ip, { t: '192.168.1.52' }, .01); c.nhay(ip); c.v(nhan('ip addr', XANH, 18), 320, 120); c.n(.7); });
  c.s('Sửa file netplan: tắt DHCP, ghi hẳn một địa chỉ.', '0.1', () => { c.v(cua(420, 138, '/etc/netplan/01.yaml'), 110, 150); [['dhcp4: ', 'true', 'false'], ['addresses: ', '[]', '[192.168.1.50/24]'], ['via: ', '…', '192.168.1.1']].forEach(([a, b, d], i) => { c.v(giuCach(ma(a, 18, S)), 130, 194 + i * 30); const k = c.v(ma(b, 18, '#f6c13a'), 130 + a.length * 10.9, 194 + i * 30); c.m(k, { t: d }, .01, .5 + i * .6); }); c.n(2.5); });
  c.s('netplan try: thử trước. Lỡ sai mà mất mạng thì một lúc sau máy tự quay về cấu hình cũ.', '0.2', () => { c.v(nhan('sudo netplan try', XANH, 18), 320, 200); const k = c.v(chu('tự quay về sau 120 giây', 20, MO), 320, 250); c.v(xoay(12), 188, 200); c.n(1.8); });
  c.s('Ổn thì apply. Từ nay địa chỉ là .50, khởi động bao nhiêu lần cũng vậy.', '0.3', () => { c.v(nhan('sudo netplan apply', XANH, 18), 320, 200); c.m(ip, { t: '192.168.1.50', f: LA }, .01, .5); c.nhay(ip, .5); c.n(1.1); c.g(188, 60, 458, 60, nhan('ping', C[0]), .6); c.n(.7); c.g(458, 60, 188, 60, nhan('có đây', LA), .6); c.n(.9); });
};
}
