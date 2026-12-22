// app/page_hubs.jsx — หน้าหลัก (#home) · หน้ารวมของแต่ละด้านงาน (#zone_*) · หน้าเข้าสู่ระบบ (2026-12-22 · ตามแบบดีไซน์ใหม่)
//   ศูนย์แจ้งเตือนการเงิน (หน้าหลักเดิม) ย้ายไป #alerts — ยังอยู่ใน page_home.jsx
// ★ ตัวเลขทุกตัวคิดจากข้อมูลจริงใน data และแสดงเฉพาะหน้าที่ผู้ใช้เปิดได้ (shCan) — ใช้ตัวคำนวณเดิมของหน้าต้นทาง ห้ามคิดสูตรใหม่

/* ── หัวหน้า: ไอคอน + ชื่อ + (i) + วันที่ ───────────────────────────────── */
function ShPageHead({ zone, title, sub, children }) {
  return (
    <header className="sh-ph">
      <span className="sh-phic" style={{ background: zone.tint, color: zone.fg }}><ShIcon d={zone.icon} size={22} /></span>
      <div className="sh-pht">
        <h1>{title}</h1>
        {sub && <span className="sh-info"><button type="button" aria-label={sub}><ShIcon d="info" size={15} /></button><span role="tooltip">{sub}</span></span>}
      </div>
      <div className="sh-pha">{children}<span className="sh-date">{shTodayLabel()}</span></div>
    </header>
  );
}

/* ── ตัวเลขของหน้ารวม ─────────────────────────────────────────────────── */
const shMoney = (n) => fmtMoney(n, { compact: true });
const shSum = (list, f) => list.reduce((s, x) => s + (Number(f(x)) || 0), 0);
function shFigures(data) {
  const t = shToday(), d7 = shAddDays(7), d30 = shAddDays(30), d60 = shAddDays(60);
  const now = new Date();
  const mEnd = shISOd(new Date(now.getFullYear(), now.getMonth() + 1, 0));
  const memo = {};
  const once = (k, f) => () => (k in memo ? memo[k] : (memo[k] = f()));
  const F = {
    iv: once('iv', () => {
      const open = ivBuildRows(data).filter(r => r.status !== 'paid' && r.balance > 0);
      const exp = open.map(r => ({ r, d: shISO(r.expectedReceive) }));
      const rest = exp.filter(x => x.d >= t && x.d <= mEnd).map(x => x.r);
      return {
        n: open.length, sum: shSum(open, r => r.balance), jobs: new Set(open.map(r => r.jobNo).filter(Boolean)).size,
        rest: rest.length, restSum: shSum(rest, r => r.balance), restNet: shSum(rest, r => r.netExpected),
        today: exp.filter(x => x.d === t).length, late: exp.filter(x => x.d && x.d < t).length,
        issue: open.filter(r => r.status === 'issue').length, insp: open.filter(r => r.status === 'pending_inspection').length,
      };
    }),
    rcp: once('rcp', () => {
      const l = (data.receipts || []).filter(r => shISO(r.receiptDate || r.RECEIPT_DATE) === t);
      return { n: l.length, sum: shSum(l, r => r.netReceived ?? r.grossAmount ?? r.amount) };
    }),
    gt: once('gt', () => {
      const l = (data.guarantees || []).map(r => gtEnrich(r));
      return { n: l.filter(gtIsFollow).length, soon: l.filter(r => r._st === GT_ACTIVE && shISO(r.endDate) >= t && shISO(r.endDate) <= d30).length };
    }),
    ap: once('ap', () => {
      const l = data.payables || [];
      return { n: l.length, sum: shSum(l, a => a.netpayment || a.Amount), late: l.filter(a => { const d = shISO(a.due2 || a.dueDate); return d && d < t; }).length };
    }),
    // คาดจ่ายที่เหลือเดือนนี้ = แผนที่ยังไม่จ่ายจริง · แผนของบิลที่มีใบสำคัญจ่ายแล้วไม่นับ (กติกาเดียวกับ Bank Daily)
    out: once('out', () => {
      const paid = new Set(); (data.pvVouchers || []).forEach(p => pvSettledDocs(p).forEach(x => paid.add(x)));
      const l = (data.forecastEntries || []).filter(e => {
        const f = hpNormFe(e), d = shISO(f.date);
        return f.amt < 0 && hpFePlanned(f) && d >= t && d <= mEnd && !(f.expType === 'AP' && paid.has(String(e.REF_DOC || '').trim()));
      });
      return { n: l.length, sum: Math.abs(shSum(l, e => hpNormFe(e).amt)) };
    }),
    chk: once('chk', () => {
      const l = (data.checks || []).filter(c => normStatus(c.status) === 'pending').map(c => ({ c, d: shISO(c.checkDate) }));
      const w = l.filter(x => x.d >= t && x.d <= d7);
      return { n: w.length, sum: shSum(w, x => x.c.amount), late: l.filter(x => x.d && x.d < t).length };
    }),
    rec: once('rec', () => {
      const defs = rcLoadDefs().filter(d => d.active);
      const due = defs.filter(d => rcDueInMonth(d, now.getFullYear(), now.getMonth() + 1));
      return { n: due.length, sum: shSum(due, d => Math.abs(Number(d.amount) || 0)), soon: rcOccurrences(defs, t, d7).length, blank: defs.filter(d => !(Number(d.amount) || 0)).length };
    }),
    cash: once('cash', () => {
      const w = hpWeekProj(data, t);
      return { n: (data.bankAccounts || []).length, sum: w.cash0, weeks: w.weeks };
    }),
    bal: once('bal', () => shBalanceToday(data)),
    debt: once('debt', () => {
      const act = (data.debtMaster || []).filter(m => m.status === 'Active');
      const thb = act.filter(m => debtCur(m) === 'THB');
      return {
        n: act.length, sum: shSum(thb, debtDisplayBalance), fx: debtFxTotals(act, debtDisplayBalance),
        late: act.filter(m => { const d = shISO(m.maturityDate); return d && d < t; }).length,
        soon: act.filter(m => { const d = shISO(m.maturityDate); return d >= t && d <= d60; }).length,
      };
    }),
    // ดอกเบี้ยค้าง = แถวของเดือนที่ถึงแล้ว (ตารางอัตโนมัติสร้างล่วงหน้าถึงวันครบสัญญา จึงไม่นับเดือนที่ยังไม่ถึง) · เฉพาะบาท
    int: once('int', () => {
      const ym = now.getFullYear() * 100 + now.getMonth() + 1;
      const ms = data.debtMaster || [];
      const isFx = (r) => { const m = ms.find(x => debtRowMatchesContract(r, x)); return m && debtCur(m) !== 'THB'; };
      const l = (data.debtLedger || []).filter(r => Number(r.year) * 100 + Number(r.month) <= ym && interestRemaining(r) > 0.005 && !isFx(r));
      return { n: l.length, sum: shSum(l, interestRemaining), c: new Set(l.map(r => r.contractNo)).size };
    }),
  };
  return F;
}

// [สิทธิ์หน้า, ป้าย, สี, ไอคอน, F → [ค่า, คำอธิบาย]]
const SH_KPIS = {
  receive: [
    ['invoices', 'ลูกหนี้คงค้าง', '#2A6FDB', 'file', F => [shMoney(F.iv().sum), F.iv().n + ' ใบ · ' + F.iv().jobs + ' โครงการ']],
    ['receipts', 'รับแล้ววันนี้', '#1F9D63', 'receive', F => [shMoney(F.rcp().sum), F.rcp().n + ' รายการ']],
    ['invoices', 'คาดรับที่เหลือเดือนนี้', '#E0A21B', 'calendar', F => [shMoney(F.iv().restSum), 'จาก IV ' + F.iv().rest + ' ใบ · สุทธิ ' + shMoney(F.iv().restNet)]],
    ['guarantees', 'หลักค้ำต้องติดตาม', '#E0533F', 'warn', F => [F.gt().n + ' ฉบับ', 'หมดอายุใน 30 วัน ' + F.gt().soon + ' ฉบับ']],
  ],
  pay: [
    ['data_payable', 'เจ้าหนี้คงค้าง', '#F08A4B', 'file', F => [shMoney(F.ap().sum), F.ap().n + ' รายการ']],
    ['data_forecast', 'คาดจ่ายที่เหลือเดือนนี้', '#2A6FDB', 'pay', F => [shMoney(F.out().sum), F.out().n + ' รายการในประมาณการ']],
    ['checks', 'เช็คครบกำหนด 7 วัน', '#E0533F', 'calendar', F => [shMoney(F.chk().sum), F.chk().n + ' ใบ']],
    ['recurring', 'ค่าใช้จ่ายประจำเดือนนี้', '#6B46C1', 'sync', F => [shMoney(F.rec().sum), F.rec().n + ' รายการ · ครบ 7 วัน ' + F.rec().soon + ' งวด']],
  ],
  bank: [
    ['bank_diary', 'เงินสดคงเหลือรวม', '#2A6FDB', 'wallet', F => [shMoney(F.cash().sum), F.cash().n + ' บัญชี · ยอดล่าสุดที่บันทึก']],
    ['daily_balance', 'บันทึกยอดวันนี้', '#E0A21B', 'calendar', F => [F.bal().done + ' / ' + F.bal().total + ' บัญชี', F.bal().missing ? 'ยังขาด ' + F.bal().missing + ' บัญชี' : 'บันทึกครบแล้ว']],
    ['debt_ledger', 'ดอกเบี้ยค้างถึงเดือนนี้', '#6B46C1', 'percent', F => [shMoney(F.int().sum), F.int().n + ' รายการ · ' + F.int().c + ' สัญญา']],
    ['debt', 'ภาระหนี้คงเหลือ', '#E0533F', 'bank', F => [shMoney(F.debt().sum), F.debt().n + ' สัญญา' + F.debt().fx.map(([c, v]) => ' · + ' + c + ' ' + fmtNum(v, 0)).join('')]],
  ],
  head: [
    ['bank_diary', 'เงินสดคงเหลือรวม', '#2A6FDB', 'wallet', F => [shMoney(F.cash().sum), F.cash().n + ' บัญชี · ยอดล่าสุดที่บันทึก']],
    ['invoices', 'ลูกหนี้คงค้าง', '#1F9D63', 'receive', F => [shMoney(F.iv().sum), F.iv().n + ' ใบ · คาดรับที่เหลือเดือนนี้ ' + shMoney(F.iv().restSum)]],
    ['data_payable', 'เจ้าหนี้คงค้าง', '#F08A4B', 'pay', F => [shMoney(F.ap().sum), F.ap().n + ' รายการ']],
    ['debt', 'ภาระหนี้คงเหลือ', '#6B46C1', 'bank', F => [shMoney(F.debt().sum), F.debt().n + ' สัญญา']],
  ],
};
// [หน้า, หัวข้อ, ที่ไหน, เตือน?, F → จำนวน]
const SH_WAIT = {
  receive: [
    ['invoices', 'IV คาดรับวันนี้', 'ลูกหนี้คงค้าง', 0, F => F.iv().today],
    ['invoices', 'IV เลยวันคาดรับ', 'ลูกหนี้คงค้าง', 1, F => F.iv().late],
    ['invoices', 'IV ติดปัญหา', 'ลูกหนี้คงค้าง › ติดปัญหา', 1, F => F.iv().issue],
    ['invoices', 'รอใบตรวจรับ', 'ลูกหนี้คงค้าง › รอตรวจรับ', 0, F => F.iv().insp],
    ['guarantees', 'หลักค้ำหมดอายุใน 30 วัน', 'หลักค้ำประกันสัญญา', 1, F => F.gt().soon],
  ],
  pay: [
    ['data_payable', 'เจ้าหนี้เกินกำหนดชำระ', 'เจ้าหนี้คงค้าง', 1, F => F.ap().late],
    ['checks', 'เช็คเลยกำหนด ยังรอจ่าย', 'เช็คจ่ายล่วงหน้า › รอจ่าย', 1, F => F.chk().late],
    ['checks', 'เช็คครบกำหนดใน 7 วัน', 'เช็คจ่ายล่วงหน้า › รอจ่าย', 0, F => F.chk().n],
    ['recurring', 'ค่าใช้จ่ายประจำครบกำหนดใน 7 วัน', 'ค่าใช้จ่ายประจำ', 0, F => F.rec().soon],
    ['recurring', 'รายการประจำยังไม่กรอกยอด', 'ค่าใช้จ่ายประจำ › ทะเบียน', 1, F => F.rec().blank],
  ],
  bank: [
    ['daily_balance', 'ยังไม่บันทึกยอดวันนี้', 'บันทึกยอดธนาคาร', 1, F => F.bal().missing],
    ['debt_ledger', 'ดอกเบี้ยค้างจ่ายถึงเดือนนี้', 'Debt Ledger › ดอกเบี้ย', 0, F => F.int().n],
    ['debt', 'สัญญาเลยวันครบกำหนด', 'ภาระหนี้ทั้งหมด', 1, F => F.debt().late],
    ['debt', 'สัญญาครบกำหนดใน 60 วัน', 'ภาระหนี้ทั้งหมด', 0, F => F.debt().soon],
  ],
};
// ตัวเลขตัวไหนคิดไม่สำเร็จ = แสดง "—" ไม่ให้ทั้งหน้าพัง
const shTry = (f, bad) => { try { return f(); } catch (e) { console.warn('[hub] คำนวณไม่สำเร็จ', e); return bad; } };

function ShWeekChart({ weeks, go }) {
  const max = Math.max(1, ...weeks.map(w => Math.abs(w.closing)));
  return (
    <section className="sh-box" style={{ padding: 22, gap: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 12px' }}>
        <h2 className="sh-h" style={{ fontSize: 18 }}>เงินสดคาดการณ์สิ้นสัปดาห์</h2>
        <span style={{ fontSize: 13, color: '#6C756F' }}>5 สัปดาห์ · ยอดธนาคารล่าสุด + ประมาณการรับ–จ่าย</span>
        <button type="button" className="sh-lnk" style={{ marginLeft: 'auto' }} onClick={() => go('cashflow')}>เปิด Weekly Forecast</button>
      </div>
      <div className="sh-bars">
        {weeks.map(w => (
          <div key={w.i} title={fmtDate(w.startISO) + ' – ' + fmtDate(w.endISO) + ' · ' + fmtNum(w.closing)}>
            <b style={{ color: w.closing < 0 ? '#C23B2B' : '#1C2721' }}>{(w.closing / 1e6).toFixed(2)}</b>
            <span><i style={{ height: Math.max(3, Math.abs(w.closing) / max * 100) + '%', background: w.closing < 0 ? '#E0533F' : '#8A7CF0' }} /></span>
            <em>{fmtDate(w.endISO).slice(0, 5)}</em>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', fontSize: 12, color: '#48524C' }}>
        <span className="sh-lg"><i style={{ background: '#8A7CF0' }} />ยอดคาดการณ์ (ล้านบาท)</span>
        <span className="sh-lg"><i style={{ background: '#E0533F' }} />ติดลบ</span>
      </div>
    </section>
  );
}

function ShMenuCards({ g, zone, go }) {
  return (
    <section className="sh-sec">
      <div className="sh-sech"><h2 className="sh-h">{g.label}</h2><span>{g.items.length} เมนู</span></div>
      <div className="sh-cards">
        {g.items.map(([k, name, icon]) => {
          const [desc, subs, io] = SH_PAGE_INFO[k] || ['', [], ''];
          return (
            <button key={k} type="button" className="sh-card" onClick={() => go(k)}>
              <span className="sh-chd"><span className="sh-cic" style={{ background: zone.tint, color: zone.fg }}><ShIcon d={icon} size={21} sw={1.9} /></span><b>{name}</b><ShIcon d="right" size={18} sw={2.2} style={{ color: '#95A59B' }} /></span>
              <span className="sh-cd">{desc}</span>
              {subs.length > 0 && <span className="sh-subs">{subs.map(s => <span key={s}>{s}</span>)}</span>}
              {io && <span className="sh-io"><ShIcon d="upload" size={14} style={{ marginTop: 2 }} /><span>{io}</span></span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
function ZoneHubPage({ zoneKey, data, go }) {
  const zone = shZone(zoneKey);
  const groups = shZoneGroups(zoneKey);
  const F = shFigures(data);
  const kpis = (SH_KPIS[zoneKey] || []).filter(k => shCan(k[0]));
  const waits = (SH_WAIT[zoneKey] || []).filter(w => shCan(w[0])).map(w => ({ w, n: shTry(() => w[4](F), 0) })).filter(x => x.n > 0);
  const weeks = zoneKey === 'head' && shCan('cashflow') ? shTry(() => F.cash().weeks, []) : [];
  const decks = zoneKey === 'head' ? [['warroom1', 'การรับเงินและลูกหนี้'], ['warroom2', 'กระแสเงินสดรายปี'], ['cashflow_present', 'มีสไลด์นำเสนอ'], ['investor', 'นำเสนอนักลงทุน']].filter(x => shCan(x[0])) : [];
  const nameOf = (k) => (window.WTP_PAGE_LABEL || {})[k] || k;
  return (
    <div className="page sh-page">
      <ShPageHead zone={zone} title={zone.name} sub={zone.desc} />
      {kpis.length > 0 && (
        <section className="sh-hero" style={{ background: zone.tint }}>
          <span className="sh-bub" style={{ right: -60, top: -80, width: 260, height: 260, opacity: .4 }} />
          <span className="sh-bub" style={{ right: 200, top: 30, width: 28, height: 28, opacity: .55 }} />
          <div className="sh-kpis">
            {kpis.map(([k, label, c, ic, f]) => {
              const [v, sub] = shTry(() => f(F), ['—', 'คำนวณไม่ได้']);
              return (
                <button key={label} type="button" className="sh-kpi" onClick={() => go(k)} title={'เปิด ' + nameOf(k)}
                  style={{ background: `linear-gradient(150deg, color-mix(in srgb, ${c} 13%, transparent) 0%, transparent 70%), #FFFFFF`, borderColor: `color-mix(in srgb, ${c} 24%, #E5EDE7)` }}>
                  <span className="sh-kic" style={{ background: c, boxShadow: `0 6px 14px color-mix(in srgb, ${c} 32%, transparent)` }}><ShIcon d={ic} size={17} /></span>
                  <span className="sh-kl">{label}</span><span className="sh-kv">{v}</span><span className="sh-ks">{sub}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}
      {weeks.length > 0 && <ShWeekChart weeks={weeks} go={go} />}
      <div className="sh-cols">
        <div className="sh-colmain">
          {groups.map(g => <ShMenuCards key={g.key} g={g} zone={zone} go={go} />)}
        </div>
        {(SH_WAIT[zoneKey] || decks.length > 0) && (
          <aside className="sh-aside" style={{ flexBasis: 300 }}>
            {SH_WAIT[zoneKey] && (
              <section className="sh-box">
                <h2 className="sh-h" style={{ fontSize: 17, marginBottom: 4 }}>งานรออยู่ใน{zone.name}</h2>
                {waits.map(({ w, n }) => (
                  <button key={w[1]} type="button" className="sh-wait" onClick={() => go(w[0])}>
                    <span style={w[3] ? { background: '#FDECEA', color: '#C23B2B' } : { background: zone.tint, color: zone.fg }}>{fmtInt(n)}</span>
                    <span><b>{w[1]}</b><em>{w[2]}</em></span>
                  </button>
                ))}
                {!waits.length && <span style={{ fontSize: 13, color: '#6C756F' }}>ไม่มีงานค้างตอนนี้</span>}
              </section>
            )}
            {decks.length > 0 && (
              <section className="sh-box">
                <h2 className="sh-h" style={{ fontSize: 17, marginBottom: 4 }}>ชุดนำเสนอ</h2>
                {decks.map(([k, meta]) => (
                  <div key={k} className="sh-wait" style={{ cursor: 'default' }}>
                    <span style={{ background: zone.tint, color: zone.fg }}><ShIcon d="present" size={18} sw={1.9} /></span>
                    <span><b>{nameOf(k)}</b><em>{meta}</em></span>
                    <button type="button" className="sh-go" style={{ background: zone.fg }} onClick={() => go(k)}>เปิด</button>
                  </div>
                ))}
              </section>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}

/* ── หน้าหลัก — ไม่แสดงตัวเลขการเงิน (ทุกคนเห็นหน้านี้) ────────────────── */
const SH_HOME_TOP = {
  receive: ['invoices', 'daily', 'projects'], pay: ['data_payable', 'data_pv', 'recurring'],
  bank: ['daily_balance', 'bank_diary', 'bank_recon'], head: ['funding_plan', 'warroom1', 'cashflow_present'],
};
function ShFavEditor({ onClose }) {
  const { favs, save, toggle, all, full } = useShFavs();
  const [q, setQ] = shState('');
  shEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, []);
  const move = (i, d) => { const a = favs.slice(); const [x] = a.splice(i, 1); a.splice(i + d, 0, x); save(a); };
  const s = q.trim().toLowerCase();
  const zones = shVisibleZones().filter(z => z.key !== 'home');
  return ReactDOM.createPortal(
    <div className="sh-dlg">
      <div className="sh-drawbg" onClick={onClose} />
      <section role="dialog" aria-modal="true" aria-label="แก้ไขเมนูโปรด" className="sh-dlgbox">
        <div className="sh-dlghd">
          <span style={{ width: 40, height: 40, borderRadius: 13, background: '#FFF4D6', color: '#E8890C', display: 'grid', placeItems: 'center', flex: 'none' }}><ShIcon d="star" size={20} fill="#F5B83D" /></span>
          <div style={{ flex: 1 }}><h2 className="sh-h" style={{ fontSize: 17, fontWeight: 700 }}>แก้ไขเมนูโปรด</h2>
            <p>กดดาวเพื่อเพิ่มหรือเอาออก · สูงสุด {SH_FAV_MAX} เมนู · เห็นเฉพาะคุณในเครื่องนี้</p></div>
          <button type="button" className="sh-x" aria-label="ปิด" onClick={onClose}><ShIcon d="x" size={16} sw={2.2} /></button>
        </div>
        <div className="sh-dlgbd">
          <div className="sh-sec" style={{ gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><h3>เมนูโปรดของฉัน</h3><span className="sh-chip" style={{ background: full ? '#FFF4DE' : '#EFF8F1', color: full ? '#8A5A00' : '#1B6B38' }}>{favs.length} / {SH_FAV_MAX}</span></div>
            {favs.map((k, i) => {
              const p = all.find(x => x.k === k);
              return (
                <div key={k} className="sh-fv">
                  <span className="sh-zic" style={{ background: p.zone.tint, color: p.zone.fg }}><ShIcon d={p.icon} size={15} /></span>
                  <span style={{ flex: 1, minWidth: 0 }}>{p.name}</span>
                  <button type="button" aria-label={'เลื่อน ' + p.name + ' ขึ้น'} disabled={!i} onClick={() => move(i, -1)}><ShIcon d="up" size={15} sw={2.2} /></button>
                  <button type="button" aria-label={'เลื่อน ' + p.name + ' ลง'} disabled={i === favs.length - 1} onClick={() => move(i, 1)}><ShIcon d="down" size={15} sw={2.2} /></button>
                  <button type="button" aria-label={'เอา ' + p.name + ' ออก'} onClick={() => toggle(k)}><ShIcon d="x" size={14} sw={2.2} /></button>
                </div>
              );
            })}
            {!favs.length && <span style={{ fontSize: 13, color: '#6C756F' }}>ยังไม่มีเมนูโปรด</span>}
          </div>
          <input type="text" className="input" aria-label="ค้นหาเมนู" placeholder="ค้นหาเมนู" value={q} onChange={e => setQ(e.target.value)} />
          {zones.map(z => {
            const l = all.filter(p => p.zone.key === z.key && (!s || (p.name + ' ' + p.desc).toLowerCase().includes(s)));
            return l.length > 0 && (
              <div key={z.key} className="sh-sec" style={{ gap: 6 }}>
                <h3 style={{ color: z.fg }}>{z.name}</h3>
                <div className="sh-pick">
                  {l.map(p => {
                    const on = favs.includes(p.k);
                    return <button key={p.k} type="button" aria-pressed={on} disabled={!on && full} onClick={() => toggle(p.k)} style={on ? { background: '#FFFAEC', borderColor: '#F3D9A8' } : undefined}>
                      <ShIcon d="star" size={16} fill={on ? '#F5B83D' : 'none'} style={{ color: on ? '#E8890C' : '#95A59B' }} />{p.name}</button>;
                  })}
                </div>
              </div>
            );
          })}
        </div>
        <div className="sh-dlgft"><button type="button" className="btn" onClick={() => save(SH_FAV_DEFAULT)}>คืนค่าเริ่มต้น</button><button type="button" className="btn btn-primary" onClick={onClose}>เสร็จ</button></div>
      </section>
    </div>, document.body);
}

function HomePage({ data, go, currentUser }) {
  const [edit, setEdit] = shState(false);
  const { favs, all } = useShFavs();
  const { late, today, open } = useShTasks();
  const alerts = useShAlerts(data);
  const h = new Date().getHours();
  const name = (currentUser && (currentUser.displayName || currentUser.username)) || '';
  const zones = shVisibleZones().filter(z => z.key !== 'home');
  const tools = [{ route: 'alerts', name: 'ศูนย์แจ้งเตือนการเงิน', desc: 'รายการที่ต้องดู เงินสดคาดการณ์ และบัญชีธนาคาร', icon: 'bell', tint: '#FFF8EC', fg: '#8A5A00' }].concat(zones.filter(z => SH_TOOLS.has(z.key)));
  const pulse = [
    alerts.length && [alerts.length, 'การแจ้งเตือน', () => go('alerts')],
    late + today > 0 && [late + today, 'งานถึงกำหนด', null],
    !late && !today && open > 0 && [open, 'งานค้างของฉัน', null],
  ].filter(Boolean);
  return (
    <div className="page sh-page" style={{ gap: 18 }}>
      <ShPageHead zone={shZone('home')} title="หน้าหลัก" sub="หน้ารวมของทุกด้านงาน · ทุกคนเห็นหน้านี้ จึงไม่แสดงตัวเลขการเงิน" />
      <div role="region" aria-label="ทักทายและเมนูโปรด" className="sh-greet">
        <svg aria-hidden="true" viewBox="0 0 760 300" fill="none" preserveAspectRatio="xMaxYMax meet" className="sh-deco"><circle cx="250" cy="250" r="150" stroke="#FFF" strokeOpacity=".09" strokeWidth="26" strokeDasharray="63 26.7" /><circle cx="250" cy="250" r="125" stroke="#FFF" strokeOpacity=".09" strokeWidth="1.6" /><g transform="translate(250 262) rotate(-14) scale(1.72)"><path d="M0 0 C 46 -78 150 -112 236 -96 C 252 -10 214 92 122 116 C 66 130 18 92 0 0 Z" fill="#A9D77C" fillOpacity=".13" /><path d="M0 0 C 70 -6 160 -40 236 -96 M46 -6 C 60 -34 74 -56 98 -78 M92 -18 C 110 -44 130 -64 158 -88 M60 -3 C 78 22 88 48 92 84 M110 -26 C 134 -4 148 28 152 70 M156 -50 C 178 -34 192 -10 198 24" stroke="#EAF7DF" strokeOpacity=".22" strokeWidth="1.1" /></g></svg>
        <div className="sh-gl">
          <span className="sh-over">BIOAXEL · FINANCIAL CONSOLE</span>
          <p className="sh-hi">{h < 12 ? 'สวัสดีตอนเช้า' : h < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนเย็น'}{name && ' ' + name}</p>
          <p className="sh-hs">เริ่มงานจากเมนูโปรดได้ในคลิกเดียว หรือเลือกด้านงานด้านล่าง</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
            {pulse.map(([n, l, f]) => f
              ? <button key={l} type="button" className="sh-pulse" onClick={f}><span>{n}</span>{l}</button>
              : <span key={l} className="sh-pulse"><span>{n}</span>{l}</span>)}
          </div>
        </div>
        <nav aria-label="เมนูโปรด" className="sh-favs">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 14, fontWeight: 700 }}><ShIcon d="star" size={16} fill="#F5B83D" style={{ color: '#F5B83D' }} />เมนูโปรด</span>
            <span style={{ fontSize: 12, color: '#C4E2CC' }}>{favs.length} / {SH_FAV_MAX}</span>
            <button type="button" className="sh-pulse" style={{ marginLeft: 'auto', minHeight: 36, padding: '0 14px', gap: 6 }} aria-haspopup="dialog" onClick={() => setEdit(true)}><ShIcon d="edit" size={14} sw={2.2} />แก้ไข</button>
          </div>
          <div className="sh-favg">
            {favs.map(k => { const p = all.find(x => x.k === k); return (
              <button key={k} type="button" className="sh-fav" onClick={() => go(k)} title={p.zone.name + ' › ' + p.name}>
                <span className="sh-cic" style={{ width: 34, height: 34, borderRadius: 11, background: p.zone.tint, color: p.zone.fg }}><ShIcon d={p.icon} size={16} /></span>
                <span><b>{p.name}</b><em>{p.zone.name}</em></span>
              </button>); })}
          </div>
          {!favs.length && <span style={{ fontSize: 13, color: '#D9EEDE' }}>ยังไม่มีเมนูโปรด กด “แก้ไข” เพื่อเลือก</span>}
        </nav>
      </div>
      <div className="sh-cols">
        <div className="sh-colmain">
          <section className="sh-sec" aria-label="ด้านงาน">
            <div className="sh-sech"><h2 className="sh-h">ด้านงาน</h2><span>เข้าหน้ารวม หรือกดเมนูที่ใช้บ่อยได้เลย</span></div>
            <div className="sh-zcards">
              {zones.filter(z => !SH_TOOLS.has(z.key)).map(z => {
                const pages = all.filter(p => p.zone.key === z.key);
                const top = (SH_HOME_TOP[z.key] || []).map(k => pages.find(p => p.k === k)).filter(Boolean);
                pages.forEach(p => { if (top.length < 3 && !top.includes(p)) top.push(p); });
                return (
                  <div key={z.key} className="sh-zcard">
                    <button type="button" className="sh-zhd" style={{ background: z.tint }} onClick={() => go(z.route)}>
                      <span className="sh-bub" style={{ right: -34, top: -44, width: 130, height: 130, opacity: .45 }} />
                      <span className="sh-zbig" style={{ color: z.fg }}><ShIcon d={z.icon} size={23} sw={1.8} /></span>
                      <span style={{ position: 'relative', flex: 1, minWidth: 0 }}><b style={{ color: z.fg }}>{z.name}</b><em>{z.desc}</em></span>
                      <span className="sh-zgo" style={{ background: z.fg }}><ShIcon d="right" size={16} sw={2.2} /></span>
                    </button>
                    <div className="sh-ztop">
                      {top.map(p => (
                        <button key={p.k} type="button" className="sh-row" style={{ minHeight: 38, borderRadius: 12, padding: '4px 10px', fontWeight: 500 }} onClick={() => go(p.k)}>
                          <span className="sh-zic" style={{ background: z.tint, color: z.fg }}><ShIcon d={p.icon} size={15} /></span><span style={{ flex: 1, minWidth: 0 }}>{p.name}</span><ShIcon d="right" size={15} sw={2.2} style={{ color: '#95A59B' }} />
                        </button>
                      ))}
                    </div>
                    <button type="button" className="sh-zall" style={{ color: z.fg }} onClick={() => go(z.route)}><span>ดูทั้งหมด {pages.length} เมนู</span><ShIcon d="right" size={14} sw={2.2} /></button>
                  </div>
                );
              })}
            </div>
          </section>
          <section className="sh-sec" aria-label="เครื่องมือและตั้งค่า">
            <h2 className="sh-h">เครื่องมือ & ตั้งค่า</h2>
            <div className="sh-tools">
              {tools.map(z => (
                <button key={z.route} type="button" className="sh-card" style={{ flexDirection: 'row', alignItems: 'center', padding: '14px 16px', borderRadius: 18 }} onClick={() => go(z.route)}>
                  <span className="sh-cic" style={{ background: z.tint, color: z.fg }}><ShIcon d={z.icon} size={21} sw={1.9} /></span>
                  <span style={{ flex: 1, minWidth: 0 }}><b style={{ display: 'block', fontSize: 15, fontWeight: 600, color: z.fg }}>{z.name}</b><span style={{ fontSize: 12.5, color: '#48524C' }}>{z.desc}</span></span>
                  <ShIcon d="right" size={16} sw={2.2} style={{ color: '#95A59B' }} />
                </button>
              ))}
            </div>
          </section>
        </div>
        <aside className="sh-aside" style={{ flexBasis: 340 }}><div className="sh-box"><ShTaskList /></div></aside>
      </div>
      {edit && <ShFavEditor onClose={() => setEdit(false)} />}
    </div>
  );
}

/* ── หน้าเข้าสู่ระบบ (หน้าตา) — การตรวจรหัสอยู่ใน LoginPage (app.jsx) เหมือนเดิม ── */
const SH_FEATS = [
  ['ติดตามรับเงินและใบแจ้งหนี้', 'IV ค้างรับ · ประวัติรับเงิน · War Room', 'receive'],
  ['ยอดธนาคารและกระทบยอดรายวัน', 'บันทึกยอด · Bank Daily · กระทบยอด Express', 'bank'],
  ['แผนการเงินล่วงหน้า', 'รับ − จ่าย รายเดือน · เงินกู้ · ดอกเบี้ย', 'insight'],
];
// ขอสิทธิ์ใช้งาน / ลืมรหัสผ่าน — ส่งเข้าคิวของหัวหน้า (#user_approve) ผ่าน RPC request_account
//   ★ ตอบเหมือนกันทุกครั้ง ไม่บอกว่ามีชื่อผู้ใช้นั้นหรือไม่ · ไม่ขอรหัสผ่านในฟอร์มนี้
const SH_DEPTS = ['การเงิน', 'บัญชี', 'บริหารโครงการ', 'จัดซื้อ', 'บุคคล', 'ไอที', 'ผู้บริหาร', 'อื่นๆ'];
function ShRequestForm({ kind, username, onBack }) {
  const [f, setF] = shState({ name: '', username: username || '', dept: '', pos: '', contact: '', why: '' });
  const [st, setSt] = shState('');        // '' | busy | sent
  const [err, setErr] = shState('');
  const signup = kind === 'signup';
  const send = (e) => {
    e.preventDefault();
    const u = f.username.trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9._-]{2,29}$/.test(u)) return setErr('ชื่อผู้ใช้ใช้ a-z 0-9 . _ - ยาว 3–30 ตัว');
    if (!(window.WTPData && WTPData.requestAccount)) return setErr('ส่งคำขอจากที่นี่ไม่ได้ ติดต่อฝ่ายการเงินโดยตรง');
    setSt('busy'); setErr('');
    WTPData.requestAccount({ ...f, username: u, kind }).then(() => setSt('sent'), x => {
      setSt('');
      setErr(x.kind === 'busy' ? 'มีคำขอเข้ามามากในตอนนี้ ลองใหม่ภายหลัง' : x.kind === 'no-table' ? 'ยังไม่เปิดรับคำขอทางนี้ ติดต่อฝ่ายการเงินโดยตรง' : 'ส่งคำขอไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่');
    });
  };
  const back = <button type="button" className="sh-lnk" style={{ alignSelf: 'center' }} onClick={onBack}>กลับไปหน้าเข้าสู่ระบบ</button>;
  const T = (k, l, ic, req, max) => <label className="sh-fl"><ShIcon d={ic} size={17} /><input type="text" value={f[k]} required={req} maxLength={max} placeholder=" " autoCapitalize="off" onChange={e => setF({ ...f, [k]: e.target.value })} /><span>{l}</span></label>;
  if (st === 'sent') return (
    <div className="sh-lgcard" role="status"><img src="bioaxel_logo.png" alt="BIOAXEL" width="126" height="84" /><h1>ส่งคำขอแล้ว</h1>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7 }}>{signup ? 'หัวหน้าการเงินจะตรวจคำขอ แล้วแจ้งชื่อผู้ใช้กับรหัสผ่านทางช่องทางที่ให้ไว้' : 'หัวหน้าการเงินจะติดต่อกลับเพื่อยืนยันตัวตน แล้วตั้งรหัสผ่านใหม่ให้'}</p>{back}</div>);
  return (
    <form className="sh-lgcard" onSubmit={send}>
      <img src="bioaxel_logo.png" alt="BIOAXEL" width="126" height="84" />
      <div><h1>{signup ? 'ขอสิทธิ์ใช้งาน' : 'ลืมรหัสผ่าน'}</h1><span style={{ fontSize: 13.5, color: '#48524C' }}>{signup ? 'หัวหน้าการเงินจะตรวจและเปิดบัญชีให้' : 'ส่งคำขอให้หัวหน้าการเงินตั้งรหัสใหม่ให้'}</span></div>
      {signup && T('name', 'ชื่อ–นามสกุล', 'user', true, 120)}
      {T('username', signup ? 'ชื่อผู้ใช้ที่ต้องการ (ภาษาอังกฤษ)' : 'ชื่อผู้ใช้', 'user', true, 30)}
      {signup && <select className="input" aria-label="ฝ่าย" required value={f.dept} onChange={e => setF({ ...f, dept: e.target.value })} style={{ height: 48 }}><option value="">เลือกฝ่าย</option>{SH_DEPTS.map(d => <option key={d}>{d}</option>)}</select>}
      {signup && T('pos', 'ตำแหน่ง', 'file', false, 80)}
      {T('contact', 'เบอร์โทรหรือ LINE สำหรับติดต่อกลับ', 'bell', true, 120)}
      {signup && T('why', 'ต้องการใช้ทำอะไร', 'edit', false, 300)}
      {err && <div role="alert" className="sh-err"><ShIcon d="warn" size={17} style={{ marginTop: 2 }} /><span>{err}</span></div>}
      <button type="submit" className="sh-lgbtn" disabled={st === 'busy'}>{st === 'busy' ? 'กำลังส่ง…' : 'ส่งคำขอ'}</button>{back}
    </form>
  );
}
function ShLoginView({ username, setUsername, password, setPassword, error, loading, onSubmit }) {
  const [showPw, setShowPw] = shState(false);
  const [caps, setCaps] = shState(false);
  const [mode, setMode] = shState('');     // '' = เข้าสู่ระบบ · signup · forgot
  const capsOf = (e) => { try { setCaps(!!e.getModifierState('CapsLock')); } catch (_) {} };
  // จำเฉพาะ "ชื่อผู้ใช้" ในเครื่องนี้ (ไม่เก็บรหัสผ่าน)
  const [remember, setRemember] = shState(() => { try { return localStorage.getItem('bio-login-remember') !== '0'; } catch (_) { return true; } });
  shEffect(() => { try { const u = localStorage.getItem('bio-login-user'); if (remember && u && !username) setUsername(u); } catch (_) {} }, []);
  const submit = (e) => {
    try {
      localStorage.setItem('bio-login-remember', remember ? '1' : '0');
      if (remember) localStorage.setItem('bio-login-user', username.trim()); else localStorage.removeItem('bio-login-user');
    } catch (_) {}
    onSubmit(e);
  };
  const net = /เชื่อมต่อ/.test(error);
  return (
    <div className="sh-login">
      <aside className="sh-lga">
        <svg aria-hidden="true" viewBox="0 0 620 620" fill="none" className="sh-lgdeco"><g className="sh-spin"><circle cx="250" cy="330" r="205" stroke="#FFF" strokeOpacity=".075" strokeWidth="34" strokeDasharray="86.1 36.5" /><circle cx="250" cy="330" r="173" stroke="#FFF" strokeOpacity=".075" strokeWidth="1.6" /></g><g transform="translate(236 372) rotate(-24) scale(1.5)"><path d="M0 0 C 46 -78 150 -112 236 -96 C 252 -10 214 92 122 116 C 66 130 18 92 0 0 Z" fill="#A9D77C" fillOpacity=".10" /><path d="M0 0 C 70 -6 160 -40 236 -96 M46 -6 C 60 -34 74 -56 98 -78 M92 -18 C 110 -44 130 -64 158 -88 M60 -3 C 78 22 88 48 92 84 M110 -26 C 134 -4 148 28 152 70 M156 -50 C 178 -34 192 -10 198 24" stroke="#EAF7DF" strokeOpacity=".2" strokeWidth="1.2" /></g></svg>
        <div className="sh-lgbrand"><span><ShLogoMark h={39} /></span><div><b>BIOAXEL</b><em>Financial Console</em></div></div>
        <div className="sh-lgmid">
          <span className="sh-lgchip">ระบบงานการเงินภายในบริษัท</span>
          <h2>งานการเงินทั้งหมด<br />รวมไว้ในที่เดียว</h2>
          <p>ด้านรับ · ด้านจ่าย · ด้านธนาคาร · วิเคราะห์และนำเสนอ ข้อมูลชุดเดียวกัน ทุกคนเห็นตัวเลขเดียวกัน</p>
          <div>{SH_FEATS.map(([t, s, d]) => <div key={d} className="sh-feat"><span><ShIcon d={d} size={18} /></span><div><b>{t}</b><em>{s}</em></div></div>)}</div>
        </div>
        <span style={{ position: 'relative', fontSize: 12.5, color: '#ADD2B3' }}>BIOAXEL · ใช้ภายในบริษัทเท่านั้น</span>
      </aside>
      <main className="sh-lgm">
        <svg aria-hidden="true" viewBox="0 0 600 800" preserveAspectRatio="none" className="sh-lgwave"><defs><linearGradient id="shWaveG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3F9F4" /><stop offset="1" stopColor="#DAEEDF" /></linearGradient></defs><path d="M150 0 C 40 120, -6 300, 28 470 C 50 590, 96 710, 176 800 L 600 800 L 600 0 Z" fill="url(#shWaveG)" /></svg>
        {mode ? <ShRequestForm kind={mode} username={mode === 'forgot' ? username : ''} onBack={() => setMode('')} /> : <form className="sh-lgcard" onSubmit={submit}>
          <img src="bioaxel_logo.png" alt="BIOAXEL" width="126" height="84" />
          <h1>เข้าสู่ระบบ</h1>
          <label className={'sh-fl' + (error && !net ? ' is-bad' : '')}><ShIcon d="user" size={17} />
            <input type="text" name="username" autoComplete="username" value={username} required autoFocus placeholder=" " onChange={e => setUsername(e.target.value)} /><span>ชื่อผู้ใช้</span></label>
          <label className={'sh-fl' + (error && !net ? ' is-bad' : '')}><ShIcon d="lock" size={17} />
            <input type={showPw ? 'text' : 'password'} name="password" autoComplete="current-password" value={password} required placeholder=" " style={{ paddingRight: 46 }}
              onChange={e => setPassword(e.target.value)} onKeyDown={capsOf} onKeyUp={capsOf} onBlur={() => setCaps(false)} /><span>รหัสผ่าน</span>
            <button type="button" aria-label={showPw ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'} aria-pressed={showPw} onClick={() => setShowPw(!showPw)}><ShIcon d={showPw ? 'eyeoff' : 'eye'} size={18} /></button></label>
          {caps && <span className="sh-caps">เปิด Caps Lock อยู่</span>}
          <button type="button" role="checkbox" aria-checked={remember} className="sh-rem" onClick={() => setRemember(!remember)}><span className={'sh-ck' + (remember ? ' is-on' : '')}>{remember && <ShIcon d="check" size={11} sw={3.4} />}</span>จำชื่อผู้ใช้ในเครื่องนี้</button>
          {error && <div role="alert" className={'sh-err' + (net ? ' is-net' : '')}><ShIcon d="warn" size={17} style={{ marginTop: 2 }} /><span>{error}</span></div>}
          <button type="submit" className="sh-lgbtn" disabled={loading} aria-busy={loading}>{loading ? 'กำลังตรวจสอบ…' : 'เข้าสู่ระบบ'}{!loading && <ShIcon d="arrow" size={17} sw={2.2} />}</button>
          <div className="sh-lgnote"><button type="button" className="sh-lnk" onClick={() => setMode('forgot')}>ลืมรหัสผ่าน</button> · ยังไม่มีบัญชี <button type="button" className="sh-lnk" onClick={() => setMode('signup')}>ขอสิทธิ์ใช้งาน</button></div>
        </form>}
      </main>
    </div>
  );
}

Object.assign(window, { HomePage, ZoneHubPage, ShMenuCards, ShLoginView });
