/* =====================================================================
   โน้ตผู้นำเสนอ (✦ บทวิเคราะห์) — หน้างบกระแสเงินสด · งบกำไรขาดทุน · งบแสดงฐานะการเงิน · prefix exn*
   ---------------------------------------------------------------------
   BIOAXEL — ยกจาก exec_notes.js ของ Water POG (2026-11-25 · ต้นทางคือ modules/exec-notes.js ของเว็บ Benya)
   ผู้ใช้ขอ "ทำให้ไบโอด้วย … การใช้งานโหมดนำเสนอ" → ใช้แบบเดียวกับ POG: ทั้ง 3 งบ · บัญชีผู้นำเสนอเห็น · มี "โน้ตของฉัน"
   ★ โผล่เฉพาะบัญชีผู้นำเสนอ (role 'presenter' ใน bio-session — มาจาก JWT ของ Supabase Auth) · บัญชีอื่นไม่เห็นอะไรเลย
   ★ วิธีใช้: คอมพิวเตอร์ = ชี้กรอบค้าง · ไอแพด = แตะกรอบ → กล่องบทวิเคราะห์ (กระจกโปร่ง) ขึ้นข้างกรอบ ไม่บังกรอบ
     (กรอบ = element ที่มี data-exn="<key>") · ปุ่ม ✦ มุมขวาล่าง = เปิด/ปิด + รายชื่อกรอบทั้งหมด
   แต่ละกรอบมี 2 ส่วน:
     1) บทวิเคราะห์ — ร่างใหม่ทุกครั้งจากข้อมูลบนหน้า (ไม่บันทึก) · กรอบละ 3–5 ข้อ อ่านต่อกันเป็นบทพูดได้
        (★ 2026-11-26 ผู้ใช้บอก "น้อยไป" → ข้อแรกเปิดเรื่อง + ตัวเลขหลักแบบพูด แล้วค่อยความหมาย/สาเหตุ/ข้อสรุป · ไม่เยิ่นเย้อ)
        ตัวเลขแบบพูด (2.7 ล้านบาท) · **เน้นเสียง** = ไฮไลต์ม่วง · !!ต้องระวัง!! = ไฮไลต์แดง
     2) โน้ตของฉัน — พิมพ์เอง (✎) บันทึกลงตาราง Supabase execNotes (id = '<period>|<frameKey>')
        ★ ต้องรัน supabase/exec-notes.sql ครั้งเดียว (สร้างตาราง + RLS: อ่าน=ทุกคนที่ล็อกอิน · เขียน=presenter/staff/manager)
          ยังไม่รัน = บทวิเคราะห์ใช้ได้ แต่บันทึกโน้ตไม่ได้ (ขึ้นข้อความ error ในกล่อง)
   เรียกจาก: #cashflow_present → edRenderDashboard() → window.exnMount(...) · #pnl / #balance_sheet → useEffect
     → window.exnMountFin(which, {...ข้อมูลที่หน้าคิดแล้ว}) · ออกจากหน้า → window.exnUnmount()
   ★ BIO ต่างจาก POG: งบกำไรขาดทุนเขียนตามกล่องของหน้า BIO (Pareto/กราฟรายเดือน/คะแนนสุขภาพ/CFO Insight ·
     ไม่มีงบประมาณ · ต้นทุนขาย ไม่ใช่ต้นทุนงานก่อสร้าง) · ส่วนงบกระแสเงินสด/งบฐานะใช้ชุดเดียวกับ POG
     — ถ้าแก้คำพูดสองส่วนนั้น ให้แก้คู่กับ frontend/app/exec_notes.js ของ waterpog-fin
   ★ แผงบทพูดเลือกได้ 3 แบบ (Benya 2026-11-26 · ผู้ใช้: "แบ่งเป็น 3 แบบ และเลือกได้ว่าอยากอ่านบทไหน"): ทุกกรอบมี "บทพูด" (F[k].script =
     ประโยคอ่านออกเสียง มีตัวเลขบนจอครบ) เพิ่มจากบทวิเคราะห์ (F[k].say) → 🎤 พูด + ✦ วิเคราะห์ (แยก 2 กรอบ) · ✦ วิเคราะห์อย่างเดียว ·
     🎤 พูดรวมวิเคราะห์ (ค่าเริ่มต้น = บทพูด + บทวิเคราะห์ไม่เกิน 2 ข้อ · exnTalk) — ดูหัวข้อ "แผงมี 3 แบบ" ก่อน exnScriptToggle
   ★ กล่อง/แผงแบบ Benya ล่าสุด (2026-11-26 ผู้ใช้ขอ "แก้ไขกรอบข้อความ…เหมือนเบญญา"): กล่องไม่มีแถบเลื่อน (ยาว = ขยายกว้าง · exnPlace)
     + แผง "บทพูดทั้งหน้า" ด้านซ้าย (สวิตช์ในเมนู ✦ · ทีละเรื่อง · ปุ่ม ‹ ก่อน / ถัดไป › ข้ามหน้า งบกระแสเงินสด → P&L → งบฐานะ)
     โหมดแคสหน้าจอ (app/present_sync.js) ต่อผ่าน window.Psy เหมือน POG — แผงบทพูดส่งตำแหน่งให้จอใหญ่ทุกครั้งที่ไปกรอบใหม่
   ★ 2026-12-09 ยกจาก POG (13e67d2): War Room · รายรับ (#warroom1) · War Room · รายปี (#warroom2) · Weekly Forecast (#cashflow)
     → window.exnMountPage('wr1'|'wr2'|'wf', {...}) · ร่างคำพูด exnWr1Drafts / exnWr2Drafts / exnWfDrafts · ทะเบียน EXN_OPS
     · ปุ่ม ‹ ก่อน / ถัดไป › เป็นชุดแยก War Room รายรับ → รายปี → Weekly Forecast (EXN_DECKS) — ชุด 3 งบเดิมไม่เปลี่ยน
   =====================================================================*/
(function () {
  /* ── ตัวเชื่อมไปหน้า #cashflow_present (โค้ด ed* อยู่ใน IIFE ของหน้า — ส่งออกผ่าน window.CfpEd) ── */
  const CE = () => window.CfpEd || {};
  function edScopeMonthKeys(data, mf) { return CE().edScopeMonthKeys ? CE().edScopeMonthKeys(data, mf) : []; }
  function edAgg(data, mf, x) { return CE().edAgg(data, mf, x); }
  function edAnomalyData(data, mf, lb) { return CE().edAnomalyData ? CE().edAnomalyData(data, mf, lb) : null; }
  function edIsTransfer(t) { return !!(t && t.isTransfer); }
  function edState() { return CE().edState ? CE().edState() : {}; }
  function edSetTab(t) { if (CE().edSetTab) CE().edSetTab(t); }
  function edScopeLabel(mf) { return CE().edScopeLabel ? CE().edScopeLabel(mf) : String(mf || ''); }
  // ยอดเงินที่ใช้ได้จริง (การ์ด "เงินสดนี้ใช้ได้จริงเท่าไร") — null = ไม่มียอดรายบัญชี → ใช้เงินสดปลายงวดทั้งก้อนแทน
  function edUsableSummary(data, mf) { try { return CE().edUsableSummary ? CE().edUsableSummary(data, mf) : null; } catch (e) { return null; } }
  // เงินที่ใช้คิด "พอจ่ายได้กี่เดือน" = เงินที่ใช้ได้จริง (ถ้าแยกประเภทบัญชีไว้และมีเงินติดเงื่อนไข) ไม่งั้นเงินสดปลายงวดทั้งก้อน
  function exnUsableCash(data, mf, closing) {
    const U = edUsableSummary(data, mf), part = !!(U && U.classified && U.restricted > 0.5);
    return { U, part, cash: part ? Math.max(0, U.usable) : closing };
  }
  function esc(v) { return (v == null ? '' : String(v)).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  /* ★ BIO: บัญชีผู้นำเสนอ = role 'presenter' ของ session ปัจจุบัน (bio-session · role มาจาก JWT) */
  function exnIsPresenter() {
    try { const s = JSON.parse(localStorage.getItem('bio-session') || 'null'); return !!s && String(s.role || '').trim().toLowerCase() === 'presenter'; }
    catch (e) { return false; }
  }
  function exnWho() { try { const s = JSON.parse(localStorage.getItem('bio-session') || 'null'); return s ? (s.presentedBy || s.displayName || s.username || '') : ''; } catch (e) { return ''; } }

  /* กรอบตามลำดับบนจอ (key คงที่ — ใช้เป็นกุญแจของโน้ตที่บันทึก ห้ามเปลี่ยนชื่อ) */
  function exnFrameDefs() {
    return [
      { tab: "summary", key: "summary.brief", title: "สรุปภาพรวม (พูดเปิด)" },
      { tab: "summary", key: "summary.overview", title: "ภาพรวมรับ–จ่าย" },
      { tab: "summary", key: "summary.ending", title: "เงินสดปลายงวด" },
      { tab: "summary", key: "summary.acts", title: "กระแสเงินสดแยกตามกิจกรรม" },
      { tab: "summary", key: "summary.monthly", title: "กระแสเงินสดรายเดือน (กราฟ)" },
      { tab: "summary", key: "summary.kpi", title: "KPI ทางการเงิน" },
      { tab: "category", key: "category.top", title: "Top 5 รายรับ / รายจ่าย" },
      { tab: "category", key: "category.anomaly", title: "ค่าใช้จ่ายที่สูงกว่าปกติ" },
      { tab: "banks", key: "banks.accounts", title: "ยอดเงินแยกบัญชี" },
      { tab: "explorer", key: "explorer.note", title: "Transaction Explorer" },
      { tab: "stmt", key: "stmt.trend", title: "งบกระแสเงินสด — รายเดือน" },
      { tab: "stmt", key: "stmt.close", title: "ปิดท้าย: เงินสดเพียงพอถึงเมื่อไหร่" },
    ];
  }
  function exnTabLabel(tab) {
    return ({ summary: "Executive Summary", category: "Category Analysis", banks: "Bank Accounts", explorer: "Transaction Explorer", stmt: "งบกระแสเงินสด" })[tab] || tab;
  }
  /* กรอบของหน้า P&L / งบฐานะ ตามกล่องที่มีจริงบนหน้า (data-exn ติดไว้ใน JSX ของหน้า) */
  function exnFinFrameDefs(which) {
    return which === "pnl" ? [   // ★ BIO: ตามกล่องบนหน้า P&L ของ BIO (ไม่มีงบประมาณ/Sankey · มีคะแนนสุขภาพ + CFO Insight)
      { key: "pnl.brief", title: "สรุปภาพรวม (พูดเปิด)" },
      { key: "pnl.kpi", title: "รายได้ → กำไร(ขาดทุน)สุทธิ" },
      { key: "pnl.breakeven", title: "จุดคุ้มทุน (Break-even)" },
      { key: "pnl.table", title: "งบกำไรขาดทุนรายเดือน" },
      { key: "pnl.revenue", title: "แหล่งรายได้" },
      { key: "pnl.expense", title: "โครงสร้างค่าใช้จ่าย" },
      { key: "pnl.trend", title: "รายได้ · ค่าใช้จ่าย · กำไรสุทธิ รายเดือน" },
      { key: "pnl.health", title: "คะแนนสุขภาพทางการเงิน" },
      { key: "pnl.insight", title: "ปิดท้าย: สรุปและข้อเสนอ (CFO Insight)" },
    ] : [
      { key: "bal.brief", title: "สรุปภาพรวม (พูดเปิด)" },
      { key: "bal.hero", title: "รวมสินทรัพย์ · รวมหนี้สิน · ส่วนของเจ้าของ" },
      { key: "bal.table", title: "งบแสดงฐานะการเงิน" },
      { key: "bal.assets", title: "โครงสร้างสินทรัพย์" },
      { key: "bal.funding", title: "แหล่งเงินทุน (หนี้สิน & ทุน)" },
      { key: "bal.ratios", title: "อัตราส่วนทางการเงิน" },
      { key: "bal.health", title: "คะแนนฐานะการเงินรวม" },
      { key: "bal.insight", title: "วิเคราะห์ฐานะการเงิน" },
    ];
  }

  /* ═════ ร่างคำพูด: หน้างบกระแสเงินสด (ยกจาก Benya exec-notes.js บรรทัด 66–487 · แก้ ★ POG) ═════ */
  /* ---------- ตัวเลข / คำ ---------- */
  function exnB(n){ return Math.round(Math.abs(Number(n)||0)).toLocaleString("en-US") + " บาท"; }   // ตัวเลขเต็มสำหรับพูด (ไม่มีเครื่องหมาย)
  function exnM2(n){
    const v = Math.round((Number(n)||0)*100)/100;
    const s = Math.abs(v).toLocaleString("en-US",{ minimumFractionDigits:2, maximumFractionDigits:2 });
    return v < 0 ? "(" + s + ")" : s;
  }
  function exnM0(n){ return Math.round(Number(n)||0).toLocaleString("en-US"); }
  function exnPct(n){ return (n==null || !isFinite(n)) ? "—" : n.toFixed(1) + "%"; }
  const EXN_MON_FULL = ["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
  const EXN_MON_ABBR = ["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
  function exnMonTh(k){ return EXN_MON_ABBR[(+String(k).slice(5))-1] || k; }
  function exnMonFull(k){ return EXN_MON_FULL[(+String(k).slice(5))-1] || k; }
  function exnMonYrFull(k){ return exnMonFull(k) + " " + (+String(k).slice(0,4) + 543); }
  function exnMonExpand(s){ let o = String(s || ""); EXN_MON_ABBR.forEach((a, i) => { o = o.split(a).join(EXN_MON_FULL[i]); }); return o; }   // "30 มิ.ย. 2568" → "30 มิถุนายน 2568"
  function exnPayee(t){ const s = String(t.note||""); const p = s.split("/").pop().trim(); return (p || s).slice(0,45); }
  function exnStrip(s){ return String(s||"").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); }
  function exnAnd(arr){ arr = arr.filter(Boolean); if(arr.length <= 1) return arr.join(""); const z = arr[arr.length-1]; return arr.slice(0,-1).join(" ") + " และ" + (/^[A-Za-z0-9]/.test(z) ? " " : "") + z; }
  function exnRec(t){ return exnStrip(t).replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, "").replace(/\s+—\s+ปัจจุบัน\s*/g, " ซึ่งปัจจุบันอยู่ที่ ").replace(/\s+—\s+(?=สัดส่วน)/g, " เนื่องจาก").replace(/\s+—\s+/g, " โดย").replace(/\s*\/\s*/g, " หรือ").replace(/\s*·\s*/g, " และ").replace(/\s*~\s*/g, "ประมาณ ").replace(/\s{2,}/g, " ").trim(); }
  function exnShortName(n){ return String(n||"").replace(/\s*\([^)]*\)\s*$/, "").trim(); }   // ตัดวงเล็บภาษาอังกฤษท้ายชื่อ

  /* ---------- ช่วงเวลา (งบกระแสเงินสด) — ใช้ได้ทุกแบบ: เดือน · ไตรมาส · ปี · ทั้งหมด ---------- */
  function exnRangeName(keys){   // "มกราคมถึงตุลาคม 2569" · "มกราคม 2568 ถึงตุลาคม 2569" · "เดือนตุลาคม 2569"
    if(!keys || !keys.length) return "";
    const a = keys[0], b = keys[keys.length-1];
    if(keys.length === 1) return "เดือน" + exnMonYrFull(a);
    return a.slice(0,4) === b.slice(0,4) ? `${exnMonFull(a)}ถึง${exnMonFull(b)} ${+b.slice(0,4)+543}` : `${exnMonYrFull(a)} ถึง${exnMonYrFull(b)}`;
  }
  /* scope ที่เลือกบนหน้า + ช่วงที่ใช้เปรียบเทียบ
     เดือน → เดือนก่อน · ไตรมาส → จำนวนเดือนเท่ากันก่อนหน้า · ปี → เดือนเดียวกันของปีก่อน · ทั้งหมด → ค่าเฉลี่ยต่อเดือนของปีล่าสุดเทียบปีก่อนหน้า */
  function exnScope(data, mf){
    const all = ((data && data.months) || []).map(m => m.key).sort();
    const keys = edScopeMonthKeys(data, mf);
    if(!keys.length) return null;
    const kind = (!mf || mf === "all") ? "all" : mf.startsWith("year:") ? "year" : mf.startsWith("q:") ? "q" : "month";
    const last = keys[keys.length-1];
    let name, cur = keys, prev = [], cmp = "", avg = false, curLbl = "";
    if(kind === "month"){
      name = "เดือน" + exnMonYrFull(last);
      prev = all.filter(k => k < keys[0]).slice(-1);
      cmp = prev.length ? "เดือน" + exnMonFull(prev[0]) : "";
    } else if(kind === "q"){
      const [, y, q] = mf.split(":");
      name = `ไตรมาส ${q} ปี ${+y+543}` + (keys.length < 3 ? ` ซึ่งมีข้อมูลถึง${"เดือน" + exnMonFull(last)}` : "");
      prev = all.filter(k => k < keys[0]).slice(-keys.length);
      cmp = prev.length === 3 && keys.length === 3 ? "ไตรมาสก่อนหน้า" : (prev.length === 1 ? "เดือน" + exnMonFull(prev[0]) : "ช่วง" + exnRangeName(prev));
    } else if(kind === "year"){
      const y = +mf.slice(5);
      name = `ปี ${y+543}` + (keys.length < 12 ? ` ตั้งแต่${exnMonFull(keys[0])}ถึง${exnMonFull(last)}` : "");
      prev = keys.map(k => (y-1) + k.slice(4)).filter(k => all.includes(k));
      cmp = `ช่วงเดียวกันของปี ${y-1+543}`;
      avg = prev.length !== keys.length;
    } else {
      name = `ตลอด ${keys.length} เดือน ตั้งแต่${exnRangeName(keys)}`;
      const yrs = [...new Set(keys.map(k => k.slice(0,4)))];
      if(yrs.length >= 2){
        const ly = yrs[yrs.length-1], py = yrs[yrs.length-2];
        cur = keys.filter(k => k.startsWith(ly)); prev = keys.filter(k => k.startsWith(py));
        cmp = `ปี ${+py+543}`; curLbl = `ปี ${+ly+543}`; avg = true;
      }
    }
    if(!prev.length){ prev = []; cmp = ""; }
    return { all, keys, kind, name, cur, prev, cmp, avg, curLbl, last, n: keys.length };
  }
  function exnAggKeys(MA, keys){
    const R = { n: keys.length, in:0, out:0, op:{in:0,out:0}, inv:{in:0,out:0}, fin:{in:0,out:0}, opening:null, closing:null };
    keys.forEach((k, i) => {
      const A = MA[k]; if(!A) return;
      R.in += A.totalIn; R.out += A.totalOut;
      R.op.in += A.byAct.operating.in;  R.op.out += A.byAct.operating.out;
      R.inv.in += A.byAct.investing.in; R.inv.out += A.byAct.investing.out;
      R.fin.in += A.byAct.financing.in; R.fin.out += A.byAct.financing.out;
      if(i === 0) R.opening = A.opening;
      R.closing = A.closing;
    });
    return R;
  }
  /* "เพิ่มขึ้น 31.0%" · "เพิ่มขึ้นเป็น 2.2 เท่า" · "ลดลง 12.5%" · "" (เทียบไม่ได้) */
  function exnChg(c, p){
    if(c == null || p == null || !isFinite(c) || !isFinite(p) || p <= 1 || c < 0) return "";
    const r = c / p;
    if(r >= 2) return `เพิ่มขึ้นเป็น ${r.toFixed(1)} เท่า`;
    const pc = (r - 1) * 100;
    if(Math.abs(pc) < 0.5) return "ใกล้เคียงเดิม";
    return `${pc > 0 ? "เพิ่มขึ้น" : "ลดลง"} ${Math.abs(pc).toFixed(1)}%`;
  }
  const EXN_EMP   = /เงินเดือน|ค่าจ้าง|พนักงาน|salary|wage/i;
  function exnIsPay(k){ return EXN_EMP.test(k) && !/จ้างเหมา/.test(k); }   // ★ POG: "ค่าจ้างเหมาติดตั้ง" = ผู้รับเหมา ไม่ใช่พนักงาน
  const EXN_AD    = /โฆษณา|อินฟลู|ads?\b|advert|influencer/i;
  const EXN_SALES = /^(รายรับเกี่ยวกับช่องทาง|เงินสดรับจากการขาย)/;   // ★ POG: "เงินสดรับจากการขาย…"
  const EXN_INCAT = /^(รายรับ|เงินสดรับ)/;  // ★ POG: หมวดรับของ POG ขึ้นต้น "เงินสดรับ"          // หมวดฝั่งรายรับ (ไม่นับเป็นรายจ่าย)
  function exnCatShort(c){ return String(c||"").replace(/^(รายจ่าย|รายการจ่าย|รายรับ)เกี่ยว(กับ)?\s*/, "").replace(/^เงินสด(รับ|จ่าย)\s*(เกี่ยวกับ|จาก)?\s*-?\s*/, "").replace(/^เกี่ยวกับ\s*/, "").trim() || String(c||""); }   // ★ POG: ตัด "เงินสดจ่าย(เกี่ยวกับ)-" · "เงินสดจ่าย-เกี่ยวกับสั่งซื้อถัง" → "สั่งซื้อถัง"
  function exnCatNet(txs, act){
    const g = {};
    for(const t of txs){ if(act && t.activityKey !== act) continue; const x = g[t.category] = g[t.category] || { in:0, out:0 }; x.in += t.in; x.out += t.out; }
    return g;
  }
  function exnPayeeName(t){
    if(t && t.payee) return String(t.payee).trim();   // ★ POG: ชื่อผู้รับ/ผู้จ่ายอยู่คอลัมน์ Vender ของชีต DATA
    const s = String(t.note || ""), i = s.lastIndexOf("/");
    const p = (i >= 0 ? s.slice(i+1) : "").trim();
    return p;
  }
  function exnPayeesOf(txs, side){   // รวมชื่อเดียวกันที่เขียนต่างกัน (คุณ/นาย/เว้นวรรค)
    const g = {};
    for(const t of txs){
      const v = side === "in" ? t.in : t.out; if(!v) continue;
      const raw = exnPayeeName(t); if(!raw) continue;
      const title = /^(คุณ|นาย|นางสาว|นาง)\s*/.test(raw);
      const name = raw.replace(/^(คุณ|นาย|นางสาว|นาง)\s*/, "").trim();
      const key = name.replace(/\s+/g, "");
      const x = g[key] = g[key] || { name: (title ? "คุณ" : "") + name, v:0 };
      x.v += v;
    }
    return Object.values(g).sort((a,b) => b.v - a.v);
  }
  function exnTxDesc(t){ const s = String(t.note || ""), i = s.lastIndexOf("/"); return (i >= 0 ? s.slice(0, i) : s).replace(/\s*(ด\.|เดือน)\s*\d{1,2}[./]\d{2,4}\s*/g, " ").replace(/\s+/g, " ").trim(); }
  function exnDayTh(t, withYear){ const s = String(t.dateISO || ""); if(!/^\d{4}-\d{2}-\d{2}/.test(s)) return ""; return `${+s.slice(8,10)} ${exnMonFull(s.slice(0,4)+"."+s.slice(5,7))}` + (withYear ? ` ${+s.slice(0,4)+543}` : ""); }

  /* ---------- บทวิเคราะห์ (ป๊อปอัพ) ----------
     ★ แนนอ่านตัวเลขบนจอเอง → บทวิเคราะห์ไม่ทวนตัวเลขบนจอ เหลือแต่ ความหมาย · สาเหตุ · เทียบช่วงก่อน · สิ่งที่ต้องทำ
       เป็นข้อสั้น ๆ (array) ข้อละประเด็น
     ★ ตัวเลขเป็นแบบพูด (exnAmt): 2.7 ล้านบาท · 5.7 แสนบาท · 4.5 หมื่นบาท
     ★ **ข้อความ** = ประเด็นที่ต้องเน้นเสียง (ไฮไลต์ม่วง) · !!ข้อความ!! = เรื่องที่ต้องระวัง (ไฮไลต์แดง) — exnFmtSay แปลงเป็น <mark>
     ★ แต่ละกรอบพูดเฉพาะเรื่องในกรอบนั้น (และกรอบที่พูดผ่านมาแล้ว) — ไม่ดึงตัวเลขของหัวข้อถัดไปมาพูดก่อน
       ลำดับบนจอ: พูดเปิด → ภาพรวมรับ–จ่าย → เงินสดปลายงวด → กิจกรรม 3 ประเภท (+ waterfall) → กราฟรายเดือน → KPI
                  → Category → ค่าใช้จ่ายสูงกว่าปกติ → บัญชี → Transaction → งบรายเดือน → ปิดท้าย */
  function exnAmt(n){
    const v = Math.abs(Number(n) || 0);
    const f = (x, u) => { const r = Math.round(x * 10) / 10; return (r % 1 === 0 ? r.toFixed(0) : r.toFixed(1)) + " " + u + "บาท"; };
    if(v >= 9.95e5) return f(v / 1e6, "ล้าน");
    if(v >= 9.95e4) return f(v / 1e5, "แสน");
    if(v >= 9.95e3) return f(v / 1e4, "หมื่น");
    if(v >= 1000) return (Math.round(v / 100) * 100).toLocaleString("en-US") + " บาท";
    return Math.round(v).toLocaleString("en-US") + " บาท";
  }
  function exnP(n){ const v = Math.abs(Number(n) || 0); return (v >= 10 ? Math.round(v) : Math.round(v * 10) / 10) + "%"; }
  function exnChgS(c, p){
    if(c == null || p == null || !isFinite(c) || !isFinite(p) || p <= 1 || c < 0) return "";
    const r = c / p;
    if(r >= 2) return `เพิ่มเป็น ${Math.round(r * 10) / 10} เท่า`;
    const pc = (r - 1) * 100;
    if(Math.abs(pc) < 1) return "ใกล้เคียงเดิม";
    return `${pc > 0 ? "เพิ่มขึ้น" : "ลดลง"} ${exnP(pc)}`;
  }
  function exnFmtSay(s){
    const e = (typeof esc === "function" ? esc(s) : String(s));
    return e.replace(/\*\*(.+?)\*\*/g, '<mark class="exn-em">$1</mark>').replace(/!!(.+?)!!/g, '<mark class="exn-rk">$1</mark>');
  }
  function exnPlain(s){ return String(s || "").replace(/\*\*|!!/g, ""); }
  /* ข้อเสนอแนะของหน้า → ไฮไลต์เฉพาะใจความหลัก (ก่อน ซึ่ง/โดย/เพื่อ/เนื่องจาก) · i = ลำดับ (ข้อเสนอแรก / ที่สอง) */
  function exnRecPt(r, i){
    const t = exnRec(r), m = t.match(/^(.+?)(\s(?:ซึ่ง|โดย|เพื่อ|เนื่องจาก).*)$/);
    return (i ? "ข้อเสนอที่สองคือ " : "ข้อเสนอแรกคือ ") + (m ? `**${m[1]}**${m[2]}` : `**${t}**`);
  }
  function exnList(arr){ return exnAnd(arr); }

  /* ★ น้ำเสียง: ภาษานำเสนอ (เริ่มจาก… · เมื่อเทียบกับ… · หมายความว่า… · สรุปคือ…) แต่ละข้อสั้น ไม่ทวนตัวเลขบนจอ */
  const EXN_BUFFER_MONTHS = 3;     // เดือนสำรองที่ใช้คิด "ต้องจัดหาเงินเพิ่ม" — สมมติ (ผู้บริหารยังไม่ได้กำหนด)
  function exnDrafts(data, mf){
    const S = exnScope(data, mf); if(!S) return null;
    const MA = {}; S.all.forEach(k => { MA[k] = edAgg(data, k, true); });
    const A = edAgg(data, mf, true);
    const net = x => (x ? x.in - x.out : 0);
    const n = S.n, multiYr = S.kind === "all" || new Set(S.keys.map(k => k.slice(0,4))).size > 1;
    const txAll = (data.transactions || []).filter(t => !edIsTransfer(t));
    const txOf = ks => { const s = new Set(ks); return txAll.filter(t => s.has(String(t.month))); };
    const TX = txOf(S.keys);
    const P  = S.prev.length ? exnAggKeys(MA, S.prev) : null;
    const CU = exnAggKeys(MA, S.avg ? S.cur : S.keys);
    const pv = g => P ? { c: S.avg ? g(CU)/CU.n : g(CU), p: S.avg ? g(P)/P.n : g(P) } : null;
    const ch = g => { const x = pv(g); return x ? exnChgS(x.c, x.p) : ""; };
    const cmpS = S.kind === "year" ? "ช่วงเดียวกันปีก่อน" : S.kind === "month" ? "เดือนก่อน" : S.kind === "q" ? (S.prev.length === 3 && S.keys.length === 3 ? "ไตรมาสก่อน" : S.cmp) : S.cmp;
    const vs = !P ? "" : (S.kind === "all" ? `เมื่อเทียบค่าเฉลี่ยต่อเดือน${S.curLbl}กับ${S.cmp}` : `เมื่อเทียบกับ${cmpS}`);
    const perM = S.avg ? "ต่อเดือน" : "";
    const sh = exnCatShort;
    const mon = k => exnMonFull(k) + (multiYr ? " " + (+k.slice(0,4) + 543) : "");
    const opIn = A.byAct.operating.in, opOut = A.byAct.operating.out;
    const op = opIn - opOut, inv = net(A.byAct.investing), fin = net(A.byAct.financing), finIn = A.byAct.financing.in;
    const F = {};

    const drivers = (() => {
      if(!P) return [];
      const a = exnCatNet(txOf(S.avg ? S.cur : S.keys), "operating"), b = exnCatNet(txOf(S.prev), "operating");
      const fa = S.avg ? 1/CU.n : 1, fb = S.avg ? 1/P.n : 1;
      return [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => !EXN_INCAT.test(k))
        .map(k => { const ca = a[k] ? (a[k].out - a[k].in)*fa : 0, cb = b[k] ? (b[k].out - b[k].in)*fb : 0; return { k, c:ca, p:cb, d: ca - cb }; })
        .filter(x => Math.abs(x.d) >= 5000).sort((x,y) => y.d - x.d);
    })();
    const up = drivers.filter(x => x.d > 0);

    /* ★ (2026-11-26 ผู้ใช้: "ข้อมูลที่ขึ้นให้สำหรับพูด…น้อยไป ช่วยเพิ่มให้การพูดดูลื่นไหลกว่านี้ แต่ไม่เยิ่นเย้อ")
       ทุกกรอบอ่านต่อกันเป็นบทพูดได้: ข้อแรก = เปิดเรื่อง (กำลังดูอะไร + ตัวเลขหลักแบบพูด) → ความหมาย · เทียบช่วงก่อน · สาเหตุ
       → ข้อสรุป/ส่งต่อหัวข้อถัดไป (บางกรอบ) · กรอบละ 3–5 ข้อ ข้อละประโยคเดียว
       · "เงินสดปลายงวด" ยังไม่เกิน 3 ข้อ (ผู้ใช้ขอ 2026-11-25) */
    const per = S.kind === "month" ? "เดือนนี้" : "ช่วงนี้";
    const avgM = v => n > 1 ? ` หรือเฉลี่ยเดือนละ ${exnAmt(v / n)}` : "";
    /* ★ บทพูด (script) แบบ Benya (2026-11-26 ผู้ใช้: "แบ่งเป็น 3 แบบ และเลือกได้ว่าอยากอ่านบทไหน") = F[k].script ต่อท้ายทุกกรอบ
         ประโยคอ่านออกเสียงได้ทันที มีตัวเลขบนจอครบ (ชุดเดียวกับที่จอวาด) · ภาษาพูดมีคำเชื่อมระหว่างหัวข้อ · ไม่ใส่ค่ะ/ครับ (ผู้นำเสนอหลายคน)
         ขึ้นในแผงบทพูดแบบ "🎤 พูด + ✦ วิเคราะห์" และ "🎤 พูดรวมวิเคราะห์" (exnTalk) · กล่องที่เด้งข้างกรอบยังเป็นบทวิเคราะห์อย่างเดียว */
    const bA = v => `**${exnAmt(v)}**`;
    const inP = S.kind === "month" ? "ในเดือนนี้" : "ในช่วงนี้";
    const hasOC = A.opening != null && A.closing != null, cUp = hasOC && A.closing >= A.opening;

    /* 1) พูดเปิด */
    {
      const d = (A.opening != null && A.closing != null) ? A.closing - A.opening : null;
      const s = [`วันนี้ขอสรุปกระแสเงินสดของบริษัท${S.kind === "all" ? "" : "สำหรับ"}${S.name} โดยเริ่มจากภาพรวมรับ–จ่าย แล้วค่อยลงรายละเอียดว่าเงินมาจากไหน จ่ายไปที่ใด และเงินที่มีอยู่พอใช้ถึงเมื่อไร`];
      if(d != null) s.push(`ภาพรวม${per} เงินสดของบริษัท${d >= 0 ? `**เพิ่มขึ้นราว ${exnAmt(d)}**` : `!!ลดลงราว ${exnAmt(d)}!!`} จาก ${exnAmt(A.opening)} ตอนต้นงวด เป็น ${exnAmt(A.closing)} ตอนปลายงวด` +
        ((d < 0) === (A.net < 0) ? (A.net < 0 ? " เพราะเงินจ่ายสูงกว่าเงินรับ" : " เพราะเงินรับสูงกว่าเงินจ่าย") : ""));
      s.push(op < 0 && finIn > 0 ? "ประเด็นหลักที่อยากให้เห็นวันนี้มีสองเรื่อง คือ **การดำเนินงานยังใช้เงินมากกว่าที่หาได้** และ!!บริษัทยังพึ่งเงินกู้เป็นแหล่งเงินหลัก!!"
        : op < 0 ? "ประเด็นหลักที่อยากให้เห็นวันนี้คือ **การดำเนินงานยังใช้เงินมากกว่าที่หาได้**" + (d != null && d < 0 ? " เงินสดจึงลดลง" : " แต่มีเงินจากแหล่งอื่นเข้ามาชดเชย")
        : "ประเด็นหลักที่อยากให้เห็นวันนี้คือ **การดำเนินงานสร้างเงินสดได้เอง**" + (finIn > 0 ? " และมีเงินกู้เข้ามาเสริมสภาพคล่อง" : ""));
      F["summary.brief"] = { say: s,
        script: `ขอเริ่มที่งบกระแสเงินสดของบริษัท ${S.kind === "all" ? "" : "สำหรับ"}${S.name}` +
          (hasOC ? ` ภาพรวม${inP} เงินสดของบริษัท${cUp ? "เพิ่มขึ้น" : "ลดลง"}จาก ${bA(A.opening)} มาอยู่ที่ ${bA(A.closing)}` : "") +
          " ซึ่งจะขอไล่ให้ดูทีละส่วนว่าเงินเข้ามาจากไหน และจ่ายออกไปที่ใดบ้าง" };
    }

    /* 2) ภาพรวมรับ–จ่าย — พูดได้แค่ เงินรับรวม · เงินจ่ายรวม · กระแสเงินสดสุทธิ */
    {
      const s = [`เริ่มจากภาพรวมรับ–จ่าย ${per}บริษัทมีเงินรับเข้ามารวม **${exnAmt(A.totalIn)}** และจ่ายออกไป **${exnAmt(A.totalOut)}** กระแสเงินสดสุทธิจึง${A.net >= 0 ? "เป็นบวก" : "ติดลบ"}ราว ${exnAmt(A.net)}${avgM(A.net)}`];
      const a = ch(x => x.in), b = ch(x => x.out), pi = pv(x => x.in), po = pv(x => x.out);
      if(a && b){
        const gi = pi.c/pi.p, go = po.c/po.p;
        s.push(`${vs} เงินรับ${a} ขณะที่เงินจ่าย${b}` + (gi < 1 && go > 1 ? " สรุปคือ !!เงินรับลดลงแต่เงินจ่ายเพิ่มขึ้น!!" : go - gi > 0.05 ? " หมายความว่า !!เงินจ่ายโตเร็วกว่าเงินรับ!!" : gi - go > 0.05 ? " หมายความว่า **เงินรับโตเร็วกว่าเงินจ่าย**" : ""));
      }
      if(A.totalIn > 0){ const r = Math.round(A.totalOut / A.totalIn * 100); s.push(`ถ้ามองในภาพรวม ทุก 100 บาทที่รับเข้ามา บริษัท${r > 100 ? `!!จ่ายออกไป ${r} บาท!! เงินสดจึงลดลง` : `**จ่ายออกไป ${r} บาท** ยังมีเงินเหลือ ${100 - r} บาท`}`); }
      s.push(finIn > 0 ? "ทั้งนี้ เงินรับรวมตัวนี้นับรวมทุกแหล่ง **ยังไม่ได้แยกว่ามาจากการขายหรือเงินกู้** ซึ่งจะแยกให้ดูในหัวข้อกระแสเงินสดแยกตามกิจกรรม"
        : "ต่อไปจะดูว่าผลรับ–จ่ายนี้ ทำให้เงินสดปลายงวดเหลือเท่าไร และพอใช้ได้อีกนานแค่ไหน");
      F["summary.overview"] = { say: s,
        script: `เริ่มจากภาพรวมก่อน ${inP}บริษัทมีเงินรับเข้ามาทั้งหมด ${bA(A.totalIn)} ขณะที่จ่ายออกไป ${bA(A.totalOut)} เมื่อหักกันแล้ว` +
          (Math.abs(A.net) < 1 ? "เงินรับกับเงินจ่ายจึงเท่ากันพอดี" : A.net < 0 ? `เงินจ่ายจึงสูงกว่าเงินรับอยู่ ${bA(A.net)}` : `เงินรับยังสูงกว่าเงินจ่ายอยู่ ${bA(A.net)}`) };
    }

    /* 3) เงินสดปลายงวด — ★ (2026-11-25 ผู้ใช้ขอ) คิดจาก "เงินที่ใช้ได้จริง" บอกว่าใช้ได้กี่บาท · ไม่เกิน 3 ข้อ
       (เงินค้ำประกัน/นักลงทุน/บัญชีร่วม หยิบมาจ่ายไม่ได้ → "พอจ่ายได้กี่เดือน" ต้องคิดจากยอดที่ใช้ได้เท่านั้น) */
    {
      const d = A.closing - A.opening, pct = A.opening > 0 ? d / A.opening * 100 : null;
      const UC = exnUsableCash(data, mf, A.closing), U = UC.U, cashUse = UC.cash;
      const avgOut = A.totalOut / n, cover = avgOut > 0 ? cashUse / avgOut : null;
      const s = [`มาที่เงินสดปลายงวด ตอนนี้บริษัทมีเงินสดรวมราว **${exnAmt(A.closing)}**` + (pct != null && Math.abs(pct) < 1000 ? ` ${d >= 0 ? "เพิ่มขึ้น" : "ลดลง"} ${exnP(pct)} เมื่อเทียบกับต้นงวด` : "")];
      if(UC.part){
        const rs = U.types.filter(t => t.key !== "usable" && t.amount > 0).sort((a,b) => b.amount - a.amount).map(t => t.label.replace(/\s*\(.*\)$/, ""));
        const same = Math.abs(U.total - A.closing) <= Math.max(1, Math.abs(A.closing) * 0.005);
        s.push(`แต่${same ? "ในเงินก้อนนี้" : `ถ้าดูตามยอดรายบัญชีรวม ${exnAmt(U.total)}`} **ใช้ได้จริงราว ${exnAmt(U.usable)}** หรือ ${exnP(U.total > 0 ? U.usable / U.total * 100 : 0)}` +
          (rs.length ? ` ที่เหลือเป็น${exnAnd(rs.slice(0, 2))} ซึ่งหยิบมาจ่ายไม่ได้` : ""));
      }
      if(cover != null){
        if(cashUse <= 0) s.push("!!เงินที่ใช้ได้จริงไม่เหลือแล้ว!! รายจ่ายถัดไปต้องรอเงินเข้าใหม่ หรือโอนจากบัญชีอื่น");
        else {
          const t = cover < 1 ? `${Math.max(1, Math.round(cover * 30))} วัน` : `${cover.toFixed(1)} เดือน`;
          s.push(`ถ้าใช้เงินในอัตราเฉลี่ยเท่าที่ผ่านมา คือเดือนละราว ${exnAmt(avgOut)} ${UC.part ? "เงินที่ใช้ได้จริง" : "เงินสดที่มีอยู่"}` + (cover < 1 ? `!!พอจ่ายได้ราว ${t}!! จึงควรติดตามเงินสดเป็นรายสัปดาห์` : cover < 3 ? `พอจ่ายได้ราว ${t} ซึ่ง!!ถือว่าค่อนข้างตึงตัว!!` : `**พอจ่ายได้ราว ${t}** ถือว่ายังรองรับได้`));
        }
      }
      if(P && S.kind === "year" && P.closing != null){ const dd = A.closing - P.closing; s.push(`และเมื่อเทียบกับสิ้น${exnMonFull(S.prev[S.prev.length-1])}ปีก่อน เงินสดตอนนี้${dd >= 0 ? "**สูงกว่า**" : "!!ต่ำกว่า!!"}ราว ${exnAmt(dd)}`); }
      F["summary.ending"] = { say: s.slice(0, 3),
        script: hasOC ? `ส่วนเงินสดปลายงวด ตอนต้นงวดบริษัทมีเงินสดอยู่ ${bA(A.opening)} พอถึงสิ้นงวด${cUp ? "มีอยู่" : "เหลืออยู่"} ${bA(A.closing)} หรือ${cUp ? "เพิ่มขึ้น" : "ลดลงไป"} ${bA(d)}` +
          (pct != null && Math.abs(pct) < 1000 ? ` คิดเป็น **${exnP(pct)}**` : "") : "" };
    }

    /* 4) กระแสเงินสดแยกตามกิจกรรม (+ waterfall) */
    const finSrc = exnPayeesOf(TX.filter(t => t.activityKey === "financing"), "in").slice(0, 2);
    const invCats = Object.entries(exnCatNet(TX, "investing")).map(([k,v]) => [k, v.out - v.in]).filter(x => x[1] > 0).sort((a,b) => b[1] - a[1]);
    {
      const s = [];
      if(op < 0) s.push(`ถ้าแยกตามกิจกรรม เริ่มจาก**กิจกรรมดำเนินงาน**ซึ่งเป็นธุรกิจหลัก ${per}ใช้เงินสุทธิราว ${exnAmt(op)}${avgM(op)}` + (opOut > 0 ? ` หรือทุก 100 บาทที่จ่ายออกไป **ได้เงินกลับมาเพียง ${Math.round(opIn / opOut * 100)} บาท**` : ""));
      else s.push(`ถ้าแยกตามกิจกรรม เริ่มจาก**กิจกรรมดำเนินงาน**ซึ่งเป็นธุรกิจหลัก ${per}**สร้างเงินสดสุทธิราว ${exnAmt(op)}**${avgM(op)} เงินรับจากการดำเนินงานจึงครอบคลุมเงินจ่ายได้ทั้งหมด`);
      const a = ch(x => x.op.in), b = ch(x => x.op.out), pn = pv(x => x.op.out - x.op.in);
      if(a && b){
        let t = `${vs} เงินรับจากการดำเนินงาน${a} ขณะที่เงินจ่าย${b}`;
        if(pn && pn.p > 0 && pn.c > 0 && Math.abs(pn.c - pn.p) > pn.p * 0.05) t += ` ทำให้ส่วนที่ขาด${perM}${pn.c < pn.p ? `**ลดลงจาก ${exnAmt(pn.p)} เหลือ ${exnAmt(pn.c)}**` : `!!เพิ่มจาก ${exnAmt(pn.p)} เป็น ${exnAmt(pn.c)}!!`}`;
        s.push(t);
      }
      if(up.length) s.push(`ตัวที่ทำให้เงินจ่ายเพิ่มขึ้นมากที่สุดคือ **${sh(up[0].k)}** เพิ่มขึ้นราว ${exnAmt(up[0].d)}${perM}` + (up[1] ? ` รองลงมาคือ${sh(up[1].k)} ราว ${exnAmt(up[1].d)}${perM}` : ""));
      if(A.byAct.investing.out > A.totalOut * 0.02 && invCats[0]) s.push(`ด้านกิจกรรมลงทุน ${per}${inv < 0 ? "ใช้เงินสุทธิ" : "รับเงินสุทธิ"}ราว ${exnAmt(inv)} ส่วนใหญ่เป็น**${sh(invCats[0][0])}** ราว ${exnAmt(invCats[0][1])}`);
      const src = finSrc.length ? "จาก" + exnAnd(finSrc.map(x => x.name)) : "";
      if(finIn > 0 && op + inv < 0){
        const noLoan = A.closing - fin;
        s.push(`ส่วนที่ขาดทั้งหมดนี้ บริษัท**เติมด้วยเงินกู้**${src} ` + (noLoan < 0 ? `ซึ่งถ้าไม่มีเงินกู้ !!เงินสดปลายงวดจะติดลบราว ${exnAmt(noLoan)}!!` : `ซึ่งถ้าไม่มีเงินกู้ เงินสดปลายงวดจะเหลือเพียง ${exnAmt(noLoan)}`));
      } else if(finIn > 0) s.push(`ด้านกิจกรรมจัดหาเงิน ${per}มีเงินกู้เข้ามาราว ${exnAmt(finIn)}${src ? " " + src : ""} ทำให้เงินสดเพิ่มขึ้นมากกว่าที่ธุรกิจหาได้เอง`);
      else if(fin < -1000) s.push(`ด้านกิจกรรมจัดหาเงิน ${per}ไม่มีเงินกู้ใหม่เข้ามา และบริษัทจ่ายชำระเงินกู้สุทธิราว ${exnAmt(fin)}`);
      const part = (lbl, v, inTxt, outTxt) => Math.abs(v) < 1 ? `${lbl}ไม่มีรายการ` : `${lbl}${v < 0 ? outTxt : inTxt} ${bA(v)}`;
      F["summary.acts"] = { say: s,
        script: `ทีนี้ถ้าแยกดูตามกิจกรรม ${part("ฝั่งการดำเนินงาน", op, "สร้างเงินสดได้สุทธิ", "ใช้เงินไปสุทธิ")} ${part("ส่วนการลงทุน", inv, "ได้เงินกลับมาสุทธิ", op < 0 ? "ใช้เงินไปอีก" : "ใช้เงินไป")}` +
          ` และ${part("ด้านการจัดหาเงิน", fin, "มีเงินเข้ามาสุทธิ", "จ่ายออกไปสุทธิ")}${fin > 0 && finIn > 0 ? " ซึ่งเป็นเงินที่จัดหาเข้ามาเพิ่ม" : ""}` +
          ` เมื่อรวมทั้งสามส่วนแล้ว กระแสเงินสดสุทธิจึง${A.net < 0 ? "ติดลบ" : "เป็นบวก"} ${bA(A.net)} อย่างที่เห็นในภาพรวม` };
    }

    /* 5) กราฟกระแสเงินสดรายเดือน */
    {
      const ms = S.kind === "year" ? S.keys : S.all.filter(k => k <= S.last);
      const opM = ms.map(k => net(MA[k].byAct.operating)), finM = ms.map(k => MA[k].byAct.financing.in);
      const pos = ms.filter((k,i) => opM[i] > 0);
      const neg = ms.filter((k,i) => opM[i] < 0);
      const mList = ks => exnAnd(ks.slice(0, 4).map(k => exnMonFull(k))) + (ks.length > 4 ? " เป็นต้น" : "");
      const s = [`ต่อมาเป็นกราฟรายเดือน ซึ่งช่วยให้เห็นจังหวะเงินเข้าออกแต่ละเดือน จะเห็นว่ากระแสเงินสดจากการดำเนินงาน` + (pos.length === 0 ? "!!ติดลบทุกเดือน!!" : pos.length === ms.length ? "**เป็นบวกทุกเดือน**"
        : pos.length * 2 > ms.length ? `**เป็นบวก ${pos.length} จาก ${ms.length} เดือน** ติดลบ${neg.length === 1 ? "เฉพาะ" : ""}${mList(neg)}`
        : `เป็นบวก**เพียง ${pos.length} จาก ${ms.length} เดือน** คือ${mList(pos)}`)];
      if(ms.length > 1){
        const wI = opM.reduce((b,v,i) => v < opM[b] ? i : b, 0), wk = ms[wI];
        const bI = opM.reduce((b,v,i) => v > opM[b] ? i : b, 0);
        const cw = exnCatNet(txOf([wk]), "operating"), ca = exnCatNet(txOf(ms), "operating");
        const dev = Object.keys(cw).filter(k => !EXN_INCAT.test(k)).map(k => ({ k, d: (cw[k].out - cw[k].in) - ((ca[k] ? ca[k].out - ca[k].in : 0) / ms.length) })).sort((x,y) => y.d - x.d)[0];
        // ★ "ถ้าดูเฉพาะการดำเนินงาน" (ยก Benya 2026-11-26) — บทพูดของกรอบนี้พูดเดือนที่ดี/แย่ที่สุดแบบรวมทุกกิจกรรม (ตัวเลขใต้กราฟ) คนละแบบกับข้อนี้
        if(opM[wI] < 0) s.push(`ถ้าดูเฉพาะการดำเนินงาน เดือนที่หนักที่สุดคือ**${mon(wk)}** ใช้เงินสุทธิราว ${exnAmt(opM[wI])}` + (dev && dev.d > 5000 ? ` สาเหตุหลักมาจาก${sh(dev.k)} ที่สูงกว่าปกติราว ${exnAmt(dev.d)}` : "") +
          (opM[bI] > 0 && bI !== wI ? ` ส่วนเดือนที่ดีที่สุดคือ${mon(ms[bI])} รับสุทธิราว ${exnAmt(opM[bI])}` : ""));
      }
      if(ms.length >= 6){
        const r3 = ms.slice(-3), e = ms.slice(0, -3);
        const avgR = -r3.reduce((t,k) => t + net(MA[k].byAct.operating), 0) / 3, avgE = -e.reduce((t,k) => t + net(MA[k].byAct.operating), 0) / e.length;
        if(avgR > 0 && avgE > 0) s.push(`และถ้าดู 3 เดือนล่าสุด ใช้เงินเฉลี่ยเดือนละ ${exnAmt(avgR)} เทียบกับ ${exnAmt(avgE)} ในช่วงก่อนหน้า ` +
          (avgR > avgE * 1.05 ? "แสดงว่า!!แนวโน้มการใช้เงินเพิ่มขึ้น!!" : avgR < avgE * 0.95 ? "แสดงว่า**แนวโน้มดีขึ้น**" : "ถือว่าใกล้เคียงเดิม"));
      }
      const fm = ms.filter((k,i) => finM[i] > 0);
      if(fm.length) s.push(fm.length === ms.length ? "ส่วนเงินกู้ !!มีเข้ามาทุกเดือน!! สะท้อนว่าบริษัทต้องพึ่งเงินกู้อย่างต่อเนื่อง" : `ส่วนเงินกู้ มีเข้ามา ${fm.length} จาก ${ms.length} เดือน` + (fm.length >= ms.length * 0.6 ? " ซึ่ง!!สะท้อนว่าต้องพึ่งเงินกู้ต่อเนื่อง!!" : ""));
      /* บทพูด: ตัวเลขใต้กราฟ = สุทธิรวมทุกกิจกรรม (รวมเงินกู้) · ถ้าเดือนที่การดำเนินงานใช้เงินมากที่สุดเป็นคนละเดือน พูดทั้งสองแบบ
         (Benya เจอ 2026-11-26: บทพูดบอกมกราคม บทวิเคราะห์บอกตุลาคม) */
      let scr = "";
      if(ms.length >= 2){
        const nets = ms.map(k => Number(MA[k].net) || 0);
        const bI = nets.reduce((x,v,i) => v > nets[x] ? i : x, 0), wI = nets.reduce((x,v,i) => v < nets[x] ? i : x, 0);
        const oW = opM.reduce((x,v,i) => v < opM[x] ? i : x, 0);
        const loanIn = k => MA[k].byAct.financing.in > 0;
        const best = nets[bI] >= 0 ? `เดือนที่ดีที่สุดคือ${mon(ms[bI])} ซึ่งเงินสดสุทธิเป็นบวก ${bA(nets[bI])}${loanIn(ms[bI]) ? " โดยรวมเงินกู้ที่เข้ามาในเดือนนั้นด้วย" : ""}` : `เดือนที่ติดลบน้อยที่สุดคือ${mon(ms[bI])} อยู่ที่ ${bA(nets[bI])}`;
        const worst = nets[wI] < 0 ? `ส่วนเดือนที่ติดลบมากที่สุดคือ${mon(ms[wI])} ที่ ${bA(nets[wI])}` : `ส่วนเดือนที่น้อยที่สุดคือ${mon(ms[wI])} ซึ่งยังเป็นบวก ${bA(nets[wI])}`;
        const opW = opM[oW] < 0 ? (oW === wI ? ` ซึ่งเป็นเดือนที่การดำเนินงานใช้เงินมากที่สุดด้วย ราว ${bA(opM[oW])}` : ` แต่ถ้าดูเฉพาะการดำเนินงาน เดือนที่ใช้เงินมากที่สุดคือ${mon(ms[oW])} ที่ใช้เงินไปสุทธิ ${bA(opM[oW])}${loanIn(ms[oW]) ? " ซึ่งเดือนนั้นมีเงินกู้เข้ามาช่วย ตัวเลขรวมจึงดูไม่ติดลบมาก" : ""}`) : "";
        scr = `ถ้าดูเป็นรายเดือนตลอด ${ms.length} เดือนที่ผ่านมา เมื่อรวมทุกกิจกรรมแล้ว ${best} ${worst}${opW}`;
      } else if(ms.length) scr = `กราฟนี้แสดงกระแสเงินสดของเดือน${exnMonYrFull(ms[0])} โดยแยกให้เห็นทั้งสามกิจกรรม`;
      F["summary.monthly"] = { say: s, script: scr };
    }

    /* 6) KPI ทางการเงิน */
    {
      const emp = Object.entries(A.byCat || {}).reduce((s,[k,v]) => exnIsPay(k) ? s + v.out : s, 0);   // ★ POG: ไม่มี KPI ค่าโฆษณา (ผู้ใช้ตัดออก)
      const K = [
        { n:"ค่าใช้จ่ายต่อยอดขาย", v: opIn ? opOut / opIn * 100 : null, th:80 },
        { n:"ค่าใช้จ่ายพนักงาน", v: opIn ? emp / opIn * 100 : null, th:30 },
      ].filter(x => x.v != null);
      const over = K.filter(x => x.v > x.th).sort((a,b) => b.v / b.th - a.v / a.th);
      const s = [`ต่อมาเป็นตัวชี้วัดทางการเงิน ซึ่งเทียบเงินจ่ายกับเงินรับจากการดำเนินงาน` + (over.length ? ` ${per}มีตัวที่เกินเกณฑ์ ${over.length} ตัว โดยตัวที่เกินมากที่สุดคือ**${over[0].n}** อยู่ที่ ${exnP(over[0].v)} จากเกณฑ์ ${over[0].th}%` : K.length ? " **ด้านค่าใช้จ่ายยังอยู่ในเกณฑ์ทั้งหมด**" : "")];
      const opEx = K[0] && K[0].n === "ค่าใช้จ่ายต่อยอดขาย" ? K[0].v : null;
      if(opEx != null && opEx > 100){
        let t = `ค่าใช้จ่ายต่อยอดขาย ${exnP(opEx)} หมายความว่า!!บริษัทจ่ายเพื่อดำเนินงานมากกว่ายอดขาย ${(opEx/100).toFixed(1)} เท่า!!`;
        if(P && P.op.in > 0){ const p0 = P.op.out / P.op.in * 100; if(Math.abs(opEx - p0) >= 1) t += opEx < p0 ? ` แต่ก็**ดีขึ้น**จาก ${exnP(p0)} ใน${cmpS}` : ` และ!!แย่ลง!!จาก ${exnP(p0)} ใน${cmpS}`; }
        s.push(t);
      } else if(opEx != null){
        const left = 100 - Math.round(opEx);
        s.push(`ค่าใช้จ่ายต่อยอดขาย ${exnP(opEx)} หมายความว่ารับเงินจากการดำเนินงาน 100 บาท ใช้จ่ายไป ${Math.round(opEx)} บาท ` + (opEx > 80 ? `!!เหลือเป็นเงินสดเพียง ${left} บาท!!` : `**เหลือเป็นเงินสด ${left} บาท**`));
      }
      const pay = K.find(x => x.n === "ค่าใช้จ่ายพนักงาน");
      if(pay && !(over[0] && over[0].n === pay.n)) s.push(`ส่วนค่าใช้จ่ายพนักงานคิดเป็น ${exnP(pay.v)} ของเงินรับจากการดำเนินงาน ` + (pay.v > pay.th ? `ซึ่ง!!สูงกว่าเกณฑ์ ${pay.th}%!!` : `ซึ่ง**ยังอยู่ในเกณฑ์ ${pay.th}%**`));
      if(opEx != null && opEx > 80) s.push(`ถ้าจะให้กลับเข้าเกณฑ์ 80% บริษัทต้อง**เพิ่มยอดขายเป็นราว ${exnAmt(opOut / 0.8 / n)}ต่อเดือน** หรือ**ลดเงินจ่ายลงราว ${exnAmt((opOut - opIn * 0.8) / n)}ต่อเดือน**`);
      const cash = A.totalIn ? A.net / A.totalIn * 100 : null;
      if(finIn > 0 && cash != null && cash > 0 && op < 0) s.push("ข้อสังเกตคือ !!อัตรากำไรเงินสดที่เป็นบวกมาจากเงินกู้ ไม่ใช่กำไรจากการดำเนินงาน!!");
      // บทพูด: ตามการ์ดบนจอ (อัตรากำไรเงินสด · อัตราส่วนเงินสดดำเนินงาน · อัตราใช้เงินสด/เดือน · ค่าใช้จ่ายต่อยอดขาย · สัดส่วนค่าใช้จ่ายพนักงาน)
      const pc = v => `**${v < 0 ? "ติดลบ " : ""}${Math.abs(v).toFixed(1)}%**`;
      const s1 = [];
      if(A.totalIn > 0) s1.push(`อัตรากำไรเงินสดอยู่ที่ ${pc(A.net / A.totalIn * 100)}`);
      if(opIn > 0) s1.push(`อัตราส่วนเงินสดจากการดำเนินงานอยู่ที่ ${pc(op / opIn * 100)}`);
      s1.push(`${s1.length ? "และ" : ""}บริษัทใช้เงินเฉลี่ยเดือนละ ${bA(A.totalOut / n)}`);
      const s2 = K.map((x, i) => `${i && i === K.length - 1 ? "และ" : ""}${x.n}อยู่ที่ ${pc(x.v)} จากเกณฑ์ไม่เกิน ${x.th}%`);
      F["summary.kpi"] = { say: s.slice(0, 5),
        script: `ต่อไปมาดูตัวชี้วัดทางการเงินกัน ${s1.join(" ")}` + (s2.length ? ` ส่วนในด้านค่าใช้จ่าย ${s2.join(" ")}` : "") };
    }

    /* 7) Category: Top 5 แยกตามกิจกรรม */
    {
      const opNet = exnCatNet(TX, "operating");
      const outs = Object.entries(opNet).map(([k,v]) => [k, v.out - v.in]).filter(x => x[1] > 0 && !EXN_INCAT.test(x[0])).sort((a,b) => b[1] - a[1]);
      const outTot = outs.reduce((t,x) => t + x[1], 0) || 1;
      const sales = Object.entries(opNet).filter(([k]) => EXN_SALES.test(k)).map(([k,v]) => [k, v.in - v.out]).filter(x => x[1] > 0).sort((a,b) => b[1] - a[1]);
      const salesTot = sales.reduce((t,x) => t + x[1], 0);
      const s = [];
      if(outs.length) s.push(`ขอพาเข้ามาดูตามหมวด ฝั่งรายจ่ายดำเนินงาน หมวดที่ใหญ่ที่สุดคือ**${sh(outs[0][0])}** ราว ${exnAmt(outs[0][1])}` +
        (outs.length >= 3 ? ` เมื่อรวมกับ${exnList(outs.slice(1,3).map(x => sh(x[0])))} สามหมวดนี้คิดเป็น**${exnP(outs.slice(0,3).reduce((t,x) => t + x[1], 0) / outTot * 100)} ของรายจ่ายดำเนินงาน**` : ""));
      if(P){
        const pc = exnCatNet(txOf(S.prev), "operating"), cc = S.avg ? exnCatNet(txOf(S.cur), "operating") : opNet;
        const g = outs.slice(0,3).map(([k]) => { const c = cc[k] ? (cc[k].out - cc[k].in) * (S.avg ? 1/CU.n : 1) : 0, p = pc[k] ? (pc[k].out - pc[k].in) * (S.avg ? 1/P.n : 1) : 0; return { k, w: exnChgS(c, p), r: p > 0 ? c / p : 0 }; }).filter(x => x.w && x.w !== "ใกล้เคียงเดิม");
        if(g.length){ const top = g.slice().sort((a,b) => b.r - a.r)[0]; s.push(`${vs} ` + exnList(g.map(x => x === top && x.r > 1.2 ? `!!${sh(x.k)}${x.w}!!` : `${sh(x.k)}${x.w}`))); }
      }
      if(sales.length){ const p = sales[0][1] / Math.max(1, salesTot) * 100; s.push(`ฝั่งรายรับ ยอดขายราว ${exnAmt(salesTot)} มาจาก**${sh(sales[0][0])} ถึง ${exnP(p)}**` + (p >= 90 ? " ซึ่ง!!พึ่งช่องทางเดียวเกือบทั้งหมด!!" : "")); }
      if(P){
        const pAll = exnCatNet(txOf(S.prev)), cAll = exnCatNet(TX);
        const fresh = Object.entries(cAll).map(([k,v]) => [k, v.out - v.in]).filter(([k,v]) => v >= Math.max(100000, A.totalOut * 0.03) && !(pAll[k] && pAll[k].out > 0)).sort((a,b) => b[1] - a[1]);
        if(fresh.length) s.push(`และมีรายการใหม่ที่${cmpS}ไม่มี คือ**${exnList(fresh.slice(0,2).map(([k,v]) => `${sh(k)} ราว ${exnAmt(v)}`))}**`);
      }
      // บทพูด: ตามโดนัท Top 5 บนจอ (A.byCat ยอดรับ/ยอดจ่ายรวมทุกกิจกรรม — ★ Benya พูดเฉพาะดำเนินงาน แต่จอ POG/Benya วาดรวมเงินกู้ด้วย)
      const topOf = dir => Object.entries(A.byCat || {}).map(([k,v]) => [k, Number(v[dir]) || 0]).filter(x => x[1] > 0).sort((a,b) => b[1] - a[1]);
      const tOut = topOf("out"), tIn = topOf("in"), t = [];
      if(tOut.length) t.push(`ถัดมาเป็นรายละเอียดตามหมวด ฝั่งรายจ่าย หมวดที่ใช้เงินมากที่สุดคือ${sh(tOut[0][0])} ${bA(tOut[0][1])}` + (tOut[1] ? ` รองลงมาเป็น${sh(tOut[1][0])} ${bA(tOut[1][1])}` : "") + (tOut[2] ? ` และ${sh(tOut[2][0])} ${bA(tOut[2][1])}` : ""));
      if(tIn.length) t.push(`${tOut.length ? "ส่วนฝั่งรายรับ" : "ถัดมาเป็นรายละเอียดตามหมวด ฝั่งรายรับ"} เงินส่วนใหญ่มาจาก${sh(tIn[0][0])} ${bA(tIn[0][1])}` + (tIn[1] ? ` ตามด้วย${sh(tIn[1][0])} ${bA(tIn[1][1])}` : ""));
      F["category.top"] = { say: s, script: t.join(" ") };
    }

    /* 8) ค่าใช้จ่ายที่สูงกว่าปกติ (การ์ดตรวจเดือนล่าสุดของช่วงที่เลือก) */
    {
      const an = (typeof edAnomalyData === "function") ? edAnomalyData(data, mf) : null;
      const rows = (an && an.rows) || [];
      if(!an) F["category.anomaly"] = { say: ["ส่วนนี้ใช้หาค่าใช้จ่ายที่สูงผิดปกติ แต่ช่วงนี้ยังไม่มีเดือนก่อนหน้าให้เทียบ"] };
      else {
        const tk = an.target;
        const tgt = S.kind === "month" ? "เดือนนี้" : `เดือน${exnMonFull(tk)}ซึ่งเป็นเดือนล่าสุด`;
        const intro = `เมื่อเทียบเงินจ่ายแต่ละหมวดของ${tgt} กับค่าเฉลี่ย ${an.nB || 6} เดือนก่อนหน้า จะพบว่า`;   // ★ จำนวนเดือนจริง (บทพูดพูดเลขนี้ด้วย)
        const tTx = txOf([tk]);
        const pay = cat => exnPayeesOf(tTx.filter(t => t.category === cat), "out");
        const dTot = an.curTotal - an.baseAvgTotal, mo = S.kind === "month" ? "เดือนนี้" : "เดือน" + exnMonFull(tk);
        const small = an.baseAvgTotal > 0 && Math.abs(dTot) < an.baseAvgTotal * 0.05;
        if(!rows.length) F["category.anomaly"] = { say: [`${intro}**ไม่มีหมวดที่สูงผิดปกติ**`,
          small ? `ภาพรวมเงินจ่าย${mo}จึง**ใกล้เคียงค่าเฉลี่ย** ต่างกันเพียงราว ${exnAmt(dTot)}` : `ภาพรวมเงินจ่าย${mo}${dTot >= 0 ? "สูงกว่า" : "ต่ำกว่า"}ค่าเฉลี่ยราว ${exnAmt(dTot)} โดยกระจายอยู่หลายหมวด ไม่มีหมวดใดโดดขึ้นมา`] };
        else {
          const r0 = rows[0], p0 = pay(r0.cat)[0], r1 = rows[1];
          const totS = `ภาพรวมเงินจ่าย${mo}จึง${small ? "ใกล้เคียงค่าเฉลี่ย ต่างกันราว " : dTot >= 0 ? "!!สูงกว่า!!ค่าเฉลี่ยราว " : "**ต่ำกว่า**ค่าเฉลี่ยราว "}${exnAmt(dTot)}`;
          const s = [`${intro}หมวดที่สูงผิดปกติที่สุดคือ!!${sh(r0.cat)}!! ซึ่งเกินค่าเฉลี่ยราว ${exnAmt(r0.cur - r0.avg)}` + (p0 ? ` โดยจ่ายให้${p0.name}` : "")];
          s.push(r0.kind === "new" ? `เป็นรายการใหม่ที่ไม่เคยมีใน ${an.nB || 6} เดือนก่อน **จึงควรยืนยันว่าเป็นรายการครั้งเดียว**`
            : r0.kind === "irregular" ? `รายการนี้จ่ายเพียง ${r0.seen} จาก ${r0.months} เดือน **จึงอาจเป็นแค่รอบการจ่าย** ไม่ใช่ค่าใช้จ่ายที่เพิ่มขึ้นจริง`
            : "เป็นรายการที่จ่ายทุกเดือน แต่เดือนนี้สูงขึ้น **จึงควรเช็กว่าเป็นการปรับขึ้นถาวรหรือไม่**");
          if(r1) s.push(`รองลงมาคือ${sh(r1.cat)} ซึ่งเกินค่าเฉลี่ยราว ${exnAmt(r1.cur - r1.avg)}`);
          s.push(totS);
          F["category.anomaly"] = { say: s, prompts: rows.slice(0,3).map(r => `เหตุผลที่${sh(r.cat)}สูงขึ้น`) };
        }
        if(an.nB){
          const r0 = rows[0];
          F["category.anomaly"].script = `ต่อมาเป็นการตรวจค่าใช้จ่ายที่สูงกว่าปกติ เดือน${exnMonFull(an.target)} บริษัทจ่ายรวม ${bA(an.curTotal)} ขณะที่ค่าเฉลี่ย ${an.nB} เดือนก่อนหน้าอยู่ที่ ${bA(an.baseAvgTotal)}` +
            (r0 ? ` โดยมี ${rows.length} หมวดที่สูงกว่าปกติ ตัวที่เด่นที่สุดคือ${sh(r0.cat)} ซึ่ง${S.kind === "month" ? "เดือนนี้" : "เดือนนั้น"}จ่ายไป ${bA(r0.cur)} จากปกติราว ${bA(r0.avg)}` : " และไม่มีหมวดใดที่สูงผิดปกติ");
        }
      }
    }

    /* 9) ยอดเงินแยกบัญชี */
    {
      const mo = (data.months || []).find(m => m.key === S.last);
      const accts = ((mo && mo.accounts) || []).map(a => { const ac = (data.accounts || {})[a.accountKey] || {}; return { name: ((ac.bank || "") + " " + (ac.no || a.accountKey || "")).trim(), no: String(ac.no || ""), close: Number(a.closing) || 0 }; }).sort((a,b) => b.close - a.close);   // ★ POG: ชื่อบัญชีจาก data.accounts
      const tot = accts.reduce((t,a) => t + Math.max(0, a.close), 0);   // ★ POG: ฐานสัดส่วน = บัญชียอดบวก (บัญชี OD ติดลบทำให้เกิน 100%)
      const flows = Object.values(A.byAcct || {}).sort((a,b) => b.out - a.out);
      const tiny = accts.filter(a => tot > 0 && a.close < tot * 0.01);
      const s = [];
      if(accts.length <= 1) s.push(`ณ สิ้น${exnMonYrFull(S.last)} เงินสดทั้งหมดของบริษัท**อยู่ในบัญชีเดียว** รายการรับและจ่ายทั้งหมดผ่านบัญชีนี้`);
      else {
        s.push(`ต่อมาเป็นยอดเงินแยกตามบัญชี ณ สิ้น${exnMonYrFull(S.last)} เงินสดกระจายอยู่ใน ${accts.length} บัญชี โดยส่วนใหญ่ **${exnP(accts[0].close / Math.max(1, tot) * 100)} อยู่ในบัญชี ${accts[0].name}**`);
        if(accts[1] && accts[1].close > 0) s.push(`รองลงมาคือบัญชี ${accts[1].name} ราว ${exnAmt(accts[1].close)}`);
        if(flows.length && A.totalOut > 0){ const same = String(flows[0].no || "") === accts[0].no; s.push(same ? `และเงินจ่าย ${exnP(flows[0].out / A.totalOut * 100)} ก็ออกจากบัญชีหลักนี้` : `ส่วนเงินจ่าย ${exnP(flows[0].out / A.totalOut * 100)} ออกจากบัญชี ${flows[0].bank} ${flows[0].no}`); }
      }
      if(tiny.length) s.push(`ข้อควรระวังคือ !!อีก ${tiny.length} บัญชีมียอดเหลือน้อย!! ถ้ามีรายการตัดจ่ายจากบัญชีเหล่านี้ ต้องโอนเงินเข้าก่อน`);
      // บทพูด: "บัญชีกสิกรไทย ลงท้าย 4863 …" (พูดเลข 4 ตัวท้ายแทนเลขบัญชีเต็ม) · ไม่เกิน 4 บัญชี ที่เหลือรวมเป็นก้อนเดียว
      const sayAc = a => { const ac = (data.accounts || {})[a.key] || {}, dg = String(ac.no || a.key || "").replace(/\D/g, ""), bk = String(ac.bank || "").trim();
        return "บัญชี" + (bk ? (/^[A-Za-z0-9]/.test(bk) ? " " : "") + bk : "") + (dg ? " ลงท้าย " + dg.slice(-4) : ""); };
      const ac2 = ((mo && mo.accounts) || []).map(a => ({ key: a.accountKey, close: Number(a.closing) || 0 })).sort((a,b) => b.close - a.close);
      const t4 = ac2.slice(0, 4), rest = ac2.slice(4), sumAll = ac2.reduce((t,a) => t + a.close, 0);
      const amtS = v => v < 0 ? `ติดลบ ${bA(v)}` : bA(v);
      if(ac2.length) F["banks.accounts"] = { say: s,
        script: `สำหรับยอดเงินแยกตามบัญชี ณ สิ้น${exnMonYrFull(S.last)} บริษัทมีเงินรวม ${amtS(sumAll)} ` +
          (ac2.length > 1 ? `กระจายอยู่ใน ${ac2.length} บัญชี โดยแบ่งอยู่ใน` + t4.map((a,i) => `${i ? (i === t4.length - 1 && !rest.length ? " และ" : " ") : ""}${sayAc(a)} ${a.close < 0 ? "ติดลบ" : "มี"} ${bA(a.close)}`).join("") +
            (rest.length ? ` และอีก ${rest.length} บัญชีรวมกัน ${amtS(rest.reduce((t,a) => t + a.close, 0))}` : "")
          : `ซึ่งทั้งหมดอยู่ใน${sayAc(ac2[0])}`) };
      else F["banks.accounts"] = { say: s };
    }

    /* 10) Transaction Explorer */
    {
      const big = TX.filter(t => t.out > 0).sort((a,b) => b.out - a.out).slice(0, 3);
      const bigIn = TX.filter(t => t.in > 0).sort((a,b) => b.in - a.in)[0];
      const inWho = bigIn ? exnPayeeName(bigIn) : "";
      // รายการชื่อเดียวกันรวมเป็นก้อนเดียว ("ค่าสินค้า 3 รายการ ราว …") ไม่พูดชื่อซ้ำ 3 ครั้ง
      const nm = (w, x) => w + (/^[A-Za-z0-9]/.test(x) ? " " : "") + x;   // "ให้" + "Supplier" → "ให้ Supplier"
      const bigG = [];
      // ★ คำอธิบายรายการตัดหมายเหตุในวงเล็บ / หลัง * ทิ้ง (อ่านออกเสียงยาวเกิน) · ชื่อผู้รับที่อยู่ในคำอธิบายแล้ว (ต่างกันแค่คำนำหน้า/เว้นวรรค) ไม่ต่อ "ให้…" ซ้ำ
      const dsc = t => exnTxDesc(t).replace(/\s*[(*].*$/, "").trim();
      const hasWho = (d, w) => { const k = x => String(x || "").replace(/^(คุณ|นาย|นางสาว|นาง)\s*/, "").replace(/\s+/g, ""); return !!k(w) && k(d).includes(k(w)); };
      big.forEach(t => { const who = exnPayeeName(t), ds = dsc(t), lb = (ds || sh(t.category)) + (who && !hasWho(ds, who) ? nm("ให้", who) : ""); const g = bigG.find(x => x.lb === lb); if(g) g.v.push(t.out); else bigG.push({ lb, v:[t.out] }); });
      F["explorer.note"] = big.length ? { say: [
        "ส่วนนี้เป็นรายการเดินบัญชีทั้งหมด ซึ่งค้นหาและกรองดูได้ทุกรายการ ขอยกเฉพาะรายการใหญ่ที่ควรรู้",
        `ฝั่งเงินจ่าย รายการใหญ่ที่สุด ${big.length} รายการรวมกันคิดเป็น**${exnP(big.reduce((t,x) => t + x.out, 0) / Math.max(1, A.totalOut) * 100)} ของเงินจ่ายทั้งหมด**`,
        `ได้แก่${exnList(bigG.map(g => g.v.length > 1 ? `${g.lb} ${g.v.length} รายการ ราว ${exnAnd(g.v.map(exnAmt))}` : `${g.lb} ราว ${exnAmt(g.v[0])}`))}`,
        bigIn ? `ส่วนฝั่งเงินรับ รายการใหญ่ที่สุดคือ${dsc(bigIn) || sh(bigIn.category)}${inWho && !hasWho(dsc(bigIn), inWho) ? nm("จาก", inWho) : ""} ราว ${exnAmt(bigIn.in)}` : "",
      ].filter(Boolean) } : { say: [] };
      // บทพูด: ชวนค้นก่อน แล้วค่อยยกรายการใหญ่ (โหมด "พูดรวมวิเคราะห์" ต่อด้วยสัดส่วน 3 รายการแรก · รายการรับที่ใหญ่ที่สุด)
      const gT = g => g.v.length > 1 ? `${g.lb} ${g.v.length} รายการ รวม ${bA(g.v.reduce((a,c) => a + c, 0))}` : `${g.lb} ${bA(g.v[0])}`;
      F["explorer.note"].script = `หน้านี้รวบรวมรายการเงินรับและเงินจ่ายทั้งหมดของ${per}ไว้ ผู้บริหารค้นหรือกรองดูรายการไหนก็ได้ทันที` +
        (bigG.length ? ` ขอยกเฉพาะรายการใหญ่ รายการจ่ายที่ใหญ่ที่สุดคือ${gT(bigG[0])}` + (bigG[1] ? ` รองลงมาคือ${gT(bigG[1])}` : "") : "");
    }

    /* 11) งบกระแสเงินสดรายเดือน */
    {
      const s = ["ต่อไปเป็นงบกระแสเงินสดรายเดือน ซึ่งเรียงเงินรับ–จ่ายแต่ละหมวดไว้ทีละเดือน ช่วยให้เห็นว่ารายการไหนจ่ายประจำ และรายการไหนขึ้นลงตามรอบ"];
      if(n >= 3){
        const per2 = S.keys.map(k => exnCatNet(txOf([k]), "operating"));
        const cats = [...new Set(per2.flatMap(o => Object.keys(o)))].filter(k => !EXN_INCAT.test(k));
        const rows = cats.map(k => { const v = per2.map(o => o[k] ? o[k].out - o[k].in : 0); return { k, avg: v.reduce((a,b) => a + b, 0) / n, min: Math.min(...v), max: Math.max(...v) }; });
        const every = rows.filter(x => x.min > 0).sort((a,b) => b.avg - a.avg);
        const fixed = every.reduce((t,x) => t + x.avg, 0), inM = opIn / n;
        if(every.length){
          s.push(`ค่าใช้จ่ายที่ต้องจ่ายทุกเดือน เช่น ${exnList(every.slice(0,3).map(x => sh(x.k)))} รวมแล้วราว **${exnAmt(fixed)}ต่อเดือน**`);
          s.push(inM < fixed ? `ขณะที่ยอดรับจากการดำเนินงานเฉลี่ยเดือนละ ${exnAmt(inM)} แปลว่า!!ยอดรับยังไม่พอจ่ายแม้แต่ค่าใช้จ่ายประจำ!!` : `ยอดรับจากการดำเนินงานครอบคลุมค่าใช้จ่ายประจำได้ **${exnP(inM / Math.max(1, fixed) * 100)}**`);
        }
        const vol = rows.sort((a,b) => (b.max - b.min) - (a.max - a.min))[0];
        if(vol && vol.max - vol.min > 20000) s.push(`และหมวดที่ต้องวางแผนเป็นพิเศษคือ**${sh(vol.k)}** เพราะผันผวนที่สุด บางเดือนสูงถึง ${exnAmt(vol.max)}`);
      } else if(P){
        const ups = drivers.filter(x => x.d > 0).slice(0, 2), downs = drivers.filter(x => x.d < 0).slice(-2).reverse();
        if(ups.length) s.push(`${vs} หมวดที่จ่ายเพิ่มขึ้นมากที่สุดคือ` + exnList(ups.map((x,i) => i === 0 ? `!!${sh(x.k)} ราว ${exnAmt(x.d)}!!` : `${sh(x.k)} ราว ${exnAmt(x.d)}`)));
        if(downs.length) s.push("ส่วนหมวดที่จ่ายลดลงคือ" + exnList(downs.map(x => `${sh(x.k)} ราว ${exnAmt(x.d)}`)));
      }
      F["stmt.trend"] = { say: s.length > 1 ? s : [],
        script: `ส่วนงบกระแสเงินสด${n > 1 ? "รายเดือน" : ""}จะแสดงเงินรับและเงินจ่ายแยกตามหมวด${n > 1 ? "ในแต่ละเดือน" : ""} โดย${S.kind === "month" ? "เดือนนี้" : "ทั้งช่วงนี้"}การดำเนินงาน${op < 0 ? "ใช้เงินไปสุทธิ" : "สร้างเงินสดได้สุทธิ"} ${bA(op)}` +
          (hasOC ? ` และเมื่อรวมทุกกิจกรรมแล้ว เงินสด${cUp ? "เพิ่มขึ้น" : "ลดลง"}จาก ${bA(A.opening)} ${cUp ? "เป็น" : "เหลือ"} ${bA(A.closing)}` : "") };
    }

    /* 12) ปิดท้าย: เงินสดเพียงพอถึงเมื่อไหร่ (คิด ณ สิ้นช่วงที่เลือก)
       ★ (2026-11-26 ผู้ใช้ทักว่าผิด — BIO: "เงินบริษัทมีแค่ 3.8 หมื่นบาท จะเพียงพอต่อการจ่ายได้ยังไง ตอนนี้ต้องเน้นไปที่การเพิ่มยอดขาย
         หรือลดค่าใช้จ่ายมั้ย") เดิม: ถ้าการดำเนินงานรวมลงทุนเป็นบวกเฉลี่ย บอก "เพียงพอ…วางแผนใช้เงินส่วนเกินได้" ทุกกรณี ไม่ดูว่าเงินที่มีเทียบกับรายจ่ายเท่าไร
         ตอนนี้: วัดเสมอว่า เงิน (ที่ใช้ได้จริง) ÷ รายจ่ายเฉลี่ยต่อเดือน (ทุกกิจกรรม รวมคืนเงินกู้ · ช่วงเดียวกับ burn) พอจ่ายได้กี่วัน/เดือน
         · ไม่ถึง 3 เดือน = ตึงตัว → ข้อสุดท้ายบอกทิศทางให้ชัด: การดำเนินงานยังมีเงินเหลือ = เงินสำรองน้อย → เน้นเร่งเก็บเงิน/เพิ่มยอดขาย
           + ชะลอรายจ่ายที่เลื่อนได้ · เงินเข้าออกพอ ๆ กัน = ต้องทำทั้งสองทาง · ใช้เงินสุทธิ (burn > 0) = เพิ่มยอดขายหรือลดค่าใช้จ่ายรวมกันเท่า burn ต่อเดือน
         · "วางแผนใช้เงินส่วนเกินได้" เฉพาะเมื่อพอจ่ายได้ตั้งแต่ 6 เดือนขึ้นไป */
    {
      const l6 = S.all.filter(k => k <= S.last).slice(-6), nL = Math.max(1, l6.length);
      const burn = -l6.reduce((t,k) => t + net(MA[k].byAct.operating) + net(MA[k].byAct.investing), 0) / nL;
      const UC = exnUsableCash(data, mf, A.closing), cash = UC.cash, lbl = UC.part ? "เงินที่ใช้ได้จริง" : "เงินสด";   // ★ เงินที่ใช้ได้จริง (ผู้ใช้ขอ 2026-11-25)
      const outM = l6.reduce((t,k) => t + (Number(MA[k].totalOut) || 0), 0) / nL;   // รายจ่ายเฉลี่ยต่อเดือน (ทุกกิจกรรม)
      const cover = outM > 0 && cash > 0 ? cash / outM : null;
      const covTxt = cover == null ? "" : cover < 1 ? `${Math.max(1, Math.round(cover * 30))} วัน` : `${cover.toFixed(1)} เดือน`;
      const tight = cash <= 0 || (cover != null && cover < EXN_BUFFER_MONTHS);
      const runway = burn > 0 ? cash / burn : null;
      const runTxt = runway == null ? "" : (runway < 1 ? `${Math.max(1, Math.round(runway*4.3))} สัปดาห์` : `${runway.toFixed(1)} เดือน`);
      const runOut = (() => { if(runway == null) return ""; const [y,m] = S.last.split(".").map(Number); const d = new Date(y, m, 0); d.setDate(d.getDate() + Math.round(runway*30.4)); return exnMonYrFull(d.getFullYear() + "." + String(d.getMonth()+1).padStart(2,"0")); })();
      const need = burn > 0 ? Math.max(0, EXN_BUFFER_MONTHS * burn - cash) : 0;
      // "เงินที่มี เทียบรายจ่ายต่อเดือน" — โหมดพูดรวมวิเคราะห์ตัดตัวเลขซ้ำกับบทพูดออก (EXN_TALK_SUB)
      const covS = cover == null ? "" : `${lbl}ที่มีอยู่ตอนนี้ราว ${exnAmt(cash)} เทียบกับรายจ่ายเฉลี่ยเดือนละ ${exnAmt(outM)} ` +
        (cover < 1 ? `!!พอจ่ายได้${cover * 30 < 1 ? "ไม่ถึง 1 วัน" : `เพียงราว ${covTxt}`}!! ถ้าเงินเข้าช้ากว่ารายจ่ายแม้ไม่กี่วัน ก็จะไม่พอจ่าย`
          : cover < EXN_BUFFER_MONTHS ? `พอจ่ายได้ราว ${covTxt} ซึ่ง!!ยังค่อนข้างตึงตัว!!`
          : `**พอจ่ายได้ราว ${covTxt}** ถือว่าเพียงพอ` + (cover >= 6 ? " และวางแผนใช้เงินส่วนเกินได้" : ""));
      const s = [];
      if(burn > 0){
        s.push(`สุดท้ายเรื่องความเพียงพอของเงินสด ช่วง ${nL} เดือนล่าสุด การดำเนินงานรวมการลงทุนใช้เงินเฉลี่ยราว ${exnAmt(burn)}ต่อเดือน`);
        if(cash <= 0) s.push("!!เงินที่ใช้ได้จริงไม่เหลือแล้ว!! รายจ่ายช่วงถัดไปต้องพึ่งเงินเข้าใหม่หรือเงินกู้ทั้งหมด");
        else s.push(`ด้วย${UC.part ? `เงินที่ใช้ได้จริงราว ${exnAmt(cash)}` : `เงินสดที่มีอยู่ราว ${exnAmt(cash)}`} ${runway < 3 ? `!!จะใช้ได้ราว ${runTxt}!!` : `**จะใช้ได้ราว ${runTxt}**`} หรือถึงประมาณ${runOut} ถ้าไม่มีเงินกู้เข้ามาเพิ่ม`);
        if(need > 0) s.push(`ถ้าต้องการสำรองเงินไว้ ${EXN_BUFFER_MONTHS} เดือน บริษัท!!ต้องหาเงินเพิ่มอีกราว ${exnAmt(need)}!!`);
        s.push(`จึงขอให้ผู้บริหารพิจารณา**แหล่งเงินสำหรับช่วงถัดไป** และต้อง**เพิ่มยอดขายหรือลดค่าใช้จ่ายรวมกันให้ได้ราว ${exnAmt(burn)}ต่อเดือน** จึงจะหยุดใช้เงินสะสม` +
          (up[0] ? ` โดยเริ่มจาก**ควบคุม${sh(up[0].k)}** ซึ่งเป็นรายการที่เพิ่มขึ้นมากที่สุด` : ""));
      } else {
        const gen = -burn, even = gen < Math.max(1000, outM * 0.02);   // เหลือไม่ถึง 2% ของรายจ่าย = เงินเข้าออกพอ ๆ กัน
        const loanIn = l6.some(k => MA[k].byAct.financing.in > 0);
        s.push(`สุดท้ายเรื่องความเพียงพอของเงินสด ช่วง ${nL} เดือนล่าสุด ` + (even
          ? `เงินเข้ากับเงินออกของการดำเนินงานรวมการลงทุน**ใกล้เคียงกัน** เหลือเฉลี่ยเพียงเดือนละ ${exnAmt(gen)}`
          : `การดำเนินงานรวมการลงทุน**สร้างเงินสดได้เองราว ${exnAmt(gen)}ต่อเดือน**` + (loanIn ? "" : " จึงไม่ต้องพึ่งเงินกู้")));
        if(cash <= 0) s.push(`แต่!!${lbl}ไม่เหลือแล้ว!! รายจ่ายช่วงถัดไปต้องรอเงินเข้าใหม่ก่อน`);
        else if(covS) s.push((tight ? "แต่" : "และ") + covS);
        if(tight){
          const short = Math.max(0, (cover != null && cover >= 1 ? EXN_BUFFER_MONTHS : 1) * outM - Math.max(0, cash));   // เป้าเงินสำรอง: ไม่ถึงเดือน → 1 เดือน · 1–3 เดือน → 3 เดือน
          const goal = cover != null && cover >= 1 ? `${EXN_BUFFER_MONTHS} เดือน` : "1 เดือน";
          s.push((even
            ? `จึงต้องทำทั้งสองทาง คือ**เพิ่มยอดขายและเร่งเก็บเงินจากลูกค้า** ควบคู่กับ**ลดหรือชะลอค่าใช้จ่าย** ให้มีเงินสำรองอย่างน้อยเท่ารายจ่าย ${goal}`
            : `แสดงว่าปัญหาอยู่ที่**เงินสำรองน้อยเกินไป** ไม่ใช่การดำเนินงานขาดเงิน จึงขอให้ผู้บริหารเน้น**เร่งเก็บเงินจากลูกค้าและเพิ่มยอดขาย** ควบคู่กับ**ชะลอรายจ่ายที่เลื่อนได้** จนมีเงินสำรองอย่างน้อยเท่ารายจ่าย ${goal}`) +
            (short > 0 ? ` ซึ่งยังขาดอีกราว ${exnAmt(short)}` : ""));
        }
      }
      s.push("ขอจบส่วนของกระแสเงินสดไว้เท่านี้");
      // บทพูด: เงินที่ใช้คิด = เงินที่ใช้ได้จริง (เหมือนบทวิเคราะห์) · เงินไม่เหลือ = บทวิเคราะห์ข้อถัดไปพูดเอง
      let scr = `และเพื่อปิดท้าย ขอสรุปเรื่องความเพียงพอของเงินสด ณ สิ้น${exnMonYrFull(S.last)} บริษัทมีเงินสดอยู่ ${bA(A.closing)}` + (UC.part ? ` ซึ่งใช้ได้จริงราว ${bA(cash)}` : "");
      if(burn > 0) scr += ` ในขณะที่ช่วง ${nL} เดือนล่าสุด การดำเนินงานรวมการลงทุนใช้เงินไปเฉลี่ยเดือนละ ${bA(burn)}` +
        (cash > 0 ? ` หมายความว่าถ้าไม่มีเงินเข้ามาเพิ่ม ${UC.part ? "เงินที่ใช้ได้จริง" : "เงินที่มีอยู่"}จะใช้ได้อีก**ราว ${runTxt}** หรือถึงประมาณ${runOut}` : "");
      else scr += ` และช่วง ${nL} เดือนล่าสุด การดำเนินงานรวมการลงทุนสร้างเงินสดได้เองเฉลี่ยเดือนละ ${bA(-burn)}` + (outM > 0 ? ` ขณะที่รายจ่ายทั้งหมดเฉลี่ยเดือนละ ${bA(outM)}` : "");
      F["stmt.close"] = { say: s, prompts: ["เรื่องที่ขอให้ผู้บริหารพิจารณา"], script: scr };
    }
    return F;
  }

  /* ---------- บทวิเคราะห์: งบกำไรขาดทุน / งบแสดงฐานะการเงิน ----------
     งบฐานะ = ชุดเดียวกับ POG (หน้างบฐานะของ POG พอร์ตมาจาก BIO) · P&L = ★ BIO (ด้านล่าง) — น้ำเสียง/รูปประโยคเดียวกับ Benya
       ตัวเลขทุกตัวมาจากค่าที่หน้าคำนวณแล้วส่งมา (exnMountFin) → ตรงกับบนจอเสมอ
       P&L ของ POG: % ทุกตัวคิดจาก "รายได้จากการขาย" (ไม่รวมรายได้อื่น) แบบเดียวกับหน้า · ไม่มีคะแนนสุขภาพ (ทีมขอเอาออก) */
  function exnFinDrafts(which, d) {
    const F = {};
    if (which === "pnl") {
      /* ★ BIO: เขียนตามกล่องบนหน้า P&L ของ BIO (Pareto แหล่งรายได้/ค่าใช้จ่าย · กราฟรายเดือน · โดนัท · คะแนนสุขภาพ ·
         CFO Insight · ไม่มีงบประมาณ) — % ทุกตัวคิดจาก "รายได้รวม" (ขาย + รายได้อื่น) แบบเดียวกับหน้า (PL_compute)
         ตัวเลขทุกตัวมาจากค่าที่หน้าคิดแล้วส่งมา (comp / groups / accounts / k / health / recs) → ตรงกับบนจอเสมอ
         ★ (2026-11-26) บทพูดลื่นขึ้น — ข้อแรกของแต่ละกรอบเปิดเรื่อง + ตัวเลขหลักแบบพูด แล้วค่อยความหมาย/สาเหตุ/ข้อสรุป */
      if (!d || !d.comp || !d.groups || !d.lastMonth || d.isSample) return null;
      const n = d.lastMonth, G = d.groups, C = d.comp, K = d.k || {};
      const MF = (d.monthsFull && d.monthsFull.length === 12) ? d.monthsFull : EXN_MON_FULL;
      const yr = d.year || "";
      const idxAll = [...Array(n).keys()];
      const sum = (arr, idx) => (idx || idxAll).reduce((t, i) => t + (Number((arr || [])[i]) || 0), 0);
      const opexArr = idxAll.map(i => (Number(G.selling[i]) || 0) + (Number(G.admin[i]) || 0));
      const finArr = idxAll.map(i => Number(G.finance[i]) || 0);
      const revArr = C.totalRevenue || [];
      const rev = Number(K.revenue) || sum(revArr), gp = Number(K.gp) || sum(C.grossProfit), net = Number(K.net) || sum(C.netProfit);
      const other = sum(G.otherIncome), opex = sum(opexArr), fin = sum(finArr), cost = Number(K.cost) || sum(C.totalCost);
      const w = n >= 6 ? 3 : Math.max(1, Math.floor(n / 2));
      const eI = [...Array(w).keys()], lI = eI.map(i => n - w + i);
      const avg = (arr, idx) => sum(arr, idx) / idx.length;
      const mName = i => MF[i] || "";
      const lab = idx => idx.length > 1 ? `${mName(idx[0])}–${mName(idx[idx.length - 1])}` : mName(idx[0]);
      const eL = lab(eI), lL = lab(lI);
      const revE = avg(revArr, eI), revL = avg(revArr, lI), opxE = avg(opexArr, eI), opxL = avg(opexArr, lI);
      const finE = avg(finArr, eI), finL = avg(finArr, lI), netE = avg(C.netProfit, eI), netL = avg(C.netProfit, lI);
      const revUp = n >= 2 && revL > revE * 1.05;
      const gm = rev ? gp / rev * 100 : 0;
      const pct = v => rev ? v / rev * 100 : 0;
      const profitMonths = idxAll.filter(i => (Number(C.netProfit[i]) || 0) > 0).map(mName);
      const span = n > 1 ? `ตั้งแต่${mName(0)}ถึง${mName(n - 1)} ${yr}` : `เดือน${mName(0)} ${yr}`;
      const perP = n > 1 ? "ช่วงนี้" : "เดือนนี้";
      const isStock = nm => /ต้นงวด|ปลายงวด|คงเหลือ|สำเร็จรูป|ระหว่างผลิต|ระหว่างทำ|สต็อก|stock|inventory/i.test(String(nm || ""));   // = PL_isStock ของหน้า
      const accts = g => ((d.accounts && d.accounts[g]) || []).filter(a => !isStock(a.name)).map(a => ({ name: String(a.name || a.code || "").trim(), arr: a.arr || [], total: sum(a.arr || []) }));
      const revName = nm => String(nm || "").replace(/^รายได้\s*(จาก)?\s*/, "").trim() || nm;   // "รายได้จากการขาย…" → "การขาย…"
      const isPay = nm => /เงินเดือน|ค่าจ้าง|สวัสดิการ|บุคลากร|พนักงาน/.test(nm) && !/จ้างเหมา/.test(nm);
      // ★ บทพูด (script) แบบ Benya (2026-11-26) — ตัวเลขตามการ์ด / Pareto / กราฟ / คะแนนบนหน้า P&L ของ BIO (% ต่อรายได้รวมเหมือนหน้า)
      const bA = v => `**${exnAmt(v)}**`;
      const nl = v => `${v < 0 ? "ขาดทุนสุทธิ" : "มีกำไรสุทธิ"} ${bA(v)}`;

      F["pnl.brief"] = { script: `ต่อไปเป็นงบกำไรขาดทุน${span} ซึ่งดูผลประกอบการตามหลักบัญชี ภาพรวม${perP}บริษัทมีรายได้รวม ${bA(rev)} และ${nl(net)} ซึ่งจะขอไล่ให้ดูทีละส่วนว่าผลนี้เกิดจากอะไร`, say: [
        `ต่อไปเป็นงบกำไรขาดทุน${span} ซึ่งดูผลประกอบการตามหลักบัญชี คือรายได้ที่รับรู้ หักต้นทุนและค่าใช้จ่ายของช่วงเดียวกัน`,
        `${perP}บริษัทมีรายได้รวมราว **${exnAmt(rev)}** และ${net < 0 ? `!!ขาดทุนสุทธิราว ${exnAmt(net)}!!` : `**มีกำไรสุทธิราว ${exnAmt(net)}**`}` + (rev > 0 ? ` หรือ${net < 0 ? "ขาดทุน" : "กำไร"} ${exnP(pct(net))} ของรายได้` : ""),
        net < 0 ? `ประเด็นหลักที่อยากให้เห็นคือ ${revUp ? "**รายได้โตต่อเนื่อง** แต่" : ""}!!ค่าใช้จ่ายขายและบริหารรวมดอกเบี้ยยังสูงกว่ากำไรขั้นต้น!! บริษัทจึงยังไม่ถึงจุดคุ้มทุน`
          : `ประเด็นหลักที่อยากให้เห็นคือ **บริษัทมีกำไรจากการดำเนินงาน**${revUp ? " และ**รายได้โตต่อเนื่อง**" : ""}`,
      ] };

      {
        const s = [`เริ่มจากรายได้ลงไปถึงกำไร รายได้รวมหักต้นทุนขายแล้ว เหลือกำไรขั้นต้นราว **${exnAmt(gp)}**`];
        s.push(`คิดเป็นอัตรากำไรขั้นต้น **${exnP(gm)}** หมายความว่าขายได้ 100 บาท เหลือ ${Math.round(gm)} บาทหลังหักต้นทุนขาย`);
        s.push(`แต่ค่าใช้จ่ายขายและบริหารรวมดอกเบี้ยสูงถึง **${exnP(pct(opex + fin))} ของรายได้รวม**` + (gp > 0 && opex + fin > gp ? ` หรือ !!${((opex + fin) / gp).toFixed(1)} เท่าของกำไรขั้นต้น!!` : ""));
        if (other < -1000) s.push(`และ!!รายได้อื่นติดลบราว ${exnAmt(other)}!! ซึ่งกดกำไรสุทธิลงอีก`);
        if (net < 0 && gp > 0 && opex + fin > gp) s.push("ข้อสรุปจึงเป็นว่า **ปัญหาอยู่ที่ค่าใช้จ่าย ไม่ใช่ต้นทุนขาย**");
        else if (net < 0 && gp <= 0) s.push("ข้อสรุปจึงเป็นว่า !!ต้นทุนขายสูงจนไม่เหลือกำไรขั้นต้น!! ต้องทบทวนราคาขายและต้นทุนสินค้าก่อน");
        else if (net >= 0) s.push(`สรุปคือ **กำไรขั้นต้นพอครอบคลุมค่าใช้จ่ายทั้งหมด** เหลือเป็นกำไรสุทธิราว ${exnAmt(net)}`);
        F["pnl.kpi"] = { say: s.slice(0, 5),   // บทพูด: การ์ด รายได้รวม · ต้นทุนขาย % · กำไรขั้นต้น margin · กำไรสุทธิ %
          script: `เริ่มจากรายได้รวม ${bA(rev)} เมื่อหักต้นทุนขาย ${bA(cost)} หรือ ${exnP(pct(cost))} ของรายได้แล้ว เหลือ${gp < 0 ? "ขาดทุนขั้นต้น" : "กำไรขั้นต้น"} ${bA(gp)} คิดเป็นอัตรากำไรขั้นต้น **${exnP(gm)}**` +
            ` จากนั้นหัก${exnAnd([`ค่าใช้จ่ายขายและบริหาร ${bA(opex)}`, fin > 0 ? `ต้นทุนทางการเงิน ${bA(fin)}` : ""])} บริษัทจึง${nl(net)}` + (rev > 0 ? ` หรือ${net < 0 ? "ขาดทุน" : "กำไร"} **${exnP(pct(net))}** ของรายได้รวม` : "") };
      }

      {
        const gmR = rev ? gp / rev : 0, fixed = opex + fin;
        if (!(gmR > 0)) F["pnl.breakeven"] = { say: ["ช่วงนี้!!คำนวณจุดคุ้มทุนไม่ได้!! เพราะกำไรขั้นต้นไม่เป็นบวก"] };
        else {
          const beM = fixed / gmR / n, revM = rev / n, gap = beM - revM;
          const s = [`จุดคุ้มทุนคือระดับรายได้ที่กำไรขั้นต้นพอดีกับค่าใช้จ่ายทั้งหมด ซึ่งตอนนี้อยู่ที่รายได้ราว **${exnAmt(beM)}ต่อเดือน**`];
          s.push(`เทียบกับที่ทำได้จริงเฉลี่ยเดือนละ ${exnAmt(revM)} หรือ ${exnP(revM / beM * 100)} ของจุดคุ้มทุน` + (n >= 2 && revL > 0 ? ` และช่วง${lL}ขยับมาเป็น **${exnP(revL / beM * 100)}**` : ""));
          if (gap > 0) s.push(`ทางที่จะไปถึงจุดคุ้มทุนมีสองทาง คือ**เพิ่มยอดขายอีกราว ${exnAmt(gap)}ต่อเดือน** หรือ**ลดค่าใช้จ่ายลงราว ${exnAmt((fixed - gp) / n)}ต่อเดือน** หรือทำทั้งสองทางควบคู่กัน`);
          else s.push(`ตอนนี้**รายได้สูงกว่าจุดคุ้มทุนแล้ว** ราว ${exnAmt(-gap)}ต่อเดือน ส่วนเกินนี้คือส่วนที่กลายเป็นกำไร`);
          F["pnl.breakeven"] = { say: s, prompts: ["แนวทางเพิ่มรายได้ / ลดค่าใช้จ่าย"],
            script: `สำหรับจุดคุ้มทุน บริษัทมีค่าใช้จ่ายคงที่ ซึ่งรวมค่าใช้จ่ายขายและบริหารกับดอกเบี้ย เฉลี่ยเดือนละ ${bA(fixed / n)} เมื่อหารด้วยอัตรากำไรขั้นต้น **${exnP(gm)}** จะได้ว่าต้องมีรายได้เดือนละ ${bA(beM)} ถึงจะคุ้มทุน ขณะที่ตอนนี้ทำได้เฉลี่ยเดือนละ ${bA(revM)}` };
        }
      }

      {
        const s = [];
        if (n >= 2) {
          const rw = exnChgS(revL, revE), ow = exnChgS(opxL, opxE);
          if (rw) s.push(`เมื่อดูเป็นรายเดือน รายได้ช่วง${lL} ${revUp ? `**${rw}**` : rw} จากช่วง${eL}` + (ow ? ` ขณะที่ค่าใช้จ่ายขายและบริหาร${ow}` : "") +
            (rw && ow ? (revL < revE * 0.95 && opxL > opxE * 1.02 ? " หมายความว่า !!รายได้ลดลงแต่ค่าใช้จ่ายกลับเพิ่มขึ้น!!"
              : revL / revE > opxL / opxE + 0.05 ? " หมายความว่า **รายได้โตเร็วกว่าค่าใช้จ่าย**" : " หมายความว่า !!ค่าใช้จ่ายโตตามรายได้!!") : ""));
          if (finL > finE * 1.3 && finL - finE > 10000) s.push(`แต่!!ดอกเบี้ย${exnChgS(finL, finE)}!! ตามเงินกู้ที่เพิ่มขึ้น`);
          if (netE < 0 && netL < 0) s.push(`ผลคือขาดทุนต่อเดือน${-netL > -netE * 1.05 ? `!!เพิ่มจาก ${exnAmt(netE)} เป็น ${exnAmt(netL)}!!` : -netL < -netE * 0.95 ? `**ลดลงจาก ${exnAmt(netE)} เหลือ ${exnAmt(netL)}**` : `ใกล้เคียงเดิม ที่ราว ${exnAmt(netL)}`}`);
          else if (netL > netE) s.push(`ผลคือผลประกอบการต่อเดือน**ดีขึ้น**จาก${netE < 0 ? "ขาดทุน" : "กำไร"} ${exnAmt(netE)} เป็น${netL < 0 ? "ขาดทุน" : "กำไร"} ${exnAmt(netL)}`);
          else if (netL < netE) s.push(`ผลคือผลประกอบการต่อเดือน!!แย่ลง!!จาก${netE < 0 ? "ขาดทุน" : "กำไร"} ${exnAmt(netE)} เป็น${netL < 0 ? "ขาดทุน" : "กำไร"} ${exnAmt(netL)}`);
        }
        s.push(profitMonths.length === 0 ? `และตลอดช่วงนี้ !!ขาดทุนทุกเดือน!!` : profitMonths.length === n ? `และตลอดช่วงนี้ **มีกำไรทุกเดือน**` : `และตลอดช่วงนี้มีกำไร **${profitMonths.length === 1 ? "เพียงเดือนเดียว" : profitMonths.length + " จาก " + n + " เดือน"}** คือ${exnAnd(profitMonths.slice(0, 6))}`);
        if (n >= 3) {
          const nv = idxAll.map(i => Number(C.netProfit[i]) || 0);
          const hi = nv.indexOf(Math.max(...nv)), lo = nv.indexOf(Math.min(...nv));
          if (nv[lo] < 0 && hi !== lo) s.push(`เดือนที่ผลประกอบการดีที่สุดคือ**${mName(hi)}** ${nv[hi] < 0 ? "ขาดทุนเพียง" : "กำไร"}ราว ${exnAmt(nv[hi])} ส่วนเดือนที่หนักที่สุดคือ${mName(lo)} ขาดทุนราว ${exnAmt(nv[lo])}`);
        }
        const rvT = idxAll.map(i => Number(revArr[i]) || 0), nvT = idxAll.map(i => Number(C.netProfit[i]) || 0), bi = rvT.indexOf(Math.max(...rvT));
        F["pnl.table"] = { say: s.slice(0, 5),
          script: `ถ้าดูในตาราง เดือนล่าสุดคือ${mName(n - 1)} มีรายได้รวม ${bA(rvT[n - 1])} และ${nl(nvT[n - 1])}` +
            (n > 1 ? (bi !== n - 1 ? ` ส่วนเดือนที่ทำรายได้ได้สูงที่สุดคือ${mName(bi)} อยู่ที่ ${bA(rvT[bi])}` : " ซึ่งเป็นเดือนที่ทำรายได้ได้สูงที่สุดของช่วงนี้") : "") };
      }

      {
        const s = [];
        const revAcc = ["saleGoods", "otherIncome"].flatMap(accts).filter(a => a.total > 0).sort((a, b) => b.total - a.total);
        const revSum = revAcc.reduce((t, a) => t + a.total, 0) || 1;
        if (rev > 0) s.push(`ด้านแหล่งรายได้ ${perP}มีรายได้รวมราว **${exnAmt(rev)}**` + (n > 1 ? ` หรือเฉลี่ยเดือนละ ${exnAmt(rev / n)}` : ""));
        if (revAcc.length) {
          let t = `รายได้หลักมาจาก**${revName(revAcc[0].name)} ถึง ${exnP(revAcc[0].total / revSum * 100)}**`;
          if (n >= 2) { const w2 = exnChgS(avg(revAcc[0].arr, lI), avg(revAcc[0].arr, eI)); if (w2 && w2 !== "ใกล้เคียงเดิม") t += ` และ${w2} จากช่วง${eL}`; }
          s.push(t);
          if (revAcc[1]) s.push(`รองลงมาคือ${revName(revAcc[1].name)} ${exnP(revAcc[1].total / revSum * 100)}` + (revAcc[0].total / revSum >= 0.7 ? " ซึ่งแปลว่า!!รายได้ยังกระจุกอยู่ที่แหล่งเดียว!!" : ""));
        }
        const r3 = revAcc.slice(0, 3), rp = a => `**${exnP(rev ? a.total / rev * 100 : 0)}**`;
        F["pnl.revenue"] = { say: s,
          script: r3.length ? `ในด้านแหล่งรายได้ ส่วนใหญ่มาจาก${revName(r3[0].name)} ${bA(r3[0].total)} หรือ ${rp(r3[0])} ของรายได้รวม` +
            (r3[1] ? ` รองลงมาคือ${revName(r3[1].name)} ${bA(r3[1].total)} หรือ ${rp(r3[1])}` : "") + (r3[2] ? ` และ${revName(r3[2].name)} ${bA(r3[2].total)} หรือ ${rp(r3[2])}` : "") : "" };
      }

      {
        const s = [];
        if (n >= 3) {
          const rv = idxAll.map(i => Number(revArr[i]) || 0);
          const hi = rv.indexOf(Math.max(...rv)), lo = rv.indexOf(Math.min(...rv));
          s.push(`จากกราฟรายเดือน รายได้แต่ละเดือนไม่เท่ากัน เดือนที่สูงที่สุดคือ**${mName(hi)}** ราว ${exnAmt(rv[hi])} ส่วนเดือนที่ต่ำที่สุดคือ${mName(lo)} ราว ${exnAmt(rv[lo])}`);
        }
        const lossM = idxAll.filter(i => (Number(C.netProfit[i]) || 0) < 0).length;
        if (n >= 2) s.push(lossM === 0 ? "เส้นกำไรสุทธิ**อยู่เหนือศูนย์ทุกเดือน**" : lossM === n ? "เส้นกำไรสุทธิ!!อยู่ใต้ศูนย์ทุกเดือน!! คือรายได้แต่ละเดือนยังไม่พอค่าใช้จ่าย" : `เส้นกำไรสุทธิอยู่ใต้ศูนย์ ${lossM} จาก ${n} เดือน`);
        if (n >= 2 && opxE > 0) { const ow = exnChgS(opxL, opxE); if (ow && ow !== "ใกล้เคียงเดิม") s.push(`ส่วนเส้นค่าใช้จ่ายขายและบริหาร ช่วง${lL}${ow} จากช่วง${eL}` + (opxL > opxE && !revUp ? " ขณะที่!!รายได้ไม่ได้โตตาม!!" : "")); }
        const tr = idxAll.map(i => Number(revArr[i]) || 0), nv = idxAll.map(i => Number(C.netProfit[i]) || 0), ex = tr.map((v, i) => v - nv[i]), tot = a => a.reduce((t, x) => t + x, 0);
        let scr;
        if (n >= 2) {
          const hi = tr.indexOf(Math.max(...tr)), lo = tr.indexOf(Math.min(...tr));
          scr = `ส่วนกราฟนี้แสดงรายได้ ค่าใช้จ่าย และกำไรสุทธิของแต่ละเดือน รายได้รวมเฉลี่ยเดือนละ ${bA(tot(tr) / n)} ขณะที่ค่าใช้จ่ายรวมเฉลี่ยเดือนละ ${bA(tot(ex) / n)}` +
            ` เดือนที่รายได้สูงที่สุดคือ${mName(hi)} ${bA(tr[hi])} ส่วนเดือนที่ต่ำที่สุดคือ${mName(lo)} ${bA(tr[lo])}`;
        } else scr = `ส่วนกราฟนี้แสดงรายได้ ค่าใช้จ่าย และกำไรสุทธิ เดือน${mName(0)}มีรายได้รวม ${bA(tr[0])} ค่าใช้จ่ายรวม ${bA(ex[0])} และ${nl(nv[0])}`;
        F["pnl.trend"] = { say: s, script: scr };
      }

      {
        const cats = [
          { name: "ต้นทุนขาย", total: cost },
          { name: "ค่าใช้จ่ายในการบริหาร", total: sum(G.admin) },
          { name: "ต้นทุนทางการเงิน", total: fin },
          { name: "ค่าใช้จ่ายในการขาย", total: sum(G.selling) },
        ].filter(c => c.total > 0.005).sort((a, b) => b.total - a.total);
        const grand = cats.reduce((t, c) => t + c.total, 0) || 1;
        const s = [];
        if (cats.length) s.push(`ต่อมาดูว่าเงินถูกใช้ไปกับอะไร ค่าใช้จ่ายส่วนใหญ่คือ**${cats[0].name} ${exnP(cats[0].total / grand * 100)}**` + (cats[1] ? ` รองลงมาคือ${cats[1].name} ${exnP(cats[1].total / grand * 100)}` : ""));
        const hr = ["admin", "selling"].flatMap(accts).filter(a => isPay(a.name)).reduce((t, a) => t + a.total, 0);
        if (hr > 0) s.push(`ส่วนเงินเดือนและบุคลากรราว ${exnAmt(hr / n)}ต่อเดือน เป็น**ต้นทุนคงที่** ที่ไม่ลดตามยอดขาย`);
        if (fin > 0 && rev > 0) s.push(`ดอกเบี้ยจ่ายคิดเป็น ${fin / rev > 0.03 ? "!!" : "**"}${exnP(fin / rev * 100)} ของรายได้รวม${fin / rev > 0.03 ? "!!" : "**"} หรือราว ${exnAmt(fin / n)}ต่อเดือน`);
        if (n >= 2) {
          const ac = ["selling", "admin"].flatMap(accts).map(a => ({ name: a.name, a: avg(a.arr, eI), b: avg(a.arr, lI) })).map(x => ({ ...x, d: x.b - x.a })).sort((x, y) => y.d - x.d);
          if (ac[0] && ac[0].d > 10000) s.push(`และบัญชีที่!!เพิ่มเร็วที่สุดคือ${ac[0].name}!! จากเดือนละ ${exnAmt(ac[0].a)} เป็น ${exnAmt(ac[0].b)}`);
        }
        if (rev > 0) s.push(net < 0
          ? `ถ้าดูว่ารายได้ไปไหน รายได้ทุก 100 บาท บริษัท!!จ่ายออกไป ${Math.round(100 + Math.abs(pct(net)))} บาท!! คือต้นทุนขาย ${Math.round(pct(cost))} บาท ค่าใช้จ่ายขายและบริหาร ${Math.round(pct(opex))} บาท และดอกเบี้ย ${Math.round(pct(fin))} บาท`
          : `ถ้าดูว่ารายได้ไปไหน รายได้ทุก 100 บาท เป็นต้นทุนขาย ${Math.round(pct(cost))} บาท ค่าใช้จ่ายขายและบริหาร ${Math.round(pct(opex))} บาท ดอกเบี้ย ${Math.round(pct(fin))} บาท และ**เหลือเป็นกำไร ${Math.round(pct(net))} บาท**`);
        const dn = [["ต้นทุนขาย", G.cogs ? sum(G.cogs) : cost], ["ค่าใช้จ่ายในการขาย", sum(G.selling)], ["ค่าใช้จ่ายในการบริหาร", sum(G.admin)], ["ต้นทุนทางการเงิน", fin]]
          .filter(x => Math.abs(x[1]) > 0.01).sort((a, b) => b[1] - a[1]);
        const dg = dn.reduce((t, x) => t + x[1], 0) || 1;
        const exA = ["cogs", "selling", "admin", "finance"].flatMap(accts).filter(a => Math.abs(a.total) > 0.5), exSum = exA.reduce((t, a) => t + a.total, 0) || 1;
        const exTop = exA.filter(a => a.total > 0).sort((a, b) => b.total - a.total)[0];
        F["pnl.expense"] = { say: s.slice(0, 5), prompts: cats.slice(0, 2).map(c => `แผนควบคุม${c.name}`),
          script: dn.length ? `ส่วนโครงสร้างค่าใช้จ่ายทั้งหมด ${bA(dg)} ` + dn.map((x, i) => `${i ? (i === dn.length - 1 ? " และ" : " ") : "แบ่งเป็น"}${x[0]} ${bA(x[1])} หรือ **${Math.round(x[1] / dg * 100)}%**`).join("") +
            (exTop ? ` ถ้าดูรายบัญชี บัญชีที่ใช้เงินมากที่สุดคือ${exTop.name} ${bA(exTop.total)} หรือ ${exnP(exTop.total / exSum * 100)} ของค่าใช้จ่ายทั้งหมด` : "") : "" };
      }

      {
        const H = d.health;   // = PL_buildHealth ของหน้า (การ์ดคะแนนสุขภาพทางการเงิน)
        const subs = ((H && H.subs) || []).filter(x => x && x.score != null).slice().sort((a, b) => a.score - b.score);
        if (H && H.overall != null && subs.length) {
          F["pnl.health"] = { say: [
            `เมื่อรวมตัวชี้วัดหลักเป็นคะแนนเดียว คะแนนสุขภาพทางการเงินอยู่ที่ ${H.overall} คะแนน ซึ่งอยู่ในระดับ${H.overall >= 70 ? "**ดี**" : H.overall >= 45 ? "เฝ้าระวัง" : "!!ต้องดำเนินการ!!"}`,
            `ด้านที่ฉุดคะแนนคือ!!${exnShortName(subs[0].name)}!!` + (subs[1] && subs[1].score < 70 ? ` และ!!${exnShortName(subs[1].name)}!!` : ""),
            subs[subs.length - 1].score >= 60 ? `ส่วนจุดแข็งคือด้าน**${exnShortName(subs[subs.length - 1].name)}** ซึ่งควรรักษาไว้`
              : `ด้านที่ดีที่สุดตอนนี้คือ${exnShortName(subs[subs.length - 1].name)} แต่ก็ยังอยู่ใน${subs[subs.length - 1].score >= 45 ? "ระดับเฝ้าระวัง" : "!!ระดับที่ต้องดำเนินการ!!"}`,
          ] };
        }
      }

      if (F["pnl.health"]) {
        const H = d.health, sc = (H.subs || []).filter(x => x && x.score != null);
        F["pnl.health"].script = `สำหรับคะแนนสุขภาพทางการเงิน ได้ **${H.overall} คะแนน** จาก 100 โดยแยกเป็น` + sc.map((x, i) => `${i ? (i === sc.length - 1 ? " และ" : " ") : ""}${exnShortName(x.name)} **${x.score}**`).join("");
      }
      const good = [], bad = [];   // ข้อสรุป: เรื่องดีรวมกันก่อน แล้ว "แต่" เรื่องที่ต้องระวัง
      if (revUp) good.push("ยอดขายดีขึ้น");
      (net < 0 ? bad : good).push(net < 0 ? "ค่าใช้จ่ายยังสูงเกินกว่าที่รายได้รับไหว" : "บริษัทมีกำไร");
      // ★ (2026-11-26) BIO ขายเครื่อง BA — สรุปด้วยกำไรรายเครื่อง (ชีต "ต้นทุน" ที่หน้าโชว์ในการ์ด "ต้นทุน/กำไร ต่อเครื่อง BA")
      const ba = d.ba && d.ba.count > 0 ? d.ba : null;
      // ข้อเสนอบนจอเขียนตัวเลขเต็ม ("530,820 บาท") → บทพูดอ่านแบบพูด ("5.3 แสนบาท") · กำไรต่อเครื่องพูดไปแล้วในข้อก่อน ไม่ซ้ำ
      const recSay = r => String(r).replace(/\s*\(กำไรเฉลี่ยเครื่องละ[^)]*\)/, ba ? "" : "$&").replace(/(\d[\d,]*(?:\.\d+)?)\s*บาท/g, (m0, x) => exnAmt(Number(x.replace(/,/g, ""))));
      F["pnl.insight"] = { say: [
        "โดยสรุป " + (good.length ? `**${exnAnd(good)}**` : `อัตรากำไรขั้นต้นอยู่ที่ ${exnP(gm)}`) + (bad.length ? ` แต่!!${exnAnd(bad)}!!` : ""),
        ba ? `ถ้าดูรายเครื่อง จากข้อมูลต้นทุนขายเครื่อง BA ไป ${ba.count} เครื่อง ${ba.profit >= 0 ? `กำไรเฉลี่ยเครื่องละ **${exnAmt(ba.profit / ba.count)}**` : `!!ขาดทุนเฉลี่ยเครื่องละ ${exnAmt(ba.profit / ba.count)}!!`}` + (ba.price > 0 ? ` หรือ ${exnP(ba.profit / ba.price * 100)} ของราคาขาย` : "") : "",
        ...((d.recs || []).slice(0, 2).map((r, i) => exnRecPt(recSay(r), i))),
        "ขอจบส่วนงบกำไรขาดทุนไว้เท่านี้",
      ].filter(Boolean), prompts: ["เรื่องที่ขอให้ผู้บริหารพิจารณา"],
        script: (() => { const gmR = rev ? gp / rev : 0, beM = gmR > 0 && n ? (opex + fin) / gmR / n : null;
          return `โดยสรุปของงบกำไรขาดทุน${span} บริษัทมีรายได้รวม ${bA(rev)} อัตรากำไรขั้นต้น **${exnP(gm)}** และ${net < 0 ? "ยัง" : ""}${nl(net)}` +
            (net < 0 && beM != null && beM > rev / n ? ` ซึ่งต้องมีรายได้เดือนละ ${bA(beM)} จึงจะคุ้มทุน` : "") +
            (ba ? ` ถ้าดูรายเครื่อง ขายเครื่อง BA ไป ${ba.count} เครื่อง ${ba.profit >= 0 ? "กำไร" : "ขาดทุน"}เฉลี่ยเครื่องละ ${bA(ba.profit / ba.count)}` : "") + " จากตัวเลขเหล่านี้ จึงมีข้อเสนอแนะดังนี้"; })() };
    } else {
      const b = d && d.bs, rows = (d && d.rows) || [];
      if (!b || !rows.length || !d.m) return null;
      const m = d.m, EQ = d.eqWord || "ส่วนของผู้ถือหุ้น";
      const v = x => (x && x.cur != null && isFinite(x.cur)) ? Number(x.cur) : null;
      const nclRow = rows.find(r => /^รวมหนี้สินไม่หมุนเวียน$/.test(String(r.label || "").trim()));
      const T = { ta: v(m.totalAssets), tl: v(m.totalLiab), eq: v(m.equity), ca: v(m.curAssets), cl: v(m.curLiab), ncl: v(nclRow) };
      const asof = exnStrip(b.asOf || b.curLabel || "").replace(/^ณ\s*(วันที่\s*)?/, "");
      const cr = (T.ca != null && T.cl) ? T.ca / T.cl : null;
      const eqNeg = T.eq != null && T.eq < 0;
      // แยกบรรทัดตามหมวดของงบ (section → group → line)
      let sec = "", grp = "";
      const CA = [], CL = [], NCL = [], EQL = [];
      rows.forEach(r => {
        const lb = String(r.label || "").trim();
        if (r.kind === "section") { sec = lb; grp = ""; return; }
        if (r.kind === "group") { grp = lb; return; }
        if (r.kind !== "line" || r.cur == null || Math.abs(r.cur) <= 0.5) return;
        if (/ส่วนของ(ผู้ถือหุ้น|เจ้าของ)/.test(grp)) EQL.push({ name: lb, v: r.cur });
        else if (/หนี้สิน/.test(sec) && /ไม่หมุนเวียน/.test(grp)) NCL.push({ name: lb, v: r.cur });
        else if (/หนี้สิน/.test(sec) && /หมุนเวียน/.test(grp)) CL.push({ name: lb, v: r.cur });
        else if (sec === "สินทรัพย์" && /หมุนเวียน/.test(grp) && !/ไม่หมุนเวียน/.test(grp)) CA.push({ name: lb, v: r.cur });
      });
      NCL.sort((x, y) => Math.abs(y.v) - Math.abs(x.v));
      const cashL = CA.find(l => /^เงินสด/.test(l.name)), cash = cashL ? cashL.v : 0;
      const capL = EQL.filter(l => /หุ้นสามัญ|ทุนจดทะเบียน|ทุนที่ออก|ทุนเรือนหุ้น/.test(l.name)).slice(-1)[0];
      const cap = capL ? capL.v : 0;
      const lossL = EQL.find(l => /ขาดทุนสะสม|กำไรสะสม|กำไร\s*\(ขาดทุน\)\s*สะสม|ยังไม่ได้จัดสรร/.test(l.name)), loss = lossL ? lossL.v : 0;
      const comp = ((d.charts && d.charts.assetComp) || []).map(x => ({ name: String(x.label || ""), value: Number(x.value) || 0 }));
      const compTot = comp.reduce((t, x) => t + x.value, 0) || 1;
      comp.forEach(x => { x.pct = x.value / compTot; });
      const recvTop = comp.length && /^ลูกหนี้/.test(comp[0].name);
      const liqOkTxt = cr != null && cr >= 1;

      /* ★ (2026-11-26) บทพูดลื่นขึ้น — เปิดเรื่อง + ตัวเลขหลักแบบพูด → ความหมาย → เทียบช่วงก่อน (ถ้าไฟล์มีคอลัมน์ปีก่อน) */
      const chg = x => (x && x.cur != null && x.prev != null && isFinite(x.cur) && isFinite(x.prev)) ? Number(x.cur) - Number(x.prev) : null;
      // คอลัมน์เปรียบเทียบ: POG = "ปี 2568" → "สิ้นปี 2568" · BIO = "ณ 30 มิ.ย. 2568" → "วันที่ 30 มิถุนายน 2568"
      const pl0 = exnMonExpand(exnStrip(b.prevLabel || "").replace(/^ณ\s*(วันที่\s*)?/, "").trim());
      const prevL = !pl0 ? "" : /^ปี/.test(pl0) ? "สิ้น" + pl0 : /^\d/.test(pl0) ? "วันที่ " + pl0 : pl0;
      const owner = EQ.replace(/^ส่วนของ/, "");
      // ★ บทพูด (script) แบบ Benya — ตัวเลขตามการ์ด/ตาราง/โดนัท/อัตราส่วนของหน้างบฐานะ POG
      const bA = v => `**${exnAmt(v)}**`;
      const eqT = T.eq == null ? "" : eqNeg ? `${EQ}ติดลบ ${bA(T.eq)}` : `${EQ} ${bA(T.eq)}`;
      const asofS = exnMonExpand(asof);   // "31 ต.ค. 2569" → "31 ตุลาคม 2569" (อ่านออกเสียง)
      F["bal.brief"] = { script: `ต่อไปเป็นงบแสดงฐานะการเงิน ณ ${asofS} ซึ่งจะบอกว่าบริษัทมีสินทรัพย์ หนี้สิน และทุนอยู่เท่าไร` + (eqT ? ` ในภาพรวมตอนนี้บริษัทมี${eqT}` : ""), say: [
        `ต่อไปเป็นงบแสดงฐานะการเงิน ณ ${asof} ซึ่งบอกว่าบริษัทมีสินทรัพย์อะไรบ้าง มีหนี้สินเท่าไร และเหลือเป็นทุนของ${owner}เท่าไร`,
        eqNeg ? `ประเด็นหลักคือ !!หนี้สินมากกว่าสินทรัพย์ ทำให้${EQ}ติดลบ!! ขณะที่สภาพคล่องระยะสั้น${liqOkTxt ? "**ยังพอไหว**" : "!!ค่อนข้างตึงตัว!!"}`
          : `ประเด็นหลักคือ **สินทรัพย์มากกว่าหนี้สิน ${EQ}เป็นบวก** และสภาพคล่องระยะสั้น${liqOkTxt ? "**ยังพอไหว**" : "!!ค่อนข้างตึงตัว!!"}`,
      ] };
      {
        const s = [];
        if (T.ta) {
          s.push(`เริ่มจากตัวเลขหลัก บริษัทมีสินทรัพย์รวมราว **${exnAmt(T.ta)}** หนี้สินรวมราว ${exnAmt(T.tl)} ${EQ}จึง${eqNeg ? `!!ติดลบราว ${exnAmt(T.eq)}!!` : `เป็นบวกราว **${exnAmt(T.eq)}**`}`);
          if (eqNeg) {
            s.push("หมายความว่าถ้านำสินทรัพย์ทั้งหมดไปชำระหนี้ บริษัท!!ยังขาดอยู่เท่ากับส่วนที่ติดลบนี้!!");
            s.push(`หรือพูดอีกแบบคือ หนี้สินเป็น **${(T.tl / Math.max(1, T.ta)).toFixed(1)} เท่าของสินทรัพย์ที่มีอยู่**`);
          } else s.push(`หนี้สินคิดเป็น **${exnP(T.tl / Math.max(1, T.ta) * 100)} ของสินทรัพย์** ส่วนที่เหลือเป็นเงินทุนของ${owner}`);
          const dA = chg(m.totalAssets), dL = chg(m.totalLiab), dE = chg(m.equity);
          if (prevL && dA != null && dL != null && (Math.abs(dA) > 1000 || Math.abs(dL) > 1000))
            s.push(`เมื่อเทียบกับ${prevL} สินทรัพย์${dA >= 0 ? "เพิ่มขึ้น" : "ลดลง"}ราว ${exnAmt(dA)} หนี้สิน${dL >= 0 ? "เพิ่มขึ้น" : "ลดลง"}ราว ${exnAmt(dL)}` +
              (dE != null && Math.abs(dE) > 1000 ? ` ${EQ}จึง${dE >= 0 ? "**เพิ่มขึ้น" : "!!ลดลง"}ราว ${exnAmt(dE)}${dE >= 0 ? "**" : "!!"}` : ""));
        }
        F["bal.hero"] = { say: s,
          script: T.ta != null && T.tl != null ? `มาที่ตัวเลขหลักของงบ บริษัทมีสินทรัพย์รวม ${bA(T.ta)} ในขณะที่หนี้สินรวมอยู่ที่ ${bA(T.tl)} ` +
            (eqNeg ? `หนี้สินที่สูงกว่าสินทรัพย์ทำให้${EQ}ติดลบ ${bA(T.eq)}` : T.eq != null ? `${EQ}จึงเป็นบวก ${bA(T.eq)}` : "") : "" };
      }
      {
        const s = [];
        const caTop = CA.slice().sort((x, y) => y.v - x.v)[0];
        if (caTop && !/^เงินสด/.test(caTop.name) && T.ca > 0) s.push(`ในตารางงบ สินทรัพย์หมุนเวียนก้อนใหญ่ที่สุดคือ**${caTop.name}** ราว ${exnAmt(caTop.v)} หรือ ${exnP(caTop.v / T.ca * 100)} ของสินทรัพย์หมุนเวียน`);
        if (cashL && T.cl > 0) s.push(`${s.length ? "ส่วน" : "ในตารางงบ "}เงินสดครอบคลุมหนี้สินหมุนเวียนได้ **${exnP(cash / T.cl * 100)}**` + (cash < T.cl ? (recvTop ? " ส่วนที่เหลือต้องพึ่ง**การเก็บเงินจากลูกหนี้**" : " ส่วนที่เหลือ!!ต้องพึ่งสินทรัพย์อื่นมาจ่ายหนี้ระยะสั้น!!") : " ถือว่า**เพียงพอ**"));
        const clTop = CL.slice().sort((x, y) => Math.abs(y.v) - Math.abs(x.v))[0], nclTop = NCL[0];
        if (clTop && (!nclTop || Math.abs(clTop.v) > Math.abs(nclTop.v))) s.push(`หนี้ก้อนใหญ่ที่สุดคือ**${clTop.name}** ราว ${exnAmt(clTop.v)} ซึ่ง!!เป็นหนี้ระยะสั้นที่ต้องจ่ายภายใน 1 ปี!!` + (/กู้/.test(clTop.name) ? " และมีภาระดอกเบี้ย" : ""));
        else if (nclTop && Math.abs(nclTop.v) >= Math.max(1, T.tl || 0) * 0.05) s.push(`หนี้ก้อนใหญ่ของหนี้สินไม่หมุนเวียนคือ**${nclTop.name}** ราว ${exnAmt(nclTop.v)} ซึ่งไม่ต้องคืนภายใน 1 ปี` + (/กู้/.test(nclTop.name) ? " แต่!!มีภาระดอกเบี้ยต่อเนื่อง!!" : ""));
        if (cap > 0 && loss < 0) s.push(`และ!!ขาดทุนสะสมสูงกว่าทุนที่ชำระแล้วถึง ${(Math.abs(loss) / cap).toFixed(1)} เท่า!!`);
        const tA = [], tL = [];
        if (T.ca != null) tA.push(`สินทรัพย์หมุนเวียนมี ${bA(T.ca)}` + (cashL ? ` ซึ่งเป็นเงินสด ${bA(cash)}` : ""));
        if (T.cl != null) tL.push(`หนี้สินหมุนเวียนมี ${bA(T.cl)}`);
        if (T.ncl != null) tL.push(`${tL.length ? "และ" : ""}หนี้สินไม่หมุนเวียนอีก ${bA(T.ncl)}`);
        F["bal.table"] = { say: s,
          script: tA.length || tL.length ? `ในรายละเอียดของงบ ${tA.join(" ")}${tL.length ? `${tA.length ? " ส่วนฝั่งหนี้สิน " : ""}${tL.join(" ")}` : ""}` : "" };
      }
      {
        const s = [];
        if (comp.length) {
          const top = comp[0].name;
          s.push(`ถ้าดูโครงสร้างสินทรัพย์ **${exnP(comp[0].pct * 100)} เป็น${top}**` + (/^ลูกหนี้/.test(top) ? " สภาพคล่องจึงขึ้นอยู่กับ**การเก็บเงินลูกหนี้ให้ตรงเวลา**" : /^เงินสด/.test(top) ? " ซึ่ง**เป็นเงินสดที่นำไปใช้ได้ทันที**" : /สินค้า|งานระหว่างทำ|ต้นทุนงาน/.test(top) ? " ซึ่ง!!เงินจมอยู่กับงานที่ยังไม่ได้วางบิล!!" : ""));
          if (comp[1] && comp[1].pct >= 0.05) s.push(`รองลงมาคือ${comp[1].name} ${exnP(comp[1].pct * 100)}` + (comp[2] && comp[2].pct >= 0.05 ? ` และ${comp[2].name} ${exnP(comp[2].pct * 100)}` : ""));
          const ncaRow = rows.find(r => /^รวมสินทรัพย์ไม่หมุนเวียน$/.test(String(r.label || "").trim()));
          const nca = (T.ta && v(ncaRow)) ? v(ncaRow) / T.ta : 0;
          if (nca > 0.2) s.push(`เมื่อรวมแล้ว สินทรัพย์ไม่หมุนเวียนคิดเป็นราว ${exnP(nca * 100)} ของสินทรัพย์ทั้งหมด ซึ่ง!!เปลี่ยนเป็นเงินสดได้ช้า!!`);
        }
        const c3 = comp.filter(x => x.pct > 0).slice(0, 3);
        F["bal.assets"] = { say: s,
          script: c3.length ? `ถ้าแยกสินทรัพย์ตามประเภท ส่วนใหญ่เป็น${c3[0].name} **${exnP(c3[0].pct * 100)}**` + (c3[1] ? ` รองลงมาคือ${c3[1].name} **${exnP(c3[1].pct * 100)}**` : "") + (c3[2] ? ` และ${c3[2].name} **${exnP(c3[2].pct * 100)}**` : "") : "" };
      }
      {
        const s = [];
        if (T.tl > 0 && T.ta) {
          s.push(eqNeg ? `ด้านแหล่งเงินทุน !!สินทรัพย์ทั้งหมดได้เงินมาจากหนี้!! เพราะ${EQ}ติดลบ`
            : `ด้านแหล่งเงินทุน สินทรัพย์ทุก 100 บาท มาจากหนี้สิน ${Math.round(T.tl / T.ta * 100)} บาท และจากเงินทุนของ${owner} ${100 - Math.round(T.tl / T.ta * 100)} บาท`);
          if (T.ncl != null) s.push(`ในหนี้สินทั้งหมด **${exnP(T.ncl / T.tl * 100)} เป็นหนี้สินไม่หมุนเวียน**` + (T.ncl / T.tl >= 0.5 ? " แรงกดดันในระยะสั้นจึงยังต่ำ" : ` ที่เหลือราว ${exnAmt(T.tl - T.ncl)} เป็น!!หนี้ระยะสั้นที่ต้องจ่ายภายใน 1 ปี!!`));
          const dL = chg(m.totalLiab);
          if (prevL && dL != null && Math.abs(dL) > Math.max(1000, T.tl * 0.05)) s.push(`เมื่อเทียบกับ${prevL} หนี้สินรวม${dL > 0 ? "!!เพิ่มขึ้น" : "**ลดลง"}ราว ${exnAmt(dL)}${dL > 0 ? "!!" : "**"}`);
        }
        const fS = [T.cl != null ? `หนี้สินหมุนเวียน ${bA(T.cl)}` : "", T.ncl != null ? `หนี้สินไม่หมุนเวียน ${bA(T.ncl)}` : ""].filter(Boolean);
        F["bal.funding"] = { say: s,
          script: T.tl != null && fS.length ? `ส่วนแหล่งเงินทุน บริษัทใช้เงินจาก${fS.join(" และ")}` + (T.eq != null ? ` ขณะที่${EQ}${eqNeg ? "ติดลบ" : "มี"} ${bA(T.eq)}` : "") : "" };
      }
      {
        const R = d.ratios || [];
        const liq = R.filter(r => /สภาพคล่อง|เงินทุนหมุนเวียน/.test(r.name)), cap2 = R.filter(r => /หนี้สิน|ส่วนของ/.test(r.name));
        const liqOk = liq.length && liq.every(r => r.status !== "bad"), capBad = cap2.length && cap2.every(r => r.status === "bad");
        const s = [];
        if (cr != null) s.push(`ต่อมาเป็นอัตราส่วนทางการเงิน ด้านสภาพคล่อง หนี้ระยะสั้นทุก 1 บาท มีสินทรัพย์หมุนเวียนรองรับ ${cr.toFixed(2)} บาท ซึ่ง${cr >= 1 ? "**ผ่านเกณฑ์**" : "!!ยังไม่ผ่านเกณฑ์!!"}`);
        if (T.ca != null && T.cl != null && cr != null) { const wc = T.ca - T.cl; s.push(`หรือมีเงินทุนหมุนเวียนสุทธิ${wc >= 0 ? `เป็นบวกราว **${exnAmt(wc)}**` : `!!ติดลบราว ${exnAmt(wc)}!!`}`); }
        if (capBad) s.push(`${cr != null && cr >= 1 ? "แต่" : "และ"}อัตราส่วนด้านโครงสร้างทุน!!ไม่ผ่านทุกตัว!!` + (eqNeg ? ` เพราะ${EQ}ติดลบ` : ""));
        if (liqOk && capBad) s.push("สรุปคือ **ระยะสั้นยังไม่เร่งด่วน แต่โครงสร้างทุนในระยะยาวต้องแก้ไข**");
        else if (!liqOk && capBad) s.push("สรุปคือ !!ต้องดูแลทั้งการชำระหนี้ระยะสั้นและโครงสร้างทุนไปพร้อมกัน!!");
        else if (liqOk && !capBad && cr != null) s.push("สรุปคือ **อัตราส่วนหลักยังอยู่ในระดับที่รับได้**");
        // บทพูด: อ่านค่าตามแถวอัตราส่วนบนจอ (valueText) · "-1,234 บาท" → "ติดลบ 1,234 บาท" แบบพูด · ค่าที่คิดไม่ได้ = บอกเหตุผลที่หน้าเขียนไว้
        const rv = t => { t = exnStrip(t); const mm = t.match(/^(-?[\d,]+(?:\.\d+)?)\s*บาท$/); if (!mm) return t; const x = Number(mm[1].replace(/,/g, "")); return (x < 0 ? "ติดลบ " : "") + exnAmt(x); };
        const rt = r => { const x = rv(r.valueText).replace(/^-(?=\d)/, "ติดลบ "); return /\d/.test(x) ? `${exnShortName(r.name)}อยู่ที่ **${x}**` : `${exnShortName(r.name)}คำนวณไม่ได้เนื่องจาก**${x}**`; };
        F["bal.ratios"] = { say: s,
          script: R.length ? "สำหรับอัตราส่วนทางการเงิน " + R.map((r, i) => `${i ? (i === R.length - 1 ? " และ" : " ") : ""}${rt(r)}`).join("") : "" };
        const subs = R.filter(r => r.score != null).map(r => ({ name: r.name, score: r.score })).sort((a, b) => a.score - b.score);
        if (d.overallScore != null && subs.length) {
          const H = d.overallScore;
          F["bal.health"] = { say: [
            `เมื่อรวมทุกอัตราส่วนเป็นคะแนนเดียว ฐานะการเงินรวมอยู่ที่ ${H} คะแนน ซึ่งอยู่ในระดับ${H >= 70 ? "**ดี**" : H >= 45 ? "ปานกลาง" : "!!ต้องปรับปรุง!!"}`,
            `ด้านที่ฉุดคะแนนคือ!!${exnShortName(subs[0].name)}!!` + (subs[1] ? ` และ!!${exnShortName(subs[1].name)}!!` : ""),
            subs[subs.length - 1].score >= 60 ? `ส่วนจุดแข็งคือด้าน**${exnShortName(subs[subs.length - 1].name)}** ซึ่งควรรักษาไว้`
              : `ด้านที่ดีที่สุดตอนนี้คือ${exnShortName(subs[subs.length - 1].name)} แต่ก็ยังอยู่ใน${subs[subs.length - 1].score >= 45 ? "ระดับปานกลาง" : "!!ระดับที่ต้องปรับปรุง!!"}`,
          ], script: (() => {   // บทพูด: เกจคะแนนรวม + คะแนนรายตัวตามลำดับบนจอ
            const sc = R.filter(r => r.score != null);
            return `สำหรับคะแนนฐานะการเงินรวม ได้ **${H} คะแนน** จาก 100 โดยแยกเป็น` + sc.map((r, i) => `${i ? (i === sc.length - 1 ? " และ" : " ") : ""}${exnShortName(r.name)} **${r.score}**`).join("");
          })() };
        }
      }
      F["bal.insight"] = { script: `สรุปฐานะการเงิน ณ ${asofS} บริษัทมีสินทรัพย์ ${T.ta != null ? bA(T.ta) : "—"} หนี้สิน ${T.tl != null ? bA(T.tl) : "—"}` + (eqT ? ` และ${eqT}` : "") +
          (cr != null ? ` โดยมีอัตราส่วนสภาพคล่อง **${cr.toFixed(2)} เท่า**` : "") + " จากตัวเลขเหล่านี้ จึงมีข้อเสนอแนะดังนี้", say: [
        eqNeg ? `โดยสรุป สภาพคล่องระยะสั้น${liqOkTxt ? "**ยังพอไหว** แต่" : "!!ตึงตัว!! และ"}!!ทุนติดลบจากขาดทุนสะสม โดยเงินทุนส่วนใหญ่มาจากหนี้!!` : `โดยสรุป **ฐานะการเงินมั่นคง ${EQ}เป็นบวก**` + (liqOkTxt ? " และสภาพคล่องยังพอไหว" : " แต่!!สภาพคล่องระยะสั้นยังตึงตัว!!"),
        ...((d.recs || []).slice(0, 2).map((r, i) => exnRecPt(r, i))),
        "ขอจบส่วนงบแสดงฐานะการเงินไว้เท่านี้",
      ], prompts: ["เรื่องที่ขอให้ผู้บริหารพิจารณา"] };
    }
    return F;
  }

  /* ═════ หน้า War Room · รายรับ / War Room · รายปี / Weekly Forecast (2026-12-08) ═════
     ผู้ใช้ขอ "ทำพรีเซนต์ให้หน้าวอลลุ่มรายรับรายปี และ weekly forecast เหมือนตอนพรีเซนต์งบ" → War Room ทั้ง 2 หน้า + Weekly Forecast
     ★ หน้าเรียก window.exnMountPage(kind, { root, period, label, data }) จาก useEffect (kind = wr1 · wr2 · wf)
       data = ตัวเลขที่หน้าคิดแล้ว (ค่าหลัง override = ตัวเลขเดียวกับที่จอโชว์) · กรอบ = data-exn ใน JSX ของหน้า
       (key ของกรอบห้ามเปลี่ยน — เป็นกุญแจของโน้ตที่บันทึก)
     ★ ปุ่ม ‹ ก่อน / ถัดไป › ของ 3 หน้านี้เป็นชุดของตัวเอง: War Room รายรับ → War Room รายปี → Weekly Forecast (EXN_DECKS)
       ผู้ใช้เลือก "อยู่ที่เดิม" — ชุด 3 งบเดิมไม่เปลี่ยน · หน้าแรกหลังล็อกอินของบัญชีผู้นำเสนอยังเป็นงบกระแสเงินสด
     ★ ทุกกรอบ say[0] = เปิดเรื่องด้วยตัวเลขหลัก (ซ้ำกับบทพูด) → lead:1 ให้ exnTalk ตัดทิ้งในแบบ "พูดรวมวิเคราะห์"
       (แทนการเพิ่มกฎ EXN_TALK_DROP ทีละประโยค) · กรอบปิดท้ายแบบเดียวกับงบ: "โดยสรุป…" (ตัดในแบบรวม) + ข้อเสนอ 2 ข้อ + "ขอจบส่วน…" */
  const EXN_OPS_CAT = { 1: "ค่าใช้จ่ายดำเนินงาน", 2: "ค่าใช้จ่ายโครงการและงานติดตั้ง", 3: "ดอกเบี้ยและต้นทุนทางการเงิน", 4: "เงินเดือนและค่าใช้จ่ายเบ็ดเตล็ด" };
  function exnDTh(iso){ const s = String(iso || ""); if(!/^\d{4}-\d{2}-\d{2}/.test(s)) return ""; return `${+s.slice(8,10)} ${EXN_MON_FULL[+s.slice(5,7)-1]} ${+s.slice(0,4)+543}`; }
  function exnSA(v){ return (Number(v) || 0) < -0.5 ? "ติดลบ " + exnAmt(v) : exnAmt(v); }   // ยอดที่ติดลบได้ → "ติดลบ 1.2 ล้านบาท"
  function exnShare(a, b){ return b > 0 ? (Number(a) || 0) / b * 100 : 0; }
  function exnWrScope(f){ return f === "O" ? "ของงานอื่นที่ไม่ใช่โครงการ" : f === "all" ? "" : "ของงานโครงการ"; }
  function exnOpsClose(sum, recs, end){ return [sum, ...recs.filter(Boolean).slice(0, 2).map((r, i) => exnRecPt(r, i)), end]; }
  function exnNm(s){ return exnShortName(String(s || "").replace(/\s+/g, " ").trim()).slice(0, 60); }

  /* War Room · รายรับ (#warroom1) — d จาก WarRoomPage1 */
  function exnWr1Drafts(d){
    const F = {};
    const sc = exnWrScope(d.filter), ym = String(d.ym || ""), mon = exnMonFull(ym), yrTh = (+ym.slice(0, 4) || 0) + 543;
    const Z = { count: 0, gross: 0, debt: 0, net: 0 };
    const Y = d.ytd || [], T = d.ytdTotal || Z, P = d.paid || Z, FC = d.fc || Z;
    const O = d.outsAll || Z, N = d.next || Z, W = d.wip || { count: 0, net: 0, by: [], top: [] }, I = d.issue || Z;
    const OD = d.overdue || Z, ND = d.noDate || Z, PS = d.fcPast || Z;
    const day = +String(d.today || "").slice(8, 10) || 1, dim = new Date(+ym.slice(0, 4), +ym.slice(5, 7), 0).getDate() || 30;
    const el = day / dim * 100;
    const done = Y.filter(m => m.k < ym && m.count > 0);   // เดือนที่ปิดแล้ว (ไม่นับเดือนปัจจุบันที่ยังไม่จบ)
    const avg = done.length ? done.reduce((s, m) => s + m.net, 0) / done.length : 0;
    const sumG = P.gross + FC.gross, sumN = P.net + FC.net, waitAll = O.net + W.net;
    const byT = (arr, t) => (arr || []).find(x => x.type === t) || Z;
    const nNo = byT(d.nextBy, "ไม่โอนสิทธิรับเงิน"), nTr = byT(d.nextBy, "โอนสิทธิรับเงิน");
    const wNo = byT(W.by, "ไม่โอนสิทธิรับเงิน"), wTr = byT(W.by, "โอนสิทธิรับเงิน");
    const vsAvg = avg > 0 && sumN > 0 ? (sumN >= avg * 1.05 ? 1 : sumN <= avg * 0.95 ? -1 : 0) : null;

    F["wr1.brief"] = { lead: 1,
      script: `ขอเริ่มที่ War Room ด้านรับเงิน${sc} ข้อมูล ณ วันที่ ${exnDTh(d.today)} โดยจะดู 4 เรื่อง คือ เงินที่รับเข้ามาแล้วทั้งปี เงินที่คาดว่าจะเข้าในเดือนนี้ ใบแจ้งหนี้ที่ยังค้างรับ และงานก่อสร้างที่ยังไม่ได้วางบิล` +
        ` ปีนี้รับเงินเข้าจริงแล้ว **${exnAmt(T.net)}** เดือน${mon}คาดว่าจะรับสุทธิ **${exnAmt(sumN)}** และยังมีเงินรอเข้าอีกราว ${exnAmt(waitAll)}`,
      say: [
        `ปี ${yrTh} รับเงิน${sc}เข้าจริงแล้ว **${exnAmt(T.net)}** และยังมีเงินรอเข้าจากใบแจ้งหนี้คงค้างกับงานระหว่างก่อสร้างอีกราว **${exnAmt(waitAll)}**`,
        vsAvg == null ? "" : vsAvg > 0 ? `เดือน${mon}คาดว่าจะรับได้**มากกว่าค่าเฉลี่ยของเดือนที่ผ่านมา**` : vsAvg < 0 ? `เดือน${mon}คาดว่าจะรับได้!!น้อยกว่าค่าเฉลี่ยของเดือนที่ผ่านมา!!` : `เดือน${mon}คาดว่าจะรับได้ใกล้เคียงค่าเฉลี่ยของเดือนที่ผ่านมา`,
        OD.count ? `เรื่องที่ต้องติดตามมากที่สุดคือ!!ใบแจ้งหนี้ที่เลยวันคาดรับแล้ว ${OD.count} ใบ ราว ${exnAmt(OD.net)}!!`
          : PS.count ? `เรื่องที่ต้องติดตามมากที่สุดคือ!!ใบที่ถึงวันคาดรับในเดือนนี้แล้วแต่ยังไม่ได้รับ ${PS.count} ใบ!!`
          : ND.count ? `เรื่องที่ต้องติดตามคือใบแจ้งหนี้ ${ND.count} ใบ ราว ${exnAmt(ND.net)} ที่**ยังไม่ได้ระบุวันคาดรับ**`
          : O.count ? "ใบแจ้งหนี้คงค้างทุกใบ**มีวันคาดรับและยังไม่เลยกำหนด**" : "ตอนนี้ไม่มีใบแจ้งหนี้คงค้างที่รอรับเงิน",
      ].filter(Boolean) };

    if (Y.length && T.count) {
      const span = Y.length > 1 ? `ตั้งแต่${exnMonFull(Y[0].k)}ถึง${exnMonFull(Y[Y.length - 1].k)}` : `เดือน${exnMonFull(Y[0].k)}`;
      const best = done.length ? done.reduce((a, b) => b.net > a.net ? b : a) : null;
      const low = done.length > 1 ? done.reduce((a, b) => b.net < a.net ? b : a) : null;
      const dPct = exnShare(T.debt, T.gross);
      const s = [`รายรับสะสมปี ${yrTh} ${span} เป็นเงินเข้าจริง **${exnAmt(T.net)}** จาก ${T.count} ใบ`];
      if (avg > 0) s.push(`เดือนที่ปิดแล้วรับได้เฉลี่ยเดือนละราว **${exnAmt(avg)}**`);
      if (best && low && low.net > 0 && best.net / low.net >= 2)
        s.push(`เดือนที่รับได้มากที่สุดคือ**${exnMonFull(best.k)}** ราว ${exnAmt(best.net)} ส่วนน้อยที่สุดคือ${exnMonFull(low.k)} ราว ${exnAmt(low.net)} แสดงว่า!!เงินเข้าแต่ละเดือนไม่สม่ำเสมอ!! ขึ้นกับจังหวะการส่งงานแต่ละงวด`);
      else if (best) s.push(`เดือนที่รับได้มากที่สุดคือ**${exnMonFull(best.k)}** ราว ${exnAmt(best.net)}`);
      if (T.debt > 0.5) s.push(`ทุก 100 บาทที่รับมา ถูกหักโอนสิทธิ์ไป ${Math.round(dPct)} บาท` + (dPct >= 20 ? " !!ส่วนที่หักไปค่อนข้างสูง!! เพราะหลายโครงการโอนสิทธิ์รับเงินไว้กับผู้ให้สินเชื่อ" : " **เงินส่วนใหญ่จึงเป็นของบริษัทใช้ได้เอง**"));
      if (done.length >= 6) {
        const l3 = done.slice(-3), e3 = done.slice(0, -3);
        const c = exnChgS(l3.reduce((t, m) => t + m.net, 0) / 3, e3.reduce((t, m) => t + m.net, 0) / e3.length);
        if (c) s.push(`ช่วง 3 เดือนล่าสุด เงินเข้าเฉลี่ย${/^เพิ่ม/.test(c) ? `**${c}**` : /^ลด/.test(c) ? `!!${c}!!` : c} เมื่อเทียบกับช่วงก่อนหน้า`);
      }
      F["wr1.ytd"] = { lead: 1, say: s.slice(0, 5),
        script: `สำหรับรายรับสะสมปี ${yrTh} ${span} รับเงินรวม ${exnAmt(T.gross)}` + (T.debt > 0.5 ? ` หักโอนสิทธิ์ให้ผู้รับโอน ${exnAmt(T.debt)} เหลือเงินเข้าจริง **${exnAmt(T.net)}**` : ` เป็นเงินเข้าจริง **${exnAmt(T.net)}**`) + ` จากใบรับเงิน ${T.count} ใบ` };
    } else F["wr1.ytd"] = { lead: 1, say: [`ปี ${yrTh} ยังไม่มีใบรับเงิน${sc}ในระบบ`], script: `สำหรับรายรับสะสมปี ${yrTh} ยังไม่มีใบรับเงิน${sc}ในระบบ` };

    {
      const pAm = P.count ? `รับเข้ามาแล้ว ${exnAmt(P.gross)}` : "ยังไม่มีเงินรับเข้า", fAm = FC.count ? `คาดว่าจะรับเพิ่มอีก ${exnAmt(FC.gross)}` : "ยังไม่มีใบที่คาดรับเพิ่ม";
      const s = [P.count || FC.count ? `เดือน${mon}${pAm} และ${fAm} รวมทั้งเดือนราว **${exnAmt(sumG)}**` : `เดือน${mon}ยังไม่มีเงินรับเข้า และยังไม่มีใบที่คาดรับเพิ่ม`];
      if (sumG > 0) {
        const ps = exnShare(P.gross, sumG);
        s.push(`ตอนนี้ผ่านเดือนมาแล้ว ${exnP(el)} และรับเข้ามาแล้ว ${exnP(ps)} ของประมาณการทั้งเดือน ` + (ps >= el - 5 ? "ซึ่ง**เป็นไปตามจังหวะ**" : "ซึ่ง!!ยังช้ากว่าจังหวะของเดือน!!"));
      }
      if (vsAvg != null) s.push(`ถ้าเทียบกับค่าเฉลี่ยเดือนละ ${exnAmt(avg)} เดือนนี้` + (vsAvg > 0 ? "**จะรับได้มากกว่าปกติ**" : vsAvg < 0 ? `!!จะรับได้น้อยกว่าปกติราว ${exnAmt(avg - sumN)}!!` : "จะรับได้ใกล้เคียงปกติ"));
      if (!FC.count && P.count) s.push("ยอดของเดือนนี้จึงมีแค่ที่รับเข้ามาแล้ว !!ถ้าไม่มีใบแจ้งหนี้เพิ่ม เดือนนี้จะไม่มีเงินเข้าอีก!!");
      else if (FC.debt > 0.5) s.push(`ในยอดที่คาดรับเพิ่มต้องหักภาระหนี้ ${exnAmt(FC.debt)} เงินที่เข้าบริษัทจริงจึงเหลือ ${exnSA(FC.net)}`);
      F["wr1.month"] = { lead: 1, say: s,
        script: `สำหรับเดือน${mon} ` + (P.count ? `รับเงินเข้ามาแล้ว ${exnAmt(P.gross)} จาก ${P.count} ใบ` : "ยังไม่มีเงินรับเข้า") +
          (FC.count ? ` คาดว่าจะรับเพิ่มอีก ${exnAmt(FC.gross)} จาก ${FC.count} ใบ` : " และยังไม่มีใบแจ้งหนี้ที่คาดรับเพิ่ม") +
          (P.count || FC.count ? ` รวมประมาณการรับทั้งเดือน **${exnAmt(sumG)}**` + (Math.abs(sumG - sumN) > 0.5 ? ` หรือเป็นเงินสุทธิ **${exnSA(sumN)}**` : "") : "") };
    }

    {
      const R = ["1 ถึง 7", "8 ถึง 14", "15 ถึง 21", "22 ถึง 28", "29 ถึงสิ้นเดือน"];
      const ws = (d.weeks || []).filter(w => w.count > 0);
      if (FC.count && ws.length) {
        const big = ws.reduce((a, b) => b.net > a.net ? b : a), bs = exnShare(big.net, FC.net);
        const s = [`ยอดที่คาดรับเพิ่มในเดือนนี้สุทธิ **${exnSA(FC.net)}** กระจายอยู่ใน ${ws.length} สัปดาห์`];
        if (ws.length > 1 && FC.net > 0) s.push(`ก้อนใหญ่ที่สุดอยู่ใน**สัปดาห์ที่ ${big.week}** ราว ${exnP(bs)} ของยอดคาดรับเพิ่ม` + (bs >= 50 ? " !!ถ้าใบในสัปดาห์นี้เลื่อน จะกระทบเงินของทั้งเดือน!!" : ""));
        if (PS.count) {
          s.push(`ในนี้มี!!ใบที่ถึงวันคาดรับแล้วแต่ยังไม่ได้รับ ${PS.count} ใบ ราว ${exnAmt(PS.net)}!! ต้องเร่งติดตามก่อน`);
          if (FC.net - PS.net > 0.5) s.push(`ส่วนที่เหลือ ${exnAmt(FC.net - PS.net)} ยังไม่ถึงวันคาดรับ`);
        } else s.push("ทุกใบในตารางนี้**ยังไม่ถึงวันคาดรับ** จึงยังไม่มีใบที่ล่าช้า");
        F["wr1.week"] = { lead: 1, say: s,
          script: "ยอดที่คาดรับเพิ่มในเดือนนี้ แยกตามสัปดาห์ได้ดังนี้ " + exnAnd(ws.map(w => `สัปดาห์ที่ ${w.week} วันที่ ${R[w.week - 1]} จำนวน ${w.count} ใบ ${exnSA(w.net)}`)) + ` รวมสุทธิ **${exnSA(FC.net)}**` };
      } else F["wr1.week"] = { lead: 1, say: ["เดือนนี้ยังไม่มีใบแจ้งหนี้ที่ระบุวันคาดรับเพิ่ม ตารางรายสัปดาห์จึงยังว่าง"], script: "ส่วนรายสัปดาห์ เดือนนี้ยังไม่มีใบแจ้งหนี้ที่ระบุวันคาดรับไว้" };
    }

    {
      const s = [`ใบแจ้งหนี้ที่คาดรับเดือนถัดไปขึ้นไปมี ${N.count} ใบ เป็นเงินสุทธิ **${exnSA(N.net)}**`];
      if (OD.count) s.push(`ในนี้มี!!ใบที่เลยวันคาดรับแล้ว ${OD.count} ใบ ราว ${exnAmt(OD.net)}!! ควรติดตามเป็นลำดับแรก`);
      if (ND.count) s.push(`อีก ${ND.count} ใบ ราว ${exnAmt(ND.net)} **ยังไม่ได้ระบุวันคาดรับ** จึงยังวางแผนเงินจากก้อนนี้ไม่ได้`);
      if (nTr.count && nTr.debt > 0.5) s.push(`ฝั่งโอนสิทธิ์ ยอดเต็ม ${exnAmt(nTr.gross)} ต้องหักภาระหนี้ ${exnAmt(nTr.debt)} เหลือเข้าบริษัท ${exnSA(nTr.net)}` + (nNo.net > nTr.net ? " **เงินที่ใช้ได้จริงจึงมาจากฝั่งไม่โอนสิทธิ์เป็นหลัก**" : ""));
      if (I.count) s.push(`นอกจากนี้มีใบที่ติดปัญหาเอกสาร ${I.count} ใบ ราว ${exnAmt(I.net)} ซึ่ง**ไม่ได้นับรวม**ในยอดคาดรับ`);
      const tp = (d.topNext || [])[0];
      if (tp && s.length < 5) s.push(`ใบที่ใหญ่ที่สุดคือ${exnNm(tp.name)} ราว ${exnSA(tp.net)}`);
      const parts = [nNo.count ? `งานที่ไม่โอนสิทธิ์ ${exnSA(nNo.net)}` : "", nTr.count ? `งานที่โอนสิทธิ์รับเงิน ${exnSA(nTr.net)}` : ""].filter(Boolean);
      F["wr1.outstanding"] = !O.count && !N.count ? { lead: 1, say: ["ตอนนี้ไม่มีใบแจ้งหนี้คงค้าง"], script: "ส่วนใบแจ้งหนี้คงค้าง ตอนนี้ไม่มีใบที่รอรับเงิน" }
        : !N.count ? { lead: 1, say: ["ใบแจ้งหนี้คงค้างทุกใบคาดรับภายในเดือนนี้", ...s.slice(1, 5)],
          script: `ใบแจ้งหนี้คงค้างทั้งหมดมี ${O.count} ใบ เป็นเงินสุทธิ ${exnSA(O.net)} **ทุกใบคาดรับภายในเดือนนี้** ยังไม่มีใบที่คาดรับเดือนถัดไป` }
        : { lead: 1, say: s.slice(0, 5),
          script: `ใบแจ้งหนี้คงค้างทั้งหมดมี ${O.count} ใบ เป็นเงินสุทธิ ${exnSA(O.net)} ในนี้คาดรับในเดือนถัดไปขึ้นไป ${N.count} ใบ` + (parts.length > 1 ? ` แยกเป็น${exnAnd(parts)}` : "") + ` รวมสุทธิ **${exnSA(N.net)}**` };
    }

    if (W.count) {
      const tw = (W.top || [])[0];
      const s = [`งานระหว่างก่อสร้างที่ยังไม่ได้วางบิลมี ${W.count} โครงการ มูลค่า **${exnAmt(W.net)}**`,
        "ก้อนนี้คือเงินในอนาคต ที่จะกลายเป็นใบแจ้งหนี้เมื่อส่งงานแต่ละงวด **จึงยังไม่ใช่เงินที่รับได้ทันที**"];
      if (tw) s.push(`โครงการที่มีมูลค่ารอวางบิลมากที่สุดคือ**${exnNm(tw.name)}** ราว ${exnAmt(tw.net)}` + (W.net > 0 && tw.net / W.net >= 0.3 ? ` หรือ ${exnP(exnShare(tw.net, W.net))} ของก้อนนี้` : ""));
      if (O.net > 0) s.push(`เมื่อเทียบกับใบแจ้งหนี้คงค้าง ${exnAmt(O.net)} งานที่ยังไม่วางบิล` + (W.net > O.net ? "**มากกว่า** แปลว่าเงินที่รอเข้าส่วนใหญ่ยังต้องรอส่งงานก่อน" : "น้อยกว่า แปลว่าเงินที่รอเข้าส่วนใหญ่วางบิลไปแล้ว **อยู่ในขั้นติดตามรับเงิน**"));
      F["wr1.wip"] = { lead: 1, say: s,
        script: `สุดท้ายคืองานที่อยู่ระหว่างก่อสร้างซึ่งยังไม่ได้ออกใบแจ้งหนี้ มี ${W.count} โครงการ มูลค่ารวม **${exnAmt(W.net)}**` + (wNo.count && wTr.count ? ` เป็นงานที่ไม่โอนสิทธิ์ ${exnAmt(wNo.net)} และงานที่โอนสิทธิ์รับเงิน ${exnAmt(wTr.net)}` : "") };
    } else F["wr1.wip"] = { lead: 1, say: ["ตอนนี้ไม่มีงานระหว่างก่อสร้างที่รอวางบิล"], script: "ส่วนงานระหว่างก่อสร้าง ตอนนี้ไม่มีงานที่รอวางบิล" };

    {
      const recs = [];
      if (OD.count) recs.push(`เร่งติดตามใบแจ้งหนี้ที่เลยวันคาดรับ ${OD.count} ใบ ราว ${exnAmt(OD.net)} เพื่อดึงเงินเข้าให้เร็วที่สุด`);
      if (PS.count) recs.push(`ติดตามใบที่ถึงวันคาดรับในเดือนนี้แล้วแต่ยังไม่ได้รับ ${PS.count} ใบ เพื่อให้เงินเข้าทันในเดือนนี้`);
      if (ND.count) recs.push(`ให้ผู้ติดตามระบุวันคาดรับของใบแจ้งหนี้อีก ${ND.count} ใบ เพื่อให้วางแผนเงินได้ครบ`);
      if (I.count) recs.push(`แก้เอกสารของใบที่ติดปัญหา ${I.count} ใบ เพื่อให้กลับเข้ารอบรับเงิน`);
      if (W.count) recs.push("เร่งส่งงานและวางบิลของงานระหว่างก่อสร้าง โดยเริ่มจากโครงการที่มีมูลค่ามาก");
      if (!recs.length) recs.push("ติดตามใบแจ้งหนี้ตามวันคาดรับต่อไป เพื่อให้เงินเข้าตามแผน");
      const ok = !OD.count && !PS.count;
      F["wr1.close"] = {
        script: `สรุปด้านรับเงิน${sc} ปีนี้รับเข้าจริงแล้ว ${exnAmt(T.net)} เดือน${mon}คาดว่าจะรับสุทธิ ${exnSA(sumN)} และยังมีเงินรอเข้าอีกราว **${exnAmt(waitAll)}** จากใบแจ้งหนี้คงค้างและงานระหว่างก่อสร้าง จากตัวเลขเหล่านี้ จึงมีข้อเสนอดังนี้`,
        say: exnOpsClose(ok ? "โดยสรุป **การรับเงินยังเป็นไปตามกำหนด** เงินที่รอเข้าส่วนใหญ่มีวันคาดรับแล้ว" : "โดยสรุป !!มีเงินที่ควรได้รับแล้วแต่ยังไม่เข้า!! ต้องเร่งติดตามก่อนวางแผนใช้เงิน",
          recs, "ขอจบส่วน War Room ด้านรับเงินไว้เท่านี้ ต่อไปจะพาไปดูประมาณการรับเงินทั้งปี"),
        prompts: ["เรื่องที่ขอให้ผู้บริหารพิจารณา"] };
    }
    return F;
  }

  /* War Room · รายปี (#warroom2) — d จาก WarRoomPage2 */
  function exnWr2Drafts(d){
    const F = {};
    const sc = exnWrScope(d.filter), yrTh = (+d.year || 0) + 543;
    const G = +d.grand || 0, SG = +d.signed || 0;
    const IV = d.inv || {}, WP = d.wip || {}, UN = d.unsigned || {};
    const M = d.months || [], Tt = d.totals || {};
    const dated = M.filter(m => m.key), spill = M.find(m => !m.key) || null;
    const sgP = exnShare(SG, G), unP = exnShare(UN.value, G), ivP = exnShare(IV.value, G);
    const netAll = +Tt.netUsable || 0, datedNet = Math.max(0, dated.reduce((s, m) => s + m.net, 0));
    const spillG = spill ? spill.inv + spill.signed + spill.unsigned : 0;
    const grossAll = (+Tt.invIssued || 0) + (+Tt.signed || 0) + (+Tt.unsigned || 0);
    const spP = exnShare(spillG, grossAll);
    const zero = dated.filter(m => m.inv < 0.5).map(m => exnMonFull(m.key));
    const tu = d.topUnsigned || [], tw = d.topWip || [];
    const tu3P = exnShare(tu.slice(0, 3).reduce((s, p) => s + p.value, 0), UN.value);
    if (!(G > 0)) { F["wr2.brief"] = { say: [`ยังไม่มีมูลค่าโครงการ${sc}ที่คาดว่าจะได้รับ`] }; return F; }

    F["wr2.brief"] = { lead: 1,
      script: `ต่อไปเป็นประมาณการรับเงินจากโครงการที่มีอยู่ทั้งหมด${sc} ปี ${yrTh} ข้อมูล ณ วันที่ ${exnDTh(d.asOf)} ว่าบริษัทจะมีเงินเข้ามาอีกเท่าไร และเข้ามาในเดือนไหน โดยรวมแล้วคาดว่าจะได้รับ **${exnAmt(G)}**`,
      say: [
        `ประมาณการรับเงินจากโครงการทั้งหมดอยู่ที่ **${exnAmt(G)}**`,
        !(UN.value > 0.5) ? "ในยอดนี้ **ทั้งหมดมาจากงานที่ลงนามแล้ว** ซึ่งค่อนข้างแน่นอน"
          : !(SG > 0.5) ? "!!ทั้งหมดยังเป็นงานที่รอลงนามสัญญา!! จึงยังไม่แน่นอน"
          : `ในยอดนี้ **${exnP(sgP)} มาจากงานที่ลงนามแล้ว** ซึ่งค่อนข้างแน่นอน ส่วนอีก ${exnP(unP)} ยังรอลงนามสัญญา`,
        netAll > 0 ? (exnShare(datedNet, netAll) >= 50 ? `และเงินสุทธิ ${exnP(exnShare(datedNet, netAll))} **ระบุเดือนที่จะได้รับแล้ว**`
          : `แต่ที่ระบุเดือนที่จะได้รับแล้วมีเพียง ${exnP(exnShare(datedNet, netAll))} ของเงินสุทธิ !!ที่เหลือยังไม่กำหนดเดือน!!`) : "",
      ].filter(Boolean) };

    {
      const parts = [["ใบแจ้งหนี้คงค้าง", +IV.value || 0], ["งานระหว่างก่อสร้าง", +WP.value || 0], ["งานที่รอลงนาม", +UN.value || 0]];
      const big = parts.reduce((a, b) => b[1] > a[1] ? b : a);
      const near = ivP < 30 ? " !!เงินส่วนใหญ่ยังต้องรอส่งงานหรือรอลงนามก่อน!!" : " **จึงมีเงินที่ใกล้เข้ามือพอสมควร**";
      const s = [`มูลค่าโครงการที่คาดว่าจะได้รับทั้งหมด **${exnAmt(G)}**`,
        ...(big[0] === "ใบแจ้งหนี้คงค้าง" ? [`ก้อนใหญ่ที่สุดคือ**ใบแจ้งหนี้คงค้าง**ที่วางบิลแล้ว คิดเป็น ${exnP(ivP)} ของทั้งหมด ซึ่งเป็นส่วนที่ใกล้จะเป็นเงินสดที่สุด` + near]
          : [`ก้อนใหญ่ที่สุดคือ**${big[0]}** คิดเป็น ${exnP(exnShare(big[1], G))} ของทั้งหมด`,
            `ส่วนที่ใกล้จะเป็นเงินสดที่สุดคือใบแจ้งหนี้คงค้างที่วางบิลแล้ว คิดเป็น ${exnP(ivP)}` + near])];
      const pt = [IV.value > 0.5 ? ["ใบแจ้งหนี้คงค้าง", IV.value] : null, WP.value > 0.5 ? ["งานระหว่างก่อสร้าง", WP.value] : null,
        UN.value > 0.5 ? [`ใบจัดสรรที่รอลงนาม ${UN.count || 0} โครงการ`, UN.value] : null].filter(Boolean);
      if (IV.issueCount) s.push(`ยอดนี้ไม่รวมใบแจ้งหนี้ที่ติดปัญหาเอกสาร ${IV.issueCount} ใบ ราว ${exnAmt(IV.issueValue)}`);
      F["wr2.hero"] = { lead: 1, say: s,
        script: `มูลค่าโครงการที่คาดว่าจะได้รับทั้งหมด **${exnAmt(G)}**` + (pt.length > 1 ? ` แบ่งเป็น${exnAnd(pt.map(p => p[0] + " " + exnAmt(p[1])))}` : pt.length ? ` ทั้งหมดเป็น${pt[0][0]}` : "") };
    }

    if (UN.count) {
      const t0 = tu[0];
      const s = [`โครงการที่รอลงนามสัญญามี ${UN.count} โครงการ มูลค่า **${exnAmt(UN.value)}** หรือ ${exnP(unP)} ของมูลค่าทั้งหมด`];
      if (t0) s.push(`โครงการที่ใหญ่ที่สุดคือ**${exnNm(t0.name)}** ราว ${exnAmt(t0.value)}` + (UN.count > 3 ? ` และ 3 โครงการแรกรวมกันคิดเป็น ${exnP(tu3P)} ของก้อนนี้` : ""));
      s.push("ก้อนนี้ยังไม่แน่นอน เพราะ**ต้องลงนามสัญญาก่อนจึงจะเริ่มงานและวางบิลได้** จึงยังไม่ควรนับเป็นเงินสำหรับวางแผนระยะสั้น");
      if (UN.count > 3 && tu3P >= 60) s.push("!!ยอดกระจุกอยู่ไม่กี่โครงการ!! ถ้าโครงการใหญ่เลื่อนการลงนาม ประมาณการทั้งปีจะลดลงมาก");
      F["wr2.unsigned"] = { lead: 1, say: s,
        script: `ส่วนที่ 1.1 โครงการที่ได้ใบจัดสรรแล้วแต่ยังรอลงนามสัญญา มี ${UN.count} โครงการ มูลค่ารวม **${exnAmt(UN.value)}** หรือ ${exnP(unP)} ของมูลค่าทั้งหมด` };
    } else F["wr2.unsigned"] = { lead: 1, say: ["ตอนนี้ไม่มีโครงการที่รอลงนามสัญญา"], script: "ส่วนที่ 1.1 ตอนนี้ไม่มีโครงการที่รอลงนามสัญญา" };

    if (SG > 0) {
      const ivS = exnShare(IV.value, SG), t0 = tw[0];
      const s = [`โครงการที่ลงนามแล้วคาดว่าจะได้รับ **${exnAmt(SG)}**`,
        !(WP.value > 0.5) ? "ทั้งก้อนวางบิลแล้ว**รอติดตามรับเงิน**" : !(IV.value > 0.5) ? "ทั้งก้อนยังต้องรอส่งงานตามงวดก่อนจึงจะวางบิลได้"
          : `ในก้อนนี้ ${exnP(ivS)} วางบิลแล้ว**รอติดตามรับเงิน** ส่วนอีก ${exnP(100 - ivS)} ยังต้องรอส่งงานตามงวดก่อนจึงจะวางบิลได้`];
      if (t0) s.push(`งานระหว่างก่อสร้างที่มีมูลค่าเหลือมากที่สุดคือ**${exnNm(t0.name)}** ราว ${exnAmt(t0.value)}`);
      s.push(`งานที่ลงนามแล้วคิดเป็น ${exnP(sgP)} ของมูลค่าทั้งหมด` + (sgP >= 60 ? " ประมาณการทั้งปีจึง**ค่อนข้างมีน้ำหนัก**" : " !!ประมาณการทั้งปียังพึ่งงานที่รอลงนามค่อนข้างมาก!!"));
      F["wr2.signed"] = { lead: 1, say: s,
        script: `ส่วนที่ 1.2 โครงการที่ลงนามแล้ว คาดว่าจะได้รับ **${exnAmt(SG)}** มาจาก` + exnAnd([IV.value > 0.5 ? `ใบแจ้งหนี้คงค้าง ${IV.count || 0} ใบ ${exnAmt(IV.value)}` : "",
          WP.value > 0.5 ? `งานระหว่างก่อสร้าง ${WP.count || 0} โครงการ ${exnAmt(WP.value)}` : ""]) };
    }

    if (M.length) {
      const f3 = dated.slice(0, 3), f3n = f3.reduce((s, m) => s + m.net, 0);
      const datedInv = dated.reduce((s, m) => s + m.inv, 0);
      const s = [`ใบแจ้งหนี้ที่กำหนดเดือนรับแล้วรวม **${exnAmt(datedInv)}**` + (spill ? ` ส่วนที่ยังไม่กำหนดเดือน **${exnAmt(spillG)}**` : "")];
      if (f3.length) s.push(`ช่วง 3 เดือนแรก คือ${exnMonFull(f3[0].key)}ถึง${exnMonFull(f3[f3.length - 1].key)} คาดว่าจะได้รับสุทธิรวม **${exnSA(f3n)}**`);
      if (zero.length) s.push(`เดือนที่ยังไม่มีใบแจ้งหนี้กำหนดรับเลย คือ${exnAnd(zero)} !!ถ้าไม่มีงานส่งมอบเพิ่ม เดือนเหล่านี้จะไม่มีเงินจากโครงการเข้า!!`);
      if (spill && spP > 0) s.push(`${exnP(spP)} ของยอดทั้งหมดยังไม่กำหนดเดือน` + (spP >= 40 ? " แปลว่า**ต้องกำหนดแผนส่งงานและวันวางบิล** จึงจะเห็นเงินเข้ารายเดือนชัดขึ้น" : ""));
      F["wr2.chart"] = { lead: 1, say: s,
        script: `ในกราฟรายเดือน ใบแจ้งหนี้ที่ระบุวันคาดรับไว้กระจายอยู่ใน ${dated.filter(m => m.inv > 0.5).length} เดือน รวม ${exnAmt(datedInv)}` +
          (spill && spillG > 0.5 ? ` ส่วนแท่งที่ยังไม่กำหนดเดือนรวม **${exnAmt(spillG)}** ซึ่งเป็น` + exnAnd([spill.signed > 0.5 ? "งานระหว่างก่อสร้าง" : "", spill.unsigned > 0.5 ? "งานรอลงนาม" : "",
            spill.inv > 0.5 ? "ใบแจ้งหนี้ที่ยังไม่ระบุวันหรือเลยวันคาดรับ" : ""].filter(Boolean)) : "") };
    }

    {
      const dP = exnShare(Math.abs(+Tt.debt || 0), grossAll), m0 = dated.find(m => m.key === String(d.asOf || "").slice(0, 7)) || null;   // ★ BIO: ตารางรายเดือนไม่ได้เริ่มที่เดือนปัจจุบันเสมอ
      const s = [`ตารางรายละเอียดรวมเงินใช้ได้สุทธิ **${exnSA(netAll)}**` + (Math.abs(+Tt.debt || 0) > 0.5 ? " หลังหักภาระหนี้" : "")];
      if (Math.abs(+Tt.debt || 0) > 0.5) s.push(`ภาระหนี้ที่ต้องหักคิดเป็น ${exnP(dP)} ของยอดรวม` + (dP >= 15 ? " !!ส่วนหนึ่งของเงินที่รับจึงต้องนำไปชำระหนี้ก่อน!!" : " **เงินส่วนใหญ่จึงเป็นของบริษัทใช้ได้เอง**"));
      if (m0) s.push(`เฉพาะเดือน${exnMonFull(m0.key)}ซึ่งเป็นเดือนปัจจุบัน คาดว่าจะได้ใช้สุทธิ ${exnSA(m0.net)} หรือ ${m0.pct || 0}% ของทั้งหมด`);
      F["wr2.table"] = { lead: 1, say: s,
        script: "ตารางรายละเอียดรวมทั้งสิ้น " + [Math.abs(+Tt.invIssued || 0) > 0.5 ? `ใบแจ้งหนี้ยกมา ${exnAmt(Tt.invIssued)}` : "", Math.abs(+Tt.signed || 0) > 0.5 ? `งานที่ลงนามแล้ว ${exnAmt(Tt.signed)}` : "",
          Math.abs(+Tt.unsigned || 0) > 0.5 ? `งานที่ยังไม่ลงนาม ${exnAmt(Tt.unsigned)}` : ""].filter(Boolean).join(" ") +
          (Math.abs(+Tt.debt || 0) > 0.5 ? ` หักภาระหนี้ ${exnAmt(Tt.debt)} เหลือเงินใช้ได้สุทธิ **${exnSA(netAll)}**` : ` รวมเป็นเงินใช้ได้สุทธิ **${exnSA(netAll)}** ไม่มีภาระหนี้ที่ต้องหัก`) };
    }

    {
      const recs = [];
      if (zero.length) recs.push(`เตรียมแผนเงินสดสำหรับ${exnAnd(zero)} ซึ่งยังไม่มีเงินจากโครงการกำหนดเข้า`);
      if (spP >= 40) recs.push("ให้ฝ่ายโครงการกำหนดเดือนส่งงานและวันวางบิลของงานระหว่างก่อสร้าง เพื่อให้เห็นเงินเข้ารายเดือนชัดขึ้น");
      if (UN.count && tu.length && (unP >= 30 || tu3P >= 60)) recs.push(`เร่งติดตามการลงนามสัญญาของ${exnAnd(tu.slice(0, 2).map(p => exnNm(p.name)))} ซึ่งเป็นก้อนใหญ่ของงานรอลงนาม`);
      if (IV.issueCount) recs.push(`แก้เอกสารใบแจ้งหนี้ที่ติดปัญหา ${IV.issueCount} ใบ เพื่อให้กลับเข้ารอบรับเงิน`);
      recs.push("ทบทวนประมาณการนี้ทุกเดือน เพื่อให้ตัวเลขตามความคืบหน้าของงานจริง");
      F["wr2.close"] = {
        script: `สรุปประมาณการรับเงินทั้งปี${sc} จากโครงการที่มีอยู่คาดว่าจะได้รับ ` +
          (Math.abs(+Tt.debt || 0) > 0.5 ? `${exnAmt(G)} หลังหักภาระหนี้เหลือใช้ได้ **${exnSA(netAll)}**` : `**${exnAmt(G)}**`) +
          (!(UN.value > 0.5) ? " ทั้งหมดเป็นงานที่ลงนามแล้ว" : ` โดยเป็นงานที่ลงนามแล้ว ${exnP(sgP)}`) + " จากตัวเลขเหล่านี้ จึงมีข้อเสนอดังนี้",
        say: exnOpsClose(sgP >= 60 ? "โดยสรุป **ประมาณการทั้งปีมีน้ำหนัก** เพราะส่วนใหญ่มาจากงานที่ลงนามแล้ว" : "โดยสรุป !!ประมาณการทั้งปียังขึ้นกับงานที่รอลงนามค่อนข้างมาก!!",
          recs, "ขอจบส่วนประมาณการรับเงินทั้งปีไว้เท่านี้ ต่อไปเป็น Weekly Forecast"),
        prompts: ["เรื่องที่ขอให้ผู้บริหารพิจารณา"] };
    }
    return F;
  }

  /* Weekly Forecast (#cashflow) — d จาก CashFlowDashboard (ค่าหลัง override เหมือนที่จอโชว์) */
  function exnWfDrafts(d){
    const F = {};
    const m = +d.m || 1, mon = EXN_MON_FULL[m - 1], nextMon = EXN_MON_FULL[m % 12], yrTh = (+d.y || 0) + 543;
    const W = d.weeks || [], nw = +d.now || 0, wk = W[nw] || {}, cur = !!d.cur;
    const dim = new Date(+d.y, m, 0).getDate() || 30, day = cur ? (+String(d.today || "").slice(8, 10) || 1) : dim;
    const el = cur ? day / dim * 100 : 100;
    const K = d.kpi || {}, Z2 = { plan: 0, actual: 0 }, iv = K.iv || Z2, ln = K.loan || Z2, ox = K.out || Z2;
    const P = d.plan || {}, PO = P.out || {};
    const inAll = (+P.inCur || 0) + (+P.inRest || 0), outAll = (+P.outCur || 0) + (+P.outRest || 0);
    const netCur = +d.netCur || 0, netMon = +d.netMonth || 0;
    const restLbl = d.last ? `เดือน${nextMon}` : ` ${Math.max(0, W.length - nw - 1)} สัปดาห์ที่เหลือ`;   // ขึ้นต้นเว้นวรรค: "ส่วน 4 สัปดาห์ที่เหลือ"
    const endTxt = v => v < -0.5 ? `!!ติดลบ ${exnAmt(v)}!!` : `เหลือ **${exnAmt(v)}**`;
    const ivPct = exnShare(iv.actual, iv.plan), oxPct = exnShare(ox.actual, ox.plan);
    const ivBehind = cur && iv.plan > 0 && ivPct < el - 5;
    // ติดตามรายสัปดาห์ (หัวข้อ 02) — สัปดาห์ที่ผ่านแล้ว จ่ายเกิน/ต่ำกว่าแผน + รายจ่ายนอกแผน
    const TR = d.track || [];
    // หน้าเว็บนับสัปดาห์ที่ 1 เป็น "สัปดาห์นี้" เมื่อเลือกเดือนอื่น → บทพูดใช้ความจริง: เดือนที่ผ่านไปแล้ว = ผ่านทุกสัปดาห์ · เดือนข้างหน้า = ยังไม่มาทุกสัปดาห์
    const ymSel = `${+d.y || 0}-${String(m).padStart(2, "0")}`, ymNow = String(d.today || "").slice(0, 7);
    const mPast = !cur && !!ymNow && ymSel < ymNow, mFut = !cur && !!ymNow && ymSel > ymNow;
    const past = mPast ? TR : mFut ? [] : TR.filter(t => t.status === "past"), upto = mPast ? TR : mFut ? [] : TR.filter(t => t.status !== "future"), fut = mPast ? [] : mFut ? TR : TR.filter(t => t.status === "future");
    const futPlan = fut.reduce((s, t) => s + t.planT, 0);
    const over = past.filter(t => t.planT > 0 ? t.actualT > t.planT * 1.05 && t.actualT - t.planT > 1000 : t.actualT > 1000);
    const under = past.filter(t => t.planT > 1000 && t.actualT < t.planT * 0.95);
    const unpl = [1, 2, 3, 4].map(c => ({ c, v: upto.reduce((s, t) => s + ((t.plan[c - 1] || 0) < 0.5 ? (t.actual[c - 1] || 0) : 0), 0) })).filter(x => x.v > 1000);
    const drv = over.map(t => { let b = 0, bv = 0; [0, 1, 2, 3].forEach(k => { const g = (t.actual[k] || 0) - (t.plan[k] || 0); if (g > bv) { bv = g; b = k + 1; } }); return { t, b, bv }; });
    const topOver = drv.length ? drv.reduce((a, b) => b.bv > a.bv ? b : a) : null;

    F["wf.brief"] = { lead: 1,
      script: `ต่อไปเป็น Weekly Forecast เดือน${mon} ${yrTh}` + (cur && wk.label ? ` ตอนนี้อยู่ในสัปดาห์ที่ ${nw + 1} คือวันที่ ${wk.from} ถึง ${wk.to} ${mon}` : "") +
        ` หน้านี้ดูว่าเงินสดจะพอจ่ายในแต่ละสัปดาห์หรือไม่ โดยเริ่มจากเงินที่มีอยู่ บวกเงินที่คาดว่าจะรับ แล้วหักรายจ่ายตามแผน` +
        (cur ? ` ตอนนี้มีเงินใช้ได้ **${exnSA(d.avail)}**` : "") + ` และคาดว่าปลายงวดจะ${endTxt(netMon)}`,
      say: [
        `ประมาณการปลายงวดของเดือน${mon} ` + (netMon < -0.5 ? `!!ติดลบ ${exnAmt(netMon)}!!` : `อยู่ที่ **${exnAmt(netMon)}**`),
        netMon < -0.5 ? `ประเด็นสำคัญคือ!!ถ้าเป็นไปตามแผน เงินจะไม่พอจ่ายราว ${exnAmt(netMon)}!! ต้องหาเงินเข้าเพิ่มหรือเลื่อนรายจ่ายบางส่วน`
          : netCur < -0.5 ? `ประเด็นสำคัญคือ!!ปลายสัปดาห์นี้เงินจะติดลบชั่วคราว ${exnAmt(netCur)}!! ก่อนที่เงินรับช่วงหลังจะเข้ามาเติม`
          : `ประเด็นสำคัญคือ**เงินยังพอจ่ายตามแผน** ทั้งสัปดาห์นี้และ${d.last ? "เดือนถัดไป" : "ทั้งเดือน"}`,
        ivBehind ? `แต่!!เงินรับจากโครงการยังเข้าช้ากว่าแผน!! ซึ่งจะกระทบยอดปลายงวดถ้ายังเข้าไม่ได้` : "",
      ].filter(Boolean) };

    {
      const bf = +d.bf || 0, av = +d.avail || 0, df = av - bf;
      const s = [cur ? `เงินใช้ได้ ณ วันนี้อยู่ที่ **${exnSA(av)}**` : `เงินใช้ได้ยกมาต้นเดือนอยู่ที่ **${exnSA(bf)}**`,
        (cur ? "ทั้งสองตัวเลข" : "ตัวเลขนี้") + "เป็นเงินที่ใช้ได้จริง คือหักเงินที่ถูกกันไว้ในบัญชีออกแล้ว"];
      if (cur && Math.abs(bf) > 1) s.push(Math.abs(df) < Math.abs(bf) * 0.05 ? "เงินใช้ได้ตอนนี้**ใกล้เคียงกับต้นเดือน**"
        : `ตั้งแต่ต้นเดือน เงินใช้ได้${df > 0 ? `**เพิ่มขึ้นราว ${exnAmt(df)}**` : `!!ลดลงราว ${exnAmt(df)}!!`}`);
      if (cur && outAll > 0.5) s.push(av >= outAll ? `เงินที่มีอยู่ตอนนี้**พอจ่ายรายจ่ายตามแผนที่เหลือ ${exnAmt(outAll)} ได้ทั้งหมด** แม้ยังไม่มีเงินรับเข้ามาเพิ่ม`
        : `เงินที่มีอยู่ตอนนี้ครอบคลุมรายจ่ายตามแผนที่เหลือ ${exnAmt(outAll)} ได้ ${exnP(Math.max(0, exnShare(av, outAll)))} !!ส่วนที่เหลือต้องรอเงินรับเข้ามาเติม!!`);
      F["wf.cash"] = { lead: 1, say: s,
        script: `เริ่มจากเงินสด ต้นเดือน${mon}มีเงินใช้ได้ยกมา ${exnSA(bf)}` + (cur ? ` และ ณ วันนี้มีเงินใช้ได้ **${exnSA(av)}**` : "") };
    }

    {
      const s = [(iv.plan > 0.5 ? `รับเงินโครงการได้แล้ว ${exnP(ivPct)} ของแผน` : `รับเงินโครงการ ${exnAmt(iv.actual)} โดยไม่ได้ตั้งแผนรับไว้`) +
        (ox.plan > 0.5 ? ` และจ่ายค่าใช้จ่ายไปแล้ว ${exnP(oxPct)} ของแผน` : ` และจ่ายค่าใช้จ่าย ${exnAmt(ox.actual)} โดยไม่ได้ตั้งแผนจ่ายไว้`)];
      if (cur) s.push(`เดือนนี้ผ่านไปแล้ว ${exnP(el)}` + (iv.plan > 0 ? (ivBehind ? ` !!การรับเงินยังช้ากว่าจังหวะ!! ยังขาดจากแผนอีก ${exnAmt(Math.max(0, iv.plan - iv.actual))}` : " การรับเงิน**เป็นไปตามจังหวะ**") : ""));
      else if (iv.plan > 0) s.push(ivPct >= 95 ? "ทั้งเดือนรับเงินได้**ตามแผน**" : `ทั้งเดือน!!รับเงินได้ต่ำกว่าแผน ${exnAmt(iv.plan - iv.actual)}!!`);
      if (ox.plan > 0) s.push(oxPct > el + 10 ? "ส่วนรายจ่าย!!ใช้ไปเร็วกว่าจังหวะของเดือน!! ควรดูว่ามีรายการนอกแผนหรือไม่"
        : oxPct < el - 10 ? (cur ? "ส่วนรายจ่ายจ่ายไปช้ากว่าจังหวะ ซึ่งอาจเป็นรายการที่รอจ่ายช่วงปลายเดือน **ควรเตรียมเงินไว้ให้พอ**" : `ส่วนรายจ่ายจ่ายจริงต่ำกว่าแผน ${exnAmt(ox.plan - ox.actual)}`)
        : "ส่วนรายจ่าย**เป็นไปตามจังหวะของเดือน**");
      if (ln.plan > 0.5 && ln.actual < ln.plan - 0.5) s.push(`เงินกู้ตามแผน ${exnAmt(ln.plan)} เบิกแล้ว ${exnP(exnShare(ln.actual, ln.plan))} ยังรอเบิกอีก ${exnAmt(ln.plan - ln.actual)}`);
      F["wf.kpi"] = { lead: 1, say: s.slice(0, 5),
        script: "สำหรับแผนเทียบกับที่เกิดขึ้นจริงของเดือนนี้ " +
          (iv.plan > 0.5 ? `รับเงินโครงการตามแผน ${exnAmt(iv.plan)} รับจริงแล้ว ${exnAmt(iv.actual)} คิดเป็น **${exnP(ivPct)}**` : iv.actual > 0.5 ? `ไม่ได้ตั้งแผนรับเงินโครงการไว้ แต่รับจริง ${exnAmt(iv.actual)}` : "ยังไม่มีทั้งแผนและเงินรับจากโครงการ") +
          (ln.plan > 0.5 || ln.actual > 0.5 ? ` เงินกู้ตามแผน ${exnAmt(ln.plan)} เบิกแล้ว ${exnAmt(ln.actual)}` : "") +
          (ox.plan > 0.5 ? ` และค่าใช้จ่าย 4 หมวดตามแผน ${exnAmt(ox.plan)} จ่ายจริงแล้ว ${exnAmt(ox.actual)} คิดเป็น **${exnP(oxPct)}**` : ox.actual > 0.5 ? ` และไม่ได้ตั้งแผนค่าใช้จ่าย 4 หมวดไว้ แต่จ่ายจริง ${exnAmt(ox.actual)}` : " ส่วนค่าใช้จ่าย 4 หมวดยังไม่มีทั้งแผนและการจ่าย") };
    }

    {
      const s = [`คาดการณ์คงเหลือปลายงวด ` + (netMon < -0.5 ? `!!ติดลบ ${exnAmt(netMon)}!!` : `**${exnAmt(netMon)}**`)];
      if (netMon < -0.5) s.push(`หมายความว่า!!เงินจะไม่พอจ่ายราว ${exnAmt(netMon)}!! ทางเลือกคือ**เร่งรับเงินจากใบแจ้งหนี้ที่ถึงกำหนด** เลื่อนรายจ่ายที่เลื่อนได้ หรือเบิกวงเงินกู้เพิ่ม`);
      else {
        // กันชน = ยอดปลายงวดพอจ่ายรายจ่าย 4 หมวด (ระดับเดือนนี้ · แผนหรือจ่ายจริงที่สูงกว่า) ได้อีกนานเท่าไร
        const mCost = Math.max(+ox.plan || 0, +ox.actual || 0), covM = mCost > 0 ? netMon / mCost : null, covW = covM != null ? covM * (W.length || 4) : null;
        s.push("หมายความว่า**เงินพอจ่ายตามแผน**" + (covM == null ? "" : covM >= 2 ? ` และยังพอจ่ายรายจ่าย 4 หมวดในระดับเดือนนี้ได้อีกราว ${covM >= 10 ? Math.round(covM) : Math.round(covM * 10) / 10} เดือน`
          : ` และยังพอจ่ายรายจ่าย 4 หมวดในระดับเดือนนี้ได้อีกราว ${Math.round(covW * 10) / 10} สัปดาห์` + (covW < 2 ? " !!ถือว่ากันชนค่อนข้างบาง!!" : "")));
      }
      if (inAll > 0.5 && inAll > Math.max(0, +P.bf || 0)) s.push(`ผลนี้ขึ้นกับเงินที่คาดว่าจะรับ ${exnAmt(inAll)} ซึ่ง!!ถ้ารับไม่ได้ตามแผน ยอดปลายงวดจะลดลงเท่ากัน!!`);
      s.push(d.last ? `ตัวเลขนี้รวมประมาณการของเดือน${nextMon}แล้ว เพราะตอนนี้เป็นสัปดาห์สุดท้ายของเดือน` : `ตัวเลขนี้นับถึงสิ้นเดือน${mon}`);
      F["wf.end"] = { lead: 1, say: s,
        script: `เมื่อรวมทั้งหมด ${cur ? "เงินใช้ได้ตอนนี้" : "เงินยกมาในตาราง"} ${exnSA(P.bf)} บวกเงินที่คาดว่าจะรับ ${exnAmt(inAll)} หักรายจ่ายตามแผน ${exnAmt(outAll)} คาดว่าปลายงวดจะ${endTxt(netMon)}` };
    }

    {
      const ivc = P.iv || { cur: 0, rest: 0 }, lnc = P.loan || { cur: 0, rest: 0 };
      const s = [`เงินที่คาดว่าจะรับสัปดาห์นี้ ${exnAmt(P.inCur)} และ${restLbl} ${exnAmt(P.inRest)}`];
      if (!(+P.inCur > 0.5)) s.push("!!สัปดาห์นี้ยังไม่มีเงินรับตามแผน!! รายจ่ายของสัปดาห์นี้จึงต้องใช้เงินที่มีอยู่");
      s.push("ยอดรับในตารางนับเฉพาะส่วนที่ยังไม่เข้า เพราะเงินที่รับแล้ว**รวมอยู่ในยอดยกมาแล้ว**");
      if (d.last) s.push(`เนื่องจากเป็นสัปดาห์สุดท้ายของเดือน คอลัมน์ถัดไปจึงเป็นประมาณการของเดือน${nextMon} โดยฝั่งรับใช้ยอดเดียวกับใบแจ้งหนี้คงค้างใน War Room`);
      F["wf.planIn"] = { lead: 1, say: s,
        script: `ในตารางประมาณการรายสัปดาห์ สัปดาห์นี้คือสัปดาห์ที่ ${nw + 1} มีเงินยกมา ${exnSA(P.bf)} คาดว่าจะรับเงินโครงการ ${exnAmt(ivc.cur)}` + (lnc.cur > 0.5 ? ` และเงินกู้ ${exnAmt(lnc.cur)}` : "") +
          ` ส่วน${restLbl}คาดว่าจะรับเงินโครงการอีก ${exnAmt(ivc.rest)}` + (lnc.rest > 0.5 ? ` และเงินกู้ ${exnAmt(lnc.rest)}` : "") };
    }

    {
      const cats = [1, 2, 3, 4].map(c => ({ c, cur: +((PO[c] || {}).cur) || 0, rest: +((PO[c] || {}).rest) || 0 }));
      const curParts = cats.filter(x => x.cur > 0.5).map(x => `${EXN_OPS_CAT[x.c]} ${exnAmt(x.cur)}`);
      const big = cats.reduce((a, b) => (b.cur + b.rest) > (a.cur + a.rest) ? b : a);
      const modeTxt = d.mode === "pv" ? "รายจ่ายของสัปดาห์นี้ใช้ยอดใบสำคัญจ่ายที่ตัดไว้แล้ว" : d.mode === "apPlan" ? "รายจ่ายของสัปดาห์นี้ใช้แผนจ่ายเจ้าหนี้ที่เลือกไว้" : "รายจ่ายในตารางเป็นประมาณการส่วนที่ยังไม่ได้จ่าย";
      const s = [`รายจ่ายตามแผนสัปดาห์นี้ ${exnAmt(P.outCur)} และ${restLbl} ${exnAmt(P.outRest)}`];
      if (outAll > 0.5) s.push(`หมวดที่ใหญ่ที่สุดคือ**${EXN_OPS_CAT[big.c]}** ราว ${exnAmt(big.cur + big.rest)} หรือ ${exnP(exnShare(big.cur + big.rest, outAll))} ของรายจ่ายที่เหลือ`);
      s.push(netCur < -0.5 ? "!!ปลายสัปดาห์นี้เงินจะติดลบ!! ต้องจัดลำดับการจ่าย หรือหาเงินเข้าก่อนสิ้นสัปดาห์" : `ปลายสัปดาห์นี้**ยังมีเงินเหลือ ${exnAmt(netCur)}** ยกไปใช้ช่วงถัดไป`);
      s.push(modeTxt + (d.mode !== "remaining" && d.scope === "week" ? " โดยนับเฉพาะสัปดาห์นี้" : ""));
      F["wf.planOut"] = { lead: 1, say: s,
        script: `ด้านรายจ่าย สัปดาห์นี้ตามแผน ${exnAmt(P.outCur)}` + (curParts.length > 1 ? ` แยกเป็น${exnAnd(curParts)}` : "") + ` และ${restLbl}อีก ${exnAmt(P.outRest)} ทำให้ปลายสัปดาห์นี้คาดว่าจะ${endTxt(netCur)} และปลายงวด${endTxt(netMon)}` };
    }

    {
      const upP = upto.reduce((s, t) => s + t.planT, 0), upA = upto.reduce((s, t) => s + t.actualT, 0);
      const s = [mFut ? "เดือนนี้ยังไม่ถึง จึงยังไม่มีการจ่ายจริงให้ติดตาม" : (mPast ? "ทั้งเดือน" : "ตั้งแต่ต้นเดือนถึงสัปดาห์นี้") + ` แผนจ่าย ${exnAmt(upP)} จ่ายจริง ${exnAmt(upA)}` +
        (fut.length && futPlan > 0.5 ? ` ส่วนสัปดาห์ที่ยังมาไม่ถึงมีแผนจ่ายอีก ${exnAmt(futPlan)}` : "")];
      if (over.length) s.push(`!!สัปดาห์ที่ ${exnAnd(over.map(t => String(t.i + 1)))} จ่ายเกินแผน!!` + (topOver && topOver.b ? ` ส่วนใหญ่มาจาก${EXN_OPS_CAT[topOver.b]}ในสัปดาห์ที่ ${topOver.t.i + 1} ที่เกินแผนราว ${exnAmt(topOver.bv)}` : ""));
      if (under.length) s.push(`สัปดาห์ที่ ${exnAnd(under.map(t => String(t.i + 1)))} จ่ายต่ำกว่าแผน ซึ่งอาจเป็นรายการที่เลื่อนไปจ่ายภายหลัง **ควรดูว่ายังต้องจ่ายอยู่หรือไม่**`);
      if (unpl.length) s.push(`มีรายจ่ายที่ไม่อยู่ในแผนของ${exnAnd(unpl.map(x => EXN_OPS_CAT[x.c]))} รวมราว !!${exnAmt(unpl.reduce((a, x) => a + x.v, 0))}!!`);
      if (past.length && !over.length && !under.length) s.push("**ทุกสัปดาห์ที่ผ่านมาจ่ายใกล้เคียงกับแผน**");
      F["wf.weeks"] = { lead: 1, say: s.slice(0, 5),
        script: "ส่วนการติดตามจ่ายจริงรายสัปดาห์ " + (upto.length ? exnAnd(upto.map(t => `สัปดาห์ที่ ${t.i + 1} ` + (t.planT > 0.5 ? `แผน ${exnAmt(t.planT)} ` + (t.actualT > 0.5 ? `จ่ายจริง ${exnAmt(t.actualT)}` : "ยังไม่มีการจ่าย")
          : t.actualT > 0.5 ? `ไม่ได้ตั้งแผนไว้ แต่จ่ายจริง ${exnAmt(t.actualT)}` : "ไม่มีแผนและไม่มีการจ่าย"))) : "ยังไม่มีสัปดาห์ที่ผ่านมา") +
          (fut.length && futPlan > 0.5 ? ` ส่วนสัปดาห์ที่ยังมาไม่ถึงมีแผนจ่ายอีก ${exnAmt(futPlan)}` : "") };
    }

    {
      const g = d.grand || Z2, gp = exnShare(g.actual, g.plan), rem = Math.max(0, g.plan - g.actual);
      const s = [`จ่ายจริงสะสมทั้งเดือน **${exnAmt(g.actual)}**` + (g.plan > 0.5 ? ` หรือ ${exnP(gp)} ของแผน` : " โดยไม่ได้ตั้งแผนไว้")];
      if (g.plan > 0) {
        if (g.actual > g.plan) s.push(`!!จ่ายเกินแผนทั้งเดือนแล้วราว ${exnAmt(g.actual - g.plan)}!!`);
        else if (cur) s.push(`เทียบกับเวลาที่ผ่านไป ${exnP(el)} ของเดือน การใช้เงิน` + (gp > el + 10 ? "!!เร็วกว่าแผน!!" : gp < el - 10 ? "**ช้ากว่าแผน** ซึ่งอาจเป็นเพราะรายการไปกองอยู่ปลายเดือน !!ควรเตรียมเงินสำหรับช่วงปลายเดือนไว้!!" : "**เป็นไปตามแผน**"));
      }
      F["wf.grand"] = { lead: 1, say: s,
        script: `รวมทั้งเดือน จ่ายจริงสะสมแล้ว **${exnAmt(g.actual)}**` + (g.plan > 0.5 ? ` จากแผนทั้งเดือน ${exnAmt(g.plan)} คิดเป็น ${exnP(gp)}` + (rem > 0.5 ? ` และยังคงเหลือต้องจ่ายตามแผนอีก ${exnAmt(rem)}` : "") : " โดยเดือนนี้ไม่ได้ตั้งแผนจ่ายไว้") };
    }

    {
      const recs = [];
      if (netMon < -0.5) recs.push(`จัดหาเงินเพิ่มราว ${exnAmt(netMon)} ก่อนสิ้นงวด หรือเลื่อนรายจ่ายที่เลื่อนได้ออกไป`);
      if (netCur < -0.5) recs.push("จัดลำดับการจ่ายของสัปดาห์นี้ เพราะเงินปลายสัปดาห์จะติดลบ");
      if (ivBehind) recs.push(`เร่งติดตามเงินรับจากโครงการที่ยังขาดจากแผน ${exnAmt(iv.plan - iv.actual)} เพื่อให้เงินเข้าทันรายจ่าย`);
      if (topOver && topOver.b) recs.push(`ตรวจรายจ่ายที่เกินแผนใน${EXN_OPS_CAT[topOver.b]} ว่าเป็นรายการครั้งเดียวหรือต้องปรับแผนเดือนถัดไป`);
      if (!recs.length) recs.push("รักษาจังหวะการรับเงินตามแผน เพื่อให้ปลายงวดมีเงินเหลือตามที่คาด");
      recs.push("ทบทวนประมาณการทุกสัปดาห์ เมื่อเงินรับหรือรายจ่ายเปลี่ยนจากแผน");
      F["wf.close"] = {
        script: `สรุป Weekly Forecast เดือน${mon}` + (cur ? ` ตอนนี้มีเงินใช้ได้ ${exnSA(d.avail)}` : "") + ` คาดว่าปลายงวดจะ${endTxt(netMon)} จากตัวเลขเหล่านี้ จึงมีข้อเสนอดังนี้`,
        say: exnOpsClose(netMon < -0.5 ? "โดยสรุป !!เงินไม่พอจ่ายตามแผน ต้องจัดหาเงินเพิ่มหรือปรับแผนจ่าย!!" : netCur < -0.5 ? "โดยสรุป ทั้งงวดยังพอ แต่!!สัปดาห์นี้ต้องระวังจังหวะการจ่าย!!" : "โดยสรุป **เงินสดพอจ่ายตามแผน**",
          recs, "ขอจบส่วน Weekly Forecast ไว้เท่านี้"),
        prompts: ["เรื่องที่ขอให้ผู้บริหารพิจารณา"] };
    }
    if (!cur) {   // ดูเดือนอื่น: หน้าเว็บใช้สัปดาห์ที่เลือก (ค่าเริ่มสัปดาห์ที่ 1) แทน "สัปดาห์นี้" → เรียกตามเลขสัปดาห์
      const wkN = `สัปดาห์ที่ ${nw + 1}`;
      const fx = t => typeof t !== "string" ? t : t.replace(/สัปดาห์นี้คือสัปดาห์ที่ \d+/g, "เริ่มจาก" + wkN).replace(/ทั้งสัปดาห์นี้และ(ทั้งเดือน|เดือนถัดไป)/g, "ทั้งเดือน")
        .replace(/สัปดาห์นี้/g, wkN + " ").replace(/ {2,}/g, " ").trim();
      Object.values(F).forEach(f => { if (f.script) f.script = fx(f.script); if (Array.isArray(f.say)) f.say = f.say.map(fx); });
    }
    return F;
  }

  /* ทะเบียนหน้า: kind → route · ชื่อ · กรอบตามลำดับบนจอ · ตัวร่างคำพูด */
  const EXN_OPS = {
    wr1: { route: "warroom1", name: "War Room · รายรับ", drafts: exnWr1Drafts, defs: [
      { key: "wr1.brief", title: "สรุปภาพรวม (พูดเปิด)" },
      { key: "wr1.ytd", title: "01 รายรับสะสมประจำปี" },
      { key: "wr1.month", title: "รับแล้ว + คาดรับเพิ่ม = ประมาณการรับเดือนนี้" },
      { key: "wr1.week", title: "02 คาดรับเพิ่มรายสัปดาห์ในเดือนนี้" },
      { key: "wr1.outstanding", title: "03 ใบแจ้งหนี้คงค้าง · คาดรับเดือนถัดไป" },
      { key: "wr1.wip", title: "04 งานระหว่างก่อสร้าง" },
      { key: "wr1.close", title: "ปิดท้าย: สรุปและข้อเสนอ" },
    ] },
    wr2: { route: "warroom2", name: "War Room · รายปี", drafts: exnWr2Drafts, defs: [
      { key: "wr2.brief", title: "สรุปภาพรวม (พูดเปิด)" },
      { key: "wr2.hero", title: "มูลค่าโครงการที่คาดว่าจะได้รับทั้งหมด" },
      { key: "wr2.unsigned", title: "1.1 โครงการที่รอลงนามสัญญา" },
      { key: "wr2.signed", title: "1.2 โครงการที่ลงนามแล้ว" },
      { key: "wr2.chart", title: "ประมาณการรับเงินรายเดือน (กราฟ)" },
      { key: "wr2.table", title: "ตารางประมาณการรับเงินรายเดือน" },
      { key: "wr2.close", title: "ปิดท้าย: สรุปและข้อเสนอ" },
    ] },
    wf: { route: "cashflow", name: "Weekly Forecast", drafts: exnWfDrafts, defs: [
      { key: "wf.brief", title: "สรุปภาพรวม (พูดเปิด)" },
      { key: "wf.cash", title: "เงินสดยกมา (B/F) · ใช้ได้ปัจจุบัน" },
      { key: "wf.kpi", title: "แผนเทียบจริง: รับเงิน · เงินกู้ · ค่าใช้จ่าย" },
      { key: "wf.end", title: "คาดการณ์คงเหลือปลายงวด" },
      { key: "wf.planIn", title: "01 ประมาณการรายสัปดาห์ · เงินเข้า" },
      { key: "wf.planOut", title: "01 ประมาณการรายสัปดาห์ · เงินออกและคงเหลือ" },
      { key: "wf.weeks", title: "02 ติดตามจ่ายจริงรายสัปดาห์" },
      { key: "wf.grand", title: "จ่ายจริงสะสมทั้งเดือน" },
      { key: "wf.close", title: "ปิดท้าย: สรุปและข้อเสนอ" },
    ] },
  };
  function exnOpsByRoute(r){ return Object.keys(EXN_OPS).find(k => EXN_OPS[k].route === r) || ""; }


  /* ---------- state + โหลด/บันทึกโน้ต ----------
     ★ BIO: โน้ตอยู่ตาราง Supabase execNotes ({id,data}) — โหลดทั้งตารางครั้งเดียว (ตารางเล็ก) แล้วแบ่งตาม period
       (execNotes ∈ SHEET_TABLES ของ data_supabase.js · เขียนผ่าน upsertSheetRows = เขียนเฉพาะแถวนั้น)
       id = '<period>|<frameKey>' · data = { period, frameKey, note, updatedBy } */
  const EXN = { notes: {}, loaded: false, loading: false, err: null, typing: {}, ctx: null, scope: null, fin: {} };
  function exnState() { return EXN; }
  function exnTapGet() { try { return localStorage.getItem("bio-exn-tap") !== "0"; } catch (e) { return true; } }
  function exnTapSet(v) { try { localStorage.setItem("bio-exn-tap", v ? "1" : "0"); } catch (e) { } }

  async function exnLoad() {
    const S = exnState();
    if (S.loaded || S.loading) return;
    S.loading = true;
    try {
      if (!window.WTPData || !window.WTPData.fetchSheetRows) throw new Error("ไม่พบตัวเชื่อมข้อมูล");
      const rows = await window.WTPData.fetchSheetRows("execNotes");
      const m = {};
      (rows || []).forEach(r => { if (!r || !r.period || !r.frameKey) return; (m[r.period] = m[r.period] || {})[r.frameKey] = { note: r.note || "", updated_at: r.updatedAt || r.updated_at || null }; });
      S.notes = m; S.err = null;
    } catch (e) {
      S.err = "โหลดโน้ตไม่สำเร็จ: " + ((e && e.message) || e);
    } finally {
      S.loading = false; S.loaded = true;
    }
    exnRefreshPop();
    exnRenderFab();
    if (exnScOpen()) exnRenderScript();
  }

  const _exnTimers = {};
  /* ข้อความที่พิมพ์ค้าง (ยังบันทึกไม่เสร็จ) — กันหายตอนหน้าถูกวาดใหม่ระหว่างพิมพ์/กำลังบันทึก */
  function exnTypingKey(period, key) { return period + "|" + key; }
  function exnInput(el) {
    const key = el.getAttribute("data-key"), period = el.getAttribute("data-period");
    const S = exnState(); (S.typing = S.typing || {})[exnTypingKey(period, key)] = el.value;
    const st = document.getElementById("exnSt_" + key.replace(/\./g, "_"));
    if (st) { st.textContent = "ยังไม่บันทึก"; st.style.color = "#b45309"; }
    el.style.height = "auto"; el.style.height = Math.max(60, el.scrollHeight + 2) + "px";
    clearTimeout(_exnTimers[key]);
    _exnTimers[key] = setTimeout(() => exnSave(el), 1500);
  }
  async function exnSave(el) {
    const key = el.getAttribute("data-key"), period = el.getAttribute("data-period");
    clearTimeout(_exnTimers[key]);
    const S = exnState(); S.typing = S.typing || {};
    const text = el.value;
    const cur = (S.notes[period] || {})[key];
    if ((cur && cur.note === text) || (!cur && !text.trim())) { delete S.typing[exnTypingKey(period, key)]; return; }
    const st = document.getElementById("exnSt_" + key.replace(/\./g, "_"));
    if (st) { st.textContent = "กำลังบันทึก…"; st.style.color = "#64748b"; }
    try {
      if (!window.WTPData || !window.WTPData.upsertSheetRows) throw new Error("ไม่พบตัวเชื่อมข้อมูล");
      await window.WTPData.upsertSheetRows("execNotes", [{ id: period + "|" + key, period, frameKey: key, note: text, updatedBy: exnWho() }]);
      (S.notes[period] = S.notes[period] || {})[key] = { note: text, updated_at: new Date().toISOString() };
      if (S.typing[exnTypingKey(period, key)] === text) delete S.typing[exnTypingKey(period, key)];
      const st2 = document.getElementById("exnSt_" + key.replace(/\./g, "_"));   // ป๊อปอัพอาจถูกวาดใหม่ระหว่างรอ
      if (st2) { st2.textContent = "บันทึกแล้ว " + new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }); st2.style.color = "#047857"; }
      exnRenderFab();
      if (exnScOpen()) exnRenderScript();
    } catch (e) {
      const st2 = document.getElementById("exnSt_" + key.replace(/\./g, "_"));
      if (st2) { st2.textContent = "บันทึกไม่สำเร็จ: " + ((e && e.message) || e); st2.style.color = "#b91c1c"; }
    }
  }

  /* ---------- context ของหน้าปัจจุบัน: กรอบ + คำพูด ---------- */
  function exnContext() {
    const S = exnState(), ctx = S.ctx;
    if (!ctx) return null;
    if (ctx.kind === "exec") {
      const d = edState(), tab = d.tab || "summary";
      let drafts = null;
      try { drafts = d.data ? exnDrafts(d.data, ctx.mf) : null; } catch (e) { console.warn("exnDrafts", e); }
      return { period: ctx.period, drafts, tab,
        defs: exnFrameDefs().map(f => Object.assign({ group: exnTabLabel(f.tab) }, f)),
        scopeLbl: edScopeLabel(ctx.mf),
        noDraftMsg: `ช่วงเวลานี้ยังไม่มีข้อมูลให้ร่างคำพูด · พิมพ์โน้ตของช่วงนี้ได้` };
    }
    if (EXN_OPS[ctx.kind]) {   // War Room รายรับ / รายปี / Weekly Forecast
      const op = EXN_OPS[ctx.kind];
      let drafts = null;
      try { drafts = op.drafts(S.fin[ctx.kind] || {}); } catch (e) { console.warn("exnOpsDrafts", ctx.kind, e); }
      return { period: ctx.period, drafts,
        // ★ BIO: แสดงเฉพาะกรอบที่มีบนหน้า — War Room รายปีของ BIO ยังไม่มีตัวเลขรายเดือน จึงไม่มีกรอบกราฟ/ตาราง (wr2.chart · wr2.table)
        defs: op.defs.filter(f => !EXN.scope || exnFindFrame(f.key)).map(f => Object.assign({ group: op.name }, f)),
        scopeLbl: ctx.label || op.name,
        noDraftMsg: "ยังไม่มีข้อมูลบนหน้านี้ — ระบบจึงยังไม่ร่างคำพูดให้" };
    }
    const which = ctx.kind === "pnl" ? "pnl" : "balance", d = S.fin[which] || {};
    let drafts = null;
    try { drafts = exnFinDrafts(which, d); } catch (e) { console.warn("exnFinDrafts", e); }
    const grp = which === "pnl" ? "งบกำไรขาดทุน" : "งบแสดงฐานะการเงิน";
    return { period: ctx.period, drafts,
      defs: exnFinFrameDefs(which).map(f => Object.assign({ group: grp }, f)),
      scopeLbl: ctx.label || grp,
      noDraftMsg: which === "pnl" && d.isSample ? "หน้านี้ยังแสดงข้อมูลตัวอย่าง — ระบบจึงยังไม่ร่างคำพูดให้" : `ยังไม่มีข้อมูลงบ — อัปไฟล์งบการเงินก่อน ระบบจึงจะร่างคำพูดให้` };
  }

  /* ---------- ติดป้ายกรอบที่ไม่ได้ติดไว้ใน template (หน้างบกระแสเงินสด) ----------
     ★ POG: หน้า P&L / งบฐานะติด data-exn ไว้ใน JSX แล้ว · หน้างบกระแสเงินสดใช้ป้ายใน template ของ Benya + ที่นี่ */
  function exnTag(el, keys) {
    if (!el) return;
    const cur = (el.getAttribute("data-exn") || "").split(/\s+/).filter(Boolean);
    keys.forEach(k => { if (!cur.includes(k)) cur.push(k); });
    el.setAttribute("data-exn", cur.join(" "));
  }
  function exnBindTargets() {
    const S = exnState(), ctx = S.ctx;
    // ★ จอทีวี (โหมดแคสหน้าจอ · present_sync.js) ไม่ใช่บัญชีผู้นำเสนอ = ไม่มี ctx แต่ต้องติดป้ายกรอบเหมือนกัน
    //   (ใช้หากรอบที่ไอแพดเลื่อนถึง) — แบบ Benya exnBindTargets ที่ดูจากหน้าที่เปิดอยู่เมื่อไม่มี ctx
    const exec = ctx ? ctx.kind === "exec" : String(window.location.hash || "").replace(/^#/, "").split("?")[0] === "cashflow_present";
    const host = document.getElementById("edContent");
    const main = ctx ? S.scope : (host && host.closest(".ed-page"));
    if (!exec || !main) return;
    const tab = edState().tab || "summary";
    exnTag(main.querySelector(".page-head"), ["summary.brief"]);
    const c = main.querySelector("#edContent");
    if (c) {
      c.removeAttribute("data-exn");
      if (tab === "banks") exnTag(c, ["banks.accounts"]);
      else if (tab === "explorer") exnTag(c, ["explorer.note"]);
      else if (tab === "stmt") exnTag(c, ["stmt.trend", "stmt.close"]);
    }
  }

  /* ---------- ติดตั้ง/ถอด (★ POG: หน้าเป็น React — ปุ่ม/ป๊อปอัพวางใน <body> แล้วถอดเองตอนออกจากหน้า) ---------- */
  function exnEnsureRoot(scope) {
    const old = document.getElementById("exnRoot");
    if (!exnIsPresenter() || !scope) { if (old) old.remove(); document.body.classList.remove("exn-tap", "exn-sc-open"); return null; }
    exnInjectCss();
    exnInstallClick();
    document.body.classList.toggle("exn-tap", exnTapGet());
    if (EXN.scope && EXN.scope !== scope) EXN.scope.classList.remove("exn-scope");
    EXN.scope = scope; scope.classList.add("exn-scope");
    if (old) return old;
    const root = document.createElement("div"); root.id = "exnRoot";
    document.body.appendChild(root);
    return root;
  }
  /* โหมดแคสหน้าจอ (present_sync.js) — หน้าวาดเสร็จ: ทีวีได้ปุ่ม "📡 โหมดแคสหน้าจอ" · ไอแพดส่งตำแหน่งให้จอใหญ่ */
  function exnPsyMounted() { try { if (window.Psy && window.Psy.onMount) window.Psy.onMount(); } catch (e) { } }
  function exnPsyToggle() { if (window.Psy && window.Psy.remoteToggle) window.Psy.remoteToggle(); exnCloseMenu(); exnToggleMenu(); }
  /* หน้างบกระแสเงินสด — เรียกท้าย edRenderDashboard() · mf = ช่วงที่เลือก · year = ปีของข้อมูล (แยกโน้ต "ทั้งหมด" ต่อปี) */
  function exnMount(o) {
    o = o || {};
    if (!exnEnsureRoot(o.root)) { exnPsyMounted(); return; }
    const S = exnState(), mf = o.mf || "all";
    S.ctx = { kind: "exec", mf, period: "cf:" + (mf === "all" ? "all:" + (o.year || "") : mf) };
    exnClosePop(); exnCloseMenu();
    exnBindTargets();
    exnLoad();
    exnRenderFab();
    exnRenderScript();
    exnAfterMount();
    exnPsyMounted();   // เปลี่ยนแท็บ/ช่วงเวลา = หน้าวาดใหม่ → บอกจอใหญ่
  }
  /* หน้างบกำไรขาดทุน / งบแสดงฐานะการเงิน — เรียกจาก useEffect ของหน้า (ทุกครั้งที่ข้อมูลเปลี่ยน)
     o = { root, period, label, data:{...ค่าที่หน้าคิดแล้ว} } */
  function exnMountFin(which, o) {
    o = o || {};
    const w = which === "pnl" ? "pnl" : "balance";
    if (!exnEnsureRoot(o.root)) { exnPsyMounted(); return; }
    const S = exnState();
    S.fin[w] = o.data || {};
    const period = (w === "pnl" ? "pnl:" : "bal:") + (o.period || "none");
    const same = S.ctx && S.ctx.kind === (w === "pnl" ? "pnl" : "bal") && S.ctx.period === period;
    S.ctx = { kind: w === "pnl" ? "pnl" : "bal", period, label: o.label || "" };
    if (!same) { exnClosePop(); exnCloseMenu(); }
    else exnRefreshPop();
    exnLoad();
    exnRenderFab();
    exnRenderScript();
    exnAfterMount();
    exnPsyMounted();
  }
  /* หน้า War Room รายรับ / War Room รายปี / Weekly Forecast — เรียกจาก useEffect ของหน้า (ทุกครั้งที่ตัวเลขเปลี่ยน)
     kind = wr1 | wr2 | wf (EXN_OPS) · o = { root, period, label, data:{...ค่าที่หน้าคิดแล้ว} } */
  function exnMountPage(kind, o) {
    o = o || {};
    if (!EXN_OPS[kind]) return;
    if (!exnEnsureRoot(o.root)) { exnPsyMounted(); return; }
    const S = exnState();
    S.fin[kind] = o.data || {};
    const period = kind + ":" + (o.period || "none");
    const same = S.ctx && S.ctx.kind === kind && S.ctx.period === period;
    S.ctx = { kind, period, label: o.label || "" };
    if (!same) { exnClosePop(); exnCloseMenu(); }
    else exnRefreshPop();
    exnLoad();
    exnRenderFab();
    exnRenderScript();
    exnAfterMount();
    exnPsyMounted();
  }
  function exnUnmount(scope) {
    try { if (window.Psy && window.Psy.onUnmount) window.Psy.onUnmount(); } catch (e) { }   // ปุ่มทีวีหายเมื่อออกจาก 3 หน้างบ
    if (scope && EXN.scope && EXN.scope !== scope) return;   // หน้าอื่นเพิ่งติดตั้งทับไปแล้ว
    exnClosePop(); exnCloseMenu();
    const r = document.getElementById("exnRoot"); if (r) r.remove();
    if (EXN.scope) EXN.scope.classList.remove("exn-scope");
    EXN.scope = null; EXN.ctx = null;
    document.body.classList.remove("exn-tap", "exn-sc-open");   // แผงบทพูดหายไปกับ #exnRoot → คืนเมนูซ้ายของแอป
    // หน้าต่างลอยเปิดอยู่: ไปหน้าที่ไม่มีบทพูด → บอกในหน้าต่าง (รอสักครู่ — สลับไปอีกหน้างบ หน้าใหม่ติดตั้งทับเอง ไม่กะพริบ)
    if (exnPipWin()) setTimeout(() => { if (exnPipWin() && !document.getElementById("exnRoot") && !window._exnPipEmpty) exnRenderScript(); }, 400);
  }

  /* ═════ หน้าจอ (ยกจาก Benya exec-notes.js บรรทัด 815–1130 · แก้ ★ POG) ═════ */
  /* ---------- UI ----------
     ★ กล่องบทวิเคราะห์ = กระจกโปร่ง (backdrop-filter) · วางข้างกรอบ ไม่บังกรอบที่กำลังชี้ (exnPlace เลือกตำแหน่งที่ทับกรอบน้อยที่สุด)
     ★ คอมพิวเตอร์ (มีเมาส์): ชี้กรอบค้างไว้ = กล่องขึ้นเอง · คลิกกรอบยังทำงานเดิม (drill-down)
       ไอแพด/จอสัมผัส: แตะกรอบ = กล่องขึ้น (ดักคลิกก่อน onclick เดิมของกรอบ)
     ★ แสดงเฉพาะบทวิเคราะห์ (dr.say) + โน้ตของฉันแบบย่อ (กด ✎ เพื่อเขียน) · ไม่แสดงตัวเลขเต็ม */
  function exnInjectCss(){
    if(document.getElementById("exnCss")) return;
    const s = document.createElement("style"); s.id = "exnCss";
    s.textContent = `
    #exnFab{position:fixed;right:18px;bottom:18px;z-index:950;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:10px 16px;background:linear-gradient(135deg,rgba(124,58,237,.92),rgba(79,70,229,.92));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;font:inherit;font-weight:700;font-size:14px;box-shadow:0 10px 28px rgba(79,70,229,.35);display:flex;align-items:center;gap:8px;cursor:pointer}
    #exnFab.off{background:rgba(100,116,139,.88);box-shadow:0 8px 18px rgba(15,23,42,.2)}
    #exnMenu{position:fixed;right:18px;bottom:70px;z-index:951;width:min(340px,calc(100vw - 36px));max-height:min(70vh,560px);overflow-y:auto;background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);border:1px solid rgba(255,255,255,.8);border-radius:16px;box-shadow:0 20px 50px rgba(15,23,42,.22);padding:10px}
    #exnMenu .exn-mt{font-size:12px;color:#64748b;margin:2px 4px 8px}
    #exnMenu .exn-sw{display:flex;align-items:center;justify-content:space-between;gap:10px;background:rgba(124,58,237,.08);border-radius:11px;padding:9px 11px;margin-bottom:8px;font-size:13.5px;font-weight:600;color:#4c1d95;cursor:pointer}
    #exnMenu .exn-sw i{width:38px;height:22px;border-radius:999px;background:#cbd5e1;position:relative;flex:none;font-style:normal}
    #exnMenu .exn-sw i::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
    #exnMenu .exn-sw.on i{background:#7c3aed} #exnMenu .exn-sw.on i::after{left:19px}
    #exnMenu .exn-it{display:flex;justify-content:space-between;gap:8px;width:100%;text-align:left;border:none;background:none;font:inherit;font-size:13.5px;color:#0f172a;padding:8px 10px;border-radius:9px;cursor:pointer}
    #exnMenu .exn-it:hover{background:rgba(124,58,237,.08)} #exnMenu .exn-it small{color:#94a3b8;font-size:11.5px;white-space:nowrap}
    #exnMenu .exn-it.has b{color:#5b21b6}
    #exnPop{position:fixed;z-index:960;width:min(390px,calc(100vw - 20px));max-width:calc(100vw - 20px);-webkit-overflow-scrolling:touch;
      background:linear-gradient(160deg,rgba(255,255,255,.80),rgba(248,245,255,.70));-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);
      border:1px solid rgba(255,255,255,.85);border-radius:20px;box-shadow:0 24px 60px rgba(30,27,75,.22),0 2px 8px rgba(30,27,75,.08),inset 0 1px 0 rgba(255,255,255,.9);
      padding:12px 16px 12px;color:#0f172a;animation:exnIn .16s ease-out}
    @keyframes exnIn{from{opacity:0;transform:translateY(6px) scale(.985)}to{opacity:1;transform:none}}
    #exnPop .exn-ph{display:flex;align-items:center;gap:8px;margin-bottom:6px}
    #exnPop .exn-badge{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;letter-spacing:.2px;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5);padding:4px 10px;border-radius:999px;box-shadow:0 4px 10px rgba(79,70,229,.25);white-space:nowrap}
    #exnPop .exn-sc{font-size:11.5px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #exnPop .exn-x{margin-left:auto;border:none;background:rgba(15,23,42,.06);border-radius:999px;width:28px;height:28px;font-size:17px;line-height:1;cursor:pointer;color:#475569;flex:none}
    #exnPop .exn-f{padding:2px 0 6px}
    #exnPop .exn-f + .exn-f{border-top:1px solid rgba(124,58,237,.14);padding-top:8px;margin-top:2px}
    #exnPop .exn-tt{font-size:12.5px;font-weight:700;color:#6d28d9;margin:2px 0 4px;letter-spacing:.2px}
    #exnPop .exn-pts{list-style:none;margin:0;padding:0}
    #exnPop .exn-pts li{position:relative;padding:6px 0 6px 18px;font-size:16px;line-height:1.6}
    #exnPop .exn-pts li::before{content:"";position:absolute;left:3px;top:15px;width:7px;height:7px;border-radius:50%;background:linear-gradient(135deg,#a78bfa,#6366f1)}
    #exnPop .exn-pts li + li{border-top:1px solid rgba(148,163,184,.18)}
    #exnPop mark.exn-em{background:linear-gradient(180deg,transparent 52%,rgba(167,139,250,.42) 52%);color:#3b0764;font-weight:700;padding:0 2px;border-radius:2px}
    #exnPop mark.exn-rk{background:linear-gradient(180deg,transparent 52%,rgba(248,113,113,.34) 52%);color:#991b1b;font-weight:700;padding:0 2px;border-radius:2px}
    #exnPop .exn-mine{margin-top:4px}
    #exnPop .exn-note{font-size:14.5px;line-height:1.55;color:#1e1b4b;background:rgba(250,204,21,.16);border-left:3px solid #f59e0b;border-radius:8px;padding:6px 10px;margin:4px 0;white-space:pre-wrap}
    #exnPop .exn-nb{border:none;background:none;color:#6d28d9;font:inherit;font-size:13px;font-weight:600;padding:4px 2px;cursor:pointer}
    #exnPop .exn-st{font-size:11.5px;margin-left:8px}
    #exnPop textarea{width:100%;min-height:60px;border:1px solid rgba(167,139,250,.6);border-radius:10px;padding:8px 10px;font:inherit;font-size:16px;line-height:1.5;resize:vertical;margin-top:4px;background:rgba(255,255,255,.75);box-sizing:border-box}
    #exnPop textarea:focus{outline:2px solid #a78bfa;border-color:#a78bfa}
    #exnPop .exn-msg{font-size:13px;color:#64748b;background:rgba(241,245,249,.7);border-radius:9px;padding:8px 10px;margin:6px 0}
    .exn-err{font-size:13px;color:#b91c1c;background:#fef2f2;border-radius:9px;padding:8px 10px;margin:6px 0}
    body.exn-tap .exn-scope [data-exn]{cursor:pointer}
    .exn-hl{outline:2px solid rgba(124,58,237,.7)!important;outline-offset:4px;border-radius:14px;box-shadow:0 0 0 7px rgba(124,58,237,.10)!important;transition:box-shadow .15s}
    #exnScript .exn-badge{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;letter-spacing:.2px;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5);padding:4px 10px;border-radius:999px;box-shadow:0 4px 10px rgba(79,70,229,.25);white-space:nowrap}
    #exnScript .exn-sc{font-size:11.5px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
    #exnScript .exn-x{margin-left:auto;border:none;background:rgba(15,23,42,.06);border-radius:999px;width:28px;height:28px;font-size:17px;line-height:1;cursor:pointer;color:#475569;flex:none}
    #exnScript .exn-pts{list-style:none;margin:0;padding:0}
    #exnScript .exn-pts li{position:relative;padding:5px 0 5px 16px;font-size:15px;line-height:1.6}
    #exnScript .exn-pts li::before{content:"";position:absolute;left:3px;top:14px;width:7px;height:7px;border-radius:50%;background:linear-gradient(135deg,#a78bfa,#6366f1)}
    #exnScript .exn-pts li + li{border-top:1px solid rgba(148,163,184,.18)}
    #exnScript mark.exn-em{background:linear-gradient(180deg,transparent 52%,rgba(167,139,250,.42) 52%);color:#3b0764;font-weight:700;padding:0 2px;border-radius:2px}
    #exnScript mark.exn-rk{background:linear-gradient(180deg,transparent 52%,rgba(248,113,113,.34) 52%);color:#991b1b;font-weight:700;padding:0 2px;border-radius:2px}
    #exnScript .exn-note{font-size:14.5px;line-height:1.55;color:#1e1b4b;background:rgba(250,204,21,.16);border-left:3px solid #f59e0b;border-radius:8px;padding:6px 10px;margin:4px 0;white-space:pre-wrap}
    #exnScript .exn-nb{border:none;background:none;color:#6d28d9;font:inherit;font-size:13px;font-weight:600;padding:4px 2px;cursor:pointer}
    #exnScript .exn-msg{font-size:13px;color:#64748b;background:rgba(241,245,249,.7);border-radius:9px;padding:8px 10px;margin:6px 0}
    :root{--exn-scw:min(420px,36vw)}   /* ★ 380→420 (Benya 2026-11-26): แผงกว้างเท่ากันทุกแบบ สลับแบบแล้วหน้าไม่กระตุก ปุ่ม 3 อันไม่ตกบรรทัด */
    body.exn-sc-open .app,body.exn-sc-open .app.sb-collapsed{grid-template-columns:1fr!important}
    body.exn-sc-open .sb,body.exn-sc-open .sb-scrim{display:none!important}
    body.exn-sc-open .main{padding-left:var(--exn-scw)}
    #exnScript{position:fixed;left:0;top:0;bottom:0;width:var(--exn-scw);z-index:940;display:flex;flex-direction:column;
      background:linear-gradient(165deg,rgba(255,255,255,.88),rgba(245,243,255,.82));-webkit-backdrop-filter:blur(20px) saturate(170%);backdrop-filter:blur(20px) saturate(170%);
      border-right:1px solid rgba(124,58,237,.18);box-shadow:8px 0 30px rgba(30,27,75,.10);color:#0f172a;animation:exnIn .16s ease-out}
    #exnScript .exn-shd{display:flex;align-items:center;gap:8px;padding:14px 14px 8px}
    #exnScript .exn-sbar{display:flex;align-items:center;gap:10px;padding:0 14px 10px;font-size:12px;color:#64748b;border-bottom:1px solid rgba(124,58,237,.12)}
    #exnScript .exn-one{display:inline-flex;align-items:center;gap:5px;font-weight:600;color:#5b21b6;cursor:pointer;white-space:nowrap;background:rgba(124,58,237,.08);border-radius:999px;padding:4px 10px}
    #exnScript .exn-one input{margin:0;accent-color:#7c3aed}
    #exnScript .exn-sl{flex:1;overflow-y:auto;padding:6px 12px 90px;position:relative;-webkit-overflow-scrolling:touch}
    #exnScript .exn-sg{font-size:11.5px;font-weight:700;color:#94a3b8;letter-spacing:.3px;margin:14px 6px 6px}
    #exnScript .exn-sg.cur{color:#6d28d9}
    #exnScript .exn-ss{border-radius:14px;padding:8px 10px;margin:0 0 6px;border:1px solid transparent;transition:background .15s,border-color .15s,box-shadow .15s}
    #exnScript .exn-ss.act{background:rgba(255,255,255,.95);border-color:rgba(124,58,237,.38);box-shadow:0 6px 18px rgba(124,58,237,.13)}
    #exnScript .exn-ss.oth{opacity:.6}
    #exnScript .exn-sh{display:flex;align-items:center;gap:8px;cursor:pointer}
    #exnScript .exn-sn{flex:none;width:24px;height:24px;border-radius:999px;background:#ede9fe;color:#6d28d9;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
    #exnScript .exn-ss.act .exn-sn{background:linear-gradient(135deg,#7c3aed,#4f46e5);color:#fff}
    #exnScript .exn-sttl{font-weight:700;font-size:14.5px;color:#1e1b4b;flex:1;min-width:0}
    #exnScript .exn-sh small{color:#7c3aed;font-size:11.5px;white-space:nowrap}
    #exnScript .exn-sb{padding:2px 0 2px 32px}
    #exnScript .exn-psy{font-size:11.5px;font-weight:700;border-radius:999px;padding:3px 9px;white-space:nowrap;flex:none}
    #exnScript .exn-psy.ok{color:#047857;background:#d1fae5}#exnScript .exn-psy.bad{color:#b91c1c;background:#fee2e2}
    #exnScript .exn-psy.idle{color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5);box-shadow:0 4px 10px rgba(79,70,229,.25)}
    #exnScript .exn-mode{display:flex;gap:4px;margin:0 12px 8px;padding:3px;background:rgba(15,23,42,.05);border-radius:12px}
    #exnScript .exn-mode button{flex:1 1 0;min-width:0;border:none;background:none;border-radius:9px;padding:6px 4px;font:inherit;font-size:12px;font-weight:700;line-height:1.3;color:#475569;cursor:pointer;white-space:normal;text-align:center}
    #exnScript .exn-mode button.on{background:#fff;color:#4c1d95;box-shadow:0 2px 6px rgba(15,23,42,.12)}
    #exnScript .exn-lbl{display:inline-flex;align-items:center;font-size:11.5px;font-weight:800;letter-spacing:.3px;padding:2px 10px;border-radius:999px;margin:0 0 4px}
    #exnScript .exn-lbl.scr{color:#fff;background:#0284c7}
    #exnScript .exn-lbl.ana{color:#fff;background:#7c3aed}
    #exnScript .exn-scr{background:linear-gradient(180deg,rgba(14,165,233,.12),rgba(14,165,233,.05));border:1px solid rgba(14,165,233,.3);border-left:5px solid #0284c7;border-radius:12px;padding:8px 12px 10px;margin:6px 0 8px}
    #exnScript .exn-scr-t{font-size:17.5px;line-height:1.8;color:#0c4a6e}
    #exnScript .exn-scr mark.exn-em{background:linear-gradient(180deg,transparent 58%,rgba(56,189,248,.45) 58%);color:#075985;font-weight:800;padding:0 1px}
    #exnScript .exn-ana{background:rgba(124,58,237,.06);border:1px solid rgba(124,58,237,.22);border-left:5px solid #7c3aed;border-radius:12px;padding:7px 12px 4px;margin:0 0 6px}
    #exnScript .exn-nav{display:flex;gap:8px;padding:10px 12px 12px;border-top:1px solid rgba(124,58,237,.14);background:rgba(255,255,255,.7)}
    #exnScript .exn-nav button{border:none;border-radius:14px;font:inherit;cursor:pointer;padding:12px 12px;line-height:1.25;text-align:left}
    #exnScript .exn-nav .pv{flex:none;width:74px;background:#ede9fe;color:#5b21b6;font-weight:700;font-size:15px;text-align:center}
    #exnScript .exn-nav .nx{flex:1;min-width:0;background:linear-gradient(135deg,#7c3aed,#4f46e5);color:#fff;box-shadow:0 8px 18px rgba(79,70,229,.28)}
    #exnScript .exn-nav .nx b{display:block;font-size:16px}#exnScript .exn-nav .nx small{display:block;font-size:12px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #exnScript .exn-nav button:disabled{opacity:.35;cursor:default}
    #exnScript .exn-pipb{flex:none;border:1px solid rgba(124,58,237,.3);background:#fff;color:#5b21b6;border-radius:999px;padding:4px 10px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
    #exnScript .exn-pipb:hover{background:#f5f3ff}
    #exnScript .exn-shd .exn-pipb{margin-left:auto} #exnScript .exn-pipb + .exn-x{margin-left:0}
    body.exn-pip #exnFab,body.exn-pip #exnMenu,body.exn-pip #exnPop,body.exn-pip #psyMe,body.exn-pip #psyMeMenu,body.exn-pip #psyPill{display:none!important}
    #exnLaser{position:fixed;left:0;top:0;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:rgba(239,68,68,.92);box-shadow:0 0 0 4px rgba(239,68,68,.25),0 0 14px rgba(239,68,68,.6);pointer-events:none;z-index:2147483000;opacity:0;transition:opacity .25s}
    #exnLaser.on{opacity:1}
    .exn-ripple{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid rgba(239,68,68,.85);pointer-events:none;z-index:2147483000;animation:exnRip .9s ease-out forwards}
    @keyframes exnRip{from{transform:scale(.3);opacity:1}to{transform:scale(1.6);opacity:0}}
    @media print{#exnFab,#exnMenu,#exnPop,#exnScript,#exnLaser,.exn-ripple{display:none!important} body.exn-sc-open .main{padding-left:0}}`;
    document.head.appendChild(s);
  }
  function exnHoverDev(){ try{ return window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches; }catch(e){ return false; } }

  function exnRenderFab(){
    const root = document.getElementById("exnRoot");
    if(!root || !exnIsPresenter()) return;
    let fab = document.getElementById("exnFab");
    if(!fab){ fab = document.createElement("button"); fab.id = "exnFab"; fab.type = "button"; fab.onclick = exnToggleMenu; root.appendChild(fab); }
    const S = exnState(), ctx = S.ctx, on = exnTapGet();
    const notes = ctx ? (S.notes[ctx.period] || {}) : {};
    const n = Object.values(notes).filter(x => x.note && x.note.trim()).length;
    fab.className = on ? "" : "off";
    // แคสหน้าจอ (present_sync.js): สถานะอยู่ที่ปุ่ม 📡 เหนือปุ่มนี้ / ป้ายในแผงบทพูด (หลายเครื่องผู้นำเสนอ = เครื่องนี้อาจไม่ได้ถือจอ)
    const P = window.Psy, cast = !!(P && P.remoteOn && P.remoteOn()), cs = cast && P.status ? P.status() : null;
    const castBad = !!(cs && cs.ok === false);
    fab.title = "บทวิเคราะห์ผู้นำเสนอ (เห็นเฉพาะบัญชีนี้)" + (cast ? (castBad ? "\nแคสหน้าจอไม่สำเร็จ: " + (cs.msg || "") : "\nกำลังแคสหน้าจอ — จอที่เปิด \"โหมดแคสหน้าจอ\" แสดงตามหน้าจอนี้") : "");
    const sc = exnScGet();
    fab.textContent = "✦ " + (on ? (exnHoverDev() ? "ชี้" : "แตะ") + (sc ? "กรอบ = ไปที่บทพูดในแผงซ้าย" : "กรอบเพื่อดูบทวิเคราะห์") : "บทวิเคราะห์ (ปิดอยู่)") + (n ? " · โน้ต " + n : "");
  }
  function exnCloseMenu(){ const m = document.getElementById("exnMenu"); if(m) m.remove(); }
  function exnToggleMenu(){
    if(document.getElementById("exnMenu")){ exnCloseMenu(); return; }
    exnClosePop();
    const root = document.getElementById("exnRoot"); if(!root) return;
    const C = exnContext(); if(!C) return;
    const S = exnState(), notes = S.notes[C.period] || {}, on = exnTapGet();
    const esc2 = s => (typeof esc === "function" ? esc(s) : String(s));
    const defs = C.tab ? C.defs.filter(f => f.tab === C.tab).concat(C.defs.filter(f => f.tab !== C.tab)) : C.defs;
    const m = document.createElement("div"); m.id = "exnMenu";
    const P = window.Psy, cast = !!(P && P.remoteOn && P.remoteOn()), cs = cast && P.status ? P.status() : null;
    m.innerHTML = `<div class="exn-mt">${esc2(C.scopeLbl)} · เห็นเฉพาะบัญชีนี้</div>
      <div class="exn-sw ${exnScGet() ? "on" : ""}" onclick="Exn.exnScriptToggle()"><span>บทพูดทั้งหน้า (แผงด้านซ้าย)</span><i></i></div>
      ${exnPipOk() ? `<button type="button" class="exn-it" onclick="Exn.exnPipOpen()"><b>⧉ แยกบทพูดเป็นหน้าต่างลอย</b><small>สำหรับแชร์แท็บใน Google Meet · ผู้ฟังไม่เห็นบทพูด</small></button>` : ""}
      ${P ?`<div class="exn-sw ${cast ? "on" : ""}" onclick="Exn.exnPsyToggle()"><span>📡 แคสหน้าจอไปจอใหญ่ (จอที่เปิด "โหมดแคสหน้าจอ" แสดงตาม)</span><i></i></div>` : ""}
      ${cs && cs.ok === false ? `<div class="exn-err">แคสหน้าจอไม่สำเร็จ: ${esc2(cs.msg || "")}</div>` : ""}
      <div class="exn-sw ${on ? "on" : ""}" onclick="Exn.exnSetTap(${on ? "false" : "true"})"><span>${exnHoverDev() ? "ชี้" : "แตะ"}กรอบเพื่อดูบทวิเคราะห์</span><i></i></div>
      ${S.err ? `<div class="exn-err">${esc2(S.err)}</div>` : ""}
      ${defs.map(f => `<button type="button" class="exn-it ${notes[f.key] && notes[f.key].note && notes[f.key].note.trim() ? "has" : ""}" onclick="Exn.exnOpenFromMenu('${f.key}')"><b>${esc2(f.title)}</b><small>${esc2(f.group || "")}</small></button>`).join("")}`;
    root.appendChild(m);
  }
  function exnSetTap(v){ exnTapSet(!!v); document.body.classList.toggle("exn-tap", !!v); exnRenderFab(); exnCloseMenu(); exnToggleMenu(); }
  function exnOpenFromMenu(key){
    exnCloseMenu();
    if(exnScOpen()) return exnScriptGo(key);   // แผงบทพูดเปิดอยู่ → ไปที่กรอบ + บทพูดในแผง
    const S0 = exnState(), def = exnFrameDefs().find(f => f.key === key);
    if(S0.ctx && S0.ctx.kind === "exec" && def && def.tab && (edState().tab || "summary") !== def.tab){
      edSetTab(def.tab);
      setTimeout(() => exnOpenFromMenu(key), 500);
      return;
    }
    exnBindTargets();
    const el = (EXN.scope ? EXN.scope.querySelector(`[data-exn~="${key}"]`) : null);
    if(el){
      el.scrollIntoView({ block:"center", behavior:"smooth" });
      setTimeout(() => { const r = el.getBoundingClientRect(); exnOpenPop([key], r.left + Math.min(r.width, 500) / 2, r.top + Math.min(r.height, 200) / 2, el, { pin:true }); }, 380);
    } else {
      exnOpenPop([key], window.innerWidth / 2, window.innerHeight * 0.3, null, { pin:true });
    }
  }

  function exnClosePop(){
    const p = document.getElementById("exnPop");
    if(p){
      p.querySelectorAll("textarea[data-key]").forEach(t => { if(exnState().typing[exnTypingKey(t.getAttribute("data-period"), t.getAttribute("data-key"))] != null) exnSave(t); });
      p.remove();
    }
    document.querySelectorAll(".exn-hl").forEach(el => el.classList.remove("exn-hl"));
    window._exnPopKeys = null; window._exnPin = false; window._exnEdit = {}; window._exnHoverEl = null;
    exnPsyPush();   // แคสหน้าจอ: ทีวีเอาขอบไฮไลต์ของกล่องที่ปิดออก
  }
  function exnPopHtml(keys){
    const C = exnContext(); if(!C) return "";
    const S = exnState(), notes = S.notes[C.period] || {}, typing = S.typing || {}, edit = window._exnEdit || {};
    const esc2 = s => (typeof esc === "function" ? esc(s) : String(s));
    const defs = keys.map(k => C.defs.find(f => f.key === k)).filter(Boolean);
    const body = defs.map(f => {
      const dr = C.drafts ? C.drafts[f.key] : null;
      const pts = dr && dr.say ? (Array.isArray(dr.say) ? dr.say : [dr.say]).filter(Boolean) : [];
      const tk = exnTypingKey(C.period, f.key);
      const saved = (notes[f.key] && notes[f.key].note) || "";
      const open = typing[tk] != null || edit[tk];
      const val = typing[tk] != null ? typing[tk] : saved;
      const ph = dr && dr.prompts && dr.prompts.length ? dr.prompts.join(" · ") : "พิมพ์สิ่งที่อยากพูดเพิ่มในกรอบนี้";
      const sid = "exnSt_" + f.key.replace(/\./g,"_");
      return `<div class="exn-f">
        <div class="exn-tt">${esc2(f.title)}</div>
        ${pts.length ? `<ul class="exn-pts">${pts.map(s => `<li>${exnFmtSay(s)}</li>`).join("")}</ul>` : `<div class="exn-msg">${C.drafts ? "กรอบนี้ไม่มีบทวิเคราะห์สำหรับช่วงที่เลือก" : C.noDraftMsg}</div>`}
        <div class="exn-mine">
          ${saved.trim() && !open ? `<div class="exn-note">${esc2(saved)}</div>` : ""}
          ${open
            ? `<textarea data-key="${f.key}" data-period="${esc2(C.period)}" placeholder="${esc2(ph)}" oninput="Exn.exnInput(this)" onblur="Exn.exnSave(this)">${esc2(val)}</textarea><span id="${sid}" class="exn-st" style="color:${typing[tk] != null ? "#b45309" : "#047857"}">${typing[tk] != null ? "ยังไม่บันทึก" : (saved ? "บันทึกแล้ว" : "")}</span>`
            : `<button type="button" class="exn-nb" onclick="Exn.exnEditNote('${f.key}')">✎ ${saved.trim() ? "แก้โน้ตของฉัน" : "เพิ่มโน้ตของฉัน"}</button>`}
        </div>
      </div>`;
    }).join("");
    return `<div class="exn-ph"><span class="exn-badge">✦ บทวิเคราะห์</span><span class="exn-sc">${esc2(C.scopeLbl)}</span><button type="button" class="exn-x" onclick="Exn.exnClosePop()" title="ปิด">×</button></div>
      ${S.err ? `<div class="exn-err">${esc2(S.err)}</div>` : ""}${body}`;
  }
  function exnAutosize(p){ p.querySelectorAll("textarea[data-key]").forEach(t => { t.style.height = "auto"; t.style.height = Math.max(60, t.scrollHeight + 2) + "px"; }); }
  function exnEditNote(key){
    const C = exnContext(); if(!C) return;
    (window._exnEdit = window._exnEdit || {})[exnTypingKey(C.period, key)] = true;
    window._exnPin = true;
    const p = document.getElementById("exnPop"), k = window._exnPopKeys;
    if(!p || !k) return;
    p.innerHTML = exnPopHtml(k.keys); exnAutosize(p);
    exnPlace(p, k.el, k.x, k.y);
    const t = p.querySelector(`textarea[data-key="${key}"]`); if(t) t.focus();
  }
  /* วางกล่องข้างกรอบ: เลือกตำแหน่งที่ทับกรอบน้อยที่สุด · ไม่ทับจุดที่ชี้ · ใกล้จุดที่ชี้ที่สุด
     ★ (2026-11-26 ยกจาก Benya — ผู้ใช้ขอ "แก้ไขกรอบข้อความ…เหมือนเบญญา") ไม่มีแถบเลื่อนในกล่อง (อ่านลำบาก)
       บทวิเคราะห์ยาว = ขยายกล่องให้กว้างขึ้นจนข้อความพอดี: ลองกว้างทีละขั้น 390 → 470 → 560 → 660 → 780 → 900
       ขั้นแรกที่วางข้าง/เหนือ/ใต้กรอบได้โดยไม่ทับกรอบ = ใช้ · ไม่มีขั้นไหนวางได้ = ขั้นที่แคบที่สุดที่ทั้งกล่องอยู่ในจอ
       แล้ววางให้ทับกรอบน้อยสุด (ทับกรอบได้ ดีกว่าต้องเลื่อนอ่าน) · ยาวเกินจอแม้กว้างสุด = เลื่อนในกล่อง (กรณีสุดท้ายเท่านั้น) */
  function exnPlace(p, el, x, y){
    const vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
    const g = 14, pad = 10, fitH = vh - pad * 2;
    // ★ แผงบทพูดทั้งหน้าเปิดอยู่ = พื้นที่ซ้ายเป็นของแผง → วางกล่องเฉพาะฝั่งเนื้อหา (ไม่บังบทพูดที่กำลังอ่าน)
    const scEl = document.getElementById("exnScript"), x0 = scEl ? Math.max(0, scEl.getBoundingClientRect().right) : 0, lp = x0 + pad;
    p.style.maxHeight = "none"; p.style.overflowY = "visible";
    const maxW = vw - lp - pad;
    const widths = [390, 470, 560, 660, 780, 900].filter(v => v < maxW);
    if(!widths.length || widths[widths.length - 1] < Math.min(maxW, 900)) widths.push(Math.min(maxW, 900));
    const r = el ? el.getBoundingClientRect() : null;
    const vr = r ? { l: Math.max(x0, r.left), t: Math.max(0, r.top), r: Math.min(vw, r.right), b: Math.min(vh, r.bottom) } : null;
    const put = (L, T) => { p.style.left = Math.round(L) + "px"; p.style.top = Math.round(T) + "px"; };
    const sizeAt = w => { p.style.width = w + "px"; return { w: p.offsetWidth, h: p.offsetHeight }; };
    // 1) วางโดยไม่ทับกรอบ: ข้างขวา → ข้างซ้าย → ใต้/เหนือกรอบ (ฝั่งที่ว่างกว่าก่อน)
    if(vr){
      const right = vw - pad - (vr.r + g), left = (vr.l - g) - lp, below = vh - pad - (vr.b + g), above = (vr.t - g) - pad;
      for(const w0 of widths){
        const { w, h } = sizeAt(w0);
        const cy = v => Math.min(Math.max(pad, v), vh - h - pad), cx = v => Math.min(Math.max(lp, v), vw - w - pad);
        if(h <= fitH && right >= w) return put(vr.r + g, cy(y - h / 2));
        if(h <= fitH && left >= w) return put(vr.l - g - w, cy(y - h / 2));
        const order = below >= above ? [["b", below], ["a", above]] : [["a", above], ["b", below]];
        for(const [side, space] of order){
          if(h <= space) return put(cx(x - w / 2), side === "b" ? vr.b + g : vr.t - g - h);
        }
      }
    }
    // 2) วางไม่ทับไม่ได้ → ขั้นที่แคบที่สุดที่อยู่ในจอทั้งกล่อง แล้วเลือกตำแหน่งที่ทับกรอบน้อยสุด
    let sz = null;
    for(const w0 of widths){ sz = sizeAt(w0); if(sz.h <= fitH) break; }
    let { w, h } = sz;
    if(h > fitH){ p.style.maxHeight = fitH + "px"; p.style.overflowY = "auto"; h = p.offsetHeight; }   // ยาวเกินจอแม้กว้างสุด
    const cx = v => Math.min(Math.max(lp, v), vw - w - pad), cy = v => Math.min(Math.max(pad, v), vh - h - pad);
    const cands = [];
    if(r){
      cands.push([r.right + g, y - h / 2], [r.left - g - w, y - h / 2], [x - w / 2, r.bottom + g], [x - w / 2, r.top - g - h]);
      cands.push([r.right + g, r.top], [r.left - g - w, r.top]);
    }
    cands.push([x + 24, y + 24], [x - w - 24, y + 24], [x + 24, y - h - 24], [x - w - 24, y - h - 24]);
    cands.push([vw - w - pad, pad], [lp, pad], [vw - w - pad, vh - h - pad], [lp, vh - h - pad]);
    let best = null;
    for(const [l0, t0] of cands){
      const L = cx(l0), T = cy(t0);
      let ov = 0;
      if(vr){ const ox = Math.max(0, Math.min(L + w, vr.r) - Math.max(L, vr.l)), oy = Math.max(0, Math.min(T + h, vr.b) - Math.max(T, vr.t)); ov = ox * oy; }
      const onPtr = (x >= L - 20 && x <= L + w + 20 && y >= T - 20 && y <= T + h + 20) ? 1e9 : 0;
      const score = ov * 4 + onPtr + Math.hypot(L + w / 2 - x, T + h / 2 - y);
      if(!best || score < best.s) best = { s: score, L, T };
    }
    put(best.L, best.T);
  }
  function exnOpenPop(keys, x, y, frameEl, opt){
    const C = exnContext(); if(!C) return false;
    keys = keys.filter(k => C.defs.some(f => f.key === k));
    if(!keys.length) return false;
    exnClosePop(); exnCloseMenu();
    const root = document.getElementById("exnRoot"); if(!root) return false;
    const p = document.createElement("div"); p.id = "exnPop";
    p.innerHTML = exnPopHtml(keys);
    p.style.visibility = "hidden"; p.style.left = "0px"; p.style.top = "0px";
    root.appendChild(p);
    exnAutosize(p);
    exnPlace(p, frameEl, x, y);
    p.style.visibility = "";
    if(frameEl) frameEl.classList.add("exn-hl");
    window._exnPopKeys = { keys, x, y, el: frameEl, top: frameEl ? frameEl.getBoundingClientRect().top : 0 };
    window._exnPin = !!(opt && opt.pin);
    if (window.Psy && window.Psy.push) window.Psy.push();   // แคสหน้าจอ: ส่งตำแหน่งปัจจุบัน (กรอบที่เปิดกล่องได้ก่อน)
    window._exnHoverEl = (opt && opt.hover) ? frameEl : null;
    return true;
  }
  /* วาดเนื้อหาป๊อปอัพใหม่ (เช่น หลังโหลดโน้ตเสร็จ) โดยไม่ย้ายตำแหน่ง */
  function exnRefreshPop(){
    const p = document.getElementById("exnPop"), k = window._exnPopKeys;
    if(!p || !k) return;
    if(p.contains(document.activeElement)) return;   // กำลังพิมพ์อยู่ — ไม่วาดทับ
    p.innerHTML = exnPopHtml(k.keys); exnAutosize(p);
    const b = p.getBoundingClientRect();
    if(b.bottom > window.innerHeight - 4 || b.top < 4) exnPlace(p, k.el, k.x, k.y);   // ยาวขึ้นจนล้นจอ → วางใหม่
  }

  /* ---------- แผงบทพูดทั้งหน้า (ด้านซ้าย) — ยกจาก Benya (2026-11-26) ----------
     เปิดจากเมนู ✦ ("บทพูดทั้งหน้า") · แสดงบทพูดทุกกรอบของหน้าเรียงตามลำดับบนจอ อ่านต่อกันได้ทั้งหน้า
     ★ ตอนเปิดแผงอยู่ ชี้/แตะกรอบบนจอ = เลื่อนแผงไปที่บทพูดของกรอบนั้น (ไม่เด้งกล่องซ้ำ)
     ★ คลิกหัวข้อในแผง = เลื่อนหน้าไปที่กรอบนั้น (กรอบอยู่แท็บอื่น = สลับแท็บให้)
     ★ "ทีละเรื่อง" = กางเฉพาะเรื่องที่เลือก เรื่องอื่นเหลือแค่หัวข้อ
     ★ body.exn-sc-open = ซ่อนเมนูซ้ายของแอป (.sb) แล้วเลื่อนเนื้อหา (.main) ไปทางขวา · ถอดตอนออกจากหน้า (exnUnmount)
     ★ ปุ่ม ‹ ก่อน / ถัดไป › ท้ายแผง = ไปกรอบถัดไปตามลำดับการประชุม ข้ามหน้าให้เอง (EXN_DECK_PAGES) */
  function exnScGet(){ try{ return localStorage.getItem("bio-exn-script") === "1"; }catch(e){ return false; } }
  function exnScSet(v){ try{ localStorage.setItem("bio-exn-script", v ? "1" : "0"); }catch(e){} }
  function exnOneGet(){ try{ return localStorage.getItem("bio-exn-one") === "1"; }catch(e){ return false; } }
  function exnOneSet(v){ try{ localStorage.setItem("bio-exn-one", v ? "1" : "0"); }catch(e){} }
  /* ★ แยกบทพูดเป็นหน้าต่างลอย (ยก Benya 2026-11-26 · ผู้ใช้: "ข้อมูลนำเสนอเป็นเหมือนแท็บแยกออกมาแทน ทำให้ทั้ง 3 บ.")
       นำเสนอผ่าน Google Meet จากโน้ตบุ๊คเครื่องเดียว: Document Picture-in-Picture (Chrome/Edge บนคอม 116+) = หน้าต่างเล็กลอยบนสุด อยู่นอกแท็บ
       → แชร์ "แท็บ" ใน Meet แล้วผู้ฟัง (ใน Meet + ทีวีที่เข้าห้อง Meet) ไม่เห็นบทพูด · บัญชีผู้นำเสนอบัญชีเดียว ไม่ต้องใช้โหมดแคส (โหมดแคสยังอยู่ เหมือน Benya)
       · แผงวาดลง pip.document แทน (exnScDoc) · onclick ในหน้าต่างลอยรันใน window ของมันเอง → exnPipBind ส่ง window.Exn / window.Psy ไปให้
       · หน้าเว็บที่แชร์ (body.exn-pip): ซ่อนปุ่ม ✦ / กล่องบทวิเคราะห์ / ปุ่มแคส · กรอบไฮไลต์ยังโชว์ (ให้ผู้ฟังเห็นว่ากำลังพูดกรอบไหน)
         + จุดแดงตามเมาส์ + วงกระเพื่อมตอนคลิก (แชร์แบบแท็บไม่ติดเมาส์)
       · ปิดหน้าต่างลอย (× ของหน้าต่าง / "⤺ กลับเข้าหน้าเว็บ") = แผงกลับเข้าหน้าเว็บ
       · ไปหน้าที่ไม่มีบทพูด = หน้าต่างลอยยังเปิดอยู่ บอกว่าหน้านี้ไม่มีบทพูด แล้วขึ้นบทพูดเองเมื่อกลับมา 3 หน้างบ */
  function exnPipOk(){ return "documentPictureInPicture" in window; }
  function exnPipWin(){ const w = window._exnPip; return w && !w.closed ? w : null; }
  function exnScDoc(){ const w = exnPipWin(); return w ? w.document : document; }
  function exnScOpen(){ return !!exnScDoc().getElementById("exnScript"); }
  function exnPipBind(w){ try{ w.Exn = window.Exn; if(window.Psy) w.Psy = window.Psy; }catch(e){} }
  const EXN_PIP_CSS = `
    html,body{margin:0;height:100%;overflow:hidden;background:linear-gradient(165deg,#ffffff,#f5f3ff)}
    body.exn-pipbody #exnScript{position:static;inset:auto;width:auto;height:100vh;box-shadow:none;border-right:none;animation:none;background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}
    body.exn-pipbody #exnScript .exn-nb,body.exn-pipbody #exnScript .exn-psy{display:none}`;
  async function exnPipOpen(){
    if(!exnPipOk()){ alert("เบราว์เซอร์นี้แยกบทพูดเป็นหน้าต่างลอยไม่ได้\nใช้ Chrome หรือ Edge บนคอมพิวเตอร์ (ไอแพด/มือถือใช้ไม่ได้)"); return; }
    const cur = exnPipWin(); if(cur){ try{ cur.focus(); }catch(e){} return; }
    let w;
    try{ w = await window.documentPictureInPicture.requestWindow({ width: 480, height: Math.max(420, Math.min(860, (screen.availHeight || 900) - 80)) }); }
    catch(e){ alert("เปิดหน้าต่างลอยไม่สำเร็จ: " + (e && e.message || e)); return; }
    const d = w.document;
    d.title = "บทพูด · " + (document.title || "");
    document.querySelectorAll('style, link[rel="stylesheet"]').forEach(n => { const c = n.cloneNode(true); if(n.href) c.href = n.href; d.head.appendChild(c); });   // href เต็ม — หน้าต่างลอยเป็น about:blank
    const st = d.createElement("style"); st.textContent = EXN_PIP_CSS; d.head.appendChild(st);
    d.body.classList.add("exn-pipbody");
    exnPipBind(w);
    window._exnPip = w; window._exnPipEmpty = false;
    w.addEventListener("pagehide", () => {
      if(window._exnPip === w) window._exnPip = null;
      document.body.classList.remove("exn-pip"); exnLaserOff();
      exnRenderScript(); exnRenderFab(); exnPsyPush();
    });
    exnScSet(true); exnCloseMenu(); exnClosePop();
    document.body.classList.add("exn-pip");
    exnRenderScript(); exnRenderFab();
    if(window._exnScActive) exnScriptActivate(window._exnScActive, true);
  }
  function exnPipClose(){ const w = exnPipWin(); if(w) w.close(); }
  /* จุดแดงตามเมาส์ + วงกระเพื่อมตอนคลิก — เฉพาะตอนแยกหน้าต่างลอย (แชร์แท็บใน Meet ไม่ติดเมาส์) */
  function exnLaserAt(x, y){
    let l = document.getElementById("exnLaser");
    if(!l){ l = document.createElement("div"); l.id = "exnLaser"; document.body.appendChild(l); }
    l.style.transform = "translate(" + x + "px," + y + "px)";
    l.classList.add("on");
    clearTimeout(window._exnLaserT); window._exnLaserT = setTimeout(() => l.classList.remove("on"), 2500);
  }
  function exnLaserOff(){ const l = document.getElementById("exnLaser"); if(l) l.remove(); }
  function exnPsyPush(){ try{ if(window.Psy && window.Psy.push) window.Psy.push(); }catch(e){} }
  function exnFindFrame(key){ return EXN.scope ? EXN.scope.querySelector(`[data-exn~="${key}"]`) : null; }
  function exnRelayout(){ setTimeout(() => { try{ window.dispatchEvent(new Event("resize")); }catch(e){} }, 80); }   // กราฟวาดตามความกว้างใหม่
  /* ★ แผงมี 3 แบบ (ยก Benya 2026-11-26 · ผู้ใช้: "แบ่งเป็น 3 แบบ และเราสามารถเลือกได้ว่าอยากอ่านบทไหน")
       "split" = 🎤 พูด + ✦ วิเคราะห์ — บทพูด (F[k].script) กับบทวิเคราะห์ครบทุกข้อ แยก 2 กรอบ
       "ana"   = ✦ วิเคราะห์อย่างเดียว — แบบเดิมก่อนมีบทพูด
       "both"  = 🎤 พูดรวมวิเคราะห์ (ค่าเริ่มต้น) — ข้อความเดียว = บทพูด + บทวิเคราะห์ไม่เกิน 2 ข้อ (exnTalk) + "ขอจบส่วน…" ถ้ามี
     เลือกแล้วจำต่อเครื่อง (bio-exn-scmode) · กล่องที่เด้งข้างกรอบยังเป็นบทวิเคราะห์เหมือนเดิม
     exnTalk: ข้อแรกของบทวิเคราะห์ POG เปิดเรื่องด้วยตัวเลขหลัก ซ้ำกับบทพูด → ตัดทิ้ง (EXN_TALK_DROP) · ข้อที่มีความหมายแต่ขึ้นต้นซ้ำ
       → แก้คำขึ้นต้นให้ต่อจากบทพูดได้ลื่น (EXN_TALK_SUB · ทำก่อน DROP) · กรอบที่ไม่มีบทพูด (เช่น "รายได้ 100 บาท ไปไหน") ใช้บทวิเคราะห์ตามเดิม
     ★ กฎผูกกับคำขึ้นต้นในบทวิเคราะห์ (exnDrafts / exnFinDrafts) — แก้คำขึ้นต้นตรงนั้นต้องแก้กฎตรงนี้ด้วย
       [regex, แทนด้วย, กรอบ?] / regex หรือ [regex, กรอบ] — "กรอบ" = ใช้เฉพาะกรอบที่ key ขึ้นต้นแบบนี้ */
  const EXN_TALK_SUB = [
    // งบกระแสเงินสด
    [/^ถ้าแยกตามกิจกรรม เริ่มจาก\*\*กิจกรรมดำเนินงาน\*\*ซึ่งเป็นธุรกิจหลัก .*? หรือทุก 100 บาท/, "ในส่วนการดำเนินงาน ทุก 100 บาท"],
    [/^ต่อมาเป็นกราฟรายเดือน ซึ่งช่วยให้เห็นจังหวะเงินเข้าออกแต่ละเดือน จะเห็นว่า/, "ทั้งนี้ "],
    [/ ส่วนเดือนที่ดีที่สุดคือ.*$/, "", "summary.monthly"],   // บทพูดพูดเดือนที่ดีที่สุดแบบรวมทุกกิจกรรมไปแล้ว (คนละแบบกับข้อนี้)
    [/^ถ้าดูเฉพาะการดำเนินงาน เดือนที่หนักที่สุดคือ(\*\*[^*]+\*\*) ใช้เงินสุทธิราว \S+ \S*บาท สาเหตุหลักมาจาก/, "ที่เดือน$1 ใช้เงินมาก สาเหตุหลักมาจาก"],
    [/^ค่าใช้จ่ายต่อยอดขาย [\d.]+% หมายความว่า/, "ตัวเลขค่าใช้จ่ายต่อยอดขายนี้หมายความว่า"],
    [/^ขอพาเข้ามาดูตามหมวด ฝั่งรายจ่ายดำเนินงาน หมวดที่ใหญ่ที่สุดคือ.+? สามหมวดนี้คิดเป็น/, "ในฝั่งรายจ่ายดำเนินงาน สามหมวดแรกรวมกันคิดเป็น"],
    [/^เมื่อเทียบเงินจ่ายแต่ละหมวด.+? โดยจ่ายให้/, "ก้อนใหญ่ที่สุดของหมวดนี้จ่ายให้"],
    [/^ต่อมาเป็นยอดเงินแยกตามบัญชี .+? โดยส่วนใหญ่ /, "เท่ากับว่าเงิน "],
    [/^(?:แต่|และ)(เงินสด|เงินที่ใช้ได้จริง)ที่มีอยู่ตอนนี้ราว \S+ \S*บาท เทียบกับรายจ่ายเฉลี่ยเดือนละ \S+ \S*บาท /, "$1จึง", "stmt.close"],
    [/\s*···\s*(\d+)/g, " ลงท้าย $1"],   // เลขบัญชีแบบย่อ "KBANK ···6816" → อ่านออกเสียง "KBANK ลงท้าย 6816"
    // งบกำไรขาดทุน
    [/^คิดเป็นอัตรากำไรขั้นต้น \*\*[^*]+\*\* หมายความว่า/, "อัตรากำไรขั้นต้นนี้หมายความว่า"],
    [/^เทียบกับที่ทำได้จริงเฉลี่ยเดือนละ \S+ \S*บาท หรือ/, "หรือคิดเป็น"],
    [/^เมื่อดูเป็นรายเดือน /, "ทั้งนี้ "],
    [/^ถ้าจะให้ถึงเป้า /, "ถ้าจะให้รายได้ถึงเป้า "],   // บทพูดจบที่เป้ากำไร → บอกให้ชัดว่าเป็นเป้ารายได้
    [/^ค่าใช้จ่ายขายและบริหารรวมดอกเบี้ยใช้ไปแล้ว \S+ ของงบทั้งปี( ซึ่ง)?/, "ส่วนค่าใช้จ่ายที่ใช้ไป"],
    // งบแสดงฐานะการเงิน
    [/^ในตารางงบ /, ""],
    [/^ถ้าดูโครงสร้างสินทรัพย์ \*\*[^*]+\*\* ซึ่ง(?=\*\*เป็นเงินสด)/, "ส่วนใหญ่จึง"],
    [/^ถ้าดูโครงสร้างสินทรัพย์ \*\*[^*]+\*\* ซึ่ง/, "แปลว่า"],
    [/^ถ้าดูโครงสร้างสินทรัพย์ \*\*[^*]+\*\*\s*/, ""],
    [/^ด้านแหล่งเงินทุน (!![^!]+!!) เพราะ.+$/, "แปลว่า$1"],   // บทพูดเพิ่งพูด "ทุนติดลบ" ไป ไม่ต้องซ้ำ
    [/^ด้านแหล่งเงินทุน /, ""],
    [/^ต่อมาเป็นอัตราส่วนทางการเงิน ด้านสภาพคล่อง /, "ด้านสภาพคล่อง "],
    [/^เมื่อรวมทุกอัตราส่วนเป็นคะแนนเดียว ฐานะการเงินรวมอยู่ที่ \d+ คะแนน ซึ่ง/, "คะแนนรวมนี้"],
    // ★ BIO: งบกำไรขาดทุนของ BIO (แหล่งรายได้ · คะแนนสุขภาพ)
    [/^รายได้หลักมาจาก\*\*[^*]+\*\*\s*และ/, "แหล่งรายได้หลักนี้", "pnl.revenue"],
    [/^รองลงมาคือ.+? (ซึ่งแปลว่า)/, "สัดส่วนแบบนี้แปลว่า", "pnl.revenue"],
    [/^เมื่อรวมตัวชี้วัดหลักเป็นคะแนนเดียว คะแนนสุขภาพทางการเงินอยู่ที่ \d+ คะแนน ซึ่ง/, "คะแนนรวมนี้"],
  ];
  const EXN_TALK_DROP = [
    // งบกระแสเงินสด
    /^วันนี้ขอสรุปกระแสเงินสด/, /^ภาพรวม(เดือนนี้|ช่วงนี้) เงินสดของบริษัท/, /^เริ่มจากภาพรวมรับ–จ่าย/, /^ทั้งนี้ เงินรับรวมตัวนี้/, /^มาที่เงินสดปลายงวด/,
    /^ถ้าแยกตามกิจกรรม เริ่มจาก/, /^ด้านกิจกรรมลงทุน /, /^ถ้าดูเฉพาะการดำเนินงาน เดือนที่หนักที่สุดคือ\*\*[^*]+\*\* ใช้เงินสุทธิราว \S+ \S*บาท$/,
    /^ต่อมาเป็นตัวชี้วัดทางการเงิน/, /^ส่วนค่าใช้จ่ายพนักงานคิดเป็น/, /^ขอพาเข้ามาดูตามหมวด/, /หมวดที่สูงผิดปกติที่สุดคือ/, /ไม่มีหมวดที่สูงผิดปกติ\*\*$/, /^ภาพรวมเงินจ่าย/,
    /อยู่ในบัญชีเดียว/, /^รองลงมาคือบัญชี/, /^ส่วนนี้เป็นรายการเดินบัญชีทั้งหมด/, /^ได้แก่/, /^ต่อไปเป็นงบกระแสเงินสดรายเดือน/, /^สุดท้ายเรื่องความเพียงพอ/, /^ด้วย(เงินสดที่มีอยู่|เงินที่ใช้ได้จริง)ราว/,
    // งบกำไรขาดทุน
    /^ต่อไปเป็นงบกำไรขาดทุน/, /^(ช่วงนี้|เดือนนี้)บริษัทมีรายได้(จากการขาย|รวม)/, /^เริ่มจากรายได้ลงไปถึงกำไร/, /^แต่ค่าใช้จ่ายขายและบริหารรวมดอกเบี้ยสูงถึง/, /^และ!!รายได้อื่นติดลบ/,
    /^จุดคุ้มทุนคือระดับรายได้/, /^ด้านรายได้ /, /^รายได้แต่ละเดือนขึ้นกับงวดงาน/, /^ต่อมาดูว่าเงินถูกใช้ไปกับอะไร/, /^เมื่อเทียบกับงบประมาณประจำปี ผ่านไป/, /^โดยสรุป/,
    // งบแสดงฐานะการเงิน
    // ★ BIO: งบกำไรขาดทุนของ BIO
    /^ด้านแหล่งรายได้ /, /^ถ้าดูรายเครื่อง จากข้อมูลต้นทุนขายเครื่อง BA/, [/^รายได้หลักมาจาก/, "pnl.revenue"], [/^รองลงมาคือ/, "pnl.revenue"], /^จากกราฟรายเดือน รายได้แต่ละเดือนไม่เท่ากัน/,
    // งบแสดงฐานะการเงิน
    /^ต่อไปเป็นงบแสดงฐานะ/, /^เริ่มจากตัวเลขหลัก/, [/^รองลงมาคือ/, "bal.assets"], /^หรือมีเงินทุนหมุนเวียนสุทธิ/,
  ];
  const EXN_TALK_END = /^ขอจบส่วน/;   // ประโยคปิดงบ — ต่อท้ายเสมอ ไม่นับในโควตา 2 ข้อ
  function exnTalk(dr, key){
    if(!dr) return "";
    const inSc = sc => !sc || String(key || "").startsWith(sc);
    let pts = (Array.isArray(dr.say) ? dr.say : [dr.say]).filter(Boolean).map(String);
    if(dr.script){
      if(dr.lead) pts = pts.slice(dr.lead);   // ★ War Room / Weekly Forecast: ข้อแรกเปิดเรื่องด้วยตัวเลขเดียวกับบทพูด → ตัดทิ้ง (แทนกฎ DROP)
      pts = pts.map(s => EXN_TALK_SUB.reduce((t, [re, to, sc]) => inSc(sc) ? t.replace(re, to) : t, s).trim())
        .filter(s => s && !EXN_TALK_DROP.some(r => Array.isArray(r) ? inSc(r[1]) && r[0].test(s) : r.test(s)));
    }
    const end = pts.filter(s => EXN_TALK_END.test(s)), body = pts.filter(s => !EXN_TALK_END.test(s)).slice(0, 2);
    return [dr.script || "", ...body, ...end].filter(Boolean).join(" ");
  }
  const EXN_SC_MODES = ["split", "ana", "both"];
  function exnScModeGet(){ try{ const v = localStorage.getItem("bio-exn-scmode"); return EXN_SC_MODES.includes(v) ? v : "both"; }catch(e){ return "both"; } }
  function exnScModeSet(v){ try{ localStorage.setItem("bio-exn-scmode", EXN_SC_MODES.includes(v) ? v : "both"); }catch(e){} exnRenderScript(); exnScriptActivate(window._exnScActive, true); }
  function exnScriptToggle(v){
    exnScSet(v == null ? !exnScGet() : !!v);
    if(!exnScGet()) exnPipClose();
    exnCloseMenu(); exnClosePop();
    exnRenderScript(); exnRenderFab(); exnRelayout();
    exnPsyPush();   // แคสหน้าจอ: เปิด/ปิดแผง = กรอบที่กำลังพูดบนทีวีเปลี่ยน
  }
  function exnOneToggle(v){ exnOneSet(!!v); exnRenderScript(); exnScriptActivate(window._exnScActive, true); }
  function exnScriptHtml(C){
    const S = exnState(), notes = S.notes[C.period] || {}, one = exnOneGet(), mode = exnScModeGet();
    const esc2 = s => (typeof esc === "function" ? esc(s) : String(s));
    const cur = C.tab;
    let active = window._exnScActive;
    if(!active || !C.defs.some(f => f.key === active)) active = (C.defs.find(f => !cur || f.tab === cur) || C.defs[0] || {}).key;
    window._exnScActive = active;
    let list = "", lastGrp = null, n = 0;
    C.defs.forEach(f => {
      if(cur && f.group !== lastGrp){ list += `<div class="exn-sg ${f.tab === cur ? "cur" : ""}">${esc2(f.group || "")}${f.tab === cur ? " · แท็บที่เปิดอยู่" : ""}</div>`; lastGrp = f.group; }
      n++;
      const dr = C.drafts ? C.drafts[f.key] : null;
      const pts = dr && dr.say ? (Array.isArray(dr.say) ? dr.say : [dr.say]).filter(Boolean) : [];
      const saved = (notes[f.key] && notes[f.key].note) || "";
      const act = f.key === active, other = !!(cur && f.tab !== cur);
      const talk = mode === "both" ? exnTalk(dr, f.key) : mode === "split" ? (dr && dr.script) || "" : "";
      const scr = talk ? `<div class="exn-scr"><span class="exn-lbl scr">${mode === "both" ? "🎤 บทพูดพร้อมวิเคราะห์" : "🎤 บทพูด · อ่านออกเสียง"}</span><div class="exn-scr-t">${exnFmtSay(talk)}</div></div>` : "";
      const anaList = mode !== "both" && pts.length ? `<ul class="exn-pts">${pts.map(s => `<li>${exnFmtSay(s)}</li>`).join("")}</ul>` : "";
      const ana = mode === "split" && anaList ? `<div class="exn-ana"><span class="exn-lbl ana">✦ บทวิเคราะห์</span>${anaList}</div>` : anaList;
      const body = (!one || act) ? `<div class="exn-sb">
          ${scr}${ana}${!scr && !anaList ? `<div class="exn-msg">${C.drafts ? "กรอบนี้ไม่มีบทวิเคราะห์สำหรับช่วงที่เลือก" : C.noDraftMsg}</div>` : ""}
          ${saved.trim() ? `<div class="exn-note">${esc2(saved)}</div>` : ""}
          <button type="button" class="exn-nb" onclick="Exn.exnScriptEdit('${f.key}')">✎ ${saved.trim() ? "แก้โน้ตของฉัน" : "เพิ่มโน้ตของฉัน"}</button>
        </div>` : "";
      list += `<section class="exn-ss${act ? " act" : ""}${other ? " oth" : ""}" data-key="${f.key}">
        <div class="exn-sh" onclick="Exn.exnScriptGo('${f.key}')"><span class="exn-sn">${n}</span><span class="exn-sttl">${esc2(f.title)}</span>${other ? "<small>ไปแท็บนี้ ›</small>" : ""}</div>${body}</section>`;
    });
    const P = window.Psy, cast = !!(P && P.remoteOn && P.remoteOn());
    // ป้ายแคส: present_sync.js ระบายเอง (Psy.paintStatus) — ถือจอ = "กำลังแคส" · ไม่ได้ถือ = "แคสจากเครื่องนี้" (กดรับจอ) · ส่งไม่สำเร็จ
    const psy = cast ? `<span id="exnPsyTag" class="exn-psy ok">📡 กำลังแคส</span>` : "";
    const modes = [["split", "🎤 พูด + ✦ วิเคราะห์", "บทพูดกับบทวิเคราะห์ แยกเป็น 2 กรอบ"], ["ana", "✦ วิเคราะห์อย่างเดียว", "บทวิเคราะห์อย่างเดียว"], ["both", "🎤 พูดรวมวิเคราะห์", "บทพูดพร้อมวิเคราะห์ เป็นข้อความเดียว"]];
    const pip = exnPipWin();
    const pipBtn = exnPipOk() ? (pip ? `<button type="button" class="exn-pipb" onclick="Exn.exnPipClose()" title="ย้ายบทพูดกลับเข้าหน้าเว็บ">⤺ กลับเข้าหน้าเว็บ</button>`
      : `<button type="button" class="exn-pipb" onclick="Exn.exnPipOpen()" title="แยกบทพูดเป็นหน้าต่างลอย · แชร์แท็บใน Meet แล้วผู้ฟังไม่เห็นบทพูด">⧉ แยกหน้าต่าง</button>`) : "";
    return `<div class="exn-shd"><span class="exn-badge">✦ บทพูดทั้งหน้า</span><span class="exn-sc">${esc2(C.scopeLbl)}</span>${psy}${pipBtn}${pip ? "" : `<button type="button" class="exn-x" onclick="Exn.exnScriptToggle(false)" title="ปิดแผง">×</button>`}</div>
      <div class="exn-mode">${modes.map(([v, l, t]) => `<button type="button" class="${mode === v ? "on" : ""}" title="${t}" onclick="Exn.exnScModeSet('${v}')">${l}</button>`).join("")}</div>
      <div class="exn-sbar"><label class="exn-one"><input type="checkbox" ${one ? "checked" : ""} onchange="Exn.exnOneToggle(this.checked)"> ทีละเรื่อง</label><span>${exnHoverDev() ? "ชี้" : "แตะ"}กรอบบนจอ = ไปที่บทพูดของกรอบนั้น</span></div>
      ${S.err ? `<div class="exn-err" style="margin:8px 12px 0">${esc2(S.err)}</div>` : ""}
      <div class="exn-sl" id="exnScList">${list}</div>
      ${exnDeckNavHtml()}`;
  }
  function exnRenderScript(){
    const root = document.getElementById("exnRoot");
    const pip = exnPipWin(), D = pip ? pip.document : document;
    let p = D.getElementById("exnScript");
    const C = (root && exnIsPresenter() && (pip || exnScGet())) ? exnContext() : null;
    if(pip){   // หน้าต่างลอย: แผงอยู่ในหน้าต่างนั้น · หน้าเว็บไม่มีแผง คืนเมนูซ้ายของแอป
      const inPage = document.getElementById("exnScript"); if(inPage) inPage.remove();
      if(document.body.classList.contains("exn-sc-open")){ document.body.classList.remove("exn-sc-open"); exnRelayout(); }
      if(!p){ p = D.createElement("aside"); p.id = "exnScript"; D.body.appendChild(p); }
      if(!C){
        p.innerHTML = `<div class="exn-shd"><span class="exn-badge">✦ บทพูด</span><button type="button" class="exn-pipb" onclick="Exn.exnPipClose()">⤺ กลับเข้าหน้าเว็บ</button></div>
          <div class="exn-msg" style="margin:12px 14px">หน้านี้ไม่มีบทพูด · เปิดหน้างบกระแสเงินสด งบกำไรขาดทุน งบแสดงฐานะการเงิน War Room หรือ Weekly Forecast แล้วบทพูดจะขึ้นที่นี่เอง</div>`;
        window._exnPipEmpty = true;
        return;
      }
      window._exnPipEmpty = false;
    } else if(!C){ if(p) p.remove(); document.body.classList.remove("exn-sc-open"); return; }
    const old = D.getElementById("exnScList");
    const keep = old ? old.scrollTop : (window._exnScScroll || 0);
    if(!pip && (!p || !root.contains(p))){ if(p) p.remove(); p = document.createElement("aside"); p.id = "exnScript"; root.appendChild(p); }
    p.innerHTML = exnScriptHtml(C);
    if(!pip && !document.body.classList.contains("exn-sc-open")){ document.body.classList.add("exn-sc-open"); exnRelayout(); }
    const list = D.getElementById("exnScList");
    if(list){ list.scrollTop = keep; list.onscroll = () => { window._exnScScroll = list.scrollTop; }; }
    if(window.Psy && window.Psy.paintStatus) window.Psy.paintStatus();
  }
  /* เลือกเรื่องในแผง (จากการชี้/แตะกรอบ หรือคลิกหัวข้อ) แล้วเลื่อนแผงไปให้เห็น */
  function exnScriptActivate(key, force){
    if(key) exnPsyPush();   // แคสหน้าจอ: ส่งตำแหน่งปัจจุบัน (หน้าเลื่อนไปกรอบนี้ → ส่งตามการเลื่อน)
    if(!key || !exnScOpen()) return;
    const changed = window._exnScActive !== key;
    window._exnScActive = key;
    if(exnOneGet() && (changed || force)) exnRenderScript();
    else exnScDoc().querySelectorAll("#exnScript .exn-ss").forEach(s => s.classList.toggle("act", s.getAttribute("data-key") === key));
    const list = exnScDoc().getElementById("exnScList"), sec = list && list.querySelector(`.exn-ss[data-key="${key}"]`);
    if(sec) list.scrollTo({ top: Math.max(0, sec.offsetTop - 8), behavior: "smooth" });
    exnPaintNav();
  }
  function exnScHl(el){
    document.querySelectorAll(".exn-hl").forEach(x => { if(x !== el) x.classList.remove("exn-hl"); });
    if(el) el.classList.add("exn-hl");
    window._exnScHl = el || null;
  }
  function exnScrollTo(el){
    const tb = document.querySelector(".topbar"), cs = tb ? getComputedStyle(tb) : null;
    const off = (cs && cs.display !== "none" && (cs.position === "sticky" || cs.position === "fixed") ? tb.offsetHeight : 0) + 16;
    el.style.scrollMarginTop = off + "px";
    el.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  /* คลิกหัวข้อในแผง → ไปที่กรอบนั้นบนหน้า */
  function exnScriptGo(key, tries){
    const def = exnFrameDefs().find(f => f.key === key);
    window._exnScActive = key;
    if(EXN.ctx && EXN.ctx.kind === "exec" && def && def.tab && (edState().tab || "summary") !== def.tab){
      if((tries || 0) > 3) return;
      edSetTab(def.tab);   // วาดหน้าใหม่ → exnMount วาดแผงใหม่ (เรื่องที่เลือกยังอยู่)
      setTimeout(() => exnScriptGo(key, (tries || 0) + 1), 450);
      return;
    }
    exnScriptActivate(key, true);
    exnBindTargets();
    const el = exnFindFrame(key);
    exnScHl(el);
    if(el) exnScrollTo(el);
  }
  /* แก้โน้ตจากแผง → เปิดกล่องแก้โน้ตข้างกรอบนั้น */
  function exnScriptEdit(key){
    exnBindTargets();
    const el = exnFindFrame(key);
    const r = el ? el.getBoundingClientRect() : null;
    const x = r ? r.left + Math.min(r.width, 500) / 2 : window.innerWidth / 2, y = r ? Math.max(80, Math.min(r.top + 60, window.innerHeight - 80)) : window.innerHeight * 0.3;
    if(exnOpenPop([key], x, y, el, { pin:true })) exnEditNote(key);
  }

  /* ---------- ปุ่ม ‹ ก่อน / ถัดไป › ในแผงบทพูด — ข้ามหน้าต่อกันทั้งการประชุม ----------
     ★ POG: งบกระแสเงินสด (ทุกกรอบทุกแท็บ) → งบกำไรขาดทุน → งบแสดงฐานะการเงิน · เฉพาะหน้าที่บัญชีนี้เปิดได้ (WTPAuth)
     ★ ข้ามหน้า = จำกรอบที่จะไปไว้ (_exnPendingGo) แล้ว exnAfterMount พาไปหลังหน้าใหม่วาดเสร็จ
     ★ กรอบที่ไม่มีบนหน้า (เช่น ไม่มีงบประมาณ / ไม่มีคะแนน) ข้ามไปเอง */
  const EXN_DECK_PAGES = [["cashflow_present", "งบกระแสเงินสด"], ["pnl", "งบกำไรขาดทุน"], ["balance_sheet", "งบแสดงฐานะการเงิน"],
    ["warroom1", "War Room รายรับ"], ["warroom2", "War Room รายปี"], ["cashflow", "Weekly Forecast"]];
  /* ★ 2026-12-08: ปุ่มข้ามหน้าวนในชุดของหน้าที่เปิดอยู่ — ชุดงบ 3 หน้า (เดิม) · ชุด War Room → Weekly Forecast (ใหม่) */
  const EXN_DECKS = [["cashflow_present", "pnl", "balance_sheet"], ["warroom1", "warroom2", "cashflow"]];
  function exnCanPage(r){ try{ return !window.WTPAuth || typeof window.WTPAuth.canViewPage !== "function" || window.WTPAuth.canViewPage(r); }catch(e){ return true; } }
  function exnCtxRoute(){ const k = EXN.ctx && EXN.ctx.kind; return k === "exec" ? "cashflow_present" : k === "pnl" ? "pnl" : k === "bal" ? "balance_sheet" : (k && EXN_OPS[k] ? EXN_OPS[k].route : ""); }
  function exnDeck(){
    const out = [], curT = exnCtxRoute();
    (EXN_DECKS.find(dk => dk.includes(curT)) || EXN_DECKS[0]).forEach(r => {
      if(!exnCanPage(r)) return;
      const ok = exnOpsByRoute(r);
      if(r === "cashflow_present") exnFrameDefs().forEach(f => out.push({ tool:r, key:f.key, tab:f.tab, title:f.title }));
      else if(ok) EXN_OPS[ok].defs.forEach(f => out.push({ tool:r, key:f.key, title:f.title }));
      else exnFinFrameDefs(r === "pnl" ? "pnl" : "balance").forEach(f => out.push({ tool:r, key:f.key, title:f.title }));
    });
    return out;
  }
  function exnDeckOk(t, curT){
    if(t.tool !== curT) return true;
    if(t.tab && EXN.ctx && EXN.ctx.kind === "exec" && (edState().tab || "summary") !== t.tab) return true;
    return !!exnFindFrame(t.key);
  }
  function exnDeckTarget(dir){
    const deck = exnDeck(), curT = exnCtxRoute(), cur = window._exnScActive;
    let i = deck.findIndex(d => d.tool === curT && d.key === cur);
    if(i < 0){ const first = deck.findIndex(d => d.tool === curT); if(first < 0) return null; i = dir > 0 ? first - 1 : first; }
    exnBindTargets();
    for(let j = i + dir; j >= 0 && j < deck.length; j += dir){ if(exnDeckOk(deck[j], curT)) return deck[j]; }
    return null;
  }
  function exnDeckNavHtml(){
    const nx = exnDeckTarget(1), pv = exnDeckTarget(-1), curT = exnCtxRoute();
    const pageName = t => { const n = (EXN_DECK_PAGES.find(p => p[0] === t) || ["", ""])[1]; return (/^[A-Za-z]/.test(n) ? " " : "") + n; };   // "ไปหน้า War Room รายปี"
    const esc2 = s => (typeof esc === "function" ? esc(s) : String(s));
    const lbl = !nx ? "จบแล้ว" : (nx.tool !== curT ? "ไปหน้า" + pageName(nx.tool) : nx.title);
    return `<div class="exn-nav"><button type="button" class="pv" ${pv ? "" : "disabled"} onclick="Exn.exnDeckStep(-1)" title="${pv ? esc2(pv.tool !== curT ? "กลับหน้า" + pageName(pv.tool) : pv.title) : ""}">‹ ก่อน</button>
      <button type="button" class="nx" ${nx ? "" : "disabled"} onclick="Exn.exnDeckStep(1)"><b>ถัดไป ›</b><small>${esc2(lbl)}</small></button></div>`;
  }
  function exnPaintNav(){ const old = exnScDoc().querySelector("#exnScript .exn-nav"); if(old) old.outerHTML = exnDeckNavHtml(); }
  function exnDeckStep(dir){
    const t = exnDeckTarget(dir); if(!t) return;
    if(t.tool === exnCtxRoute()){ exnScriptGo(t.key); return; }
    exnClosePop();
    window._exnScActive = t.key; window._exnPendingGo = t.key; window._exnScScroll = 0;
    if(t.tool === "cashflow_present"){ try{ const st = edState(); if(st){ st.tab = t.tab || "summary"; if(CE().edSave) CE().edSave(); } }catch(e){} }
    window.location.hash = "#" + t.tool;
  }
  /* เรียกท้าย exnMount / exnMountFin (เฉพาะบัญชีผู้นำเสนอ) — ข้ามหน้ามาจากปุ่ม ถัดไป/ก่อน = พาไปกรอบที่จำไว้ */
  function exnAfterMount(){
    const pend = window._exnPendingGo; window._exnPendingGo = null;
    if(!pend) return;
    const C = exnContext();
    if(C && C.defs.some(f => f.key === pend)) setTimeout(() => exnScriptGo(pend), 350);
  }


  /* เปิดกล่อง: คอมพิวเตอร์ = ชี้ค้าง · ไอแพด = แตะ (ดักที่ document ช่วง capture ก่อน onclick เดิมของกรอบ)
     ★ ไม่ดักปุ่ม/ช่องกรอก/ลิงก์ในกรอบ — ปุ่มบนหน้ายังกดได้ตามปกติ · ปิดโหมดได้ที่ปุ่ม ✦ */
  const EXN_SKIP = "button,a,input,select,textarea,label,summary,option,[contenteditable],.ed-tabs,.fin-btn,.bs-tabs";
  let _exnBindAt = 0, _exnOpenT = null, _exnCloseT = null;
  function exnFrameAt(t){
    const main = EXN.scope;   // ★ POG: กรอบอยู่ในหน้าปัจจุบัน (Benya ใช้กล่อง main ของหน้า)
    if(!main || !t || !main.contains(t)) return null;
    let el = t.closest("[data-exn]");
    if(!el && Date.now() - _exnBindAt > 800){ _exnBindAt = Date.now(); exnBindTargets(); el = t.closest("[data-exn]"); }
    return el && main.contains(el) ? el : null;
  }
  function exnInstallClick(){
    if(window._exnClickInstalled) return;
    window._exnClickInstalled = true;
    document.addEventListener("keydown", e => { if(e.key === "Escape" && document.getElementById("exnPop")) exnClosePop(); });
    /* หน้าต่างลอยเปิดอยู่: จุดแดงตามเมาส์ + วงกระเพื่อมตอนคลิกบนหน้าเว็บที่แชร์ */
    document.addEventListener("mousemove", e => { if(document.body.classList.contains("exn-pip")) exnLaserAt(e.clientX, e.clientY); }, { passive:true });
    document.addEventListener("pointerdown", e => {
      if(!document.body.classList.contains("exn-pip")) return;
      const r = document.createElement("div"); r.className = "exn-ripple";
      r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
      document.body.appendChild(r); setTimeout(() => r.remove(), 950);
    }, true);
    /* ชี้ค้าง (เฉพาะอุปกรณ์ที่มีเมาส์) */
    document.addEventListener("mouseover", e => {
      if(!exnHoverDev() || !exnIsPresenter() || !exnTapGet() || !document.getElementById("exnRoot")) return;
      const t = e.target, pop = document.getElementById("exnPop"), menu = document.getElementById("exnMenu"), fab = document.getElementById("exnFab");
      if(pop && pop.contains(t)){ clearTimeout(_exnCloseT); clearTimeout(_exnOpenT); return; }
      if((menu && menu.contains(t)) || (fab && fab.contains(t))) return;
      const sc = exnScDoc().getElementById("exnScript");
      if(sc){   // แผงบทพูดเปิดอยู่ (ในหน้าเว็บหรือหน้าต่างลอย) → ชี้กรอบ = ไปที่บทพูดในแผง (ไม่เด้งกล่อง)
        if(pop || sc.contains(t)) return;
        const el = exnFrameAt(t);
        if(el === window._exnScHl) return;
        clearTimeout(_exnOpenT);
        exnScHl(el);
        if(!el) return;
        _exnOpenT = setTimeout(() => {
          const keys = (el.getAttribute("data-exn") || "").split(/\s+/).filter(Boolean);
          exnScriptActivate(keys.includes(window._exnScActive) ? window._exnScActive : keys[0]);
        }, 150);
        return;
      }
      const el = exnFrameAt(t);
      if(!el){
        clearTimeout(_exnOpenT);
        if(pop && !window._exnPin && !pop.contains(document.activeElement)){ clearTimeout(_exnCloseT); _exnCloseT = setTimeout(exnClosePop, 380); }
        return;
      }
      clearTimeout(_exnCloseT);
      if(pop && window._exnHoverEl === el) return;
      if(pop && (window._exnPin || pop.contains(document.activeElement))) return;
      clearTimeout(_exnOpenT);
      const x = e.clientX, y = e.clientY;
      _exnOpenT = setTimeout(() => {
        const keys = (el.getAttribute("data-exn") || "").split(/\s+/).filter(Boolean);
        if(document.body.contains(el)) exnOpenPop(keys, x, y, el, { hover:true });
      }, pop ? 140 : 280);
    }, true);
    /* เลื่อนหน้า = ปิดกล่องที่เปิดจากการชี้ */
    window.addEventListener("scroll", () => {   // ปิดเฉพาะเมื่อกรอบเลื่อนไปจริง (หน้าขยับเล็กน้อยตอนตัวเลขวิ่ง/วาดกราฟ ไม่นับ)
      const p = document.getElementById("exnPop"), k = window._exnPopKeys;
      if(!p || !k || !k.el || !window._exnHoverEl || window._exnPin || p.contains(document.activeElement)) return;
      if(Math.abs(k.el.getBoundingClientRect().top - k.top) > 80) exnClosePop();
    }, true);
    document.addEventListener("click", e => {
      if(!exnIsPresenter() || !document.getElementById("exnRoot")) return;
      const t = e.target;
      const pop = document.getElementById("exnPop"), menu = document.getElementById("exnMenu"), fab = document.getElementById("exnFab");
      if(pop && pop.contains(t)){ window._exnPin = true; return; }
      if((menu && menu.contains(t)) || (fab && fab.contains(t))) return;
      const sc = exnScDoc().getElementById("exnScript");
      if(sc){   // แผงบทพูดเปิดอยู่ (ในหน้าเว็บหรือหน้าต่างลอย) → แตะกรอบ = ไปที่บทพูดในแผง
        if(sc.contains(t)){ if(pop) exnClosePop(); if(menu) exnCloseMenu(); return; }
        if(!pop && !exnHoverDev() && exnTapGet() && !t.closest(EXN_SKIP)){
          const el = exnFrameAt(t);
          if(el){
            const keys = (el.getAttribute("data-exn") || "").split(/\s+/).filter(Boolean);
            exnScHl(el);
            exnScriptActivate(keys.includes(window._exnScActive) ? window._exnScActive : keys[0]);
            e.preventDefault(); e.stopPropagation(); return;
          }
        }
        if(pop) exnClosePop();
        if(menu) exnCloseMenu();
        return;
      }
      if(!exnHoverDev() && exnTapGet() && !t.closest(EXN_SKIP)){
        const el = exnFrameAt(t);
        if(el){
          const keys = (el.getAttribute("data-exn") || "").split(/\s+/).filter(Boolean);
          if(exnOpenPop(keys, e.clientX, e.clientY, el, { pin:true })){ e.preventDefault(); e.stopPropagation(); return; }
        }
      }
      if(pop) exnClosePop();
      if(menu) exnCloseMenu();
    }, true);
  }

  /* ปุ่ม/ช่องในกล่องเรียกผ่าน window.Exn.<ชื่อ> · หน้าเรียก window.exnMount / exnMountFin / exnUnmount */
  window.Exn = { exnClosePop, exnEditNote, exnInput, exnOpenFromMenu, exnSave, exnSetTap, exnPsyToggle,
    exnScriptToggle, exnOneToggle, exnScriptGo, exnScriptEdit, exnDeckStep, exnScModeSet,   // แผงบทพูดทั้งหน้า (+ ปุ่มเลือก 3 แบบ)
    exnPipOpen, exnPipClose, exnPipWin, exnScDoc, exnScOpen,   // แยกบทพูดเป็นหน้าต่างลอย (present_sync.js หาแผง/ป้ายแคสผ่าน exnScDoc)
    exnContext, exnTalk, exnDeck,   // ทดสอบ: Exn.exnContext().drafts = บทพูดของหน้าที่เปิดอยู่ · Exn.exnTalk(drafts[key], key) = ข้อความแบบ "พูดรวมวิเคราะห์"
    exnBindTargets, exnRenderFab, exnRenderScript };   // ↑ 3 ตัวท้ายให้ present_sync.js (ติดป้ายกรอบบนจอทีวี · ปุ่ม ✦ · ป้ายแคสในแผงบทพูด)
  window.exnMount = exnMount; window.exnMountFin = exnMountFin; window.exnMountPage = exnMountPage; window.exnUnmount = exnUnmount;
})();
