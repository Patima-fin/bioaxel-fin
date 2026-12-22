// app/page_news.jsx — ประกาศ & ปฏิทิน (2026-12-22 · ตามแบบดีไซน์ใหม่)
//   #zone_news = หน้ารวม · #announce = ทะเบียนประกาศ PDF · #pay_calendar = ปฏิทินรอบจ่าย & วันหยุด
// ★ ประกาศ: ตาราง Supabase `announcements` + ที่เก็บไฟล์ส่วนตัว bucket 'announcements' (supabase/shell-extras.sql) — อ่าน/เขียนผ่าน WTPData.tableRows / tableSave
// ★ ปฏิทิน: เก็บทั้งปีเป็น JSON ใน WTPOverride คีย์ `pay.cal.<ปี ค.ศ.>` (ไม่มีตารางใหม่) · ปี 2027 มีค่าตั้งต้นจากแบบ (ยังไม่ยืนยันจนกว่า manager จะกดยืนยัน)
// identifier ขึ้นต้น sn* / Sn* / SN_*  ·  CSS .sn-* (ท้าย styles.css)

/* ── ของใช้ร่วม ────────────────────────────────────────────────────────── */
function SnDialog({ title, sub, onClose, width = 780, children, foot }) {
  shEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);
  return ReactDOM.createPortal(
    <div className="sh-dlg">
      <div className="sh-drawbg" onClick={onClose} />
      <section role="dialog" aria-modal="true" aria-label={title} className="sh-dlgbox" style={{ maxWidth: width }}>
        <div className="sh-dlghd"><div style={{ flex: 1, minWidth: 0 }}><h2 className="sh-h" style={{ fontSize: 17, fontWeight: 700 }}>{title}</h2>{sub && <p>{sub}</p>}</div>
          <button type="button" className="sh-x" aria-label="ปิด" onClick={onClose}><ShIcon d="x" size={16} sw={2.2} /></button></div>
        <div className="sh-dlgbd">{children}</div>
        {foot && <div className="sh-dlgft" style={{ gap: 8, flexWrap: 'wrap' }}>{foot}</div>}
      </section>
    </div>, document.body);
}
const snCan = (a) => !!(window.WTPAuth && window.WTPAuth.can(a));
const snMe = () => { const s = shSession(); return s.displayName || s.username || ''; };
const SN_MS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const SN_MF = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const SN_WD = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
const SN_WS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
const snDate = (iso) => new Date(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
const snS = (iso) => (iso ? +iso.slice(8, 10) + ' ' + SN_MS[+iso.slice(5, 7) - 1] : '');          // 5 ม.ค.
const snL = (iso) => (iso ? snS(iso) + ' ' + iso.slice(0, 4) : '');                                   // 5 ม.ค. 2027
const snF = (iso) => 'วัน' + SN_WD[snDate(iso).getDay()] + ' ' + +iso.slice(8, 10) + ' ' + SN_MF[+iso.slice(5, 7) - 1] + ' ' + iso.slice(0, 4);
const snAdd = (iso, n) => { const d = snDate(iso); d.setDate(d.getDate() + n); return shISOd(d); };
const snErrText = (e) => (e && e.kind === 'no-table' ? 'ฐานข้อมูลยังไม่ได้เปิดใช้ส่วนนี้ (ต้องรัน supabase/shell-extras.sql)'
  : e && e.kind === 'denied' ? 'บัญชีนี้ไม่มีสิทธิ์ทำรายการนี้' : 'ทำรายการไม่สำเร็จ: ' + ((e && e.message) || e));
// ส่งค่าให้หน้าถัดไป (เปิดประกาศใบนี้ / เปิดปฏิทินแบบนี้) — ใช้ครั้งเดียวแล้วทิ้ง
const snHandoff = {};
const snTake = (k) => { const v = snHandoff[k]; delete snHandoff[k]; return v || null; };

/* ══ ปฏิทินรอบจ่าย ═══════════════════════════════════════════════════════ */
const SN_TYPES = ['nor', 'urg', 'ctr'];
const SN_TNAME = { all: 'ทั้งหมด', nor: 'ปกติ', urg: 'ด่วน', ctr: 'ร้านค้า' };
const SN_TLONG = { nor: 'รอบจ่ายปกติ', urg: 'รอบจ่ายด่วน', ctr: 'ร้านค้าและผู้รับเหมา', hol: 'วันหยุดบริษัท' };
const SN_TCOL = { nor: '#2C8FD6', urg: '#E0A800', ctr: '#1F4E9C', hol: '#C0392B' };
// ค่าตั้งต้นปี 2027 จากแบบดีไซน์ · รหัสวัน = เดือน×100+วัน · รอบ = [ตัดรอบ, จ่าย, วันจ่ายเดิมถ้าเลื่อน]
const SN_CAL_2027 = {
  nor: [[105, 115], [120, 131], [205, 215], [220, 228], [305, 315], [320, 331], [405, 416], [420, 430], [505, 515], [520, 531], [605, 615], [620, 630], [705, 716], [720, 731], [805, 816], [820, 831], [905, 915], [920, 930], [1005, 1015], [1020, 1031], [1105, 1115], [1120, 1130], [1205, 1215], [1216, 1224]],
  urg: [[104, 108], [111, 115], [118, 122], [125, 129], [201, 205], [208, 212], [215, 219], [222, 226], [301, 305], [308, 312], [315, 319], [322, 326], [329, 402], [405, 409], [419, 423], [426, 430], [503, 507], [510, 515, 514], [517, 521], [524, 528], [531, 604], [607, 611], [614, 618], [621, 625], [628, 702], [705, 709], [712, 716], [719, 723], [726, 731, 730], [802, 806], [809, 813], [816, 820], [823, 827], [830, 903], [906, 910], [913, 917], [920, 924], [927, 1001], [1004, 1008], [1011, 1015], [1018, 1022], [1025, 1029], [1101, 1105], [1108, 1112], [1115, 1119], [1122, 1126], [1129, 1203], [1206, 1211], [1213, 1217], [1220, 1224]],
  ctr: [[106, 131], [206, 228], [306, 331], [406, 430], [506, 531], [606, 630], [706, 731], [806, 831], [906, 930], [1006, 1031], [1106, 1130], [1206, 1224]],
  hol: [[101, 101, 'วันขึ้นปีใหม่'], [222, 222, 'ชดเชยวันมาฆบูชา'], [406, 406, 'วันจักรี'], [413, 415, 'วันสงกรานต์'], [501, 501, 'วันแรงงานแห่งชาติ'], [504, 504, 'วันฉัตรมงคล'], [520, 520, 'วันวิสาขบูชา'], [603, 603, 'วันเฉลิมฯ พระราชินี'], [719, 719, 'ชดเชยวันอาสาฬหบูชา'], [728, 728, 'วันเฉลิมฯ ร.10'], [812, 812, 'วันแม่แห่งชาติ'], [1013, 1013, 'วันคล้ายวันสวรรคต ร.9'], [1023, 1023, 'วันปิยมหาราช'], [1206, 1206, 'ชดเชยวันพ่อแห่งชาติ'], [1210, 1210, 'วันรัฐธรรมนูญ'], [1231, 1231, 'วันสิ้นปี']],
};
const snCode = (y, c) => (typeof c === 'number' ? y + '-' + String(Math.floor(c / 100)).padStart(2, '0') + '-' + String(c % 100).padStart(2, '0') : c);
function snCalLoad(year) {
  let v = null;
  try { v = JSON.parse(String(WTPOverride.get('pay.cal.' + year) || 'null')); } catch (_) {}
  if (v && Array.isArray(v.nor)) return { ...v, year, saved: true };
  if (year !== 2027) return null;
  const out = { year, saved: false };
  Object.keys(SN_CAL_2027).forEach(k => { out[k] = SN_CAL_2027[k].map(r => r.map(x => snCode(2027, x))); });
  return out;
}
function snCalYears() {
  const ys = new Set([2027]);
  try { Object.keys(WTPOverride._load()).forEach(k => { const m = /^pay\.cal\.(\d{4})$/.exec(k); if (m && snCalLoad(+m[1])) ys.add(+m[1]); }); } catch (_) {}
  return [...ys].sort();
}
// รอบตามกติกาปกติ (ยังไม่เลื่อนวันหยุด) — ใช้ตั้งต้นปีใหม่ แล้วให้คนปรับวันที่ชนวันหยุดเอง
function snCalFromRules(y) {
  const iso = (m, d) => shISOd(new Date(y, m, d)), out = { nor: [], urg: [], ctr: [], hol: [] };
  for (let m = 0; m < 12; m++) {
    out.nor.push([iso(m, 5), iso(m, 15)], [iso(m, 20), iso(m + 1, 0)]);
    out.ctr.push([iso(m, 6), iso(m + 1, 0)]);
  }
  const d = new Date(y, 0, 1);
  while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
  for (; d.getFullYear() === y; d.setDate(d.getDate() + 7)) out.urg.push([shISOd(d), snAdd(shISOd(d), 4)]);
  return out;
}
// รวมทุกปีที่มีข้อมูล → { ev: วัน → รายการ, cyc: รอบเรียงตามวันตัด, hol: วัน → ชื่อ }
function snCalIndex() {
  const ev = {}, cyc = [], hol = {};
  const add = (d, e) => { (ev[d] = ev[d] || []).push(e); };
  snCalYears().map(snCalLoad).forEach(c => {
    (c.hol || []).forEach(([a, b, name]) => { for (let d = a, i = 0; d && d <= (b || a) && i < 60; d = snAdd(d, 1), i++) { hol[d] = name; add(d, { kind: 'hol', t: name, d: 'วันหยุดบริษัท' }); } });
    SN_TYPES.forEach(k => (c[k] || []).forEach(([cut, pay, move]) => {
      if (!cut || !pay) return;
      cyc.push({ k, cut, pay, move });
      if (k === 'ctr') { const a = cut.slice(0, 8) + '01'; for (let d = a, i = 0; d <= cut && i < 31; d = snAdd(d, 1), i++) add(d, { kind: 'bill', k, t: 'รับวางบิลร้านค้าและผู้รับเหมา', d: 'วางบิล 1–' + snS(cut) + ' · จ่าย ' + snS(pay) }); }
      else add(cut, { kind: 'cut', k, t: 'ตัด' + SN_TLONG[k], d: 'ส่งเอกสารภายในวันนี้ → จ่าย ' + snS(pay) + (move ? ' (เลื่อนจาก ' + snS(move) + ')' : '') });
      if (move) add(move, { kind: 'move', k, t: 'เลื่อนวันจ่าย' + SN_TLONG[k], d: 'เลื่อนไปจ่าย ' + snS(pay) });
      add(pay, { kind: 'pay', k, t: 'จ่ายเงิน' + SN_TLONG[k], d: (k === 'ctr' ? 'สำหรับใบวางบิล 1–' : 'สำหรับเอกสารที่ส่งภายใน ') + snS(cut) + (move ? ' · เลื่อนจาก ' + snS(move) : '') });
    }));
  });
  cyc.sort((a, b) => a.cut.localeCompare(b.cut));
  return { ev, cyc, hol };
}
const snEvents = (ix, d, f, showH) => (ix.ev[d] || []).filter(e => (e.kind === 'hol' ? showH : f === 'all' || e.k === f));
const snChip = (e) => (e.kind === 'hol' ? e.t : e.kind === 'bill' ? 'รับวางบิล' : e.kind === 'move' ? 'เลื่อนจ่าย' + SN_TNAME[e.k] : (e.kind === 'cut' ? 'ตัดรอบ' : 'จ่าย') + SN_TNAME[e.k]);
function useSnCal(data) { return shMemo(snCalIndex, [data.manualOverrides]); }

function SnCalEditor({ year, cal, onClose, toast }) {
  const [d, setD] = shState(() => { const c = cal || snCalFromRules(year); return { nor: c.nor, urg: c.urg, ctr: c.ctr, hol: c.hol }; });
  const [k, setK] = shState('nor');
  const upd = (i, j, v) => setD({ ...d, [k]: d[k].map((r, n) => { if (n !== i) return r; const x = r.slice(); while (x.length <= j) x.push(''); x[j] = v; return x; }) });
  const bad = [];
  SN_TYPES.forEach(t => d[t].forEach(r => { if (!r[0] || !r[1] || r[1] < r[0]) bad.push(SN_TLONG[t]); }));
  d.hol.forEach(r => { if (!r[0] || !String(r[2] || '').trim() || (r[1] && r[1] < r[0])) bad.push(SN_TLONG.hol); });
  const save = () => {
    const s = (l) => l.slice().sort((a, b) => a[0].localeCompare(b[0]));
    const out = { nor: s(d.nor), urg: s(d.urg), ctr: s(d.ctr), hol: s(d.hol.map(r => [r[0], r[1] || r[0], String(r[2]).trim()])), by: snMe(), at: new Date().toISOString() };
    WTPOverride.setRaw('pay.cal.' + year, JSON.stringify(out));
    toast('บันทึกปฏิทินปี ' + year + ' แล้ว'); onClose();
  };
  const hol = k === 'hol';
  return (
    <SnDialog title={'แก้ไขปฏิทินปี ' + year} width={820} onClose={onClose}
      sub={cal ? 'แก้วันที่แล้วกดบันทึก ทุกคนเห็นเหมือนกัน' : 'ตั้งต้นให้จากกติกาปกติ (ตัด 5/20 → จ่าย 15/สิ้นเดือน · ด่วน จันทร์ → ศุกร์ · วางบิล 1–6 → สิ้นเดือน) ยังไม่ได้เลื่อนวันที่ชนวันหยุด'}
      foot={<React.Fragment><button type="button" className="btn" onClick={onClose}>ยกเลิก</button><span style={{ flex: 1, alignSelf: 'center', fontSize: 12.5, color: '#C23B2B' }}>{bad.length ? 'กรอกวันที่ให้ครบ และวันจ่ายต้องไม่ก่อนวันตัดรอบ: ' + [...new Set(bad)].join(', ') : ''}</span><button type="button" className="btn btn-primary" disabled={!!bad.length} onClick={save}>บันทึก</button></React.Fragment>}>
      <div className="sn-seg" role="tablist">{SN_TYPES.concat(['hol']).map(t => <button key={t} type="button" role="tab" aria-selected={k === t} onClick={() => setK(t)}>{SN_TLONG[t]} <b>{d[t].length}</b></button>)}</div>
      <div className="sn-edrows">
        <div className="sn-edr" style={{ fontSize: 12, color: 'var(--ink-500)' }}><span>{hol ? 'ตั้งแต่' : k === 'ctr' ? 'วันสุดท้ายที่รับวางบิล' : 'วันตัดรอบ'}</span><span>{hol ? 'ถึง' : 'วันจ่าย'}</span><span>{hol ? 'ชื่อวันหยุด' : 'วันจ่ายเดิม (ถ้าเลื่อน)'}</span><span /></div>
        {d[k].map((r, i) => (
          <div key={i} className="sn-edr">
            <DateInput value={r[0]} onChange={v => upd(i, 0, v)} /><DateInput value={r[1]} onChange={v => upd(i, 1, v)} />
            {hol ? <input className="input" aria-label="ชื่อวันหยุด" value={r[2] || ''} onChange={e => upd(i, 2, e.target.value)} /> : <DateInput value={r[2]} onChange={v => upd(i, 2, v)} />}
            <button type="button" className="sh-del" aria-label="ลบแถวนี้" title="ลบแถวนี้" onClick={() => setD({ ...d, [k]: d[k].filter((_, n) => n !== i) })}><ShIcon d="x" size={14} sw={2.2} /></button>
          </div>
        ))}
      </div>
      <button type="button" className="btn" style={{ alignSelf: 'flex-start' }} onClick={() => setD({ ...d, [k]: d[k].concat([['', '', '']]) })}>+ เพิ่มแถว</button>
    </SnDialog>
  );
}

function PayCalendarPage({ data, go, toast }) {
  const zone = shZone('news');
  const ix = useSnCal(data);
  const years = snCalYears();
  const today = shToday(), ty = +today.slice(0, 4);
  const [from] = shState(() => snTake('cal'));
  const [y, setY] = shState(() => (years.includes(ty) ? ty : years.find(v => v > ty) || years[years.length - 1]));
  const [view, setView] = shState(from && from.f === 'hol' ? 'year' : 'month');
  const [f, setF] = shState(from && from.f && from.f !== 'hol' ? from.f : 'all');
  const [showH, setShowH] = shState(true);
  const firstOf = (yy) => (yy === ty ? today : Object.keys(ix.ev).filter(d => d.slice(0, 4) === String(yy) && ix.ev[d].some(e => e.kind !== 'hol' && e.kind !== 'bill')).sort()[0] || yy + '-01-01');
  const [sel, setSel] = shState(() => (from && from.d) || firstOf(y));
  const [m, setM] = shState(() => +sel.slice(5, 7) - 1);
  const [edit, setEdit] = shState(false);
  const cal = snCalLoad(y);
  const manager = snCan('canManageUsers');
  const pick = (d) => { setSel(d); setM(+d.slice(5, 7) - 1); if (+d.slice(0, 4) !== y) setY(+d.slice(0, 4)); };
  const move = (n) => { const i = m + n, ny = y + Math.floor(i / 12); setM((i + 12) % 12); setY(ny); };
  const wantFocus = shRef(false);
  const key = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    let d = null;
    if (step) d = snAdd(sel, step);
    else if (e.key === 'PageUp' || e.key === 'PageDown') { const x = snDate(sel), n = e.key === 'PageUp' ? -1 : 1, last = new Date(x.getFullYear(), x.getMonth() + n + 1, 0).getDate(); d = shISOd(new Date(x.getFullYear(), x.getMonth() + n, Math.min(x.getDate(), last))); }
    if (d) { e.preventDefault(); wantFocus.current = true; pick(d); }
  };
  shEffect(() => { if (wantFocus.current) { wantFocus.current = false; const b = document.getElementById('sn-' + sel); b && b.focus(); } }, [sel]);
  const cells = (mm) => { const n = new Date(y, mm + 1, 0).getDate(), pad = new Date(y, mm, 1).getDay(); return Array(pad).fill(null).concat(Array.from({ length: n }, (_, i) => shISOd(new Date(y, mm, i + 1)))); };
  const cls = (d) => (snDate(d).getDay() === 0 ? ' sun' : '') + (showH && ix.hol[d] ? ' hol' : '') + (d === sel ? ' on' : '') + (d === today ? ' now' : '');
  const lab = (d, evs) => snF(d) + (evs.length ? ' · ' + evs.map(e => e.t).join(' · ') : '');
  const evs = snEvents(ix, sel, f, true);
  const hols = Object.keys(ix.hol).filter(d => d.slice(0, 7) === sel.slice(0, 7)).sort();
  const rounds = (f === 'all' ? SN_TYPES : [f]).map(k => ({ k, r: ix.cyc.find(c => c.k === k && c.cut >= sel) }));
  const nav = (n) => <button type="button" className="sh-tb sh-sq" style={{ width: 34, height: 34 }} aria-label={n < 0 ? 'ก่อนหน้า' : 'ถัดไป'} onClick={() => (view === 'year' ? setY(y + n) : move(n))}><ShIcon d="right" size={16} sw={2.2} style={n < 0 ? { transform: 'rotate(180deg)' } : undefined} /></button>;
  return (
    <div className="page sh-page">
      <ShPageHead zone={zone} title={'ปฏิทินรอบจ่าย & วันหยุด ' + y} sub="กดวันที่เพื่อดูว่ามีตัดรอบ จ่ายเงิน หรือวันหยุดอะไร และถ้าส่งเอกสารวันนั้นจะได้จ่ายวันไหน">
        {manager && <button type="button" className="btn" onClick={() => setEdit(true)}><ShIcon d="edit" size={14} />{cal ? 'แก้ไขปฏิทิน' : 'สร้างปฏิทินปี ' + y}</button>}
      </ShPageHead>
      {from && from.ann && <div className="sn-note"><span style={{ flex: 1 }}>เปิดจากประกาศ <b>{from.ann.no}</b> · {from.ann.title}</span><button type="button" className="sh-lnk" onClick={() => { snHandoff.ann = from.ann.id; go('announce'); }}>กลับไปที่ประกาศ</button></div>}
      {!cal && <div className="sn-note">ยังไม่มีปฏิทินของปี {y}{manager ? ' — กด “สร้างปฏิทินปี ' + y + '” เพื่อเริ่มจากกติกาปกติ' : ' — รอหัวหน้าการเงินตั้งค่า'}</div>}
      {cal && !cal.saved && <div className="sn-note"><span style={{ flex: 1 }}><b>ปฏิทินปี {y} ยังไม่ได้ยืนยัน</b> — วันที่ชุดนี้มาจากแบบที่ออกแบบไว้ ตรวจกับประกาศฉบับจริงก่อนใช้อ้างอิง</span>
        {manager && <button type="button" className="btn btn-sm" onClick={() => { if (!confirm('ยืนยันว่าตรวจวันที่ของปี ' + y + ' กับประกาศฉบับจริงแล้ว?')) return; const { nor, urg, ctr, hol } = cal; WTPOverride.setRaw('pay.cal.' + y, JSON.stringify({ nor, urg, ctr, hol, by: snMe(), at: new Date().toISOString() })); toast('ยืนยันปฏิทินปี ' + y + ' แล้ว'); }}>ตรวจแล้ว ยืนยันใช้</button>}</div>}
      <div className="sh-cols" style={{ gap: 14 }}>
        <section className="sh-box sn-cal" aria-label="ปฏิทิน" onKeyDown={key}>
          <div className="sn-calhd">
            <div className="sn-seg" role="radiogroup" aria-label="มุมมอง">{[['month', 'รายเดือน'], ['year', 'ทั้งปี']].map(([v, l]) => <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => setView(v)}>{l}</button>)}</div>
            {nav(-1)}<b style={{ fontSize: 17, minWidth: view === 'month' ? 138 : 0, textAlign: 'center' }}>{view === 'month' ? SN_MF[m] + ' ' + y : 'ปี ' + y}</b>{nav(1)}
            <button type="button" className="btn btn-sm" onClick={() => pick(today)}>วันนี้</button>
            <DateInput value={sel} onChange={v => v && pick(v)} size="sm" title="ไปวันที่" />
            <span style={{ flex: 1 }} />
            <div className="sn-seg" role="radiogroup" aria-label="แสดงรอบจ่าย">{['all'].concat(SN_TYPES).map(t => <button key={t} type="button" role="radio" aria-checked={f === t} onClick={() => setF(t)}>{SN_TNAME[t]}</button>)}</div>
          </div>
          {view === 'month' ? (
            <div role="grid" aria-label={SN_MF[m] + ' ' + y} className="sn-grid">
              {SN_WD.map((w, i) => <span key={w} role="columnheader" className={'sn-wh' + (i ? '' : ' sun')}><i>{w}</i><em>{SN_WS[i]}</em></span>)}
              {cells(m).map((d, i) => { if (!d) return <span key={'p' + i} className="sn-pad" />; const l = snEvents(ix, d, f, showH); return (
                <button key={d} id={'sn-' + d} type="button" role="gridcell" className={'sn-day' + cls(d)} aria-selected={d === sel} aria-label={lab(d, l)} title={lab(d, l)} tabIndex={d === sel ? 0 : -1} onClick={() => pick(d)}>
                  <span className="sn-n">{+d.slice(8)}</span>
                  {l.map((e, n) => <span key={n} className={'sn-chip k-' + e.kind}>{snChip(e)}</span>)}
                  <span className="sn-dots" aria-hidden="true">{l.map((e, n) => <i key={n} className={'k-' + e.kind} />)}</span>
                </button>); })}
            </div>
          ) : (
            <div className="sn-year">
              {SN_MF.map((name, mm) => (
                <div key={mm}>
                  <button type="button" className="sn-ym" title={'เปิดเดือน' + name} onClick={() => { setM(mm); setView('month'); }}>{name}</button>
                  <div className="sn-yg">
                    {SN_WS.map((w, i) => <span key={w} className={'sn-yw' + (i ? '' : ' sun')}>{w}</span>)}
                    {cells(mm).map((d, i) => { if (!d) return <span key={'p' + i} />; const l = snEvents(ix, d, f, showH).filter(e => e.kind !== 'hol'); return (
                      <button key={d} id={'sn-' + d} type="button" className={'sn-yd' + cls(d) + (l.length ? ' ev' : '')} aria-label={lab(d, snEvents(ix, d, f, showH))} title={lab(d, snEvents(ix, d, f, showH))} tabIndex={d === sel ? 0 : -1} onClick={() => pick(d)}>{+d.slice(8)}<span className="sn-yb" aria-hidden="true">{l.slice(0, 3).map((e, n) => <i key={n} className={'k-' + e.kind} />)}</span></button>); })}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="sn-lgd">
            {[['cut', 'ตัดรอบ'], ['pay', 'จ่ายเงิน'], ['bill', 'รับวางบิล'], ['move', 'วันจ่ายเดิมที่เลื่อน'], ['hol', 'วันหยุดบริษัท']].map(([k, l]) => <span key={k}><i className={'k-' + k} />{l}</span>)}
            <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}><input type="checkbox" checked={showH} onChange={e => setShowH(e.target.checked)} />แสดงวันหยุดบริษัท</label>
          </div>
        </section>
        <aside className="sh-aside" style={{ flexBasis: 300 }}>
          <section className="sh-box sn-det" aria-live="polite">
            <div><span className="sn-mut">วันที่เลือก</span><b style={{ display: 'block', fontSize: 17 }}>{snF(sel)}</b></div>
            {evs.map((e, i) => <div key={i} className="sn-ev"><i className={'k-' + e.kind} /><span><b>{e.t}</b><em>{e.d}</em></span></div>)}
            {!evs.length && <span className="sn-mut">{snCalLoad(+sel.slice(0, 4)) ? 'ไม่มีรายการในวันนี้' : 'ยังไม่มีปฏิทินของปีนี้'}</span>}
            <div className="sn-calc">
              <span className="sn-mut">ถ้าส่งเอกสารวันที่ {snS(sel)}</span>
              <table><thead><tr><th>ประเภท</th><th>ตัดรอบ</th><th>วันจ่าย</th></tr></thead>
                <tbody>{rounds.map(({ k, r }) => <tr key={k}><td><i style={{ background: SN_TCOL[k] }} />{SN_TLONG[k]}</td><td>{r ? snS(r.cut) : '—'}</td><td><b>{r ? snS(r.pay) + (r.pay.slice(0, 4) !== sel.slice(0, 4) ? ' ' + r.pay.slice(0, 4) : '') : 'ยังไม่มีรอบ'}</b></td></tr>)}</tbody></table>
              {ix.hol[sel] && <span className="sn-mut">วันนี้เป็นวันหยุดบริษัท</span>}
            </div>
            <div className="sn-calc">
              <span className="sn-mut">วันหยุดเดือน{SN_MF[+sel.slice(5, 7) - 1]} · {hols.length} วัน</span>
              {hols.map(d => <button key={d} type="button" className="sh-row" style={{ fontSize: 13, padding: '4px 6px' }} onClick={() => pick(d)}><span style={{ minWidth: 64, color: '#C62828', fontWeight: 600 }}>{snS(d)}</span><span style={{ flex: 1 }}>{ix.hol[d]}</span></button>)}
            </div>
            {cal && cal.saved && cal.by && <span className="sn-mut">ตั้งค่าโดย {cal.by} · {snL(shISO(cal.at))}</span>}
          </section>
        </aside>
      </div>
      {edit && <SnCalEditor year={y} cal={cal} toast={toast} onClose={() => setEdit(false)} />}
    </div>
  );
}

/* ══ ประกาศ ═══════════════════════════════════════════════════════════════ */
const SN_CAT = { pay: ['รอบจ่าย', '#1F56B8', '#EAF2FF'], hol: ['วันหยุด', '#C23B2B', '#FDECEA'], rule: ['ระเบียบ / แนวปฏิบัติ', '#5B21B6', '#F1ECFF'], notice: ['แจ้งเพื่อทราบ', '#8A5A00', '#FFF8EC'], internal: ['ภายในฝ่าย', '#177A4D', '#E6F7EE'] };
const SN_ST = { live: ['ใช้อยู่', '#177A4D', '#E6F7EE'], soon: ['จะมีผล', '#1F56B8', '#EAF2FF'], old: ['หมดอายุ', '#6C756F', '#EEF2EF'], rep: ['ถูกแทนที่', '#6C756F', '#EEF2EF'] };
const SN_AUD = ['ทุกฝ่าย', 'ร้านค้าและผู้รับเหมา', 'ภายในฝ่ายการเงิน', 'ผู้บริหาร'];
const SN_ISS = ['ฝ่ายการเงิน (FIN)', 'ฝ่ายบุคคล (HRD)', 'ฝ่ายบัญชี (ACC)', 'ผู้บริหาร'];
function snStatus(a, rows) {
  const t = shToday();
  if (rows.some(x => x.rep === a.id && x.eff && x.eff <= t)) return 'rep';
  if (a.eff && a.eff > t) return 'soon';
  if (a.until && a.until < t) return 'old';
  return 'live';
}
let snAnnCache = null;   // เปิดหน้าซ้ำเห็นของเดิมทันที แล้วค่อยโหลดทับ
function useSnAnn() {
  const [s, setS] = shState({ rows: snAnnCache || [], loading: !snAnnCache, err: null });
  const load = () => {
    const p = window.WTPData && WTPData.tableRows ? WTPData.tableRows('announcements') : Promise.reject({ kind: 'no-table' });
    return p.then(rows => { rows.sort((a, b) => String(b.date || b.eff || '').localeCompare(String(a.date || a.eff || ''))); snAnnCache = rows; setS({ rows, loading: false, err: null }); },
      err => setS(o => ({ rows: o.rows, loading: false, err })));
  };
  shEffect(() => { load(); }, []);
  return { ...s, reload: load };
}
const snWhen = (a) => (a.eff ? 'มีผล ' + snL(a.eff) : '') + (a.until ? ' – ' + snL(a.until) : a.eff ? ' เป็นต้นไป' : '');
const SnTag = ({ d }) => <span className="sh-chip" style={{ fontSize: 11.5, color: d[1], background: d[2] }}>{d[0]}</span>;

function SnAnnForm({ row, rows, onClose, onSaved, toast }) {
  const [a, setA] = shState(row || { no: '', title: '', cat: 'notice', aud: SN_AUD[0], issuer: SN_ISS[0], signer: '', date: shToday(), eff: shToday(), until: '', pin: false, cal: '', rep: '' });
  const [file, setFile] = shState(null);
  const [busy, setBusy] = shState(false);
  const [msg, setMsg] = shState('');
  const [over, setOver] = shState(false);
  const set = (k, v) => setA({ ...a, [k]: v });
  const take = (f) => {
    if (!f) return;
    if (!/\.pdf$/i.test(f.name)) return setMsg('รับเฉพาะไฟล์ .pdf');
    if (f.size > 20 * 1024 * 1024) return setMsg('ไฟล์เกิน 20 MB');
    setMsg(''); setFile(f);
  };
  const save = async () => {
    const no = a.no.trim(), title = a.title.trim();
    if (!no || !title || !a.eff) return setMsg('กรอกเลขที่ เรื่อง และวันที่มีผลให้ครบ');
    if (a.until && a.until < a.eff) return setMsg('วันสิ้นสุดต้องไม่ก่อนวันที่มีผล');
    if (!file && !a.pdf) return setMsg('แนบไฟล์ PDF ฉบับลงนาม');
    if (rows.some(x => x.id !== a.id && String(x.no).trim() === no)) return setMsg('มีประกาศเลขที่นี้อยู่แล้ว');
    setBusy(true); setMsg('');
    const id = a.id || 'ann' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    let up = null;
    try {
      if (file) {
        up = id + '/' + Date.now() + '.pdf';
        await WTPData.fileUpload('announcements', up, new File([file], 'a.pdf', { type: 'application/pdf' }));
      }
      const log = { t: new Date().toISOString(), x: (row ? (file ? 'เปลี่ยนไฟล์ PDF' : 'แก้รายละเอียด') : 'อัปโหลด PDF') + ' · ' + snMe() };
      await WTPData.tableSave('announcements', { ...a, id, no, title, pdf: file ? { path: up, n: file.name, kb: Math.round(file.size / 1024) } : a.pdf, hist: (a.hist || []).concat([log]) });
      if (file && a.pdf) WTPData.fileRemove('announcements', a.pdf.path);
      toast(row ? 'บันทึกประกาศแล้ว' : 'เพิ่มประกาศแล้ว'); onSaved(id);
    } catch (e) {
      if (up) WTPData.fileRemove('announcements', up);   // บันทึกแถวไม่ผ่าน = ไม่ทิ้งไฟล์ลอยไว้
      setMsg(snErrText(e)); setBusy(false);
    }
  };
  const F = (l, el, span) => <label className="sn-f" style={span ? { gridColumn: '1 / -1' } : undefined}><span>{l}</span>{el}</label>;
  const T = (k, ph) => <input className="input" value={a[k] || ''} placeholder={ph} onChange={e => set(k, e.target.value)} />;
  const S = (k, opts) => <select className="input" value={a[k] || ''} onChange={e => set(k, e.target.value)}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>;
  const nm = file ? file.name : a.pdf && a.pdf.n;
  return (
    <SnDialog title={row ? 'แก้ไขประกาศ' : 'เพิ่มประกาศ'} sub="1 ประกาศ = ไฟล์ PDF ฉบับลงนาม 1 ไฟล์" onClose={busy ? () => {} : onClose}
      foot={<React.Fragment><button type="button" className="btn" disabled={busy} onClick={onClose}>ยกเลิก</button><span role="alert" style={{ flex: 1, alignSelf: 'center', fontSize: 12.5, color: '#C23B2B' }}>{msg}</span><button type="button" className="btn btn-primary" disabled={busy} onClick={save}>{busy ? 'กำลังบันทึก…' : 'บันทึก'}</button></React.Fragment>}>
      <label className={'sn-drop' + (over ? ' is-over' : '')} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }}>
        <ShIcon d="upload" size={20} /><b>{nm || 'ลากไฟล์ PDF มาวาง หรือกดเลือกไฟล์'}</b><span>{nm ? 'กดเพื่อเปลี่ยนไฟล์' : 'รับเฉพาะ .pdf ไม่เกิน 20 MB'}</span>
        <input type="file" accept=".pdf,application/pdf" onChange={e => take(e.target.files[0])} /></label>
      <div className="sn-form">
        {F('เลขที่ประกาศ *', T('no', 'ตามที่พิมพ์ในเอกสาร'))}{F('หมวด', S('cat', Object.keys(SN_CAT).map(k => [k, SN_CAT[k][0]])))}
        {F('เรื่อง *', T('title'), 1)}
        {F('ประกาศ ณ วันที่', <DateInput value={a.date} onChange={v => set('date', v)} />)}{F('ผู้ลงนาม', T('signer', 'เช่น กรรมการผู้จัดการ'))}
        {F('มีผลตั้งแต่ *', <DateInput value={a.eff} onChange={v => set('eff', v)} />)}{F('ถึงวันที่ (เว้นว่าง = จนกว่าจะเปลี่ยน)', <DateInput value={a.until} onChange={v => set('until', v)} />)}
        {F('ออกโดย', S('issuer', SN_ISS.map(x => [x, x])))}{F('แจ้งถึง', S('aud', SN_AUD.map(x => [x, x])))}
        {F('ใช้แทนประกาศเดิม', S('rep', [['', '— ไม่ได้แทนฉบับไหน —']].concat(rows.filter(x => x.id !== a.id).map(x => [x.id, x.no + ' · ' + x.title]))))}
        {F('เกี่ยวกับปฏิทิน', S('cal', [['', '— ไม่เกี่ยว —'], ['all', 'รอบจ่ายทั้งหมด'], ['ctr', SN_TLONG.ctr], ['nor', SN_TLONG.nor], ['urg', SN_TLONG.urg], ['hol', SN_TLONG.hol]]))}
        <label style={{ gridColumn: '1 / -1', display: 'flex', gap: 8, fontSize: 13.5, cursor: 'pointer' }}><input type="checkbox" checked={!!a.pin} onChange={e => set('pin', e.target.checked)} />ปักหมุดไว้บนหน้ารวมประกาศ</label>
      </div>
    </SnDialog>
  );
}

function SnAnnView({ a, rows, onClose, onEdit, onDeleted, go, toast }) {
  const [pdf, setPdf] = shState({ url: '', err: '' });
  const fr = shRef(null);
  shEffect(() => {
    let url = '', dead = false;
    WTPData.fileDownload('announcements', a.pdf && a.pdf.path).then(b => { if (dead) return; url = URL.createObjectURL(new Blob([b], { type: 'application/pdf' })); setPdf({ url, err: '' }); }, e => !dead && setPdf({ url: '', err: snErrText(e) }));
    return () => { dead = true; if (url) URL.revokeObjectURL(url); };
  }, [a.id]);
  const st = snStatus(a, rows), old = rows.find(x => x.id === a.rep), by = rows.find(x => x.rep === a.id);
  const del = () => {
    if (!confirm('ลบประกาศ ' + a.no + ' ออกจากทะเบียนถาวร พร้อมไฟล์ PDF?\nประกาศที่เลิกใช้แล้วไม่ต้องลบ — ใส่วันสิ้นสุด หรือเพิ่มฉบับใหม่ที่ใช้แทน')) return;
    WTPData.tableDelete('announcements', a.id).then(() => { if (a.pdf) WTPData.fileRemove('announcements', a.pdf.path); toast('ลบประกาศแล้ว'); onDeleted(); }, e => toast(snErrText(e)));
  };
  const meta = [['ประกาศ ณ', snL(a.date)], ['มีผล', snL(a.eff) + (a.until ? ' – ' + snL(a.until) : ' เป็นต้นไป')], ['ออกโดย', a.issuer], ['ผู้ลงนาม', a.signer], ['แจ้งถึง', a.aud], ['ใช้แทน', old && old.no], ['ถูกแทนด้วย', by && by.no]].filter(x => x[1]);
  return (
    <SnDialog title={a.title} sub={a.no} width={1080} onClose={onClose}
      foot={<React.Fragment>{snCan('canDelete') && <button type="button" className="btn btn-danger" onClick={del}>ลบ</button>}<span style={{ flex: 1 }} />{snCan('canEdit') && <button type="button" className="btn" onClick={onEdit}>แก้ไข</button>}
        {pdf.url && <a className="btn" href={pdf.url} target="_blank" rel="noopener">เปิดแท็บใหม่</a>}{pdf.url && <a className="btn btn-primary" href={pdf.url} download={(a.pdf && a.pdf.n) || a.no + '.pdf'}>ดาวน์โหลด</a>}</React.Fragment>}>
      <div className="sn-view">
        <div className="sn-pdf">{pdf.url ? <iframe ref={fr} title={'PDF ' + a.no} src={pdf.url} /> : <span role="status">{pdf.err || 'กำลังเปิดไฟล์…'}</span>}</div>
        <div className="sn-side">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}><SnTag d={SN_CAT[a.cat] || SN_CAT.notice} /><SnTag d={SN_ST[st]} />{a.pin && <SnTag d={['ปักหมุด', '#8A5A00', '#FFF4DE']} />}</div>
          <table>{<tbody>{meta.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody>}</table>
          {a.cal && <button type="button" className="btn" onClick={() => { snHandoff.cal = { f: a.cal, ann: a }; go('pay_calendar'); }}><ShIcon d="calendar" size={15} />เปิดในปฏิทิน</button>}
          <div><b style={{ fontSize: 12.5 }}>ประวัติ</b>{(a.hist || []).map((h, i) => <span key={i} className="sn-mut" style={{ display: 'block' }}>{snL(shISO(h.t))} · {h.x}</span>)}</div>
        </div>
      </div>
    </SnDialog>
  );
}
function SnErrBox({ err, retry }) {
  return <div className="sn-note" role="alert"><span style={{ flex: 1 }}>{err.kind === 'no-table' ? <React.Fragment><b>ทะเบียนประกาศยังไม่เปิดใช้</b> — {snCan('canManageUsers') ? 'ต้องรันไฟล์ supabase/shell-extras.sql ใน Supabase หนึ่งครั้งก่อน' : 'รอหัวหน้าการเงินเปิดใช้ในฐานข้อมูล'}</React.Fragment> : 'โหลดประกาศไม่สำเร็จ — ' + snErrText(err)}</span><button type="button" className="btn btn-sm" onClick={retry}>ลองใหม่</button></div>;
}
const SnAnnCard = ({ a, rows, onOpen }) => {
  const c = SN_CAT[a.cat] || SN_CAT.notice, st = snStatus(a, rows);
  return (
    <button type="button" className="sn-ann" style={st === 'old' || st === 'rep' ? { opacity: .72 } : undefined} title={'เปิด PDF ' + a.no} onClick={onOpen}>
      <span className="sn-thumb" aria-hidden="true"><i style={{ width: '60%', background: c[1] }} /><i style={{ width: '82%' }} /><i /><i /><i style={{ width: '72%' }} /><b>PDF</b></span>
      <span className="sn-annb"><span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><b style={{ fontSize: 12.5, color: '#1B6B38' }}>{a.no}</b>{a.pin && <ShIcon d="star" size={13} fill="#F5B83D" style={{ color: '#D4930F' }} />}<span style={{ marginLeft: 'auto' }}><SnTag d={SN_ST[st]} /></span></span>
        <b className="sh-clamp" style={{ fontSize: 14, lineHeight: 1.45 }}>{a.title}</b>
        <span className="sn-mut" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}><SnTag d={c} />{snWhen(a)}</span></span>
    </button>
  );
};

function AnnouncePage({ go, toast }) {
  const { rows, loading, err, reload } = useSnAnn();
  const [st, setSt] = shState('all'), [cat, setCat] = shState(''), [q, setQ] = shState('');
  const [open, setOpen] = shState(() => snTake('ann'));
  const [form, setForm] = shState(null);   // {} = เพิ่มใหม่ · { row } = แก้
  const n = (k) => rows.filter(a => snStatus(a, rows) === k).length;
  const s = q.trim().toLowerCase();
  const list = rows.filter(a => (st === 'all' || snStatus(a, rows) === st) && (!cat || a.cat === cat) && (!s || [a.no, a.title, a.signer, a.issuer].join(' ').toLowerCase().includes(s)));
  const years = [...new Set(list.map(a => String(a.date || a.eff || '').slice(0, 4)))];
  const cur = rows.find(a => a.id === open);
  const close = shMemo(() => () => setOpen(null), []);
  return (
    <div className="page sh-page">
      <ShPageHead zone={shZone('news')} title="ประกาศภายในฝ่าย" sub="เก็บไฟล์ประกาศ PDF ฉบับลงนามของฝ่าย กดที่ประกาศเพื่อเปิดอ่านได้ทันที">
        <button type="button" className="btn" onClick={() => go('pay_calendar')}><ShIcon d="calendar" size={15} />ปฏิทินรอบจ่าย</button>
        {snCan('canEdit') && !err && <button type="button" className="btn btn-primary" onClick={() => setForm({})}><ShIcon d="upload" size={15} />เพิ่มประกาศ</button>}
      </ShPageHead>
      {err && <SnErrBox err={err} retry={reload} />}
      <section className="sh-box" aria-label="ทะเบียนประกาศ">
        <div className="sn-calhd" style={{ padding: 0 }}>
          <b style={{ fontSize: 16 }}>ทะเบียนประกาศ</b>
          <div className="sn-seg" role="group" aria-label="สถานะ">{[['all', 'ทั้งหมด', rows.length]].concat(Object.keys(SN_ST).map(k => [k, SN_ST[k][0], n(k)])).map(([k, l, c]) => <button key={k} type="button" aria-pressed={st === k} onClick={() => setSt(k)}>{l} <b>{c}</b></button>)}</div>
          <select className="input" style={{ width: 'auto' }} aria-label="หมวด" value={cat} onChange={e => setCat(e.target.value)}><option value="">ทุกหมวด</option>{Object.keys(SN_CAT).map(k => <option key={k} value={k}>{SN_CAT[k][0]}</option>)}</select>
          <input className="input" type="search" style={{ flex: '1 1 200px', width: 'auto' }} aria-label="ค้นหาประกาศ" placeholder="ค้นหา เลขที่ / เรื่อง / ผู้ลงนาม" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        {years.map(y => (
          <div key={y} className="sh-sec" style={{ gap: 10, marginTop: 6 }}><b style={{ fontSize: 13.5 }}>{y ? 'ปี ' + y : 'ไม่ระบุวันที่'}</b>
            <div className="sn-anns">{list.filter(a => String(a.date || a.eff || '').slice(0, 4) === y).map(a => <SnAnnCard key={a.id} a={a} rows={rows} onOpen={() => setOpen(a.id)} />)}</div></div>
        ))}
        {!list.length && <div className="sn-empty">{loading ? 'กำลังโหลด…' : rows.length ? 'ไม่มีประกาศตามตัวกรองนี้' : 'ยังไม่มีประกาศ'}</div>}
      </section>
      {cur && !form && <SnAnnView a={cur} rows={rows} go={go} toast={toast} onClose={close} onEdit={() => setForm({ row: cur })} onDeleted={() => { setOpen(null); reload(); }} />}
      {form && <SnAnnForm row={form.row} rows={rows} toast={toast} onClose={() => setForm(null)} onSaved={() => { setForm(null); reload(); }} />}
    </div>
  );
}

/* ── หน้ารวม ประกาศ & ปฏิทิน ─────────────────────────────────────────────── */
function NewsHubPage({ data, go }) {
  const zone = shZone('news');
  const seeAnn = shCan('announce'), seeCal = shCan('pay_calendar');
  const { rows, err, loading } = useSnAnn();
  const ix = useSnCal(data);
  const t = shToday();
  const live = rows.filter(a => snStatus(a, rows) === 'live'), soon = rows.filter(a => snStatus(a, rows) === 'soon');
  const pins = rows.filter(a => a.pin && ['live', 'soon'].includes(snStatus(a, rows)));
  const nextCut = ix.cyc.filter(c => c.cut >= t)[0], nextPay = ix.cyc.filter(c => c.pay >= t).sort((a, b) => a.pay.localeCompare(b.pay))[0];
  const coming = []; Object.keys(ix.ev).filter(d => d >= t).sort().some(d => { ix.ev[d].forEach(e => { if (e.kind !== 'bill' && e.kind !== 'move') coming.push([d, e]); }); return coming.length >= 6; });
  const openCal = (x) => { snHandoff.cal = x; go('pay_calendar'); };
  const kpis = [
    seeAnn && ['ประกาศที่ใช้อยู่ตอนนี้', '#1F9D63', 'mega', err ? '—' : live.length + ' ฉบับ', err ? 'ยังโหลดไม่ได้' : 'จะมีผลอีก ' + soon.length + ' ฉบับ', () => go('announce')],
    seeCal && ['ตัดรอบถัดไป', '#E0A800', 'clock', nextCut ? snS(nextCut.cut) : '—', nextCut ? SN_TLONG[nextCut.k] + ' · จ่าย ' + snS(nextCut.pay) : 'ยังไม่มีปฏิทิน', () => openCal(nextCut && { d: nextCut.cut })],
    seeCal && ['วันจ่ายถัดไป', '#2A6FDB', 'pay', nextPay ? snS(nextPay.pay) : '—', nextPay ? SN_TLONG[nextPay.k] : 'ยังไม่มีปฏิทิน', () => openCal(nextPay && { d: nextPay.pay })],
  ].filter(Boolean);
  const cals = [['hol', 'calendar', 'วันหยุดประจำปี'], ['ctr', 'folder', 'วางบิล 1–6 → จ่ายสิ้นเดือน'], ['nor', 'sync', 'ตัดรอบ 5 / 20 → จ่ายกลางเดือน / สิ้นเดือน'], ['urg', 'clock', 'ตัดรอบวันจันทร์ → จ่ายวันศุกร์']];
  return (
    <div className="page sh-page">
      <ShPageHead zone={zone} title={zone.name} sub={zone.desc} />
      <section className="sh-hero" style={{ background: zone.tint }}><span className="sh-bub" style={{ right: -60, top: -80, width: 260, height: 260, opacity: .4 }} />
        <div className="sh-kpis">{kpis.map(([l, c, ic, v, sub, f]) => (
          <button key={l} type="button" className="sh-kpi" onClick={f} style={{ background: `linear-gradient(150deg, color-mix(in srgb, ${c} 13%, transparent) 0%, transparent 70%), #FFFFFF`, borderColor: `color-mix(in srgb, ${c} 24%, #E5EDE7)` }}>
            <span className="sh-kic" style={{ background: c }}><ShIcon d={ic} size={17} /></span><span className="sh-kl">{l}</span><span className="sh-kv">{v}</span><span className="sh-ks">{sub}</span></button>))}</div>
      </section>
      <div className="sh-cols">
        <div className="sh-colmain">
          {shZoneGroups('news').map(g => <ShMenuCards key={g.key} g={g} zone={zone} go={go} />)}
          {seeAnn && <section className="sh-sec"><div className="sh-sech"><h2 className="sh-h">ประกาศที่ปักหมุด</h2><button type="button" className="sh-lnk" onClick={() => go('announce')}>ดูทั้งหมด</button></div>
            <div className="sn-anns">{pins.map(a => <SnAnnCard key={a.id} a={a} rows={rows} onOpen={() => { snHandoff.ann = a.id; go('announce'); }} />)}</div>
            {!pins.length && <div className="sn-empty">{loading ? 'กำลังโหลด…' : err ? snErrText(err) : 'ยังไม่มีประกาศที่ปักหมุด'}</div>}</section>}
        </div>
        {seeCal && <aside className="sh-aside" style={{ flexBasis: 300 }}>
          <section className="sh-box"><h2 className="sh-h" style={{ fontSize: 17 }}>วันสำคัญที่จะถึง</h2>
            {coming.slice(0, 6).map(([d, e], i) => <button key={i} type="button" className="sh-wait" onClick={() => openCal({ d })}><span className={'sn-dt k-' + e.kind}>{snS(d)}</span><span><b>{e.t}</b><em>{e.kind === 'hol' ? snF(d) : e.d}</em></span></button>)}
            {!coming.length && <span className="sn-mut">ยังไม่มีปฏิทินของช่วงถัดไป</span>}</section>
          <section className="sh-box"><h2 className="sh-h" style={{ fontSize: 17 }}>เปิดปฏิทินแต่ละแบบ</h2>
            {cals.map(([k, ic, s]) => <button key={k} type="button" className="sh-wait" onClick={() => openCal({ f: k })}><span style={{ background: SN_TCOL[k], color: '#fff' }}><ShIcon d={ic} size={17} /></span><span><b>{SN_TLONG[k]}</b><em>{s}</em></span></button>)}</section>
        </aside>}
      </div>
    </div>
  );
}

Object.assign(window, { AnnouncePage, PayCalendarPage, NewsHubPage, SnDialog });
