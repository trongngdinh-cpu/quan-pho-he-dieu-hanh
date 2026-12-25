// Hình động bổ sung cho chương 2 và 3 (đi với ly2.js).
{
const { HINH: Z, HV } = Dong, { MAU: C, NEN, VIEN, DO, XANH, chu, ma, o, vung, bien, bien2, nhan, phieu, P, dai, cua, tin, x, ok, tron, net, mui, tep, dia, may, mayIn, banPhim, nguoi, khoa, xoay, sang } = HV;
const LA = '#1c8a4c', XAM = '#7f8da1', MO = 'var(--mut)', INK = 'var(--ink)', XX = 'var(--link)', CO = 'var(--cobg)';
const kh = (w, h, t, m, z = 19) => o(w, h, t, { f: m, c: '#fff', s: 'none', r: 4, z });
const ve = (c, m, d = .6, t = 0) => { const k = c.v(m, 0, 0, { d: 0 }); c.m(k, { d: 1 }, d, t); return k; };
const so = (t, z = 24, m = INK) => ma(t, z, m, 'middle');

/* ===== 2-2: ba cách vẽ ===== */
Z['2-2.6'] = c => {
  const T = 'ABCD'.split('');
  c.s('Hình a: chỉ có một con trỏ lệnh. Nó chạy trong A một lúc, nhảy sang B, rồi C, rồi D.', '0', () => {
    T.forEach((t, i) => c.v(o(150, 54, t, { f: C[i], c: '#fff', s: 'none', r: 0, z: 24 }), 320, 60 + i * 60)); c.v(nhan('một con trỏ lệnh', XANH), 116, 40);
    const k = c.v('<path d="M0 0l-22-13v26z" fill="' + DO + '"/>', 238, 44); [0, 1, 2, 3, 0, 1].forEach((i, j) => { if (j) { c.m(k, { x: 210 }, .12); c.m(k, { y: 44 + i * 60 }, .22, .12); c.m(k, { x: 238 }, .12, .34); c.n(.48); } c.m(k, { y: 78 + i * 60 }, .5); c.n(.55); });
  });
  c.s('Hình b: coi như mỗi tiến trình có con trỏ lệnh riêng, cứ thế chạy từ trên xuống, không dính tới nhau.', '1', () => {
    T.forEach((t, i) => { const X = 96 + i * 150; c.v(o(104, 190, '', { f: C[i], s: 'none' }), X, 170); c.v(chu(t, 26, '#fff', 'middle', 700), X + 22, 100); }); c.v(nhan('bốn con trỏ lệnh', XANH), 320, 36);
    const K = T.map((_, i) => c.v('<path d="M0 0l-22-13v26z" fill="#fff"/>', 82 + i * 150, 96)); for (let q = 0; q < 3; q++) { K.forEach((k, i) => c.m(k, { y: 140 + q * 50 }, .7, i * .06)); c.n(.95); }
  });
  c.s('Hình c: kẻ một vạch thời gian. Ở vạch nào cũng chỉ có đúng một thanh màu, nhưng cả bốn hàng đều dài ra.', '2', () => {
    c.v(net('M70 258H616', VIEN, 3)); c.v(chu('thời gian', 18, MO), 560, 280); T.forEach((t, i) => c.v(chu(t, 22, INK, 'middle', 700), 44, 60 + i * 56));
    const v = c.v('<path d="M0 34V258" stroke="' + DO + '" stroke-width="3"/>', 76, 0); [0, 1, 2, 3, 0, 1, 2, 3].forEach((i, j) => { const k = c.v(dai(62, 22, C[i]), 78 + j * 66, 60 + i * 56, { sx: .01 }); c.m(k, { sx: 1 }, .42); c.m(v, { x: 78 + j * 66 + 62 }, .42); c.n(.46); });
  });
};

/* ===== 2-2b: sơ đồ hàng đợi ===== */
Z['2-2.7'] = c => {
  const hop = (X, y, t) => { c.v(o(150, 42, ''), X, y); c.v(chu(t, 17, MO), X, y + 34); [0, 1, 2].forEach(i => c.v(net(`M${X - 37 + i * 37} ${y - 20}V${y + 20}`, VIEN, 1.5))); };
  hop(236, 44, 'hàng đợi sẵn sàng'); const cpu = c.v(bien(96, 74, ''), 460, 46); c.v(chu('CPU', 20, INK, 'start', 700), 516, 72); hop(236, 232, 'hàng đợi thiết bị'); c.v(o(150, 40, 'tiến trình con', { z: 18, f: CO }), 236, 150);
  c.v(mui(316, 44, 408, 44), 0, 0); c.v(net('M460 84V232H316', VIEN, 3)); c.v(net('M460 150H316', VIEN, 3)); c.v(net('M460 104H70V44', VIEN, 3)); c.v(net('M158 150H70', VIEN, 3)); c.v(net('M158 232H70V104', VIEN, 3)); c.v(mui(70, 44, 156, 44));
  const p = c.v(P(0), 24, 44, { s: .8 });
  const vao = () => { c.m(p, { x: 124 }, .4); c.n(.4); c.m(p, { x: 272 }, .4); c.n(.6); c.m(p, { x: 460, o: .95 }, .5); c.n(.5); c.m(cpu, { s: 1.06 }, .15); c.m(cpu, { s: 1 }, .15, .15); c.n(.5); };
  c.s('Tiến trình mới vào hàng đợi sẵn sàng. Tới lượt thì lên CPU.', '0', () => { vao(); });
  c.s('Hết thời gian sử dụng CPU: quay thẳng về hàng đợi sẵn sàng.', '2', () => { c.v(nhan('hết thời gian', C[0]), 372, 104); c.m(p, { y: 104 }, .3); c.n(.3); c.m(p, { x: 70 }, .8); c.n(.8); c.m(p, { y: 44 }, .3); c.n(.3); vao(); });
  c.s('Yêu cầu vào/ra: sang hàng của đúng thiết bị đó. Máy in xong việc mới được về hàng sẵn sàng.', '3', () => { c.v(nhan('xin máy in', C[1]), 540, 200); c.v(mayIn(''), 540, 254); c.m(p, { y: 232 }, .6); c.n(.6); c.m(p, { x: 272 }, .5); c.n(1.1); c.m(p, { x: 70 }, .6); c.n(.6); c.m(p, { y: 44 }, .5); c.n(.5); vao(); });
  c.s('Gọi một tiến trình con: chờ con chạy xong rồi về hàng sẵn sàng.', '4', () => { const k = c.v(phieu('con', C[3], 16), 318, 150, { s: .8 }); c.m(p, { y: 150 }, .4); c.n(.4); c.m(p, { x: 372 }, .3); c.n(.3); c.m(k, { r: 360 }, .9); c.n(1); c.v(ok(13), 344, 126); c.m(p, { x: 70 }, .8); c.n(.8); c.m(p, { y: 44 }, .4); c.n(.4); vao(); });
  c.s('Kết thúc: ra khỏi hệ thống.', '1', () => { c.v(mui(508, 44, 610, 44, DO, 0, 5)); c.v(chu('kết thúc', 18, 'var(--hot)'), 566, 20); c.m(p, { x: 600, o: 0 }, .9, .3); c.n(1.2); });
  c.s('Mỗi hàng là các PCB nối đuôi nhau. head chỉ đứa đầu, tail chỉ đứa cuối.', '5', () => { c.v(`<rect width="640" height="300" fill="var(--soft)"/>`); c.v(o(96, 44, 'head', { f: XANH, c: '#fff', s: 'none' }), 76, 92); c.v(o(96, 44, 'tail', { f: XANH, c: '#fff', s: 'none' }), 76, 190); [7, 2, 5].forEach((n, i) => { c.v(o(112, 64, 'PCB ' + n, { f: C[i], c: '#fff', s: 'none' }), 236 + i * 160, 92); }); c.v(mui(126, 92, 176, 92, XX, 0, 4)); [0, 1].forEach(i => c.v(mui(294 + i * 160, 92, 338 + i * 160, 92, XX, 0, 4))); ve(c, mui(126, 190, 548, 128, DO, .12, 4), .7, .8); c.n(2); });
};

/* ===== 2-3c: khoá ===== */
const cuaP = (w, h, t) => vung(w, h, t, { f: NEN });
Z['2-4.5'] = c => {
  const nen = [c.v(cuaP(200, 190, 'Đoạn găng'), 400, 50)], K = c.v(khoa(), 400, 136, { s: 1.2 }), L = [0, 1, 2].map(i => c.v(P(i), 70 + i * 74, 150));
  c.s('Mutex: P1 khoá cửa rồi vào. P2 tới thấy khoá thì đứng chờ. P1 ra, mở khoá, P2 mới vào.', '0', () => { c.m(L[0], { x: 500 }, .7); c.n(.75); c.nhay(K); c.m(L[1], { x: 336 }, .5); c.n(.6); const n = c.v(nhan('chờ', C[1]), 336, 92); c.n(1); c.an(n); c.m(L[0], { x: 500, y: 330, o: 0 }, .5); c.n(.55); c.nhay(K); c.m(L[1], { x: 500 }, .6); c.n(.8); c.an(L[1]); });
  c.an([...nen, K, ...L]); const bai = c.v(cuaP(260, 130, 'bãi xe'), 330, 120, 0), so1 = c.v(o(120, 76, '3', { f: '#10141b', c: '#5fd08a', s: 'none', z: 46, w: 700 }), 120, 108, 0), t1 = c.v(chu('số chỗ trống', 19, MO), 120, 168, 0), X = [0, 1, 2, 3].map(i => c.v(P(i), 60 + i * 60, 252, 0));
  const cho = [376, 460, 544], dem = (n, tre = 0) => { c.m(so1, { t: String(n) }, .01, tre); c.nhay(so1, tre); };
  c.s('Semaphore: một bảng điện ghi số chỗ còn lại. Ba chỗ thì đặt ban đầu là 3.', '1', () => { c.hien([bai, so1, t1, ...X], .3); c.n(.8); c.nhay(so1); c.n(1); });
  c.s('wait: còn chỗ thì trừ 1 rồi vào. Về 0 thì đứa sau phải ngủ chờ.', '2', () => { [0, 1, 2].forEach(i => { dem(2 - i); c.m(X[i], { x: cho[i], y: 196 }, .5, .1); c.n(.75); }); c.v(nhan('P4 chờ', C[3]), 240, 210); c.nhay(X[3]); c.n(1); });
  c.s('signal: P2 đi ra. Có P4 đang ngủ chờ nên đánh thức nó vào thế chỗ, bảng vẫn ghi 0.', '3', () => { c.m(X[1], { y: 330, o: 0 }, .6); c.n(.7); c.m(X[3], { x: cho[1], y: 196 }, .7); c.n(.9); c.nhay(so1); c.n(.6); });
  c.s('P1 đi ra, không ai chờ: cộng 1, bảng thành 1.', '3', () => { c.m(X[0], { y: 330, o: 0 }, .6); c.n(.6); dem(1); c.n(1); });
};

Z['2-4.6'] = c => {
  const n = 4, X0 = 212, sl = i => X0 + i * 72; c.v(chu('kệ 4 ô', 19, MO), 320, 40); Array.from({ length: n }, (_, i) => c.v(o(64, 64, ''), sl(i), 100)); c.v(nguoi(C[0], 'sản xuất'), 70, 100); c.v(nguoi(C[2], 'tiêu thụ'), 570, 100);
  c.v(o(150, 44, ''), 150, 238); const tr = c.v(chu('trong = 4', 21, INK, 'middle', 700), 150, 238); c.v(o(150, 44, ''), 490, 238); const co = c.v(chu('co = 0', 21, INK, 'middle', 700), 490, 238); const kk = c.v(khoa(), 320, 226, { s: 1.1 }), kt = c.v(chu('khoa', 18, MO), 320, 270);
  const mon = Array.from({ length: n }, (_, i) => c.v(phieu('', C[0]), 70, 90, 0)); let T = 4, F = 0; const ghi = () => { c.m(tr, { t: `trong = ${T}` }, .01); c.m(co, { t: `co = ${F}` }, .01); };
  const bo = (i, d = 1) => { T--; ghi(); c.nhay(tr); c.n(.3 * d); c.nhay(kk); c.hien(mon[i]); c.m(mon[i], { x: sl(i), y: 100 }, .5 * d, .1); c.n(.65 * d); F++; ghi(); c.nhay(co); c.n(.35 * d); };
  const lay = (i, d = 1) => { F--; ghi(); c.nhay(co); c.n(.3 * d); c.nhay(kk); c.m(mon[i], { x: 570, y: 90 }, .5 * d, .1); c.an(mon[i], .6 * d); c.n(.75 * d); T++; ghi(); c.nhay(tr); c.n(.35 * d); };
  c.s('Hai bên dùng chung một cái kệ có số ô giới hạn.', '0', () => { c.v(sang(300, 80), 320, 100); c.n(1.4); });
  c.s('trong: còn mấy ô trống, bắt đầu bằng cỡ kệ. co: có mấy ô đã có hàng, bắt đầu bằng 0.', '1 2', () => { c.nhay(tr, .3); c.nhay(co, 1.2); c.n(2); });
  c.s('khoa: ai sửa kệ thì phải cầm khoá, để hai đứa không thò tay vào cùng lúc.', '3', () => { c.nhay(kk, .3); c.nhay(kt, .3); c.n(1.2); });
  c.s('Sản xuất: trừ trong, khoá, bỏ hàng, mở khoá, cộng co.', '4.0', () => { bo(0, 1.3); bo(1); });
  c.s('Tiêu thụ: trừ co, khoá, lấy hàng, mở khoá, cộng trong.', '4.1', () => { lay(0, 1.3); });
  c.s('Kệ đầy: trong về 0, bên sản xuất phải ngủ chờ, tới khi bên kia lấy bớt.', '4.0', () => { c.m(mon[0], { x: 70, y: 90 }, .01); bo(2, .6); bo(3, .6); bo(0, .6); const k = c.v(nhan('chờ', DO), 70, 40); c.n(1); lay(1); c.an(k); c.n(.4); });
};

/* ===== 2-6: fork, exec, shell ===== */
const pr = (t, pid, m, w = 150) => o(w, 74, '', { f: m, s: 'none' }) + `<g transform="translate(0 -14)">${chu(t, 21, '#fff', 'middle', 700)}</g><g transform="translate(0 16)">${chu('PID ' + pid, 18, '#fff')}</g>`;
Z['2-6.0'] = c => {
  const a = c.v(pr('cha', 100, C[0]), 320, 70), b = c.v(pr('con', 101, C[1]), 320, 70, 0);
  c.s('Một tiến trình gọi fork(). Nó tách làm hai, giống hệt nhau từ mã lệnh tới giá trị biến.', '0', () => { c.nhay(a); const f = c.v(nhan('fork()', DO), 320, 150); c.n(.9); c.an(f); c.hien(b); c.m(a, { x: 180 }, .8); c.m(b, { x: 460 }, .8); c.n(1); ['x = 5', 'x = 5'].forEach((t, i) => c.v(so(t, 21), 180 + i * 280, 136)); c.n(.7); });
  c.s('Cả hai chạy tiếp từ ngay sau dòng fork(). Ở con, fork() trả về 0.', '1', () => { c.v(so('pid = fork()', 21), 320, 180); ve(c, mui(400, 196, 452, 232, C[1], 0, 4)); const n = c.v(o(110, 56, '0', { f: C[1], c: '#fff', s: 'none', z: 32, w: 700 }), 480, 258, 0); c.hien(n, .6); c.nhay(b, .8); c.n(1.4); });
  c.s('Ở cha, fork() trả về PID của con. Nhờ hai số khác nhau mà code biết mình là ai.', '2', () => { c.v(so('pid = fork()', 21), 320, 180); c.v(o(110, 56, '0', { f: C[1], c: '#fff', s: 'none', z: 32, w: 700 }), 480, 258); ve(c, mui(240, 196, 188, 232, C[0], 0, 4)); const n = c.v(o(110, 56, '101', { f: C[0], c: '#fff', s: 'none', z: 30, w: 700 }), 160, 258, 0); c.hien(n, .6); c.nhay(a, .8); c.n(1.6); });
  c.s('Hết bộ nhớ hoặc quá nhiều tiến trình: trả về −1, không có con nào.', '3', () => { c.m(b, { o: 0, s: .4 }, .4); c.v(o(110, 56, '−1', { f: DO, c: '#fff', s: 'none', z: 30, w: 700 }), 180, 200); c.v(x(18), 460, 70); c.n(1.2); });
};
Z['2-6.1'] = c => {
  const b = c.v(pr('shell', 101, C[1]), 460, 80), a = c.v(pr('shell', 100, C[0]), 170, 80); c.v(chu('cha', 18, MO), 170, 24); c.v(chu('con', 18, MO), 460, 24);
  const m = c.v(pr('ls', 101, C[2]), 460, 80, 0);
  c.s('exec: con thay ruột. Chương trình ls nạp đè lên, PID vẫn là 101.', '0', () => { const f = c.v(tep('ls', XANH, 48, 60), 460, 226); c.n(.6); c.m(f, { y: 90, s: .5, o: 0 }, .8); c.n(.7); c.hien(m); c.m(b, { o: 0 }, .3); c.nhay(m, .4); c.n(1); });
  c.s('waitpid: cha đứng chờ. Con xong thì đưa cha mã kết thúc, rồi biến mất hẳn.', '1', () => { const k = c.v(nhan('chờ', C[0]), 170, 146), q = c.v(xoay(11), 230, 146); c.n(1.3); c.g(460, 130, 180, 130, nhan('mã 0', LA), .9); c.n(1); c.an([k, q]); c.m(m, { o: 0, s: .3 }, .4); c.n(.7); });
  const z = c.v(pr('ls', 101, XAM), 460, 80, 0);
  c.s('Cha không gọi wait: con đã xong mà PCB vẫn nằm lại trong bảng tiến trình. Đó là zombie.', '2', () => { c.hien(z); c.n(.4); c.v(nhan('đã exit, chờ cha lấy mã', XAM), 460, 146); c.v(o(330, 50, '101   ls   zombie', { ma: 1 }), 320, 236); c.v(chu('bảng tiến trình', 18, MO), 320, 192); c.nhay(z, .6); c.n(1.4); });
  c.s('Cha chết trước: con thành mồ côi, PID 1 nhận nuôi.', '3', () => { c.an(z); const d = c.v(pr('ls', 101, C[2]), 460, 80), e = c.v(pr('systemd', 1, XANH, 170), 320, 232); c.m(a, { o: 0, s: .4 }, .5, .4); c.n(1); ve(c, mui(396, 206, 452, 126, XX, 0, 5)); c.n(1); });
};
Z['2-6.2'] = c => {
  const w = c.v(cua(300, 120, 'mini-shell'), 20, 16), g = c.v(ma(' ', 19, '#5fd08a').replace('<text', '<text xml:space="preserve"'), 36, 66), a = c.v(pr('shell', 100, C[0]), 440, 70), b = c.v(pr('shell', 101, C[1]), 440, 212, 0), m = c.v(pr('ls', 101, C[2]), 440, 212, 0);
  c.s('Shell in dấu nhắc, chờ mày gõ. Đọc xong thì tách ra: lệnh là ls, đối số là -la.', '0.0', () => { c.go(g, '$ ls -la', .2, .09); c.n(1.4); [['ls', C[2]], ['-la', C[4]]].forEach(([t, f], i) => { c.v(nhan(t, f), 90 + i * 90, 176); }); c.n(.9); });
  c.s('Gõ cd thì khác: shell tự đổi thư mục của chính nó, không đẻ con.', '0.1', () => { c.m(g, { t: '$ cd /home' }, .01); c.n(.6); c.v(nhan('/ → /home', C[0]), 440, 134); c.nhay(a); c.n(1.1); });
  c.s('Lệnh ls: shell fork ra một đứa con.', '0.2', () => { c.m(g, { t: '$ ls -la' }, .01); c.n(.4); const f = c.v(nhan('fork()', DO), 560, 140); c.hien(b, .3); c.n(1.1); });
  c.s('Con gọi execvp, biến thành ls và chạy.', '0.3', () => { c.v(nhan('execvp()', DO), 566, 158); c.n(.4); c.hien(m); c.m(b, { o: 0 }, .2, .1); c.n(.5); ['bai1.cpp', 'anh.png'].forEach((t, i) => { c.v(ma(t, 19, '#e8ecf3'), 36, 92 + i * 24); c.n(.4); }); });
  c.s('Cha gọi waitpid chờ. ls xong thì vòng lặp quay lại từ đầu, in dấu nhắc mới.', '0.4', () => { c.v(nhan('waitpid()', C[0]), 566, 122); c.v(ma('bai1.cpp', 19, '#e8ecf3'), 36, 92); c.v(ma('anh.png', 19, '#e8ecf3'), 36, 116); c.n(1.1); c.m(m, { o: 0, s: .4 }, .4); c.n(.6); c.nhay(a); });
  const T = [['0', 'bàn phím'], ['1', 'màn hình'], ['2', 'màn hình']]; const K = [w, g, a, b, m];
  let r1;
  c.s('Mỗi tiến trình có bảng file đang mở. Số 1 là đầu ra, bình thường nối ra màn hình.', '1', () => { c.an(K); c.n(.3); T.forEach(([n, t], i) => { c.v(o(56, 48, n, { f: C[2], c: '#fff', s: 'none', r: 0, ma: 1 }), 90, 84 + i * 56); c.v(o(180, 48, t, { r: 0 }), 210, 84 + i * 56); }); c.v(chu('bảng của ls', 19, MO), 180, 36); c.v(may(120, 84), 500, 120); ve(c, mui(304, 140, 432, 124, XX, 0, 5)); c.n(1.4); });
  c.s('Gặp dấu >: cho số 1 trỏ vào a.txt trước khi exec. ls vẫn ghi ra số 1, chữ chảy vào file.', '2', () => { c.an(K); T.forEach(([n, t], i) => { c.v(o(56, 48, n, { f: C[2], c: '#fff', s: 'none', r: 0, ma: 1 }), 90, 84 + i * 56); const k = c.v(o(180, 48, t, { r: 0 }), 210, 84 + i * 56); if (i === 1) { c.m(k, { t: 'a.txt', f: '#ffe9a8', tc: '#1a1d28' }, .01, .6); c.nhay(k, .6); } }); c.v(chu('bảng của ls', 19, MO), 180, 36); c.v(may(120, 84), 500, 80); c.v(tep('a.txt'), 500, 208); c.n(1); ve(c, mui(304, 146, 454, 200, DO, 0, 5)); c.n(.7); [0, 1, 2].forEach(i => { c.g(310, 146, 486, 204, tin(C[2]), .5); c.n(.5); }); });
};

/* ===== 2-7: IPC ===== */
Z['2-7.0'] = c => {
  c.s('Bộ nhớ chia sẻ: hai tiến trình cùng thấy một vùng RAM. Bên này ghi, bên kia thấy liền.', '0', () => { c.v(pr('tiến trình', 7, C[0], 160), 100, 130); c.v(pr('tiến trình', 9, C[2], 160), 540, 130); c.v(vung(170, 110, 'vùng chung'), 235, 80); const v = c.v(so(' ', 30), 320, 148); ve(c, mui(184, 130, 230, 130, XX, 0, 4)); ve(c, mui(456, 130, 410, 130, XX, 0, 4)); c.n(.8); c.g(190, 130, 300, 144, nhan('42', C[0]), .5); c.n(.6); c.m(v, { t: '42' }, .01); c.nhay(v); c.n(.3); c.g(340, 144, 460, 130, nhan('42', C[2]), .5); c.n(.9); });
  c.s('Nhưng hai đứa cùng ghi một lúc thì hỏng. Phải tự thêm semaphore để giữ trật tự.', '0', () => { c.v(pr('tiến trình', 7, C[0], 160), 100, 130); c.v(pr('tiến trình', 9, C[2], 160), 540, 130); c.v(vung(170, 110, 'vùng chung'), 235, 80); c.g(190, 130, 304, 144, nhan('43', C[0]), .5); c.g(450, 130, 336, 144, nhan('90', C[2]), .5); c.n(.7); const k = c.v(x(20), 320, 146); c.n(.9); c.an(k); c.v(khoa(), 320, 146, { s: 1.3 }); c.v(nhan('semaphore', XANH), 320, 230); c.n(1); });
  c.s('Ống dẫn: ghi vào một đầu, đọc ra đầu kia. Vào trước thì ra trước.', '1', () => { c.v(pr('tiến trình', 7, C[0], 160), 100, 130); c.v(pr('tiến trình', 9, C[2], 160), 540, 130); c.v('<rect x="-120" y="-24" width="240" height="48" rx="24" fill="#7f8da1"/><rect x="-112" y="-15" width="224" height="30" rx="15" fill="var(--bg)"/>', 320, 130); ['1', '2', '3'].forEach((t, i) => { const k = c.v(tron(13, t, { f: C[0], s: 'none', c: '#fff', z: 17 }), 190, 130, 0); c.m(k, { o: 1 }, .1, i * .5); c.m(k, { x: 420 - i * 34 }, .9, i * .5); c.m(k, { x: 470, o: 0 }, .4, 2 + i * .45); }); c.n(3.4); c.v(nhan('nhận 1, 2, 3', C[2]), 540, 202); c.n(.6); });
  c.s('Ống trống thì bên đọc ngủ chờ, có dữ liệu mới được đánh thức. Hệ điều hành lo hết chuyện này.', '1', () => { c.v(pr('tiến trình', 7, C[0], 160), 100, 130); const b = c.v(pr('tiến trình', 9, C[2], 160), 540, 130, { o: .45 }); c.v('<rect x="-120" y="-24" width="240" height="48" rx="24" fill="#7f8da1"/><rect x="-112" y="-15" width="224" height="30" rx="15" fill="var(--bg)"/>', 320, 130); const n = c.v(nhan('ngủ', XAM), 540, 202); c.n(1.1); c.g(190, 130, 440, 130, tron(13, '4', { f: C[0], s: 'none', c: '#fff', z: 17 }), .9); c.n(1); c.an(n); c.m(b, { o: 1 }, .2); c.nhay(b); c.v(nhan('nhận 4', C[2]), 540, 202); c.n(.8); });
};
Z['2-7.1'] = c => {
  const ong = y => c.v('<rect x="-130" y="-22" width="260" height="44" rx="22" fill="#7f8da1"/><rect x="-122" y="-13" width="244" height="26" rx="13" fill="var(--bg)"/>', 320, y, 0), h = ong(90), t = ong(220), th = c.v(chu('ống hỏi', 18, MO), 320, 52, 0), tt = c.v(chu('ống trả lời', 18, MO), 320, 260, 0);
  const cl = c.v(bien(120, 150, 'Client', 22), 84, 155), sv = c.v(bien(120, 150, 'Server', 22), 556, 155);
  c.s('Server tạo hai ống bằng mkfifo, mỗi ống đi một chiều.', '0.0', () => { c.nhay(sv); c.hien([h, th], .4); c.hien([t, tt], 1); c.n(1.6); });
  c.s('Server mở ống hỏi để đọc. Chưa có gì nên nó ngủ chờ.', '0.1', () => { c.m(sv, { o: .5 }, .3); c.v(nhan('ngủ chờ', XAM), 556, 50); c.v(xoay(11), 556, 262); c.n(1.4); });
  c.s('Client ghi câu hỏi vào ống.', '0.2', () => { c.g(150, 90, 420, 90, nhan('2 + 3 ?', C[0]), 1.1); c.n(1.2); c.v(nhan('2 + 3 ?', C[0]), 400, 90); c.n(.4); });
  c.s('Server thức dậy, tính, ghi kết quả vào ống kia.', '0.3', () => { c.m(sv, { o: 1 }, .2); c.nhay(sv); c.n(.6); c.g(490, 220, 220, 220, nhan('5', LA), 1.1); c.n(1.2); c.v(nhan('5', LA), 240, 220); c.n(.3); });
  c.s('Client đọc kết quả. Server quay lại chờ câu hỏi tiếp theo.', '0.4', () => { c.nhay(cl); c.v(nhan('5', LA), 84, 262); c.n(1); });
};

/* ===== 3-5: phòng tránh, ngăn chặn ===== */
Z['3-5.0'] = c => {
  const X = { A: 200, B: 320, C: 440, R: 200, S: 320, T: 440 }, yP = 84, yR = 220, N = {}; 'ABC'.split('').forEach((t, i) => { N[t] = c.v(tron(28, t, { f: C[i], s: 'none', c: '#fff', z: 24 }), X[t], yP); }); 'RST'.split('').forEach(t => { N[t] = c.v(o(52, 52, t, { z: 24 }), X[t], yR); });
  const giu = (r, p, m = LA) => ve(c, mui(X[r], yR - 30, X[p], yP + 32, m, 0, 5), .35), xin = (p, r, m = DO, cong = 0) => ve(c, mui(X[p] + (cong ? 26 : 4), yP + 30, X[r] + (cong ? 26 : 4), yR - 30, m, cong, 4), .35);
  const ghi = t => c.v(nhan(t, XANH, 18), 90, 40);
  c.s('Cấp luân phiên: A lấy R, B lấy S, C lấy T.', '0', () => { ['RA', 'SB', 'TC'].forEach(q => { giu(q[0], q[1]); c.n(.6); }); }, 1);
  c.s('Rồi A đòi S, B đòi T, C đòi R. Đi theo mũi tên thì quay về đúng chỗ cũ: kẹt.', '0', () => { xin('A', 'S'); c.n(.5); xin('B', 'T'); c.n(.5); ve(c, `<path class="net" pathLength="1" d="M464 100Q560 270 330 278Q236 278 214 254" fill="none" stroke="${DO}" stroke-width="4"/><path class="dau" d="M208 248l18 4l-10 12z" fill="${DO}"/>`, .6); c.n(.9); c.v(nhan('bế tắc', DO), 90, 150); c.n(.8); });
  c.s('Làm lại, lần này treo B. A lấy R, C lấy T.', '1', () => { c.m(N.B, { o: .3 }, .3); c.v(nhan('treo', XAM), 320, 34); giu('R', 'A'); c.n(.6); giu('T', 'C'); c.n(.7); });
  c.s('A lấy tiếp S vì đang rảnh. C đòi R thì phải chờ A, nhưng A chẳng chờ ai.', '1', () => { giu('R', 'A'); giu('T', 'C'); c.n(.2); ve(c, mui(312, yR - 30, 216, yP + 30, LA, 0, 5), .35); c.n(.7); ve(c, `<path class="net" pathLength="1" d="M464 100Q560 270 330 278Q236 278 214 254" fill="none" stroke="${DO}" stroke-width="4"/><path class="dau" d="M208 248l18 4l-10 12z" fill="${DO}"/>`, .6); c.n(1); });
  c.s('A xong, trả R và S. C lấy được R rồi cũng chạy xong.', '1', () => { c.v(ok(15), 200, 36); c.n(.4); giu('T', 'C'); c.n(.4); ve(c, mui(214, yR - 30, 428, yP + 30, LA, 0, 5), .4); c.n(.8); c.v(ok(15), 440, 36); c.n(.6); });
  c.s('Giờ mới cho B chạy tiếp. Tài nguyên rảnh hết, không còn gì để kẹt.', '2', () => { c.m(N.B, { o: 1 }, .3); c.nhay(N.B, .2); c.n(.5); giu('S', 'B'); c.n(.4); ve(c, mui(428, yR - 30, 336, yP + 30, LA, 0, 5), .35); c.n(.6); c.v(ok(15), 320, 34); });
  c.s('Quy tắc: thấy nguy cơ kẹt thì treo tiến trình lại, đừng cấp vội.', '3', () => { c.nhay(N.B); c.v(nhan('chưa cấp', DO), 320, 152); c.n(1.4); });
};
Z['3-5.1'] = c => {
  c.v(chu('đang giữ', 18, MO), 190, 34); c.v(chu('cần thêm', 18, MO), 310, 34); const H = [[4, 6], [3, 2], [2, 6]].map(([g, n], i) => { const y = 78 + i * 62; return { p: c.v(P(i), 84, y, { s: .95 }), g: c.v(so(String(g), 28), 190, y), n: c.v(so(String(n), 28), 310, y) }; });
  c.v(vung(190, 150, 'còn trống'), 420, 40); const T = c.v(chu('3', 64, INK, 'middle', 700), 515, 130); let t = 3; const xong = (i, d) => { c.nhay(H[i].n); c.n(.5); c.g(190, 78 + i * 62, 500, 130, nhan('trả ' + d, LA), .7); c.n(.75); t += d; c.m(T, { t: String(t) }, .01); c.nhay(T); c.m(H[i].p, { o: .3 }, .2); c.m(H[i].g, { o: .3 }, .2); c.m(H[i].n, { o: .3 }, .2); c.n(.4); };
  c.s('Có 12 cái, đang còn 3. P2 chỉ cần thêm 2 nên chắc chắn chạy xong, rồi trả lại hết 3 cái đang giữ.', '0', () => { xong(1, 3); });
  c.s('Giờ còn 6, đủ cho P1. P1 trả thì đủ cho P3. Có thứ tự P2, P1, P3 nên trạng thái này an toàn.', '0', () => { xong(0, 4); xong(2, 2); c.v(nhan('an toàn', LA), 515, 236); c.n(.7); });
  const lai = () => { H.forEach(h => [h.p, h.g, h.n].forEach(k => c.m(k, { o: 1 }, .1))); c.m(T, { t: '3' }, .01); };
  c.s('Giả sử P3 xin 2 cái và được cấp. Chỉ còn 1 cái trống.', '1', () => { lai(); c.n(.3); c.g(500, 130, 200, 202, nhan('2', C[2]), .8); c.n(.9); c.m(H[2].g, { t: '4' }, .01); c.m(H[2].n, { t: '4' }, .01); c.m(T, { t: '1' }, .01); c.nhay(T); c.nhay(H[2].g); c.n(.8); });
  c.s('Ba đứa cần 6, 2, 4. Còn 1 thì không đủ cho đứa nào. Không an toàn.', '1', () => { H.forEach((h, i) => { c.v(x(12), 354, 78 + i * 62, { o: 0 }); c.nhay(h.n, i * .35); }); c.n(1.1); c.v(nhan('không an toàn', DO), 515, 236); c.n(.8); });
  c.s('Thuật toán nhà băng: thử trước trên giấy, thấy không an toàn thì bắt P3 chờ.', '2', () => { c.m(H[2].g, { t: '2' }, .01); c.m(H[2].n, { t: '6' }, .01); c.m(T, { t: '3' }, .01); c.n(.4); c.v(nhan('P3 chờ', C[2]), 515, 236); c.nhay(H[2].p); c.n(1); });
  c.s('Chỗ khó: ai mà biết trước mình cần tối đa bao nhiêu?', '3', () => { H.forEach((h, i) => { c.m(h.n, { t: '?' }, .01, .3 + i * .25); c.nhay(h.n, .3 + i * .25); }); c.n(1.4); });
};
Z['3-5.2'] = c => {
  c.s('Phá loại trừ tương hỗ: không ai cầm máy in. Cứ bỏ file vào hàng chờ, một tiến trình đứng in lần lượt.', '0.0', () => { [0, 1, 2].forEach(i => c.v(P(i), 60, 70 + i * 74)); c.v(vung(150, 150, 'hàng chờ in'), 210, 70); c.v(bien(110, 56, 'spooler', 19), 450, 145); c.v(mayIn(), 576, 136); [0, 1, 2].forEach(i => { const f = c.v(tep('', C[i], 34, 42), 60, 70 + i * 74, 0); c.m(f, { o: 1 }, .1, i * .3); c.m(f, { x: 244 + i * 42, y: 160 }, .6, i * .3 + .1); c.m(f, { x: 576, y: 130, o: 0 }, .7, 1.6 + i * .6); }); c.n(3.6); });
  c.s('Phá giữ và chờ: phải xin hết một lượt. Thiếu một thứ thì không được cầm thứ nào.', '0.1', () => { c.v(P(0), 120, 150, { s: 1.4 }); const a = c.v(o(70, 70, 'R', { f: LA, c: '#fff', s: 'none', z: 28 }), 400, 90), b = c.v(o(70, 70, 'S', { f: DO, c: '#fff', s: 'none', z: 28 }), 400, 210); c.v(chu('rảnh', 18, MO), 480, 90); const bb = c.v(chu('bận', 18, MO), 480, 210); c.v(nhan('xin R và S', C[0]), 120, 60); c.n(.8); const k = c.v(x(16), 250, 150); c.n(.8); c.an(k); c.m(b, { f: LA }, .2); c.m(bb, { t: 'rảnh' }, .01); c.n(.5); c.m([a], { x: 220, y: 110 }, .7); c.m([b], { x: 220, y: 190 }, .7); c.n(1); });
  c.s('Phá không giải phóng: cho giật lại. Bộ nhớ thì được, máy in đang in dở mà giật thì hỏng.', '0.2', () => { c.v(P(0), 150, 80); c.v(P(1), 490, 80); const r = c.v(o(110, 50, 'bộ nhớ', { f: C[0], c: '#fff', s: 'none' }), 150, 150); c.n(.4); c.m(r, { x: 490 }, .8); c.n(.9); c.v(ok(15), 580, 150); const q = c.v(mayIn(''), 150, 230); c.n(.4); c.m(q, { x: 330, r: 14 }, .6); c.n(.6); c.v(x(17), 400, 230); c.n(.6); });
  c.s('Phá vòng tròn: đánh số tài nguyên, chỉ được xin số lớn dần. Đang cầm 3 thì không được quay lại xin 1.', '0.3', () => { [1, 2, 3, 4].forEach(i => c.v(o(76, 64, String(i), { f: C[2], c: '#fff', s: 'none', z: 30, w: 700 }), 110 + (i - 1) * 140, 190)); const p = c.v(P(0), 110, 90); c.n(.4); c.m(p, { x: 390 }, .9); ve(c, mui(132, 134, 368, 134, LA, -.08, 4), .8); c.n(1.1); ve(c, mui(380, 254, 122, 254, DO, .06, 4), .7); c.n(.8); c.v(x(16), 250, 262); c.n(.7); });
};
}
