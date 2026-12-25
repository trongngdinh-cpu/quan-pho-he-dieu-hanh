// Hình động đi kèm từng mục lý thuyết. Máy dựng cảnh + bộ hình vẽ + trình phát nằm ngay trong trang.
// Mỗi hình gồm nhiều cảnh; mỗi cảnh gắn với một dòng chữ (khoá 'i' hoặc 'i.j' trong LY[...].y).
{
/* ---------- bộ hình vẽ, tâm ở (0,0) trừ khi ghi khác ---------- */
const MAU = [0, 1, 2, 3, 4, 5].map(i => `var(--p${i})`), NEN = 'var(--bg)', VIEN = 'var(--vien)', DO = '#d92d1c', XANH = '#12479e';
const chu = (t, z = 20, c = 'var(--ink)', a = 'middle', w = 600) => `<text class="ch" y="${(z * .35).toFixed(1)}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="${w}">${t}</text>`;
const ma = (t, z = 19, c = 'var(--ink)', a = 'start') => `<text class="ch ma" y="${(z * .35).toFixed(1)}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="500">${t}</text>`;
const o = (w, h, t = '', p = {}) => `<rect class="hh" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${p.r ?? 7}" fill="${p.f || NEN}" stroke="${p.s || VIEN}" stroke-width="${p.v ?? 2}"${p.gach ? ' stroke-dasharray="7 6"' : ''}/>${t === '' ? '' : p.ma ? ma(t, p.z || 19, p.c, 'middle') : chu(t, p.z || 20, p.c, 'middle', p.w || 600)}`;
const vung = (w, h, t = '', p = {}) => `<rect class="hh" width="${w}" height="${h}" rx="12" fill="${p.f || NEN}" stroke="${p.s || VIEN}" stroke-width="2"${p.gach ? ' stroke-dasharray="7 6"' : ''}/>${t ? `<g transform="translate(${w / 2} 19)">${chu(t, p.z || 19, p.c || 'var(--mut)')}</g>` : ''}`;
const bien = (w, h, t, z = 21) => `<rect class="hh" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8" fill="${XANH}"/><rect x="${-w / 2 + 4}" y="${-h / 2 + 4}" width="${w - 8}" height="${h - 8}" rx="5" fill="none" stroke="#fff" stroke-width="1.800"/>${chu(t, z, '#fff', 'middle', 700)}`;
const bien2 = (w, h, a, b, z = 19) => bien(w, h, '', z) + `<g transform="translate(0 ${-z * .62})">${chu(a, z, '#fff', 'middle', 700)}</g><g transform="translate(0 ${z * .62})">${chu(b, z, '#fff', 'middle', 700)}</g>`;
const nhan = (t, c = XANH, z = 19) => { const w = [...t].length * z * .56 + 26; return `<rect class="hh" x="${-w / 2}" y="-17" width="${w}" height="34" rx="8" fill="${c}"/>${chu(t, z, '#fff')}`; };
const phieu = (t, c = MAU[0], z = 20) => `<path class="hh" d="M-22-26h44v52l-7.333-5-7.333 5-7.333-5-7.333 5-7.333-5-7.333 5z" fill="${c}"/>${`<g transform="translate(0 -2)">${chu(t, z, '#fff', 'middle', 700)}</g>`}`;
const P = i => phieu('P' + (i + 1), MAU[i]);
const dai = (w, h, c = MAU[0]) => `<rect class="hh" y="${-h / 2}" width="${w}" height="${h}" fill="${c}"/>`;            // thanh, gốc ở mép trái
const cot = (w, h, c = MAU[0]) => `<rect class="hh" x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${c}"/>`;     // cột, gốc ở đáy
const tin = (c = DO) => `<circle class="hh" r="9" fill="${c}" stroke="#fff" stroke-width="2.500"/>`;
const x = (z = 18) => `<circle r="${z}" fill="${DO}"/><path d="M${-z * .4} ${-z * .4}L${z * .4} ${z * .4}M${z * .4} ${-z * .4}L${-z * .4} ${z * .4}" stroke="#fff" stroke-width="${z * .24}" stroke-linecap="round"/>`;
const ok = (z = 18) => `<circle r="${z}" fill="#1c8a4c"/><path d="M${-z * .42} 0L${-z * .1} ${z * .34}L${z * .46} ${-z * .32}" stroke="#fff" stroke-width="${z * .24}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const tron = (r, t, p = {}) => `<circle class="hh" r="${r}" fill="${p.f || NEN}" stroke="${p.s || VIEN}" stroke-width="${p.v ?? 2.5}"/>${t === '' ? '' : chu(t, p.z || 20, p.c)}`;
const net = (d, c = VIEN, w = 3) => `<path class="net" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
// mũi tên toạ độ tuyệt đối, đặt ở (0,0); cong: độ võng
const mui = (x1, y1, x2, y2, c = 'var(--mut)', cong = 0, w = 3) => { const mx = (x1 + x2) / 2 - (y2 - y1) * cong, my = (y1 + y2) / 2 + (x2 - x1) * cong, a = Math.atan2(y2 - my, x2 - mx), q = (r, g) => `${(x2 - Math.cos(a + g) * r).toFixed(1)} ${(y2 - Math.sin(a + g) * r).toFixed(1)}`; return `<path class="net" pathLength="1" d="M${x1} ${y1}Q${mx.toFixed(1)} ${my.toFixed(1)} ${(x2 - Math.cos(a) * 7).toFixed(1)} ${(y2 - Math.sin(a) * 7).toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}"/><path class="dau" d="M${x2} ${y2}L${q(14, .48)}L${q(14, -.48)}z" fill="${c}"/>`; };
const tep = (t = '', c = XANH, w = 62, h = 76) => (c = c === XANH ? 'var(--link)' : c, `<path d="M${-w / 2} ${-h / 2}h${w - 18}l18 18v${h - 18}h${-w}z" fill="${NEN}" stroke="${VIEN}" stroke-width="2.500" stroke-linejoin="round"/><path d="M${w / 2 - 18} ${-h / 2}v18h18" fill="none" stroke="${VIEN}" stroke-width="2.500"/><path d="M${-w / 2 + 10} ${-h / 2 + 26}h${w - 34}M${-w / 2 + 10} ${-h / 2 + 37}h${w - 20}" stroke="${c}" stroke-width="4" opacity=".55"/>${t ? `<g transform="translate(0 ${h / 2 + 14})">${chu(t, 19)}</g>` : ''}`);
const dia = (t = 'Đĩa', w = 84, h = 78) => `<path d="M${-w / 2} ${-h / 2}v${h}a${w / 2} 13 0 0 0 ${w} 0v${-h}z" fill="#7f8da1"/><ellipse cy="${-h / 2}" rx="${w / 2}" ry="13" fill="#c5cfdc"/><path d="M${-w / 2} ${-h / 6}a${w / 2} 13 0 0 0 ${w} 0M${-w / 2} ${h / 6}a${w / 2} 13 0 0 0 ${w} 0" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>${t ? `<g transform="translate(0 ${h / 2 + 28})">${chu(t, 19)}</g>` : ''}`;
const may = (w = 120, h = 84, trong = '') => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="#232a36"/><rect x="${-w / 2 + 6}" y="${-h / 2 + 6}" width="${w - 12}" height="${h - 12}" rx="3" fill="#10141b"/><path d="M-9 ${h / 2}h18v10h14v6h-46v-6h14z" fill="#5d687a"/>${trong}`;
const mayIn = (t = 'Máy in') => `<path d="M-24-34h48v24h-48z" fill="#fff" stroke="${VIEN}" stroke-width="2"/><rect x="-40" y="-14" width="80" height="36" rx="6" fill="#55617a"/><rect x="-26" y="8" width="52" height="7" rx="2" fill="#20262f"/><circle cx="29" cy="-4" r="4" fill="#5fd08a"/>${t ? `<g transform="translate(0 40)">${chu(t, 19)}</g>` : ''}`;
const banPhim = (t = 'Bàn phím') => `<rect x="-44" y="-20" width="88" height="40" rx="6" fill="#55617a"/>${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => r === 2 && c > 0 && c < 5 ? '' : `<rect x="${-38 + c * 13}" y="${-15 + r * 11}" width="10" height="8" rx="2" fill="#dfe5ee"/>`).join('')).join('')}<rect x="-25" y="7" width="49" height="8" rx="2" fill="#dfe5ee"/>${t ? `<g transform="translate(0 36)">${chu(t, 19)}</g>` : ''}`;
const nguoi = (c = MAU[0], t = '') => `<circle cy="-17" r="14" fill="#eab98c"/><path d="M-14-19a14 14 0 0 1 28 0q-7-7-14-7t-14 7z" fill="#2b1b16"/><path d="M-23 24V16q0-18 23-18t23 18v8z" fill="${c}"/>${t ? `<g transform="translate(0 40)">${chu(t, 19)}</g>` : ''}`;
const chuong = () => `<path d="M-15 10q4-6 4-16a11 11 0 0 1 22 0q0 10 4 16z" fill="#f6c13a" stroke="#1a1d28" stroke-width="2.500" stroke-linejoin="round"/><circle cy="14" r="4" fill="#1a1d28"/><path d="M-23-14q-5 7 0 14M23-14q5 7 0 14" stroke="${DO}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
const khoa = (c = '#f6c13a') => `<path d="M-9-3v-8a9 9 0 0 1 18 0v8" fill="none" stroke="${c}" stroke-width="5"/><rect x="-15" y="-4" width="30" height="24" rx="5" fill="${c}"/><circle cy="7" r="3.500" fill="#1a1d28"/>`;
const chia = (l, c) => `<circle r="17" fill="${c || { r: '#fff', w: '#f6c13a', x: '#ffd9cf' }[l]}" stroke="#1a1d28" stroke-width="2.500"/>${chu(l, 20, '#1a1d28', 'middle', 700)}`;
const xoay = (r = 13, c = DO) => `<path class="quay" d="M${r} 0a${r} ${r} 0 1 1 ${-r} ${-r}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
const sang = (w, h, c = DO) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="9" fill="none" stroke="${c}" stroke-width="4"/>`;
const cua = (w, h, t = '') => `<rect width="${w}" height="${h}" rx="10" fill="#171b22"/><rect width="${w}" height="26" rx="10" fill="#2c3442"/><rect y="16" width="${w}" height="10" fill="#2c3442"/><circle cx="16" cy="13" r="5" fill="#d92d1c"/><circle cx="32" cy="13" r="5" fill="#f6c13a"/><circle cx="48" cy="13" r="5" fill="#5fd08a"/>${t ? `<g transform="translate(${w / 2} 13)">${chu(t, 15, '#b9c2d0', 'middle', 500)}</g>` : ''}`;
const HV = { cua, bien2, MAU, NEN, VIEN, DO, XANH, chu, ma, o, vung, bien, nhan, phieu, P, dai, cot, tin, x, ok, tron, net, mui, tep, dia, may, mayIn, banPhim, nguoi, chuong, khoa, chia, xoay, sang };

/* ---------- dựng cảnh: gọi hàm một lần, ra lịch chuyển động ---------- */
function dung(fn) {
  const ve = [], di = [], loi = [], tatDan = [], choSau = []; let T = 0, trong = null;
  const c = {
    get T() { return T; },
    v(svg, X = 0, Y = 0, p = {}) { const k = di.length, s = { x: X, y: Y, o: 1, ...(typeof p === 'number' ? { o: p } : p) }; if (trong) { trong.push(k); di.push([{ ...s, o: 0 }, [T, { o: s.o }, .3]]); } else di.push([s]); ve.push(svg); return k; },
    m(k, dich, d = .6, tre = 0) { [k].flat().forEach(q => di[q].push([T + tre, dich, Math.max(d, .01)])); },
    hien(k, tre = 0) { c.m(k, { o: 1 }, .3, tre); }, an(k, tre = 0) { c.m(k, { o: 0 }, .3, tre); },
    nhay(k, tre = 0) { c.m(k, { s: 1.16 }, .16, tre); c.m(k, { s: 1 }, .2, tre + .18); },
    g(x1, y1, x2, y2, svg = tin(), d = .7, tre = 0) { const k = c.v(svg, x1, y1, 0); c.m(k, { o: 1 }, .1, tre); c.m(k, { x: x2, y: y2 }, d, tre + .06); c.m(k, { o: 0 }, .15, tre + .1 + d); return k; },
    n(s) { T += s; },
    go(k, t, tre = 0, nhip = .045) { [...t].forEach((_, i) => c.m(k, { t: t.slice(0, i + 1) }, .01, tre + i * nhip)); return tre + t.length * nhip; },   // gõ từng chữ
    s(cap, dong, f, giu = 0) { const t0 = T; loi.push([+T.toFixed(2), cap, dong]); trong = []; f(); const L = trong; trong = null; if (giu) { choSau.push(...L); L.length = 0; } else L.push(...choSau.splice(0)); const can = 1.5 + cap.replace(/<[^>]+>/g, '').split(/\s+/).length * .27; T = Math.max(T + .7, t0 + can); L.forEach(k => { const e = [T, { o: 0 }, .25]; di[k].push(e); tatDan.push([k, e, loi.length]); }); T += .25; }
  };
  fn(c);
  tatDan.forEach(([k, e, s]) => { if (s === loi.length) di[k].splice(di[k].indexOf(e), 1); });
  di.forEach(L => { const a = L.slice(1).sort((p, q) => p[0] - q[0]); L.length = 1; L.push(...a); });
  return { ve, di, loi, dai: +T.toFixed(2) };
}
const muot = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
function luc(L, t) {
  const s = { r: 0, s: 1, sx: 1, sy: 1, ...L[0] };
  for (let i = 1; i < L.length; i++) { const [a, d, g] = L[i]; if (t < a) break; const k = muot(Math.min(1, (t - a) / g)); for (const p in d) { const v = d[p]; if (typeof v === 'number') s[p] = (s[p] ?? 0) + (v - (s[p] ?? 0)) * k; else s[p] = v; } }
  return s;
}

/* ---------- trình phát trong trang ---------- */
const KHO = {}, layHinh = id => KHO[id] ||= dung(HINH[id]);
const yen = () => matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.hasAttribute('data-yen');
const DANG = new Set(); let raf = 0, truoc = 0;
const nhip = n => { const dt = Math.max(0, Math.min(.1, (n - truoc) / 1000)); truoc = n; DANG.forEach(h => h.tien(dt)); raf = DANG.size ? requestAnimationFrame(nhip) : 0; };
const I = d => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${d}</svg>`;
const NUT = { chay: I('<path d="M7 4.500l12 7.500-12 7.500z" fill="currentColor"/>'), dung: I('<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" fill="currentColor"/>'), lui: I('<path d="M18 5.500v13L8.500 12zM5.500 5.500H8v13H5.500z" fill="currentColor"/>'), toi: I('<path d="M6 5.500v13l9.500-6.500zM16 5.500h2.500v13H16z" fill="currentColor"/>') };
const khung = id => HINH[id] ? `<figure class="hd dung" data-hd="${id}"><div class="hd-m"></div><figcaption></figcaption><div class="hd-d"></div></figure>` : '';
function gan(fig) {
  if (fig._h) return fig._h; const id = fig.dataset.hd, H = layHinh(id), ly = fig.closest('.ly'), het = H.dai + 2.2;
  $q(fig, '.hd-m').innerHTML = `<svg viewBox="0 0 640 300" role="img" aria-label="${H.loi.map(l => l[1].replace(/<[^>]+>|"/g, '')).join(' ')}">${H.ve.map(s => `<g>${s}</g>`).join('')}</svg>`;
  $q(fig, '.hd-d').innerHTML = `<button data-n="lui" aria-label="Cảnh trước">${NUT.lui}</button><button data-n="chay"></button><button data-n="toi" aria-label="Cảnh sau">${NUT.toi}</button><div class="tua"><input type="range" min="0" max="${H.dai}" step="0.05" value="0" aria-label="Tua hình động">${H.loi.slice(1).map(l => `<i style="left:${l[0] / H.dai * 100}%"></i>`).join('')}</div>`;
  const G = [...fig.querySelectorAll('.hd-m svg>g')].map(g => ({ g, tx: $q(g, 'text'), sh: $q(g, '.hh'), net: $q(g, '.net'), dau: $q(g, '.dau'), c: {} }));
  const cap = $q(fig, 'figcaption'), tua = $q(fig, 'input'), nut = $q(fig, '[data-n=chay]'), dong = ly ? [...ly.querySelectorAll('[data-r]')] : [];
  let t = 0, den = Infinity, i0 = -1; const canh = () => { let i = 0; while (i + 1 < H.loi.length && H.loi[i + 1][0] <= t + .001) i++; return i; };
  const ve = () => {
    const u = Math.min(t, H.dai);
    G.forEach((e, k) => {
      const s = luc(H.di[k], u), c = e.c, op = s.o < .01 ? 0 : s.o; if (!op) { if (c.o !== 0) { e.g.setAttribute('display', 'none'); c.o = 0; } return; }
      if (!c.o) e.g.removeAttribute('display'); if (c.o !== op) e.g.setAttribute('opacity', (c.o = op).toFixed(2));
      const tr = `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})${s.r ? ` rotate(${s.r.toFixed(1)})` : ''}${s.s !== 1 || s.sx !== 1 || s.sy !== 1 ? ` scale(${(s.s * s.sx).toFixed(3)} ${(s.s * s.sy).toFixed(3)})` : ''}`; if (c.tr !== tr) e.g.setAttribute('transform', c.tr = tr);
      if (s.t !== undefined && c.t !== s.t) e.tx.textContent = c.t = s.t; if (s.f && c.f !== s.f) e.sh.setAttribute('fill', c.f = s.f); if (s.tc && c.tc !== s.tc) e.tx.setAttribute('fill', c.tc = s.tc); if (s.vi && c.vi !== s.vi) e.sh.setAttribute('stroke', c.vi = s.vi);
      if (s.d !== undefined && c.d !== s.d && e.net) { c.d = s.d; e.net.style.strokeDasharray = '1 1'; e.net.style.strokeDashoffset = 1 - s.d; if (e.dau) e.dau.style.opacity = s.d > .9 ? 1 : 0; }
    });
    const i = canh(); if (i !== i0) { i0 = i; cap.innerHTML = H.loi[i][1]; const r = String(H.loi[i][2]).split(' '); dong.forEach(e => e.toggleAttribute('data-on', r.includes(e.dataset.r))); }
    tua.value = u; tua.style.setProperty('--p', u / H.dai * 100 + '%');
  };
  const veNut = () => { const on = DANG.has(h); if (nut._on !== on) { nut._on = on; nut.innerHTML = on ? NUT.dung : NUT.chay; nut.setAttribute('aria-label', on ? 'Dừng hình' : 'Chạy hình'); } fig.classList.toggle('dung', !on); };
  const h = fig._h = {
    H, tuDung: false,
    tien(dt) { if (!fig.isConnected) return DANG.delete(h); t += dt; if (t >= den) { t = den - .02; den = Infinity; h.tat(); h.tuDung = true; } else if (t >= het) t = 0; ve(); },
    bat() { if (DANG.has(h)) return; DANG.add(h); if (!raf) { truoc = performance.now(); raf = requestAnimationFrame(nhip); } veNut(); },
    tat() { DANG.delete(h); veNut(); },
    toi(x) { t = Math.max(0, Math.min(H.dai, x)); den = Infinity; ve(); },
    canh(i) { i = Math.max(0, Math.min(H.loi.length - 1, i)); if (yen()) h.toi((H.loi[i + 1]?.[0] ?? H.dai + .05) - .05); else h.toi(H.loi[i][0]); },
    buoc(d) { h.canh(d < 0 && t - H.loi[canh()][0] > 1.2 && !yen() ? canh() : canh() + d); if (!yen()) { h.tuDung = false; h.bat(); } },
    luc(x) { h.tat(); h.toi(x); }, get i() { return canh(); }
  };
  nut.onclick = () => { if (DANG.has(h)) { h.tat(); h.tuDung = true; } else { if (t >= H.dai) t = 0; den = Infinity; h.tuDung = false; h.bat(); } };
  tua.oninput = () => h.toi(+tua.value);
  $q(fig, '[data-n=lui]').onclick = () => h.buoc(-1); $q(fig, '[data-n=toi]').onclick = () => h.buoc(1);
  $q(fig, '.hd-m').onclick = () => nut.click();
  // bấm một dòng chữ: chạy đúng đoạn của dòng đó rồi dừng
  dong.forEach(e => {
    const L = H.loi.map((l, i) => String(l[2]).split(' ').includes(e.dataset.r) ? i : -1).filter(i => i >= 0); if (!L.length) return;
    let b = 0; while (b + 1 < L.length && L[b + 1] === L[b] + 1) b++;
    e.classList.add('co-h'); const n = document.createElement('button'); n.className = 'xem-h'; n.innerHTML = I('<path d="M8 6l10 6-10 6z" fill="currentColor"/>'); n.setAttribute('aria-label', 'Chạy đoạn hình của dòng này'); (e.tagName === 'TR' ? e.lastElementChild : e).append(n);
    e.addEventListener('click', ev => { if (ev.target.closest('a,.tu') || !getSelection().isCollapsed) return; h.canh(L[0]); if (!yen()) { den = H.loi[L[b] + 1]?.[0] ?? H.dai; h.tuDung = false; h.bat(); } });
  });
  ve(); if (yen()) h.canh(0); veNut(); return h;
}
const $q = (e, s) => e.querySelector(s);
// tới gần thì dựng, vào tầm mắt thì chạy, ra khỏi thì dừng
const gan0 = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { gan(e.target); gan0.unobserve(e.target); } }), { rootMargin: '500px 0px' });
const nhin = new IntersectionObserver(L => L.forEach(e => { const f = e.target; if (e.intersectionRatio >= .6) { const h = gan(f); if (!h.tuDung && !yen()) h.bat(); } else if (e.intersectionRatio < .35) f._h?.tat(); }), { threshold: [0, .35, .6] });
const noi = goc => goc.querySelectorAll('.hd').forEach(f => { gan0.observe(f); nhin.observe(f); });
const HINH = {};
window.Dong = { HINH, HV, khung, noi, gan, dung, layHinh, tatHet: () => [...DANG].forEach(h => h.tat()) };
}
