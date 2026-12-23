// Hình động chương 2: tiến trình, luồng, điều độ CPU.
{
const { HINH: Z, HV } = Dong, { MAU: C, NEN, VIEN, DO, XANH, chu, ma, o, vung, bien, nhan, phieu, P, dai, cot, tin, x, ok, tron, net, mui, tep, dia, may, mayIn, banPhim, nguoi, chuong, khoa, xoay, sang } = HV;
const XAM = '#7f8da1', LA = '#1c8a4c';

Z['2-1.0'] = c => {
  c.v(tep('vlc.exe'), 80, 84); c.v(dia('Đĩa'), 80, 206); c.v(vung(236, 250, 'RAM'), 190, 24); const cpu = c.v(bien(104, 104, 'CPU', 25), 556, 150);
  const p1 = c.v(P(0), 256, 116, 0), p2 = c.v(P(1), 360, 116, 0), h1 = c.v(phieu('HT', XAM), 256, 212, 0), h2 = c.v(phieu('HT', XAM), 360, 212, 0);
  c.s('File chương trình nằm yên trên đĩa. Nhấp đúp vào, hệ điều hành nạp nó vào RAM.', '0', () => { const f = c.v(tep(), 80, 84, 0); c.n(.8); c.hien(f); c.m(f, { x: 256, y: 116, s: .8 }, 1); c.n(1); c.an(f); c.hien(p1); c.n(.5); });
  c.s('CPU lấy từng lệnh ra chạy. Từ lúc này nó là một tiến trình.', '0', () => { for (let i = 0; i < 4; i++) { c.g(282, 116, 504, 140, tin(C[0]), .5); c.m(cpu, { s: 1.06 }, .12, .5); c.m(cpu, { s: 1 }, .15, .65); c.n(.7); } });
  c.s('Tiến trình hệ thống chạy mã của hệ điều hành.', '1', () => { c.hien([h1, h2]); c.n(.3); c.v(sang(190, 74), 308, 211); c.g(386, 212, 504, 164, tin(XAM), .6); c.n(.9); c.g(386, 212, 504, 164, tin(XAM), .6); });
  c.s('Tiến trình người dùng chạy mã của người dùng, như trình duyệt hay game.', '2', () => { c.hien(p2); c.v(sang(190, 74), 308, 115); c.g(386, 116, 504, 140, tin(C[1]), .6); c.n(.9); c.g(386, 116, 504, 140, tin(C[1]), .6); });
  c.s('Hệ điều hành lo từ đầu tới cuối: chia CPU cho từng cái, xong thì dọn khỏi RAM.', '3', () => { [[p1, 0, 116], [p2, 1, 116], [h1, 0, 212], [h2, 1, 212]].forEach(([k, i, y], j) => { c.g(386, y, 504, 150, tin([C[0], C[1], XAM, XAM][j]), .4); c.m(k, { s: 1.15 }, .15); c.m(k, { s: 1 }, .2, .2); c.n(.6); }); c.m(p1, { s: .2, o: 0 }, .5); c.n(.5); });
};

Z['2-1.1'] = c => {
  const L = ['int a = 5;', 'int main() {', '  p = malloc(40);', '  f(3);', '}'], yL = i => 80 + i * 41;
  c.v(vung(236, 262, 'Mã nguồn'), 16, 16); L.forEach((t, i) => c.v(ma(t, 19).replace('<text', '<text xml:space="preserve"'), 34, yL(i)));
  c.v(vung(176, 276, ''), 312, 12); const O = [['ngăn xếp', 34], ['dữ liệu', 226], ['mã lệnh', 266]];
  const st = c.v(o(164, 34, 'ngăn xếp: main', { f: 'var(--cobg)', z: 18 }), 400, 34), hp = c.v(o(164, 34, 'heap', { f: 'var(--cobg)' }), 400, 188), da = c.v(o(164, 34, 'dữ liệu', { f: 'var(--cobg)' }), 400, 227), tx = c.v(o(164, 34, 'mã lệnh', { f: 'var(--cobg)' }), 400, 265);
  const pc = c.v(o(116, 38, 'PC 104', { ma: 1, z: 19 }), 566, 60, 0), ax = c.v(o(116, 38, 'AX 0', { ma: 1, z: 19 }), 566, 108, 0);
  c.s('Mã lệnh: các chỉ thị cho CPU, nằm ở đáy.', '0', () => { c.n(.3); [1, 2, 3].forEach(i => { c.g(200, yL(i), 330, 265, tin(C[0]), .6); c.n(.35); }); c.v(sang(172, 42), 400, 265); });
  c.s('Dữ liệu: biến toàn cục như a, có chỗ cố định.', '1', () => { c.v(sang(150, 34), 94, yL(0)); c.g(150, yL(0), 330, 227, tin(C[2]), .8); c.n(.9); c.m(da, { t: 'dữ liệu: a = 5' }, .01); c.v(sang(172, 42), 400, 227); });
  c.s('Ngăn xếp: gọi f(3) thì chồng thêm một khung, xong hàm thì gỡ ra. Nó mọc xuống.', '2', () => { c.v(sang(110, 34), 94, yL(3)); const k = c.v(o(164, 34, 'f: x = 3', { f: C[1], c: '#fff', s: 'none' }), 400, 34, 0); c.n(.5); c.hien(k); c.m(k, { y: 72 }, .6); c.n(1.8); c.m(k, { y: 34 }, .5); c.an(k, .4); c.n(.8); });
  c.s('Heap: gọi malloc thì được cấp thêm ngay lúc đang chạy. Nó mọc lên.', '3', () => { c.v(sang(200, 34), 126, yL(2)); const k = c.v(o(164, 40, '40 byte', { f: C[3], c: '#fff', s: 'none' }), 400, 188, 0); c.n(.5); c.hien(k); c.m(k, { y: 148 }, .7); c.n(1.2); });
  c.s('Con trỏ lệnh PC luôn chỉ vào lệnh tiếp theo. Thanh ghi giữ số đang tính dở.', '4', () => { c.hien([pc, ax]); const t = c.v('<path d="M-12-9L2 0l-14 9z" fill="' + DO + '"/>', 28, yL(1)); [['PC 108', 'AX 40', 2], ['PC 112', 'AX 3', 3], ['PC 116', 'AX 8', 4]].forEach(([a, b, i]) => { c.n(.8); c.m(t, { y: yL(i) }, .4); c.m(pc, { t: a }, .01, .3); c.m(ax, { t: b }, .01, .3); c.nhay(pc, .3); }); c.n(.7); });
};

Z['2-1.2'] = c => {
  c.v(tep('Chương trình', XANH, 92, 112), 120, 116); c.v(vung(300, 256, 'Tiến trình'), 320, 22);
  const pc = c.v(o(122, 38, 'PC 100', { ma: 1 }), 398, 84), ax = c.v(o(122, 38, 'AX 0', { ma: 1 }), 540, 84), t0 = c.v(chu('bộ nhớ', 19, 'var(--mut)', 'start'), 338, 132), th = c.v(dai(130, 24, C[0]), 338, 160, { sx: .3 });
  c.v(xoay(11), 592, 42); const yen = c.v(nhan('đứng yên', XAM), 120, 228, 0);
  c.s('Chương trình là file tĩnh. Tiến trình thì đang sống, lúc nào cũng nhúc nhích.', '0.0', () => { c.n(.5); c.hien(yen); c.nhay(pc, .6); c.nhay(ax, .9); c.n(1.2); });
  c.s('Lệnh trong file không đổi. Còn con trỏ lệnh, thanh ghi, bộ nhớ của tiến trình đổi liên tục.', '0.1', () => { [104, 108, 112, 116, 120].forEach((v, i) => { c.m(pc, { t: 'PC ' + v }, .01); c.m(ax, { t: 'AX ' + [7, 7, 21, 3, 9][i] }, .01, .2); c.nhay(pc); c.m(th, { sx: [.5, .8, .6, .9, .7][i] }, .5); c.n(.7); }); });
  c.s('Tiến trình được cấp bộ nhớ, thiết bị vào/ra và CPU. File thì không được gì.', '0.2', () => { [['RAM', 380], ['Máy in', 470], ['CPU', 560]].forEach(([t, X], i) => { const k = c.v(bien(i === 1 ? 94 : 74, 40, t, 19), X, -30); c.m(k, { y: 232 }, .8, i * .5); }); c.n(2); c.v(x(16), 160, 66); });
};

Z['2-2.0'] = c => {
  const lan = (y, t) => { c.v(chu(t, 20, 'var(--mut)', 'start'), 20, y); c.v(net(`M104 ${y + 26}H620`)); }, th = (i, X, y, w, d, tre = 0) => { const k = c.v(dai(w, 40, C[i]), X, y, { sx: 0 }); c.m(k, { sx: 1 }, d, tre); if (w > 60) c.hien(c.v(chu('ABC'[i], 21, '#fff'), X + w / 2, y, 0), tre + d * .6); };
  c.s('Tuần tự: A xong hẳn mới tới B, B xong mới tới C.', '0', () => { lan(140, 'CPU'); [0, 1, 2].forEach(i => { th(i, 108 + i * 168, 140, 164, .9); c.n(.95); }); });
  c.s('Song song thật: ba CPU, ba chương trình cùng chạy một lúc.', '1', () => { [0, 1, 2].forEach(i => { lan(70 + i * 80, 'CPU ' + (i + 1)); th(i, 108, 70 + i * 80, 220, 1.8); }); c.n(2); });
  c.s('Đa chương trình: một CPU, cứ vài chục mili giây lại đổi người.', '2', () => { lan(80, 'CPU'); for (let k = 0; k < 12; k++) { th(k % 3, 108 + k * 42, 80, 39, .22); c.n(.24); } }, 1);
  c.s('Đổi nhanh quá nên nhìn vào tưởng cả ba cùng chạy. Đó là giả song song.', '2', () => { c.v(chu('Mắt thấy', 20, 'var(--mut)', 'start'), 20, 142); [0, 1, 2].forEach(i => th(i, 108, 178 + i * 44, 480, 2)); c.n(2.1); });
};

/* sơ đồ năm trạng thái dùng chung */
const TT = { moi: [74, 'Khởi tạo'], san: [236, 'Sẵn sàng'], chay: [404, 'Chạy'], het: [566, 'Kết thúc'], cho: [320, 'Chờ đợi'] }, vt = k => k === 'cho' ? [320, 246] : [TT[k][0], 96];
const MT = { ms: [138, 84, 172, 84, 0], sc: [298, 70, 340, 70, 0], cs: [342, 106, 300, 106, 0], ch: [468, 84, 502, 84, 0], cw: [420, 134, 386, 236, -.2], ws: [254, 236, 220, 134, -.2] };
const nam = c => { const hop = {}; for (const k in TT) { const [X, Y] = k === 'cho' ? [320, 232] : [TT[k][0], 84]; hop[k] = c.v(`<rect class="hh" x="-62" y="-48" width="124" height="96" rx="12" fill="${NEN}" stroke="${VIEN}" stroke-width="2.500"/><g transform="translate(0 -31)">${chu(TT[k][1], 19)}</g>`, X, Y); } for (const k in MT) c.v(mui(...MT[k].slice(0, 4), 'var(--mut)', MT[k][4])); return hop; };
const toMui = (c, k, d = .6) => { const q = c.v(mui(...MT[k].slice(0, 4), DO, MT[k][4], 6), 0, 0, { d: 0 }); c.m(q, { d: 1 }, d); return q; };
const di5 = (c, p, k, d = .9) => { const [X, Y] = vt(k); c.m(p, { x: X, y: Y }, d); };
Z['2-2.1'] = c => {
  const H = nam(c), p = c.v(P(0), -40, 96), q = c.v(P(1), 404, 96), sg = (k) => c.v(sang(130, 102), k === 'cho' ? 320 : TT[k][0], k === 'cho' ? 232 : 84);
  c.s('Khởi tạo: hệ điều hành đã ghi thông tin, nhưng chưa cho vào hàng được chạy.', '0', () => { di5(c, p, 'moi'); c.n(.9); sg('moi'); });
  c.s('Sẵn sàng: có đủ mọi thứ rồi, chỉ thiếu mỗi CPU vì P2 đang dùng.', '1', () => { di5(c, p, 'san'); c.n(.9); sg('san'); });
  c.s('Chạy: P2 xong, tới lượt P1. Lệnh của nó đang được thực hiện.', '2', () => { di5(c, q, 'het'); c.n(.7); di5(c, p, 'chay'); c.n(.9); sg('chay'); c.v(xoay(10), 446, 60); });
  c.s('Chờ đợi: cần đọc đĩa, có giữ CPU cũng vô ích nên sang đây ngồi.', '3', () => { di5(c, p, 'cho'); c.n(.9); sg('cho'); const d = c.v(dia('', 54, 48), 540, 236); c.g(500, 236, 392, 236, tin(C[2]), .9, .5); c.g(500, 236, 392, 236, tin(C[2]), .9, 1.4); c.n(1.6); });
  c.s('Đọc xong phải quay lại hàng sẵn sàng, chờ được gọi rồi mới chạy tiếp.', '1 2', () => { di5(c, p, 'san'); c.n(1.3); di5(c, p, 'chay'); c.n(1.2); });
  c.s('Kết thúc: chạy xong, bị gạch khỏi danh sách.', '4', () => { di5(c, p, 'het'); c.n(.9); sg('het'); c.m(p, { o: .25 }, .5, .3); c.n(.6); });
};
Z['2-2.2'] = c => {
  nam(c); const p = c.v(P(0), 74, 96), q = c.v(P(1), -40, 96), ly = t => c.v(nhan(t), 525, 236);
  c.s('Khởi tạo sang sẵn sàng: được nhận vào danh sách.', '0.0', () => { toMui(c, 'ms'); di5(c, p, 'san'); c.n(.6); ly('được nhận vào'); });
  c.s('Sẵn sàng sang chạy: bộ điều độ chọn trúng nó.', '0.1', () => { toMui(c, 'sc'); di5(c, p, 'chay'); c.n(.6); ly('được chọn'); });
  c.s('Chạy về sẵn sàng: đang chạy thì bị ngắt vì hết lượt.', '0.2', () => { ly('hết lượt'); c.n(.5); toMui(c, 'cs'); di5(c, p, 'san'); c.n(1.2); di5(c, p, 'chay'); c.n(.7); });
  c.s('Chạy sang chờ đợi: xin đọc đĩa hoặc chờ bàn phím.', '0.3', () => { ly('xin vào/ra'); c.n(.4); toMui(c, 'cw'); di5(c, p, 'cho'); c.n(.8); });
  c.s('Chờ đợi về sẵn sàng: vào/ra xong. Để ý là không có mũi tên nào đi thẳng sang chạy.', '0.4', () => { ly('vào/ra xong'); c.n(.4); toMui(c, 'ws'); di5(c, p, 'san'); c.n(1); });
  c.s('Chạy sang kết thúc: xong lệnh cuối hoặc gọi exit().', '0.5', () => { di5(c, p, 'chay', .6); c.n(.7); ly('exit()'); toMui(c, 'ch'); di5(c, p, 'het'); c.n(.9); c.m(p, { o: .25 }, .4); });
};

Z['2-2.3'] = c => {
  const D = ['PID 42, đang chạy', 'PC 1040, AX 7', 'RAM từ 6000, dài 800', 'ưu tiên 3, giữ máy in', 'đang mở bai.txt'];
  const p = c.v(P(0), 108, 130, { s: 1.7 }), the = c.v(vung(330, 262, 'PCB của P1'), 262, 18), L = D.map((t, i) => c.v(ma(t, 19), 284, 72 + i * 42, 0)), lb = c.v(chu('đang chạy', 19, 'var(--mut)'), 108, 204);
  c.s('PCB là phiếu ghi của một tiến trình, để trong bộ nhớ trong.', '0', () => { c.n(.4); const m = c.v(mui(156, 130, 254, 130, DO, 0, 5), 0, 0, { d: 0 }); c.m(m, { d: 1 }, .6); c.n(.8); });
  ['Nhận dạng: số PID và trạng thái hiện tại.', 'Để chạy tiếp: nhớ đang ở lệnh nào, thanh ghi đang giữ số gì.', 'Bộ nhớ: nó nằm ở đâu trong RAM.', 'Điều độ: ưu tiên mấy, đang giữ tài nguyên gì.', 'Khác: file đang mở, thời gian CPU đã dùng.'].forEach((t, i) => c.s(t, String(i + 1), () => { c.g(140, 130, 280, 72 + i * 42, tin(C[i]), .6); c.n(.7); c.hien(L[i]); c.v(sang(310, 38), 427, 72 + i * 42); c.n(.5); }));
  c.s('Bảng tiến trình giữ con trỏ tới mọi PCB. Các PCB cùng trạng thái được nối thành danh sách.', '6', () => {
    c.an([p, the, lb, ...L]); const y = i => 62 + i * 60; c.v(vung(110, 276, 'Bảng'), 40, 12); [0, 1, 2, 3].forEach(i => { c.v(o(82, 42, 'PID ' + (i + 1), { f: 'var(--cobg)', z: 19 }), 95, y(i)); c.v(o(210, 44, `PCB ${i + 1}: ${i === 1 ? 'chờ đợi' : 'sẵn sàng'}`, { f: i === 1 ? C[1] : C[0], c: '#fff', s: 'none', z: 20 }), 355, y(i)); }); c.n(.4);
    [0, 1, 2, 3].forEach(i => { const k = c.v(mui(138, y(i), 248, y(i)), 0, 0, { d: 0 }); c.m(k, { d: 1 }, .4); c.n(.3); });
    [[0, 2], [2, 3]].forEach(([a, b]) => { const k = c.v(mui(462, y(a) + 6, 462, y(b) - 6, DO, -.45, 5), 0, 0, { d: 0 }); c.m(k, { d: 1 }, .6); c.n(.5); }); c.v(chu('sẵn sàng', 19, 'var(--hot)', 'start', 700), 536, y(1) + 4); });
};

Z['2-2.4'] = c => {
  const A = [], v = (...a) => { const k = c.v(...a); A.push(k); return k; };
  v(bien(96, 44, 'CPU'), 320, 38); const cpu = v(o(190, 84, ''), 320, 106), pc = v(ma('PC 300', 20, 'var(--ink)', 'middle'), 320, 90), ax = v(ma('AX 7', 20, 'var(--ink)', 'middle'), 320, 122);
  v(vung(176, 116, 'PCB của P1'), 20, 160); v(vung(176, 116, 'PCB của P2'), 444, 160); const a1 = v(ma('PC ?', 20, 'var(--ink)', 'middle'), 108, 216), a2 = v(ma('AX ?', 20, 'var(--ink)', 'middle'), 108, 248); v(ma('PC 720', 20, 'var(--ink)', 'middle'), 532, 216); v(ma('AX 52', 20, 'var(--ink)', 'middle'), 532, 248);
  const p1 = v(P(0), 190, 106), p2 = v(P(1), 532, 106);
  c.s('P1 đang chạy, các con số của nó nằm trong thanh ghi CPU.', '0', () => { ['PC 304', 'PC 308', 'PC 312'].forEach(t => { c.m(pc, { t }, .01, .3); c.nhay(pc, .3); c.n(.6); }); });
  c.s('Bước 1: ghi trạng thái của P1 vào PCB của nó. Không ghi thì lần sau quên hết.', '1.0', () => { c.g(270, 90, 108, 212, nhan('312'), .9); c.g(270, 122, 108, 246, nhan('7'), .9, .4); c.n(1.1); c.m(a1, { t: 'PC 312' }, .01); c.m(a2, { t: 'AX 7' }, .01, .4); c.nhay(a1); c.nhay(a2, .4); c.n(.6); c.m(p1, { x: 60, o: .5 }, .5); });
  c.s('Bước 2: nạp trạng thái từ PCB của P2 lên CPU, rồi P2 chạy tiếp đúng chỗ cũ.', '1.1', () => { c.g(532, 212, 370, 90, nhan('720', C[1]), .9); c.g(532, 246, 370, 122, nhan('52', C[1]), .9, .4); c.n(1.1); c.m(pc, { t: 'PC 720' }, .01); c.m(ax, { t: 'AX 52' }, .01, .4); c.m(p2, { x: 450 }, .5, .4); c.n(1); c.m(pc, { t: 'PC 724' }, .01); c.nhay(pc); c.n(.5); });
  const Q = [[60, 'Công việc'], [150, 'Sẵn sàng'], [240, 'Thiết bị']], hang = [];
  const nen = Q.map(([y, t]) => [c.v(chu(t, 20, 'var(--ink)', 'start'), 24, y, 0), c.v(o(312, 68, '', { r: 12 }), 331, y, 0)]).flat(), T5 = [0, 1, 2, 3, 4].map(i => c.v(P(i), 208 + i * 60, 60, 0)); hang.push(...nen);
  const kia = [c.v(bien(76, 60, 'CPU', 20), 586, 150, 0), c.v(mayIn(''), 586, 240, 0)];
  c.s('Hàng đợi công việc: chứa mọi tiến trình trong hệ thống.', '2', () => { c.an(A); c.hien(hang, .3); T5.forEach((k, i) => c.m(k, { o: 1, y: 60 }, .3, .4 + i * .15)); c.n(1.3); });
  const bong = [0, 1, 2, 3, 4].map(i => c.v(P(i), 208 + i * 60, 60, 0));
  c.s('Hàng đợi sẵn sàng: đã nằm trong bộ nhớ chính, chờ CPU gọi.', '3', () => { c.hien(kia[0]); [1, 3, 0].forEach((i, j) => { c.m(bong[i], { o: 1 }, .05, j * .3); c.m(bong[i], { x: 448 - j * 60, y: 150 }, .7, j * .3 + .05); }); c.n(1.6); c.m(bong[1], { x: 520 }, .6); c.n(.7); });
  c.s('Hàng đợi thiết bị: đang chờ một thiết bị, như P3 và P5 chờ máy in.', '4', () => { c.hien(kia[1]); [2, 4].forEach((i, j) => { c.m(bong[i], { o: 1 }, .05, j * .3); c.m(bong[i], { x: 448 - j * 60, y: 240 }, .7, j * .3 + .05); }); c.n(1.4); });
};

Z['2-2.5'] = c => {
  const cha = c.v(P(0), 66, 96), lb = c.v(chu('cha', 19, 'var(--mut)'), 66, 146); c.v(vung(150, 262, 'RAM'), 136, 18); c.v(o(130, 50, 'P1', { f: C[0], c: '#fff', s: 'none' }), 211, 84); c.v(vung(150, 170, 'PCB'), 308, 18, { o: 1 }); c.v(vung(146, 262, 'Danh sách'), 480, 18); c.v(o(120, 40, 'P1', { f: C[0], c: '#fff', s: 'none' }), 553, 78);
  const ram = c.v(o(130, 74, 'P2', { f: C[1], c: '#fff', s: 'none' }), 211, 160, { o: 0, sy: .1 }), id = c.v(ma('PID ?', 19, 'var(--ink)', 'middle'), 383, 78, 0), kt = c.v(ma('PC 0', 19, 'var(--ink)', 'middle'), 383, 114, 0), tt = c.v(ma('sẵn sàng', 19, 'var(--ink)', 'middle'), 383, 150, 0), ds = c.v(o(120, 40, 'P2', { f: C[1], c: '#fff', s: 'none' }), 383, 78, 0);
  c.s('P1 gọi fork(). Hệ điều hành bắt đầu tạo tiến trình con.', '0', () => { const k = c.v(nhan('fork()'), 66, 46); c.nhay(cha, .3); c.nhay(k, .5); c.n(1); });
  c.s('Bước 1: cấp không gian nhớ và một PCB trống.', '2.0', () => { c.hien(ram); c.m(ram, { sy: 1 }, .7); c.hien(id, .7); c.n(1.1); });
  c.s('Bước 2: gán số định danh.', '2.1', () => { c.m(id, { t: 'PID 43' }, .01, .4); c.nhay(id, .4); c.n(.9); });
  c.s('Bước 3: khởi tạo các giá trị trong PCB.', '2.2', () => { c.hien(kt, .2); c.hien(tt, .6); c.n(1.1); });
  c.s('Bước 4: đưa PCB vào danh sách quản lý. Từ giờ bộ điều độ nhìn thấy nó.', '2.3', () => { c.hien(ds); c.m(ds, { x: 553, y: 126 }, .8, .2); c.n(1.3); c.v(sang(130, 50), 553, 126); });
  c.s('Gọi exit(), gặp lỗi, hoặc bị cha kết thúc: mọi thứ được thu lại.', '3', () => { c.v(nhan('exit()', DO), 383, 232); c.n(.6); c.m(ds, { o: 0, s: .4 }, .5); c.n(.3); c.an([id, kt, tt]); c.n(.3); c.m(ram, { sy: .05, o: 0 }, .6); c.n(.7); });
};

const song = (x0, y0, n, b = 22) => { let d = `M${x0} ${y0}`; for (let i = 0; i < n; i++) d += `q${i % 2 ? -b : b} ${10} 0 20`; return d; };
Z['2-3.0'] = c => {
  const hop = (X, t) => { c.v(vung(284, 268, t), X, 16); }, V = ['nhận phím', 'sửa lỗi', 'lưu file'];
  c.s('Một đơn vị xử lý: làm hết việc này mới sang việc kia.', '0', () => { hop(178, 'Tiến trình'); V.forEach((t, i) => c.v(chu(t, 20, 'var(--ink)', 'start'), 262, 84 + i * 72)); [0, 1, 2].forEach(i => { const k = c.v(net(song(220, 56 + i * 72, 3), C[0], 6), 0, 0, { d: 0 }); c.m(k, { d: 1 }, 1); c.n(.95); c.v(ok(12), 420, 84 + i * 72); }); });
  c.s('Nhiều luồng: ba chuỗi lệnh trong cùng một tiến trình, cùng nhích một lúc.', '1', () => { hop(178, 'Tiến trình'); V.forEach((t, i) => { const X = 226 + i * 94; c.v(chu(t, 17, 'var(--ink)'), X, 62); const k = c.v(net(song(X, 82, 8, 26), C[i], 6), 0, 0, { d: 0 }); c.m(k, { d: 1 }, 2.4 + i * .3); }); c.n(3.1); });
  c.s('Luồng nào được cấp CPU thì luồng đó chạy, không phải đợi luồng khác xong.', '1', () => { hop(60, 'Tiến trình'); const cpu = c.v(bien(110, 110, 'CPU', 25), 520, 150); [0, 1, 2].forEach(i => c.v(net(song(110 + i * 92, 82, 8, 26), C[i], 6))); [0, 2, 1, 0, 2].forEach(i => { c.g(136 + i * 92, 160, 462, 150, tin(C[i]), .45); c.nhay(cpu, .45); c.n(.65); }); });
};
const luong3 = c => { c.v(vung(600, 276), 20, 12); const chung = ['mã lệnh', 'dữ liệu', 'heap', 'file mở'].map((t, i) => c.v(o(130, 48, t, { f: 'var(--cobg)' }), 98 + i * 148, 48)), rieng = [0, 1, 2].map(i => { const X = 122 + i * 198; c.v(vung(172, 172, 'Luồng ' + (i + 1), { c: 'var(--ink)' }), X - 86, 100, { }); return [c.v(o(150, 32, 'PC 100', { ma: 1, z: 18 }), X, 154), c.v(o(150, 32, 'AX 0', { ma: 1, z: 18 }), X, 192), c.v(dai(150, 26, C[i]), X - 75, 230, { sx: .35 }), c.v(chu('ngăn xếp', 17, 'var(--mut)'), X, 257)]; }); return { chung, rieng }; };
Z['2-3.1'] = c => {
  const { chung, rieng } = luong3(c);
  c.s('Tài nguyên được cấp cho cả tiến trình, không cấp riêng cho từng luồng.', '0', () => { c.v(sang(588, 60), 320, 48); chung.forEach((k, i) => { c.nhay(k, .3 + i * .3); }); c.n(1.6); });
  c.s('Dùng chung: luồng 1 ghi x = 5 vào dữ liệu, luồng 3 đọc ra thấy ngay.', '1', () => { c.g(122, 130, 246, 60, nhan('x = 5', C[0]), .8); c.n(1); c.m(chung[1], { t: 'x = 5' }, .01); c.nhay(chung[1]); c.n(.4); c.g(246, 48, 518, 130, nhan('x = 5', C[2]), .9); c.n(1.1); c.m(chung[1], { t: 'dữ liệu' }, .01, 1); c.n(.6); });
  c.s('Riêng: mỗi luồng tự giữ con trỏ lệnh, thanh ghi và ngăn xếp, vì mỗi đứa đang ở một chỗ.', '2', () => { [0, 1, 2].forEach(i => c.v(sang(178, 134), 122 + i * 198, 202)); for (let k = 1; k < 5; k++) { rieng.forEach((r, i) => { c.m(r[0], { t: 'PC ' + (100 + (i * 60) + k * 4) }, .01, i * .1); c.m(r[1], { t: 'AX ' + (i * 7 + k * 3) }, .01, i * .1 + .1); c.m(r[2], { sx: [.4, .8, .55, .95, .6][(k + i) % 5] }, .5); }); c.n(.75); } });
};
Z['2-3.2'] = c => {
  c.s('Rẻ hơn: tạo tiến trình phải dựng cả vùng nhớ mới, tạo luồng chỉ cần một ngăn xếp.', '0', () => { [['Tạo tiến trình', 340, C[1], 2.4], ['Tạo luồng', 60, C[2], .5]].forEach(([t, w, m, d], i) => { c.v(chu(t, 21, 'var(--ink)', 'start'), 40, 100 + i * 96); c.m(c.v(dai(w, 42, m), 210, 100 + i * 96, { sx: 0 }), { sx: 1 }, d); }); c.n(2.5); });
  c.s('Dễ chia sẻ: các luồng thấy chung một vùng nhớ, khỏi phải gửi qua gửi lại.', '1', () => { const n = c.v(o(190, 70, 'n = 1', { f: 'var(--cobg)', ma: 1, z: 24 }), 320, 90); [0, 1, 2].forEach(i => c.v(phieu('L' + (i + 1), C[i]), 180 + i * 140, 230)); [2, 3, 4].forEach((v, i) => { c.g(180 + i * 140, 200, 320, 126, tin(C[i]), .5); c.m(n, { t: 'n = ' + v }, .01, .55); c.nhay(n, .55); c.n(.8); }); });
  c.s('Đáp ứng: luồng tải file đang chờ mạng, luồng giao diện vẫn nhận bấm chuột.', '2', () => { c.v(may(250, 170), 320, 126); c.v(chu('đang tải', 20, '#fff', 'start'), 226, 84); c.v(xoay(11, '#f6c13a'), 400, 84); const nut = c.v(o(130, 44, 'Đã bấm 0', { f: C[0], c: '#fff', s: 'none', z: 20 }), 320, 146), ch = c.v('<path d="M0 0l0 26 7-6 5 11 5-2-5-11 9-1z" fill="#fff" stroke="#1a1d28" stroke-width="2"/>', 420, 190); [1, 2, 3].forEach(i => { c.m(ch, { x: 340, y: 152 }, .3); c.nhay(nut, .35); c.m(nut, { t: 'Đã bấm ' + i }, .01, .4); c.m(ch, { x: 380, y: 176 }, .25, .6); c.n(.9); }); });
  c.s('Nhiều CPU: mỗi luồng ngồi một CPU, xong nhanh gấp mấy lần.', '3', () => { [0, 1, 2].forEach(i => { c.v(bien(96, 60, 'CPU ' + (i + 1), 19), 100, 70 + i * 80); const k = c.v(phieu('L' + (i + 1), C[i]), 580, 70 + i * 80); c.m(k, { x: 190 }, .6, i * .1); c.m(c.v(dai(330, 34, C[i]), 230, 70 + i * 80, { sx: 0 }), { sx: 1 }, 1.8, .7); }); c.n(2.6); });
  c.s('Dễ tổ chức: mỗi việc một luồng, viết riêng từng cái cho gọn.', '4', () => { [['giao diện', 0], ['tải mạng', 1], ['lưu file', 2]].forEach(([t, i]) => { const k = c.v(o(170, 60, t, { f: C[i], c: '#fff', s: 'none', z: 21 }), 320, 150, { s: .5 }); c.m(k, { x: 120 + i * 200, s: 1 }, .7, .2); const z = c.v(net(song(120 + i * 200, 196, 4, 20), C[i], 6), 0, 0, { d: 0 }); c.m(z, { d: 1 }, 1.4, .9); }); c.n(2.4); });
};

Z['2-4.0'] = c => {
  c.v(vung(290, 96, 'Hàng sẵn sàng'), 20, 100); const cpu = c.v(bien(110, 110, 'CPU', 25), 546, 150), bd = c.v(o(150, 48, 'Bộ điều độ', { f: 'var(--cobg)', z: 21 }), 390, 42, 0);
  const X = [272, 212, 152, 92], T4 = [0, 1, 2, 3].map(i => c.v(P(i), X[i], 160)); let hang = [0, 1, 2, 3];
  const xep = (tre = 0) => hang.forEach((i, j) => c.m(T4[i], { x: X[j], y: 160 }, .35, tre));
  c.s('Nghĩa rộng: xếp đặt để các tiến trình dùng chung máy in, đĩa, CPU mà không tranh nhau.', '0', () => { const m = c.v(mayIn(''), 500, 254), d = c.v(dia('', 60, 46), 390, 252); [[m, 500, 222], [d, 390, 226], [cpu, 490, 150]].forEach(([k, a, b], i) => { c.g(X[i], 180, a, b, tin(C[i]), .7); c.nhay(k, .7); c.n(.9); }); });
  c.s('Nghĩa hẹp: chỉ bàn chuyện chia CPU, vì CPU là thứ ai cũng cần.', '1', () => { c.v(sang(122, 122), 546, 150); c.m(T4[0], { x: 460, y: 150 }, .7); c.n(1.4); });
  c.s('Bộ điều độ nhìn vào hàng, chọn một đứa đưa lên CPU.', '2', () => { c.hien(bd); c.m(T4[0], { x: 92, y: 160 }, .1); hang = [1, 2, 3, 0]; xep(); const k = c.v(mui(330, 66, 262, 122, DO, .15, 5), 0, 0, { d: 0 }); c.m(k, { d: 1 }, .6, .5); c.n(1.3); c.m(T4[1], { x: 460, y: 150 }, .7); hang = [2, 3, 0]; xep(.3); c.n(.8); });
  c.s('Mục tiêu: CPU không lúc nào ngồi không, và đổi đủ nhanh để ai cũng thấy máy đang phục vụ mình.', '3', () => { let r = 1; for (let k = 0; k < 6; k++) { const n = hang.shift(); hang.push(r); xep(); c.m(T4[n], { x: 460, y: 150 }, .35); r = n; c.nhay(cpu, .3); c.n(.6); } });
};

Z['2-4.1'] = c => {
  c.s('Tài nguyên găng: mỗi lúc chỉ phục vụ được một đứa. P1 đang in thì P2 phải đợi.', '0', () => { const m = c.v(mayIn('Máy in'), 430, 140, { s: 1.5 }), a = c.v(P(0), 190, 140), b = c.v(P(1), 110, 140); c.m(a, { x: 330 }, .6); c.m(b, { x: 230 }, .6, .3); c.n(1); c.v(xoay(12), 430, 60); c.v(x(13), 262, 106); c.n(1); });
  const D = [], v = (...a) => { const k = c.v(...a, 0); D.push(k); return k; };
  v(net('M20 100H620M20 220H620', VIEN, 4), 0, 0); v(`<rect x="0" y="0" width="180" height="236" rx="12" fill="${DO}" opacity=".16"/><rect x="0" y="0" width="180" height="236" rx="12" fill="none" stroke="${DO}" stroke-width="3"/>`, 250, 34); v(chu('đoạn găng', 21, 'var(--hot)', 'middle', 700), 340, 160);
  const p = v(P(0), 60, 100), q = v(P(1), 60, 220), cong = v(cot(8, 60, DO), 242, 250);
  c.s('Đoạn găng: khúc code đụng tới máy in. Trước và sau khúc đó thì chạy thoải mái.', '1', () => { c.hien(D.slice(0, -1)); c.m(p, { x: 200 }, .9, .4); c.m(q, { x: 140 }, .9, .4); c.n(1.4); });
  c.s('Một: mỗi lúc chỉ một tiến trình ở trong. P1 vào rồi thì cổng đóng với P2.', '3.0', () => { c.m(p, { x: 340 }, .8); c.hien(cong, .4); c.m(q, { x: 206 }, .7, .5); c.n(1.4); c.nhay(cong); c.n(.4); });
  c.s('Hai: không ai ở lì bên trong. P1 xong việc là phải ra.', '3.1', () => { c.m(p, { x: 500 }, 1, .3); c.n(1.4); });
  c.s('Ba: không ai phải chờ mãi ngoài cổng. P1 ra thì P2 được vào.', '3.2', () => { c.an(cong); c.m(q, { x: 340 }, .9, .3); c.n(1.4); c.m(q, { x: 500 }, .9); c.n(.8); });
};

/* bàn điều độ nhỏ: sẵn sàng, CPU, vào/ra */
Z['2-4.2'] = c => {
  c.v(vung(200, 104, 'Sẵn sàng'), 20, 60); const cpu = c.v(bien(116, 56, 'CPU', 23), 340, 50); c.v(o(116, 74, '', { r: 12 }), 340, 122); c.v(vung(150, 104, 'Chờ vào/ra'), 470, 60);
  const p = [0, 1, 2].map(i => c.v(P(i), [340, 180, 110][i], [122, 124, 124][i])), len = (i, d = .6, t = 0) => c.m(p[i], { x: 340, y: 122, o: 1 }, d, t), san = (i, j, d = .6, t = 0) => c.m(p[i], { x: [180, 110, 50][j], y: 124 }, d, t), ghi = t => c.v(nhan(t), 340, 232);
  c.s('Một: P1 xin đọc đĩa nên nhả CPU. Phải chọn đứa khác lên.', '0.0', () => { ghi('xin vào/ra'); c.n(.4); c.m(p[0], { x: 545, y: 124 }, .7); c.n(.7); len(1); san(2, 0, .5, .3); c.n(.7); });
  c.s('Hai: P2 đang chạy thì bị ngắt, quay về hàng.', '0.1', () => { ghi('có ngắt'); c.n(.4); san(1, 1); c.n(.6); len(2); san(1, 0, .4, .4); c.n(.8); });
  c.s('Ba: P1 đọc đĩa xong, về hàng sẵn sàng. Hệ điều hành xem có nên đổi người không.', '0.2', () => { ghi('vào/ra xong'); c.n(.4); san(0, 1, .9); c.n(1.1); });
  c.s('Bốn: P3 kết thúc, CPU trống nên bắt buộc phải chọn.', '0.3', () => { ghi('kết thúc'); c.n(.4); c.m(p[2], { y: 330, o: 0 }, .6); c.n(.6); len(1); san(0, 0, .4, .3); c.n(.7); });
  c.s('Độc quyền: P2 cứ giữ CPU tới khi tự nhả. P1 có gấp cũng phải chờ.', '1', () => { ghi('độc quyền'); c.m(p[0], { x: 262 }, .4, .5); c.v(x(13), 262, 78, 0); c.m(p[0], { x: 180 }, .3, 1.3); c.m(p[0], { x: 262 }, .4, 1.8); c.m(p[0], { x: 180 }, .3, 2.5); c.n(2.7); });
  c.s('Không độc quyền: P2 đang chạy vẫn bị lấy lại CPU để P1 lên.', '2', () => { ghi('không độc quyền'); c.n(.5); san(1, 1, .7); len(0, .7, .3); c.n(1.2); });
};

Z['2-4.3'] = c => {
  const truc = () => { c.v(net('M40 176H610', VIEN, 3)); c.v(chu('gửi vào', 18, 'var(--mut)'), 90, 206); c.v(chu('xong', 18, 'var(--mut)'), 560, 206); [[90, 130, 'var(--line)'], [220, 90, C[0]], [310, 110, 'var(--line)'], [420, 140, C[0]]].forEach(([X, w, m], i) => { c.v(dai(w, 44, m), X, 150); c.v(chu(i % 2 ? 'chạy' : 'chờ', 19, i % 2 ? '#fff' : 'var(--ink)'), X + w / 2, 150); }); }, ngoac = (a, b, t, y = 84, d = 1) => { const k = c.v(`<path class="net" pathLength="1" d="M${a} ${y + 22}V${y}H${b}V${y + 22}" fill="none" stroke="${DO}" stroke-width="5"/>`, 0, 0, { d: 0 }); c.m(k, { d: 1 }, d); if (t) c.hien(c.v(chu(t, 20, 'var(--hot)', 'middle', 700), (a + b) / 2, y - 20, 0), d * .6); };
  c.s('Độ sử dụng CPU: phần thời gian CPU bận. Càng đầy càng tốt.', '0.0', () => { c.v(bien(100, 60, 'CPU'), 90, 130); c.v(o(420, 56, '', { r: 4 }), 380, 130); const k = c.v(dai(416, 52, LA), 172, 130, { sx: 0 }), t = c.v(chu('0%', 30, 'var(--ink)', 'middle', 700), 380, 206); [40, 65, 90].forEach(v => { c.m(k, { sx: v / 100 }, .7); c.m(t, { t: v + '%' }, .01, .4); c.n(1); }); });
  c.s('Thông lượng: bao nhiêu tiến trình xong trong một giây.', '0.1', () => { c.v(bien(100, 80, 'CPU'), 200, 150); const t = c.v(chu('0 xong', 26, 'var(--ink)', 'middle', 700), 470, 70); for (let i = 0; i < 5; i++) { const k = c.v(P(i), 60, 150, 0); c.m(k, { o: 1 }, .1); c.m(k, { x: 200 }, .3, .1); c.m(k, { x: 340 + i * 60, y: 160 }, .4, .5); c.m(t, { t: i + 1 + ' xong' }, .01, .8); c.n(.6); } c.n(.4); });
  c.s('Thời gian hoàn thành: từ lúc gửi vào tới lúc xong.', '0.2', () => { truc(); c.n(.3); ngoac(90, 560, 'hoàn thành'); c.n(1.2); });
  c.s('Thời gian chờ: cộng hết các khúc nằm trong hàng sẵn sàng.', '0.3', () => { truc(); c.n(.3); ngoac(90, 220, 'chờ'); ngoac(310, 420, 'chờ'); c.n(1.2); });
  c.s('Thời gian đáp ứng: tới phản hồi đầu tiên thôi, chưa cần xong.', '0.4', () => { truc(); c.n(.3); ngoac(90, 262, 'đáp ứng'); c.n(1); c.v(nhan('chữ đầu tiên hiện ra'), 300, 254); c.v(mui(262, 236, 262, 176, DO, 0, 4)); });
};

/* chạy một thuật toán điều độ thật (Algo.cpu): phiếu di chuyển + biểu đồ thời gian mọc dần */
function chayCPU(c, R, n, { sec = .34, x0 = 40, w = 560 } = {}) {
  const u = w / R.total, y = 214; c.v(vung(300, 88, 'Hàng sẵn sàng'), 20, 28); c.v(bien(96, 80, 'CPU', 23), 420, 74); c.v(net(`M${x0} ${y + 24}H${x0 + w}`)); c.v(chu('0', 18, 'var(--mut)'), x0, y + 42);
  const K = Array.from({ length: n }, (_, i) => c.v(P(i), -40, 82, { s: .92 })), cu = Array(n).fill('ngoai'), T0 = .3;
  for (const s of R.snaps) K.forEach((k, i) => { const id = 'P' + (i + 1), j = s.ready.indexOf(id), moi = s.run === id ? 'cpu' : j >= 0 ? 'q' + j : R.rows[i].at > s.t ? 'ngoai' : 'xong'; if (moi === cu[i]) return; cu[i] = moi; const [X, Y] = moi === 'cpu' ? [502, 74] : moi === 'xong' ? [560 + i * 14, 74] : [286 - j * 52, 82]; c.m(k, { x: X, y: Y, o: moi === 'xong' ? .0 : 1 }, .28, T0 + s.t * sec); });
  R.segs.forEach(s => { const W = (s.e - s.s) * u, X = x0 + s.s * u, k = c.v(dai(W - 2, 40, C[s.i]), X, y, { sx: 0 }); c.m(k, { sx: 1 }, (s.e - s.s) * sec, T0 + s.s * sec); if (W > 34) c.hien(c.v(chu('P' + (s.i + 1), 18, '#fff'), X + W / 2, y, 0), T0 + (s.s + s.e) / 2 * sec); c.hien(c.v(chu(String(s.e), 18, 'var(--mut)'), X + W, y + 42, 0), T0 + s.e * sec); });
  c.n(T0 + R.total * sec + .3);
}
const pr = a => a.map(([at, bt], i) => ({ id: 'P' + (i + 1), at, bt })), so = v => String(+v.toFixed(2)).replace('.', ',');
Z['2-4.4'] = c => {
  const p = pr([[0, 6], [0, 2], [0, 2]]), F = Algo.cpu(p, 'FCFS'), R = Algo.cpu(p, 'RR', 2), tb = r => c.v(nhan(`chờ trung bình (${r.rows.map(x => x.wt).join(' + ')}) / 3 = ${so(r.wt)}`), 320, 152);
  c.s('FCFS: ai tới trước chạy trước. P1 dài 6, chạy một mạch không ai chen được.', '0', () => chayCPU(c, F, 3), 1);
  c.s('P2, P3 chỉ cần 2 mà phải đợi hết P1. Đây là chỗ dở của FCFS.', '1', () => { tb(F); c.n(1); });
  c.s('RR với q = 2: chạy 2 đơn vị là hết lượt, chưa xong thì xuống cuối hàng.', '2', () => chayCPU(c, R, 3, { sec: .45 }), 1);
  c.s('P2, P3 được phục vụ sớm hơn, thời gian chờ trung bình giảm.', '3', () => { tb(R); c.n(1); });
};

Z['2-5.0'] = c => {
  const lan = (y, D) => { let X = 170; D.forEach(([w, io]) => { const k = c.v(dai(w - 2, 40, io ? 'var(--line)' : C[0]), X, y, { sx: 0 }); c.m(k, { sx: 1 }, Math.max(.16, w / 160)); if (w > 60) c.hien(c.v(chu(io ? 'vào/ra' : 'CPU', 18, io ? 'var(--ink)' : '#fff'), X + w / 2, y, 0), w / 200); X += w; c.n(Math.max(.18, w / 160)); }); };
  c.s('Tính một lúc trên CPU, rồi chờ đọc ghi, rồi lại tính. Mở đầu và kết thúc đều là CPU.', '0', () => { c.v(bien(96, 70, 'CPU', 23), 110, 80); c.v(dia('', 76, 60), 530, 80); const p = c.v(P(0), 200, 80); let X = 40; [0, 1, 0, 1, 0].forEach(io => { c.m(p, { x: io ? 446 : 200 }, .4); c.m(c.v(dai(108, 40, io ? 'var(--line)' : C[0]), X, 210, { sx: 0 }), { sx: 1 }, .8, .2); c.v(chu(io ? 'vào/ra' : 'CPU', 18, io ? 'var(--ink)' : '#fff'), X + 54, 210, 1); X += 112; c.n(1); }); });
  c.s('Hướng vào/ra: toàn khúc CPU ngắn. Gõ một chữ, tính tí xíu, rồi lại chờ gõ.', '1', () => { c.v(chu('Soạn thảo', 20, 'var(--ink)', 'start'), 20, 100); lan(100, [[18], [74, 1], [16], [66, 1], [20], [78, 1], [16], [70, 1], [18], [50, 1], [16]]); }, 1);
  c.s('Hướng xử lý: ít khúc CPU nhưng khúc nào cũng dài.', '2', () => { c.v(chu('Render', 20, 'var(--ink)', 'start'), 20, 200); lan(200, [[190], [26, 1], [220]]); });
};
Z['2-5.1'] = c => {
  const p = pr([[0, 7], [2, 4], [4, 1], [5, 4]]), A = Algo.cpu(p, 'SJF'), B = Algo.cpu(p, 'SRTN'), tb = r => c.v(nhan(`chờ trung bình = ${so(r.wt)}`), 320, 152);
  c.s('SJF: P1 (dài 7) tới một mình nên chạy hết. Xong mới chọn đứa ngắn nhất là P3 (dài 1).', '0', () => chayCPU(c, A, 4), 1);
  c.s('Nhưng làm sao biết trước mỗi đứa chạy bao lâu? Thực tế không biết được.', '1', () => { tb(A); c.n(1); });
  c.s('SRTN: lúc 2, P2 cần 4, P1 còn 5. P2 ngắn hơn nên chen vào ngay.', '2', () => chayCPU(c, B, 4), 1);
  c.s('Thời gian chờ nhỏ nhất, nhưng vẫn phải đoán trước độ dài.', '3', () => { tb(B); c.n(1); });
};
Z['2-5.2'] = c => {
  const D = DE.cpu[1], p = mkP(D.p), A = ['FCFS', 'RR', 'SJF', 'SRTN'].map(a => Algo.cpu(p, a, D.q)), u = 430 / A[0].total, H = [];
  const v = (...a) => { const k = c.v(...a); H.push(k); return k; }, y = i => 48 + i * 62;
  A.forEach((_, i) => { v(chu(['FCFS', 'RR', 'SJF', 'SRTN'][i], 20, 'var(--ink)', 'start', 700), 16, y(i)); v(net(`M88 ${y(i) + 22}h430`), 0, 0); });
  const tb = A.map((r, i) => v(chu(so(r.wt), 22, 'var(--ink)', 'middle', 700), 580, y(i), 0)); v(chu('chờ TB', 17, 'var(--mut)'), 580, 14);
  const B = A.map((r, i) => r.segs.map(s => [s, v(dai((s.e - s.s) * u - 2, 38, C[s.i]), 88 + s.s * u, y(i), { sx: 0 }), (s.e - s.s) * u > 34 ? v(chu(s.id, 17, '#fff'), 88 + (s.s + s.e) / 2 * u, y(i), 0) : null]));
  ['FCFS: ai tới trước chạy trước, không ngắt. P1 dài 10 bắt cả bọn đợi.', 'RR q = 2: lần lượt mỗi đứa 2, hết lượt là bị ngắt.', 'SJF: chọn đứa ngắn nhất, nhưng P1 đã chạy thì không ngắt.', 'SRTN: P2 vừa tới, ngắn hơn phần còn lại của P1, nên chen ngang luôn.'].forEach((t, i) => c.s(t, '0.' + i, () => { B[i].forEach(([s, k, l]) => { c.m(k, { sx: 1 }, (s.e - s.s) * .13, s.s * .13); if (l !== null) c.hien(l, s.e * .13); }); c.n(19 * .13); c.hien(tb[i]); c.n(.3); }));
  const X = t => 60 + t * 27, r3 = A[0].rows[2], truc = () => { c.v(net('M60 176H590', VIEN, 3)); c.v(dai((r3.ft - r3.at - r3.bt) * 27, 44, 'var(--line)'), X(r3.at), 150); c.v(dai(r3.bt * 27, 44, C[2]), X(r3.ft - r3.bt), 150); c.v(chu('P3 chạy', 18, 'var(--ink)'), X(r3.ft) + 48, 150); c.v(chu('đến: ' + r3.at, 19), X(r3.at), 204); c.v(chu('xong: ' + r3.ft, 19), X(r3.ft), 204); }, ngoac = (a, b) => { const k = c.v(`<path class="net" pathLength="1" d="M${a} 112V90H${b}V112" fill="none" stroke="${DO}" stroke-width="5"/>`, 0, 0, { d: 0 }); c.m(k, { d: 1 }, .9, .3); };
  c.s(`Lưu lại hệ thống của P3 trong FCFS: xong lúc ${r3.ft}, đến lúc ${r3.at}, vậy là ${r3.tat}.`, '1', () => { c.an(H); truc(); ngoac(X(r3.at), X(r3.ft)); c.n(.9); c.v(nhan(`${r3.ft} − ${r3.at} = ${r3.tat}`), (X(r3.at) + X(r3.ft)) / 2, 58); });
  c.s(`Thời gian chờ của P3: bỏ phần nó thật sự chạy đi, còn ${r3.wt}.`, '2', () => { truc(); ngoac(X(r3.at), X(r3.ft - r3.bt)); c.n(.9); c.v(nhan(`${r3.tat} − ${r3.bt} = ${r3.wt}`), (X(r3.at) + X(r3.ft - r3.bt)) / 2, 58); });
};
}
