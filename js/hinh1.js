// Hình động chương 1: máy tính, hệ điều hành, số má.
{
const { HINH: Z, HV } = Dong, { MAU: C, NEN, VIEN, DO, XANH, chu, ma, o, vung, bien, nhan, phieu, P, dai, cot, cua, tin, x, ok, tron, net, mui, tep, dia, may, mayIn, banPhim, nguoi, chuong, khoa, xoay, sang } = HV;
const XAM = '#7f8da1', CO = 'var(--cobg)', MO = 'var(--mut)';
const the = (t, c, w = 118) => o(w, 36, t, { f: c, c: '#fff', s: 'none', z: 18 });

Z['1-1.0'] = c => {
  const cpu = c.v(bien(100, 100, 'CPU', 25), 560, 88); c.v(vung(206, 168, 'RAM'), 214, 20); c.v(dia('Ổ đĩa'), 74, 84); c.v(banPhim(), 250, 238); c.v(may(92, 62, ''), 420, 236); const mh = c.v(ma('', 20, '#8ff0c0', 'middle'), 420, 236);
  const a = c.v(the('Word', C[0]), 280, 82), b = c.v(the('Chrome', C[1]), 350, 134);
  c.s('CPU là người làm việc. Đưa lệnh nào vào là làm lệnh đó, xong lại lấy lệnh kế tiếp.', '0', () => { c.v(sang(116, 116), 560, 88); ['3 + 4', '5 > 2', '6 × 7'].forEach((t, i) => { c.g(400, 82, 512, 88, nhan(t, C[0]), .6); c.n(.62); c.m(cpu, { s: 1.07 }, .12); c.m(cpu, { s: 1 }, .15, .14); c.g(560, 146, 560, 196, nhan(['7', 'đúng', '42'][i], '#1c8a4c'), .5, .2); c.n(.95); }); });
  c.s('RAM là mặt bàn. Thứ đang dùng phải bày ở đây thì CPU mới với tới. Lấy rất nhanh.', '1', () => { c.v(sang(218, 180), 317, 104); for (let i = 0; i < 6; i++) { c.g(i % 2 ? 410 : 340, i % 2 ? 134 : 82, 506, 92, tin(C[i % 2]), .3); c.n(.42); } });
  c.s('Nhưng tắt máy là RAM trắng trơn.', '1', () => { c.an([a, b]); c.n(.3); c.v(nhan('mất điện', DO), 317, 104); c.n(.8); }, 0);
  c.s('Ổ đĩa là nhà kho. Tắt máy vẫn còn đủ, nhưng lấy ra lâu hơn RAM nhiều.', '2', () => { c.v(sang(110, 134), 74, 92); c.g(74, 84, 280, 82, the('Word', C[0]), 2.2, .2); c.n(2.5); c.hien(a); c.n(.3); });
  c.s('Thiết bị vào/ra: gõ phím thì dữ liệu đi vào, màn hình là chỗ dữ liệu đi ra.', '3', () => { c.v(sang(270, 104), 338, 242); c.g(250, 214, 548, 140, tin(C[2]), .7); c.n(.8); c.m(cpu, { s: 1.07 }, .12); c.m(cpu, { s: 1 }, .15, .14); c.g(552, 140, 432, 210, tin(C[2]), .6, .3); c.n(.9); c.go(mh, 'chào'); c.n(.8); });
};

Z['1-1.1'] = c => {
  const cpu = c.v(bien(96, 96, 'CPU', 24), 556, 92); c.v(dia('Ổ đĩa'), 556, 218, 0);
  const L = ['lấy số a', 'lấy số b', 'cộng lại', 'in kết quả'], y = i => 70 + i * 48;
  const kh = c.v(vung(196, 232, 'Chương trình'), 30, 22, 0), T = L.map((t, i) => c.v(o(160, 38, t, { f: CO, z: 19 }), 128, i === 2 ? 92 : y(i), i === 2 ? 1 : 0));
  c.m(T[2], { x: 330, y: 92 }, .01);
  c.s('Một lệnh chỉ làm đúng một việc bé tí, như cộng hai số.', '0', () => { c.v(chu('một lệnh', 19, MO), 330, 52); c.n(.5); c.g(3 + 330, 92, 510, 92, tin(C[0]), .6); c.n(.7); c.m(cpu, { s: 1.07 }, .12); c.m(cpu, { s: 1 }, .15, .14); c.n(.7); });
  c.s('Xếp nhiều lệnh theo thứ tự thì thành một chương trình.', '1', () => { c.hien(kh); c.m(T[2], { x: 128, y: y(2) }, .8, .2); [0, 1, 3].forEach((i, j) => c.hien(T[i], .9 + j * .25)); c.n(2); const s = c.v(sang(172, 46), 128, y(0)); [1, 2, 3].forEach(i => { c.n(.35); c.m(s, { y: y(i) }, .25); }); c.n(.4); });
  const d = [['3', C[1]], ['4', C[1]]];
  c.s('Dữ liệu là thứ được đem ra xử lý. Cùng chương trình đó, đưa số khác thì ra kết quả khác.', '2', () => { d.forEach(([t, m], i) => { c.g(330, 70 + i * 48, 214, 70 + i * 48, nhan(t, m), .8, i * .2); }); c.n(1.2); c.g(214, y(3), 330, y(3), nhan('7', '#1c8a4c'), .7); c.n(1); d.forEach(([, m], i) => { c.g(330, 70 + i * 48, 214, 70 + i * 48, nhan(['20', '5'][i], m), .8, i * .2); }); c.n(1.2); c.g(214, y(3), 330, y(3), nhan('25', '#1c8a4c'), .7); c.n(.8); });
  c.s('Đặt cho nó một cái tên rồi cất lên ổ đĩa thì gọi là file.', '3', () => { c.an([cpu, kh, ...T]); c.n(.3); const e = c.v(tep('cong.exe'), 130, 104), f = c.v(tep('diem.txt', C[1]), 300, 104); c.v(chu('chứa lệnh', 19, MO), 130, 214); c.v(chu('chứa dữ liệu', 19, MO), 300, 214); c.m(1, { o: 1 }, .3); c.n(1); c.g(130, 104, 556, 214, tep('', XANH, 44, 54), .9); c.g(300, 104, 556, 214, tep('', C[1], 44, 54), .8, .5); c.n(1.4); });
};

Z['1-1.2'] = c => {
  c.v(dia('Ổ đĩa', 96, 90), 90, 128); const f = c.v(tep('', XANH, 44, 54), 90, 128); c.v(vung(196, 214, 'RAM'), 222, 36); const cpu = c.v(bien(108, 108, 'CPU', 26), 548, 140), rc = c.v(chu('rảnh', 19, MO), 548, 218), rr = c.v(chu('trống', 19, MO), 320, 150);
  const g = c.v(the('game', C[0], 150), 320, 120, 0);
  c.s('Game là một file nằm yên trên ổ đĩa. RAM còn trống, CPU đang rảnh.', '0.0', () => { c.n(.4); c.nhay(f); c.n(.8); });
  c.s('Bấm đúp: hệ điều hành chép game từ ổ đĩa vào RAM. Bản gốc vẫn nằm lại trên đĩa.', '0.1', () => { c.g(90, 128, 300, 120, tep('', XANH, 44, 54), 1.4, .2); c.n(1.7); c.an(rr); c.hien(g); c.n(.5); });
  c.s('CPU lấy từng lệnh trong RAM ra làm, liên tục tới khi mày tắt.', '0.2', () => { c.an(rc); for (let i = 0; i < 6; i++) { c.g(398, 120, 490, 136, tin(C[0]), .35); c.m(cpu, { s: 1.06 }, .1, .36); c.m(cpu, { s: 1 }, .12, .48); c.n(.55); } });
  c.s('Tắt game: chỗ trong RAM được dọn cho đứa khác. File trên ổ đĩa vẫn còn nguyên.', '0.3', () => { c.m(g, { s: .2, o: 0 }, .6); c.hien(rr, .5); c.hien(rc, .5); c.n(.9); c.v(ok(15), 142, 76); c.nhay(f); c.n(.5); });
};

Z['1-2.0'] = c => {
  const A = ['Word', 'Game', 'Chrome'], X = i => 130 + i * 190; A.forEach((t, i) => c.v(the(t, C[i], 130), X(i), 40)); c.v(banPhim(''), X(0), 252); c.v(dia('', 64, 50), X(1), 250); c.v(may(84, 56, ''), X(2), 246);
  const roi = [0, 1, 2].flatMap(i => [0, 1, 2].map(j => c.v(net(`M${X(i)} 60L${X(j)} 218`, C[i], 3), 0, 0, { d: 0 })));
  c.s('Không có hệ điều hành: chương trình nào cũng phải tự lo từng loại thiết bị. Rối và giẫm chân nhau.', '0', () => { roi.forEach((k, i) => c.m(k, { d: 1 }, .4, .2 + i * .14)); c.n(1.8); [X(0), X(1), X(2)].forEach((q, i) => { const k = c.v(x(14), q, 206, { o: 0, s: .4 }); c.m(k, { o: 1, s: 1 }, .2, i * .2); }); c.n(1); });
  const hdh = c.v(bien(520, 54, 'Hệ điều hành', 24), 320, 146, 0);
  c.s('Có hệ điều hành đứng giữa: chương trình chỉ nói mình cần gì, phần còn lại nó lo.', '1', () => { c.an(roi); c.n(.3); c.hien(hdh); c.n(.3); [[0, 1, 'mở file'], [2, 2, 'hiện chữ'], [1, 0, 'đọc phím']].forEach(([i, j, t]) => { c.g(X(i), 62, X(i), 112, nhan(t, C[i]), .5); c.n(.55); c.g(X(j), 176, X(j), 212, tin(C[i]), .4); c.n(.6); }); }, 0);
  c.s('Hai đứa cùng đòi một thứ thì nó cho lần lượt từng đứa.', '1', () => { c.g(X(0), 62, X(0), 112, nhan('ghi đĩa', C[0]), .5); c.g(X(2), 62, X(2), 112, nhan('ghi đĩa', C[2]), .5); c.n(.7); c.g(X(1), 176, X(1), 214, tin(C[0]), .5); c.n(.8); c.g(X(1), 176, X(1), 214, tin(C[2]), .5); c.n(.7); });
};

Z['1-2.1'] = c => {
  const T = ['Tiến trình', 'Bế tắc', 'Bộ nhớ', 'Vào/ra', 'File'], N = T.map((t, i) => c.v(o(116, 38, t, { z: 19 }), 74 + i * 123, 270)), len = i => { N.forEach((k, j) => c.m(k, { f: j === i ? C[0] : 'var(--bg)', tc: j === i ? '#fff' : 'var(--ink)' }, .01)); };
  c.s('Tiến trình: ba đứa cùng đòi CPU. Chọn xem ai lên trước.', '0.0', () => { len(0); c.v(bien(104, 88, 'CPU', 24), 470, 120); const K = [0, 1, 2].map(i => c.v(P(i), 90 + i * 70, 120)); c.n(.5); [2, 1, 0].forEach((i, j) => { c.m(K[i], { x: 386 }, .5); c.n(.75); c.m(K[i], { x: 470, o: 0 }, .3); [...Array(i).keys()].forEach(q => c.m(K[q], { x: 90 + (q + 1 + j) * 70 }, .3, .1)); c.n(.35); }); });
  c.s('Bế tắc: đứa này chờ đứa kia, đứa kia chờ lại đứa này. Phải có người gỡ.', '0.1', () => { len(1); c.v(nguoi(C[2]), 200, 116); c.v(nguoi(C[4]), 440, 116); c.v(mui(240, 96, 400, 96, DO, -.18, 5), 0, 0); c.v(mui(400, 136, 240, 136, DO, -.18, 5), 0, 0); c.v(chu('chờ', 20, 'var(--hot)', 'middle', 700), 320, 66); c.v(chu('chờ', 20, 'var(--hot)', 'middle', 700), 320, 176); c.v(xoay(12), 320, 116); c.n(1.4); });
  c.s('Bộ nhớ: RAM có hạn. Chia cho ai, bao nhiêu, ở chỗ nào?', '0.2', () => { len(2); c.v(vung(500, 110, 'RAM'), 70, 66); [[150, 120, 0, 'Word'], [292, 130, 1, 'Chrome'], [420, 90, 2, 'nhạc']].forEach(([X, w, i, t], j) => { const k = c.v(o(w, 50, t, { f: C[i], c: '#fff', s: 'none' }), X, -40, { o: 0 }); c.m(k, { o: 1, y: 136 }, .5, .3 + j * .4); }); c.n(1.9); });
  c.s('Vào/ra: nói chuyện với bàn phím, máy in, màn hình, mỗi thứ một kiểu.', '0.3', () => { len(3); c.v(bien(96, 80, 'CPU', 23), 320, 112); c.v(banPhim(), 110, 108); c.v(mayIn(), 530, 104); c.g(160, 108, 266, 112, tin(C[2]), .6, .2); c.n(1); c.g(374, 112, 484, 108, tin(C[1]), .6); c.n(1); });
  c.s('File: cất dữ liệu lên đĩa, đặt tên để lần sau còn tìm ra.', '0.4', () => { len(4); c.v(dia('', 110, 104), 470, 120); const k = c.v(tep('bai1.cpp'), 150, 104); c.n(.6); c.g(150, 104, 470, 118, tep('', XANH, 44, 54), 1); c.n(1.3); c.nhay(k); c.g(470, 118, 260, 104, tep('', XANH, 44, 54), .9); c.n(1); });
  c.s('Chương 7: ngồi vào máy Linux, gõ lệnh, và gặp lại đủ cả năm việc.', '1', () => { len(-1); c.v(cua(420, 206, 'Terminal'), 110, 18); [['$ ps aux', 'tiến trình'], ['$ free -h', 'bộ nhớ'], ['$ ls -la', 'file']].forEach(([a, b], i) => { const k = c.v(ma('', 20, '#8ff0c0'), 134, 82 + i * 48); c.go(k, a, .2 + i * .8); c.hien(c.v(chu(b, 19, '#b9c2d0', 'end', 500), 506, 82 + i * 48, 0), .7 + i * .8); }); c.n(2.8); });
};

Z['1-2.2'] = c => {
  c.v(the('Word', C[0], 150), 170, 38); c.v(the('Chrome', C[1], 150), 470, 38); c.v(vung(600, 96, ''), 20, 94, {}); c.v(chu('Nhân', 22, MO, 'start', 700), 36, 118); c.v(banPhim(''), 170, 254); c.v(dia('', 72, 54), 470, 254);
  c.s('Nhân đứng giữa. Chương trình không được đụng thẳng vào phần cứng, thử là bị chặn.', '0', () => { c.v(sang(610, 104), 320, 142); const k = c.v(tin(C[1]), 470, 62); c.m(k, { y: 90 }, .4, .4); c.n(.9); c.v(x(17), 470, 94); c.m(k, { y: 62 }, .3, .3); c.n(1); });
  c.s('Lời gọi hệ thống: Chrome nhờ “mở file này”. Nhân đọc đĩa rồi đưa dữ liệu lên.', '1', () => { c.g(470, 60, 470, 126, nhan('mở file', C[1]), .7); c.n(.9); c.g(470, 170, 470, 226, tin(C[1]), .5); c.n(.7); c.g(470, 226, 470, 170, tin('#1c8a4c'), .5); c.n(.6); c.g(470, 126, 470, 60, nhan('đây', '#1c8a4c'), .7); c.n(.8); });
  const d1 = c.v(o(150, 40, 'driver phím', { f: CO, z: 18 }), 170, 158, 0), d2 = c.v(o(150, 40, 'driver đĩa', { f: CO, z: 18 }), 470, 158, 0);
  c.s('Driver: mỗi loại thiết bị một cái, biết đúng cách ra lệnh cho thiết bị đó.', '2', () => { c.hien([d1, d2]); c.n(.4); c.nhay(d2); c.g(470, 180, 470, 226, tin(C[1]), .5, .2); c.n(.9); c.nhay(d1); c.g(170, 180, 170, 232, tin(C[0]), .5, .2); c.n(.8); });
  c.s('Ngắt: bấm một phím, bàn phím báo lên. CPU dừng việc đang làm, xử lý xong thì làm tiếp.', '3', () => { c.v(sang(110, 62), 170, 254); const b = c.v(chuong(), 80, 240); c.nhay(b, .3); c.nhay(b, .8); c.g(170, 232, 170, 180, tin(DO), .5, .5); c.n(1.2); c.nhay(d1); c.n(.3); c.g(170, 126, 170, 60, nhan('chữ A', '#1c8a4c'), .7); c.n(.9); });
};

Z['1-3.0'] = c => {
  c.s('Bit: một công tắc. Chỉ có tắt là 0, bật là 1.', '0', () => { const k = c.v(o(90, 100, '0', { z: 52, r: 14, f: CO }), 320, 130), t = c.v(chu('tắt', 22, MO), 320, 214); [['1', 'bật'], ['0', 'tắt'], ['1', 'bật']].forEach(([a, b], i) => { c.m(k, { t: a, f: a === '1' ? '#f6c13a' : CO, tc: a === '1' ? '#1a1d28' : 'var(--ink)' }, .01, .7 + i * .8); c.m(t, { t: b }, .01, .7 + i * .8); }); c.n(3); });
  c.s('Byte: tám bit đứng liền nhau. Tám bit này là chữ A.', '1', () => { [...'01000001'].forEach((b, i) => { const k = c.v(o(54, 64, b, { z: 28, f: b === '1' ? '#f6c13a' : CO, c: b === '1' ? '#1a1d28' : 'var(--ink)' }), 110 + i * 60, 100, 0); c.hien(k, i * .12); }); c.n(1.3); c.v(mui(320, 142, 320, 182, MO, 0, 4), 0, 0); c.v(bien(70, 64, 'A', 34), 320, 222); c.n(.7); });
  c.s('Mỗi bậc gấp 1024 lần bậc trước. 1 GB là hơn một tỉ byte.', '2', () => { [['1 byte', 'một chữ cái', 8], ['1 KB', 'nửa trang chữ', 60], ['1 MB', 'một tấm ảnh', 170], ['1 GB', 'một bộ phim', 372]].forEach(([a, b, w], i) => { const y = 50 + i * 62; c.v(chu(a, 21, 'var(--ink)', 'start', 700), 24, y); const k = c.v(dai(w, 30, C[i]), 116, y, { sx: 0 }); c.m(k, { sx: 1 }, .5, .2 + i * .4); c.hien(c.v(chu(b, 18, MO, 'start', 500), 128 + w, y, 0), .6 + i * .4); }); c.n(2.4); });
  c.s('Thêm một bit là gấp đôi số thứ đếm được: 2, rồi 4, rồi 8.', '3', () => { [1, 2, 3].forEach((n, i) => { const X = 110 + i * 210; c.hien(c.v(chu(n + ' bit', 22, 'var(--ink)', 'middle', 700), X, 34, 0), i * .9); for (let k = 0; k < 2 ** n; k++) { const cot2 = n === 3; c.hien(c.v(o(n * 17 + 16, 32, k.toString(2).padStart(n, '0'), { ma: 1, f: CO, z: 19 }), X + (cot2 ? (k % 2 ? 40 : -40) : 0), 78 + (cot2 ? Math.floor(k / 2) : k) * 42, 0), i * .9 + .2 + k * .08); } c.hien(c.v(chu(2 ** n + ' thứ', 21, 'var(--link)', 'middle', 700), X, 270, 0), i * .9 + .7); }); c.n(3.6); });
  c.s('Mấy số nên thuộc: 10 bit là 1024, 12 bit là 4096, 16 bit là 65 536.', '4.1 4.2 4.3', () => { [['10 bit', '1024', '1 K'], ['12 bit', '4096', '4 K'], ['16 bit', '65 536', '64 K']].forEach(([a, b, d], i) => { const y = 74 + i * 76; c.hien(c.v(o(110, 50, a, { f: CO, z: 22 }), 120, y, 0), i * .5); c.hien(c.v(chu(b, 30, 'var(--ink)', 'middle', 700), 330, y, 0), .2 + i * .5); c.hien(c.v(nhan(d, C[0], 22), 520, y, 0), .4 + i * .5); }); c.n(2.2); });
};

Z['1-3.1'] = c => {
  const X = i => 38 + i * 37.6, chuC = 'quanphohedieuhan', O = [...chuC].map((t, i) => c.v(o(34, 48, t, { z: 21, f: CO, r: 5 }), X(i), 110)), S = O.map((_, i) => c.v(chu(String(i), 17, MO), X(i), 154, 0));
  c.s('RAM là một dãy ngăn rất dài. Mỗi ngăn chứa được 1 byte.', '0', () => { O.slice(0, 16).forEach((k, i) => c.nhay(k, .1 + i * .07)); c.n(1.5); });
  c.s('Mỗi ngăn có một số thứ tự, đếm từ 0. Số đó gọi là địa chỉ.', '1', () => { S.forEach((k, i) => c.hien(k, .1 + i * .06)); c.n(1.3); const s = c.v(sang(40, 76), X(5), 124); c.v(nhan('địa chỉ 5', DO), X(5), 54); c.n(.9); }, 0);
  const K = [0, 1, 2, 3].map(i => c.v(`<path d="M${X(i * 4) - 17} 178v10h${37.6 * 3 + 34}v-10" fill="none" stroke="${C[i]}" stroke-width="4"/>`, 0, 0, 0)), Kt = [0, 1, 2, 3].map(i => c.v(chu('khối ' + i, 19, 'var(--ink)', 'middle', 700), (X(i * 4) + X(i * 4 + 3)) / 2, 208, 0));
  c.s('Gom bốn ngăn thành một khối. Giờ hỏi: ngăn 14 nằm ở khối nào?', '2', () => { K.forEach((k, i) => { c.hien([k, Kt[i]], .2 + i * .25); }); c.n(1.4); c.v(sang(40, 76), X(14), 124); c.v(nhan('ngăn 14', DO), X(14) - 20, 54); c.n(.6); }, 0);
  c.s('14 chia 4 được 3, dư 2. Vậy là khối 3, vị trí 2 (đếm từ 0).', '2', () => { c.v(chu('14 = 3 × 4 + 2', 30, 'var(--ink)', 'middle', 700), 320, 258); [0, 1, 2, 3].forEach(i => c.v(sang(156, 40, i === 3 ? DO : 'transparent'), (X(i * 4) + X(i * 4 + 3)) / 2, 208)); [0, 1, 2].forEach(i => { const k = c.v(chu(String(i), 20, 'var(--hot)', 'middle', 700), X(12 + i), 72, 0); c.hien(k, .4 + i * .4); }); c.n(1.4); c.v(sang(40, 76), X(14), 124); c.n(.5); });
};

Z['1-3.2'] = c => {
  c.s('Nhị phân 0110: từ phải sang trái mỗi chỗ đáng giá 1, 2, 4, 8. Chỗ nào có số 1 thì cộng vào.', '0', () => { [...'0110'].forEach((b, i) => { const X = 194 + i * 84; c.v(o(70, 74, b, { z: 36, f: b === '1' ? '#f6c13a' : CO, c: b === '1' ? '#1a1d28' : 'var(--ink)' }), X, 118); c.hien(c.v(chu(String(8 >> i), 24, MO, 'middle', 700), X, 58, 0), .2 + (3 - i) * .3); }); c.n(1.6); const a = c.v(sang(80, 118), 278, 98, 0), b = c.v(sang(80, 118), 362, 98, 0); c.hien(a); c.hien(b, .4); c.n(1); c.v(chu('4 + 2 = 6', 34, 'var(--ink)', 'middle', 700), 320, 222); c.n(.6); });
  c.s('Hex: gom bốn bit thành một ký tự. 1111 là F, 0000 là 0, 1010 là A.', '1', () => { [['1111', 'F'], ['0000', '0'], ['1010', 'A']].forEach(([a, b], i) => { const X = 140 + i * 180; c.v(o(124, 58, a, { ma: 1, z: 28, f: CO }), X, 92); c.hien(c.v(mui(X, 128, X, 166, MO, 0, 4), 0, 0, 0), .3 + i * .5); c.hien(c.v(bien(66, 62, b, 32), X, 206, 0), .5 + i * .5); }); c.n(2.2); });
  c.s('Một giây chia nghìn là mili giây, chia nghìn nữa là micro giây, rồi tới nano giây.', '2', () => { [['1 giây', 'ổ đĩa cũ đọc 100 lần', 420], ['1 ms', 'CPU làm cả triệu lệnh', 230], ['1 µs', 'CPU làm cả nghìn lệnh', 110], ['1 ns', 'CPU làm vài lệnh', 30]].forEach(([a, b, w], i) => { const y = 48 + i * 64; c.v(chu(a, 21, 'var(--ink)', 'start', 700), 24, y - 8); const k = c.v(dai(w, 14, C[i]), 116, y + 14, { sx: 0 }); c.m(k, { sx: 1 }, .4, .2 + i * .45); c.hien(c.v(chu(b, 18, MO, 'start', 500), 116, y - 9, 0), .4 + i * .45); }); c.n(2.6); });
};
}
