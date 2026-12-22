/* หน้ารอโหลดตอนเปิดเว็บ (#splash ใน index.html) — ตามแบบ Loader.dc.html look="pill"
   โหลดเป็นไฟล์แรกของ <body> ก่อนไลบรารีทุกตัว จึงห้ามพึ่ง React/WTP_* ใด ๆ
   % มาจากของจริง: ไลบรารี (0–22) → ไฟล์ข้อมูล (–45) → จำนวนไฟล์ .jsx ที่ Babel แปลงเสร็จ (–95) → #root มีเนื้อหา = 100 */
(function () {
  const sp = document.getElementById('splash');
  if (!sp) return;
  const pill = sp.querySelector('.ld-pill'), cv = sp.querySelector('canvas'), num = sp.querySelector('.ld-pct'), msg = sp.querySelector('.ld-msg');
  const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let session = false; try { session = !!localStorage.getItem('bio-session'); } catch (_) {}
  // [ถึง %, ข้อความ] · ยังไม่เข้าสู่ระบบ = ยังไม่มีการดึงข้อมูล จึงไม่ใช้ข้อความชุดข้อมูลการเงิน
  const TEXT = session
    ? [[22, 'กำลังเชื่อมต่อระบบ'], [45, 'ตรวจสอบสิทธิ์ผู้ใช้'], [57, 'ดึงข้อมูลบัญชีธนาคาร'], [69, 'เตรียมรายการรับ–จ่าย'], [80, 'คำนวณกระแสเงินสด'], [101, 'จัดหน้าจอให้พร้อม']]
    : [[22, 'กำลังเชื่อมต่อระบบ'], [80, 'เตรียมหน้าเข้าสู่ระบบ'], [101, 'จัดหน้าจอให้พร้อม']];

  // ── วาดแถบแคปซูล: พื้นเขียวไล่สี + เนื้อละเอียด + ขอบหน้าเป็นเม็ดกระจาย ──
  // ★ ฟังก์ชันนี้ถูกแปลงเป็นข้อความไปรันใน Worker ด้วย (ตอน Babel แปลงไฟล์ เธรดหลักค้างเป็นวินาที แถบจะได้ไม่หยุด) — ห้ามอ้างตัวแปรข้างนอก
  const makePainter = function (cv, calm) {
  const A = [205, 236, 212], B = [134, 199, 150], DOTS = ['#084D22', '#257F45', '#5E9C6C', '#A0C7A7'];
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const parts = Array.from({ length: 320 }, () => ({ dx: -24 + 90 * Math.pow(rnd(), 1.6), y: rnd(), s: .7 + rnd() * 1.9, c: Math.floor(rnd() * 4), ph: rnd() * 6.283, sp: .6 + rnd() * 1.6 }));
  const grain = Array.from({ length: 900 }, () => ({ x: rnd(), y: rnd(), a: .15 + rnd() * .5 }));
  const g = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, target = .03, drawn = .03;
  const paint = (p, t) => {
    if (!W || !H) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const edge = Math.min(W, W * p), solid = p >= .999 ? W : Math.max(0, edge - 22);
    if (solid > 0) {
      const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, `rgb(${A})`); gr.addColorStop(1, `rgb(${B})`);
      g.fillStyle = gr; g.fillRect(0, 0, solid, H);
      g.fillStyle = 'rgba(37, 127, 69, .35)';
      for (const d of grain) { const x = d.x * W; if (x <= solid) { g.globalAlpha = d.a; g.fillRect(x, d.y * H, 1, 1); } }
      g.globalAlpha = 1;
      const hl = g.createLinearGradient(0, 0, 0, H); hl.addColorStop(0, 'rgba(255, 255, 255, .35)'); hl.addColorStop(.5, 'rgba(255, 255, 255, 0)'); g.fillStyle = hl; g.fillRect(0, 0, solid, H);
    }
    if (p < .999) {
      g.fillStyle = `rgb(${B})`;
      for (let x = solid; x < edge; x += 2) { g.globalAlpha = Math.max(0, 1 - (x - solid) / (edge - solid + .01)) * .85; g.fillRect(x, 0, 2, H); }
      for (const q of parts) {
        const x = edge + q.dx + Math.sin(t * q.sp + q.ph) * 2.2; if (x < 0 || x > W) continue;
        g.globalAlpha = Math.max(0, 1 - (q.dx + 24) / 100) * (.45 + .55 * Math.abs(Math.sin(t * q.sp * 1.3 + q.ph)));
        g.fillStyle = DOTS[q.c]; g.fillRect(x, q.y * H + Math.cos(t * q.sp + q.ph) * 1.5, q.s, q.s);
      }
    }
    g.globalAlpha = 1;
  };
  return {
    size(w, h, d) { W = w; H = h; dpr = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); },
    to(p) { target = p; },
    tick(ts) { drawn = calm ? target : drawn + (target - drawn) * .3; if (target === 1 && drawn > .995) drawn = 1; paint(drawn, calm ? 0 : ts / 1000); },
  };
  };
  const W0 = cv.clientWidth, H0 = cv.clientHeight, D0 = Math.min(2, window.devicePixelRatio || 1);
  let worker = null, painter = null;
  try {
    if (!cv.transferControlToOffscreen || !window.Worker) throw 0;
    const src = 'let P;const M=' + makePainter + ';onmessage=e=>{const d=e.data;if(d.cv){P=M(d.cv,d.calm);P.size(d.w,d.h,d.d);setInterval(()=>P.tick(performance.now()),50)}else P.to(d.p)}';
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    worker = new Worker(url);
    const off = cv.transferControlToOffscreen();
    worker.postMessage({ cv: off, calm, w: W0, h: H0, d: D0 }, [off]);
  } catch (_) { worker = null; painter = makePainter(cv, calm); painter.size(W0, H0, D0); }
  let sent = -1;
  const setBar = (p) => { if (p === sent) return; sent = p; if (worker) worker.postMessage({ p }); else painter.to(p); };

  // ── ความคืบหน้า ──
  let base = null;   // จำนวน <script> ใน <head> ก่อน Babel เริ่มแปะไฟล์ที่แปลงแล้ว
  const inHead = () => document.head.querySelectorAll('script:not([src])').length;
  const cap = () => {
    const libs = ['React', 'ReactDOM', 'Babel', 'XLSX', 'html2canvas', 'supabase'].filter(k => window[k]).length;
    if (libs < 6 && document.readyState === 'loading') return 6 + libs * 2.6;
    if (document.readyState === 'loading') return 45;
    if (base == null) base = inHead();
    const all = document.querySelectorAll('script[type="text/babel"]').length || 1;
    return 47 + 48 * Math.min(1, (inHead() - base) / all);
  };
  let pct = 3, done = false, gone = false, last = 0;
  const frame = (ts) => {
    if (gone) return;
    requestAnimationFrame(frame);
    if (ts - last < 45 && !done) return;   // ~20 ครั้ง/วินาทีพอ — อย่าแย่งเวลาจาก Babel
    if (!done) {
      const c = cap(), dt = Math.min(6, (ts - (last || ts)) / 110);
      pct = Math.max(pct, Math.min(c, pct + Math.max(.35, (c - pct) * .3) * dt));
      const n = Math.round(pct) + '%'; if (num.textContent !== n) num.textContent = n; const m = TEXT.find(x => pct < x[0])[1]; if (msg.textContent !== m) msg.textContent = m;
    }
    last = ts;
    setBar(done ? 1 : Math.round(pct) / 100); if (painter) painter.tick(ts);
  };
  requestAnimationFrame(frame);

  const slow = setTimeout(() => { if (!done) sp.querySelector('.ld-slow').hidden = false; }, 40000);
  const finish = () => {
    if (done) return; done = true; clearTimeout(slow); obs.disconnect(); sp.querySelector(".ld-slow").hidden = true;
    num.textContent = '100%'; msg.textContent = 'พร้อมใช้งาน';
    // รอหนึ่งเฟรมให้หน้าเว็บวาดเสร็จก่อน ไม่งั้นช่วงเปลี่ยนเป็นเครื่องหมายถูกจะกระตุก
    requestAnimationFrame(() => setTimeout(() => { sp.classList.add('gone'); pill.dataset.done = '1'; setTimeout(() => { gone = true; if (worker) worker.terminate(); sp.remove(); }, calm ? 400 : 1350); }, 0));
  };
  const obs = new MutationObserver(() => { const r = document.getElementById('root'); if (r && r.children.length) finish(); });
  obs.observe(document.body, { childList: true, subtree: true });
})();
