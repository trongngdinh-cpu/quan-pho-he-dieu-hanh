// Khung ứng dụng: lộ trình, bài học, phim, phòng lab, sổ tay.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = Lab.esc, { S, SIM, paint } = Lab;
const tron = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* ---------- tiến độ: giữ trong trình duyệt, đọc được cả dữ liệu của bản cũ ---------- */
let xong = {}; const luu = () => { try { localStorage.setItem('hdh-bai', JSON.stringify(xong)); } catch { } };
try { xong = JSON.parse(localStorage.getItem('hdh-bai') || 'null') || {}; const cu = JSON.parse(localStorage.getItem('hdh-done') || 'null'); if (cu && !Object.keys(xong).length) for (const c in cu) if (cu[c]) [...BAI.filter(b => b.id[0] === c).map(b => b.id), 'on-' + c].forEach(i => { xong[i] = 1; }); } catch { }
const DS = [2, 3, 4, 5, 6, 7].flatMap(c => [...BAI.filter(b => b.id[0] == c), { id: 'on-' + c, t: 'Ôn chương ' + c, on: c }]);
const chuong = b => b.on || +b.id[0], tiep = () => DS.find(b => !xong[b.id]) || null, link = b => b.on ? `#on-${b.on}` : `#bai-${b.id}`;

/* ---------- nhân vật Tô và bát phở ---------- */
const to = (v = '') => `<svg class="toto ${v}" viewBox="0 0 120 120" aria-hidden="true"><g class="hoi" fill="none" stroke="var(--hoi)" stroke-width="6" stroke-linecap="round"><path d="M42 34q-9-9 0-20"/><path d="M60 30q9-10 0-20"/><path d="M78 34q-9-9 0-20"/></g><path d="M92 40L112 12M84 40L100 10" stroke="#8d5a27" stroke-width="5" stroke-linecap="round"/><g class="nguoi"><path d="M12 48h96q-4 52-34 58v6q0 4-4 4H50q-4 0-4-4v-6Q16 100 12 48z" fill="#fff" stroke="#12479e" stroke-width="4"/><path d="M15 58h90q-1 7-3 13H18q-2-6-3-13z" fill="#12479e"/><path d="M24 64.500l6-4 6 4-6 4zM44 64.500l6-4 6 4-6 4zM64 64.500l6-4 6 4-6 4zM84 64.500l6-4 6 4-6 4z" fill="#f6c13a"/><ellipse cx="60" cy="48" rx="48" ry="9" fill="#e9b55a" stroke="#12479e" stroke-width="4"/><path d="M28 47q8-5 16 0t16 0 16 0 14 0" stroke="#fff6df" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="44" r="3" fill="#4d8b31"/><circle cx="74" cy="51" r="3" fill="#4d8b31"/><circle cx="36" cy="51" r="2.500" fill="#d92d1c"/>
<g class="binh"><circle class="mat" cx="47" cy="82" r="4.500" fill="#1a1d28"/><circle class="mat" cx="73" cy="82" r="4.500" fill="#1a1d28"/></g><path class="cuoi" d="M41 84q6-8 12 0M67 84q6-8 12 0" stroke="#1a1d28" stroke-width="4" fill="none" stroke-linecap="round"/><path class="mieng" d="M53 91q7 7 14 0" stroke="#1a1d28" stroke-width="4" fill="none" stroke-linecap="round"/><path class="meu" d="M53 95q7-7 14 0" stroke="#1a1d28" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="36" cy="90" r="5" fill="#f2937c" opacity=".7"/><circle cx="84" cy="90" r="5" fill="#f2937c" opacity=".7"/></g></svg>`;
const bat = v => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="53" r="45" fill="#000" opacity=".13"/><circle cx="50" cy="49" r="45" fill="#fff"/><circle cx="50" cy="49" r="42" fill="none" stroke="#12479e" stroke-width="5"/><circle cx="50" cy="49" r="35.500" fill="none" stroke="#6f97dc" stroke-width="3" stroke-dasharray="7 4.150"/>${v === 'day' ? '<circle cx="50" cy="49" r="32" fill="#e3a744"/><path d="M26 44q9-9 18 0t18 0 13 0M27 55q9-9 18 0t18 0 12-1M34 65q8-7 16 0t16-1" stroke="#fff3d6" stroke-width="4.500" fill="none" stroke-linecap="round"/><ellipse cx="42" cy="37" rx="11" ry="6.500" fill="#a8553a" transform="rotate(-20 42 37)"/><ellipse cx="60" cy="41" rx="11" ry="6.500" fill="#8f4430" transform="rotate(16 60 41)"/><g fill="#4d8b31"><circle cx="34" cy="56" r="3.200"/><circle cx="52" cy="60" r="3.200"/><circle cx="67" cy="56" r="3.200"/><circle cx="51" cy="26" r="3.200"/></g><circle cx="69" cy="34" r="2.800" fill="#d92d1c"/><circle cx="43" cy="69" r="2.800" fill="#d92d1c"/>' : `<circle cx="50" cy="49" r="30" fill="#e8eef8"/><path d="M23 62a30 30 0 0 0 57-13q-4 24-30 24-17 0-27-11z" fill="#d3ddec"/>` + (v === 'on' ? '<text x="50" y="60" text-anchor="middle" font-family="Phudu,sans-serif" font-weight="800" font-size="29" fill="#d92d1c">ÔN</text>' : `<g fill="#5d87d2">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="50" cy="38" rx="5" ry="8.500" transform="rotate(${i * 60} 50 49)"/>`).join('')}</g><circle cx="50" cy="49" r="4.500" fill="#f6c13a"/>`)}</svg>`;
const khu = c => `<svg class="khu" viewBox="${KHUNG[c]}" aria-hidden="true">${KHU[c]}</svg>`;

/* ---------- lộ trình ---------- */
const LECH = [0, 58, 80, 34, -34, -80, -52];
let mo = null; // chương nào đang mở trên phố
function veHoc() {
  const n = tiep(); if (!mo) mo = new Set([n ? chuong(n) : 2]); const da = DS.filter(b => xong[b.id]).length;
  $('#moi').innerHTML = `${to(da ? 'vui' : '')}<div><p>${n ? (da ? `Đã ăn ${da} trên ${DS.length} bát. Bài tiếp theo:` : 'Mỗi bài là một bát phở, ăn chừng năm phút. Bát đầu tiên:') : 'Ăn sạch cả phố rồi. Muốn ôn lại thì bấm vào bát bất kỳ.'}</p><b>${n ? n.t : 'Hết phố!'}</b></div><a class="chinh" href="${n ? link(n) : '#so-on'}">${n ? (da ? 'Học tiếp' : 'Bắt đầu') : 'Ôn thi'}</a>`;
  $('#duong').innerHTML = [2, 3, 4, 5, 6, 7].map(c => {
    const L = DS.filter(b => chuong(b) === c), k = L.filter(b => xong[b.id]).length, H = 152, pts = L.map((_, i) => [168 + LECH[i % 7], 62 + i * H]), hien = mo.has(c);
    const d = pts.map(([x, y], i) => i ? `C${pts[i - 1][0]} ${pts[i - 1][1] + 78} ${x} ${y - 78} ${x} ${y}` : `M${x} ${y}`).join('');
    const vi = L.findIndex((_, i) => LECH[i % 7] >= 58), v2 = L.findIndex((_, i) => LECH[i % 7] <= -52);
    return `<section class="doan ${CH[c].mau}" id="p${c}"><header><div><span class="bien">${CH[c].ten}<b>${c}</b></span><h2>${CH[c].mon}</h2><p>${k === L.length ? 'Đã ăn hết ' + k + ' bát' : `${k} / ${L.length} bát`}</p></div>${khu(c)}<button data-mo="${c}" aria-expanded="${hien}"><i class="an">${hien ? 'Thu gọn' : 'Mở'} chương ${c}</i></button></header>
    ${hien ? `<p class="toi-so"><a class="phu" href="#so-${c}">Đọc lý thuyết chương ${c}</a></p><ol style="height:${L.length * H + 6}px"><svg class="loi-di" viewBox="0 0 336 ${L.length * H}" aria-hidden="true"><path d="${d}"/></svg>${vi >= 0 ? `<li class="canh" style="top:${pts[vi][1] - 14}px;left:0" aria-hidden="true">${CANH[c][0]}</li>` : ''}${v2 >= 0 ? `<li class="canh phai" style="top:${pts[v2][1] - 20}px;right:0" aria-hidden="true">${CANH[c][1]}</li>` : ''}
    ${L.map((b, i) => `<li style="left:${pts[i][0]}px;top:${pts[i][1]}px"><a class="nut-bai ${xong[b.id] ? 'xong' : b === n ? 'nay' : ''}" href="${link(b)}">${b === n ? `<svg class="khoi" viewBox="0 0 60 34" aria-hidden="true"><g class="hoi" fill="none" stroke="var(--hoi)" stroke-width="5" stroke-linecap="round"><path d="M16 32q-8-9 0-20"/><path d="M30 28q8-9 0-20"/><path d="M44 32q-8-9 0-20"/></g></svg>` : ''}${bat(xong[b.id] ? 'day' : b.on ? 'on' : '')}<span>${b.t}</span><i class="an">${xong[b.id] ? ', đã học' : b === n ? ', bài tiếp theo' : ''}</i></a></li>`).join('')}</ol>` : ''}</section>`;
  }).join('');
  $('#dem').textContent = `${da} / ${DS.length} bát`; $('#dem-b').style.width = da / DS.length * 100 + '%';
}

$('#duong').addEventListener('click', e => { const b = e.target.closest('[data-mo]'); if (!b) return; const c = +b.dataset.mo; mo.has(c) ? mo.delete(c) : mo.add(c); veHoc(); $(`[data-mo="${c}"]`).focus({ preventScroll: true }); });

/* ---------- lý thuyết ---------- */
for (const k in LY) LY[k].forEach((m, i) => { m.id = `${k}.${i}`; });
const lyDong = (y, i) => typeof y === 'string' ? `<p data-r="${i}">${y}</p>` : Array.isArray(y) ? `<div class="dn" data-r="${i}"><b>${y[0]}</b><span>${y[1]}</span></div>` : y.l ? `<ol>${y.l.map((x, j) => `<li data-r="${i}.${j}">${x}</li>`).join('')}</ol>` : `<div class="scroll"><table><thead><tr>${y.b[0].map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${y.b[1].map((d, j) => `<tr data-r="${i}.${j}">${d.map((x, k) => k ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const lyMuc = (m, h = 'h3') => `<section class="ly"><header><${h}>${m.t}</${h}><small>${/^\d/.test(m.s) ? 'Slide ' : 'Theo '}${m.s}</small></header>${Dong.khung(m.id)}<div class="ly-chu">${m.y.map(lyDong).join('')}</div></section>`;
const phimBai = b => { const s = b.b.find(x => x.phim), p = s && Phim.PHIM.find(p => p.id === s.phim); return p ? `<details class="tg phim-o" data-phim="${p.id}"><summary>Phim mở đầu: ${p.t}</summary><div></div></details>` : ''; };
$$('.ly-cho').forEach(d => { d.innerHTML = BAI.filter(b => b.id[0] === d.dataset.c).map(b => `<div class="ly-bai"><p class="ly-ten"><a href="#bai-${b.id}">Học bài này</a><b>${b.t}</b></p>${phimBai(b)}${LY[b.id].map(m => lyMuc(m)).join('')}</div>`).join(''); Dong.noi(d); });
$$('.phim-o').forEach(d => d.addEventListener('toggle', () => { const o = d.lastElementChild; if (d.open) Phim.chieu(o, d.dataset.phim); else { Phim.tat(); o.innerHTML = ''; } }));
function moSach(b) { const h = $('#sach'), L = b.on ? BAI.filter(x => +x.id[0] === b.on) : [b]; $('#sach-ten').textContent = b.on ? CH[b.on].mon : b.t; $('#sach-nd').innerHTML = L.flatMap(x => LY[x.id]).map(m => lyMuc(m, 'h2')).join(''); Dong.tatHet(); h.showModal(); $('#sach-nd').scrollTop = 0; Dong.noi($('#sach-nd')); }
$('#sach').addEventListener('close', () => { $('#sach-nd').innerHTML = ''; });
$('#mo-sach').onclick = () => { if (R) moSach(R.b); else if (cuoi) moSach(cuoi); };
$('#sach-dong').onclick = () => $('#sach').close(); $('#sach').addEventListener('click', e => { if (e.target.id === 'sach') e.target.close(); });
let cuoi = null;

/* ---------- phim, lab ---------- */
function vePhim() {
  $('#ds-phim').innerHTML = Phim.PHIM.map(p => `<a href="#phim-${p.id}"><span class="anh">${Phim.bia(p.id)}<i>${p.dai} giây</i></span><b>${p.t}</b><span class="mo">Chương ${p.c}</span></a>`).join('');
  $('#ds-yt').innerHTML = VID.map(v => `<li><a href="https://www.youtube.com/watch?v=${v[1]}"><b class="so">${v[0]}</b><span><b>${v[2]}</b><span>${v[3]}</span></span></a></li>`).join('');
}
const LABF = LABS.flatMap(([c, l]) => l.map(x => [c, ...x]));
function veLab() { $('#ds-lab').innerHTML = LABS.map(([c, l]) => `<section class="nhom ${c ? CH[c].mau : 'c0'}"><div class="ben">${c ? khu(c) : to()}<h2>${c ? CH[c].mon : 'Cả hệ thống'}</h2></div><ul>${l.map(x => `<li><a href="#lab-${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></a></li>`).join('')}</ul></section>`).join(''); }

/* ---------- mượn và trả hộp mô phỏng ---------- */
let muon = null;
function traLab() { Lab.halt(); if (muon) { $('#cat').append(SIM[muon].box); muon = null; } }
function muonLab(id, cho, dat) { traLab(); if (dat) Object.assign(S[id], structuredClone(dat)); cho.append(SIM[id].box); muon = id; paint(id); }

/* ---------- bài học ---------- */
let R = null;
const oc = $('#san'), day = $('#day');
function moBai(b) {
  const buoc = b.on ? onChuong(b.on) : xenLy(b); cuoi = b;
  R = { b, buoc, i: 0, dung: 0, sai: 0, tot: buoc.filter(x => x.q || x.cap || x.gio || x.xep).length };
  document.body.className = 'trong-bai ' + CH[chuong(b)].mau; veBuoc();
}
// Xen lý thuyết vào bài: sau câu đoán và phim mở đầu, phần còn lại sau bài tập đầu tiên.
function xenLy(b) {
  const B = b.b.map(x => ({ ...x })), L = LY[b.id], dau = L.filter(m => !m.sau).map(m => ({ ly: m })), sau = L.filter(m => m.sau).map(m => ({ ly: m }));
  let i = 0; while (i < B.length && (B[i].q || B[i].phim)) { i++; if (B[i - 1].phim) break; }
  if (i === B.length || (i && !B[i - 1].phim && !B[0].q)) i = 0;
  let j = i; while (j < B.length && !(B[j].sim || B[j].cap || B[j].gio || B[j].xep)) j++;
  return [...B.slice(0, i), ...dau, ...B.slice(i, j + 1), ...sau, ...B.slice(j + 1)];
}
function onChuong(c) { const q = ([q, o, a, w]) => ({ q, o, a, w }); const truoc = tron([2, 3, 4, 5, 6, 7].filter(x => x < c).flatMap(x => ON[x])).slice(0, c > 2 ? 2 : 0); return [...tron(ON[c]).map(q), ...truoc.map(x => ({ ...q(x), cu: 1 }))]; }
function chan(kieu, chu, nut = 'Tiếp tục', mo = true) {
  day.className = 'day ' + kieu; day.innerHTML = `<div class="in">${kieu ? to(kieu === 'dung' ? 'mung' : 'buon') : ''}<p aria-live="polite">${chu || ''}</p><button class="chinh" ${mo ? '' : 'data-cho'}>${nut}</button></div>`;
  $('button', day).onclick = toi;
  const tr = R?.buoc[R.i - 1]; if (!kieu && tr && (tr.ly || tr.phim)) { $('.in', day).insertAdjacentHTML('afterbegin', '<button class="phu" data-lui>Trước</button>'); $('[data-lui]', day).onclick = () => { R.i--; veBuoc(); }; }
}
function toi() { if (!R) return; R.i++; if (R.i >= R.buoc.length) hetBai(); else veBuoc(); }
function tinh(dungLanDau) { if (dungLanDau) R.dung++; else R.sai++; }
function veBuoc() {
  traLab(); Phim.tat(); Dong.tatHet(); const s = R.buoc[R.i]; $('#vach').style.width = R.i / R.buoc.length * 100 + '%'; $('#vach').parentNode.setAttribute('aria-valuenow', R.i);
  oc.className = 'san'; let h = ''; const de = (t, p) => `<h1 tabindex="-1">${t}</h1>${p ? `<p class="dan">${p}</p>` : ''}`;
  if (s.ly) h = `<div class="trang-ly">${lyMuc(s.ly, 'h1').replace('<h1>', '<h1 tabindex="-1">')}</div>`;
  else if (s.phim) h = de(s.h) + '<div id="cho"></div>';
  else if (s.sim) h = de(s.h, s.p) + (s.viec ? `<p class="viec"><b>Nhiệm vụ</b> ${s.viec[0]}</p>` : '') + '<div id="cho"></div>';
  else if (s.q) h = (s.cu ? '<p class="dan">Câu của chương trước</p>' : s.lai ? '<p class="dan">Làm lại câu lúc nãy</p>' : '') + `<div class="hoi-dap">${to()}<h1 tabindex="-1">${s.q}</h1></div><div class="chon">${s.o.map((o, i) => `<button data-i="${i}"><kbd>${i + 1}</kbd>${o}</button>`).join('')}</div>`;
  else if (s.cap) h = de(s.cap, 'Bấm một ô bên trái, rồi ô khớp với nó bên phải.') + `<div class="cap"><div>${tron(s.doi.map((d, i) => `<button data-t="${i}">${d[0]}</button>`)).join('')}</div><div>${tron(s.doi.map((d, i) => `<button data-p="${i}">${d[1]}</button>`)).join('')}</div></div>`;
  else if (s.gio) h = de(s.gio) + '<div class="gio"></div>';
  else if (s.xep) h = de(s.xep, 'Bấm lần lượt từ bước đầu tiên.') + `<ol class="xep-ra"></ol><div class="xep">${tron(s.day.map((d, i) => `<button data-i="${i}">${d}</button>`)).join('')}</div>`;
  else if (s.ghi) h = `<div class="ghi">${to('vui')}<div><h1 tabindex="-1">Ghi vào sổ</h1><p>${s.ghi}</p></div></div>${s.bay ? `<div class="bay-thi"><b>Bẫy đi thi</b><p>${s.bay}</p></div>` : ''}`;
  oc.innerHTML = h; $('h1', oc)?.focus({ preventScroll: true }); scrollTo(0, 0); oc.classList.toggle('rong', !!s.ly); day.classList.remove('rong');
  if (s.ly) { Dong.noi(oc); chan('', ''); day.classList.add('rong'); }
  else if (s.phim) { Phim.chieu($('#cho'), s.phim); chan('', ''); }
  else if (s.sim) { muonLab(s.sim, $('#cho'), s.dat); s.ok = false; chan('', '', 'Bỏ qua'); $('.chinh', day).classList.add('phu'); Lab.seen = id => { if (id === s.sim && s.viec && !s.ok && s.viec[1](S[id])) { s.ok = true; $('.viec', oc).classList.add('ok'); chan('dung', '<b>Xong nhiệm vụ!</b>'); } }; }
  else if (s.q) { chan('', '', '', false); $$('.chon button', oc).forEach(b => b.onclick = () => traLoi(+b.dataset.i)); }
  else if (s.cap) { chan('', '', '', false); noiCap(s); }
  else if (s.gio) { chan('', '', '', false); chiaGio(s); }
  else if (s.xep) { chan('', '', '', false); xepBuoc(s); }
  else chan('', '');
}
function traLoi(i) {
  const s = R.buoc[R.i]; if (s.xg) return; s.xg = 1; const d = i === s.a;
  $$('.chon button', oc).forEach((b, j) => { b.classList.toggle('dung', j === s.a); b.classList.toggle('sai', j === i && !d); b.setAttribute('aria-disabled', 'true'); });
  $('.hoi-dap .toto', oc).setAttribute('class', 'toto ' + (d ? 'mung' : 'buon'));
  if (!s.lai) tinh(d); if (!d) R.buoc.push({ q: s.q, o: s.o, a: s.a, w: s.w, lai: 1 });
  chan(d ? 'dung' : 'sai', `<b>${d ? 'Đúng rồi.' : 'Chưa đúng.'}</b> ${s.w}`); $('.chinh', day).focus({ preventScroll: true });
}
const rung = b => { b.classList.remove('rung'); void b.offsetWidth; b.classList.add('rung'); };
function ketThucTro(loi) { tinh(!loi); chan('dung', loi ? `<b>Xong.</b> Nhầm ${loi} lần, lát ôn lại ở cuối chương.` : '<b>Chuẩn, không sai lần nào.</b>'); $('button', day).focus({ preventScroll: true }); }
function noiCap(s) {
  let chon = null, loi = 0, con = s.doi.length;
  $$('.cap button', oc).forEach(b => b.onclick = () => {
    if (b.classList.contains('khop')) return; const trai = b.dataset.t !== undefined;
    if (!chon || chon.trai === trai) { chon?.b.classList.remove('dang'); chon = { b, trai }; b.classList.add('dang'); return; }
    const ok = (b.dataset.t ?? b.dataset.p) === (chon.b.dataset.t ?? chon.b.dataset.p); chon.b.classList.remove('dang');
    if (ok) { [b, chon.b].forEach(x => { x.classList.add('khop', 'm' + (b.dataset.t ?? b.dataset.p)); }); if (!--con) ketThucTro(loi); } else { loi++; rung(b); rung(chon.b); }
    chon = null;
  });
}
function chiaGio(s) {
  const L = tron(s.mon); let i = 0, loi = 0; const vao = [[], []], g = $('.gio', oc);
  const ve = () => {
    g.innerHTML = `<div class="mon">${i < L.length ? `<b>${L[i][0]}</b><span>còn ${L.length - i}</span>` : '<b>Hết rồi</b>'}</div><div class="hai">${s.ten.map((t, k) => `<button data-k="${k}"><b>${t}</b>${vao[k].map(x => `<i>${x}</i>`).join('')}</button>`).join('')}</div>`;
    $$('button', g).forEach(b => b.onclick = () => { if (i >= L.length) return; const k = +b.dataset.k; if (k === L[i][1]) { vao[k].push(L[i][0]); i++; ve(); if (i === L.length) ketThucTro(loi); else $(`[data-k="${k}"]`, g).focus({ preventScroll: true }); } else { loi++; rung(b); } });
  }; ve();
}
function xepBuoc(s) {
  let k = 0, loi = 0; $$('.xep button', oc).forEach(b => b.onclick = () => {
    if (+b.dataset.i === k) { $('.xep-ra', oc).insertAdjacentHTML('beforeend', `<li>${s.day[k]}</li>`); b.remove(); k++; if (k === s.day.length) ketThucTro(loi); } else { loi++; rung(b); }
  });
}
function hetBai() {
  traLab(); Phim.tat(); const b = R.b; xong[b.id] = 1; luu(); mo = null; veHoc(); const n = tiep(), i = DS.indexOf(b), ke = DS[i + 1] && !xong[DS[i + 1].id] ? DS[i + 1] : n; $('#vach').style.width = '100%';
  const roi = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 9) * .13}s;background:${['#4d8b31', '#d92d1c', '#f6c13a', '#12479e'][i % 4]}"></i>`).join('');
  oc.className = 'san het'; oc.innerHTML = `<div class="roi" aria-hidden="true">${roi}</div><div class="to-bat">${bat('day')}</div><h1 tabindex="-1">Hết bát!</h1><p class="dan">${b.t}${R.tot ? `. Đúng ngay lần đầu ${R.dung} trên ${R.tot}.` : ''}</p>${ke ? `<p class="dan">Bát kế tiếp: <b>${ke.t}</b></p>` : ''}`;
  $('h1', oc).focus({ preventScroll: true }); const c = chuong(b); R = null; Lab.seen = null;
  chan('', ke ? `<a href="#p-${c}">Về phố</a>` : '', ke ? 'Ăn tiếp' : 'Về phố'); $('button', day).onclick = () => { location.hash = ke ? link(ke) : '#hoc'; };
}
addEventListener('keydown', e => { if (!document.body.classList.contains('trong-bai') || $('#sach').open || e.target.matches('input,select,textarea') || e.metaKey || e.ctrlKey) return; const s = R?.buoc[R.i]; if (s?.q && !s.xg && +e.key >= 1 && +e.key <= s.o.length) traLoi(+e.key - 1);
  if (s?.ly && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { const h = $('.hd', oc)?._h; if (h) { h.buoc(e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); } }
  if (e.key === 'Enter' && s && !e.target.closest('button,a') && !$('[data-cho]', day) && !(s.sim && !s.ok)) toi(); });

/* ---------- sổ tay ---------- */
$('#cap').innerHTML = CAP.map(r => `<tr>${r.map((x, i) => { const [a, ...b] = x.split(': '); return `<td data-l="${i ? 'Khác với' : 'Khái niệm'}"><b>${a}</b>: ${b.join(': ')}</td>`; }).join('')}</tr>`).join('');
$('#da2').innerHTML = Lab.da2(); $('#da5').innerHTML = Lab.da5();
const khongDau = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const MUC = $$('#so-ds .ly>p, #so-ds .ly .dn, #so-ds li, #so-ds tbody tr, #so-ds .tg>div>p').map(e => [e, khongDau(e.textContent)]); let moSan = null;
$('#tim').addEventListener('input', e => {
  const q = khongDau(e.target.value.trim()), D = $$('#so-ds details'); if (q && !moSan) moSan = D.map(d => d.open);
  if (!q) { if (moSan) D.forEach((d, i) => { d.open = moSan[i]; d.hidden = false; }); moSan = null; MUC.forEach(m => { m[0].hidden = false; }); $$('#so-ds .ly, #so-ds .ly-bai').forEach(x => { x.hidden = false; }); $('#tim-kq').textContent = ''; return; }
  let n = 0; MUC.forEach(m => { const ok = m[1].includes(q); m[0].hidden = !ok; n += ok; });
  $$('#so-ds .ly, #so-ds .ly-bai').forEach(x => { x.hidden = !MUC.some(m => !m[0].hidden && x.contains(m[0])); });
  D.reverse().forEach(d => { const co = MUC.some(m => !m[0].hidden && d.contains(m[0])); d.hidden = !co; d.open = co; }); $('#tim-kq').textContent = n ? `${n} chỗ có “${e.target.value.trim()}”` : 'Không thấy. Thử từ ngắn hơn, có dấu hay không dấu đều được.';
});

/* ---------- chuyển trang ---------- */
const TAB = { hoc: 'hoc', phim: 'phim', lab: 'lab', so: 'so' };
function di() {
  let h = location.hash.slice(1) || 'hoc'; const cu = h.match(/^c([2-7])$/); if (h === 'quan') h = 'hoc'; if (cu) h = 'p-' + cu[1]; if (h === 'on-thi') h = 'so-on';
  traLab(); Phim.tat(); Dong.tatHet(); Lab.seen = null; R = null; if ($('#sach').open) $('#sach').close(); document.body.className = ''; const hien = v => $$('.view').forEach(x => { x.hidden = x.id !== v; });
  const b = DS.find(x => link(x) === '#' + h), phim = Phim.PHIM.find(p => 'phim-' + p.id === h), lab = LABF.find(l => 'lab-' + l[1] === h);
  let tab = 'hoc', toi = null;
  if (b) { hien('v-bai'); moBai(b); }
  else if (phim) { hien('v-xem'); tab = 'phim'; const i = Phim.PHIM.indexOf(phim), k = Phim.PHIM[(i + 1) % Phim.PHIM.length]; $('#v-xem').className = 'view hep ' + CH[phim.c].mau; $('#v-xem').innerHTML = `<a class="lui" href="#phim">Tất cả phim</a><h1>${phim.t}</h1><div id="rap"></div><div class="hai-nut"><a class="chinh" href="#bai-${BAI.find(b => b.b.some(s => s.phim === phim.id)).id}">Học bài có phim này</a><a class="phu" href="#phim-${k.id}">Phim sau: ${k.t}</a></div>`; Phim.chieu($('#rap'), phim.id); }
  else if (lab) { hien('v-xem'); tab = 'lab'; const i = LABF.indexOf(lab), k = LABF[(i + 1) % LABF.length]; $('#v-xem').className = 'view hep ' + (lab[0] ? CH[lab[0]].mau : 'c0'); $('#v-xem').innerHTML = `<a class="lui" href="#lab">Phòng lab</a><h1>${lab[2]}</h1><p class="dan">${lab[3]}</p><div id="rap"></div><div class="hai-nut"><a class="phu" href="#lab-${k[1]}">Lab sau: ${k[2]}</a>${lab[0] ? `<a class="phu" href="#so-${lab[0]}">Lý thuyết chương ${lab[0]}</a>` : ''}</div>`; muonLab(lab[1], $('#rap')); }
  else { const m = h.match(/^(so|p)-(on|[2-7])$/); tab = m ? (m[1] === 'so' ? 'so' : 'hoc') : TAB[h] || 'hoc'; hien('v-' + tab); if (m) { if (m[1] === 'p' && m[2] !== 'on' && !mo.has(+m[2])) { mo.add(+m[2]); veHoc(); } toi = $(m[1] === 'so' ? '#so-' + m[2] : '#p' + m[2]); if (m[1] === 'so' && toi) toi.open = true; } }
  $$('#dh a').forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (toi) toi.scrollIntoView({ block: 'start' }); else scrollTo(0, 0);
}
addEventListener('hashchange', di);
$('#yen').onclick = () => { const y = document.documentElement.toggleAttribute('data-yen'); try { localStorage.setItem('hdh-yen', y ? '1' : ''); } catch { } if (y) Dong.tatHet(); nutYen(); };
const nutYen = () => { const y = document.documentElement.hasAttribute('data-yen'); $('#yen').setAttribute('aria-pressed', y); $('#yen').textContent = y ? 'Bật chuyển động' : 'Tắt chuyển động'; };
try { if (localStorage.getItem('hdh-yen')) document.documentElement.setAttribute('data-yen', ''); } catch { }

$('#thuong').innerHTML = to(); $('#pho').innerHTML = NEN + '<g class="mai">' + Array.from({ length: 70 }, (_, i) => `<path d="M${(i - 22) * 45} 0h45v26a22.500 16 0 0 1-45 0z" fill="${i % 2 ? '#fff' : '#d92d1c'}"/>`).join('') + '</g>' + BIEN_HIEU + Object.values(KHU).join('') + XE;
veHoc(); vePhim(); veLab(); nutYen(); Object.keys(SIM).forEach(k => paint(k));
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ S }));
const khoiDong = d => { for (const k in d?.S || {}) if (S[k]) Object.assign(S[k], d.S[k]); di(); };
if (hot?.ready) hot.ready(khoiDong); else khoiDong(hot?.data);
}
