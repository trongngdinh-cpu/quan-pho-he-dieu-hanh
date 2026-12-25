// Khung ứng dụng: lộ trình, bài học, phim, phòng lab, sổ tay.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = Lab.esc, { S, SIM, paint } = Lab;
const tron = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* ---------- tiến độ: giữ trong trình duyệt, đọc được cả dữ liệu của bản cũ ---------- */
let xong = {}, dang = { vi: {} };   // dang.vi: bài nào đang dở ở màn mấy; dang.cuoi: bài mở gần nhất
const luu = () => { try { localStorage.setItem('hdh-bai', JSON.stringify(xong)); localStorage.setItem('hdh-dang', JSON.stringify(dang)); } catch { } };
try { xong = JSON.parse(localStorage.getItem('hdh-bai') || 'null') || {}; dang = { vi: {}, ...JSON.parse(localStorage.getItem('hdh-dang') || 'null') }; const cu = JSON.parse(localStorage.getItem('hdh-done') || 'null'); if (cu && !Object.keys(xong).length) for (const c in cu) if (cu[c]) [...BAI.filter(b => b.id[0] === c).map(b => b.id), 'on-' + c].forEach(i => { xong[i] = 1; }); } catch { }
const DS = CHUONG.flatMap(c => [...BAI.filter(b => b.id[0] == c), { id: 'on-' + c, t: 'Ôn chương ' + c, on: c }]);
const chuong = b => b.on || +b.id[0], link = b => b.on ? `#on-${b.on}` : `#bai-${b.id}`;
// Bài kế tiếp: sau bài xa nhất đã xong; hết thì quay lại nhặt bài còn sót.
const tiep = () => { let k = -1; DS.forEach((b, i) => { if (xong[b.id]) k = i; }); return DS.slice(k + 1).find(b => !xong[b.id]) || DS.find(b => !xong[b.id]) || null; };
const bo = () => { const b = DS.find(x => x.id === dang.cuoi); return b && !xong[b.id] && dang.vi[b.id] > 0 ? b : null; };   // bài đang bỏ dở

/* ---------- nhân vật Tô và bát phở ---------- */
const to = (v = '') => `<svg class="toto ${v}" viewBox="0 0 120 120" aria-hidden="true"><g class="hoi" fill="none" stroke="var(--hoi)" stroke-width="6" stroke-linecap="round"><path d="M42 34q-9-9 0-20"/><path d="M60 30q9-10 0-20"/><path d="M78 34q-9-9 0-20"/></g><path d="M92 40L112 12M84 40L100 10" stroke="#8d5a27" stroke-width="5" stroke-linecap="round"/><g class="nguoi"><path d="M12 48h96q-4 52-34 58v6q0 4-4 4H50q-4 0-4-4v-6Q16 100 12 48z" fill="#fff" stroke="#12479e" stroke-width="4"/><path d="M15 58h90q-1 7-3 13H18q-2-6-3-13z" fill="#12479e"/><path d="M24 64.500l6-4 6 4-6 4zM44 64.500l6-4 6 4-6 4zM64 64.500l6-4 6 4-6 4zM84 64.500l6-4 6 4-6 4z" fill="#f6c13a"/><ellipse cx="60" cy="48" rx="48" ry="9" fill="#e9b55a" stroke="#12479e" stroke-width="4"/><path d="M28 47q8-5 16 0t16 0 16 0 14 0" stroke="#fff6df" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="44" r="3" fill="#4d8b31"/><circle cx="74" cy="51" r="3" fill="#4d8b31"/><circle cx="36" cy="51" r="2.500" fill="#d92d1c"/>
<g class="binh"><circle class="mat" cx="47" cy="82" r="4.500" fill="#1a1d28"/><circle class="mat" cx="73" cy="82" r="4.500" fill="#1a1d28"/></g><path class="cuoi" d="M41 84q6-8 12 0M67 84q6-8 12 0" stroke="#1a1d28" stroke-width="4" fill="none" stroke-linecap="round"/><path class="mieng" d="M53 91q7 7 14 0" stroke="#1a1d28" stroke-width="4" fill="none" stroke-linecap="round"/><path class="meu" d="M53 95q7-7 14 0" stroke="#1a1d28" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="36" cy="90" r="5" fill="#f2937c" opacity=".7"/><circle cx="84" cy="90" r="5" fill="#f2937c" opacity=".7"/></g></svg>`;
const bat = v => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="53" r="45" fill="#000" opacity=".13"/><circle cx="50" cy="49" r="45" fill="#fff"/><circle cx="50" cy="49" r="42" fill="none" stroke="#12479e" stroke-width="5"/><circle cx="50" cy="49" r="35.500" fill="none" stroke="#6f97dc" stroke-width="3" stroke-dasharray="7 4.150"/>${v === 'day' ? '<circle cx="50" cy="49" r="32" fill="#e3a744"/><path d="M26 44q9-9 18 0t18 0 13 0M27 55q9-9 18 0t18 0 12-1M34 65q8-7 16 0t16-1" stroke="#fff3d6" stroke-width="4.500" fill="none" stroke-linecap="round"/><ellipse cx="42" cy="37" rx="11" ry="6.500" fill="#a8553a" transform="rotate(-20 42 37)"/><ellipse cx="60" cy="41" rx="11" ry="6.500" fill="#8f4430" transform="rotate(16 60 41)"/><g fill="#4d8b31"><circle cx="34" cy="56" r="3.200"/><circle cx="52" cy="60" r="3.200"/><circle cx="67" cy="56" r="3.200"/><circle cx="51" cy="26" r="3.200"/></g><circle cx="69" cy="34" r="2.800" fill="#d92d1c"/><circle cx="43" cy="69" r="2.800" fill="#d92d1c"/>' : `<circle cx="50" cy="49" r="30" fill="#e8eef8"/><path d="M23 62a30 30 0 0 0 57-13q-4 24-30 24-17 0-27-11z" fill="#d3ddec"/>` + (v === 'on' ? '<text x="50" y="60" text-anchor="middle" font-family="Phudu,sans-serif" font-weight="800" font-size="29" fill="#d92d1c">ÔN</text>' : `<g fill="#5d87d2">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="50" cy="38" rx="5" ry="8.500" transform="rotate(${i * 60} 50 49)"/>`).join('')}</g><circle cx="50" cy="49" r="4.500" fill="#f6c13a"/>`)}</svg>`;
const khu = c => `<svg class="khu" viewBox="${KHUNG[c]}" aria-hidden="true">${KHU[c]}</svg>`;

/* ---------- lộ trình ---------- */
const LECH = [0, 58, 80, 34, -34, -80, -52];
let mo = null; // chương nào đang mở trên phố
function veHoc() {
  const d = bo(), n = d || tiep(); if (!mo) mo = new Set([n ? chuong(n) : 1]); const da = DS.filter(b => xong[b.id]).length, moiToanh = !da && !d, nen = DS.some(b => chuong(b) === 1 && xong[b.id]);
  $('#moi').innerHTML = `${to(da ? 'vui' : '')}<div><p>${!n ? 'Ăn sạch cả phố rồi. Muốn ôn lại thì bấm vào bát bất kỳ.' : d ? `Đang ăn dở, tới màn ${dang.vi[d.id] + 1} trên ${dungBai(d).length}:` : moiToanh ? 'Chưa biết gì về hệ điều hành cũng học được. Mỗi bài là một bát phở. Bát đầu tiên:' : `Đã ăn ${da} trên ${DS.length} bát. Bài tiếp theo:`}</p><b>${n ? n.t : 'Hết phố!'}</b></div><a class="chinh" href="${n ? link(n) : '#thi'}">${n ? (moiToanh ? 'Bắt đầu' : 'Học tiếp') : 'Ôn thi'}</a>`;
  $('#cach').innerHTML = `<details${moiToanh ? ' open' : ''}><summary>Cách học trang này</summary><ol><li>Học lần lượt từ trên xuống. Mỗi bài chia thành nhiều màn, <b>mỗi màn một ý</b>. Nghỉ giữa chừng thì lần sau vào lại đúng chỗ đó.</li><li>Đọc lời giải thích, xem hình chạy, rồi bấm thử. Bấm vào một dòng chữ thì hình chạy đúng đoạn của dòng đó.</li><li>Gặp chữ <span class="tu-mau">gạch chấm bên dưới</span> thì bấm vào, nghĩa hiện ra ngay tại chỗ.</li><li>Trả lời sai không sao: có lời giải thích, và câu đó sẽ hỏi lại ở cuối bài.</li><li>Cuối bài có phần <b>Ghi vào vở</b>, nên chép tay. Hết chương thì ăn bát <b>ÔN</b>, rồi sang <a href="#thi">Ôn thi</a> làm bài tập và tập trả lời tự luận.</li></ol></details>${moiToanh ? '<p>Đã biết CPU, RAM, ổ đĩa là gì rồi thì <a href="#p-2">bắt đầu từ chương 2</a> cũng được.</p>' : !nen && n && chuong(n) !== 1 ? '<p>Có thêm <a href="#p-1">chương 1</a> giải thích CPU, RAM, file, byte từ con số không. Thấy chương sau khó thì học chương này trước.</p>' : ''}`;
  $('#duong').innerHTML = CHUONG.map(c => {
    const L = DS.filter(b => chuong(b) === c), k = L.filter(b => xong[b.id]).length, H = 152, pts = L.map((_, i) => [168 + LECH[i % 7], 62 + i * H]), hien = mo.has(c);
    const d = pts.map(([x, y], i) => i ? `C${pts[i - 1][0]} ${pts[i - 1][1] + 78} ${x} ${y - 78} ${x} ${y}` : `M${x} ${y}`).join('');
    const vi = L.findIndex((_, i) => LECH[i % 7] >= 58), v2 = L.findIndex((_, i) => LECH[i % 7] <= -52);
    return `<section class="doan ${CH[c].mau}" id="p${c}"><header><div><span class="bien">${CH[c].ten}<b>${c}</b></span><h2>${CH[c].mon}</h2><p>${k === L.length ? 'Đã ăn hết ' + k + ' bát' : `${k} / ${L.length} bát`}${c === 1 ? ', dành cho người chưa biết gì' : ''}</p></div>${khu(c)}<button data-mo="${c}" aria-expanded="${hien}"><i class="an">${hien ? 'Thu gọn' : 'Mở'} chương ${c}</i></button></header>
    ${hien ? `<p class="toi-so"><a class="phu" href="#so-${c}">Lý thuyết</a>${c > 1 ? `<a class="phu" href="#thi-bt-${c}">Bài tập</a><a class="phu" href="#thi-tl-${c}">Tự luận</a>` : ''}</p><ol style="height:${L.length * H + 6}px"><svg class="loi-di" viewBox="0 0 336 ${L.length * H}" aria-hidden="true"><path d="${d}"/></svg>${vi >= 0 ? `<li class="canh" style="top:${pts[vi][1] - 14}px;left:0" aria-hidden="true">${CANH[c][0]}</li>` : ''}${v2 >= 0 ? `<li class="canh phai" style="top:${pts[v2][1] - 20}px;right:0" aria-hidden="true">${CANH[c][1]}</li>` : ''}
    ${L.map((b, i) => `<li style="left:${pts[i][0]}px;top:${pts[i][1]}px"><a class="nut-bai ${xong[b.id] ? 'xong' : b === n ? 'nay' : ''}" href="${link(b)}">${b === n ? `<svg class="khoi" viewBox="0 0 60 34" aria-hidden="true"><g class="hoi" fill="none" stroke="var(--hoi)" stroke-width="5" stroke-linecap="round"><path d="M16 32q-8-9 0-20"/><path d="M30 28q8-9 0-20"/><path d="M44 32q-8-9 0-20"/></g></svg>` : ''}${bat(xong[b.id] ? 'day' : b.on ? 'on' : '')}<span>${b.t}</span>${b.on ? '' : `<small>${xong[b.id] ? 'đã học' : dang.vi[b.id] > 0 ? 'đang dở' : phut(b) + ' phút'}</small>`}<i class="an">${xong[b.id] ? ', đã học' : b === n ? ', bài tiếp theo' : ''}</i></a></li>`).join('')}</ol>` : ''}</section>`;
  }).join('');
  $('#dem').textContent = `${da} / ${DS.length} bát`; $('#dem-b').style.width = da / DS.length * 100 + '%';
}

$('#duong').addEventListener('click', e => { const b = e.target.closest('[data-mo]'); if (!b) return; const c = +b.dataset.mo; mo.has(c) ? mo.delete(c) : mo.add(c); veHoc(); $(`[data-mo="${c}"]`).focus({ preventScroll: true }); });

/* ---------- từ điển: chữ gạch chấm, bấm vào là hiện nghĩa tại chỗ ---------- */
const TRA = new Map(); let RE_TU = null;
try {
  const L = TU_DS.flatMap(([k, , m]) => m ? m.split('|').map(x => [x, k]) : []).sort((a, b) => b[0].length - a[0].length); L.forEach(([x, k]) => TRA.set(x.toLowerCase(), k));
  RE_TU = new RegExp('(?<![\\p{L}\\p{N}_/.-])(?:' + L.map(x => x[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\p{N}_-])', 'giu');
} catch { }   // trình duyệt quá cũ thì thôi gạch chấm, vẫn còn trang Từ điển
// muc: mục đang đọc ('2-1.0') hoặc bài đang học ('2-1'). Từ vừa dạy ở chính bài đó thì không gạch chấm nữa, cho đỡ rối.
function ganTu(goc, muc = '9-9', cauHoi = false) {
  if (!RE_TU || !goc) return; const da = new Set(), [bai, so = 99] = muc.split('.'), ch = +muc[0]; for (const k in TU) { const [b, i] = TU[k].b.split('.'); if (b === bai && +i <= +so) da.add(k); }
  // chữ in đậm trong mục là từ đang được giảng, không cần tra
  goc.querySelectorAll('b').forEach(b => { for (const m of b.textContent.matchAll(RE_TU)) da.add(TRA.get(m[0].toLowerCase())); });
  const cam = 'button,a,code,pre,svg,summary,th,.dn>b,.hd,.sim,.nhan,[data-no]' + (cauHoi ? '' : ',h1,h2,h3'), W = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() && !n.parentElement.closest(cam) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT }), N = [];
  while (W.nextNode()) N.push(W.currentNode);
  N.forEach(n => {
    const t = n.nodeValue; let i = 0, f = null;
    for (const m of t.matchAll(RE_TU)) { const k = TRA.get(m[0].toLowerCase()); if (!k || da.has(k) || TU[k].den < ch) continue; da.add(k); f ||= document.createDocumentFragment(); f.append(t.slice(i, m.index)); i = m.index + m[0].length; const n = nutTu(k, m[0]), dau = t.slice(i).match(/^[.,;:)!?”]+/); if (dau) { const g = document.createElement('span'); g.className = 'dinh'; g.append(n, dau[0]); f.append(g); i += dau[0].length; } else f.append(n); }
    if (f) { f.append(t.slice(i)); n.replaceWith(f); }
  });
}
function nutTu(k, chu) { const b = document.createElement('button'); b.type = 'button'; b.className = 'tu'; b.dataset.tu = k; b.textContent = chu || TU[k].t; return b; }
const nghia = document.createElement('div'); nghia.id = 'nghia'; nghia.hidden = true; nghia.setAttribute('aria-live', 'polite'); if ('popover' in nghia) nghia.popover = 'manual'; let chuTu = null;
function dongNghia() { if (nghia.hidden) return; try { nghia.hidePopover?.(); } catch { } nghia.hidden = true; chuTu?.removeAttribute('aria-expanded'); chuTu = null; }
function moNghia(b) {
  const t = TU[b.dataset.tu], cu = chuTu; dongNghia(); if (cu === b) return;
  nghia.innerHTML = `<b>${t.t}</b><p>${t.n}</p>${t.b ? `<button type="button" data-doc="${t.b}">Đọc kỹ hơn</button>` : ''}`; ($('dialog[open]') || document.body).append(nghia); nghia.hidden = false; try { nghia.showPopover?.(); } catch { }
  const r = b.getBoundingClientRect(), w = nghia.offsetWidth, h = nghia.offsetHeight, duoi = r.bottom + h + 16 < innerHeight;
  nghia.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + 'px'; nghia.style.top = (duoi ? r.bottom + 9 : Math.max(8, r.top - h - 9)) + 'px'; chuTu = b; b.setAttribute('aria-expanded', 'true');
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('.tu'), d = e.target.closest?.('[data-doc]');
  if (b) { e.preventDefault(); return moNghia(b); }
  if (d) { dongNghia(); const [id, i] = d.dataset.doc.split('.'); return moSach(BAI.find(x => x.id === id), +i); }
  if (!nghia.contains(e.target)) dongNghia();
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !nghia.hidden) { const b = chuTu; dongNghia(); b?.focus({ preventScroll: true }); e.preventDefault(); e.stopPropagation(); } }, true);
addEventListener('scroll', dongNghia, { passive: true, capture: true }); addEventListener('resize', dongNghia);

/* ---------- lý thuyết ---------- */
for (const k in LY) LY[k].forEach((m, i) => { m.id = `${k}.${i}`; });
const nguon = s => !s ? 'Phần nền, slide không có' : /^\d/.test(s) ? 'Slide ' + s : 'Theo ' + s;
const lyDong = (y, i) => typeof y === 'string' ? `<p data-r="${i}">${y}</p>` : Array.isArray(y) ? `<div class="dn" data-r="${i}"><b>${y[0]}</b><span>${y[1]}</span></div>` : y.l ? `<ol>${y.l.map((x, j) => `<li data-r="${i}.${j}">${x}</li>`).join('')}</ol>` : `<div class="scroll"><table><thead><tr>${y.b[0].map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${y.b[1].map((d, j) => `<tr data-r="${i}.${j}">${d.map((x, k) => k ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const maNgan = h => h.replace(/<code>([^<]{1,20})<\/code>/g, '<code class="ngan">$1</code>');   // lệnh ngắn thì không cho xuống dòng ở giữa
const lyMuc = (m, h = 'h3') => maNgan(`<section class="ly" data-muc="${m.id}"><header><${h}>${m.t}</${h}><small>${nguon(m.s)}</small></header>${m.de ? `<p class="de-ly">${m.de}</p>` : ''}${Dong.khung(m.h)}<div class="ly-chu">${m.y.map(lyDong).join('')}${m.vd ? `<div class="vd"><b class="nhan">Ví dụ</b><div>${m.vd}</div></div>` : ''}${(m.hoi || []).map(([q, a]) => `<details class="vi"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`);
const veMau = (m, k) => `<div class="de-bai">${m.de}</div><ol class="buoc-mau">${m.b.slice(0, k).map(([t, x]) => `<li><b>${t}</b><div>${typeof x === 'function' ? x() : x}</div></li>`).join('')}</ol>`;
const veVo = b => `<ol class="vo">${b.vo.map(x => `<li>${x}</li>`).join('')}</ol>`;
const veVai = id => VAI[id] ? `<dl class="vai"><div><dt>Trong phim</dt><dd>Trong máy</dd></div>${VAI[id].map(([a, b]) => `<div><dt>${a}</dt><dd>${/^[A-Z]{2}/.test(b) ? b : b[0].toLowerCase() + b.slice(1)}</dd></div>`).join('')}</dl>` : '';
const phimBai = b => { const s = b.b.find(x => x.phim), p = s && Phim.PHIM.find(p => p.id === s.phim); return p ? `<details class="tg phim-o" data-phim="${p.id}"><summary>Phim mở đầu: ${p.t}</summary><div></div></details>` : ''; };
$$('.ly-cho').forEach(d => {
  d.classList.add('rong');   // màn rộng: hình một bên, chữ một bên
  const L = BAI.filter(b => b.id[0] === d.dataset.c);
  d.innerHTML = `<nav class="muc-luc" aria-label="Các bài trong chương">${L.map(b => `<button type="button" data-toi="${b.id}">${b.t}</button>`).join('')}</nav>` + L.map(b => `<div class="ly-bai" id="ly-${b.id}"><p class="ly-ten"><a href="#bai-${b.id}">Học bài này</a><b>${b.t}</b></p>${phimBai(b)}${LY[b.id].map(m => lyMuc(m)).join('')}${(MAU[b.id] || []).map((m, i) => `<details class="tg mau-o" data-mau="${b.id}.${i}"><summary>Bài mẫu: ${m.t}</summary><div></div></details>`).join('')}<details class="tg vo-o"><summary>Ghi vào vở</summary><div>${veVo(b)}${b.bay ? `<p class="bay-nho"><b>Bẫy đi thi.</b> ${b.bay}</p>` : ''}</div></details></div>`).join('');
  $$('.ly', d).forEach(m => ganTu(m, m.dataset.muc)); Dong.noi(d);
  d.addEventListener('click', e => { const b = e.target.closest('[data-toi]'); if (b) $('#ly-' + CSS.escape(b.dataset.toi)).scrollIntoView({ block: 'start' }); });
});
$$('.phim-o').forEach(d => d.addEventListener('toggle', () => { const o = d.lastElementChild; if (d.open) Phim.chieu(o, d.dataset.phim); else { Phim.tat(); o.innerHTML = ''; } }));
$$('.mau-o').forEach(d => d.addEventListener('toggle', () => { const o = d.lastElementChild; if (d.open && !o.innerHTML) { const [id, i] = d.dataset.mau.split('.'); o.innerHTML = veMau(MAU[id][+i], 99); } }));
$('#tu-ds').innerHTML = [...TU_DS].sort((a, b) => a[1].localeCompare(b[1], 'vi')).map(([k, t, , n, m]) => `<div class="dn"><b>${t}</b><span>${n}${m ? ` <button type="button" class="lien" data-doc="${m}">Đọc kỹ hơn</button>` : ''}</span></div>`).join('');
function moSach(b, muc) {
  const h = $('#sach'), L = b.on ? BAI.filter(x => +x.id[0] === b.on) : [b]; $('#sach-ten').textContent = b.on ? CH[b.on].mon : b.t; $('#sach-nd').innerHTML = L.flatMap(x => LY[x.id]).map(m => lyMuc(m, 'h2')).join('');
  $$('.ly', $('#sach-nd')).forEach(m => ganTu(m, m.dataset.muc)); Dong.tatHet(); if (!h.open) h.showModal(); $('#sach-nd').scrollTop = 0; Dong.noi($('#sach-nd'));
  if (muc) { const m = $$('.ly', $('#sach-nd'))[muc]; if (m) $('#sach-nd').scrollTop = m.offsetTop - $('#sach-nd').offsetTop; }
}
$('#sach').addEventListener('close', () => { dongNghia(); $('#sach-nd').innerHTML = ''; });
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
const HAI = new Set(['mem', 'state', 'thread', 'cpu', 'coff', 'rag', 'phil', 'page', 'seg', 'rep', 'io', 'dma', 'txt', 'disk', 'alloc', 'term']);   // mô phỏng cao: màn rộng thì nút một bên, hình một bên
const oc = $('#san'), day = $('#day');
function dungBai(b) {
  if (b.on) return onChuong(b.on);
  const L = LY[b.id] || [], M = MAU[b.id] || []; let gan = null;
  return [{ mo: b }, ...b.b.map(s => { if (s.ly !== undefined) { gan = L[s.ly]; return { ly: gan }; } return s.mau !== undefined ? { mau: M[s.mau], k: 0 } : { ...s, xem: gan?.id }; }), { vo: b }];
}
// Ước lượng số phút: đọc khoảng ba chữ một giây, cộng thời gian xem và làm.
const soChu = x => JSON.stringify(x, (k, v) => typeof v === 'function' ? '' : v).replace(/<[^>]+>/g, ' ').split(/\s+/).length;
const phut = b => Math.max(3, Math.round(dungBai(b).reduce((g, s) => g + (s.ly ? soChu([s.ly.de, s.ly.y, s.ly.vd]) / 3 + 15 : s.mau ? soChu(s.mau.b) / 2.5 + 20 : s.phim ? Phim.PHIM.find(p => p.id === s.phim).dai + 20 : s.sim ? 60 : s.vo ? 45 : s.mo ? 15 : 30), 0) / 60));
function moBai(b) {
  const buoc = dungBai(b), i = b.on ? 0 : Math.min(dang.vi[b.id] || 0, buoc.length - 1); cuoi = b;
  R = { b, buoc, i, tiep: i > 0, dung: 0, sai: 0, tot: buoc.filter(x => x.q && !x.doan || x.cap || x.gio || x.xep).length };
  document.body.className = 'trong-bai ' + CH[chuong(b)].mau; veBuoc();
}
function onChuong(c) { const q = ([q, o, a, w, xem]) => ({ q, o, a, w, xem }); const truoc = tron(CHUONG.filter(x => x < c).flatMap(x => ON[x])).slice(0, c > 1 ? 2 : 0); return [...tron(ON[c]).map(q), ...truoc.map(x => ({ ...q(x), cu: 1 }))]; }
const noi_ = () => R.b.on ? R.b.on + '-9' : R.b.id;
function chan(kieu, chu, nut = 'Tiếp tục', mo = true, them = '') {
  day.className = 'day ' + kieu; day.innerHTML = `<div class="in">${!kieu && R?.i > 0 ? '<button class="phu" data-lui>Trước</button>' : ''}${kieu ? to(kieu === 'dung' ? 'mung' : 'buon') : ''}<p aria-live="polite">${chu || ''}</p>${them}<button class="chinh" ${mo ? '' : 'data-cho'}>${nut}</button></div>`;
  $('.chinh', day).onclick = toi; const l = $('[data-lui]', day); if (l) l.onclick = () => { R.i--; veBuoc(); };
  if (kieu) ganTu($('p', day), noi_());
}
function toi() { if (!R) return; const s = R.buoc[R.i]; if (s.mau && s.k < s.mau.b.length) return moMau(s, s.k + 1); R.i++; R.tiep = false; if (R.i >= R.buoc.length) hetBai(); else veBuoc(); }
function tinh(s, dungLanDau) { if (s.tinh || s.doan) return; s.tinh = 1; if (dungLanDau) R.dung++; else R.sai++; }
function veBuoc() {
  Lab.seen = null; traLab(); Phim.tat(); Dong.tatHet(); dongNghia(); const s = R.buoc[R.i], n = R.buoc.length; $('#vach').style.width = R.i / n * 100 + '%'; $('#vach').parentNode.setAttribute('aria-valuenow', Math.round(R.i / n * 100)); $('#man').textContent = `${R.i + 1} / ${n}`;
  if (!R.b.on) { dang.vi[R.b.id] = R.i; dang.cuoi = R.b.id; luu(); }
  oc.className = 'san'; let h = ''; const de = (t, p) => `<h1 tabindex="-1">${t}</h1>${p ? `<p class="dan">${p}</p>` : ''}`, nh = t => `<p class="nhan">${t}</p>`;
  if (s.mo) h = `<div class="mo-bai">${to('vui')}<div><h1 tabindex="-1">${s.mo.t}</h1><p class="dan">${n} màn, khoảng ${phut(s.mo)} phút</p></div></div><h2>Học xong mày trả lời được</h2><ul class="muc-tieu">${s.mo.hoc.map(x => `<li>${x}</li>`).join('')}</ul>${s.mo.nho ? '<p class="nho">Bài này dùng lại mấy từ: <span></span>. Quên từ nào thì bấm vào từ đó.</p>' : ''}`;
  else if (s.ly) h = `<div class="trang-ly">${lyMuc(s.ly, 'h1').replace('<h1>', '<h1 tabindex="-1">')}</div>`;
  else if (s.phim) h = nh('Xem phim để hình dung trước') + de(s.h) + `<div class="xem-phim">${veVai(s.phim)}<div id="cho"></div></div>`;
  else if (s.mau) h = `<div class="trang-mau">${nh('Bài mẫu')}<h1 tabindex="-1">${s.mau.t}</h1><div class="mau-nd"></div></div>`;
  else if (s.sim) h = nh('Tự tay thử') + de(s.h, s.p) + (s.viec ? `<div class="viec"><p><b>Nhiệm vụ:</b> ${s.viec[0]}</p>${s.goi ? '<button type="button" data-goi>Gợi ý</button>' : ''}</div><ol class="goi-y" aria-live="polite"></ol>` : '') + '<div id="cho"></div>';
  else if (s.q) h = nh(s.doan ? 'Đoán thử, sai cũng không sao' : s.cu ? 'Câu của chương trước' : s.lai ? 'Làm lại câu lúc nãy' : 'Kiểm tra nhanh') + `<div class="hoi-dap">${to()}<h1 tabindex="-1">${s.q}</h1></div><div class="chon">${s.o.map((o, i) => `<button data-i="${i}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`;
  else if (s.cap) h = nh('Nối cặp') + de(s.cap, 'Bấm một ô bên trái, rồi bấm ô khớp với nó bên phải.') + `<div class="cap"><div>${tron(s.doi.map((d, i) => `<button data-t="${i}">${d[0]}</button>`)).join('')}</div><div>${tron(s.doi.map((d, i) => `<button data-p="${i}">${d[1]}</button>`)).join('')}</div></div>`;
  else if (s.gio) h = nh('Chia vào hai giỏ') + de(s.gio, 'Đọc thẻ màu xanh, rồi bấm vào giỏ đúng với nó.') + '<div class="gio"></div>';
  else if (s.xep) h = nh('Xếp thứ tự') + de(s.xep, s.dan || 'Bấm lần lượt, bắt đầu từ việc xảy ra đầu tiên.') + `<ol class="xep-ra"></ol><div class="xep">${tron(s.day.map((d, i) => `<button data-i="${i}">${d}</button>`)).join('')}</div>`;
  else if (s.vo) h = `<div class="ghi">${to('vui')}<div><h1 tabindex="-1">Ghi vào vở</h1><p class="dan">Chép tay mấy dòng này. Gấp vở lại mà vẫn tự nói ra được thì coi như xong bài.</p></div></div>${veVo(s.vo)}<p><button type="button" class="phu" data-chep>Sao chép thành chữ</button></p>${s.vo.bay ? `<div class="bay-thi"><b>Bẫy đi thi</b><p>${s.vo.bay}</p></div>` : ''}`;
  oc.innerHTML = (R.tiep ? '<p class="tiep-tu">Tiếp từ chỗ lần trước. <button type="button" class="lien" data-lai>Học lại từ đầu</button></p>' : '') + h; $('h1', oc)?.focus({ preventScroll: true }); scrollTo(0, 0); oc.classList.toggle('rong', !!(s.ly || s.phim || HAI.has(s.sim))); day.classList.remove('rong');
  const c = noi_(); if ($('[data-lai]', oc)) $('[data-lai]', oc).onclick = () => { R.i = 0; R.tiep = false; veBuoc(); };
  if (s.mo) { const o = $('.nho span', oc); s.mo.nho?.forEach((k, i) => o.append(...(i ? [', '] : []), nutTu(k))); chan('', '', 'Vào bài'); }
  else if (s.ly) { ganTu($('.ly', oc), s.ly.id); Dong.noi(oc); chan('', ''); day.classList.add('rong'); }
  else if (s.phim) { ganTu($('.vai', oc), c); Phim.chieu($('#cho'), s.phim); chan('', ''); day.classList.add('rong'); }
  else if (s.mau) moMau(s, s.k);
  else if (s.sim) { [$('.dan', oc), $('.viec p', oc)].forEach(e => ganTu(e, c)); muonLab(s.sim, $('#cho'), s.dat); s.ok = false; chan('', '', 'Bỏ qua'); $('.chinh', day).classList.add('phu'); day.classList.toggle('rong', HAI.has(s.sim)); goiY(s); Lab.seen = id => { if (id === s.sim && s.viec && !s.ok && s.viec[1](S[id])) { s.ok = true; $('.viec', oc).classList.add('ok'); $('[data-goi]', oc)?.remove(); chan('dung', '<b>Xong nhiệm vụ.</b> Cứ nghịch tiếp, chán thì sang màn sau.'); day.classList.toggle('rong', HAI.has(s.sim)); } }; }
  else if (s.q) { s.xg = 0; if (!R.b.on) ganTu($('.hoi-dap', oc), c, true); chan('', '', '', false, s.lai || R.b.on ? '' : nutDoc(s)); $$('.chon button', oc).forEach(b => b.onclick = () => traLoi(+b.dataset.i)); }
  else if (s.cap) { chan('', '', '', false, nutDoc(s)); noiCap(s); }
  else if (s.gio) { chan('', '', '', false, nutDoc(s)); chiaGio(s); }
  else if (s.xep) { chan('', '', '', false, nutDoc(s)); xepBuoc(s); }
  else if (s.vo) { chan('', '', 'Xong bài'); $('[data-chep]', oc).onclick = async e => { const b = e.currentTarget, t = `${s.vo.t}\n` + $$('.vo li', oc).map((x, i) => `${i + 1}. ${x.textContent}`).join('\n'); try { await navigator.clipboard.writeText(t); b.textContent = 'Đã sao chép'; } catch { const r = document.createRange(); r.selectNodeContents($('.vo', oc)); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Đã bôi đen, bấm Ctrl + C'; } }; }
  else chan('', '');
}
// Bài mẫu: mỗi lần bấm hiện thêm một bước, để kịp tự nghĩ trước.
function moMau(s, k) {
  const cu = s.k; s.k = k; const o = $('.mau-nd', oc), het = k >= s.mau.b.length;
  o.innerHTML = veMau(s.mau, k) + (k ? '' : '<p class="dan">Lấy giấy ra tự làm thử đã, rồi hãy bấm xem từng bước.</p>'); ganTu(o, noi_()); chan('', '', het ? 'Tiếp tục' : k ? 'Xem bước tiếp' : 'Xem bước đầu');
  if (!het) { const b = document.createElement('button'); b.className = 'phu'; b.textContent = 'Hiện hết'; b.onclick = () => moMau(s, s.mau.b.length); $('.chinh', day).before(b); }
  if (k > cu && k) { const b = $('.buoc-mau', o).children[Math.min(cu, k - 1)]; b.classList.add('moi'); const r = b.getBoundingClientRect(), y = innerHeight - day.offsetHeight - 16; if (r.bottom > y) scrollBy({ top: Math.min(r.bottom - y, r.top - 90), behavior: 'smooth' }); }
}
function goiY(s) { const b = $('[data-goi]', oc); let k = 0; if (b) b.onclick = () => { $('.goi-y', oc).insertAdjacentHTML('beforeend', `<li>${s.goi[k++]}</li>`); if (k >= s.goi.length) b.remove(); else b.textContent = 'Gợi ý nữa'; }; }
const nutDoc = s => s.xem ? `<button type="button" class="phu doc-lai" data-doc="${s.xem}">Đọc lại phần này</button>` : '';
function traLoi(i) {
  const s = R.buoc[R.i]; if (s.xg) return; s.xg = 1; const d = i === s.a;
  $$('.chon button', oc).forEach((b, j) => { b.classList.toggle('dung', j === s.a); b.classList.toggle('sai', j === i && !d); b.setAttribute('aria-disabled', 'true'); });
  $('.hoi-dap .toto', oc).setAttribute('class', 'toto ' + (d ? 'mung' : 'buon'));
  if (!s.lai) tinh(s, d);
  if (!d && !s.doan && !s.hen) { s.hen = 1; const l = { q: s.q, o: s.o, a: s.a, w: s.w, xem: s.xem, lai: 1 }, v = R.buoc.findIndex(x => x.vo); if (v < 0) R.buoc.push(l); else R.buoc.splice(v, 0, l); $('#man').textContent = `${R.i + 1} / ${R.buoc.length}`; }
  chan(d ? 'dung' : 'sai', `<b>${d ? 'Đúng rồi.' : s.doan ? 'Không phải.' : 'Chưa đúng.'}</b> ${s.w}`, 'Tiếp tục', true, d || s.doan ? '' : nutDoc(s)); $('.chinh', day).focus({ preventScroll: true });
}
const rung = b => { b.classList.remove('rung'); void b.offsetWidth; b.classList.add('rung'); };
function ketThucTro(loi) { const s = R.buoc[R.i]; tinh(s, !loi); chan('dung', loi ? `<b>Xong.</b> Nhầm ${loi} lần.` : '<b>Chuẩn, không sai lần nào.</b>', 'Tiếp tục', true, loi ? nutDoc(s) : ''); $('.chinh', day).focus({ preventScroll: true }); }
// Sai hai lần liền thì tô viền ô đúng, để không ai bị kẹt.
const chiDuong = (...b) => { b.forEach(x => x.classList.add('goi')); $('p', day).textContent = 'Gợi ý: ô viền vàng là ô đúng.'; };
function noiCap(s) {
  let chon = null, loi = 0, lien = 0, con = s.doi.length;
  $$('.cap button', oc).forEach(b => b.onclick = () => {
    if (b.classList.contains('khop')) return; const trai = b.dataset.t !== undefined;
    if (!chon || chon.trai === trai) { chon?.b.classList.remove('dang'); chon = { b, trai }; b.classList.add('dang'); return; }
    const ok = (b.dataset.t ?? b.dataset.p) === (chon.b.dataset.t ?? chon.b.dataset.p); chon.b.classList.remove('dang');
    if (ok) { lien = 0; $$('.goi', oc).forEach(x => x.classList.remove('goi')); $('p', day).textContent = ''; [b, chon.b].forEach(x => { x.classList.add('khop', 'm' + (b.dataset.t ?? b.dataset.p)); }); if (!--con) ketThucTro(loi); } else { loi++; rung(b); rung(chon.b); if (++lien === 2) { const t = trai ? b : chon.b; chiDuong(t, $(`[data-p="${t.dataset.t}"]`, oc)); } }
    chon = null;
  });
}
function chiaGio(s) {
  const L = tron(s.mon); let i = 0, loi = 0; const vao = [[], []], g = $('.gio', oc);
  const ve = () => {
    g.innerHTML = `<div class="mon">${i < L.length ? `<b>${L[i][0]}</b><span>còn ${L.length - i} thẻ</span>` : '<b>Hết thẻ rồi</b>'}</div><div class="hai">${s.ten.map((t, k) => `<button data-k="${k}"><b>${t}</b>${vao[k].map(x => `<i>${x}</i>`).join('')}</button>`).join('')}</div>`;
    $$('button', g).forEach(b => b.onclick = () => { if (i >= L.length) return; const k = +b.dataset.k; if (k === L[i][1]) { vao[k].push(L[i][0]); i++; ve(); if (i === L.length) ketThucTro(loi); else $(`[data-k="${k}"]`, g).focus({ preventScroll: true }); } else { loi++; rung(b); } });
  }; ve();
}
function xepBuoc(s) {
  let k = 0, loi = 0, lien = 0; $$('.xep button', oc).forEach(b => b.onclick = () => {
    if (+b.dataset.i === k) { lien = 0; $('p', day).textContent = ''; $('.xep-ra', oc).insertAdjacentHTML('beforeend', `<li>${s.day[k]}</li>`); b.remove(); k++; if (k === s.day.length) ketThucTro(loi); } else { loi++; rung(b); if (++lien === 2) chiDuong($(`.xep [data-i="${k}"]`, oc)); }
  });
}
function hetBai() {
  traLab(); Phim.tat(); dongNghia(); const b = R.b; xong[b.id] = 1; delete dang.vi[b.id]; if (dang.cuoi === b.id) delete dang.cuoi; luu(); mo = null; veHoc(); const n = tiep(), i = DS.indexOf(b), ke = DS[i + 1] && !xong[DS[i + 1].id] ? DS[i + 1] : n; $('#vach').style.width = '100%'; $('#man').textContent = 'Xong';
  const roi = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 9) * .13}s;background:${['#4d8b31', '#d92d1c', '#f6c13a', '#12479e'][i % 4]}"></i>`).join('');
  oc.className = 'san het'; oc.innerHTML = `<div class="roi" aria-hidden="true">${roi}</div><div class="to-bat">${bat('day')}</div><h1 tabindex="-1">Hết bát!</h1><p class="dan">${b.t}${R.tot ? `. Đúng ngay lần đầu ${R.dung} trên ${R.tot}.` : ''}</p>${ke ? `<p class="dan">Bát kế tiếp: <b>${ke.t}</b></p>` : ''}`;
  $('h1', oc).focus({ preventScroll: true }); const c = chuong(b); R = null; Lab.seen = null;
  chan('', b.on > 1 ? `<a href="#thi-bt-${b.on}">Làm bài tập chương ${b.on}</a>` : ke ? `<a href="#p-${c}">Về phố</a>` : '', ke ? 'Ăn tiếp' : 'Về phố'); $('.chinh', day).onclick = () => { location.hash = ke ? link(ke) : '#hoc'; };
}
addEventListener('keydown', e => { if (!document.body.classList.contains('trong-bai') || $('#sach').open || e.target.matches('input,select,textarea') || e.metaKey || e.ctrlKey) return; const s = R?.buoc[R.i]; if (s?.q && !s.xg && +e.key >= 1 && +e.key <= s.o.length) traLoi(+e.key - 1);
  if (s?.ly && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { const h = $('.hd', oc)?._h; if (h) { h.buoc(e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); } }
  if (e.key === 'Enter' && s && !e.target.closest('button,a,summary') && !$('[data-cho]', day) && !(s.sim && !s.ok)) toi(); });

/* ---------- sổ tay ---------- */
$('#cap').innerHTML = CAP.map(r => `<tr>${r.map((x, i) => { const [a, ...b] = x.split(': '); return `<td data-l="${i ? 'Khác với' : 'Khái niệm'}"><b>${a}</b>: ${b.join(': ')}</td>`; }).join('')}</tr>`).join('');
$('#da2').innerHTML = Lab.da2(); $('#da5').innerHTML = Lab.da5();
const khongDau = t => t.replace(/\u00a0/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const MUC = $$('#so-ds .de-ly, #so-ds .ly-chu>p, #so-ds .dn, #so-ds .vd, #so-ds .vi, #so-ds li, #so-ds tbody tr, #so-ds .tg>div>p').map(e => [e, khongDau(e.textContent)]); let moSan = null;
$('#tim').addEventListener('input', e => {
  const q = khongDau(e.target.value.trim()), D = $$('#so-ds details'); if (q && !moSan) moSan = D.map(d => d.open);
  if (!q) { if (moSan) D.forEach((d, i) => { d.open = moSan[i]; d.hidden = false; }); moSan = null; MUC.forEach(m => { m[0].hidden = false; }); $$('#so-ds .ly, #so-ds .ly-bai').forEach(x => { x.hidden = false; }); $('#tim-kq').textContent = ''; return; }
  let n = 0; MUC.forEach(m => { const ok = m[1].includes(q); m[0].hidden = !ok; n += ok; });
  $$('#so-ds .ly, #so-ds .ly-bai').forEach(x => { x.hidden = !MUC.some(m => !m[0].hidden && x.contains(m[0])); });
  D.reverse().forEach(d => { const co = MUC.some(m => !m[0].hidden && d.contains(m[0])); d.hidden = !co; d.open = co; }); $('#tim-kq').textContent = n ? `${n} chỗ có “${e.target.value.trim()}”` : 'Không thấy. Thử từ ngắn hơn, có dấu hay không dấu đều được.';
});

/* ---------- ôn thi: bài tập, tự luận, đêm trước hôm thi ---------- */
let thi = { bt: {}, tl: {} }; try { thi = { bt: {}, tl: {}, ...JSON.parse(localStorage.getItem('hdh-thi') || 'null') }; } catch { }
const luuThi = () => { try { localStorage.setItem('hdh-thi', JSON.stringify(thi)); } catch { } };
$('#thi-nhanh').append(...$('#so-on>div').childNodes); $('#so-on').remove();
let thiC = +(dang.cuoi || '2')[0]; if (!(thiC > 1)) thiC = 2;
const boDau = t => khongDau(t).replace(/[^a-z0-9]+/g, ' ').trim(), soTu = (t, nguyen) => { const m = t.replace(/−/g, '-').replace(nguyen ? /(\d)[ .](?=\d{3}(\D|$))/g : /$^/, '$1').match(/-?\d+(?:[.,]\d+)?/); return m ? +m[0].replace(',', '.') : NaN; };
// Chấm một ô: số (sai số làm tròn 0,02), nhóm chữ cái không kể thứ tự, dãy số theo thứ tự, hoặc chữ.
function cham(go, da) {
  if (Array.isArray(da)) return da.some(x => cham(go, x)); if (typeof da === 'number') { const v = soTu(go, Number.isInteger(da)); return Math.abs(v - da) <= (Number.isInteger(da) ? 1e-9 : .021); }
  if (/^[A-Z]+$/.test(da)) return [...new Set(go.replace(/và/gi, ' ').toUpperCase().replace(/[^A-Z]/g, ''))].sort().join('') === da; if (/^\d/.test(da)) return (go.match(/\d+/g) || []).join(' ') === da; const g = boDau(go), w = boDau(da); return g === w || g.startsWith(w + ' ') || (w === 'co' && g === 'duoc') || (w === 'khong' && g === 'khong duoc');
}
const chuThi = x => typeof x === 'function' ? x() : x, demThi = (k, c) => k === 'bt' ? [BT.filter(b => b.c === c && b.o.length && thi.bt[b.id]).length, BT.filter(b => b.c === c && b.o.length).length] : [LUAN.filter(l => l[0] === c && thi.tl[l[2]]).length, LUAN.filter(l => l[0] === c).length];
function veDemThi(k) { const [a, n] = demThi(k, thiC); $('#thi-dem').textContent = k === 'bt' ? `Đã làm đúng ${a} trên ${n} bài.` : `Đã thuộc ${a} trên ${n} câu.`; $$('#thi-ch a').forEach(x => { const [p, q] = demThi(k, +x.dataset.c); x.classList.toggle('du', p === q); }); }
function veThi(k, c) {
  thiC = c || thiC; const nh = k === 'nhanh'; $('#thi-nhanh').hidden = !nh; $('#thi-ds').hidden = $('#thi-ch').hidden = $('#thi-dem').hidden = nh;
  $$('#thi-loai a').forEach(a => a.dataset.k === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); $('#v-thi').className = 'view ' + (nh ? 'c0' : CH[thiC].mau);
  $('#thi-dan').textContent = { bt: 'Lấy giấy ra làm, gõ đáp số vào ô rồi bấm Kiểm tra. Bí mới mở lời giải. Có đủ mọi bài tập trong slide.', tl: 'Tự nói ra thành lời trước, rồi mới mở ý trả lời để so. Thiếu ý nào thì đọc lại mục đó.', nhanh: 'Công thức, những cặp hay nhầm và đáp án gọn. Đọc lướt lần cuối.' }[k]; if (nh) return;
  $('#thi-ch').innerHTML = CHUONG.slice(1).map(x => `<a href="#thi-${k}-${x}" data-c="${x}"${x === thiC ? ' aria-current="true"' : ''}><b>${x}</b>${CH[x].mon}</a>`).join('');
  $('#thi-ds').innerHTML = k === 'bt' ? BT.filter(b => b.c === thiC).map((b, i) => `<details class="bt" data-bt="${b.id}"${thi.bt[b.id] ? ' data-xong' : ''}><summary><b>${i + 1}. ${b.t}</b><small>${b.n}</small></summary><div></div></details>`).join('') : LUAN.filter(l => l[0] === thiC).map((l, i) => `<details class="bt" data-tl="${LUAN.indexOf(l)}"${thi.tl[l[2]] ? ' data-xong' : ''}><summary><b>${i + 1}. ${l[2]}</b><small>Slide ${l[1]}</small></summary><div></div></details>`).join('');
  $$('#thi-ds details').forEach(d => d.addEventListener('toggle', () => { const o = d.lastElementChild; if (!d.open || o.innerHTML) return; d.dataset.bt ? moBt(o, BT.find(b => b.id === d.dataset.bt)) : moTl(o, LUAN[d.dataset.tl]); })); veDemThi(k);
}
function moBt(o, b) {
  o.innerHTML = maNgan(`<div class="de-bai">${chuThi(b.de)}</div>${b.o.length ? `<form class="dap" novalidate>${b.o.map(([t, , dv]) => `<label><span>${t}</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false">${dv ? `<i>${dv}</i>` : ''}</label>`).join('')}<button class="chinh">Kiểm tra</button></form><p class="kq" aria-live="polite"></p>` : ''}<details class="tg giai"><summary>Xem lời giải</summary><div></div></details>`);
  const g = $('.giai', o); g.addEventListener('toggle', () => { const x = g.lastElementChild; if (g.open && !x.innerHTML) x.innerHTML = maNgan(chuThi(b.g)); });
  $('.dap', o)?.addEventListener('submit', e => {
    e.preventDefault(); const I = $$('input', o); if (I.every(x => !x.value.trim())) { $('.kq', o).textContent = 'Chưa gõ đáp số nào.'; I[0].focus(); return; }
    let n = 0; I.forEach((x, i) => { const co = x.value.trim(), ok = co && cham(co, b.o[i][1]); n += !!ok; x.classList.toggle('dung', !!ok); x.classList.toggle('sai', !!co && !ok); x.setAttribute('aria-invalid', co && !ok ? 'true' : 'false'); });
    const het = n === I.length; $('.kq', o).innerHTML = het ? '<b>Đúng hết.</b> Mở lời giải để so cách trình bày.' : `Đúng ${n} trên ${I.length}. Ô viền đỏ là chưa đúng.`; if (het) { thi.bt[b.id] = 1; luuThi(); o.parentNode.setAttribute('data-xong', ''); veDemThi('bt'); }
  });
}
function moTl(o, l) {
  o.innerHTML = maNgan(`<ul class="y-tl">${l[3].map(x => `<li>${x}</li>`).join('')}</ul><p class="hai-nut"><button type="button" class="phu" data-doc="${l[4]}">Đọc kỹ và xem hình</button><button type="button" class="phu" data-thuoc aria-pressed="${!!thi.tl[l[2]]}">${thi.tl[l[2]] ? 'Bỏ đánh dấu' : 'Đã thuộc câu này'}</button></p>`);
  $('[data-thuoc]', o).onclick = e => { const co = !thi.tl[l[2]]; if (co) thi.tl[l[2]] = 1; else delete thi.tl[l[2]]; luuThi(); e.currentTarget.textContent = co ? 'Bỏ đánh dấu' : 'Đã thuộc câu này'; e.currentTarget.setAttribute('aria-pressed', co); o.parentNode.toggleAttribute('data-xong', co); veDemThi('tl'); };
}

/* ---------- chuyển trang ---------- */
const TAB = { hoc: 'hoc', phim: 'phim', lab: 'lab', so: 'so' };
let choSo = 0;
function di() {
  if (!$('#v-so').hidden) choSo = scrollY;
  let h = location.hash.slice(1) || 'hoc'; const cu = h.match(/^c([1-7])$/); if (h === 'quan') h = 'hoc'; if (cu) h = 'p-' + cu[1]; if (h === 'on-thi' || h === 'so-on') h = 'thi-nhanh'; const t0 = h.match(/^thi(?:-(bt|tl|nhanh))?(?:-([2-7]))?$/);
  traLab(); Phim.tat(); Dong.tatHet(); dongNghia(); Lab.seen = null; if (R) { R = null; mo = null; veHoc(); } if ($('#sach').open) $('#sach').close(); document.body.className = ''; const hien = v => $$('.view').forEach(x => { x.hidden = x.id !== v; });
  const b = DS.find(x => link(x) === '#' + h), phim = Phim.PHIM.find(p => 'phim-' + p.id === h), lab = LABF.find(l => 'lab-' + l[1] === h);
  let tab = 'hoc', toi = null;
  if (b) { hien('v-bai'); moBai(b); }
  else if (t0) { hien('v-thi'); tab = 'thi'; veThi(t0[1] || 'bt', +t0[2]); }
  else if (phim) { hien('v-xem'); tab = 'phim'; const i = Phim.PHIM.indexOf(phim), k = Phim.PHIM[(i + 1) % Phim.PHIM.length]; $('#v-xem').className = 'view hep ' + CH[phim.c].mau; $('#v-xem').innerHTML = `<a class="lui" href="#phim">Tất cả phim</a><h1>${phim.t}</h1>${veVai(phim.id)}<div id="rap"></div><div class="hai-nut"><a class="chinh" href="#bai-${BAI.find(b => b.b.some(s => s.phim === phim.id)).id}">Học bài có phim này</a><a class="phu" href="#phim-${k.id}">Phim sau: ${k.t}</a></div>`; Phim.chieu($('#rap'), phim.id); }
  else if (lab) { hien('v-xem'); tab = 'lab'; const i = LABF.indexOf(lab), k = LABF[(i + 1) % LABF.length]; $('#v-xem').className = 'view hep ' + (lab[0] ? CH[lab[0]].mau : 'c0'); $('#v-xem').innerHTML = `<a class="lui" href="#lab">Phòng lab</a><h1>${lab[2]}</h1><p class="dan">${lab[3]}</p><div id="rap"></div><div class="hai-nut"><a class="phu" href="#lab-${k[1]}">Lab sau: ${k[2]}</a>${lab[0] ? `<a class="phu" href="#so-${lab[0]}">Lý thuyết chương ${lab[0]}</a>` : ''}</div>`; muonLab(lab[1], $('#rap'), { ...S[lab[1]], algs: null, che: 0, an: 0, hide: false }); }
  else { const m = h.match(/^(so|p)-(tu|[1-7])$/); tab = m ? (m[1] === 'so' ? 'so' : 'hoc') : TAB[h] || 'hoc'; hien('v-' + tab); if (m) { if (m[1] === 'p' && +m[2] && !mo.has(+m[2])) { mo.add(+m[2]); veHoc(); } toi = $(m[1] === 'so' ? '#so-' + m[2] : '#p' + m[2]); if (m[1] === 'so' && toi) toi.open = true; } }
  $$('#dh a').forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if ('scrollRestoration' in history) history.scrollRestoration = b ? 'manual' : 'auto';
  if (toi) toi.scrollIntoView({ block: 'start' }); else scrollTo(0, h === 'so' ? choSo : 0);   // quay lại sổ lý thuyết thì về đúng chỗ đang đọc
}
addEventListener('hashchange', di);
$('#yen').onclick = () => { const y = document.documentElement.toggleAttribute('data-yen'); try { localStorage.setItem('hdh-yen', y ? '1' : ''); } catch { } if (y) Dong.tatHet(); nutYen(); };
const nutYen = () => { const y = document.documentElement.hasAttribute('data-yen'); $('#yen').setAttribute('aria-pressed', y); $('#yen').textContent = y ? 'Bật chuyển động' : 'Tắt chuyển động'; };
try { if (localStorage.getItem('hdh-yen')) document.documentElement.setAttribute('data-yen', ''); } catch { }

$('#thuong').innerHTML = to(); $('#pho').innerHTML = NEN + '<g class="mai">' + Array.from({ length: 70 }, (_, i) => `<path d="M${(i - 22) * 45} 0h45v26a22.500 16 0 0 1-45 0z" fill="${i % 2 ? '#fff' : '#d92d1c'}"/>`).join('') + '</g>' + BIEN_HIEU + [2, 3, 4, 5, 6, 7].map(c => KHU[c]).join('') + XE;
veHoc(); vePhim(); veLab(); nutYen(); Object.keys(SIM).forEach(k => paint(k));
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ S }));
const khoiDong = d => { for (const k in d?.S || {}) if (S[k]) Object.assign(S[k], d.S[k]); di(); };
if (hot?.ready) hot.ready(khoiDong); else khoiDong(hot?.data);
}
