// app/page_shell_admin.jsx — ศูนย์นำเข้า (#import) · จัดหมวดหมู่เมนู (#menu) · บทบาท & สิทธิ์ (#roles) · อนุมัติผู้ใช้ (#user_approve)
//   (2026-12-22 · ตามแบบดีไซน์ใหม่) · manager เท่านั้น ยกเว้นศูนย์นำเข้า (คนที่แก้ไขข้อมูลได้)
// ★ ศูนย์นำเข้าไม่เขียนข้อมูลเอง — บอกว่าไฟล์นี้ลงหน้าไหน แล้วพาไป (ตัวอ่าน/ตัวตรวจก่อนบันทึกยังอยู่ในหน้าปลายทางที่เดียว)
// ★ เมนู/บทบาท เก็บใน WTPOverride คีย์ `menu.layout` / `roles.pages` (JSON) · ตัวอ่านอยู่ใน app.jsx (wtpLoadShellCfg)
//   "คืนค่าเริ่มต้น" ต้องเขียน '{}' ทับ ห้าม clear คีย์ — เครื่องอื่นยังมีค่าเก่าค้างใน localStorage แล้วจะกลับมาเอง
// identifier ขึ้นต้น sa* / Sa* / SA_*
const saManager = () => !!(window.WTPAuth && window.WTPAuth.can('canManageUsers'));
const saName = (k) => (window.WTP_PAGE_LABEL || {})[k] || k;
const SA_NO = () => <div className="page sh-page"><div className="sn-empty">หน้านี้สำหรับหัวหน้าการเงิน (Manager) เท่านั้น</div></div>;

/* ══ ศูนย์นำเข้า ══════════════════════════════════════════════════════════ */
// [คีย์, ด้าน, ชื่อ, ที่มา, รูปแบบไฟล์, หน้าปลายทาง, กดอะไรที่หน้านั้น, ตารางที่ใช้ดูว่าแก้ล่าสุดเมื่อไร, มี Template]
const SA_IMPORTS = [
  ['iv', 'receive', 'ใบแจ้งหนี้คงค้าง (IV)', 'ระบบบัญชี', '.xlsx .csv หรือวางจาก Excel', 'invoices', 'นำเข้า', 'invoices', 0],
  ['pc', 'receive', 'Project Control', 'ฝ่ายวิศวะ', '.xlsx .xlsm (ชีต Main all…)', 'projects', 'Upload Excel', 'projects', 0],
  ['ap', 'pay', 'เจ้าหนี้คงค้าง · มัดจำ/ทดรองคงค้าง', 'EXPRESS', '.xml .xlsx .csv', 'data_payable', 'นำเข้าไฟล์ (XML / Excel)', 'payables', 1],
  ['pv', 'pay', 'รายงานการจ่ายชำระหนี้ · อนุมัติจ่าย', 'EXPRESS', '.xml .xlsx .csv', 'data_pv', 'นำเข้า Excel', 'pvVouchers', 1],
  ['fc', 'pay', 'ประมาณการรายจ่าย', 'กรอกเอง', '.xlsx .csv หรือวางจาก Excel', 'data_forecast', 'นำเข้า Excel', 'forecastEntries', 1],
  ['stm', 'bank', 'Statement ธนาคาร', 'ธนาคาร (ลงได้หลายไฟล์)', '.csv .xls .xlsx .txt', 'bank_recon', 'นำเข้า statement', 'bankReconLines', 0],
  ['rec', 'bank', 'งบกระทบยอด Express → กระทบยอดธนาคาร', 'EXPRESS', '.xlsx .csv .xml', 'bank_recon', 'เทียบ Express › นำเข้างบกระทบยอด Express', 'bankReconBook', 0],
  ['cfc', 'bank', 'งบกระทบยอด Express → งบกระแสเงินสด', 'EXPRESS', '.xml .xls .xlsx (หลายไฟล์)', 'cf_coding', 'นำเข้าไฟล์ EXPRESS', 'cfCoding', 0],
  ['debt', 'bank', 'ภาระหนี้ (สัญญาเงินกู้)', 'ไฟล์สัญญา', '.xlsx .xls .csv', 'debt', 'นำเข้า Excel', 'debtMaster', 1],
  ['ren', 'bank', 'ประวัติต่อสัญญา (ตารางดอกเบี้ยรายบุคคล)', 'ไฟล์ตารางเดิม', '.xlsx .xlsm (1 ชีต = 1 สัญญา)', 'debt_ledger', 'นำเข้าประวัติต่อสัญญา', 'debtLedger', 0],
  ['bud', 'head', 'Budget (HeadOfficeExpense)', 'EXPRESS', '.xlsx', 'budget', 'อัปโหลด Excel', 'budgetHo', 0],
  ['cfp', 'head', 'ไฟล์ Cash Flow (รายการเดินบัญชี)', 'ไฟล์ภายใน', '.xlsx .xls (หลายไฟล์)', 'cashflow_present', 'อัปโหลดไฟล์', 'cashflowPresent', 0],
  ['pnl', 'head', 'งบกำไรขาดทุน · ต้นทุนเครื่อง BA', 'ฝ่ายบัญชี', '.xlsx .xls', 'pnl', 'อัปโหลด Excel', 'pnlBase', 0],
  ['bs', 'head', 'งบแสดงฐานะการเงิน', 'ฝ่ายบัญชี', '.xlsx .xls (ตรวจงบดุลก่อนบันทึก)', 'balance_sheet', 'อัปโหลด Excel', '', 0],
  ['sale', 'head', 'โครงการฝ่ายขาย', 'ฝ่ายขาย', '.xlsx .xls', 'funding_plan', 'ข้อ 3 › นำเข้าไฟล์ฝ่ายขาย', '', 0],
];
const saType = (k) => SA_IMPORTS.find(t => t[0] === k);
// อ่านหัวไฟล์ในเครื่อง (ไม่ส่งไปไหน) แล้วเดาชนิด → [คีย์ที่เป็นไปได้, เหตุผล]
async function saDetect(file) {
  const name = file.name.toLowerCase(), ext = (name.match(/\.([a-z0-9]+)$/) || [])[1] || '';
  if (!['xml', 'xlsx', 'xls', 'xlsm', 'csv', 'tsv', 'txt'].includes(ext)) return [[], 'ไฟล์ชนิด .' + ext + ' ไม่มีหน้าที่นำเข้าได้'];
  let text = '', sheets = [];
  try {
    const buf = await file.arrayBuffer();
    const head = new TextDecoder('utf-8').decode(buf.slice(0, 200));
    if (ext === 'xml' || /<\?xml|<Workbook/.test(head)) text = new TextDecoder('utf-8').decode(buf.slice(0, 3e6)).replace(/<[^>]+>/g, ' ');
    else if (['csv', 'tsv', 'txt'].includes(ext)) { text = new TextDecoder('utf-8').decode(buf.slice(0, 60000)); if (text.includes('\uFFFD')) text = new TextDecoder('windows-874').decode(buf.slice(0, 60000)); }
    else {
      const wb = XLSX.read(buf, { sheetRows: 12 });
      sheets = wb.SheetNames;
      text = sheets.slice(0, 12).map(n => XLSX.utils.sheet_to_csv(wb.Sheets[n]).slice(0, 4000)).join('\n');
    }
  } catch (e) {
    return [/password|encrypt/i.test(String(e && e.message)) ? ['stm'] : [], /password|encrypt/i.test(String(e && e.message)) ? 'ไฟล์มีรหัสผ่าน — ส่วนใหญ่เป็น Statement จากธนาคาร' : 'เปิดไฟล์นี้ไม่ได้'];
  }
  const sn = sheets.join('|'), has = (re) => re.test(text), sh = (re) => re.test(sn);
  // ลำดับสำคัญ: ชื่อรายงานที่ชัดเจนก่อน
  if (has(/เจ้าหนี้คงค้าง/) || has(/(เงินมัดจำ|เงินทดรอง|ทดรองจ่าย)[^\n]{0,40}คงค้าง/)) return [['ap'], 'พบชื่อรายงานเจ้าหนี้/มัดจำคงค้างในไฟล์'];
  if (has(/การจ่ายชำระหนี้|ยอดตามใบรับ|อนุมัติจ่าย/)) return [['pv', 'cfc'], 'พบชื่อรายงานการจ่ายในไฟล์'];
  if (has(/รายการเคลื่อนไหวบัญชีธนาคาร|งบกระทบยอด/)) return [['cfc', 'rec'], 'พบชื่อรายงานบัญชีธนาคารของ EXPRESS'];
  if (sh(/main\s*all/i)) return [['pc'], 'มีชีต Main all'];
  if (sh(/ฐานะการเงิน/)) return [['bs', 'pnl'], 'มีชีตงบฐานะการเงิน'];
  if (sh(/headoffice|budget/i) || /headoffice|budget/.test(name)) return [['bud'], 'ชื่อชีต/ไฟล์เป็น Budget'];
  if (sh(/กระแสเงินสด|รวมทุกบัญชี/) || /cash\s*flow/.test(name)) return [['cfp'], 'เป็นไฟล์ Cash Flow'];
  if (has(/สินค้าที่เสนอ|งบประมาณที่เสนอ|ใบจัดสรร/)) return [['sale'], 'หัวคอลัมน์เป็นไฟล์ฝ่ายขาย'];
  if (has(/contractNo/)) return [['debt'], 'หัวคอลัมน์เป็น Template ภาระหนี้'];
  if (has(/Installment|Outstanding/) && has(/Principal/i)) return [['ren'], 'เป็นตารางดอกเบี้ยรายบุคคล'];
  if (sh(/^(.*\|)?(PL|P&L|ต้นทุน|กำไรขาดทุน)/i) || has(/งบกำไรขาดทุน/)) return [['pnl'], 'เป็นไฟล์งบกำไรขาดทุน'];
  if (has(/EXPENSE_TYPE|PAYMENT_DATE/)) return [['fc'], 'หัวคอลัมน์เป็น Template ประมาณการ'];
  if (has(/PL_PV_No/i)) return [['pv'], 'หัวคอลัมน์เป็น Template ใบสำคัญจ่าย'];
  if (has(/vchno|netpayment/i)) return [['ap'], 'หัวคอลัมน์เป็น Template เจ้าหนี้'];
  if (has(/ivNo|เลขที่\s*IV|Invoice\s*No|ใบแจ้งหนี้/i)) return [['iv'], 'หัวคอลัมน์เป็นใบแจ้งหนี้'];
  if (/stm|statement/.test(name) || (has(/ถอน|withdraw|debit/i) && has(/ฝาก|deposit|credit/i))) return [['stm'], 'หัวคอลัมน์เป็นรายการเดินบัญชี'];
  return [[], 'เดาชนิดไฟล์ไม่ได้ — เลือกจากรายการด้านล่าง'];
}
function ImportCenterPage({ go }) {
  const zone = shZone('import');
  const [got, setGot] = shState(null);     // { name, keys, why }
  const [busy, setBusy] = shState(false), [over, setOver] = shState(false), [zf, setZf] = shState('');
  const [last, setLast] = shState({});
  shEffect(() => {
    if (!(window.WTPData && WTPData.auditRecent)) return;
    let dead = false;
    WTPData.auditRecent(600).then(rows => { if (dead) return; const m = {}; (rows || []).forEach(r => { if (!m[r.entity]) m[r.entity] = r; }); setLast(m); }, () => {});
    return () => { dead = true; };
  }, []);
  const take = async (f) => { if (!f) return; setBusy(true); const [keys, why] = await saDetect(f); setBusy(false); setGot({ name: f.name, keys: keys.filter(k => shCan(saType(k)[5])), why }); };
  const types = SA_IMPORTS.filter(t => shCan(t[5]));
  const zones = SH_ZONES.filter(z => types.some(t => t[1] === z.key));
  const when = (e) => { const r = e && last[e]; return r ? fmtDate(r.ts) + ' · ' + (r.display_name || r.username || '') : ''; };
  return (
    <div className="page sh-page">
      <ShPageHead zone={zone} title="ศูนย์นำเข้าข้อมูล" sub="วางไฟล์แล้วระบบบอกว่าเป็นข้อมูลอะไร ลงที่หน้าไหน · การตรวจก่อนบันทึกอยู่ในหน้าปลายทาง" />
      <section className="sh-box" aria-label="ตรวจชนิดไฟล์">
        <label className={'sn-drop' + (over ? ' is-over' : '')} style={{ padding: 28 }} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }}>
          <ShIcon d="upload" size={26} /><b style={{ fontSize: 17 }}>{busy ? 'กำลังดูไฟล์…' : 'ลากไฟล์มาวาง หรือกดเลือกไฟล์'}</b><span>ดูแค่ว่าเป็นไฟล์อะไร ยังไม่บันทึกข้อมูล</span>
          <input type="file" accept=".xml,.xlsx,.xls,.xlsm,.csv,.tsv,.txt" onChange={e => { take(e.target.files[0]); e.target.value = ''; }} /></label>
        {got && <div role="status" className="sh-sec" style={{ gap: 8 }}>
          <span style={{ fontSize: 13.5 }}><b>{got.name}</b> — {got.why}</span>
          {got.keys.map((k, i) => { const t = saType(k); return (
            <div key={k} className="sh-wait"><span style={{ background: i ? '#EEF2EF' : zone.sol, color: i ? '#48524C' : '#fff' }}><ShIcon d={i ? 'file' : 'check'} size={17} /></span>
              <span><b>{(i ? 'หรือ ' : '') + t[2]}</b><em>ไปที่ {saName(t[5])} แล้วกด “{t[6]}” เลือกไฟล์นี้อีกครั้ง</em></span>
              <button type="button" className="sh-go" style={{ background: zone.sol }} onClick={() => go(t[5])}>เปิดหน้านี้</button></div>); })}
        </div>}
      </section>
      <section className="sh-sec" aria-label="ชนิดไฟล์ทั้งหมด">
        <div className="sn-calhd" style={{ padding: 0 }}><h2 className="sh-h">ชนิดไฟล์ทั้งหมด</h2><span className="sn-mut">{types.length} ชนิด</span><span style={{ flex: 1 }} />
          <div className="sn-seg">{[['', 'ทั้งหมด']].concat(zones.map(z => [z.key, z.name])).map(([k, l]) => <button key={k} type="button" aria-pressed={zf === k} onClick={() => setZf(k)}>{l}</button>)}</div></div>
        <div className="sh-cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(270px, 100%), 1fr))' }}>
          {types.filter(t => !zf || t[1] === zf).map(t => { const z = shZone(t[1]); return (
            <button key={t[0]} type="button" className="sh-card" style={{ gap: 8, padding: 16, borderRadius: 16 }} onClick={() => go(t[5])}>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><span className="sh-ztag" style={{ background: z.tint, color: z.fg }}>{z.name}</span><span className="sn-mut">{t[3]}</span></span>
              <b style={{ fontSize: 15 }}>{t[2]}</b>
              <span className="sh-cd" style={{ fontSize: 12.5 }}>{t[4]} → {saName(t[5])}</span>
              <span className="sh-io" style={{ display: 'block' }}>กด “{t[6]}”{t[8] ? ' · มี Template ให้ดาวน์โหลด' : ''}</span>
              {when(t[7]) && <span className="sn-mut">ข้อมูลเปลี่ยนล่าสุด {when(t[7])}</span>}
            </button>); })}
        </div>
      </section>
    </div>
  );
}

/* ══ จัดหมวดหมู่เมนู ═══════════════════════════════════════════════════════ */
const SA_MZONES = ['receive', 'pay', 'bank', 'head', 'news', 'system'];
const saDraft = (groups) => { const o = {}; SA_MZONES.forEach(z => { o[z] = groups.filter(g => g.zone === z).map(g => ({ key: g.key, label: g.label, items: g.items.map(it => it[0]) })); }); return o; };
function MenuSettingsPage({ toast }) {
  const [d, setD] = shState(() => saDraft(window.wtpMenuGroups()));
  const [saved, setSaved] = shState(true);
  const [z, setZ] = shState('receive');
  const [role, setRole] = shState('staff');
  if (!saManager()) return <SA_NO />;
  const zone = shZone(z), icon = (k) => window.WTP_PAGE_ICON[k];
  const edit = (f) => { const n = JSON.parse(JSON.stringify(d)); f(n); setD(n); setSaved(false); };
  const sees = (r, k) => window.WTPAuth.rolePages(r).includes(k);
  const sysPage = (k) => window.WTP_MANAGER_PAGES.has(k);   // หน้าตั้งค่าอยู่ด้านตั้งค่าเสมอ — ย้ายไปแล้วหาทางกลับยาก
  const save = () => { WTPOverride.setRaw('menu.layout', JSON.stringify({ v: 1, z: d })); setSaved(true); toast('บันทึกการจัดเมนูแล้ว ทุกคนจะเห็นเมนูใหม่'); };
  const reset = () => { if (!confirm('คืนเมนูทุกด้านเป็นค่าเริ่มต้น?')) return; WTPOverride.setRaw('menu.layout', '{}'); setD(saDraft(window.WTP_PAGE_GROUPS)); setSaved(true); toast('คืนเมนูเป็นค่าเริ่มต้นแล้ว'); };
  const cnt = (k) => d[k].reduce((n, g) => n + g.items.length, 0);
  const pv = d[z].map(g => ({ ...g, items: g.items.filter(k => sees(role, k)) })).filter(g => g.items.length);
  const seen = pv.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="page sh-page">
      <ShPageHead zone={shZone('system')} title="จัดหมวดหมู่เมนู" sub="จัดกลุ่ม ลำดับ และชื่อหมวดของเมนูให้ทั้งทีม · ใครเห็นเมนูไหนตั้งที่หน้า บทบาท & สิทธิ์">
        <span style={{ alignSelf: 'center', fontSize: 12.5, color: saved ? '#1B6B38' : '#8A5A00' }}>{saved ? 'บันทึกล่าสุดแล้ว' : 'มีการเปลี่ยนแปลงที่ยังไม่บันทึก'}</span>
        <button type="button" className="btn" onClick={reset}>คืนค่าเริ่มต้น</button><button type="button" className="btn btn-primary" disabled={saved} onClick={save}>บันทึกการจัดเมนู</button>
      </ShPageHead>
      <div role="tablist" aria-label="เลือกด้านงาน" className="sa-tabs">{SA_MZONES.map(k => { const x = shZone(k); return <button key={k} type="button" role="tab" aria-selected={k === z} onClick={() => setZ(k)} style={k === z ? { background: x.tint, color: x.fg, borderColor: x.tint } : undefined}><span className="sh-zic" style={{ background: k === z ? '#fff' : x.tint, color: x.fg }}><ShIcon d={x.icon} size={16} /></span>{x.name}<em>{cnt(k)}</em></button>; })}</div>
      <div className="sh-cols">
        <div className="sh-colmain" style={{ gap: 14 }}>
          {d[z].map((g, gi) => (
            <section key={g.key} className="sh-box">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 10 }}>
                <label className="sn-f" style={{ flex: '1 1 260px' }}><span>ชื่อหมวด</span><input className="input" value={g.label} maxLength={40} onChange={e => edit(n => { n[z][gi].label = e.target.value; })} /></label>
                <span className="sn-mut" style={{ paddingBottom: 10 }}>{g.items.length} เมนู</span>
                {!g.items.length && <button type="button" className="btn btn-sm" style={{ marginBottom: 6 }} onClick={() => edit(n => { n[z].splice(gi, 1); })}>ลบหมวดนี้</button>}
              </div>
              {g.items.map((k, i) => (
                <div key={k} className="sa-it">
                  <span className="sh-zic" style={{ background: zone.tint, color: zone.fg }}><ShIcon d={icon(k)} size={16} /></span>
                  <b>{saName(k)}</b>
                  <span className="sa-roles">{SA_ROLES.map(r => <span key={r} className={sees(r, k) ? '' : 'off'} title={SH_ROLE[r] + (sees(r, k) ? ' เห็นเมนูนี้' : ' ไม่เห็นเมนูนี้')} style={sees(r, k) ? { background: zone.tint, color: zone.fg } : undefined}>{SH_ROLE[r]}</span>)}</span>
                  <select className="input" style={{ width: 'auto', padding: '6px 8px', fontSize: 12.5 }} aria-label={'ย้าย ' + saName(k)} value="" onChange={e => { const [tz, ti] = e.target.value.split(':'); edit(n => { n[z][gi].items.splice(i, 1); n[tz][+ti].items.push(k); }); }}>
                    <option value="">ย้ายไป…</option>{SA_MZONES.filter(t => sysPage(k) ? t === 'system' : t !== 'system').map(t => d[t].map((x, ti) => (t === z && ti === gi ? null : <option key={t + ti} value={t + ':' + ti}>{shZone(t).name} › {x.label}</option>)))}</select>
                  <span className="sh-fv" style={{ padding: 0, border: 0, gap: 4 }}>
                    <button type="button" aria-label="เลื่อนขึ้น" disabled={!i} onClick={() => edit(n => { const a = n[z][gi].items; [a[i - 1], a[i]] = [a[i], a[i - 1]]; })}><ShIcon d="up" size={15} sw={2.2} /></button>
                    <button type="button" aria-label="เลื่อนลง" disabled={i === g.items.length - 1} onClick={() => edit(n => { const a = n[z][gi].items; [a[i + 1], a[i]] = [a[i], a[i + 1]]; })}><ShIcon d="down" size={15} sw={2.2} /></button></span>
                </div>
              ))}
            </section>
          ))}
          <button type="button" className="btn" style={{ alignSelf: 'flex-start' }} onClick={() => edit(n => { n[z].push({ key: 'x' + Date.now().toString(36), label: 'หมวดใหม่', items: [] }); })}>+ เพิ่มหมวดใหม่ในด้านนี้</button>
        </div>
        <aside className="sh-aside" style={{ flexBasis: 300 }}>
          <section className="sh-box"><h2 className="sh-h" style={{ fontSize: 17 }}>ตัวอย่างเมนูข้าง</h2>
            <div className="sn-seg" style={{ flexWrap: 'wrap' }}>{SA_ROLES.map(r => <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)}>{SH_ROLE[r]}</button>)}</div>
            <div style={{ borderRadius: 14, padding: 10, background: zone.tint }}>
              <b style={{ color: zone.fg, display: 'flex', alignItems: 'center', gap: 8 }}><ShIcon d={zone.icon} size={17} />{zone.name}</b>
              {pv.map(g => <div key={g.key}><div style={{ fontSize: 11.5, fontWeight: 600, color: zone.fg, padding: '10px 6px 3px' }}>{g.label}</div>{g.items.map(k => <div key={k} style={{ display: 'flex', gap: 9, alignItems: 'center', padding: '6px', fontSize: 13.5 }}><ShIcon d={icon(k)} size={15} sw={1.9} />{saName(k)}</div>)}</div>)}
              {!pv.length && <div style={{ padding: 10, fontSize: 13 }}>บทบาทนี้จะไม่เห็นด้านนี้ในเมนู</div>}
            </div>
            <span className="sn-mut">{SH_ROLE[role]}เห็น {seen} จาก {cnt(z)} เมนูในด้านนี้</span></section>
          <section className="sh-box"><h2 className="sh-h" style={{ fontSize: 17 }}>เมนูโปรดรายคน</h2><span className="sh-cd">แต่ละคนเลือกเมนูโปรดเองได้ที่หน้าหลัก การจัดหมวดที่นี่ไม่กระทบเมนูโปรด</span></section>
        </aside>
      </div>
    </div>
  );
}

/* ══ บทบาท & สิทธิ์ ═════════════════════════════════════════════════════════ */
const SA_ROLES = ['manager', 'staff', 'owner', 'viewer', 'presenter'];
const SA_ACTS = [['canEdit', 'เพิ่ม / แก้ไข'], ['canDelete', 'ลบ'], ['canApprove', 'อนุมัติรายการ'], ['canManageUsers', 'จัดการผู้ใช้']];
function RolesPage({ data, go, toast }) {
  const [role, setRole] = shState('staff');
  const [d, setD] = shState(null);           // Set ที่กำลังแก้ · null = ยังไม่แก้
  if (!saManager()) return <SA_NO />;
  const A = window.WTPAuth, zoneSys = shZone('system');
  const cur = d || new Set(A.rolePages(role));
  const users = (data.users || []).filter(u => uIsActive(u.active));
  const mine = users.filter(u => (u.role || 'viewer') === role);
  const own = mine.filter(u => uParsePages(u.pages).length);
  const locked = role === 'manager';
  const zones = SH_ZONES.map(z => ({ z, items: window.wtpMenuGroups().filter(g => g.zone === z.key).reduce((a, g) => a.concat(g.items), []).filter(it => locked || !window.WTP_MANAGER_PAGES.has(it[0])) })).filter(x => x.items.length);
  const pick = (r) => { if (d && !confirm('ยังไม่ได้บันทึกการแก้ของ ' + SH_ROLE[role] + ' ทิ้งแล้วเปลี่ยนบทบาท?')) return; setD(null); setRole(r); };
  const flip = (keys, on) => { const n = new Set(cur); keys.forEach(k => (on ? n.add(k) : n.delete(k))); setD(n); };
  const write = (val) => { const all = { ...window.wtpRoleCfg() }; if (val) all[role] = val; else delete all[role]; WTPOverride.setRaw('roles.pages', JSON.stringify(all)); setD(null); };
  const custom = !!window.wtpRoleCfg()[role];
  return (
    <div className="page sh-page">
      <ShPageHead zone={zoneSys} title="บทบาท & สิทธิ์" sub="ตั้งหน้าที่แต่ละบทบาทเห็นเป็นค่าเริ่มต้น · สิทธิ์แก้ไขและลบผูกกับบทบาทของบัญชีที่ฐานข้อมูล เปลี่ยนจากหน้านี้ไม่ได้">
        <button type="button" className="btn" onClick={() => go('users')}><ShIcon d="users" size={15} />จัดการผู้ใช้</button></ShPageHead>
      <div className="sa-rolecards">{SA_ROLES.map(r => { const n = users.filter(u => (u.role || 'viewer') === r).length; return (
        <button key={r} type="button" className="sh-card" aria-pressed={r === role} style={{ gap: 6, padding: 16, borderRadius: 16, borderColor: r === role ? '#257F45' : undefined, boxShadow: r === role ? '0 0 0 1px #257F45' : undefined }} onClick={() => r !== role && pick(r)}>
          <b style={{ fontSize: 15 }}>{SH_ROLE[r]} <span className="sn-mut">{r}</span></b><span className="sh-cd" style={{ fontSize: 12.5 }}>{(ROLE_LABELS[r] || {}).desc}</span><span className="sn-mut">{n} คน · เห็น {A.rolePages(r).length} หน้า{window.wtpRoleCfg()[r] ? ' · ปรับแล้ว' : ''}</span></button>); })}</div>
      <section className="sh-box">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}><h2 className="sh-h" style={{ fontSize: 17 }}>{SH_ROLE[role]}</h2>
          <span style={{ flex: 1 }} />{!locked && custom && <button type="button" className="btn" onClick={() => { if (confirm('คืนหน้าของ ' + SH_ROLE[role] + ' เป็นค่าเริ่มต้น?')) { write(null); toast('คืนค่าเริ่มต้นแล้ว'); } }}>คืนค่าเริ่มต้น</button>}
          {!locked && <button type="button" className="btn btn-primary" disabled={!d || !cur.size} onClick={() => { write([...cur].join(',')); toast('บันทึกหน้าของ ' + SH_ROLE[role] + ' แล้ว'); }}>บันทึก</button>}</div>
        <div className="sa-roles" style={{ gap: 6 }}><span style={{ background: '#EFF8F1', color: '#1B6B38' }}>✓ ดูข้อมูล</span>{SA_ACTS.map(([k, l]) => { const on = A.roleCan(role, k); return <span key={k} className={on ? '' : 'off'} style={on ? { background: '#EFF8F1', color: '#1B6B38' } : undefined}>{(on ? '✓ ' : '✕ ') + l}</span>; })}</div>
        <span className="sh-cd">{locked ? 'หัวหน้าการเงินเห็นทุกหน้าเสมอ เพื่อไม่ให้ล็อกตัวเองออกจากหน้าตั้งค่า' : 'หน้าในด้านตั้งค่าเปิดให้เฉพาะหัวหน้าการเงิน' + (own.length ? ' · ' + own.length + ' คนถูกเลือกหน้าไว้รายคน จึงไม่ตามค่านี้ (' + own.map(u => u.displayName || u.username).join(', ') + ')' : '')}</span>
        {zones.map(({ z, items }) => { const on = items.filter(it => cur.has(it[0])).length; return (
          <div key={z.key} className="sh-sec" style={{ gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><b style={{ color: z.fg, fontSize: 13.5 }}>{z.name}</b><span className="sn-mut">{on} / {items.length}</span>{!locked && <button type="button" className="sh-lnk" onClick={() => flip(items.map(i => i[0]), on < items.length)}>{on < items.length ? 'เลือกทั้งด้าน' : 'ล้างทั้งด้าน'}</button>}</div>
            <div className="sa-pages">{items.map(([k, l]) => <label key={k} style={cur.has(k) ? { background: z.tint, borderColor: 'transparent' } : undefined}><input type="checkbox" checked={cur.has(k)} disabled={locked} onChange={e => flip([k], e.target.checked)} />{l}</label>)}</div>
          </div>); })}
        {d && !cur.size && <span style={{ fontSize: 12.5, color: '#C23B2B' }}>ต้องเลือกอย่างน้อย 1 หน้า</span>}
      </section>
    </div>
  );
}

/* ══ คำขอบัญชี ═════════════════════════════════════════════════════════════ */
// จำนวนคำขอที่รอ — กระดิ่ง/เมนู (โหลดเฉพาะ manager · ทุก 5 นาที · ใช้ร่วมกันทั้งแอป)
const saReq = { rows: [], err: null, loaded: false, busy: null };
function saReqLoad() {
  if (saReq.busy) return saReq.busy;
  const p = window.WTPData && WTPData.tableRows ? WTPData.tableRows('accountRequests') : Promise.reject({ kind: 'no-table' });
  saReq.busy = p.then(rows => { rows.sort((a, b) => String(b.at || '').localeCompare(String(a.at || ''))); saReq.rows = rows; saReq.err = null; }, e => { saReq.err = e; })
    .then(() => { saReq.loaded = true; saReq.busy = null; window.dispatchEvent(new Event('bio-acc-req')); });
  return saReq.busy;
}
function useSaReq() {
  const [, tick] = shState(0);
  const on = saManager();
  shEffect(() => {
    if (!on) return;
    const f = () => tick(n => n + 1);
    window.addEventListener('bio-acc-req', f);
    if (!saReq.loaded) saReqLoad();
    const t = setInterval(saReqLoad, 300000);
    return () => { window.removeEventListener('bio-acc-req', f); clearInterval(t); };
  }, [on]);
  return on ? saReq : { rows: [], err: null, loaded: true };
}
// งานที่ยังต้องทำ = คำขอใหม่ + อนุมัติแล้วแต่ยังไม่ได้สร้างรหัสผ่าน
const saReqOpen = (q) => q.rows.filter(r => r.status === 'new' || r.status === 'approved');
const SA_RST = { new: ['รอตรวจ', '#8A5A00', '#FFF4DE'], approved: ['รอสร้างรหัสผ่าน', '#1F56B8', '#EAF2FF'], done: ['เสร็จแล้ว', '#177A4D', '#E6F7EE'], rejected: ['ไม่อนุมัติ', '#C23B2B', '#FDECEA'] };
function UserApprovePage({ data, setData, toast }) {
  const q = useSaReq();
  const [tab, setTab] = shState('open');
  const [ap, setAp] = shState(null);        // { r, username, role, pages }
  const [busy, setBusy] = shState(false);
  shEffect(() => { if (saManager()) saReqLoad(); }, []);
  if (!saManager()) return <SA_NO />;
  const list = tab === 'open' ? saReqOpen(q) : q.rows.filter(r => r.status === 'done' || r.status === 'rejected');
  const userOf = (u) => (data.users || []).find(x => String(x.username || '').trim().toLowerCase() === u);
  const mark = (r, patch, msg) => { setBusy(true); return WTPData.tableSave('accountRequests', { ...r, ...patch, by: snMe(), doneAt: new Date().toISOString() }).then(() => { toast(msg); return saReqLoad(); }, e => { toast(snErrText(e)); throw e; }).finally(() => setBusy(false)); };
  const reject = (r) => { const why = prompt('เหตุผลที่ไม่อนุมัติ (เก็บไว้ในประวัติ ไม่ได้ส่งให้ผู้ขอ)', ''); if (why !== null) mark(r, { status: 'rejected', reason: why }, 'บันทึกว่าไม่อนุมัติแล้ว').catch(() => {}); };
  const approve = () => {
    const u = ap.username.trim().toLowerCase();
    mark(ap.r, { status: 'approved', username: u, role: ap.role }, 'อนุมัติแล้ว เหลือสร้างรหัสผ่าน').then(() => {
      setData(x => ((x.users || []).some(v => String(v.username || '').trim().toLowerCase() === u) ? x : { ...x, users: [{ id: WTPData.newId(), username: u, displayName: ap.r.name, role: ap.role, pages: uStripPages(ap.pages, ap.role), department: ap.r.dept, note: [ap.r.pos, ap.r.contact].filter(Boolean).join(' · '), active: 'true' }, ...(x.users || [])] }));
      setAp(null);
    }, () => {});
  };
  const uBad = ap && (!/^[a-z0-9][a-z0-9._-]{2,29}$/.test(ap.username.trim().toLowerCase()) ? 'ใช้ a-z 0-9 . _ - ยาว 3–30 ตัว' : userOf(ap.username.trim().toLowerCase()) ? 'มีชื่อผู้ใช้นี้อยู่แล้ว' : '');
  const tool = <a className="btn btn-sm" href="tools/supabase-auth-setup.html" target="_blank" rel="noopener">เปิดเครื่องมือตั้งรหัสผ่าน</a>;
  return (
    <div className="page sh-page">
      <ShPageHead zone={shZone('system')} title="อนุมัติผู้ใช้" sub="คำขอเปิดบัญชีและคำขอตั้งรหัสผ่านใหม่จากหน้าเข้าสู่ระบบ" />
      {q.err && <div className="sn-note" role="alert"><span style={{ flex: 1 }}>{q.err.kind === 'no-table' ? <React.Fragment><b>ยังไม่เปิดรับคำขอ</b> — ต้องรันไฟล์ supabase/shell-extras.sql ใน Supabase หนึ่งครั้งก่อน</React.Fragment> : 'โหลดคำขอไม่สำเร็จ — ' + snErrText(q.err)}</span><button type="button" className="btn btn-sm" onClick={saReqLoad}>ลองใหม่</button></div>}
      <div className="sn-seg" style={{ alignSelf: 'flex-start' }}><button type="button" aria-pressed={tab === 'open'} onClick={() => setTab('open')}>ต้องทำ <b>{saReqOpen(q).length}</b></button><button type="button" aria-pressed={tab === 'past'} onClick={() => setTab('past')}>ประวัติ</button></div>
      <div className="sh-sec">{list.map(r => { const s = SA_RST[r.status] || SA_RST.new, forgot = r.kind === 'forgot', u = userOf(r.username); return (
        <section key={r.id} className="sh-box" style={{ gap: 8 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}><span className="sh-chip" style={{ background: '#EEF2EF', color: '#48524C' }}>{forgot ? 'ลืมรหัสผ่าน' : 'ขอเปิดบัญชี'}</span><b style={{ fontSize: 16 }}>{forgot ? r.username : r.name}</b><SnTag d={s} /><span style={{ marginLeft: 'auto' }} className="sn-mut">{snL(shISO(r.at))}</span></div>
          <span className="sh-cd">{forgot ? (u ? 'ผู้ใช้: ' + (u.displayName || u.username) + ' · ' + (SH_ROLE[u.role] || u.role) : 'ไม่มีชื่อผู้ใช้นี้ในรายชื่อ — ตรวจกับผู้ขอก่อน') : ['ชื่อผู้ใช้ ' + r.username, r.dept, r.pos].filter(Boolean).join(' · ')}{r.contact && ' · ติดต่อ ' + r.contact}</span>
          {r.why && <span className="sh-cd">ใช้ทำ: {r.why}</span>}
          {r.reason && <span className="sh-cd">เหตุผล: {r.reason}</span>}
          {r.by && <span className="sn-mut">ดำเนินการโดย {r.by}</span>}
          {(r.status === 'approved' || (forgot && r.status === 'new')) && <span className="sh-cd">{forgot ? 'ยืนยันตัวผู้ขอทางโทรศัพท์หรือพบหน้าก่อน แล้ว' : ''}ตั้งรหัสผ่านให้ <b>{r.username}</b>{r.role && <React.Fragment> (role <b>{r.role}</b>)</React.Fragment>} ในเครื่องมือ บอกรหัสกับเจ้าของบัญชีโดยตรง แล้วกด “ทำแล้ว”</span>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {r.status === 'new' && !forgot && <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={() => setAp({ r, username: r.username, role: 'viewer', pages: '' })}>ตรวจและอนุมัติ</button>}
            {(r.status === 'approved' || (forgot && r.status === 'new')) && <React.Fragment>{tool}<button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={() => mark(r, { status: 'done' }, 'ปิดคำขอแล้ว').catch(() => {})}>ทำแล้ว</button></React.Fragment>}
            {r.status === 'new' && <button type="button" className="btn btn-sm" disabled={busy} onClick={() => reject(r)}>ไม่อนุมัติ</button>}
          </div>
        </section>); })}
        {!list.length && !q.err && <div className="sn-empty">{!q.loaded ? 'กำลังโหลด…' : tab === 'open' ? 'ไม่มีคำขอค้าง' : 'ยังไม่มีประวัติ'}</div>}</div>
      {ap && <SnDialog title={'อนุมัติ ' + ap.r.name} width={680} onClose={() => setAp(null)} sub={[ap.r.dept, ap.r.pos, ap.r.contact].filter(Boolean).join(' · ')}
        foot={<React.Fragment><button type="button" className="btn" onClick={() => setAp(null)}>ยกเลิก</button><span style={{ flex: 1 }} /><button type="button" className="btn btn-primary" disabled={busy || !!uBad} onClick={approve}>อนุมัติ</button></React.Fragment>}>
        <div className="sn-form">
          <label className="sn-f"><span>ชื่อผู้ใช้ {uBad && <em style={{ color: '#C23B2B', fontStyle: 'normal' }}>· {uBad}</em>}</span><input className="input" value={ap.username} onChange={e => setAp({ ...ap, username: e.target.value })} /></label>
          <label className="sn-f"><span>บทบาท</span><select className="input" value={ap.role} onChange={e => setAp({ ...ap, role: e.target.value, pages: '' })}>{SA_ROLES.filter(r => r !== 'presenter').map(r => <option key={r} value={r}>{SH_ROLE[r]} ({r})</option>)}</select></label>
          <div style={{ gridColumn: '1 / -1' }}><span className="sn-mut" style={{ display: 'block', marginBottom: 6 }}>หน้าที่เข้าถึงได้</span><UserPagePicker role={ap.role} value={ap.pages} onChange={v => setAp({ ...ap, pages: v })} /></div>
        </div>
      </SnDialog>}
    </div>
  );
}

Object.assign(window, { ImportCenterPage, MenuSettingsPage, RolesPage, UserApprovePage, useSaReq, saReqOpen });
