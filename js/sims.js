// 20 mô phỏng. Mỗi cái là một hộp nằm sẵn trong #cat (chỗ cất), app.js mượn ra đặt vào bài học hoặc phòng lab.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (x, d = 2) => (Math.round(x * 100) / 100).toLocaleString('vi-VN', { maximumFractionDigits: d });
const col = i => `var(--p${i % 6})`;
const btn = (a, t, on, v = '') => `<button data-a="${a}" data-v="${esc(v)}"${on === undefined ? '' : ` aria-pressed="${!!on}"`}>${t}</button>`;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- khung chung: mỗi mô phỏng có trạng thái S[id], hàm vẽ và hàm xử lý ---------- */
const S = {}, SIM = {}, timers = {};
// Gõ số xong rồi bấm nút ngay: chờ nhả chuột mới vẽ lại, để cú bấm không bị rơi.
let down = false; addEventListener('pointerdown', () => { down = true; }, true); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { down = false; }, true);
const later = f => down ? addEventListener('pointerup', () => setTimeout(f, 40), { once: true }) : setTimeout(f, 0);
function sim(id, init, draw, act) {
  S[id] = init; const box = document.createElement('div'); box.className = 'sim'; box.id = 's-' + id; SIM[id] = { box, draw, act };
  box.innerHTML = '<div class="ctl"></div><div class="out"></div><p class="say" aria-live="polite"></p>'; $('#cat').append(box);
  const on = type => box.addEventListener(type, e => {
    const el = e.target.closest('[data-a]'); if (!el || !box.contains(el)) return;
    const field = /INPUT|SELECT/.test(el.tagName);
    if (type === 'click' ? field : !field) return;
    act(S[id], el.dataset.a, field ? el.value : el.dataset.v, el);
    if (type === 'change') later(() => paint(id)); else paint(id, type === 'input');
  });
  on('click'); on('change'); on('input');
}
function paint(id, soft) {
  const { box, draw } = SIM[id], [c, o, m] = draw(S[id]);
  const all = () => $$('button,input,select', box), k = all().indexOf(document.activeElement), f = k < 0 ? '' : document.activeElement.id;
  if (!soft) $('.ctl', box).innerHTML = c;   // đang gõ hoặc đang kéo thì không vẽ lại ô nhập
  else $$('output', box).forEach(x => { const t = document.createElement('div'); t.innerHTML = c; const n = $('#' + x.id, t); if (n) x.textContent = n.textContent; });
  $('.out', box).innerHTML = o; const say = $('.say', box); if (say.innerHTML !== m) say.innerHTML = m || '';
  window.Lab?.seen?.(id);
  if (k >= 0 && !box.contains(document.activeElement)) (f && document.getElementById(f) || all()[k])?.focus({ preventScroll: true });
}
function play(id, step, ms) {
  if (timers[id]) return stop(id);
  timers[id] = setInterval(() => { if (step(S[id]) === false) stop(id); paint(id); }, ms); paint(id);
}
function stop(id) { clearInterval(timers[id]); delete timers[id]; paint(id); }
const playBtn = (id, t) => `<button class="go" data-a="play">${timers[id] ? 'Dừng' : t}</button>`;

/* ---------- 0. một cú bấm đúp ---------- */
const BOOT = [
  [['tb', 'io'], 'Chuột bấm', 'Chuột gây một <b>ngắt</b>. Trình điều khiển đọc sự kiện và báo cho màn hình nền.', 5],
  [['sh', 'fs', 'dia'], 'Tìm file', 'Đường dẫn của icon được dò qua từng <b>thư mục</b> tới khi ra i-node (hoặc mục tương ứng) của file game.', 6],
  [['fs', 'pr'], 'Xét quyền', 'Mày có quyền <b>chạy</b> file này không? Không có thì dừng ngay ở đây.', 7],
  [['pr', 'ram'], 'Sinh tiến trình', 'Cấp PID, tạo <b>PCB</b>, đưa tiến trình vào danh sách. Chưa có dòng code nào của game chạy cả.', 2],
  [['mm', 'io', 'ram', 'dia'], 'Nạp trang', 'Lệnh đầu tiên chạm vào trang chưa có trong RAM: <b>thiếu trang</b>. Trang được đọc từ đĩa vào, thường bằng DMA. Màn hình loading phần lớn là chuyện này.', 4],
  [['pr', 'cpu'], 'Tranh lượt CPU', 'Game đứng chung <b>hàng đợi sẵn sàng</b> với Discord, Chrome và hàng trăm tiến trình khác, được chia từng lát thời gian.', 2],
  [['ud', 'pr', 'cpu'], 'Nhiều luồng', 'Luồng vẽ hình, luồng âm thanh, luồng mạng cùng đụng một dữ liệu nên phải khoá. Khoá sai thứ tự thì <b>bế tắc</b>: hình đứng, nhạc vẫn kêu.', 3],
  [['pr', 'mm', 'fs', 'ram', 'cpu'], 'Thoát game', 'Hệ điều hành thu lại RAM, đóng các file đang mở, xoá PCB. Bàn dọn sạch cho khách sau.', 4]
];
sim('boot', { i: 0 }, s => {
  const on = BOOT[s.i][0], c = (k, t) => `<span class="${on.includes(k) ? 'on' : ''}">${t}</span>`;
  return [`<div class="row">${BOOT.map((b, i) => btn('go', b[1], i === s.i, i)).join('')}</div>`,
    `<div class="lay"><div><em>Ứng dụng</em><div class="c">${c('ud', 'Game')}${c('', 'Chrome')}</div></div><div><em>Shell, thư viện</em><div class="c">${c('sh', 'Màn hình nền, bash')}${c('', 'Thư viện C')}</div></div><div><em>Nhân (kernel)</em><div class="c">${c('pr', 'Tiến trình')}${c('mm', 'Bộ nhớ')}${c('io', 'Vào/ra')}${c('fs', 'Hệ thống file')}</div></div><div><em>Phần cứng</em><div class="c">${c('cpu', 'CPU')}${c('ram', 'RAM')}${c('tb', 'Thiết bị')}${c('dia', 'Đĩa')}</div></div></div>`,
    `${BOOT[s.i][2]} <a href="#so-${BOOT[s.i][3]}">Lý thuyết chương ${BOOT[s.i][3]}</a>`];
}, (s, a, v) => { s.i = +v; });

/* ---------- 2a. bố cục bộ nhớ ---------- */
const CODE = [
  ['int x;', 'bss', 'Biến toàn cục <b>chưa gán giá trị</b>: vùng dữ liệu chưa khởi tạo. Được điền 0 lúc nạp chương trình.'],
  ['int y = 15;', 'data', 'Biến toàn cục <b>đã gán giá trị</b>: vùng dữ liệu đã khởi tạo. Số 15 nằm sẵn trong file chương trình.'],
  ['int main(int argc, char *argv[]) {', 'arg', 'Tham số dòng lệnh nằm trên đỉnh, phía trên ngăn xếp.'],
  ['  int *values; int i;', 'stack', 'Biến cục bộ nằm trong <b>ngăn xếp</b>. Hàm kết thúc là mất. Lưu ý: bản thân con trỏ <code>values</code> nằm ở đây, thứ nó trỏ tới thì không.'],
  ['  values = malloc(5 * sizeof(int));', 'heap', 'Năm số nguyên nằm trong <b>heap</b>, sống tới khi mày gọi <code>free</code>. Quên free là rò rỉ bộ nhớ.'],
  ['  for (i = 0; i < 5; i++) values[i] = i;', 'text', 'Lệnh máy của vòng lặp nằm ở vùng <b>text</b>, thường chỉ đọc.']
];
sim('mem', { i: 4 }, s => ['', `<div class="cols"><div class="code">${CODE.map((c, i) => btn('go', esc(c[0]).replace(/^ +/, x => '&nbsp;'.repeat(x.length)), i === s.i, i)).join('')}</div><div class="seg">${[['arg', 'argc, argv (địa chỉ cao)'], ['stack', 'Ngăn xếp (stack), lớn dần xuống ↓'], ['gap', 'khoảng trống cho hai bên lớn lên'], ['heap', 'Heap, lớn dần lên ↑'], ['bss', 'Dữ liệu chưa khởi tạo'], ['data', 'Dữ liệu đã khởi tạo'], ['text', 'Mã lệnh (text), địa chỉ thấp']].map(([k, t]) => `<div class="${k === CODE[s.i][1] ? 'on' : k === 'gap' ? 'gap' : ''}">${t}</div>`).join('')}</div></div>`, CODE[s.i][2]], (s, a, v) => { s.i = +v; });

/* ---------- 2b. năm trạng thái ---------- */
const ST = { new: ['Mới khởi tạo', 80, 74], ready: ['Sẵn sàng', 262, 74], run: ['Chạy', 482, 74], end: ['Kết thúc', 662, 74], wait: ['Chờ đợi', 372, 218] };
sim('state', { p: [{ i: 0, st: 'run', pc: 104 }, { i: 1, st: 'ready', pc: 100 }, { i: 2, st: 'wait', pc: 212 }], n: 3, m: 'P1 đang nấu, P2 xếp hàng, P3 chờ đọc đĩa. Thử bấm “Ngắt: hết lượt”.' }, s => {
  const arrow = (d, t, x, y) => `<path d="${d}" fill="none" stroke="var(--mut)" stroke-width="2" marker-end="url(#mt)"/>${t ? `<text x="${x}" y="${y}" text-anchor="middle">${t}</text>` : ''}`;
  let g = `<svg viewBox="0 0 740 290" role="img" aria-label="Sơ đồ năm trạng thái tiến trình"><defs><marker id="mt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--mut)"/></marker></defs>` +
    arrow('M150 74H190') + arrow('M318 50Q372 14 426 50', 'Điều độ CPU', 372, 20) + arrow('M426 98Q372 130 318 98', 'Ngắt', 372, 138) + arrow('M552 74H590') + arrow('M500 118Q492 190 444 212', 'Xin vào/ra', 536, 178) + arrow('M302 212Q256 188 254 118', 'Vào/ra xong', 212, 178);
  for (const k in ST) { const [t, x, y] = ST[k]; g += `<ellipse cx="${x}" cy="${y}" rx="${k === 'end' || k === 'new' ? 70 : 72}" ry="44" fill="var(--bg)" stroke="${k === 'run' ? 'var(--hot)' : 'var(--line)'}" stroke-width="2.5"/><text x="${x}" y="${y - 14}" text-anchor="middle" style="font-weight:600">${t}</text>`; const here = s.p.filter(p => p.st === k).slice(-4); here.forEach((p, j) => { const cx = x + (j - (here.length - 1) / 2) * 32; g += `<circle cx="${cx}" cy="${y + 13}" r="14" fill="${col(p.i)}"/><text x="${cx}" y="${y + 18}" text-anchor="middle" style="fill:#fff;font-size:13px;font-weight:600">P${p.i + 1}</text>`; }); }
  return [`<div class="row">${[['new', 'Tạo tiến trình'], ['adm', 'Nhận vào hàng'], ['disp', 'Điều độ CPU'], ['int', 'Ngắt: hết lượt'], ['io', 'Xin vào/ra'], ['iod', 'Vào/ra xong'], ['jump', 'Chờ đợi → Chạy thẳng'], ['end', 'Kết thúc']].map(x => btn(x[0], x[1])).join('')}</div>`,
    `<div class="scroll"><div style="min-width:520px">${g}</svg></div></div><div class="scroll"><table><thead><tr><th>PCB</th><th>PID</th><th>Trạng thái</th><th class="r">Con trỏ lệnh</th></tr></thead><tbody>${s.p.slice(-5).map(p => `<tr><td><span class="chip" style="background:${col(p.i)}">P${p.i + 1}</span></td><td>${1001 + p.i}</td><td>${ST[p.st][0]}</td><td class="r">${p.pc}</td></tr>`).join('')}</tbody></table></div>`, s.m];
}, (s, a) => {
  const f = k => s.p.find(p => p.st === k), nm = p => 'P' + (p.i + 1), r = f('run'), w = f('wait'), q = f('ready');
  const mv = (p, st) => { p.st = st; s.p.splice(s.p.indexOf(p), 1); s.p.push(p); };
  if (a === 'new') { if (s.p.filter(p => p.st !== 'end').length >= 5) return void (s.m = 'Quán đang đông, cho vài tiến trình kết thúc trước đã.'); s.p.push({ i: s.n++, st: 'new', pc: 100 }); s.m = 'Hệ điều hành cấp PID, tạo PCB và không gian nhớ. Tiến trình <b>chưa</b> được phép tranh CPU.'; }
  if (a === 'adm') { const n = f('new'); if (!n) s.m = 'Không có tiến trình nào ở trạng thái mới khởi tạo.'; else { mv(n, 'ready'); s.m = `${nm(n)} đã có đủ tài nguyên, chỉ còn thiếu CPU.`; } }
  if (a === 'disp') { if (r) s.m = `CPU đang bận với ${nm(r)}. Phải ngắt, cho nó xin vào/ra hoặc kết thúc trước.`; else if (!q) s.m = 'Hàng sẵn sàng rỗng: CPU ngồi chơi.'; else { mv(q, 'run'); s.m = `Chuyển ngữ cảnh: nạp PCB của ${nm(q)}, chạy tiếp từ lệnh <b>${q.pc}</b> như chưa hề có cuộc chia ly.`; } }
  if (a === 'int') { if (!r) s.m = 'Không có ai đang chạy để ngắt.'; else { r.pc += 8; mv(r, 'ready'); s.m = `Cất con trỏ lệnh ${r.pc} và các thanh ghi vào PCB của ${nm(r)}. Nó vẫn muốn chạy, nên về <b>Sẵn sàng</b> chứ không phải Chờ đợi.`; } }
  if (a === 'io') { if (!r) s.m = 'Chỉ tiến trình đang chạy mới gọi được vào/ra.'; else { r.pc += 4; mv(r, 'wait'); s.m = `${nm(r)} cần dữ liệu từ đĩa. Có đưa CPU nó cũng không làm được gì, nên sang <b>Chờ đợi</b> và nhường bếp.`; } }
  if (a === 'iod') { if (!w) s.m = 'Không ai đang chờ vào/ra.'; else { mv(w, 'ready'); s.m = `Đĩa báo xong. ${nm(w)} quay lại <b>Sẵn sàng</b> và xếp hàng.`; } }
  if (a === 'jump') s.m = '<b>Không có mũi tên này.</b> Vào/ra xong là do thiết bị quyết định, còn ai được dùng CPU là do bộ điều độ quyết định. Cho nhảy thẳng thì nó cướp bếp của người khác.';
  if (a === 'end') { if (!r) s.m = 'Tiến trình phải đang chạy mới gọi được <code>exit()</code>.'; else { mv(r, 'end'); s.p = s.p.filter(p => p.st !== 'end' || p === r); s.m = `${nm(r)} xong. Bộ nhớ, file đang mở và PCB được thu hồi.`; } }
});

/* ---------- 2c. luồng ---------- */
sim('thread', { n: 3 }, s => [`<div class="row"><label for="t-n">Số luồng <output id="t-no">${s.n}</output></label><input id="t-n" type="range" min="1" max="5" value="${s.n}" data-a="n"></div>`,
  `<div style="border:2.5px solid var(--link);border-radius:13px;padding:14px"><div class="mem" style="height:58px">${['Mã lệnh', 'Dữ liệu', 'Heap', 'File đang mở'].map(t => `<div style="flex:1;background:var(--p0);color:#fff">${t}</div>`).join('')}</div><p class="lb" style="margin:4px 0 12px">Dùng chung cho cả tiến trình</p><div style="display:grid;grid-template-columns:repeat(${s.n},minmax(0,1fr));gap:8px">${Array.from({ length: s.n }, (_, i) => `<div class="seg"><div style="background:var(--p1);color:#fff;border:0;padding:9px 3px">Luồng ${i + 1}</div><div style="padding:7px 2px;font-size:14px">Ngăn xếp</div><div style="padding:7px 2px;font-size:14px">Thanh ghi</div><div style="padding:7px 2px;font-size:14px">Con trỏ lệnh</div></div>`).join('')}</div><p class="lb" style="margin:10px 0 0">Riêng từng luồng</p></div>`,
  s.n === 1 ? 'Một luồng: mô hình cổ điển, mỗi lúc làm được một việc. Đang tải file thì giao diện đơ.' : `${s.n} luồng: một luồng chờ mạng thì ${s.n - 1} luồng kia vẫn chạy. Đổi lại, hai luồng cùng sửa một biến trong heap mà không khoá là ra lỗi lúc có lúc không, loại khó tìm nhất.`], (s, a, v) => { s.n = +v; });

/* ---------- 2d. lập lịch CPU ---------- */
const ALG = ['FCFS', 'RR', 'SJF', 'SRTN'];
const cpuRun = (s, a = s.alg) => Algo.cpu(mkP(s.p), a, s.q);
sim('cpu', { pre: 0, p: DE.cpu[0].p.map(x => [...x]), q: 4, alg: 'RR', t: 30, hide: false, g: '' }, s => {
  const R = cpuRun(s), T = R.total; s.t = clamp(s.t, 0, T); const snap = R.snaps.find(x => x.t === s.t) || R.snaps.at(-1), full = s.t >= T;
  const c = `<div class="row chi-lab"><label for="c-pre">Đề</label><select id="c-pre" data-a="pre">${DE.cpu.map((d, i) => `<option value="${i}"${i === s.pre ? ' selected' : ''}>${d.n}</option>`).join('')}${s.pre < 0 ? '<option value="-1" selected>Đề tự nhập</option>' : ''}</select>${btn('hide', 'Tự làm trước', s.hide)}${btn('adv', 'Sửa đề', s.adv)}</div>
  <div class="row">${ALG.map(a => btn('alg', a, a === s.alg, a)).join('')}${s.alg === 'RR' ? `<label for="c-q">q <input id="c-q" type="number" min="1" max="50" value="${s.q}" data-a="q"></label>` : ''}</div>
  ${s.adv ? `<div class="scroll"><table style="max-width:560px"><thead><tr><th>Tiến trình</th><th>Xuất hiện</th><th>Dùng CPU</th><th></th></tr></thead><tbody>${s.p.map((p, i) => `<tr><td><span class="chip" style="background:${col(i)}">P${i + 1}</span></td><td><input id="c-a${i}" aria-label="Thời điểm xuất hiện P${i + 1}" type="number" min="0" max="60" value="${p[0]}" data-a="at" data-i="${i}"></td><td><input id="c-b${i}" aria-label="Thời gian dùng CPU P${i + 1}" type="number" min="1" max="60" value="${p[1]}" data-a="bt" data-i="${i}"></td><td>${s.p.length > 1 ? `<button data-a="del" data-v="${i}" aria-label="Bỏ P${i + 1}">Bỏ</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : `<div class="row de">${s.p.map((p, i) => `<span><span class="chip" style="background:${col(i)}">P${i + 1}</span> đến ${p[0]}, cần ${p[1]}</span>`).join('')}</div>`}
  <div class="row" style="margin-top:12px">${s.adv && s.p.length < 6 ? btn('add', 'Thêm tiến trình') : ''}${s.hide ? '' : playBtn('cpu', 'Chạy từ đầu') + `<label for="c-t" style="flex:1;min-width:200px">t = <output id="c-to">${s.t}</output><input id="c-t" type="range" min="0" max="${T}" value="${s.t}" data-a="t"></label>`}</div>`;
  if (s.hide) return [c, `<p>Vẽ Gantt ${s.alg}${s.alg === 'RR' ? ` với q = ${s.q}` : ''} ra giấy, rồi nhập thời gian chờ trung bình mày tính được.</p><div class="row"><label for="c-g">Kết quả <input id="c-g" type="text" inputmode="decimal" style="width:120px" value="${esc(s.g)}" data-a="g"></label>${btn('chk', 'So đáp án')}${btn('hide', 'Mở lời giải')}</div>`, s.m || ''];
  const pct = x => (x / T * 100) + '%'; let last = 0, g = '';
  const marks = new Set([0]), wpx = Math.max(260, ($('#s-cpu').clientWidth || 700) - 52);
  R.segs.forEach(x => { if (x.s > last && s.t > last) { g += `<div class="idle" style="left:${pct(last)};width:${pct(Math.min(x.s, s.t) - last)}" title="CPU rảnh ${last}–${x.s}"></div>`; marks.add(last); } last = x.e; if (x.s < s.t) { const e = Math.min(x.e, s.t); marks.add(x.s); marks.add(e); g += `<div style="left:${pct(x.s)};width:${pct(e - x.s)};background:${col(x.i)}" title="${x.id}: ${x.s} đến ${e}">${(e - x.s) / T * wpx > 23 ? x.id : ''}</div>`; } });
  let prev = -9; [...marks].sort((a, b) => a - b).forEach((m, i, A) => { const near = (m - prev) / T * wpx < 20; if (!near || i === A.length - 1) { g += `<i style="left:${pct(m)}">${m}</i>`; prev = m; } });
  const all = ALG.map(a => [a, cpuRun(s, a).wt]), mx = Math.max(...all.map(x => x[1]), .01);
  return [c, `<div class="gantt" role="img" aria-label="Sơ đồ Gantt ${s.alg}">${g}</div>
  <div class="row"><span class="lb">Đang dùng CPU: ${snap.run && !full ? `<span class="chip" style="background:${col(+snap.run.slice(1) - 1)}">${snap.run}</span>` : full ? 'đã xong hết' : 'rảnh'}</span><span class="lb">Hàng sẵn sàng: ${snap.ready.length ? snap.ready.map(r => `<span class="chip" style="background:${col(+r.slice(1) - 1)}">${r}</span>`).join('') : 'trống'}</span></div>
  ${full ? `<div class="cols"><div class="scroll"><table><thead><tr><th>Tiến trình</th><th class="r">Kết thúc</th><th class="r">Lưu lại</th><th class="r">Chờ</th></tr></thead><tbody>${R.rows.map(r => `<tr><td>${r.id}</td><td class="r">${r.ft}</td><td class="r">${r.ft} − ${r.at} = ${r.tat}</td><td class="r">${r.tat} − ${r.bt} = <b>${r.wt}</b></td></tr>`).join('')}</tbody></table></div><div><h4 style="margin:6px 0">Thời gian chờ trung bình, cùng một đề</h4><div class="bars">${all.map(([a, w]) => `<div class="${a === s.alg ? 'me' : ''}"><span>${a}${a === 'RR' ? ' q=' + s.q : ''}</span><u style="width:${w / mx * 100}%"></u><span>${num(w)}</span></div>`).join('')}</div></div></div>` : ''}`,
    full ? `${s.alg}: thời gian chờ trung bình = (${R.rows.map(r => r.wt).join(' + ')}) / ${R.rows.length} = <b>${num(R.wt)}</b>. Lưu lại trung bình = ${num(R.tat)}.` : ''];
}, (s, a, v, el) => {
  const end = () => { s.t = 999; s.m = ''; }; if (a !== 'play' && timers.cpu) stop('cpu');
  if (a === 'pre' && +v >= 0) { s.pre = +v; const d = DE.cpu[s.pre]; s.p = d.p.map(x => [...x]); s.q = d.q; s.g = ''; end(); }
  if (a === 'alg') { s.alg = v; s.g = ''; end(); } if (a === 'q') { s.q = clamp(parseInt(v) || 1, 1, 50); end(); }
  if (a === 'at' || a === 'bt') { s.p[+el.dataset.i][a === 'at' ? 0 : 1] = clamp(parseInt(v) || 0, a === 'at' ? 0 : 1, 60); s.pre = -1; end(); }
  if (a === 'add') { s.p.push([s.p.at(-1)[0] + 1, 3]); s.pre = -1; end(); } if (a === 'del') { s.p.splice(+v, 1); s.pre = -1; end(); }
  if (a === 't') s.t = +v; if (a === 'hide') { s.hide = !s.hide; s.m = ''; end(); s.m = ''; } if (a === 'g') s.g = v; if (a === 'adv') s.adv = !s.adv; if (a !== 'chk') s.ok = false;
  if (a === 'chk') { const x = parseFloat(String($('#c-g').value).replace(',', '.')), w = cpuRun(s).wt; s.g = $('#c-g').value; s.ok = Math.abs(x - w) < .011; s.m = Number.isNaN(x) ? 'Nhập một con số trước đã.' : Math.abs(x - w) < .011 ? `Đúng rồi, ${num(w)}. Mở lời giải để so sơ đồ Gantt.` : `Chưa đúng. ${s.alg === 'RR' ? 'Kiểm tra lại thứ tự vào hàng lúc hết lượt: đứa mới đến đứng trước.' : s.alg === 'SRTN' ? 'Mỗi lần có đứa mới đến, so nó với phần CÒN LẠI của đứa đang chạy.' : 'Nhớ trừ cả thời điểm xuất hiện lẫn thời gian dùng CPU.'}`; }
  if (a === 'play') { if (!timers.cpu) s.t = 0; const T = cpuRun(s).total; play('cpu', s => { s.t++; return s.t < T; }, Math.max(140, 6000 / T)); }
});

/* ---------- vẽ đồ thị tài nguyên ---------- */
function graph(pos, procs, edges, hot = [], path = [], w = 520, h = 340, lbl = {}) {
  const pe = new Set(path.slice(1).map((n, i) => path[i] + '>' + n));
  let g = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Sơ đồ phân phối tài nguyên" style="max-width:${w * 1.35}px;margin:auto"><defs><marker id="m1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--mut)"/></marker><marker id="m2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--hot)"/></marker></defs>`;
  edges.forEach(([a, b]) => { const [x, y] = pos[a], [u, v] = pos[b], d = Math.hypot(u - x, v - y), r = 24, q = 26, on = pe.has(a + '>' + b); g += `<line x1="${x + (u - x) * r / d}" y1="${y + (v - y) * r / d}" x2="${u - (u - x) * q / d}" y2="${v - (v - y) * q / d}" stroke="var(--${on ? 'hot' : 'mut'})" stroke-width="${on ? 4 : 2}" marker-end="url(#m${on ? 2 : 1})"/>`; });
  for (const n in pos) { const [x, y] = pos[n], c = procs.includes(n), o = hot.includes(n), i = path.includes(n), f = o ? 'var(--red)' : i ? 'var(--hotbg)' : 'var(--bg)', st = `fill="${f}" stroke="${o || i ? 'var(--hot)' : 'var(--ink)'}" stroke-width="2.5"`; g += c ? `<circle cx="${x}" cy="${y}" r="21" ${st}/>` : `<rect x="${x - 19}" y="${y - 19}" width="38" height="38" rx="3" ${st}/>`; g += `<text x="${x}" y="${y + 6}" text-anchor="middle" style="font-weight:700;font-size:17px${o ? ';fill:#fff' : ''}">${n}</text>`; if (lbl[n]) g += `<text x="${x}" y="${y + (y < h / 2 ? -30 : 42)}" text-anchor="middle">${lbl[n]}</text>`; }
  return `<div class="scroll">${g}</svg></div>`;
}

/* ---------- 3a. Coffman ---------- */
const CF = [
  ['Không phá gì', [['', 'Máy quét (S) và máy ghi CD (D) đều rảnh.'], ['S>A', 'A được cấp máy quét.'], ['S>A D>B', 'B được cấp máy ghi CD.'], ['S>A D>B A>D', 'A xin máy ghi CD. B đang giữ, A phải chờ.'], ['S>A D>B A>D B>S', 'B xin máy quét. A đang giữ, B phải chờ. <b>Vòng khép lại: bế tắc.</b>', 1]]],
  ['Phá loại trừ tương hỗ', [['', 'Không cho ai chạm trực tiếp vào thiết bị. Mọi người ghi yêu cầu vào thư mục chờ (spooling), một tiến trình duy nhất phục vụ lần lượt.'], ['', 'A gửi việc vào hàng chờ rồi đi làm việc khác. B cũng vậy.'], ['', 'Không ai <i>giữ</i> máy nên không ai phải chờ ai. Máy in dùng cách này. Hạn chế: không phải tài nguyên nào cũng spool được.']]],
  ['Phá giữ và chờ', [['', 'Luật mới: phải xin <b>đủ mọi thứ một lượt</b>, thiếu một món thì không được cầm món nào.'], ['S>A D>A', 'A xin cả hai và được cấp cả hai.'], ['S>A D>A B>D', 'B xin cả hai, chưa đủ nên chờ <b>tay không</b>. A không phải chờ ai.'], ['S>B D>B', 'A xong, trả hết. Tới lượt B. Cái giá: B phải chờ dù ban đầu máy CD rảnh.']]],
  ['Phá không giải phóng', [['S>A D>B A>D B>S', 'Đang kẹt như kịch bản gốc.', 1], ['S>A D>A B>S', 'Hệ điều hành <b>lấy lại</b> D từ B, giao cho A. Chỉ ổn nếu D cất trạng thái được như RAM; máy đang ghi dở đĩa thì hỏng đĩa.'], ['S>B D>B', 'A xong, B được cấp lại cả hai.']]],
  ['Phá vòng tròn', [['', 'Đánh số tài nguyên: S = 1, D = 2. Luật: chỉ được xin theo thứ tự <b>tăng dần</b>.'], ['S>A', 'A xin S trước, được cấp.'], ['S>A B>S', 'B muốn D nhưng cũng cần S, nên phải xin S trước. S bận, B chờ mà <b>chưa giữ gì</b>.'], ['S>A D>A B>S', 'A xin D: rảnh, có ngay. Không thể thành vòng.'], ['S>B D>B', 'A xong, B chạy nốt. Cách này dùng nhiều nhất khi viết code đa luồng.']]]
];
const ed = t => t ? t.split(' ').map(x => x.split('>')) : [];
sim('coff', { k: 0, i: 4 }, s => { const st = CF[s.k][1], x = st[s.i], E = ed(x[0]); return [`<div class="row">${CF.map((c, i) => btn('k', c[0], i === s.k, i)).join('')}</div><div class="row">${btn('p', 'Lùi')}<button class="go" data-a="n">${s.i < st.length - 1 ? 'Bước tiếp' : 'Xem lại từ đầu'}</button><span class="lb">Bước ${s.i + 1} / ${st.length}</span></div>`, graph({ A: [110, 60], S: [330, 60], B: [330, 200], D: [110, 200] }, ['A', 'B'], E, x[2] ? ['A', 'B', 'S', 'D'] : [], x[2] ? ['A', 'D', 'B', 'S', 'A'] : [], 440, 262, { A: 'tiến trình A', B: 'tiến trình B', S: 'máy quét', D: 'máy ghi CD' }), x[1]]; },
  (s, a, v) => { if (a === 'k') { s.k = +v; s.i = 0; } const L = CF[s.k][1].length; if (a === 'n') s.i = (s.i + 1) % L; if (a === 'p') s.i = Math.max(0, s.i - 1); });

/* ---------- 3b. vòng kín ---------- */
const RG = [
  { n: '7 tiến trình (slide 16)', P: 'ABCDEFG', o: 'RABCSDTEFUVWG', e: 'R>A A>S B>T C>S U>D D>S D>T T>E E>V W>F F>S V>G G>U', pos: { R: [50, 44], A: [150, 44], B: [350, 44], C: [50, 130], S: [150, 130], D: [250, 130], T: [350, 130], E: [450, 130], F: [150, 215], U: [250, 215], V: [450, 215], W: [150, 300], G: [250, 300] } },
  { n: '4 tiến trình (slide 19)', P: 'ABCD', o: 'XABTYCZD', e: 'X>A A>Y B>X B>T Y>C C>Z C>T Z>D D>Y', pos: { X: [60, 60], A: [180, 60], Y: [300, 60], C: [440, 60], B: [60, 210], T: [180, 210], D: [300, 210], Z: [440, 210] } },
  { n: 'A, B, C xin vòng (slide 12)', P: 'ABC', o: 'ABCRST', e: 'R>A S>B T>C A>S B>T C>R', pos: { A: [90, 60], B: [250, 60], C: [410, 60], R: [90, 220], S: [250, 220], T: [410, 220] } },
  { n: 'Treo B lại (slide 13)', P: 'ABC', o: 'ABCRST', e: 'R>A S>A T>C C>R', pos: { A: [90, 60], B: [250, 60], C: [410, 60], R: [90, 220], S: [250, 220], T: [410, 220] } }
];
const rg = s => { const d = RG[s.k], P = d.P.split(''), E = ed(d.e).filter(([a, b]) => !s.kill.includes(a) && !s.kill.includes(b)), N = d.o.split('').filter(n => !s.kill.includes(n)); return { d, P: P.filter(p => !s.kill.includes(p)), E, N, C: Algo.cycle(N, E, N) }; };
sim('rag', { k: 0, i: 0, kill: [] }, s => {
  const { d, P, E, C } = rg(s), T = C.trace; s.i = clamp(s.i, 0, T.length - 1); const x = T[s.i], end = s.i === T.length - 1; s.fin = end && !!C.found; const pos = Object.fromEntries(Object.entries(d.pos).filter(([n]) => !s.kill.includes(n)));
  const stuck = Algo.stuck(P, E), inC = P.filter(p => C.found?.includes(p)), near = stuck.filter(p => !inC.includes(p));
  let m = x.msg; if (end) m += C.found ? ` <br>Bế tắc: <b>${inC.join(', ')}</b>.${near.length ? ` Không thuộc vòng nhưng chờ lây: <b>${near.join(', ')}</b>.` : ''}${P.filter(p => !stuck.includes(p)).length ? ` Chạy xong được: ${P.filter(p => !stuck.includes(p)).join(', ')}.` : ''}` : ' <br><b>Đã thử mọi nút, không có vòng kín: hệ thống không bế tắc.</b>';
  return [`<div class="row chi-lab"><label for="r-k">Đề</label><select id="r-k" data-a="k">${RG.map((r, i) => `<option value="${i}"${i === s.k ? ' selected' : ''}>${r.n}</option>`).join('')}</select></div><div class="row">${btn('p', 'Lùi')}<button class="go" data-a="n">Bước tiếp</button>${btn('end', 'Tới kết quả')}<span class="lb">Bước ${s.i + 1} / ${T.length}</span></div>${end && C.found ? `<div class="row"><span class="lb">Gỡ kẹt:</span>${inC.map(p => btn('kill', 'Huỷ ' + p, undefined, p)).join('')}</div>` : ''}${s.kill.length ? `<div class="row"><span class="lb">Đã huỷ ${s.kill.join(', ')}</span>${btn('k', 'Khôi phục', undefined, s.k)}</div>` : ''}`,
    graph(pos, P, E, end && C.found ? C.found : [], x.L, 500, s.k ? 270 : 340) + `<p class="lb" style="margin:8px 0 0">L = <code>[${x.L.join(', ')}]</code></p>`, m];
}, (s, a, v) => { if (a === 'k') { s.k = +v; s.i = 0; s.kill = []; } if (a === 'n') s.i++; if (a === 'p') s.i--; if (a === 'end') s.i = 999; if (a === 'kill') { s.kill.push(v); s.i = 999; } });

/* ---------- 3c. triết gia ---------- */
const ph0 = k => ({ k, t: 0, dead: false, ch: [-1, -1, -1, -1, -1], ph: [0, 1, 2, 3, 4].map(() => ({ st: 0, t: 1, eat: 0 })) });
const phOrd = (k, i) => { const l = i, r = (i + 1) % 5; return k === 1 ? [Math.min(l, r), Math.max(l, r)] : [l, r]; };
const phStep = s => {
  s.t++; for (const [i, p] of s.ph.entries()) {
    const [a, b] = phOrd(s.k, i);
    if (p.st === 0) { if (--p.t <= 0) p.st = 1; }
    else if (p.st === 1) { const seated = s.ph.filter(x => x.st >= 2).length; if (s.ch[a] < 0 && !(s.k === 2 && seated >= 4)) { s.ch[a] = i; p.st = 2; } }
    else if (p.st === 2) { if (s.ch[b] < 0) { s.ch[b] = i; p.st = 3; p.t = 2; } }
    else if (--p.t <= 0) { s.ch[a] = s.ch[b] = -1; p.st = 0; p.t = 2; p.eat++; }
  }
  s.dead = s.ph.every(p => p.st === 2); return !s.dead && s.t < 80;
};
sim('phil', ph0(0), s => {
  let g = `<svg viewBox="0 0 420 330" role="img" aria-label="Năm triết gia quanh bàn tròn" style="max-width:520px;margin:auto"><circle cx="210" cy="165" r="92" fill="#c98b4a"/><circle cx="210" cy="165" r="92" fill="none" stroke="#8d5a27" stroke-width="7"/>`; const A = i => -Math.PI / 2 + i * 2 * Math.PI / 5;
  s.ph.forEach((p, i) => { const a = A(i), x = 210 + 128 * Math.cos(a), y = 165 + 128 * Math.sin(a), bx = 210 + 58 * Math.cos(a), by = 165 + 58 * Math.sin(a); g += `<circle cx="${bx}" cy="${by}" r="19" fill="#fff" stroke="#12479e" stroke-width="3"/>${p.st === 3 ? `<circle cx="${bx}" cy="${by}" r="12" fill="#e3a51d"/>` : ''}<circle cx="${x}" cy="${y}" r="27" fill="${p.st === 3 ? 'var(--p0)' : p.st === 2 ? 'var(--red)' : 'var(--bg)'}" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" style="font-weight:700;font-size:17px${p.st >= 2 ? ';fill:#fff' : ''}">${i + 1}</text>`; });
  s.ch.forEach((o, c) => { let a = A(c) - Math.PI / 5, r1 = 46, r2 = 82; if (o >= 0) { const ho = A(o); a = ho + (c === o ? -1 : 1) * .24; r1 = 66; r2 = 104; } g += `<line x1="${210 + r1 * Math.cos(a)}" y1="${165 + r1 * Math.sin(a)}" x2="${210 + r2 * Math.cos(a)}" y2="${165 + r2 * Math.sin(a)}" stroke="${o >= 0 ? '#fff' : '#3d2410'}" stroke-width="6" stroke-linecap="round"/><line x1="${210 + r1 * Math.cos(a)}" y1="${165 + r1 * Math.sin(a)}" x2="${210 + r2 * Math.cos(a)}" y2="${165 + r2 * Math.sin(a)}" stroke="#d92d1c" stroke-width="3" stroke-linecap="round"/>`; });
  const eat = s.ph.reduce((n, p) => n + p.eat, 0);
  return [`<div class="row">${['Ai cũng nhấc trái trước', 'Nhấc đũa số nhỏ trước', 'Chỉ bốn người được cầm đũa'].map((t, i) => btn('k', t, i === s.k, i)).join('')}</div><div class="row">${playBtn('phil', 'Dọn cơm')}${btn('n', 'Một nhịp')}${btn('r', 'Làm lại')}<span class="lb">Nhịp ${s.t}, đã ăn ${eat} bát</span></div>`,
    `<div class="key"><span><i style="background:var(--bg);border:1.5px solid var(--ink)"></i>đang nghĩ hoặc đói</span><span><i style="background:var(--red)"></i>cầm một đũa, chờ đũa kia</span><span><i style="background:var(--p0)"></i>đang ăn</span></div>${g}</svg>`,
    s.dead ? '<b>Bế tắc.</b> Cả năm cùng cầm đũa trái và cùng chờ đũa phải. Đổi luật rồi chạy lại.' : s.t ? '' : ['Trong code thật chuyện này không xảy ra mỗi lần chạy, mà chỉ thỉnh thoảng, khi các luồng tình cờ xen kẽ đúng nhịp. Vì vậy test qua không có nghĩa là hết bế tắc.', 'Bốn người nhấc đũa bên này trước, người thứ năm nhấc bên kia trước. Phá điều kiện chờ vòng tròn.', 'Dùng một semaphore khởi tạo bằng 4. Năm chiếc đũa cho bốn người thì luôn có ít nhất một người đủ đôi.'][s.k]];
}, (s, a, v) => { const re = k => { if (timers.phil) stop('phil'); Object.assign(s, ph0(k)); }; if (a === 'k') re(+v); if (a === 'r') re(s.k); if (a === 'n' && !s.dead) phStep(s); if (a === 'play') { if (s.dead || s.t >= 80) Object.assign(s, ph0(s.k)); play('phil', phStep, 520); } });

/* ---------- 4a. chương cố định, động ---------- */
sim('fix', { z: 160 }, s => { const P = [150, 200, 300, 500], k = P.findIndex(x => x >= s.z); return [`<div class="row"><label for="f-z">Tiến trình cần <output id="f-zo">${s.z}</output> MB</label><input id="f-z" type="range" min="10" max="540" step="10" value="${s.z}" data-a="z"></div>`,
  `<div class="mem" style="height:76px">${P.map((x, i) => `<div style="flex:${x};border:2px solid var(--${i === k ? 'hot' : 'line'});background:var(--bg);position:relative;padding:0">${i === k ? `<div style="position:absolute;inset:0 auto 0 0;width:${s.z / x * 100}%;background:var(--p0)"></div>` : ''}<span style="position:relative${i === k && s.z / x > .5 ? ';color:#fff' : ''}">${x} MB</span></div>`).join('')}</div>`,
  k < 0 ? 'Lớn hơn mọi chương: <b>không nạp được</b>, dù tổng RAM là 1150 MB.' : `Vào chương ${P[k]} MB, bỏ phí <b>${P[k] - s.z} MB</b> bên trong chương. Không ai khác được dùng phần này: đó là phân mảnh trong.`]; }, (s, a, v) => { s.z = +v; });
const fit0 = () => ({ how: 'best', z: 6, n: 1, m: '', L: [['', 3], ['X', 4], ['', 8], ['Y', 3], ['', 7], ['Z', 5], ['', 10]].map(([n, z]) => ({ n, z })) });
const FH = { first: 'First fit', best: 'Best fit', worst: 'Worst fit' };
sim('fit', fit0(), s => {
  const H = s.L.map((x, i) => ({ i, size: x.z, f: !x.n })).filter(x => x.f), k = Algo.fit(H, s.z, s.how), tot = H.reduce((a, b) => a + b.size, 0), big = Math.max(0, ...H.map(h => h.size));
  return [`<div class="row">${Object.keys(FH).map(h => btn('how', FH[h], h === s.how, h)).join('')}</div><div class="row"><label for="i-z">Xin <output id="i-zo">${s.z}</output> MB</label><input id="i-z" type="range" min="1" max="14" value="${s.z}" data-a="z"></div><div class="row"><button class="go" data-a="go">Cấp phát</button>${btn('pack', 'Dồn bộ nhớ')}${btn('r', 'Làm lại')}</div>`,
    `<div class="mem">${s.L.map((x, i) => x.n ? `<button class="us" style="flex:${x.z};background:${col(x.n.charCodeAt(0) % 5)}" data-a="free" data-v="${i}" title="Kết thúc ${x.n}" aria-label="Kết thúc tiến trình ${x.n}, ${x.z} MB">${x.n}<br>${x.z}</button>` : `<div class="fr${i === k ? ' pick' : ''}" style="flex:${x.z}">${x.z}</div>`).join('')}</div><p class="lb" style="margin:0">Trống tổng cộng ${tot} MB, vùng lớn nhất ${big} MB</p>`,
    s.m || (k === null ? (tot >= s.z ? `Trống ${tot} MB mà không vùng nào đủ ${s.z} MB: <b>phân mảnh ngoài</b>. Thử dồn bộ nhớ.` : 'Hết chỗ thật, không phải do vụn.') : `${FH[s.how]} chọn vùng <b>${s.L[k].z} MB</b> (viền đỏ), cấp xong còn dư ${s.L[k].z - s.z} MB.`)];
}, (s, a, v) => {
  const merge = () => { s.L = s.L.reduce((r, x) => { const p = r.at(-1); if (p && !p.n && !x.n) p.z += x.z; else r.push({ ...x }); return r; }, []); };
  s.m = ''; if (a === 'how') s.how = v; if (a === 'z') s.z = +v; if (a === 'r') Object.assign(s, fit0(), { how: s.how });
  if (a === 'go') { const k = Algo.fit(s.L.map((x, i) => ({ i, size: x.z, f: !x.n })).filter(x => x.f), s.z, s.how); if (k !== null) { const n = String.fromCharCode(64 + (s.n++ - 1) % 20 + 1), left = s.L[k].z - s.z; s.L.splice(k, 1, { n, z: s.z }, ...(left ? [{ n: '', z: left }] : [])); s.m = left && left < 3 ? `Đã cấp cho ${n}. Mẩu thừa ${left} MB nhỏ quá, khó ai dùng tới: phân mảnh ngoài đang hình thành.` : `Đã cấp cho ${n}.`; } }
  if (a === 'free') { const n = s.L[+v].n; s.L[+v] = { n: '', z: s.L[+v].z }; merge(); s.m = `${n} kết thúc. Vùng trống liền kề được gộp lại.`; }
  if (a === 'pack') { const f = s.L.filter(x => !x.n).reduce((q, x) => q + x.z, 0); s.L = s.L.filter(x => x.n); if (f) s.L.push({ n: '', z: f }); s.m = `Dời mọi tiến trình về một đầu, còn một vùng trống ${f} MB liền nhau. Cái giá: phải chép lại cả đống dữ liệu và cập nhật thanh ghi cơ sở.`; }
});

/* ---------- 4b. phân trang ---------- */
const PG = [{ n: 'Slide 35: trang 4 ngăn', z: 4, t: [1, 3, 4, 6], a: 6 }, { n: 'Slide 39: trang 512 B, ngăn 2 B', z: 256, t: [2, 6, 7, 9], a: 381 }, { n: 'Tiến trình D, slide 32', z: 8, t: [3, 4, 8, 9], a: 17 }];
const bin = (x, n) => x.toString(2).padStart(n, '0');
sim('page', { k: 0, z: 4, t: [1, 3, 4, 6], a: 6 }, s => {
  const r = Algo.page(s.a, s.z, s.t), nb = Math.log2(s.z), over = s.a >= s.z * s.t.length;
  const c = `<div class="row chi-lab">${PG.map((p, i) => btn('k', p.n, i === s.k, i)).join('')}</div><div class="row"><label for="p-a">Địa chỉ logic <input id="p-a" type="number" min="0" max="${s.z * 4 - 1}" value="${s.a}" data-a="a"></label><label for="p-z" class="chi-lab">Số ngăn một trang <select id="p-z" data-a="z">${[4, 8, 16, 64, 256, 512, 1024].map(z => `<option${z === s.z ? ' selected' : ''}>${z}</option>`).join('')}</select></label></div>`;
  if (over) return [c, '', `Tiến trình chỉ có ${s.t.length} trang × ${s.z} ngăn, địa chỉ lớn nhất là ${s.z * s.t.length - 1}. Vượt quá thì MMU chặn lại.`];
  const mf = Math.max(9, ...s.t);
  return [c, `<div class="flow"><div><h4>1. Tách địa chỉ ${s.a}</h4><div class="bits">${bin(r.p, 2).split('').map(b => `<b class="bp">${b}</b>`).join('')}</div> <div class="bits">${bin(r.o, nb).split('').map(b => `<b class="bo" style="padding-inline:${nb > 6 ? 5 : 8}px">${b}</b>`).join('')}</div><p style="margin:9px 0 0"><b style="color:var(--p1)">Trang p = ${r.p}</b><br><b style="color:var(--p0)">Độ dịch o = ${r.o}</b><br>vì ${s.a} = ${r.p} × ${s.z} + ${r.o}</p></div>
  <div><h4>2. Tra bảng trang</h4><table class="pt"><thead><tr><th>Trang</th><th>Khung</th></tr></thead><tbody>${s.t.map((f, i) => `<tr class="${i === r.p ? 'on' : ''}"><td>${i}</td><td>${f}</td></tr>`).join('')}</tbody></table></div>
  <div><h4>3. Địa chỉ vật lý</h4><div class="big">${r.pa}</div><p style="margin:8px 0 0">= ${r.f} × ${s.z} + ${r.o}<br><code>${bin(r.f, 4)}</code> <code>${bin(r.o, nb)}</code></p></div></div>
  <div class="mem" style="margin-top:16px;height:54px">${Array.from({ length: mf + 1 }, (_, f) => { const p = s.t.indexOf(f), on = f === r.f; return `<div style="flex:1;border:2px solid var(--${on ? 'hot' : 'line'});background:${p >= 0 ? (on ? 'var(--p1)' : 'var(--cobg)') : 'var(--bg)'};color:${on ? '#fff' : 'var(--ink)'}">${f}${p >= 0 ? `<span style="font-size:13px;font-weight:500">tr.${p}</span>` : ''}</div>`; }).join('')}</div><p class="lb" style="margin:0">RAM chia theo khung. Bốn trang nằm rải rác, không cần liền nhau.</p>`,
    `Để ý phần xanh (độ dịch) giữ nguyên: phần cứng chỉ thay số trang bằng số khung rồi ghép lại, nên nhanh.`];
}, (s, a, v) => { if (a === 'k') { const p = PG[+v]; Object.assign(s, { k: +v, z: p.z, t: [...p.t], a: p.a }); } if (a === 'a') s.a = Math.max(0, parseInt(v) || 0); if (a === 'z') { s.z = +v; s.k = -1; } });

const SG = [[219, 600], [2300, 14], [90, 100], [1327, 580], [1952, 96]];
sim('seg', { s: 2, o: 500 }, s => { const [b, l] = SG[s.s], ok = s.o < l; return [`<div class="row">${[[0, 430], [1, 10], [2, 500]].map(x => btn('q', `(${x[0]}, ${x[1]})`, x[0] === s.s && x[1] === s.o, x.join())).join('')}<label for="g-s">Đoạn <select id="g-s" data-a="s">${SG.map((_, i) => `<option${i === s.s ? ' selected' : ''}>${i}</option>`).join('')}</select></label><label for="g-o">Độ dịch <input id="g-o" type="number" min="0" value="${s.o}" data-a="o"></label></div>`,
  `<table style="max-width:460px"><thead><tr><th>Đoạn</th><th class="r">Vị trí cơ sở</th><th class="r">Độ dài</th></tr></thead><tbody class="pt">${SG.map((x, i) => `<tr class="${i === s.s ? 'on' : ''}"><td>${i}</td><td class="r">${x[0]}</td><td class="r">${x[1]}</td></tr>`).join('')}</tbody></table>`,
  ok ? `${s.o} &lt; ${l} nên hợp lệ. Địa chỉ vật lý = ${b} + ${s.o} = <b>${b + s.o}</b>.` : `${s.o} ≥ ${l}: <b>lỗi truy cập</b>. Nếu cứ cộng bừa ra ${b + s.o} thì đang đọc trộm vùng của đoạn khác.`]; }, (s, a, v) => { if (a === 'q') [s.s, s.o] = v.split(',').map(Number); if (a === 's') s.s = +v; if (a === 'o') s.o = Math.max(0, parseInt(v) || 0); });

/* ---------- 4c. thay trang ---------- */
const RF = [['Chuỗi mẫu kinh điển', '7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1', 3], ['Belady, 3 khung', '1 2 3 4 1 2 5 1 2 3 4 5', 3], ['Belady, 4 khung', '1 2 3 4 1 2 5 1 2 3 4 5', 4]];
const refs = t => (t.match(/\d+/g) || []).slice(0, 40).map(Number);
sim('rep', { ref: RF[0][1], n: 3, alg: 'LRU', i: 99 }, s => {
  const R = refs(s.ref); if (!R.length) return [`<div class="row"><label for="u-r">Chuỗi truy xuất <input id="u-r" type="text" value="${esc(s.ref)}" data-a="ref"></label></div>`, '', 'Nhập vài số trang, cách nhau bằng dấu cách.'];
  const G = Algo.pages(R, s.n, s.alg); s.i = clamp(s.i, 0, R.length - 1); s.out = G.steps[s.i].out; const x = G.steps[s.i], all = ['FIFO', 'LRU', 'OPT'].map(a => [a, Algo.pages(R, s.n, a).faults]);
  const why = { FIFO: 'vào RAM sớm nhất', LRU: 'lâu nhất chưa được đụng tới', OPT: 'lâu nữa mới cần (hoặc không cần nữa)' }[s.alg];
  return [`<div class="row chi-lab">${RF.map((r, i) => btn('pre', r[0], r[1] === s.ref && r[2] === s.n, i)).join('')}${btn('adv', 'Sửa đề', s.adv)}</div>${s.adv ? `<div class="row"><label for="u-r" style="flex:1 1 300px">Chuỗi <input id="u-r" type="text" style="flex:1" value="${esc(s.ref)}" data-a="ref"></label><label for="u-n">Số khung <input id="u-n" type="number" min="1" max="7" value="${s.n}" data-a="n"></label></div>` : ''}<div class="row">${['FIFO', 'LRU', 'OPT'].map(a => btn('alg', a, a === s.alg, a)).join('')}${btn('p', 'Lùi')}<button class="go" data-a="nx">${s.i < R.length - 1 ? 'Bước tiếp' : 'Đi lại từ đầu'}</button></div>`,
    `<div class="scroll"><table class="rep"><tbody><tr><th>Cần trang</th>${R.map((p, i) => `<th${i === s.i ? ' style="color:var(--hot)"' : ''}>${p}</th>`).join('')}</tr>${Array.from({ length: s.n }, (_, k) => `<tr><th>Khung ${k}</th>${G.steps.map((t, i) => `<td class="${i > s.i ? 'off' : t.k === k ? (t.hit ? 'h' : 'f') : t.fr[k] === null ? 'e' : ''}">${i > s.i ? '' : t.fr[k] ?? ''}</td>`).join('')}</tr>`).join('')}<tr><th>Lỗi trang</th>${G.steps.map((t, i) => `<th>${i > s.i ? '' : t.hit ? '·' : 'F'}</th>`).join('')}</tr></tbody></table></div><h4 style="margin:14px 0 0">Tổng số lỗi trang</h4><div class="bars" style="max-width:560px">${all.map(([a, f]) => `<div class="${a === s.alg ? 'me' : ''}"><span>${a}</span><u style="width:${f / R.length * 100}%"></u><span>${f} / ${R.length}</span></div>`).join('')}</div>`,
    x.hit ? `Trang ${x.p} đã ở khung ${x.k}: truy cập bình thường.` : x.out === null ? `Trang ${x.p} chưa có trong RAM: lỗi trang, còn khung trống nên nạp vào khung ${x.k}.` : `Trang ${x.p} chưa có: lỗi trang. ${s.alg} đuổi trang <b>${x.out}</b> vì nó ${why}.`];
}, (s, a, v) => { const N = refs(s.ref).length; if (a === 'adv') s.adv = !s.adv; if (a === 'pre') { s.ref = RF[+v][1]; s.n = RF[+v][2]; s.i = 99; if (+v) s.alg = 'FIFO'; } if (a === 'ref') { s.ref = v; s.i = 99; } if (a === 'n') { s.n = clamp(parseInt(v) || 1, 1, 7); s.i = 99; } if (a === 'alg') s.alg = v; if (a === 'p') s.i = Math.max(0, s.i - 1); if (a === 'nx') s.i = s.i >= N - 1 ? 0 : s.i + 1; });

/* ---------- 5a. ba cách vào ra ---------- */
sim('io', { n: 8 }, s => {
  const D = 10, K = 2, n = s.n, M = [['Theo chương trình', [['k', K], ['w', n * D]], 0], ['Bằng ngắt', [['k', K], ...Array.from({ length: n }, () => [['f', D], ['k', K]]).flat()], n], ['DMA', [['k', K], ['f', n * D], ['k', K]], 1]], T = Math.max(...M.map(m => m[1].reduce((a, b) => a + b[1], 0)));
  return [`<div class="row"><label for="o-n">In <output id="o-no">${n}</output> ký tự</label><input id="o-n" type="range" min="1" max="24" value="${n}" data-a="n"></div>`,
    `<div class="key"><span><i style="background:var(--hot)"></i>vòng lặp hỏi “xong chưa”</span><span><i style="background:var(--p0)"></i>CPU thật sự phục vụ vào/ra</span><span><i style="background:var(--line)"></i>rảnh, chạy tiến trình khác</span></div>${M.map(([t, g, i]) => { const tot = g.reduce((a, b) => a + b[1], 0), f = g.filter(x => x[0] === 'f').reduce((a, b) => a + b[1], 0); return `<div class="tl"><b>${t}</b>: ${i} lần ngắt, ${Math.round(f / tot * 100)}% thời gian CPU dành được cho việc khác<div class="bar" style="width:${tot / T * 100}%">${g.map(x => `<span class="${x[0]}" style="flex:${x[1]}"></span>`).join('')}</div></div>`; }).join('')}`,
    n < 3 ? 'Ít dữ liệu thì ba cách gần như nhau, dùng DMA còn lỗ công cài đặt. Vì vậy bàn phím vẫn dùng ngắt.' : 'Càng nhiều ký tự, vào/ra bằng ngắt càng vụn vì mỗi ký tự phải chuyển ngữ cảnh một lần. DMA gom lại còn một.'];
}, (s, a, v) => { s.n = +v; });

/* ---------- 5b. DMA ---------- */
const DMA = (() => { const L = [['cpu', 'dma', '1. CPU ghi địa chỉ, số byte, lệnh vào thanh ghi của DMA controller, và bảo bộ điều khiển đĩa đọc dữ liệu vào bộ đệm. Xong, CPU đi làm việc khác.', 3]]; for (let c = 3; c > 0; c--) L.push(['dma', 'dsk', '2. DMA controller xin bộ điều khiển đĩa chuyển một đơn vị dữ liệu.', c], ['dsk', 'ram', '3. Dữ liệu đi thẳng từ bộ đệm của bộ điều khiển đĩa vào RAM, <b>không qua CPU</b>.', c], ['dsk', 'dma', `4. Bộ điều khiển đĩa báo ACK. DMA tăng địa chỉ, giảm Count còn <b>${c - 1}</b>.${c > 1 ? ' Chưa về 0, quay lại bước 2.' : ''}`, c - 1]); L.push(['dma', 'cpu', 'Count = 0. DMA controller gửi <b>một ngắt duy nhất</b> báo CPU: xong cả khối.', 0]); return L; })();
sim('dma', { i: 0 }, s => {
  const [f, t, m, c] = DMA[s.i], X = { cpu: [80, 'CPU'], dma: [270, 'DMA controller'], dsk: [460, 'Điều khiển đĩa'], ram: [640, 'RAM'] }, done = DMA.slice(0, s.i + 1).filter(x => x[1] === 'ram').length, a = X[f][0], b = X[t][0], y = 172;
  return [`<div class="row">${btn('p', 'Lùi')}<button class="go" data-a="n">${s.i < DMA.length - 1 ? 'Bước tiếp' : 'Xem lại từ đầu'}</button><span class="lb">Bước ${s.i + 1} / ${DMA.length}</span></div>`,
    `<div class="scroll"><svg viewBox="0 0 720 215" style="min-width:560px" role="img" aria-label="Sơ đồ DMA"><defs><marker id="md" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--hot)"/></marker></defs>${Object.entries(X).map(([k, [x, n]]) => `<rect x="${x - 72}" y="20" width="144" height="112" rx="9" fill="${k === f || k === t ? 'var(--hotbg)' : 'var(--bg)'}" stroke="var(--${k === f || k === t ? 'hot' : 'line'})" stroke-width="2.5"/><text x="${x}" y="46" text-anchor="middle" style="font-weight:600">${n}</text>`).join('')}<text x="80" y="86" text-anchor="middle">${s.i === 0 ? 'cài đặt DMA' : s.i === DMA.length - 1 ? 'xử lý ngắt' : 'chạy việc khác'}</text><text x="270" y="78" text-anchor="middle">Địa chỉ: ${5000 + (3 - c)}</text><text x="270" y="106" text-anchor="middle">Count: ${c}</text><text x="460" y="82" text-anchor="middle">bộ đệm</text>${[0, 1, 2].map(i => `<rect x="${425 + i * 25}" y="94" width="21" height="21" rx="3" fill="${i < done ? 'none' : 'var(--p0)'}" stroke="var(--p0)" stroke-width="2"/><rect x="${605 + i * 25}" y="80" width="21" height="21" rx="3" fill="${i < done ? 'var(--p0)' : 'none'}" stroke="var(--p0)" stroke-width="2"/>`).join('')}<path d="M${a} 134V${y}H${b}V137" fill="none" stroke="var(--hot)" stroke-width="4" marker-end="url(#md)"/><text x="${(a + b) / 2}" y="${y + 26}" text-anchor="middle" style="font-weight:600">${['', 'yêu cầu chuyển', 'dữ liệu', 'ACK'][s.i === 0 || s.i === DMA.length - 1 ? 0 : (s.i - 1) % 3 + 1] || (s.i ? 'ngắt' : 'lập trình DMA')}</text></svg></div>`, m];
}, (s, a) => { if (a === 'n') s.i = (s.i + 1) % DMA.length; if (a === 'p') s.i = Math.max(0, s.i - 1); });

sim('txt', { r: 1, c: 4 }, s => { const b = ((s.r - 1) * 80 + s.c - 1) * 2; return [`<div class="row"><label for="x-r">Dòng <input id="x-r" type="number" min="1" max="25" value="${s.r}" data-a="r"></label><label for="x-c">Cột <input id="x-c" type="number" min="1" max="80" value="${s.c}" data-a="c"></label>${btn('q', 'Ô cuối (25, 80)', undefined, '25,80')}</div>`, `<div style="aspect-ratio:80/33;max-width:560px;background:#14161c;border-radius:9px;position:relative"><div style="position:absolute;width:max(1.25%,9px);height:max(4%,12px);background:var(--wall);left:${(s.c - 1) * 1.25}%;top:${(s.r - 1) * 4}%"></div></div>`, `Byte đầu = ((${s.r} − 1) × 80 + (${s.c} − 1)) × 2 = <b>${b}</b>. Ô này dùng byte <b>${b}</b> (mã ASCII) và <b>${b + 1}</b> (màu).`]; }, (s, a, v) => { if (a === 'r') s.r = clamp(parseInt(v) || 1, 1, 25); if (a === 'c') s.c = clamp(parseInt(v) || 1, 1, 80); if (a === 'q') [s.r, s.c] = v.split(',').map(Number); });

/* ---------- 5c. đĩa ---------- */
const DA = [['FCFS', 'FCFS'], ['SSF', 'SSF'], ['UP', 'Thang máy UP'], ['DOWN', 'Thang máy DOWN'], ['SCAN', 'SCAN'], ['C-SCAN', 'C-SCAN']];
const dk = (s, a = s.alg, tie = s.tie) => Algo.disk(refs(s.r), s.h, a === 'UP' || a === 'DOWN' ? 'LOOK' : a, { dir: a === 'DOWN' ? 'down' : 'up', max: s.max, tie });
const dload = i => ({ k: i, h: DE.disk[i].h, r: DE.disk[i].r.join(' '), ms: DE.disk[i].ms, max: 49 });
sim('disk', { ...dload(0), alg: 'UP', tie: 'first', i: 99 }, s => {
  const D = dk(s), n = D.path.length - 1; s.i = clamp(s.i, 0, n); s.tot = s.i === n ? D.total : 0; const P = D.path.slice(0, s.i + 1), cur = P.at(-1), full = s.i === n, bw = ($('#s-disk').clientWidth || 700) - 50, doi = bw > 600, W = Math.round(clamp(doi ? bw * .64 : bw, 270, 700)), X = c => 16 + c / s.max * (W - 50), step = Math.min(34, 270 / Math.max(n, 1)), H = 58 + n * step + 22;
  let trav = 0; for (let i = 1; i < P.length; i++) trav += Math.abs(P[i] - P[i - 1]);
  const R = c => 92 - c / s.max * 62, px = 260, py = 200, cd = Math.hypot(110 - px, 110 - py), be = Math.acos(clamp((cd * cd + 150 * 150 - R(cur) ** 2) / (2 * cd * 150), -1, 1)), an = Math.atan2(110 - py, 110 - px) + be, hx = px + 150 * Math.cos(an), hy = py + 150 * Math.sin(an);
  const tick = s.max <= 60 ? 10 : Math.ceil(s.max / 60) * 10;
  const chart = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Đường đi đầu đọc: ${P.join(', ')}">${Array.from({ length: Math.floor(s.max / tick) + 1 }, (_, i) => i * tick).map(c => `<line x1="${X(c)}" x2="${X(c)}" y1="30" y2="${H - 8}" stroke="var(--line)"/><text x="${X(c)}" y="20" text-anchor="middle" style="font-size:14px;fill:var(--mut)">${c}</text>`).join('')}<polyline points="${P.map((c, i) => `${X(c)},${46 + i * step}`).join(' ')}" fill="none" stroke="var(--p0)" stroke-width="2.5"/>${P.map((c, i) => `<circle cx="${X(c)}" cy="${46 + i * step}" r="${i === P.length - 1 ? 8 : 5}" fill="${i === P.length - 1 ? 'var(--red)' : 'var(--p0)'}" stroke="var(--soft)" stroke-width="2"/><text x="${X(c) + (X(c) > W - 45 ? -12 : 12)}" y="${46 + i * step + 5}" text-anchor="${X(c) > W - 45 ? 'end' : 'start'}" style="font-size:14px;font-weight:600;paint-order:stroke;stroke:var(--soft);stroke-width:4px">${c}</text>`).join('')}</svg>`;
  const plat = `<svg viewBox="0 0 290 232" role="img" aria-label="Mặt đĩa và cánh tay, đầu đọc ở cylinder ${cur}" style="max-width:300px;margin:auto"><circle cx="110" cy="110" r="100" fill="#aab4c4"/><circle cx="110" cy="110" r="100" fill="none" stroke="#6b7688" stroke-width="3"/>${[88, 76, 64, 52, 40].map(r => `<circle cx="110" cy="110" r="${r}" fill="none" stroke="#8e99aa"/>`).join('')}<g class="${timers.disk ? 'spin' : ''}" style="transform-origin:110px 110px"><path d="M110 110 L110 10 A100 100 0 0 1 159 23Z" fill="#fff" opacity=".28"/></g><circle cx="110" cy="110" r="${R(cur)}" fill="none" stroke="var(--red)" stroke-width="3.5"/><circle cx="110" cy="110" r="20" fill="#3c4555"/><circle cx="110" cy="110" r="7" fill="#aab4c4"/><path d="M${px + 13} ${py + 13}L${px - 13} ${py - 9}L${hx} ${hy}Z" fill="#3c4555"/><circle cx="${px}" cy="${py}" r="19" fill="#59657a"/><circle cx="${px}" cy="${py}" r="7" fill="#d7dde8"/><circle cx="${hx}" cy="${hy}" r="6.5" fill="var(--red)" stroke="#fff" stroke-width="2"/></svg>`;
  const all = DA.slice(0, 4).map(([k, t]) => [k, t, dk(s, k).total]), mx = Math.max(...all.map(x => x[2]), 1);
  let m = full ? `Thứ tự: ${D.path.join(' → ')}. Tổng <b>${D.total} cylinder</b>${s.ms !== 1 ? ` × ${s.ms} ms = <b>${num(D.total * s.ms)} ms</b>` : ''}.` : `Đang ở cylinder ${cur}, đã đi ${trav}.`;
  if (full && D.ties) m += ` <br><b>Có chỗ hoà:</b> hai yêu cầu cách đều đầu đọc. Ưu tiên cylinder nhỏ ra ${dk(s, 'SSF', 'down').total}, ưu tiên cylinder lớn ra ${dk(s, 'SSF', 'up').total}. Trang này mặc định theo thứ tự yêu cầu đến.`;
  return [`<div class="row chi-lab"><label for="d-k">Đề</label><select id="d-k" data-a="k">${DE.disk.map((x, i) => `<option value="${i}"${i === s.k ? ' selected' : ''}>${x.n}</option>`).join('')}${s.k < 0 ? '<option value="-1" selected>Đề tự nhập</option>' : ''}</select>${btn('adv', 'Sửa đề', s.adv)}</div>${s.adv ? `<div class="row"><label for="d-r" style="flex:1 1 280px">Yêu cầu <input id="d-r" type="text" style="flex:1" value="${esc(s.r)}" data-a="r"></label><label for="d-h">Đầu đọc <input id="d-h" type="number" min="0" value="${s.h}" data-a="h"></label><label for="d-ms">ms/cyl <input id="d-ms" type="number" min="1" value="${s.ms}" data-a="ms"></label>${s.alg.includes('SCAN') ? `<label for="d-x">Mép đĩa <input id="d-x" type="number" value="${s.max}" data-a="max"></label>` : ''}</div>` : `<p class="de">Đầu đọc đang ở <b>${s.h}</b>, cần đọc: <b>${esc(s.r)}</b></p>`}<div class="row">${DA.map((x, i) => i < 4 ? btn('alg', x[1], x[0] === s.alg, x[0]) : `<span class="chi-lab">${btn('alg', x[1], x[0] === s.alg, x[0])}</span>`).join('')}</div><div class="row">${playBtn('disk', 'Chạy từ đầu')}${btn('n', 'Một bước')}</div>`,
    `<div class="duo"${doi ? ' style="grid-template-columns:minmax(0,64fr) minmax(0,32fr)"' : ''}><div>${chart}</div>${plat}</div><h4 style="margin:12px 0 0">Tổng cylinder phải đi, cùng một đề</h4><div class="bars" style="max-width:620px">${all.map(([k, t, v]) => `<div class="${k === s.alg ? 'me' : ''}"><span>${t}</span><u style="width:${v / mx * 100}%"></u><span>${v}</span></div>`).join('')}</div>`, m];
}, (s, a, v) => {
  if (a !== 'play' && timers.disk) stop('disk'); const fixm = () => { s.max = Math.max(49, s.h, ...refs(s.r)); s.i = 99; };
  if (a === 'k' && +v >= 0) { Object.assign(s, dload(+v)); s.i = 99; } if (a === 'r') { if (refs(v).length) s.r = v; s.k = -1; fixm(); } if (a === 'h') { s.h = Math.max(0, parseInt(v) || 0); s.k = -1; fixm(); } if (a === 'ms') s.ms = Math.max(1, parseFloat(v) || 1);
  if (a === 'adv') s.adv = !s.adv; if (a === 'max') { s.max = Math.max(s.h, ...refs(s.r), parseInt(v) || 0); s.i = 99; } if (a === 'alg') { s.alg = v; s.i = 99; } const n = dk(s).path.length - 1; if (a === 'n') s.i = s.i >= n ? 0 : s.i + 1; if (a === 'play') { if (!timers.disk) s.i = 0; play('disk', s => { s.i++; return s.i < n; }, 750); }
});

/* ---------- 6. cấp phát file ---------- */
const FL = { jeep: { b: [9, 16, 1, 10, 25], c: 20, x: 19 }, A: { b: [4, 7, 2, 10, 12], c: 4, x: 21 }, B: { b: [6, 3, 11, 14], c: 12, x: 22 } };
const FM = [['lt', 'Liên tục'], ['ll', 'Danh sách liên kết'], ['fat', 'FAT'], ['in', 'i-node']];
sim('alloc', { f: 'jeep', m: 'll', k: 4 }, s => {
  const F = FL[s.f], n = F.b.length; s.k = clamp(s.k, 1, n); const B = s.m === 'lt' ? F.b.map((_, i) => F.c + i) : F.b, C = i => [44 + (i % 8) * 74, 34 + Math.floor(i / 8) * 58], tgt = B[s.k - 1], read = s.m === 'll' ? B.slice(0, s.k) : [tgt];
  let g = '<svg viewBox="0 0 606 246" role="img" aria-label="32 khối đĩa"><defs><marker id="ma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--hot)"/></marker></defs>';
  let lab = ''; for (let i = 0; i < 32; i++) { const [x, y] = C(i), o = B.indexOf(i), ix = s.m === 'in' && i === F.x, r = read.includes(i); g += `<rect x="${x - 32}" y="${y - 22}" width="64" height="44" rx="6" fill="${r ? 'var(--red)' : o >= 0 ? 'var(--cobg)' : ix ? 'var(--p3)' : 'var(--bg)'}" stroke="var(--${o >= 0 || ix ? 'link' : 'line'})" stroke-width="1.5"/>`; lab += `<text x="${x - 26}" y="${y - 7}" style="font-size:13px${r || ix ? ';fill:#fff' : ';fill:var(--mut)'}">${i}</text>${o >= 0 ? `<text x="${x + 6}" y="${y + 13}" text-anchor="middle" style="font-weight:700${r ? ';fill:#fff' : ''}">k${o + 1}</text>` : ix ? `<text x="${x + 2}" y="${y + 13}" text-anchor="middle" style="fill:#fff;font-weight:600;font-size:13px">i-node</text>` : ''}`; }
  const link = (a, b) => { const [x, y] = C(a), [u, v] = C(b), d = Math.hypot(u - x, v - y) || 1, k = 24 / d; return `<path d="M${x} ${y}Q${(x + u) / 2 + (v - y) * .18} ${(y + v) / 2 - (u - x) * .18} ${u - (u - x) * k} ${v - (v - y) * k}" fill="none" stroke="var(--hot)" stroke-width="3" marker-end="url(#ma)"/>`; };
  if (s.m === 'll') for (let i = 1; i < read.length; i++) g += link(read[i - 1], read[i]); if (s.m === 'in') g += link(F.x, tgt); g += lab;
  const ent = { lt: `<code>${s.f}</code>: khối đầu ${F.c}, độ dài ${n}`, ll: `<code>${s.f}</code>: khối đầu ${B[0]}, khối cuối ${B[n - 1]}`, fat: `<code>${s.f}</code>: khối đầu ${B[0]}`, in: `<code>${s.f}</code>: i-node ${F.x}` }[s.m];
  const extra = s.m === 'fat' ? `<div class="scroll" style="margin-top:12px"><table class="rep"><tbody><tr><th>Khối</th>${[...B].sort((a, b) => a - b).map(b => `<th>${b}</th>`).join('')}</tr><tr><th>FAT ghi</th>${[...B].sort((a, b) => a - b).map(b => { const i = B.indexOf(b); return `<td class="${i < s.k - 1 ? 'f' : ''}">${i < n - 1 ? B[i + 1] : '−1'}</td>`; }).join('')}</tr></tbody></table></div>` : s.m === 'in' ? `<p class="lb" style="margin:10px 0 0">Khối ${F.x} chứa danh sách: <code>${B.join(', ')}, −1, −1</code></p>` : '';
  const say = { lt: `Khối thứ ${s.k} = ${F.c} + ${s.k} − 1 = <b>${tgt}</b>. Tính ra ngay, <b>1 lượt đọc đĩa</b>.`, ll: `Phải lần từng khối ${read.join(' → ')}: <b>${s.k} lượt đọc đĩa</b>, mỗi lượt có thể kéo cánh tay đi chỗ khác. File một triệu khối thì đừng mơ nhảy vào giữa.`, fat: `Lần con trỏ ${s.k - 1} lần <b>trong RAM</b>: ${B.slice(0, s.k).join(' → ')}. Rồi chỉ <b>1 lượt đọc đĩa</b> ở khối ${tgt}.`, in: `Mở file: đọc i-node ở khối ${F.x} một lần. Sau đó mục thứ ${s.k} cho ngay khối <b>${tgt}</b>: <b>1 lượt đọc đĩa</b>.` }[s.m];
  return [`<div class="row">${FM.map(m => btn('m', m[1], m[0] === s.m, m[0])).join('')}</div><div class="row"><span class="lb">File</span>${Object.keys(FL).map(f => btn('f', f, f === s.f, f)).join('')}<label for="a-k" style="flex:1;min-width:220px">Khối thứ <output id="a-ko">${s.k}</output><input id="a-k" type="range" min="1" max="${n}" value="${s.k}" data-a="k"></label></div>`, `<p class="lb">Sổ thư mục ghi: ${ent}</p><div class="scroll"><div style="min-width:480px">${g}</svg></div></div>${extra}`, say];
}, (s, a, v) => { if (a === 'k') s.k = +v; else s[a] = v; });

/* ---------- 7a. chmod ---------- */
const sym = m => ['', '', ''].map((_, w) => { const d = (m >> (6 - 3 * w)) & 7, sp = (m >> (11 - w)) & 1; return (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (sp ? (w < 2 ? (d & 1 ? 's' : 'S') : (d & 1 ? 't' : 'T')) : d & 1 ? 'x' : '-'); }).join('');
const oct = m => (m >> 9 ? (m >> 9).toString(8) : '') + (m & 511).toString(8).padStart(3, '0');
sim('chmod', { m: 0o755 }, s => { const who = ['Chủ', 'Nhóm', 'Người ngoài']; const d = w => (s.m >> (6 - 3 * w)) & 7;
  const note = { 755: 'Mức quen thuộc cho chương trình và thư mục: ai cũng đọc và chạy được, chỉ chủ sửa.', 644: 'Mức quen thuộc cho file văn bản: chủ sửa, còn lại chỉ đọc.', 600: 'Chỉ chủ đọc ghi. Đúng mức cho khoá riêng SSH.', 777: 'Ai cũng sửa được. Trên máy chủ thật, đây gần như luôn là dấu hiệu bí quá làm liều.', 1777: 'Mức của /tmp: ai cũng ghi, nhưng chỉ xoá được file của mình.', 4755: 'Như lệnh passwd: ai chạy cũng mang quyền của chủ file.' }[oct(s.m)] || '';
  return [`<div class="row chi-lab">${['755', '644', '600', '777', '1777', '4755'].map(o => btn('p', o, oct(s.m) === o, o)).join('')}</div>`, `<div class="perm"><span></span><b>Đọc 4</b><b>Ghi 2</b><b>Chạy 1</b><b style="text-align:center">Tổng</b>${who.map((n, w) => `<b>${n}</b>${[4, 2, 1].map(b => btn('b', d(w) & b ? 'rwx'[[4, 2, 1].indexOf(b)] : '−', d(w) & b, b << (6 - 3 * w))).join('')}<span class="big">${d(w)}</span>`).join('')}</div><div class="row" style="margin-top:14px"><span class="lb">Quyền đặc biệt</span>${[['SUID', 2048], ['SGID', 1024], ['Sticky', 512]].map(x => btn('b', x[0], s.m & x[1], x[1])).join('')}</div>`, `<code>chmod ${oct(s.m)} file</code> cho ra <code>${sym(s.m)}</code>. ${note}`]; }, (s, a, v) => { if (a === 'p') s.m = parseInt(v, 8); if (a === 'b') s.m ^= +v; });

/* ---------- 7b. terminal ---------- */
const D = (c = {}, m = 0o755, o = 'root', g = 'root') => ({ d: 1, c, m, o, g }), F = (t = '', m = 0o644, o = 'root', g = 'root') => ({ t, m, o, g });
const term0 = () => ({ cwd: '/home/sv', out: [['n', 'Ubuntu giả lập. Gõ help để xem lệnh, clear để xoá màn hình.']], hist: [], hi: 0, hint: -1,
  fs: D({ home: D({ sv: D({ 'ghichu.txt': F('Nho on chuong 2 va chuong 4\nHoi thay ve bai triet gia\n', 0o644, 'sv', 'sv'), '.bashrc': F('# cau hinh shell\n', 0o644, 'sv', 'sv') }, 0o750, 'sv', 'sv') }), etc: D({ passwd: F('root:x:0:0:root:/root:/bin/bash\nsv:x:1000:1000::/home/sv:/bin/bash\n'), shadow: F('root:!:20000::::::\n', 0o640, 'root', 'shadow'), group: F('') }), var: D({ log: D({ nginx: D({ 'error.log': F('[notice] start worker processes\n[error] open() "/srv/web/index.html" failed (13: Permission denied)\n[notice] signal process started\n[error] connect() failed (111: Connection refused) while connecting to upstream\n') }), syslog: F('systemd[1]: Started ssh.service\n') }) }), srv: D(), tmp: D({}, 0o1777) }),
  users: { root: ['root'], sv: ['sv', 'sudo'] }, groups: ['root', 'sudo', 'shadow', 'sv'], svc: { nginx: [0, 0], ssh: [1, 1], cron: [1, 1] }, fw: 0, allow: [], lock: 0, pid: { 842: 'sshd', 1207: 'bash', 1311: 'python3 train.py' }, did: {} });
const QS = [
  ['Xem trong thư mục hiện tại có file ẩn nào', s => s.did.la, 'ls -la'],
  ['Tạo nhóm webteam', s => s.groups.includes('webteam'), 'sudo groupadd webteam'],
  ['Tạo user lan, cho vào nhóm webteam', s => s.users.lan?.includes('webteam'), 'sudo useradd -m -G webteam lan'],
  ['Tạo thư mục /srv/web', s => !!s.fs.c.srv.c.web, 'sudo mkdir /srv/web'],
  ['Giao /srv/web cho root và nhóm webteam', s => s.fs.c.srv.c.web?.g === 'webteam', 'sudo chown root:webteam /srv/web'],
  ['Cho nhóm ghi được, người ngoài chỉ xem', s => s.fs.c.srv.c.web && (s.fs.c.srv.c.web.m & 511) === 0o775, 'sudo chmod 775 /srv/web'],
  ['Bật nginx và hẹn nó chạy mỗi lần khởi động', s => s.svc.nginx[0] && s.svc.nginx[1], 'sudo systemctl enable --now nginx'],
  ['Bật tường lửa, mở cổng 22 và 80, đừng tự nhốt mình', s => s.fw && s.allow.includes('22/tcp') && s.allow.includes('80/tcp') && !s.lock, 'sudo ufw allow 22/tcp && sudo ufw allow 80/tcp && sudo ufw enable'],
  ['Lọc các dòng lỗi trong log của nginx', s => s.did.grep, 'grep error /var/log/nginx/error.log']
];
const norm = (cwd, p) => { p = p.replace(/^~/, '/home/sv'); const r = []; for (const x of (p[0] === '/' ? p : cwd + '/' + p).split('/')) { if (!x || x === '.') continue; if (x === '..') r.pop(); else r.push(x); } return '/' + r.join('/'); };
const at = (s, p) => p.split('/').filter(Boolean).reduce((n, k) => n?.d && Object.hasOwn(n.c, k) ? n.c[k] : undefined, s.fs);
const up = p => p.replace(/\/[^/]+$/, '') || '/', bs = p => p.split('/').pop();
const can = (s, n, b, su) => su || !!((n.o === 'sv' ? n.m >> 6 : s.users.sv.includes(n.g) ? n.m >> 3 : n.m) & b);
function sh1(s, line) {
  let red = null; const mm = line.match(/^(.*?)(>>?)\s*(\S+)\s*$/); if (mm) { line = mm[1]; red = [mm[2], mm[3]]; }
  let w = (line.match(/"[^"]*"|'[^']*'|\S+/g) || []).map(x => x.replace(/^["']|["']$/g, '')), su = false; if (w[0] === 'sudo') { su = true; w.shift(); } if (!w.length) return '';
  const cmd = w[0], fl = w.slice(1).filter(x => /^-/.test(x)).join(''), A = w.slice(1).filter(x => !/^-/.test(x)), me = su ? 'root' : 'sv', E = m => { throw m; }, deny = p => E(`${cmd}: ${p}: Permission denied`), need = () => su || E(`${cmd}: Permission denied (thử thêm sudo)`);
  const get = p => { const n = norm(s.cwd, p), x = at(s, n); return x || E(`${cmd}: ${p}: No such file or directory`); };
  const put = (p, node) => { const n = norm(s.cwd, p), par = at(s, up(n)); if (!par?.d) E(`${cmd}: '${p}': No such file or directory`); if (!can(s, par, 2, su)) deny(p); par.c[bs(n)] = node; };
  const rd = p => { const x = get(p); if (x.d) E(`${cmd}: ${p}: Is a directory`); if (!can(s, x, 4, su)) deny(p); return x.t; };
  const row = (k, n) => `${n.l ? 'l' : n.d ? 'd' : '-'}${sym(n.m)} ${n.o.padEnd(5)} ${n.g.padEnd(8)} ${String(n.d ? 4096 : n.t.length).padStart(5)} ${k}${n.l ? ' -> ' + n.l : ''}`;
  const C = {
    help: () => 'Điều hướng: pwd ls cd cat head tail\nFile: mkdir touch echo cp mv rm ln find grep chmod chown\nNgười dùng: whoami id groupadd useradd usermod\nHệ thống: ps kill systemctl journalctl ufw free df uptime history\nThêm sudo khi cần quyền root. Nối lệnh bằng && được.',
    pwd: () => s.cwd, whoami: () => me, id: () => { const u = A[0] || me, g = s.users[u] || E(`id: '${u}': no such user`); return `uid=${u === 'root' ? 0 : 1000 + Object.keys(s.users).indexOf(u) - 1}(${u}) groups=${g.join(',')}`; },
    ls: () => { const p = A[0] || '.', n = get(p); if (n.d && !can(s, n, 4, su)) deny(p); if (/a/.test(fl)) s.did.la = 1; const L = n.d ? Object.entries(n.c).filter(([k]) => /a/.test(fl) || k[0] !== '.').sort((a, b) => a[0] < b[0] ? -1 : 1) : [[p, n]]; return L.map(([k, x]) => /l/.test(fl) ? row(k, x) : k + (x.d ? '/' : '')).join(/l/.test(fl) ? '\n' : '  '); },
    cd: () => { const p = norm(s.cwd, A[0] || '~'), n = get(A[0] || '~'); if (su) E('sudo: cd: command not found (cd là lệnh nội bộ của shell)'); if (!n.d) E(`cd: ${A[0]}: Not a directory`); if (!can(s, n, 1)) deny(A[0]); s.cwd = p; return ''; },
    cat: () => A.map(rd).join('') || E('cat: thiếu tên file'), head: () => rd(A.at(-1)).split('\n').slice(0, 10).join('\n'), tail: () => rd(A.at(-1)).split('\n').slice(-10).join('\n'),
    mkdir: () => { A.length || E('mkdir: thiếu tên thư mục'); A.forEach(p => { if (at(s, norm(s.cwd, p)) && !/p/.test(fl)) E(`mkdir: cannot create directory '${p}': File exists`); if (/p/.test(fl)) { const q = norm(s.cwd, p).split('/').filter(Boolean); q.reduce((c, x) => { const n = c + '/' + x; if (!at(s, n)) put(n, D({}, 0o755, me, me)); return n; }, ''); } else put(p, D({}, 0o755, me, me)); }); return ''; },
    touch: () => { A.forEach(p => at(s, norm(s.cwd, p)) || put(p, F('', 0o644, me, me))); return ''; }, echo: () => w.slice(1).join(' ') + '\n',
    cp: () => { const n = get(A[0]); if (n.d && !/r/i.test(fl)) E(`cp: -r not specified; omitting directory '${A[0]}'`); const c = structuredClone(n); c.o = c.g = me; const t = at(s, norm(s.cwd, A[1] || E('cp: thiếu đích'))); put(t?.d ? A[1] + '/' + bs(norm(s.cwd, A[0])) : A[1], c); return ''; },
    mv: () => { const src = norm(s.cwd, A[0]), n = get(A[0]), t = at(s, norm(s.cwd, A[1] || E('mv: thiếu đích'))), par = at(s, up(src)); if (!can(s, par, 2, su)) deny(A[0]); put(t?.d ? A[1] + '/' + bs(src) : A[1], n); delete par.c[bs(src)]; return ''; },
    rm: () => { A.length || E('rm: thiếu tên'); A.forEach(p => { const q = norm(s.cwd, p); if (q === '/') E('rm: it is dangerous to operate recursively on \'/\'. May mà đây là máy giả.'); const n = get(p), par = at(s, up(q)); if (n.d && !/r/.test(fl)) E(`rm: cannot remove '${p}': Is a directory`); if (!can(s, par, 2, su)) deny(p); delete par.c[bs(q)]; }); return ''; },
    ln: () => { if (!/s/.test(fl)) E('ln: bản giả lập chỉ hỗ trợ ln -s'); put(A[1] || E('ln: thiếu tên link'), { t: '', l: A[0], m: 0o777, o: me, g: me }); return ''; },
    find: () => { const i = w.indexOf('-name'), pat = i > 0 ? w[i + 1] : '*', st = A[0] && A[0] !== pat ? A[0] : '.', re = new RegExp('^' + pat.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$'), o = []; (function go(n, p) { if (re.test(bs(p) || p)) o.push(p); if (n.d) for (const k in n.c) go(n.c[k], p.replace(/\/$/, '') + '/' + k); })(get(st), st); return o.join('\n'); },
    grep: () => { const [pat, ...fs] = A; fs.length || E('grep: cú pháp là grep "từ khoá" file'); const ic = /i/.test(fl), r = fs.flatMap(f => rd(f).split('\n').filter(l => (ic ? l.toLowerCase() : l).includes(ic ? pat.toLowerCase() : pat))); if (r.length && fs.some(f => /error\.log/.test(f)) && /err|fail|denied/i.test(pat)) s.did.grep = 1; return r.join('\n'); },
    chmod: () => { const n = get(A[1] || E('chmod: cú pháp là chmod 755 file')), m = A[0]; if (!su && n.o !== 'sv') E(`chmod: changing permissions of '${A[1]}': Operation not permitted`); if (/^[0-7]{3,4}$/.test(m)) n.m = parseInt(m, 8); else { const x = m.match(/^([ugoa]*)([+-=])([rwx]+)$/) || E(`chmod: invalid mode: '${m}'`); const b = [...x[3]].reduce((a, c) => a | { r: 4, w: 2, x: 1 }[c], 0), who = !x[1] || /a/.test(x[1]) ? 'ugo' : x[1]; for (const u of who) { const sft = { u: 6, g: 3, o: 0 }[u]; n.m = x[2] === '+' ? n.m | b << sft : x[2] === '-' ? n.m & ~(b << sft) : n.m & ~(7 << sft) | b << sft; } } return ''; },
    chown: () => { need(); const n = get(A[1] || E('chown: cú pháp là chown user:group file')), [u, g] = A[0].split(':'); if (u && !s.users[u]) E(`chown: invalid user: '${A[0]}'`); if (g && !s.groups.includes(g)) E(`chown: invalid group: '${A[0]}' (đã groupadd chưa?)`); if (u) n.o = u; if (g) n.g = g; return ''; },
    groupadd: () => { need(); const g = A[0] || E('groupadd: thiếu tên nhóm'); if (s.groups.includes(g)) E(`groupadd: group '${g}' already exists`); s.groups.push(g); return ''; },
    useradd: () => { need(); const G = w.indexOf('-G'), gs = G > 0 ? w[G + 1].split(',') : [], u = w.at(-1); if (/^-/.test(u) || (G > 0 && G + 1 === w.length - 1)) E('useradd: thiếu tên user'); if (s.users[u]) E(`useradd: user '${u}' already exists`); gs.forEach(g => s.groups.includes(g) || E(`useradd: group '${g}' does not exist`)); s.users[u] = [u, ...gs]; s.groups.push(u); if (/m/.test(fl)) s.fs.c.home.c[u] = D({}, 0o750, u, u); s.fs.c.etc.c.passwd.t += `${u}:x:${1000 + Object.keys(s.users).length - 2}::/home/${u}:/bin/sh\n`; return ''; },
    usermod: () => { need(); const u = A.at(-1), g = A[0]; if (!s.users[u]) E(`usermod: user '${u}' does not exist`); if (!s.groups.includes(g)) E(`usermod: group '${g}' does not exist`); if (!/a/.test(fl)) { s.users[u] = [u, g]; return `(Cảnh báo: thiếu -a nên ${u} bị rút khỏi mọi nhóm phụ khác. Dùng -aG.)`; } s.users[u].push(g); return ''; },
    ps: () => 'USER   PID  COMMAND\n' + Object.entries({ 1: 'systemd', ...s.pid }).map(([p, c]) => `${(p > 1200 ? 'sv' : 'root').padEnd(6)} ${p.padStart(4)}  ${c}`).join('\n') + (s.svc.nginx[0] ? '\nroot   1502  nginx: master process' : ''),
    kill: () => { const p = A.at(-1); if (!s.pid[p]) E(`kill: (${p}) - No such process`); if (p === '842' && !su) E(`kill: (${p}) - Operation not permitted`); const c = s.pid[p]; delete s.pid[p]; return /9/.test(fl) ? `[đã giết ${c} bằng SIGKILL: nó không kịp lưu gì]` : `[${c} nhận SIGTERM, tự dọn dẹp rồi thoát]`; },
    systemctl: () => { const [a, u0] = A, u = (u0 || '').replace(/\.service$/, ''), v = s.svc[u] || E(`Unit ${u0 || ''}.service not found.`); if (a === 'status') return `${u}.service\n  Loaded: loaded (${v[1] ? 'enabled' : 'disabled'})\n  Active: ${v[0] ? 'active (running)' : 'inactive (dead)'}`; need(); if (a === 'start' || a === 'restart') v[0] = 1; else if (a === 'stop') v[0] = 0; else if (a === 'enable') { v[1] = 1; if (/now/.test(fl)) v[0] = 1; return v[0] ? '' : `Created symlink ... (Đã hẹn chạy lúc khởi động, nhưng ${u} vẫn chưa chạy bây giờ.)`; } else if (a === 'disable') v[1] = 0; else E(`Unknown command verb '${a}'.`); return ''; },
    journalctl: () => 'systemd[1]: Starting nginx.service\nnginx[1502]: open() "/srv/web/index.html" failed (13: Permission denied)\nsystemd[1]: Started nginx.service',
    ufw: () => { need(); const [a, p] = A; if (a === 'allow') { const q = { ssh: '22/tcp', http: '80/tcp', https: '443/tcp', 22: '22/tcp', 80: '80/tcp', 443: '443/tcp' }[p] || p || E('ufw: thiếu cổng'); s.allow.includes(q) || s.allow.push(q); return 'Rule added'; } if (a === 'enable') { s.fw = 1; if (!s.allow.includes('22/tcp')) { s.lock = 1; throw 'Firewall is active.\n\n*** Mất kết nối SSH ***\nMày vừa bật tường lửa khi chưa mở cổng 22. Trên máy chủ thật, giờ phải gọi nhà cung cấp mở màn hình console. Bản giả lập tha cho lần này: gõ sudo ufw disable, mở cổng rồi bật lại.'; } return 'Firewall is active and enabled on system startup'; } if (a === 'disable') { s.fw = 0; s.lock = 0; return 'Firewall stopped and disabled on system startup'; } if (a === 'status') return `Status: ${s.fw ? 'active' : 'inactive'}\n` + s.allow.map(x => x.padEnd(10) + 'ALLOW').join('\n'); E('ufw: dùng allow, enable, disable hoặc status'); },
    free: () => '        total   used   free\nMem:    3.8Gi  1.6Gi  2.2Gi\nSwap:   2.0Gi     0B  2.0Gi', df: () => 'Filesystem  Size  Used  Avail  Mounted on\n/dev/sda2    25G  9.1G    15G  /', uptime: () => 'up 3 days, load average: 0.21, 0.35, 0.40', history: () => s.hist.map((h, i) => `${i + 1}  ${h}`).join('\n')
  };
  if (!Object.hasOwn(C, cmd)) E(`${cmd}: command not found`);
  let o = C[cmd](); if (red) { const x = at(s, norm(s.cwd, red[1])); if (x && !can(s, x, 2, su)) deny(red[1]); if (o && !/\n$/.test(o)) o += '\n'; if (x) x.t = red[0] === '>>' ? x.t + o : o; else { const k = su; su = false; put(red[1], F(o, 0o644, 'sv', 'sv')); su = k; } return ''; } return o;
}
function shell(s, line) {
  s.out.push(['c', `sv@quanpho:${s.cwd.replace('/home/sv', '~')}$ ${line}`]); if (!line.trim()) return; s.hist.push(line); s.hi = s.hist.length; if (line.trim() === 'clear') return void (s.out = []);
  const before = QS.map(q => !!q[1](s)); try { for (const l of line.split('&&')) { const o = sh1(s, l.trim()); if (o) s.out.push(['', o.replace(/\n$/, '')]); } } catch (e) { s.out.push(['e', typeof e === 'string' ? e : 'Lệnh này bản giả lập chưa hiểu.']); }
  QS.forEach((q, i) => { if (!before[i] && q[1](s)) s.out.push(['n', `Xong việc: ${q[0]}.`]); }); s.out = s.out.slice(-120);
}
sim('term', term0(), s => { const done = QS.filter(q => q[1](s)).length; return ['', `<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))"><div class="term"><div class="o" tabindex="0" aria-label="Kết quả terminal">${s.out.map(([c, t]) => `<div class="${c}">${esc(t)}</div>`).join('')}</div><form id="tf"><label class="c" for="ti">$</label><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Nhập lệnh" placeholder="ls -la"></form></div><div><p class="lb" style="margin:0 0 4px">Việc trong ca: ${done} / ${QS.length}</p><ol class="quest">${QS.map((q, i) => `<li class="${q[1](s) ? 'ok' : ''}">${q[0]}${q[1](s) ? '' : s.hint === i ? `<br><code>${esc(q[2])}</code>` : ` ${btn('hint', 'Gợi ý', undefined, i)}`}</li>`).join('')}</ol><div class="row" style="margin-top:12px">${btn('r', 'Làm lại từ đầu')}</div></div></div>`, done === QS.length ? 'Hết việc. Mày vừa làm trọn bài tổng hợp slide 28, trừ phần IP tĩnh: trên máy thật sửa file trong <code>/etc/netplan/</code> rồi chạy <code>sudo netplan try</code>, lệnh này tự hoàn tác nếu mày làm rớt mạng.' : '']; },
  (s, a, v) => { if (a === 'hint') s.hint = +v; if (a === 'r') Object.assign(s, term0()); });
$('#s-term').addEventListener('submit', e => { e.preventDefault(); const v = $('#ti').value; shell(S.term, v); paint('term'); $('#ti').focus({ preventScroll: true }); const o = $('.term .o'); o.scrollTop = o.scrollHeight; });
$('#s-term').addEventListener('keydown', e => { if (e.target.id !== 'ti' || !/^Arrow(Up|Down)$/.test(e.key)) return; e.preventDefault(); const s = S.term; s.hi = clamp(s.hi + (e.key === 'ArrowUp' ? -1 : 1), 0, s.hist.length); e.target.value = s.hist[s.hi] || ''; });

window.Lab = { S, SIM, paint, QS, DE, SG, num, esc,
  halt() { for (const k in timers) stop(k); },
  // bảng đáp án cho sổ tay
  da2: () => `<thead><tr><th>Đề</th>${ALG.map(a => `<th class="r">${a}</th>`).join('')}</tr></thead><tbody>${DE.cpu.map(d => `<tr><td>${d.n}, q = ${d.q}</td>${ALG.map(a => `<td class="r">${num(Algo.cpu(mkP(d.p), a, d.q).wt)}</td>`).join('')}</tr>`).join('')}</tbody>`,
  da5: () => `<thead><tr><th>Đề</th>${DA.slice(0, 4).map(a => `<th class="r">${a[1]}</th>`).join('')}</tr></thead><tbody>${DE.disk.map((d, i) => `<tr><td>${d.n}</td>${DA.slice(0, 4).map(a => { const s = { ...dload(i), tie: 'first' }, r = dk(s, a[0]); return `<td class="r">${r.total}${d.ms > 1 ? ` (${r.total * d.ms} ms)` : ''}${r.ties ? '*' : ''}</td>`; }).join('')}</tr>`).join('')}<tr><td colspan="5">* Có chỗ hoà khoảng cách, tính theo thứ tự yêu cầu đến. Slide 91 còn có thể ra ${dk({ ...dload(1) }, 'SSF', 'down').total}, slide 94 còn có thể ra ${dk({ ...dload(3) }, 'SSF', 'up').total}.</td></tr></tbody>` };
}
