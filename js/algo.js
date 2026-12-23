// Thuật toán thuần, không đụng tới giao diện. Dùng chung cho trang web và cho file test.
const Algo = {
  // procs: [{id, at, bt}] ; alg: FCFS | RR | SJF | SRTN
  cpu(procs, alg, q = 2) {
    const P = procs.map((p, i) => ({ ...p, i, left: p.bt }));
    const segs = [], ready = [], log = [];
    let t = 0, run = null, used = 0;
    const end = P.reduce((s, p) => s + p.bt, 0) + Math.max(...P.map(p => p.at)) + 1;
    const arrive = time => P.filter(p => p.at === time).sort((a, b) => a.i - b.i).forEach(p => ready.push(p));
    const pick = () => {
      if (!ready.length) return null;
      let k = 0;
      if (alg === 'SJF' || alg === 'SRTN') {
        const key = alg === 'SJF' ? 'bt' : 'left';
        ready.forEach((p, i) => { const b = ready[k]; if (p[key] < b[key] || (p[key] === b[key] && (p.at < b.at || (p.at === b.at && p.i < b.i)))) k = i; });
      }
      return ready.splice(k, 1)[0];
    };
    const snaps = [];
    while (t <= end) {
      arrive(t);                                   // tiến trình mới tới vào hàng TRƯỚC
      if (run) {
        if (run.left === 0) { run.ft = t; run = null; }
        else if (alg === 'RR' && used === q) { ready.push(run); run = null; }   // hết lượt mới xếp sau
        else if (alg === 'SRTN' && ready.some(p => p.left < run.left)) { ready.push(run); run = null; }
      }
      if (!run) { run = pick(); used = 0; if (run) segs.push({ id: run.id, i: run.i, s: t, e: t }); }
      snaps.push({ t, run: run ? run.id : null, ready: ready.map(p => p.id) });
      if (!run && P.every(p => p.left === 0)) break;
      if (run) { run.left--; used++; segs[segs.length - 1].e = t + 1; }
      t++;
    }
    const rows = P.map(p => ({ id: p.id, i: p.i, at: p.at, bt: p.bt, ft: p.ft, tat: p.ft - p.at, wt: p.ft - p.at - p.bt }));
    const avg = k => rows.reduce((s, r) => s + r[k], 0) / rows.length;
    return { segs, rows, snaps, total: Math.max(...rows.map(r => r.ft)), wt: avg('wt'), tat: avg('tat') };
  },

  pages(ref, n, alg) {
    const fr = Array(n).fill(null), born = Array(n).fill(-1), last = Array(n).fill(-1), steps = [];
    let faults = 0;
    ref.forEach((p, t) => {
      let k = fr.indexOf(p), hit = k >= 0, out = null;
      if (!hit) {
        faults++;
        k = fr.indexOf(null);
        if (k < 0) {
          if (alg === 'FIFO') k = born.indexOf(Math.min(...born));
          else if (alg === 'LRU') k = last.indexOf(Math.min(...last));
          else {
            const next = fr.map(x => { const j = ref.indexOf(x, t + 1); return j < 0 ? Infinity : j; });
            const m = Math.max(...next);
            k = next.map((x, i) => [x, born[i], i]).filter(x => x[0] === m).sort((a, b) => a[1] - b[1])[0][2];
          }
          out = fr[k];
        }
        fr[k] = p; born[k] = t;
      }
      last[k] = t;
      steps.push({ p, hit, k, out, fr: [...fr] });
    });
    return { steps, faults };
  },

  // tie: 'first' = yêu cầu tới trước, 'up' = cylinder lớn hơn, 'down' = nhỏ hơn
  disk(reqs, head, alg, { dir = 'up', max = 49, tie = 'first' } = {}) {
    const path = [head]; let ties = false;
    const lo = reqs.filter(x => x < head).sort((a, b) => b - a), hi = reqs.filter(x => x > head).sort((a, b) => a - b), eq = reqs.filter(x => x === head);
    if (alg === 'FCFS') path.push(...reqs);
    else if (alg === 'SSF') {
      const left = [...reqs]; let cur = head;
      while (left.length) {
        const d = Math.min(...left.map(x => Math.abs(x - cur)));
        const c = left.filter(x => Math.abs(x - cur) === d);
        if (new Set(c).size > 1) ties = true;
        const v = tie === 'up' ? Math.max(...c) : tie === 'down' ? Math.min(...c) : c[0];
        left.splice(left.indexOf(v), 1); path.push(v); cur = v;
      }
    } else {
      path.push(...eq);
      const up = dir === 'up';
      const a = up ? hi : lo, b = up ? lo : hi;
      if (alg === 'LOOK') path.push(...a, ...b);
      if (alg === 'SCAN') path.push(...a, ...(b.length ? [up ? max : 0] : []), ...b);
      if (alg === 'C-SCAN') path.push(...a, ...(b.length ? (up ? [max, 0] : [0, max]) : []), ...[...b].reverse());
    }
    let total = 0; for (let i = 1; i < path.length; i++) total += Math.abs(path[i] - path[i - 1]);
    return { path, total, ties };
  },

  // edges: [from,to]; order: thứ tự nút xuất phát. Đúng 5 bước ở slide 21 chương 3.
  cycle(nodes, edges, order) {
    const trace = [];
    for (const s of order || nodes) {
      const mark = new Set(); let L = [s];
      trace.push({ L: [...L], msg: `Bắt đầu từ ${s}: xoá sạch L, đặt ${s} vào.` });
      while (L.length) {
        const cur = L[L.length - 1];
        const e = edges.findIndex((x, i) => x[0] === cur && !mark.has(i));
        if (e < 0) {
          L = L.slice(0, -1);
          trace.push({ L: [...L], back: cur, msg: L.length ? `${cur} không còn mũi tên ra chưa đánh dấu → ngõ cụt, lùi về ${L[L.length - 1]}.` : `Về tới ${s} và hết đường → nhánh này không có vòng kín.` });
          continue;
        }
        mark.add(e); const v = edges[e][1]; const seen = L.indexOf(v); L = [...L, v];
        if (seen >= 0) { const c = L.slice(seen); trace.push({ L: [...L], cyc: c, msg: `${v} xuất hiện lần thứ hai trong L → VÒNG KÍN: ${c.join(' → ')}.` }); return { found: c, trace }; }
        trace.push({ L: [...L], msg: `Đi theo mũi tên ${cur} → ${v}, thêm ${v} vào L.` });
      }
    }
    return { found: null, trace };
  },

  // ai chạy xong được? (mỗi loại tài nguyên một chiếc)
  stuck(procs, edges) {
    const hold = {}, want = {}; procs.forEach(p => { hold[p] = []; want[p] = []; });
    edges.forEach(([a, b]) => { if (procs.includes(b)) hold[b].push(a); else want[a].push(b); });
    let alive = [...procs], go = true;
    while (go) { go = false; for (const p of alive) { const busy = alive.filter(x => x !== p).flatMap(x => hold[x]); if (want[p].every(r => !busy.includes(r))) { alive = alive.filter(x => x !== p); go = true; break; } } }
    return alive;
  },

  page(addr, size, table) {
    const p = Math.floor(addr / size), o = addr % size, f = table[p];
    return { p, o, f, ok: f !== undefined && f !== null && !Number.isNaN(f), pa: f * size + o };
  },

  fit(holes, need, how) {           // holes: [{i, size}]
    const ok = holes.filter(h => h.size >= need); if (!ok.length) return null;
    if (how === 'first') return ok[0].i;
    return ok.reduce((a, b) => (how === 'best' ? b.size < a.size : b.size > a.size) ? b : a).i;
  }
};

const DE = {   // đề bài lấy nguyên từ slide
  cpu: [
    { n: 'Ví dụ slide 55 và 60', q: 4, p: [[0, 23], [1, 2], [2, 5]] },
    { n: 'Bài áp dụng slide 56, 64, 68, 73', q: 2, p: [[0, 10], [1, 1], [2, 2], [3, 1], [4, 5]] },
    { n: 'Bài áp dụng slide 69, 74', q: 2, p: [[0, 6], [1, 3], [2, 4], [3, 2]] },
    { n: 'Bài tập 1 (slide 78)', q: 2, p: [[0, 9], [1, 3], [2, 2], [3, 1], [4, 5]] },
    { n: 'Bài tập 2 (slide 80)', q: 3, p: [[0, 12], [1, 2], [2, 3], [3, 2], [4, 5]] },
    { n: 'Bài tập 3 (slide 82)', q: 4, p: [[0, 2], [3, 3], [5, 10], [6, 6], [12, 5]] }
  ],
  disk: [
    { n: 'Ví dụ slide 88', h: 11, r: [1, 36, 16, 34, 9, 12], ms: 1 },
    { n: 'Bài áp dụng slide 91', h: 12, r: [3, 38, 17, 26, 5, 7], ms: 1 },
    { n: 'Bài áp dụng slide 93', h: 16, r: [4, 8, 33, 39, 17, 2], ms: 1 },
    { n: 'Bài áp dụng slide 94', h: 36, r: [4, 8, 33, 39, 17, 2], ms: 1 },
    { n: 'Bài áp dụng slide 96, 97', h: 14, r: [6, 4, 28, 32, 17, 9, 2], ms: 1 },
    { n: 'Bài tập 1 (slide 98)', h: 16, r: [15, 4, 18, 5, 37, 7, 42], ms: 8 },
    { n: 'Bài tập 2 (slide 99)', h: 20, r: [10, 22, 20, 2, 40, 6, 38], ms: 6 }
  ]
};
const mkP = p => p.map((x, i) => ({ id: 'P' + (i + 1), at: x[0], bt: x[1] }));
if (typeof module !== 'undefined') module.exports = { Algo, DE, mkP };
