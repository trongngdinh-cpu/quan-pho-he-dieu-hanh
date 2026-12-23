// Hình động chương 3: bế tắc.
{
const { HINH: Z, HV } = Dong, { MAU: C, NEN, VIEN, DO, XANH, chu, ma, o, vung, bien, nhan, phieu, P, dai, tin, x, ok, tron, net, mui, mayIn, xoay, sang, khoa } = HV;
const LA = '#1c8a4c', XAM = '#7f8da1';
const mayQuet = (t = 'Máy quét') => `<rect x="-42" y="-4" width="84" height="24" rx="5" fill="#55617a"/><path d="M-42-6L36-26l4 7L-38 0z" fill="#8391a6"/><rect x="-32" y="2" width="64" height="4" fill="#5fd08a"/>${t ? `<g transform="translate(0 38)">${chu(t, 19)}</g>` : ''}`;
const ve = (c, m, d = .6, t = 0) => { const k = c.v(m, 0, 0, { d: 0 }); c.m(k, { d: 1 }, d, t); return k; };
const vongTin = (c, D, lan = 2, d = .45, m = DO) => { for (let k = 0; k < lan; k++) D.forEach((p, i) => { const q = D[(i + 1) % D.length]; c.g(...p, ...q, tin(m), d, (k * D.length + i) * (d + .02)); }); c.n(lan * D.length * (d + .02)); };

Z['3-1.0'] = c => {
  c.v(mayIn('Máy in'), 320, 56); c.v(mayQuet(), 320, 222); const a = c.v(P(0), 120, 145, { s: 1.4 }), b = c.v(P(1), 520, 145, { s: 1.4 });
  c.s('Máy in mỗi lúc chỉ cho một tiến trình dùng. P1 dùng xong thì P2 mới tới lượt.', '0', () => { c.v(nhan('P1 đang giữ', C[0]), 170, 40); ve(c, mui(270, 66, 156, 124, C[0], 0, 5)); c.n(.7); const q = ve(c, mui(484, 124, 372, 66, 'var(--mut)', 0, 5)); c.n(.8); c.an(q); c.v(nhan('chờ', C[1]), 470, 40); c.n(.5); });
  c.s('P1 cầm máy in, đòi máy quét. P2 cầm máy quét, đòi máy in. Đứa này chỉ chờ đúng đứa kia.', '1', () => { ve(c, mui(270, 66, 156, 124, C[0], 0, 5)); ve(c, mui(370, 226, 486, 168, C[1], 0, 5), .6, .3); c.n(1.1); ve(c, mui(154, 172, 268, 232, DO, 0, 5)); ve(c, mui(484, 118, 372, 58, DO, 0, 5), .6, .4); c.v(chu('đang giữ', 19, 'var(--mut)'), 176, 80); c.v(chu('đang đòi', 19, 'var(--hot)'), 176, 222); c.n(1.1); }, 1);
  c.s('Ai cũng đang ngủ chờ nên không ai đánh thức được ai. Chờ mãi mãi.', '2', () => { c.v(chu('z z z', 24, 'var(--mut)'), 48, 118); c.v(chu('z z z', 24, 'var(--mut)'), 592, 118); vongTin(c, [[120, 145], [320, 236], [520, 145], [320, 56]], 2, .4); });
};

Z['3-1.1'] = c => {
  c.s('Loại trừ tương hỗ: máy in đang thuộc về P1 thì khoá lại, P2 không vào chung được.', '0', () => { c.v(mayIn('Máy in'), 320, 130, { s: 1.5 }); const a = c.v(P(0), 120, 130, { s: 1.3 }), b = c.v(P(1), 560, 130, { s: 1.3 }), k = c.v(khoa(), 320, 46, 0); c.m(a, { x: 222 }, .6); c.hien(k, .6); c.n(.9); c.m(b, { x: 420 }, .5); c.m(b, { x: 460 }, .2, .5); c.v(x(15), 420, 80); c.n(1); });
  c.s('Giữ và chờ: P1 ôm máy in rồi mà vẫn được xin thêm máy quét.', '1', () => { c.v(P(0), 130, 140, { s: 1.4 }); c.v(mayIn('Máy in'), 320, 70); c.v(mayQuet(), 320, 220); ve(c, mui(270, 80, 170, 122, C[0], 0, 5)); c.v(chu('đang giữ', 19), 190, 66); c.n(.8); ve(c, mui(168, 162, 268, 220, DO, 0, 5)); c.v(chu('xin thêm', 19, 'var(--hot)'), 176, 222); c.n(.7); });
  c.s('Không giải phóng: hệ điều hành không giật lại được, trừ khi P2 tự trả.', '2', () => { c.v(P(1), 180, 150, { s: 1.4 }); const m = c.v(mayQuet(''), 262, 150), h = c.v(bien(150, 48, 'Hệ điều hành', 19), 540, 150), t = c.v(mui(460, 150, 312, 150, DO, 0, 5)); for (let i = 0; i < 3; i++) { c.m(m, { x: 292 }, .3); c.m(m, { x: 262 }, .25, .35); c.n(.75); } c.v(x(16), 384, 110); c.n(.5); });
  c.s('Chờ đợi vòng tròn: P1 chờ P2, P2 chờ P3, P3 lại chờ P1.', '3', () => { const D = [[320, 56], [470, 226], [170, 226]]; D.forEach((p, i) => c.v(P(i), ...p, { s: 1.3 })); c.n(.4); ve(c, mui(350, 78, 452, 190, DO, -.1, 5)); ve(c, mui(436, 236, 206, 236, DO, -.1, 5), .6, .4); ve(c, mui(188, 190, 290, 78, DO, -.1, 5), .6, .8); c.n(1.5); vongTin(c, D, 1, .45); });
  c.s('Đủ cả bốn mới kẹt. Rút một mảnh ra là vòng vỡ ngay.', '4', () => { const T = ['Loại trừ', 'Giữ và chờ', 'Không trả', 'Vòng tròn'], K = T.map((t, i) => { const k = c.v(o(134, 62, t, { f: C[i], c: '#fff', s: 'none', z: 20 }), 100 + i * 147, 110, 0); c.m(k, { o: 1 }, .2, i * .3); return k; }); c.n(1.4); const b = c.v(nhan('bế tắc', DO, 24), 320, 210); c.nhay(b, .3); c.n(1.1); c.m(K[1], { y: 380, r: 24 }, .8); c.n(.6); c.m(b, { o: 0, s: .3 }, .3); c.hien(c.v(nhan('hết bế tắc', LA, 24), 320, 210, 0), .3); c.n(.7); });
};

const hv = (t, m = 'var(--link)') => o(56, 56, t, { f: NEN, s: m, v: 3.5, r: 4, z: 23 }), ht = (t, m = C[0]) => tron(30, t, { f: m, s: 'none', c: '#fff', z: 23 });
Z['3-2.0'] = c => {
  const A = c.v(ht('A'), 170, 80, 0), B = c.v(ht('B', C[1]), 470, 220, 0), R = c.v(hv('R'), 170, 220, 0), S = c.v(hv('S'), 470, 80, 0);
  c.s('Hình tròn là tiến trình.', '1', () => { c.hien([A, B]); c.nhay(A, .3); c.nhay(B, .5); c.n(1); });
  c.s('Hình vuông là tài nguyên, như máy in, ổ đĩa.', '2', () => { c.hien([R, S]); c.nhay(R, .3); c.nhay(S, .5); c.n(1); });
  const g1 = c.v(mui(170, 190, 170, 114, LA, 0, 5), 0, 0, { d: 0, o: 0 }), g2 = c.v(mui(470, 110, 470, 186, LA, 0, 5), 0, 0, { d: 0, o: 0 }), w1 = c.v(mui(202, 80, 438, 80, DO, 0, 5), 0, 0, { d: 0, o: 0 }), w2 = c.v(mui(438, 220, 202, 220, DO, 0, 5), 0, 0, { d: 0, o: 0 });
  c.s('Mũi tên từ tài nguyên tới tiến trình: đã cấp. A đang cầm R, B đang cầm S.', '3', () => { c.m([g1, g2], { o: 1 }, .05); c.m(g1, { d: 1 }, .7); c.m(g2, { d: 1 }, .7, .6); c.n(1.4); c.v(chu('đã cấp', 19, 'var(--mut)', 'end'), 154, 152); c.v(chu('đã cấp', 19, 'var(--mut)', 'start'), 486, 148); });
  c.s('Mũi tên từ tiến trình tới tài nguyên: đang dừng lại để chờ. A chờ S.', '4', () => { c.m(w1, { o: 1 }, .05); c.m(w1, { d: 1 }, .8); c.n(.9); c.v(chu('đang chờ', 19, 'var(--hot)'), 320, 54); });
  c.s('B lại chờ R nữa là khép thành vòng: bế tắc.', '5', () => { c.m(w2, { o: 1 }, .05); c.m(w2, { d: 1 }, .8); c.n(.9); vongTin(c, [[170, 220], [170, 80], [470, 80], [470, 220]], 2, .36); c.v(nhan('bế tắc', DO, 24), 320, 150); });
};

/* đồ thị 7 tiến trình ở slide 16 */
const E7 = 'R>A A>S B>T C>S U>D D>S D>T T>E E>V W>F F>S V>G G>U'.split(' ').map(e => e.split('>')), V7 = { R: [36, 32], A: [132, 32], B: [330, 32], C: [36, 112], S: [132, 112], D: [232, 112], T: [330, 112], E: [428, 112], F: [36, 192], U: [232, 192], V: [428, 192], W: [36, 264], G: [232, 264] };
const do7 = (c, dx = 0) => { const N = {}, L = {}; E7.forEach(([a, b]) => { const [x1, y1] = V7[a], [x2, y2] = V7[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; L[a + b] = c.v(mui(x1 + dx + ux * 22, y1 + uy * 22, x2 + dx - ux * 24, y2 - uy * 24, 'var(--mut)', 0, 3)); }); for (const n in V7) N[n] = c.v('ABCDEFG'.includes(n) ? tron(20, n, { f: C[0], s: 'none', c: '#fff', z: 19 }) : o(38, 38, n, { s: 'var(--link)', v: 3, r: 3, z: 19 }), V7[n][0] + dx, V7[n][1]); return { N, L }; };
const E7d = (a, b, dx, m = DO, w = 6) => { const [x1, y1] = V7[a], [x2, y2] = V7[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return mui(x1 + dx + ux * 22, y1 + uy * 22, x2 + dx - ux * 24, y2 - uy * 24, m, 0, w); };
Z['3-2.1'] = c => {
  const dx = 14, { N } = do7(c, dx); c.v(vung(130, 276, 'Danh sách L'), 494, 12); const o1 = i => [559, 56 + i * 29], con = c.v(`<circle r="27" fill="none" stroke="${DO}" stroke-width="5"/>`, V7.R[0] + dx, V7.R[1], 0);
  const them = (n, i) => { const k = c.v(chu(n, 21, 'var(--ink)', 'middle', 700), V7[n][0] + dx, V7[n][1], 0); c.m(k, { o: 1 }, .05); c.m(k, { x: o1(i)[0], y: o1(i)[1] }, .5); return k; }, toi = n => c.m(con, { x: V7[n][0] + dx, y: V7[n][1] }, .45);
  const giu = [];
  c.s('Bước 1: L rỗng, chưa đánh dấu mũi tên nào. Thử bắt đầu từ R.', '1.0', () => { c.hien(con); c.nhay(con, .4); c.n(.9); });
  c.s('Bước 2: đặt R vào cuối L. Mới thấy lần đầu nên đi tiếp.', '1.1', () => { giu.push(them('R', 0)); c.n(.7); }, 1);
  const m1 = [];
  c.s('Bước 3 và 4: còn mũi tên đi ra thì đánh dấu rồi đi theo. R tới A, A tới S.', '1.2 1.3', () => { m1.push(ve(c, E7d('R', 'A', dx))); toi('A'); c.n(.5); them('A', 1); c.n(.7); ve(c, E7d('A', 'S', dx)); toi('S'); c.n(.5); them('S', 2); c.n(.6); }, 1);
  c.s('Bước 5: S là ngõ cụt. Xoá S, lùi về A, rồi về R: nhánh này không có vòng.', '1.4', () => { c.v(x(13), V7.S[0] + dx + 24, V7.S[1] + 22); c.n(.7); toi('A'); c.n(.7); toi('R'); c.n(.6); });
  c.s('Làm lại từ B. Cứ đi theo mũi tên và ghi vào L.', '1.2 1.3', () => { toi('B'); c.n(.5); them('B', 0); 'TEVGUD'.split('').forEach((n, i) => { const t = 'BTEVGU'[i]; ve(c, E7d(t, n, dx), .35); toi(n); c.n(.42); them(n, i + 1); c.n(.2); }); c.n(.5); }, 1);
  c.s('D lại dẫn về T. T xuất hiện hai lần trong L: có vòng kín, dừng.', '1.1', () => { ve(c, E7d('D', 'T', dx), .4); toi('T'); c.n(.5); them('T', 7); c.n(.6); c.v(sang(44, 28), 559, 85); c.v(sang(44, 28), 559, 259); vongTin(c, 'TEVGUD'.split('').map(n => [V7[n][0] + dx, V7[n][1]]), 1, .32); });
};
Z['3-2.2'] = c => {
  const dx = 90, { N, L } = do7(c, dx), at = n => [V7[n][0] + dx, V7[n][1]];
  c.s('Mỗi loại tài nguyên chỉ có một chiếc: R, S, T, U, V, W.', '0', () => { 'RSTUVW'.split('').forEach((n, i) => c.nhay(N[n], i * .25)); c.n(1.8); });
  c.s('D, E, G nằm trên vòng kín: D chờ T, E chờ V, G chờ U.', '1', () => { ['DT', 'TE', 'EV', 'VG', 'GU', 'UD'].forEach(([a, b], i) => ve(c, E7d(a, b, dx), .3, i * .25)); 'DEG'.split('').forEach(n => c.m(N[n], { f: DO }, .01, 1.5)); c.n(1.7); vongTin(c, 'TEVGUD'.split('').map(at), 1, .3); });
  c.s('A, C, F không kẹt: S đang rảnh, đưa lần lượt cho từng đứa, xong thì trả lại.', '2', () => { [['A', ['AS', 'RA']], ['C', ['CS']], ['F', ['FS', 'WF']]].forEach(([n, E]) => { c.g(...at('S'), ...at(n), o(30, 30, 'S', { f: LA, c: '#fff', s: 'none', z: 17 }), .4); c.n(.55); c.m(N[n], { f: LA }, .01); c.nhay(N[n]); c.an(E.map(e => L[e]), .2); c.g(...at(n), ...at('S'), o(30, 30, 'S', { f: LA, c: '#fff', s: 'none', z: 17 }), .4, .3); c.n(.9); }); });
  c.s('B không ở trong vòng, nhưng chờ T mà E không bao giờ nhả. Chờ lây.', '3', () => { ve(c, E7d('B', 'T', dx)); c.m(N.B, { f: C[3] }, .01, .4); c.nhay(N.B, .4); c.n(1); c.v(nhan('chờ mãi', C[3]), at('B')[0] + 88, at('B')[1]); });
};

/* bàn triết gia */
const goc = (i, r) => { const a = (-90 + i * 72) * Math.PI / 180; return [320 + Math.cos(a) * r, 152 + Math.sin(a) * r]; };
const dua = '<rect x="-3.500" y="-26" width="7" height="52" rx="3" fill="#8d5a27" stroke="#fff" stroke-width="1.500"/>';
const ban = (c, so = 0) => { c.v(tron(82, '', { f: 'var(--cobg)' }), 320, 152); const N = [0, 1, 2, 3, 4].map(i => c.v(tron(26, String(i + 1), { f: C[i], s: '#fff', c: '#fff', z: 22 }), ...goc(i, 116))), D = [0, 1, 2, 3, 4].map(i => { const [X, Y] = goc(i + .5, 58); return c.v(dua + (so ? `<g transform="rotate(${-(i + .5) * 72})"><circle r="11" fill="#fff" stroke="#8d5a27" stroke-width="2"/>${chu(i + 1, 16, '#4a2b14', 'middle', 700)}</g>` : ''), X, Y, { r: (i + .5) * 72 }); });
  return { N, D, cam: (d, i, d1 = .4, t = 0) => { const lech = d === i ? .22 : -.22, [X, Y] = goc(i + lech, 76); let g = (i + lech) * 72, g0 = (d + .5) * 72; while (g - g0 > 180) g -= 360; while (g - g0 < -180) g += 360; c.m(D[d], { x: X, y: Y, r: g }, d1, t); }, tra: (d, t = 0) => { const [X, Y] = goc(d + .5, 58); c.m(D[d], { x: X, y: Y, r: (d + .5) * 72 }, .35, t); } }; };
Z['3-3.0'] = c => {
  const b = ban(c); const l = c.v(nhan('chờ', DO), 540, 150, 0);
  c.s('Muốn ăn phải có đủ hai chiếc hai bên. Người 1 lấy được cả đôi, ăn, rồi trả lại.', '0', () => { b.cam(0, 0); b.cam(4, 0, .4, .4); c.n(1); c.v(ok(13), 372, 26); c.nhay(b.N[0]); c.nhay(b.N[0], .5); c.n(1.2); b.tra(0); b.tra(4); c.n(.4); });
  c.s('Mỗi chiếc đũa là một khoá mutex. Cả năm cùng nhấc chiếc bên trái mình: ai cũng cầm một, ai cũng chờ một.', '1', () => { [0, 1, 2, 3, 4].forEach(i => b.cam(i, i, .5, i * .12)); c.n(1.4); c.v(nhan('năm người, năm khoá', DO), 118, 268, 1); c.hien(l); c.nhay(l, .4); c.n(1); });
  c.s('Semaphore là biến đếm. Đặt bằng 4: mỗi người vào thì trừ 1, về 0 thì người thứ năm phải đợi.', '2', () => { c.an(l); [0, 1, 2, 3, 4].forEach(i => b.tra(i)); const s = c.v(o(110, 84, '4', { z: 44, f: NEN }), 80, 90); c.v(chu('semaphore', 19, 'var(--mut)'), 80, 152); [0, 1, 2, 3].forEach(i => { c.nhay(b.N[i], .4 + i * .5); c.m(s, { t: String(3 - i) }, .01, .5 + i * .5); }); c.n(2.6); c.m(b.N[4], { x: goc(4, 150)[0], o: .6 }, .4); c.v(nhan('đợi', DO), 128, 230); c.n(.5); });
};
Z['3-3.1'] = c => {
  const b = ban(c, 1);
  c.s('Luật một: nhấc đũa số nhỏ trước. Người 1, 2, 3, 4 lấy đũa 1, 2, 3, 4 như thường.', '0', () => { b.cam(4, 4, .01); b.tra(4, .02); c.v(nhan('số nhỏ trước'), 100, 40); [1, 2, 3].forEach((i, j) => b.cam(i, i, .4, .5 + j * .4)); b.cam(0, 0, .4, .1); c.n(1.9); });
  c.s('Người 5 kẹp giữa đũa 5 và đũa 1. Phải lấy số 1 trước, mà số 1 có người cầm rồi nên đành đợi tay không.', '0', () => { c.v(x(14), ...goc(4.22, 150)); c.nhay(b.N[4], .3); c.n(1.4); });
  c.s('Thế là đũa 5 còn trên bàn. Người 4 lấy nốt, đủ đôi, ăn xong trả lại. Vòng không khép được.', '0', () => { c.m(b.D[4], { x: goc(3.22 + .5, 72)[0], y: goc(3.22 + .5, 72)[1] }, .01, 0); b.cam(4, 3); c.n(.6); c.v(ok(14), ...goc(3, 154)); c.nhay(b.N[3]); c.n(1); b.tra(4); b.tra(3, .1); c.n(.5); });
  c.s('Luật hai: chỉ bốn người được cầm. Năm đũa chia bốn người thì chắc chắn có người đủ đôi.', '1', () => { [0, 1, 2].forEach(i => b.tra(i)); c.v(nhan('tối đa 4 người'), 108, 40); c.m(b.N[4], { o: .25 }, .4, .3); c.n(.8); [0, 1, 2, 3].forEach((i, j) => b.cam(i, i, .4, j * .15)); c.n(1.1); b.cam(4, 0); c.n(.5); c.v(ok(14), 372, 26); c.nhay(b.N[0]); c.n(.6); });
  c.s('Module 3 viết đúng hai luật này bằng pthread: mỗi đũa một mutex, hoặc thêm một semaphore bằng 4.', '2', () => { c.v(o(172, 40, 'mutex dua[5]', { ma: 1, z: 18 }), 100, 236); c.v(o(172, 40, 'sem_t ghe = 4', { ma: 1, z: 18 }), 540, 236); c.n(1); });
};

const vong2 = (c, X = 320, Y = 150, w = 130, h = 88) => { const e = [mui(X - 28, Y - h, X - w + 14, Y - 30, LA, .15, 5), mui(X - w + 14, Y + 30, X - 28, Y + h, DO, .15, 5), mui(X + 28, Y + h, X + w - 14, Y + 30, LA, .15, 5), mui(X + w - 14, Y - 30, X + 28, Y - h, DO, .15, 5)].map(m => c.v(m)); return { R: c.v(o(50, 46, 'R', { s: 'var(--link)', v: 3, r: 4, z: 21 }), X, Y - h), S: c.v(o(50, 46, 'S', { s: 'var(--link)', v: 3, r: 4, z: 21 }), X, Y + h), A: c.v(P(0), X - w, Y, { s: 1.2 }), B: c.v(P(1), X + w, Y, { s: 1.2 }), e, D: [[X, Y - h], [X - w, Y], [X, Y + h], [X + w, Y]] }; };
Z['3-4.0'] = c => {
  c.s('Bỏ qua: đà điểu chui đầu xuống cát. Kẹt thì tắt máy bật lại, vì hiếm khi xảy ra.', '0', () => { const v = vong2(c, 190, 150, 110, 84); c.v(`<g><path d="M-6 30L-14 92M14 30L18 92" stroke="#c98b6a" stroke-width="7" stroke-linecap="round"/><ellipse cx="6" cy="8" rx="52" ry="32" fill="#3d4557"/><path d="M50-6q24-16 22 8-4 14-24 10z" fill="#fff"/><path d="M-36 2Q-78-6-82 40L-84 92" stroke="#e0a988" stroke-width="13" fill="none" stroke-linecap="round"/></g>`, 510, 134); c.v(`<path d="M-90 0q34-34 78-8 40-14 118 8z" fill="#e3bd78"/>`, 488, 244); vongTin(c, v.D, 2, .36); });
  c.s('Phát hiện và xử lý: cứ để chạy, thỉnh thoảng soi sơ đồ. Thấy vòng thì gỡ.', '1', () => { const v = vong2(c), k = c.v('<circle r="30" fill="#fff" opacity=".25"/><circle r="30" fill="none" stroke="var(--ink)" stroke-width="7"/><path d="M22 22l24 24" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>', 60, 60); v.D.forEach(p => { c.m(k, { x: p[0], y: p[1] }, .4); c.n(.45); }); c.v(nhan('có vòng', DO, 22), 320, 150); c.n(.6); c.m([v.B, v.e[2], v.e[3]], { o: .12 }, .4); c.n(.6); });
  c.s('Phòng tránh: trước khi cấp thì nhẩm xem có nguy cơ kẹt không. Có thì cho đợi.', '2', () => { const p = c.v(P(1), 60, 150, { s: 1.2 }), g = c.v(o(200, 110, 'An toàn?', { s: 'var(--link)', v: 3.5, z: 25 }), 300, 150), r = c.v(o(76, 66, 'S', { s: 'var(--link)', v: 3, r: 4, z: 25 }), 560, 150); c.m(p, { x: 164 }, .6); c.n(.8); const n = c.v(nhan('chưa, đợi đã', DO), 300, 236); c.nhay(g); c.n(1.1); c.an(n); c.hien(c.v(nhan('giờ thì được', LA), 300, 236, 0), .2); c.m(p, { x: 490 }, .9, .5); c.n(1.4); });
  c.s('Ngăn chặn: ngay từ thiết kế đã bỏ hẳn một trong bốn điều kiện, nên không bao giờ đủ bộ.', '3', () => { ['Loại trừ', 'Giữ và chờ', 'Không trả', 'Vòng tròn'].forEach((t, i) => { const k = c.v(o(134, 62, t, { f: C[i], c: '#fff', s: 'none', z: 20 }), 100 + i * 147, 130); if (i === 3) { c.m(k, { o: .25 }, .4, .6); c.v(net('M480 100L602 160M602 100L480 160', DO, 7), 0, 0, 0); } }); c.n(.7); const k = c.v(net('M480 100L602 160M602 100L480 160', DO, 7), 0, 0, { d: 0 }); c.m(k, { d: 1 }, .6); c.n(.9); });
};
Z['3-4.1'] = c => {
  c.s('Giải phóng tài nguyên: tạm lấy S của P2 đưa cho P1. P1 xong thì trả lại.', '0.0', () => { const v = vong2(c); c.n(.6); c.an([v.e[2], v.e[1]]); c.m(v.S, { x: 250, y: 226 }, .6, .2); c.n(1); c.v(ok(14), 150, 104); c.m(v.S, { x: 390, y: 226 }, .7, .6); c.m(v.R, { x: 390, y: 74 }, .7, .6); c.an([v.e[0], v.e[3]], .5); c.n(1.4); c.v(ok(14), 490, 104); });
  c.s('Quay trở lại: đưa P2 về bản đã lưu lúc chưa cầm S. Việc làm từ đó tới giờ mất sạch.', '0.1', () => { c.v(net('M60 170H590', VIEN, 4)); [[130, 'bản lưu 1'], [300, 'bản lưu 2']].forEach(([X, t]) => { c.v(tron(9, '', { f: XANH, s: '#fff' }), X, 170); c.v(chu(t, 19, 'var(--mut)'), X, 204); }); c.v(chu('cầm S', 19, 'var(--hot)'), 400, 204); c.v(tron(9, '', { f: DO, s: '#fff' }), 400, 170); const t = c.v(dai(470, 10, C[1]), 60, 170, { sx: 0 }), p = c.v(P(1), 60, 126, { s: 1.1 }); c.m(p, { x: 530 }, 1.4); c.m(t, { sx: 1 }, 1.4); c.n(1.6); c.v(nhan('kẹt', DO), 530, 74); c.n(.6); c.m(p, { x: 300 }, .9); c.m(t, { sx: 240 / 470 }, .9); c.n(1.1); });
  c.s('Huỷ bỏ: chấm dứt một đứa trong vòng, đồ của nó rơi ra cho đứa khác dùng.', '0.2', () => { const v = vong2(c); vongTin(c, v.D, 1, .3); c.v(x(20), 450, 150); c.n(.3); c.m(v.B, { o: 0, s: .2 }, .5); c.an([v.e[2], v.e[3]]); c.n(.7); c.an(v.e[1]); c.m(v.S, { x: 250, y: 226 }, .6); c.n(.7); c.v(ok(14), 150, 104); });
};
}
