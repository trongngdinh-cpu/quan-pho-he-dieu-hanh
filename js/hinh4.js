// Hình động chương 4: quản lý bộ nhớ.
{
const { HINH: Z, HV } = Dong, { MAU: C, NEN, VIEN, DO, XANH, chu, ma, o, vung, bien, nhan, phieu, P, dai, cot, tin, x, ok, tron, net, mui, tep, dia, may, xoay, sang } = HV;
const LA = '#1c8a4c', XAM = '#7f8da1', NHAT = 'var(--cobg)', MO = { f: NHAT, s: VIEN };
const kh = (w, h, t, m, z = 19) => o(w, h, t, { f: m, c: '#fff', s: 'none', r: 4, z });
const ve = (c, m, d = .6, t = 0) => { const k = c.v(m, 0, 0, { d: 0 }); c.m(k, { d: 1 }, d, t); return k; };

Z['4-1.0'] = c => {
  c.s('Chương trình nằm trên đĩa thì chưa chạy được. CPU chỉ đọc lệnh từ bộ nhớ.', '0', () => { c.v(dia('Đĩa'), 90, 140); c.v(vung(180, 236, 'RAM'), 230, 30); c.v(bien(110, 110, 'CPU', 25), 550, 150); const f = c.v(tep('', XANH, 50, 60), 90, 130), p = c.v(kh(150, 60, 'app.exe', C[0], 20), 320, 150, 0); c.m(f, { x: 320, y: 150 }, 1, .4); c.an(f, 1.4); c.hien(p, 1.4); c.n(1.8); for (let i = 0; i < 3; i++) { c.g(400, 150, 490, 150, tin(), .4); c.n(.5); } });
  c.s('Memory manager lo năm việc: biết chỗ trống, cấp, thu lại, đổi địa chỉ, và chặn đứa đi nhầm.', '1', () => { c.v(vung(200, 264, 'RAM'), 60, 18); const q = c.v(bien(210, 50, 'Memory manager', 20), 490, 50), a = c.v(kh(180, 50, 'P1', C[0]), 160, 80, 0), b = c.v(kh(180, 50, 'P2', C[1]), 160, 142, 0), t = c.v(nhan('chỗ này trống'), 490, 120); c.n(.7); c.m(t, { t: 'cấp cho P1' }, .01); c.hien(a); c.n(.6); c.m(t, { t: 'cấp cho P2' }, .01); c.hien(b); c.n(.7); c.g(260, 80, 262, 142, x(13), .5); c.m(t, { t: 'P1 lấn sang P2' }, .01); c.nhay(b, .4); c.n(1); c.m(t, { t: 'thu lại P1' }, .01); c.an(a); c.n(.7); });
  c.s('Dịch: tên biến thành địa chỉ logic, câu lệnh thành mã máy.', '2.0', () => { c.v(vung(210, 130, 'main.c'), 40, 84); c.v(ma('x = y + 1;', 20), 66, 150); ve(c, mui(268, 150, 358, 150, DO, 0, 5), .6, .4); c.v(vung(230, 130, 'main.o'), 372, 84, 0); c.n(.8); c.v(vung(230, 130, 'main.o'), 372, 84); ['LOAD  [4]', 'ADD   1', 'STORE [0]'].forEach((t, i) => { c.v(ma(t, 19).replace('<text', '<text xml:space="preserve"'), 400, 128 + i * 30); c.n(.35); }); });
  c.s('Biên tập: nối các module đã dịch thành một chương trình hoàn chỉnh.', '2.1', () => { const a = c.v(kh(120, 56, 'main.o', C[0]), 110, 90), b = c.v(kh(120, 56, 'math.o', C[2]), 110, 210); c.n(.6); c.m(a, { x: 330, y: 122 }, .8); c.m(b, { x: 330, y: 178 }, .8); c.n(.9); c.v(o(136, 128, '', { f: 'none', s: DO, v: 4 }), 330, 150); c.v(chu('app.exe', 22, 'var(--ink)', 'start', 700), 420, 150); c.n(.5); });
  c.s('Thi hành: nạp vào bộ nhớ, đổi địa chỉ logic sang vật lý, CPU lấy lệnh ra chạy.', '2.2', () => { c.v(vung(170, 256, 'RAM'), 250, 22); const p = c.v(kh(150, 80, 'app.exe', C[0], 20), 90, 150), u = c.v(bien(110, 110, 'CPU', 25), 540, 150); c.m(p, { x: 335, y: 172 }, .8, .3); c.n(1.2); c.v(chu('6000', 19, 'var(--mut)', 'end'), 242, 138); for (let i = 0; i < 3; i++) { c.g(410, 172, 484, 154, tin(), .4); c.nhay(u, .4); c.n(.55); } });
};

Z['4-1.1'] = c => {
  const cpu = c.v(bien(104, 90, 'CPU', 24), 74, 130), mmu = c.v(bien(116, 90, 'MMU', 24), 280, 130), co = c.v(chu('cơ sở 2000', 20, 'var(--ink)', 'middle', 700), 280, 204); c.v(mui(130, 130, 216, 130)); c.v(mui(342, 130, 440, 130)); c.v(vung(130, 276, 'RAM'), 446, 12);
  const pr = c.v(kh(114, 64, 'P1', C[0]), 511, 90), so1 = c.v(chu('2000', 19, 'var(--mut)', 'start'), 582, 64), so2 = c.v(chu('6000', 19, 'var(--mut)', 'start'), 582, 194), o5 = c.v(sang(118, 16, '#f6c13a'), 511, 70, 0);
  c.s('Địa chỉ logic: CPU chỉ nói “ngăn số 5 của tôi”, không cần biết mình đang ở đâu.', '0', () => { const n = c.v(nhan('5'), 74, 60); c.nhay(cpu, .3); c.m(n, { x: 172, y: 100 }, .7, .6); c.n(1.5); });
  c.s('MMU là phần cứng đứng giữa, cộng thêm chỗ bắt đầu của tiến trình.', '2', () => { c.g(172, 100, 280, 74, nhan('5'), .5); c.n(.7); c.v(nhan('5 + 2000'), 280, 50); c.nhay(mmu); c.n(.9); });
  c.s('Địa chỉ vật lý: 2005, ngăn nhớ có thật trong RAM.', '1', () => { const n = c.v(nhan('2005', DO), 280, 60); c.m(n, { x: 390, y: 100 }, .7); c.n(.9); c.hien(o5); c.nhay(pr); c.n(.5); });
  c.s('Dời P1 sang chỗ khác: CPU vẫn nói số 5, chỉ có cơ sở đổi nên ra 6005.', '0 1', () => { c.an(o5); c.m(pr, { y: 220 }, .9, .2); c.n(1.1); c.m(co, { t: 'cơ sở 6000' }, .01); c.nhay(co); c.n(.4); c.g(74, 80, 280, 80, nhan('5'), .8); c.n(1); c.g(280, 80, 500, 200, nhan('6005', DO), .8); c.n(.95); c.v(sang(118, 16, '#f6c13a'), 511, 200); });
};

const gach = (w, h) => { let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${DO}" opacity=".14"/>`; for (let i = -w / 2 + 6; i < w / 2 - 4; i += 14) s += `<path d="M${i} ${h / 2 - 2}L${Math.min(w / 2, i + h * .5)} ${-h / 2 + 2}" stroke="${DO}" stroke-width="2" opacity=".5"/>`; return s; };
Z['4-1.2'] = c => {
  const X = 470, y = i => 60 + i * 62; c.v(vung(190, 280, ''), X - 95, 10); [0, 1, 2, 3].forEach(i => c.v(o(174, 58, '', { r: 3 }), X, y(i))); c.v(chu('4 chương', 20, 'var(--mut)', 'start'), 570, 150, 0);
  const K = [34, 56, 24, 50].map((h, i) => c.v(kh(166, h, 'P' + (i + 1), C[i]), 90, 60 + i * 62));
  c.s('RAM chia sẵn thành bốn chương bằng nhau. Mỗi chương chứa đúng một tiến trình.', '0', () => { [34, 56, 24].forEach((h, i) => c.m(K[i], { x: X, y: y(i) - 29 + h / 2 + 1 }, .7, .3 + i * .5)); c.n(2); });
  c.s('P1, P3 nhỏ hơn chương nên chừa lại phần gạch chéo. Phí ngay bên trong: phân mảnh trong.', '1', () => { [[0, 34], [2, 24]].forEach(([i, h], j) => { const z = 56 - h, k = c.v(gach(166, z), X, y(i) + 28 - z / 2, 0); c.hien(k, .3 + j * .4); }); c.n(1.4); const b = c.v(kh(166, 84, 'P5 to quá', C[4]), 90, 90); c.m(b, { x: 290 }, .6); c.m(b, { x: 262 }, .25, .6); c.v(x(15), 366, 90, 0); c.n(1); });
  c.s('Xếp hàng riêng từng chương, hoặc một hàng chung: chương nào trống thì đứa đầu hàng vào.', '2', () => { [5, 4].forEach((n, j) => c.v(phieu('P' + (n + 1), C[n]), 120 + j * 70, 130)); c.v(chu('một hàng chung', 19, 'var(--mut)'), 160, 84); ve(c, mui(216, 130, 360, 228, 'var(--mut)', 0, 4), .6, .4); c.m(K[3], { x: 160, y: 226 }, .01); c.n(1); c.m(K[3], { x: X, y: y(3) }, .7); c.n(.9); });
  c.s('Bốn chương thì nhiều nhất là bốn tiến trình. P5 phải đứng ngoài dù vẫn còn chỗ thừa.', '3', () => { const p = c.v(phieu('P5', C[4]), 120, 150, { s: 1.3 }); c.m(p, { x: 330 }, .7); c.m(p, { x: 300 }, .2, .7); c.v(x(15), 340, 104); c.n(1.3); });
};

/* RAM nằm ngang cho phân chương động: mỗi đơn vị 10 px */
const thanh = (c, y = 120) => { const D = [[0, 6, 1], [6, 12, 0], [18, 5, 1], [23, 8, 0], [31, 5, 1], [36, 16, 0], [52, 6, 1]]; c.v(o(584, 72, '', { r: 4 }), 320, y); return { ban: D.filter(d => d[2]).map(([a, w]) => [a, w, c.v(kh(w * 10 - 2, 66, '', XAM), 30 + a * 10 + w * 5, y)]), lo: D.filter(d => !d[2]).map(([a, w]) => [a, w, c.v(chu('trống ' + w, 19, 'var(--mut)'), 30 + a * 10 + w * 5, y)]) }; };
Z['4-1.3'] = c => {
  const T = thanh(c), at = a => 30 + a * 10 + 35; const p = c.v(kh(68, 60, 'cần 7', C[0]), 320, 236);
  c.s('Không chia sẵn. Tiến trình cần bao nhiêu cấp đúng bấy nhiêu. P cần 7, có ba lỗ trống.', '0', () => { c.nhay(p, .3); T.lo.forEach(([a, w], i) => c.v(sang(w * 10, 74), 30 + a * 10 + w * 5, 120, 0)); T.lo.forEach(l => c.nhay(l[2], .6)); c.n(1.4); });
  const thu = (i, dong, cap, soi, ket) => c.s(cap, dong, () => { const k = c.v(`<path d="M0 0l-11-18h22z" fill="${DO}"/>`, 30 + T.lo[soi[0]][0] * 10 + T.lo[soi[0]][1] * 5, 78); soi.forEach(j => { c.m(k, { x: 30 + T.lo[j][0] * 10 + T.lo[j][1] * 5 }, .4); c.n(.6); }); c.m(p, { x: at(T.lo[i][0]), y: 120 }, .7); c.m(T.lo[i][2], { o: 0 }, .2); c.n(.8); c.hien(c.v(chu('thừa ' + ket, 19, 'var(--hot)', 'middle', 700), at(T.lo[i][0]) + 35 + ket * 5, 178, 0)); c.n(.9); c.m(p, { x: 320, y: 236 }, .5, .9); c.m(T.lo[i][2], { o: 1 }, .3, 1.2); c.n(1.5); });
  thu(0, '1', 'First fit: đi từ đầu, gặp lỗ 12 đủ lớn là lấy luôn, khỏi xem tiếp.', [0], 5);
  thu(1, '2', 'Best fit: xem hết rồi chọn lỗ 8, vừa khít nhất. Vụn còn lại bé tí.', [0, 1, 2, 1], 1);
  thu(2, '3', 'Worst fit: chọn lỗ 16, lớn nhất, để phần còn lại vẫn dùng được.', [0, 1, 2], 9);
  c.s('Lâu dần toàn lỗ vụn: tổng trống 36 mà xin 20 liền nhau thì không có. Đó là phân mảnh ngoài.', '4', () => { c.m(p, { o: 0 }, .2); const q = c.v(kh(198, 60, 'cần 20', C[1]), 320, 236); [96, 270, 440].forEach(X => { c.m(q, { x: X + 60, y: 206 }, .4); c.n(.55); }); c.v(x(16), 320, 178); c.n(.5); });
  c.s('Dồn bộ nhớ: đẩy các tiến trình về một phía, lỗ trống gộp thành một.', '4', () => { T.lo.forEach(l => c.an(l[2])); let a = 0; T.ban.forEach(([, w, k], i) => { c.m(k, { x: 30 + a * 10 + w * 5 }, .6, .3 + i * .35); a += w; }); c.n(2); const q = c.v(kh(198, 60, 'cần 20', C[1]), 320, 236); c.m(q, { x: 30 + 220 + 99, y: 120 }, .7, .2); c.n(1); });
};

Z['4-1.4'] = c => {
  c.v(vung(130, 276, 'RAM'), 492, 12); const p = c.v(kh(114, 100, 'P1', C[0]), 557, 150); const g = c.v(o(132, 62, '< 800 ?', { s: 'var(--link)', v: 3, z: 22 }), 176, 150), h = c.v(o(132, 62, '+ 6000', { s: 'var(--link)', v: 3, z: 22 }), 366, 150); c.v(mui(60, 150, 106, 150)); c.v(mui(246, 150, 296, 150)); c.v(mui(436, 150, 494, 150)); c.v(chu('giới hạn', 19, 'var(--mut)'), 176, 98); c.v(chu('cơ sở', 19, 'var(--mut)'), 366, 98);
  c.s('Thanh ghi cơ sở giữ 6000: chỗ P1 bắt đầu trong RAM.', '0', () => { c.v(chu('6000', 20, 'var(--hot)', 'end', 700), 484, 100); ve(c, net('M492 100H622', DO, 5)); c.nhay(h, .4); c.n(.9); });
  c.s('Thanh ghi giới hạn giữ 800: P1 dài chừng đó, không được đi quá.', '1', () => { ve(c, net('M480 102V198', DO, 5), .8); c.v(chu('800', 20, 'var(--hot)', 'end', 700), 470, 210); c.nhay(g, .4); c.n(.9); });
  c.s('Địa chỉ 300: nhỏ hơn 800 nên hợp lệ. Cộng 6000 ra 6300, đi thẳng tới ngăn đó.', '2', () => { const n = c.v(nhan('300'), 40, 212); c.m(n, { x: 176 }, .6); c.n(.8); c.v(ok(14), 236, 112); c.n(.3); c.m(n, { x: 366 }, .6); c.n(.7); c.m(n, { t: '6300' }, .01); c.nhay(n); c.n(.5); c.m(n, { x: 556, y: 150 }, .6); c.n(.8); });
  c.s('Địa chỉ 900: vượt quá 800, chặn ngay tại cửa và báo lỗi truy cập trái phép.', '2', () => { const n = c.v(nhan('900', DO), 40, 212); c.m(n, { x: 176 }, .6); c.n(.8); c.v(x(16), 236, 112); c.m(n, { x: 100, r: -8 }, .3); c.n(.4); c.v(nhan('truy cập trái phép', DO), 366, 232); c.n(.5); });
};

const trang = (i, t = 'trang ' + i) => kh(108, 38, t, C[i], 19);
Z['4-2.0'] = c => {
  const F = [5, 2, 7, 0], yf = f => 44 + f * 32; const kr = [0, 1, 2, 3, 4, 5, 6, 7].map(f => { const k = c.v(o(118, 32, '', { r: 0 }), 550, yf(f), 0); return [k, c.v(chu(f, 18, 'var(--mut)', 'end'), 482, yf(f), 0)]; }).flat(); c.v(chu('RAM', 19, 'var(--mut)'), 550, 14);
  const khoi = c.v(o(122, 232, '', { r: 6 }), 550, 156), P4 = [0, 1, 2, 3].map(i => c.v(trang(i), 84, 80 + i * 38));
  c.v(chu('Tiến trình', 19, 'var(--mut)'), 84, 40);
  c.s('Khung trang: RAM được kẻ thành các ô nhỏ bằng nhau, đánh số 0, 1, 2…', '0', () => { kr.forEach((k, i) => c.hien(k, .2 + Math.floor(i / 2) * .15)); c.an(khoi, .6); c.n(1.7); });
  c.s('Trang: tiến trình cũng bị cắt thành khối, cùng cỡ với khung.', '1', () => { P4.forEach((k, i) => c.m(k, { y: 78 + i * 54 }, .6, .2)); c.n(1.2); });
  const bang = [c.v(vung(150, 214, 'Bảng trang'), 230, 44, 0), ...F.map((f, i) => c.v(ma(`${i} → ${f}`, 21, 'var(--ink)', 'middle'), 305, 100 + i * 42, 0))];
  c.s('Trang rơi vào khung nào cũng được, không cần nằm liền nhau.', '3', () => { F.forEach((f, i) => { const k = c.v(trang(i), 84, 78 + i * 54, 0); c.m(k, { o: 1 }, .05, i * .5); c.m(k, { x: 550, y: yf(f), sy: .8 }, .7, i * .5 + .05); }); c.n(2.6); }, 1);
  c.s('Bảng trang nhớ hộ: trang nào đang ở khung nào.', '2', () => { c.hien(bang[0]); F.forEach((f, i) => { c.hien(bang[i + 1], .4 + i * .4); c.g(490, yf(f), 330, 100 + i * 42, tin(C[i]), .4, .1 + i * .4); }); c.n(2.2); });
};
Z['4-2.1'] = c => {
  c.v(chu('mỗi trang 1024 ngăn', 19, 'var(--mut)', 'end'), 620, 284); const a = c.v(o(180, 52, '2060', { z: 26, s: 'var(--link)', v: 3 }), 320, 42);
  const p = c.v(o(120, 52, 'p = 2', { f: C[0], c: '#fff', s: 'none', z: 23 }), 260, 42, 0), d = c.v(o(120, 52, 'o = 12', { f: C[1], c: '#fff', s: 'none', z: 23 }), 380, 42, 0);
  c.s('Địa chỉ logic 2060 thật ra gồm hai phần: đang ở trang mấy, và ngăn thứ mấy trong trang.', '0', () => { c.nhay(a, .4); c.n(1.4); });
  c.s('Tách ra: 2060 chia 1024 được 2, dư 12. Vậy là trang 2, độ dịch 12.', '1.0', () => { c.v(chu('2060 = 2 × 1024 + 12', 22, 'var(--ink)', 'middle', 700), 320, 104); c.n(.8); c.an(a); c.hien([p, d]); c.m(p, { x: 190 }, .5, .3); c.m(d, { x: 450 }, .5, .3); c.n(1); });
  const B = [3, 0, 5, 1].map((f, i) => [c.v(o(130, 34, `${i} → ${f}`, { ma: 1, r: 0, z: 19 }), 110, 132 + i * 34, 0)]).flat(), f = c.v(nhan('f = 5', C[2], 21), 110, 200, 0);
  c.s('Tra bảng trang dòng số 2: trang 2 nằm ở khung 5.', '1.1', () => { c.hien(B); c.n(.4); c.m(p, { x: 110, y: 80, s: .8 }, .5); c.n(.6); c.v(sang(136, 38), 110, 200); c.hien(f, .4); c.m(f, { x: 270, y: 150 }, .6, .7); c.n(1.4); });
  const cs = c.v(chu('5 × 1024 = 5120', 22, 'var(--ink)', 'middle', 700), 400, 150, 0);
  c.s('Khung 5 bắt đầu từ ngăn 5 × 1024 = 5120.', '1.2', () => { c.an(f); c.hien(cs); c.nhay(cs, .3); c.n(1); });
  c.s('Cộng độ dịch vào: 5120 + 12 = 5132. Độ dịch giữ nguyên từ đầu tới cuối.', '1.3', () => { c.m(d, { x: 540, y: 150 }, .6); c.n(.8); c.m(d, { y: 226, o: 0 }, .5); c.m(cs, { y: 226, o: 0 }, .5); const k = c.v(nhan('5120 + 12 = 5132', DO, 26), 420, 236, 0); c.hien(k, .4); c.nhay(k, .6); c.n(1.2); });
};

const DOAN = [['mã lệnh', 74, 0, 40], ['dữ liệu', 50, 2, 206], ['ngăn xếp', 36, 1, 142]];
Z['4-3.0'] = c => {
  c.v(chu('Chương trình', 19, 'var(--mut)'), 84, 24); c.v(vung(130, 276, ''), 490, 12); c.v(chu('RAM', 19, 'var(--mut)'), 462, 24);
  const K = DOAN.map(([t, h, m], i) => c.v(kh(120, h, t, C[m]), 84, [80, 160, 220][i])), X = [246, 316, 388], bang = [c.v(vung(236, 200, 'Bảng đoạn SCB'), 210, 50, 0), ...['Mark', 'Addr', 'Len'].map((t, i) => c.v(chu(t, 18, 'var(--mut)'), 254 + i * 74, 96, 0))];
  const D = DOAN.map(([, h, , y], i) => [['0', 254], [String([1000, 2600, 1900][i]), 328], [String([700, 480, 340][i]), 402]].map(([t, x0]) => c.v(ma(t, 19, 'var(--ink)', 'middle'), x0, 132 + i * 38, 0)));
  c.s('Cắt theo ý nghĩa, mỗi đoạn một cỡ. Đoạn nào cũng được một vùng liền, nhưng không cần cạnh nhau.', '0', () => { DOAN.forEach(([t, h, m, y], i) => { const k = c.v(kh(118, h, t, C[m]), 84, [80, 160, 220][i], 0); c.m(k, { o: 1 }, .05, .3 + i * .6); c.m(k, { x: 555, y: y + h / 2 }, .8, .35 + i * .6); }); c.n(2.6); }, 1);
  const RAM = DOAN.map(([t, h, m, y]) => c.v(kh(118, h, t, C[m]), 555, y + h / 2, 0));
  c.s('Bảng SCB ghi lại từng đoạn, mỗi đoạn một dòng.', '1', () => { c.hien(RAM, .2); c.hien(bang); c.n(1.2); });
  c.s('Mark: 1 là đoạn đã nằm trong bộ nhớ, 0 là chưa.', '2', () => { D.forEach((r, i) => { c.hien(r[0], i * .3); c.m(r[0], { t: '1' }, .01, .8 + i * .3); c.nhay(r[0], .8 + i * .3); }); c.n(1.8); });
  c.s('Address: đoạn bắt đầu ở đâu.', '3', () => { D.forEach((r, i) => { const y = DOAN[i][3]; c.v(net(`M486 ${y}H624`, DO, 4), 0, 0, 0); c.g(486, y, 328, 132 + i * 38, tin(C[DOAN[i][2]]), .5, i * .5); c.hien(r[1], .55 + i * .5); }); c.n(2); });
  c.s('Length: đoạn dài bao nhiêu, để biết đường mà chặn.', '4', () => { D.forEach((r, i) => { const [, h, m, y] = DOAN[i]; ve(c, net(`M480 ${y}V${y + h}`, DO, 5), .4, i * .5); c.hien(r[2], .4 + i * .5); }); c.n(2); });
};
Z['4-3.1'] = c => {
  c.v(vung(236, 170, 'Bảng đoạn'), 24, 96); c.v(chu('cơ sở', 18, 'var(--mut)'), 132, 144); c.v(chu('độ dài', 18, 'var(--mut)'), 214, 144); [[0, 219, 600], [1, 2300, 14], [2, 90, 100]].forEach((r, i) => r.forEach((t, j) => c.v(ma(t, 20, j ? 'var(--ink)' : 'var(--mut)', 'middle'), [54, 132, 214][j], 176 + i * 32)));
  const g = c.v(o(150, 66, 'o < độ dài?', { s: 'var(--link)', v: 3, z: 20 }), 380, 180), dau = c.v(o(170, 52, '(0, 430)', { ma: 1, z: 24, s: 'var(--link)', v: 3 }), 140, 44);
  c.s('Địa chỉ logic là một cặp: đoạn số mấy, và ngăn thứ mấy trong đoạn.', '0', () => { c.nhay(dau, .4); c.v(chu('đoạn 0, độ dịch 430', 20, 'var(--mut)', 'start'), 240, 44); c.n(1.2); });
  c.s('Tra dòng số 0: đoạn bắt đầu ở 219, dài 600.', '1.0', () => { c.v(sang(224, 32), 142, 176); c.n(.5); c.g(214, 176, 380, 150, nhan('600'), .6); c.g(230, 44, 380, 150, nhan('430', C[1]), .6, .4); c.n(1.4); });
  c.s('430 nhỏ hơn 600, hợp lệ. Địa chỉ vật lý = 219 + 430 = 649.', '1.2', () => { c.v(ok(15), 456, 148); c.n(.5); ve(c, mui(458, 180, 500, 180, LA, 0, 5), .3); const k = c.v(nhan('649', LA, 24), 550, 180, 0); c.hien(k, .3); c.nhay(k, .5); c.v(chu('219 + 430', 19, 'var(--mut)'), 550, 222); c.n(1); });
  c.s('Thử (2, 500): đoạn 2 chỉ dài 100. Đòi ngăn 500 là quá, chặn và báo lỗi.', '1.1', () => { c.m(dau, { t: '(2, 500)' }, .01); c.nhay(dau); c.n(.6); c.v(sang(224, 32), 142, 240); c.g(214, 240, 380, 150, nhan('100'), .6, .2); c.g(230, 44, 380, 150, nhan('500', C[1]), .6, .5); c.n(1.4); c.v(x(16), 456, 148); c.v(nhan('trái phép', DO), 550, 180); c.nhay(g); c.n(.6); });
};
Z['4-3.2'] = c => {
  const A = c.v(o(196, 48, 's = 1, p = 2, o = 7', { z: 20, s: 'var(--link)', v: 3 }), 116, 34);
  c.v(vung(120, 190, 'SCB'), 24, 92); [0, 1, 2].forEach(i => c.v(o(100, 40, 'đoạn ' + i, { ...MO, z: 18 }), 84, 148 + i * 48)); c.v(vung(130, 242, 'Bảng trang'), 224, 44); c.v(chu('của đoạn 1', 17, 'var(--mut)'), 289, 82); [4, 0, 6, 3].forEach((f, i) => c.v(o(108, 38, `${i} → ${f}`, { ma: 1, r: 0, z: 19 }), 289, 116 + i * 44)); c.v(chu('RAM', 19, 'var(--mut)'), 540, 14); [0, 1, 2, 3, 4, 5, 6, 7].forEach(f => { c.v(o(110, 32, '', { r: 0 }), 540, 44 + f * 32); c.v(chu(f, 17, 'var(--mut)', 'end'), 476, 44 + f * 32); });
  c.s('Chương trình chia theo đoạn. Dòng của mỗi đoạn trong SCB giờ trỏ tới bảng trang riêng của nó.', '0', () => { c.v(sang(106, 46), 84, 196); ve(c, mui(140, 196, 222, 160, DO, 0, 5), .7, .4); c.n(1.5); });
  c.s('Trong bảng trang của đoạn 1, trang 2 nằm ở khung 6. Khung thì bằng nhau, cấp đâu cũng được.', '1', () => { c.v(sang(114, 44), 289, 204); ve(c, mui(348, 204, 482, 236, DO, 0, 5), .7, .4); const k = c.v(kh(108, 30, 'khung 6', C[0], 18), 540, 236, 0); c.hien(k, 1); c.n(1.5); });
  c.s('Vào khung 6, bước thêm 7 ngăn là tới nơi. Hai lần tra bảng, một lần cộng.', '1', () => { [[116, 34, 84, 196], [84, 196, 289, 204], [289, 204, 540, 236]].forEach((p, i) => { c.g(...p, tin(), .6); c.n(.7); }); c.v(kh(108, 30, 'khung 6', C[0], 18), 540, 236); c.v(nhan('+ 7', DO), 424, 262); c.n(.6); });
};

const khungRam = (c, n, X = 330, y0 = 78) => [0, 1, 2, 3].slice(0, n).map(i => { c.v(o(124, 48, '', { r: 0 }), X, y0 + i * 48); c.v(chu(i, 18, 'var(--mut)', 'end'), X - 70, y0 + i * 48); });
Z['4-4.0'] = c => {
  c.v(vung(176, 236, 'Bảng trang'), 20, 30); c.v(chu('khung', 18, 'var(--mut)'), 110, 78); c.v(chu('M', 18, 'var(--mut)', 'middle', 700), 164, 78); const T = [0, 1, 2, 3].map(i => { c.v(chu(i, 20, 'var(--mut)'), 48, 112 + i * 40); return [c.v(ma(['0', '–', '2', '–'][i], 21, 'var(--ink)', 'middle'), 110, 112 + i * 40), c.v(ma(['1', '0', '1', '0'][i], 21, 'var(--ink)', 'middle'), 164, 112 + i * 40)]; });
  c.v(chu('RAM', 19, 'var(--mut)'), 330, 38); khungRam(c, 4); c.v(kh(118, 42, 'trang 0', C[0]), 330, 78); c.v(kh(118, 42, 'trang 2', C[2]), 330, 174); c.v(dia('Đĩa', 130, 150), 550, 140); [1, 3].forEach((i, j) => c.v(kh(96, 34, 'trang ' + i, C[i], 18), 550, 124 + j * 48));
  c.s('Chỉ nạp trang nào cần. Trang 0 và 2 ở trong RAM, trang 1 và 3 còn ngoài đĩa mà vẫn chạy được.', '0', () => { c.n(1.6); });
  c.s('Dùng trang 2: bit M = 1, nghĩa là đang có mặt. Đọc luôn.', '1', () => { c.v(sang(168, 38), 108, 192); c.n(.5); ve(c, mui(196, 192, 264, 176, LA, 0, 5)); c.n(.6); c.v(ok(15), 398, 148); c.n(.5); });
  c.s('Dùng trang 1: bit M = 0, không có mặt. Phần cứng báo thiếu trang (page fault).', '2', () => { c.v(sang(168, 38), 108, 152); c.n(.5); c.v(nhan('thiếu trang', DO), 420, 262); c.nhay(T[1][1], .3); c.nhay(T[1][1], .8); c.n(1); });
  c.s('Hệ điều hành mang trang 1 từ đĩa vào khung trống, bật M = 1, rồi cho chạy lại đúng lệnh đó.', '2', () => { const k = c.v(kh(96, 34, 'trang 1', C[1], 18), 550, 124); c.m(k, { x: 330, y: 126, s: 1.2 }, 1, .3); c.n(1.5); c.m(T[1][0], { t: '1' }, .01); c.m(T[1][1], { t: '1' }, .01); c.nhay(T[1][0]); c.nhay(T[1][1]); c.n(.7); ve(c, mui(196, 152, 264, 128, LA, 0, 5), .4); c.n(.6); });
};
Z['4-4.1'] = c => {
  const X = 330, y = i => 92 + i * 56, A = []; const v = (...a) => { const k = c.v(...a); A.push(k); return k; };
  v(chu('RAM', 19, 'var(--mut)'), X, 48); [0, 1, 2].forEach(i => v(o(124, 56, '', { r: 0 }), X, y(i))); const K = ['A', 'B', 'C'].map((t, i) => v(kh(118, 50, t, C[i], 24), X, y(i))); v(dia('Đĩa', 120, 130), 552, 130); const D = v(kh(90, 46, 'D', C[4], 24), 552, 134);
  c.s('Ba khung đều có người ở, mà cần nạp D. Phải mời một trang ra.', '0', () => { c.nhay(D, .4); c.m(D, { x: 450 }, .5, .8); c.m(D, { x: 470 }, .2, 1.3); c.n(1.8); });
  c.s('Trang chưa bị sửa: ngoài đĩa đã có bản y hệt, D cứ đè lên luôn.', '1', () => { c.v(nhan('chưa sửa', LA), 180, y(0)); c.n(.6); c.m(D, { x: X, y: y(0), s: 1.1 }, .8); c.n(1.1); c.m(D, { x: 552, y: 134, s: 1 }, .4, .8); c.n(.4); });
  c.s('Trang đã bị sửa: phải chép ra đĩa trước, không thì mất dữ liệu. Tốn gấp đôi.', '2', () => { c.v(nhan('đã sửa', DO), 180, y(1)); c.n(.5); const b = c.v(kh(90, 46, 'B mới', C[1], 20), X, y(1), 0); c.m(b, { o: 1 }, .05); c.m(b, { x: 552, y: 134 }, .9, .1); c.n(1.2); c.m(D, { x: X, y: y(1), s: 1.1 }, .8); c.n(1); c.m(D, { x: 552, y: 134, s: 1 }, .4, .6); c.n(.3); });
  c.s('Ngẫu nhiên: nhắm mắt bốc đại một trang.', '4', () => { const t = c.v(`<path d="M0 0l-18-11v22z" fill="${DO}"/>`, 412, y(0)); [2, 0, 1, 2, 1].forEach(i => { c.m(t, { y: y(i) }, .16); c.n(.24); }); c.m(K[1], { o: .25 }, .3); c.m(K[1], { o: 1 }, .3, 1.2); c.n(.8); });
  // chuỗi A B C A D B A C, ba khung: FIFO bỏ A, LRU bỏ B, OPT bỏ C
  const R = 'ABCADBAC'.split(''), x0 = i => 110 + i * 60, chuoi = () => { c.v(chu('dùng lần lượt', 18, 'var(--mut)', 'start'), 82, 32); R.forEach((t, i) => c.v(o(48, 48, t, { f: i === 4 ? C[4] : NEN, c: i === 4 ? '#fff' : 'var(--ink)', z: 22 }), x0(i), 74)); ['A', 'B', 'C'].forEach((t, i) => c.v(kh(110, 56, t, C[i], 25), 200 + i * 124, 232)); }, bo = (i, t) => { c.n(.4); c.v(x(18), 200 + i * 124 + 50, 206); c.v(nhan(t, DO), 200 + i * 124, 176); c.n(.5); }, chi = (i, m = DO) => c.v(sang(52, 52, m), x0(i), 74);
  c.s('FIFO: ai vào trước ra trước. A vào đầu tiên nên A đi, dù vừa mới dùng xong.', '5', () => { c.an(A); chuoi(); c.n(.6); chi(0); bo(0, 'vào sớm nhất'); });
  c.s('LRU: nhìn lại phía sau. B là đứa lâu nhất chưa ai đụng tới, nên B đi.', '6', () => { chuoi(); c.n(.5); [3, 2, 1].forEach(i => { chi(i, i === 1 ? DO : LA); c.n(.4); }); bo(1, 'dùng lâu nhất rồi'); });
  c.s('OPT: nhìn trước tương lai. C lâu nữa mới cần nên C đi. Không máy nào biết trước được, chỉ để so.', '7', () => { chuoi(); c.n(.5); [5, 6, 7].forEach(i => { chi(i, i === 7 ? DO : LA); c.n(.4); }); bo(2, 'lâu nữa mới cần'); });
};
}
