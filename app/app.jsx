// BIOAXEL Financial Dashboard – App shell, sidebar nav, routing, tweaks integration.
// Globals: React, ReactDOM, all dashboards & pages, WTPData

const { useState: aState, useEffect: aEffect, useMemo: aMemo } = React;

// ─── One-time stale-projects cache reset (2026-06-15) ───────────────────────
// อาการ: บางเครื่อง cache projects ค้างจำนวนเก่า (เช่น 319) < ชีตจริง (648) →
//   anti-wedge เด้งวนไม่หยุด (ข้อมูลไม่หาย เพราะระบบยึดชีต แต่ log รก + เครื่องหน่วง).
// แก้: ล้าง "เฉพาะ projects" ใน cache รอบเดียว — คง users ไว้ให้ยังล็อกอินได้ —
//   + ทิ้ง snapshot 120-คอลัมน์เก่า → บังคับ re-sync projects จากชีต (648) แล้วค้างนิ่ง.
// flag กันรันซ้ำ. ปลอดภัย: anti-empty-push + server base-reconcile กันดัน [] ทับชีต.
(function () {
  try {
    if (localStorage.getItem('bio-proj-resync-v1') === '1') return;
    var raw = localStorage.getItem('bio-fin-data-v8');
    if (raw) {
      var c = JSON.parse(raw);
      if (c && Array.isArray(c.projects)) { c.projects = []; localStorage.setItem('bio-fin-data-v8', JSON.stringify(c)); }
    }
    localStorage.removeItem('bio-proj-control-v2'); // ทิ้ง snapshot เก่า → ใช้ data.projects (synced 648) แทน
    localStorage.setItem('bio-proj-resync-v1', '1');
  } catch (_) {}
})();

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "themeMode": "green",
  "accentHue": 150,
  "fontPair": "plex",
  "density": "regular",
  "showAnimations": true
}/*EDITMODE-END*/;

// ─── Page catalog — แหล่งความจริงเดียวของ "หน้าทั้งหมด + กลุ่มในเมนู" ─────────
// ใช้ร่วมกัน 3 ที่: (ก) เมนู sidebar (ข) ตัวช้อยส์ "เลือกหน้าที่เข้าถึงได้" รายคน
// ในหน้า Users (ค) ลำดับ fallback ตอน redirect. เพิ่มหน้าใหม่ → เพิ่มที่นี่ที่เดียว
// (แล้วต่อ route + case ใน App ตามปกติ) ไม่งั้นหน้าใหม่จะไม่โผล่ในตัวเลือกสิทธิ์.
//   zone = ด้านงาน (SH_ZONES ใน shell_nav.jsx) → ใช้จัดเมนูข้าง/หน้ารวม · icon = คีย์ใน SH_IC
const PAGE_GROUPS = [
  { key: 'home', zone: 'home', label: 'หน้าหลัก', items: [
    ['home', 'หน้าหลัก', 'home'],
  ] },
  // ── ด้านรับ
  { key: 'rcv', zone: 'receive', label: 'งานรับเงินประจำวัน', items: [
    ['invoices',  'ลูกหนี้คงค้าง',        'file'],
    ['daily',     'รายงานรับเงินรายวัน',  'calendar'],
    ['receipts',  'ประวัติรับเงิน',        'clock'],
    ['iv_report', 'รายงานติดตาม IV',      'list'],
  ] },
  { key: 'proj', zone: 'receive', label: 'โครงการ & สัญญา', items: [
    ['projects',   'โครงการ · Project Control', 'folder'],
    ['guarantees', 'หลักค้ำประกันสัญญา',        'shield'],
  ] },
  { key: 'sts', zone: 'receive', label: 'STS & ค่าบริการ', items: [
    ['sts_workflow', 'STS Workflow',   'recon'],
    ['sts_calc',     'STS Calculator', 'calc'],
  ] },
  // ── ด้านจ่าย
  { key: 'pay', zone: 'pay', label: 'วางแผนจ่าย', items: [
    ['data_payable',  'เจ้าหนี้คงค้าง',     'list'],
    ['data_pv',       'ใบสำคัญจ่าย (PV)',   'file'],
    ['data_forecast', 'ประมาณการรายจ่าย',   'trend'],
    ['checks',        'เช็คจ่ายล่วงหน้า',   'cheque'],
    ['recurring',     'ค่าใช้จ่ายประจำ',    'sync'],
  ] },
  // ── ด้านธนาคาร
  { key: 'bankday', zone: 'bank', label: 'ธนาคารรายวัน', items: [
    ['daily_balance', 'บันทึกยอดธนาคาร', 'bank'],
    ['bank_diary',    'Bank Daily',      'coins'],
    // ★ 'data_bank' (บัญชีธนาคาร) ไม่อยู่ในเมนูแล้ว — ย้ายไปเป็นแท็บในหน้า daily_balance
    //   (route/case ยังเหลือไว้ เผื่อผู้ใช้เก่าที่มีสิทธิ์เฉพาะ data_bank)
  ] },
  { key: 'recon', zone: 'bank', label: 'กระทบยอด', items: [
    ['bank_recon', 'กระทบยอดธนาคาร',         'recon'],
    ['cf_coding',  'งบกระทบยอดกระแสเงินสด',  'pie'],
  ] },
  { key: 'loan', zone: 'bank', label: 'เงินกู้ & ดอกเบี้ย', items: [
    ['debt',          'ภาระหนี้ทั้งหมด',        'coins'],
    ['debt_ledger',   'Debt Ledger · ดอกเบี้ย', 'percent'],
    ['interest_calc', 'คำนวณดอกเบี้ย',          'calc'],
  ] },
  // ── วิเคราะห์ & นำเสนอ
  { key: 'plan', zone: 'head', label: 'วางแผน & วิเคราะห์', items: [
    ['funding_plan', 'แผนการเงินล่วงหน้า',    'trend'],
    ['cashflow',     'Weekly Forecast',       'calendar'],
    ['budget',       'Budget Control Center', 'gauge'],
  ] },
  // กลุ่ม "งบการเงิน" (2026-11-25 · แบบ Water POG) — 3 งบอยู่ด้วยกัน
  { key: 'fin', zone: 'head', label: 'งบการเงิน', items: [
    ['cashflow_present', 'งบกระแสเงินสด',        'present'],
    ['pnl',              'งบกำไรขาดทุน (P&L)',  'pie'],
    ['balance_sheet',    'งบแสดงฐานะการเงิน',    'scale'],
  ] },
  { key: 'exec', zone: 'head', label: 'นำเสนอผู้บริหาร', items: [
    ['warroom1', 'War Room · รายรับ',  'gauge'],
    ['warroom2', 'War Room · รายปี',   'insight'],
    ['investor', 'Investor Dashboard', 'present'],
  ] },
  // ── ประกาศ & ปฏิทิน · ศูนย์นำเข้า (2026-12-22)
  { key: 'news', zone: 'news', label: 'ประกาศ & ปฏิทิน', items: [
    ['announce',     'ประกาศภายในฝ่าย',             'mega'],
    ['pay_calendar', 'ปฏิทินรอบจ่าย & วันหยุด',     'calendar'],
  ] },
  { key: 'import', zone: 'import', label: 'ศูนย์นำเข้า', items: [
    ['import', 'นำเข้าข้อมูล', 'upload'],
  ] },
  // ── ตั้งค่า — manager เท่านั้น (บังคับใน canViewPage — เลือกให้ role อื่นไม่ได้)
  { key: 'system', zone: 'system', label: 'ระบบ', managerOnly: true, items: [
    ['users',        'จัดการผู้ใช้ & สิทธิ์', 'users'],
    ['user_approve', 'อนุมัติผู้ใช้',         'ucheck'],
    ['roles',        'บทบาท & สิทธิ์',        'shield'],
    ['menu',         'จัดหมวดหมู่เมนู',       'grid'],
    ['audit_log', 'Audit Log',            'history'],
    ['backup',    'สำรอง / กู้คืนข้อมูล', 'database'],
  ] },
];
// หน้าที่ไม่อยู่ในตัวเลือกสิทธิ์ — สิทธิ์ตามหน้าอื่น: alerts = เท่าหน้าหลัก · zone_* = เปิดได้ถ้าเปิดหน้าในด้านนั้นได้อย่างน้อย 1 หน้า
const EXTRA_ROUTES = new Set(['alerts', 'zone_receive', 'zone_pay', 'zone_bank', 'zone_head', 'zone_news', 'zone_system']);
const PAGE_ORDER   = PAGE_GROUPS.reduce((a, g) => a.concat(g.items.map(it => it[0])), []);
const PAGE_KEY_SET = new Set(PAGE_ORDER);
const PAGE_LABEL   = {};
PAGE_GROUPS.forEach(g => g.items.forEach(([k, label]) => { PAGE_LABEL[k] = label; }));
const MANAGER_ONLY_PAGES = new Set(PAGE_GROUPS
  .filter(g => g.managerOnly)
  .reduce((a, g) => a.concat(g.items.map(it => it[0])), []));
const PAGE_ICON = {};
PAGE_GROUPS.forEach(g => g.items.forEach(([k, , icon]) => { PAGE_ICON[k] = icon; }));

// ─── ค่าที่หัวหน้าการเงินตั้งให้ทั้งทีม (หน้า #menu / #roles · 2026-12-22) ───────
//   WTPOverride 'menu.layout' = { v:1, z:{ ด้านงาน: [{key,label,items:[หน้า]}] } } · 'roles.pages' = { role: 'หน้า,หน้า' }
//   ★ เรียกหลายร้อยครั้งต่อการวาดหนึ่งรอบ → จำผลไว้ แล้วล้างเมื่อ manualOverrides เปลี่ยน (event wtp-override-change)
let _shellCfg = null;
window.addEventListener('wtp-override-change', () => { _shellCfg = null; });
function wtpLoadShellCfg() {
  if (_shellCfg) return _shellCfg;
  const read = (k) => { try { const v = JSON.parse(String(all[k] || '{}')); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (_) { return {}; } };
  let all = {};
  try { all = WTPOverride._load(); } catch (_) {}
  const roles = read('roles.pages');
  _shellCfg = { raw: String(all['menu.layout'] || '') + '|' + String(all['roles.pages'] || ''), roles, groups: wtpApplyMenu(read('menu.layout')) };
  return _shellCfg;
}
// วางหน้าตามที่จัดไว้ · หน้าที่ไม่รู้จักตัดทิ้ง · หน้าที่ไม่ได้อยู่ในการจัด (เช่นหน้าใหม่) กลับไปหมวดเดิมของมัน = ไม่มีหน้าไหนหาย
function wtpApplyMenu(cfg) {
  const z = cfg.z;
  if (!z || typeof z !== 'object') return PAGE_GROUPS;
  const item = {}, seen = new Set(), out = [];
  PAGE_GROUPS.forEach(g => g.items.forEach(it => { item[it[0]] = it; }));
  const zones = [...new Set(PAGE_GROUPS.map(g => g.zone))];
  zones.forEach(zone => {
    if (zone === 'home' || zone === 'import' || !Array.isArray(z[zone])) return;
    z[zone].forEach((g, i) => {
      const items = (Array.isArray(g.items) ? g.items : []).filter(k => item[k] && k !== 'home' && k !== 'import' && !seen.has(k)
        && MANAGER_ONLY_PAGES.has(k) === (zone === 'system') && seen.add(k)).map(k => item[k]);
      out.push({ key: String(g.key || zone + i), zone, label: String(g.label || 'เมนู'), items });
    });
  });
  PAGE_GROUPS.forEach(g => {
    const miss = g.items.filter(it => !seen.has(it[0]));
    if (!miss.length) return;
    const at = out.find(x => x.key === g.key && x.zone === g.zone);
    if (at) at.items = at.items.concat(miss); else out.push({ ...g, items: miss });
  });
  return out;
}

// ─── "หน้าที่เลือกเอง" รายคน ────────────────────────────────────────────────
// เก็บเป็น CSV string ในฟิลด์ `pages` ของแถว users (สตริงล้วน → sync ผ่าน jsonb
// ได้เหมือนฟิลด์อื่น เช่น active:'true'). ว่าง = ไม่กำหนดเอง → ใช้ตาม role.
// รับทั้ง array และ string เผื่อ backend คืนคนละรูป.
function wtpParsePages(raw) {
  const arr = Array.isArray(raw) ? raw : String(raw == null ? '' : raw).split(',');
  return arr.map(s => String(s).trim()).filter(s => PAGE_KEY_SET.has(s));
}
function wtpPagesToStr(raw) { return wtpParsePages(raw).join(','); }

// ─── Role-based permission system ──────────────────────────────────────────
//
// Routes accessible per role + action flags. Read via window.WTPAuth.* helpers
// from any page. Role is set at login (in handleLogin) and persists in the
// session object in localStorage; it never changes mid-session so a simple
// global-object pattern is enough (no Context / re-render churn needed).
//
// ★ role = ค่าตั้งต้นของ "หน้าที่เห็น" + เป็นตัวคุม "สิทธิ์แก้ไข" (canEdit/canDelete/…)
//   เสมอ. ถ้า manager ตั้ง `pages` (เลือกเอง) ให้ user คนไหน → รายการนั้นชนะเฉพาะ
//   เรื่อง "หน้าที่เห็น" ส่วนสิทธิ์แก้ไขยังอิง role เดิม.
const ROLE_PERMS = {
  // ผู้บริหาร — เห็นเฉพาะ Dashboard (รายงานรับเงินรายวัน + War Room) — ไม่เห็นประมาณการ
  viewer: {
    pages: new Set(['home', 'daily', 'warroom1', 'warroom2', 'cashflow_present', 'announce', 'pay_calendar']),
    canEdit: false, canDelete: false, canApprove: false, canManageUsers: false,
  },
  // ฝ่ายการเงิน — ทำงานปกติ เพิ่ม/แก้ได้ แต่ลบไม่ได้ + ไม่เห็น audit + users
  staff: {
    pages: '*', excludePages: new Set(['users', 'audit_log', 'backup']),
    canEdit: true, canDelete: false, canApprove: true, canManageUsers: false,
  },
  // หัวหน้า — ทำได้ทุกอย่าง รวมจัดการ users + ดู audit log
  manager: {
    pages: '*',
    canEdit: true, canDelete: true, canApprove: true, canManageUsers: true,
  },
  // เจ้าของ — ดูได้ทุกหน้า แต่แก้/ลบไม่ได้ + ไม่เห็น audit + users + บันทึก/บัญชีธนาคาร
  owner: {
    pages: '*', excludePages: new Set(['users', 'audit_log', 'backup', 'daily_balance', 'data_bank', 'bank_diary', 'bank_recon', 'import']),
    canEdit: false, canDelete: false, canApprove: false, canManageUsers: false,
  },
  // ผู้นำเสนอ (2026-11-25 · แบบ Water POG) — บัญชีกลางสำหรับพรีเซนต์ เห็นแค่กลุ่ม "งบการเงิน" 3 หน้า
  //   ดูอย่างเดียว (RLS: role นี้ไม่อยู่ใน staff/manager = เขียนไม่ได้ ยกเว้นตาราง execNotes ของโหมดบทวิเคราะห์)
  //   เข้าได้ 2 ทาง: ชื่อผู้ใช้ของบัญชีนี้ (WTP_CONFIG.PRESENTER_USERNAME) + รหัส หรือชื่อผู้ใช้ของคนที่ถูกติ๊ก
  //   "🎤 เข้าบัญชีผู้นำเสนอได้" (users.canPresent='true') + รหัสของบัญชีนี้ — ดู LoginPage / authSignInPresenterAlias
  //   ★ 2026-12-09 (ยกจาก POG) + War Room รายรับ / รายปี + Weekly Forecast (มีบทพูดแล้ว) · หน้าแรกหลังล็อกอินยังเป็นงบกระแสเงินสด (landing)
  presenter: {
    pages: new Set(['cashflow_present', 'pnl', 'balance_sheet', 'warroom1', 'warroom2', 'cashflow']),
    landing: 'cashflow_present',
    canEdit: false, canDelete: false, canApprove: false, canManageUsers: false,
  },
};
function _getSession() {
  try { return JSON.parse(localStorage.getItem('bio-session') || 'null'); } catch { return null; }
}
function _getRole() {
  const s = _getSession();
  return (s && s.role) || 'viewer';
}
function _getPerms(role) { return ROLE_PERMS[role] || ROLE_PERMS.viewer; }
// หน้าที่บทบาทนี้เห็น — ค่าที่ตั้งในหน้า บทบาท & สิทธิ์ ชนะค่าในโค้ด (ยกเว้น manager เห็นครบเสมอ)
function _roleSees(role, route) {
  const p = _getPerms(role);
  if (MANAGER_ONLY_PAGES.has(route) && p.canManageUsers !== true) return false;
  if (p.canManageUsers !== true && PAGE_KEY_SET.has(route)) {
    const set = wtpParsePages(wtpLoadShellCfg().roles[role]);
    if (set.length) return set.includes(route);
  }
  if (p.pages === '*') return !p.excludePages || !p.excludePages.has(route);
  return p.pages.has(route);
}
// หน้าที่ manager เลือกไว้ให้ user คนนี้ — null = ไม่ได้กำหนด → ใช้ตาม role
// (session.pages ถูกเติมจากแถว users ตอน sync — ดู effect ใน App)
function _getCustomPages() {
  const list = wtpParsePages((_getSession() || {}).pages);
  return list.length ? new Set(list) : null;
}
window.WTPAuth = {
  role() { return _getRole(); },
  can(action) { return _getPerms(_getRole())[action] === true; },
  roleCan(role, action) { return _getPerms(role)[action] === true; },
  // หน้าที่ role นี้เห็นตามค่าตั้งต้น (ยังไม่คิดรายการที่เลือกเอง) — หน้า Users ใช้ตั้งค่าเริ่มต้นให้ช่องติ๊ก
  rolePages(role) {
    const r = role || _getRole();
    return PAGE_ORDER.filter(k => _roleSees(r, k));
  },
  hasCustomPages() { return !!_getCustomPages(); },
  canViewPage(route) {
    if (route === 'alerts') return this.canViewPage('home');
    if (EXTRA_ROUTES.has(route)) {
      const zone = route.slice(5);
      return wtpLoadShellCfg().groups.some(g => g.zone === zone && g.items.some(it => this.canViewPage(it[0])));
    }
    const p = _getPerms(_getRole());
    // ★ พื้นบังคับ: หน้ากลุ่ม "ระบบ" ต้องเป็น manager เสมอ — รายการที่เลือกเองข้ามข้อนี้ไม่ได้
    if (MANAGER_ONLY_PAGES.has(route) && p.canManageUsers !== true) return false;
    const custom = _getCustomPages();
    if (custom) return custom.has(route);
    return _roleSees(_getRole(), route);
  },
  // First page this user is allowed to see — used for redirecting after login
  firstAllowedPage(allRoutes) {
    const land = _getPerms(_getRole()).landing;   // role ที่กำหนดหน้าแรกเอง (บัญชีผู้นำเสนอ → งบกระแสเงินสด)
    if (land && this.canViewPage(land)) return land;
    return (allRoutes || PAGE_ORDER).find(r => this.canViewPage(r)) || 'daily';
  },
};
Object.assign(window, { WTP_PAGE_GROUPS: PAGE_GROUPS, WTP_PAGE_LABEL: PAGE_LABEL, WTP_PAGE_ICON: PAGE_ICON, WTP_MANAGER_PAGES: MANAGER_ONLY_PAGES,
  wtpMenuGroups: () => wtpLoadShellCfg().groups, wtpRoleCfg: () => wtpLoadShellCfg().roles, wtpParsePages, wtpPagesToStr });

// ★ โครงหน้าระหว่างดึงข้อมูลจาก server รอบแรก (แทนหน้าว่าง/ศูนย์) — ตามแบบ Loader mode="page" · CSS .ldp-*
function DataLoadingState({ label }) {
  const bar = (w, h, r = 6) => <span className="ldp-sk" style={{ width: w, height: h, borderRadius: r }} />;
  const cols = [0, 1, 2, 3, 4];
  return (
    <div className="ldp" role="status" aria-label={'กำลังโหลด ' + label}>
      <span className="ldp-top" aria-hidden="true"><i /></span>
      <div className="ldp-hd">
        <div aria-hidden="true">{bar(130, 11)}{bar('min(360px, 80%)', 28, 9)}</div>
        <div className="ldp-chip"><span className="ldp-fill" aria-hidden="true"><i /></span><span className="ldp-lbl">กำลังโหลด <b>{label}</b></span><span className="ld-dots" aria-hidden="true"><i /><i /><i /></span></div>
      </div>
      <div className="ldp-kpis" aria-hidden="true">{[62, 54, 70, 48].map(w => <div key={w}>{bar('46%', 10)}{bar(w + '%', 24, 8)}{bar('32%', 10)}</div>)}</div>
      <div className="ldp-tbl" aria-hidden="true">
        <div className="ldp-tools">{bar('min(240px, 50%)', 34, 10)}<span style={{ flex: 1 }} />{bar(92, 34, 10)}{bar(120, 34, 10)}</div>
        <div className="ldp-row is-head">{cols.map(j => <span key={j}>{bar(30 + ((j * 29) % 30) + '%', 10)}</span>)}</div>
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <div key={i} className="ldp-row">{cols.map(j => <span key={j}>{bar(42 + ((i * 37 + j * 53) % 48) + '%', 11)}</span>)}</div>)}
      </div>
    </div>
  );
}


// ── rcpHasReceipt(receipts, iv) — "ใบ IV นี้มี receipt อยู่แล้วหรือยัง" ─────────────
// ★ คีย์หลัก = iv.id (เก็บใน receipt เป็น field `ivId`) ไม่ใช่ ivNo — "เลขที่ IV ไม่ unique"
//   (ใบคนละงานออกเลขเดียวกันได้) ⇒ เช็คด้วย ivNo จะมองว่าใบที่ 2 "มีแล้ว" แล้วข้ามทิ้ง =
//   ยอดรับเงินหายเงียบ ๆ. ใบที่ไม่มี id เลยค่อย fallback invoiceNo
function rcpHasReceipt(list, iv) {
  if (!iv) return false;
  const ivId = iv.id == null ? '' : String(iv.id);
  // ★ ใบที่มี id → ถือว่า "มีแล้ว" เฉพาะเมื่อเจอ receipt ที่ ivId ตรง เท่านั้น. ไม่ fallback
  //   invoiceNo ตรงนี้โดยตั้งใจ — ปล่อยให้ ensureReceiptForPaidInvoice (idempotent) เป็นคน
  //   ตัดสิน: มันจะ "อัปเดต + ผูก ivId" ให้ receipt เก่าที่ import มา แทนที่จะสร้างซ้ำ ⇒ แถวเก่า
  //   ค่อย ๆ ได้ ivId เอง (self-heal) แล้วรอบถัดไปถึงถูกกรองออก. ถ้า fallback ที่นี่ด้วย แถวเก่า
  //   จะไม่มีวันได้ ivId และใบที่ 2 ที่ "เลขที่ IV ซ้ำ" จะถูกมองว่ามีแล้ว → ตกหล่นถาวร
  return (list || []).some(r => r && (ivId
    ? String(r.ivId || '') === ivId
    : r.invoiceNo === iv.ivNo));
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = aState(() => {
    try {
      const s = JSON.parse(localStorage.getItem('bio-session') || 'null');
      if (!s) return false;
      const ttl = (window.WTP_CONFIG && window.WTP_CONFIG.SESSION_TTL_MS) || 0;
      if (ttl > 0 && Date.now() - s.time > ttl) { localStorage.removeItem('bio-session'); return false; }
      // บังคับ re-login: session ที่สร้างก่อน FORCE_LOGOUT_BEFORE → เด้งออกทันทีที่โหลดโค้ดใหม่
      const flb = (window.WTP_CONFIG && window.WTP_CONFIG.FORCE_LOGOUT_BEFORE) || 0;
      if (flb > 0 && s.time && s.time < flb) { localStorage.removeItem('bio-session'); return false; }
      return true;
    } catch { return false; }
  });
  const [currentUser, setCurrentUser] = aState(() => {
    try {
      const s = JSON.parse(localStorage.getItem('bio-session') || 'null');
      return s || null;
    } catch { return null; }
  });

  const handleLogin = (userObj) => {
    const session = { ...userObj, time: Date.now() };
    localStorage.setItem('bio-session', JSON.stringify(session));
    setCurrentUser(session);
    setIsLoggedIn(true);
    const summary = session.presentedBy
      ? 'เข้าสู่ระบบ (บัญชีผู้นำเสนอ · เข้าโดย ' + session.presentedBy + (session.presentedByUser ? ' / ' + session.presentedByUser : '') + ')'
      : 'เข้าสู่ระบบ';
    try { WTPData.logEvent && WTPData.logEvent('login', { actor: session, summary }); } catch (_) {}
    // ทุกคนที่ login เข้ามาต้องเจอหน้า Home ก่อนเสมอ (ไม่ว่า hash เดิมจะค้างหน้าไหน)
    //   ยกเว้นคนที่ไม่มีสิทธิ์หน้า Home (เช่น บัญชีผู้นำเสนอ) → หน้าแรกที่เข้าได้ = งบกระแสเงินสด
    const landing = window.WTPAuth.canViewPage('home') ? 'home' : window.WTPAuth.firstAllowedPage(PAGE_ORDER);
    try { window.location.hash = '#' + landing; } catch (_) {}
    setRoute(landing);
  };
  const handleLogout = () => {
    try { WTPData.logEvent && WTPData.logEvent('logout', { actor: currentUser, summary: 'ออกจากระบบ' }); } catch (_) {}
    try { if (WTPData.authSignOut) WTPData.authSignOut(); } catch (_) {}   // Phase 4: เคลียร์ Supabase session ด้วย
    localStorage.removeItem('bio-session');
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  // hash → route key · คีย์ที่ไม่รู้จัก (เช่น bookmark ของหน้าที่ถอดออกแล้ว) → home
  const routeFromHash = () => {
    const h = window.location.hash.replace(/^#/, '');
    return (PAGE_KEY_SET.has(h) || EXTRA_ROUTES.has(h)) ? h : 'home';
  };
  const [route, setRoute] = aState(routeFromHash);
  const [data, setData] = aState(() => WTPData.load());
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const { push: pushToast, node: toastNode } = useToasts();
  const [syncInfo, setSyncInfo] = aState(() => WTPData.getSyncStatus ? WTPData.getSyncStatus() : { status: 'offline', time: null });
  // ★ Loading state: true เมื่อข้อมูลจริงจาก server มาถึงครั้งแรกแล้ว (subscribe callback แรก)
  //   ใช้โชว์ "กำลังโหลด…" แทนหน้าว่าง/ศูนย์ ตอน fetch รอบแรก (เฉพาะตอน cache ยังว่าง)
  const [firstLoadDone, setFirstLoadDone] = aState(false);

  // Persist data on change + expose globally for debugging in DevTools console
  // + expose setData for WTPOverride (cloud-shared manual overrides)
  aEffect(() => {
    WTPData.save(data);
    window.__wtpData = data;
    window.__wtpSetData = setData;
    if (WTPData.buildLookups) {
      try { window.__wtpLookups = WTPData.buildLookups(data); } catch (_) {}
    }
  }, [data]);

  // Fire wtp-override-change เฉพาะเมื่อ data.manualOverrides เปลี่ยน
  // → EditableNumber/useOverrideSub re-render เมื่อ cloud sync ดึงค่าใหม่จาก user อื่น
  aEffect(() => {
    window.dispatchEvent(new CustomEvent('wtp-override-change', { detail: { key: '*' } }));
  }, [data.manualOverrides]);

  // เมนู/บทบาทที่หัวหน้าตั้งไว้เปลี่ยน (จากเครื่องนี้หรือเครื่องอื่น) → วาดเมนูและตรวจสิทธิ์ใหม่
  const [shellRaw, setShellRaw] = aState(() => wtpLoadShellCfg().raw);
  aEffect(() => {
    const on = () => setShellRaw(wtpLoadShellCfg().raw);
    on();
    window.addEventListener('wtp-override-change', on);
    return () => window.removeEventListener('wtp-override-change', on);
  }, []);

  // ── ติด class role-<role> ที่ <body> เพื่อให้ CSS ซ่อน ✏️ ของ owner ได้ทุกตำแหน่ง
  aEffect(() => {
    const role = (currentUser && currentUser.role) || 'viewer';
    // ลบ class เก่าก่อน
    document.body.className = document.body.className.replace(/\brole-[a-z]+\b/g, '').trim();
    document.body.classList.add(`role-${role}`);
  }, [currentUser]);

  // ── One-time migration: ดัน localStorage overrides ขึ้น cloud (รอบเดียวต่อ user)
  // ทุก user ที่เคยกรอกค่ามือไว้ใน localStorage จะถูก push ขึ้น Sheet อัตโนมัติ
  // เพื่อให้คนอื่น (ผู้บริหาร) มองเห็นค่าเดียวกัน
  const migratedRef = React.useRef(false);
  aEffect(() => {
    if (migratedRef.current) return;
    // รอจน manualOverrides โหลดจาก server เสร็จ (จะเป็น array แม้ว่าง)
    if (!Array.isArray(data.manualOverrides)) return;
    if (localStorage.getItem('bio-override-migrated-v1') === '1') {
      migratedRef.current = true;
      return;
    }
    try {
      const local = JSON.parse(localStorage.getItem('bio-manual-overrides') || '{}');
      const localKeys = Object.keys(local);
      if (localKeys.length === 0) {
        localStorage.setItem('bio-override-migrated-v1', '1');
        migratedRef.current = true;
        return;
      }
      const existingKeys = new Set(data.manualOverrides.map(r => r && r.key).filter(Boolean));
      const toAdd = localKeys.filter(k => !existingKeys.has(k));
      if (toAdd.length === 0) {
        localStorage.setItem('bio-override-migrated-v1', '1');
        migratedRef.current = true;
        return;
      }
      let updatedBy = '';
      try { updatedBy = (JSON.parse(localStorage.getItem('bio-session') || 'null') || {}).username || ''; } catch (_) {}
      const updatedAt = new Date().toISOString();
      const newRows = toAdd.map(key => ({
        id: `ov_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}_${key.slice(0, 8)}`,
        key, value: Number(local[key]), updatedBy, updatedAt,
      }));
      setData(d => ({ ...d, manualOverrides: [...(d.manualOverrides || []), ...newRows] }));
      localStorage.setItem('bio-override-migrated-v1', '1');
      migratedRef.current = true;
      pushToast && pushToast(`อัปโหลดค่า manual override ${newRows.length} รายการขึ้นระบบกลาง — ผู้ใช้คนอื่นจะเห็นแล้ว`);
    } catch (_) { /* non-fatal */ }
  }, [data.manualOverrides]);

  // Subscribe to server data updates (from data_sync.js / data_supabase.js)
  aEffect(() => {
    if (!WTPData.subscribe) { setFirstLoadDone(true); return; }
    const unsub = WTPData.subscribe(serverData => {
      setData(serverData);
      setFirstLoadDone(true);   // ★ ข้อมูลจริงจาก server มาถึงแล้ว → เลิกโชว์ loading
    });
    const onStatus = e => setSyncInfo(e.detail);
    window.addEventListener('wtpSyncStatus', onStatus);
    // ★ ตาข่ายกันแถบสถานะค้าง: event อาจยิงไปแล้วก่อน listener นี้จะติด (sync จบเร็วกว่า React mount)
    //   → poll เบา ๆ ทุก 30 วิ แล้ว setState เฉพาะตอนค่าเปลี่ยนจริง (ไม่ re-render ฟรี ๆ)
    const pollStatus = setInterval(() => {
      if (!WTPData.getSyncStatus) return;
      const s = WTPData.getSyncStatus();
      setSyncInfo(prev => (
        prev && prev.status === s.status
        && String(prev.time || '') === String(s.time || '')
        && prev.lastError === s.lastError
      ) ? prev : s);
    }, 30000);
    // กันค้าง: ถ้า server โหลดไม่สำเร็จ/ไม่ยิง callback ใน 12 วิ → เลิกโชว์ loading (โชว์หน้าตามจริง)
    const failSafe = setTimeout(() => setFirstLoadDone(true), 12000);
    return () => { unsub(); clearTimeout(failSafe); clearInterval(pollStatus); window.removeEventListener('wtpSyncStatus', onStatus); };
  }, []);

  // ── แจ้งเตือนผู้ใช้เมื่อ sync ถูกบล็อก/รีซิงค์ (เดิมขึ้นแค่ใน console ผู้ใช้ไม่เห็น
  //    เลยนึกว่า "เพิ่มแล้วไม่ติด" → ทำซ้ำหลายรอบ). data_sync.js dispatch event เหล่านี้.
  aEffect(() => {
    // throttle: กัน toast เด้งรัวตอน wedge วน (โชว์ได้ไม่เกิน 1 ครั้ง/12 วิ)
    let lastGuardToast = 0;
    const guardThrottled = () => {
      const now = Date.now();
      if (now - lastGuardToast < 12000) return false;
      lastGuardToast = now; return true;
    };
    // toast sync ทั้งหมดปิดเงียบ (ผู้ใช้ขอ 2026-06-14 — เด้งบ่อยรำคาญ)
    //   onBlocked (guard กันข้อมูลหาย) / onRecovered / onConfirmed
    //   การบันทึก·ดึงข้อมูล·guard ยังทำงานปกติทุกอย่าง — แค่ "ไม่เด้ง popup"
    //   onBlocked ยัง log ลง console ไว้ debug (guardThrottled กัน log รัว)
    const onBlocked = (e) => {
      if (!guardThrottled()) return;
      const list = ((e.detail && e.detail.blocked) || [])
        .map(b => `${b.entity} (${b.prev}→${b.now})`).join(', ');
      console.warn('[WTP Sync] guard บล็อกการเปลี่ยนแปลงผิดปกติ' + (list ? ' (' + list + ')' : '') + ' · ดึงข้อมูลจริงจากชีตแทน');
    };
    const onRecovered = () => {};
    const onConfirmed = () => {};
    window.addEventListener('wtpSyncBlocked', onBlocked);
    window.addEventListener('wtpSyncRecovered', onRecovered);
    window.addEventListener('wtpSyncConfirmed', onConfirmed);
    return () => {
      window.removeEventListener('wtpSyncBlocked', onBlocked);
      window.removeEventListener('wtpSyncRecovered', onRecovered);
      window.removeEventListener('wtpSyncConfirmed', onConfirmed);
    };
  }, []);

  // ── Auto-logout เมื่อไม่ได้ใช้งานเกินกำหนด (idle timeout) ──────────────────
  // เครื่องที่เปิดเว็บค้างไว้เฉยๆ จะถูกเด้งกลับหน้า LOGIN อัตโนมัติ เพื่อ:
  //   (1) ไม่ให้ sync ดีดข้อมูลขึ้นชีตในนามคนที่ไม่ได้ใช้งาน (audit log ขึ้นชื่อผิด)
  //       — คู่กับ guard "ไม่ล็อกอิน = ไม่ push" ใน data_sync.js
  //   (2) ความปลอดภัย (เครื่องวางทิ้งไว้)
  // วัด activity จาก mouse/keyboard/scroll/touch แล้วเช็คทุก 30 วิ. นอกจากนี้
  // ยังเช็ค session หมดอายุ (SESSION_TTL_MS) ขณะเปิดแท็บค้าง — เดิมเช็คแค่ตอนโหลดหน้า
  const lastActivityRef = React.useRef(Date.now());
  aEffect(() => {
    if (!isLoggedIn) return;
    const IDLE_MS = (window.WTP_CONFIG && window.WTP_CONFIG.IDLE_LOGOUT_MS) || 0;
    const TTL_MS  = (window.WTP_CONFIG && window.WTP_CONFIG.SESSION_TTL_MS) || 0;
    if (IDLE_MS <= 0 && TTL_MS <= 0) return;  // ปิดทั้งคู่ → ไม่ต้องทำอะไร
    lastActivityRef.current = Date.now();
    let lastBump = 0;
    const bump = () => {
      const now = Date.now();
      if (now - lastBump < 5000) return;   // throttle: อัปเดตทุก ~5 วิพอ (กันยิงรัวตอนขยับเมาส์)
      lastBump = now;
      lastActivityRef.current = now;
    };
    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'click'];
    events.forEach(ev => window.addEventListener(ev, bump, { passive: true }));
    const doLogout = (reason) => {
      handleLogout();
      try {
        pushToast && pushToast(
          reason === 'ttl'  ? 'ออกจากระบบอัตโนมัติ (เซสชันหมดอายุ) — กรุณาเข้าสู่ระบบใหม่'
        : reason === 'kick' ? 'ระบบบังคับออกจากระบบ (ผู้ดูแลสั่งรีเซ็ต) — กรุณาเข้าสู่ระบบใหม่'
        :                     'ออกจากระบบอัตโนมัติ (ไม่ได้ใช้งานเกิน 30 นาที) — กรุณาเข้าสู่ระบบใหม่');
      } catch (_) {}
    };
    const checkIdle = () => {
      const now = Date.now();
      let sessTime = 0;
      try { sessTime = (JSON.parse(localStorage.getItem('bio-session') || 'null') || {}).time || 0; } catch (_) {}
      // บังคับออก (admin สั่งผ่าน override `system.forceLogoutBefore` หรือ config FORCE_LOGOUT_BEFORE)
      if (sessTime > 0 && sessTime < forceLogoutThreshold()) { doLogout('kick'); return; }
      if (TTL_MS > 0 && sessTime > 0 && (now - sessTime) > TTL_MS) { doLogout('ttl'); return; }
      if (IDLE_MS > 0 && (now - lastActivityRef.current) > IDLE_MS) { doLogout('idle'); return; }
    };
    const timer = setInterval(checkIdle, 30000);   // เช็คทุก 30 วิ
    const onVis = () => { if (!document.hidden) checkIdle(); };  // กลับมาที่แท็บ → เช็คทันที
    document.addEventListener('visibilitychange', onVis);
    return () => {
      events.forEach(ev => window.removeEventListener(ev, bump));
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [isLoggedIn]);

  // เส้นตายบังคับ logout = ค่ามากสุดระหว่าง config (deploy นี้) กับ override ที่ admin สั่งสด
  // session ใดที่ "สร้างก่อน" ค่านี้ → ถูกเด้งออก. ใช้ใน checkIdle + effect ด้านล่าง
  const forceLogoutThreshold = () => {
    let t = (window.WTP_CONFIG && window.WTP_CONFIG.FORCE_LOGOUT_BEFORE) || 0;
    try {
      const ov = Number(window.WTPOverride && WTPOverride.get('system.forceLogoutBefore'));
      if (ov && ov > t) t = ov;
    } catch (_) {}
    return t;
  };

  // เมื่อ poll ดึง manualOverrides ใหม่มา (admin กดปุ่ม "บังคับทุกคนออกจากระบบ") → เช็คทันที
  // (ไม่ต้องรอ interval 30 วิ) ให้เด้งออกเร็วที่สุดเท่าที่ข้อมูลมาถึง
  aEffect(() => {
    if (!isLoggedIn) return;
    let sessTime = 0;
    try { sessTime = (JSON.parse(localStorage.getItem('bio-session') || 'null') || {}).time || 0; } catch (_) {}
    if (sessTime > 0 && sessTime < forceLogoutThreshold()) {
      handleLogout();
      try { pushToast && pushToast('ระบบบังคับออกจากระบบ (ผู้ดูแลสั่งรีเซ็ต) — กรุณาเข้าสู่ระบบใหม่'); } catch (_) {}
    }
  }, [data.manualOverrides, isLoggedIn]);

  // ── Presence heartbeat: บอกระบบว่า "ฉันออนไลน์อยู่" (เห็นได้ในหน้า Users) ──────
  // เขียนผ่าน WTPData.pushPresence (POST เดี่ยว ไม่ผ่าน syncDiff, ไม่ลง audit).
  // เขียนเฉพาะเมื่อ: ล็อกอินอยู่ + แท็บกำลังถูกมอง (visible) + ยัง active (ภายใน 1 ช่วง
  // heartbeat) → คนที่เปิดค้างแล้ว idle (ใกล้โดน auto-logout) จะหยุด heartbeat เอง
  aEffect(() => {
    if (!isLoggedIn) return;
    const HB = (window.WTP_CONFIG && window.WTP_CONFIG.PRESENCE_HEARTBEAT_MS) || 0;
    if (HB <= 0 || !WTPData.pushPresence) return;
    const beat = () => {
      if (document.hidden) return;
      if ((Date.now() - lastActivityRef.current) > HB) return;   // idle → ข้าม
      let s = null; try { s = JSON.parse(localStorage.getItem('bio-session') || 'null'); } catch (_) {}
      if (!s || !s.username) return;
      WTPData.pushPresence({
        id: s.username, username: s.username,
        displayName: s.displayName || s.username, role: s.role || '',
        lastSeen: Date.now(),
      });
    };
    beat();                                  // ครั้งแรกทันทีตอนล็อกอิน/โหลด
    const t = setInterval(beat, HB);
    return () => clearInterval(t);
  }, [isLoggedIn]);

  // ── Global auto-backfill: paid IV ที่ยังไม่มี receipt → สร้างให้ ─────────
  // CRITICAL: ต้องอ่าน d.receipts ใน updater (ไม่ใช่ closure) — closure อาจ
  // stale ถ้า server data update มาระหว่าง effect run กับ setData fire →
  // ทำให้ updatedData มี receipts snapshot เก่าทับ server data ใหม่ → ชีตหาย
  aEffect(() => {
    if (!data || !data.invoices || !data.invoices.length) return;
    if (!WTPData.ensureReceiptForPaidInvoice) return;
    // Quick check: any paid IV without a matching receipt? — ใช้ closure ได้
    // เพราะแค่เช็ค "ต้อง backfill ไหม" ไม่ใช่ใช้ค่าจริง
    const closureReceipts = data.receipts || [];
    const paidNeedingBackfill = data.invoices.filter(iv =>
      iv.status === 'paid' && iv.actualReceive && iv.actualReceive.date &&
      iv.ivNo && !rcpHasReceipt(closureReceipts, iv));
    if (paidNeedingBackfill.length === 0) return;
    // Real work: setData with updater so we use the LATEST d.receipts
    let updatedData;
    setData(d => {
      // SAFETY: receipts ว่าง = อาจเป็น "server ยังโหลดไม่เสร็จ" (ห้าม backfill — เดี๋ยวเขียนทับ)
      // ★ 2026-08-28: เดิมเช็คแค่ length===0 → แยกไม่ออกจาก "ตารางว่างจริง" ⇒ ตาราง receipts
      //   ที่ว่างตั้งแต่แรก (BIO ไม่เคยนำเข้าประวัติรับเงิน) จะ "ไม่มีวัน" ได้แถวแรก ต่อให้มีใบ
      //   IV paid รออยู่ → War Room §01 / "รับแล้ว" ว่างถาวร. ตอนนี้เช็ค serverDataLoaded
      //   (มีเฉพาะ backend supabase; undefined = ยึดพฤติกรรมเดิม = ข้าม) → โหลดเสร็จแล้วค่อยเติม
      if (!d.receipts || d.receipts.length === 0) {
        let srvLoaded = false;
        try { srvLoaded = !!(WTPData._autoPushInfo && WTPData._autoPushInfo().serverDataLoaded); } catch (_) {}
        if (!srvLoaded) {
          console.warn('[WTP] skip backfill — d.receipts empty (server may not have loaded yet)');
          return d;
        }
        console.info('[WTP] receipts ว่างจริง (server โหลดเสร็จแล้ว) → สร้างแถวแรกจากใบ IV ที่รับเงินแล้ว');
      }
      let receipts = [...d.receipts];
      let added = 0, touched = false;
      paidNeedingBackfill.forEach(iv => {
        // ปล่อยให้ ensureReceiptForPaidInvoice ตัดสินเอง (idempotent: match → อัปเดต, ไม่ match
        // → insert) — ไม่เช็ค ivNo ซ้ำเองในลูป เพราะ "เลขที่ IV ไม่ unique" ใบที่ 2 ที่เลขซ้ำกับ
        // ใบแรกจะถูกข้ามทิ้ง = ยอดรับเงินหายเงียบ ๆ
        const prev = receipts;
        const next = WTPData.ensureReceiptForPaidInvoice(prev, iv);
        if (next === prev) return;                       // ไม่เข้าเงื่อนไข (ไม่ paid / ไม่มีวันรับ)
        touched = true;
        if (next.length > prev.length) added++;          // นับเฉพาะที่ "สร้างใหม่"
        receipts = next;
      });
      if (!touched) return d;
      console.info('[WTP] backfill receipts — สร้างใหม่ ' + added + ' ใบ จากใบ IV ที่รับเงินแล้ว (อัปเดตแถวเดิมด้วยถ้ามี)');
      updatedData = { ...d, receipts };
      return updatedData;
    });
    if (updatedData && WTPData.forceSyncNow) {
      setTimeout(() => WTPData.forceSyncNow(updatedData), 0);
    }
  }, [data.invoices]);

  // ── Global auto-backfill (ทางกลับ): มี receipt แล้ว → flip ใบ IV เป็น paid ────────
  // receipt = เงินเข้าจริง = ความจริงหลัก. เดิม backfill ทางเดียว (IV paid → สร้าง receipt)
  // แต่ "มี receipt แต่ใบ IV ยัง tracking" ไม่ถูกเติม → หน้า Daily (อ่าน receipts) โชว์
  // "รับเงินวันนี้" แต่ IV report (อ่าน invoices.status=paid) ไม่โชว์ = ขัดกัน (เคส IV2604-025).
  // เติมให้ตรงกัน + แก้ใบ paid ที่ actualReceive.date ว่างด้วย. CRITICAL: อ่าน d.invoices/
  // d.receipts ใน updater (ไม่ใช่ closure) — กัน snapshot เก่าทับ server data ใหม่ → ชีตหาย.
  aEffect(() => {
    if (!data || !data.receipts || !data.receipts.length) return;
    if (!data.invoices || !data.invoices.length) return;
    if (!WTPData.markInvoicesPaidFromReceipts) return;
    // เช็คเร็วด้วย closure (แค่ตัดสินว่า "ต้องทำไหม")
    const probe = WTPData.markInvoicesPaidFromReceipts(data.invoices, data.receipts);
    if (!probe.changed) return;
    let updatedData;
    setData(d => {
      // SAFETY: invoices/receipts ว่าง = server อาจยังไม่โหลด → ข้ามรอบนี้ กันเขียน [] ทับชีต
      if (!d.invoices || !d.invoices.length || !d.receipts || !d.receipts.length) return d;
      const res = WTPData.markInvoicesPaidFromReceipts(d.invoices, d.receipts);
      if (!res.changed) return d;
      console.info('[WTP] auto-marked ' + res.changed + ' invoice(s) as paid from existing receipts (receipt→IV backfill)');
      updatedData = { ...d, invoices: res.invoices };
      return updatedData;
    });
    if (updatedData && WTPData.forceSyncNow) {
      setTimeout(() => WTPData.forceSyncNow(updatedData), 0);
    }
  }, [data.receipts, data.invoices]);

  aEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Mobile sidebar drawer state — true = open
  const [sbOpen, setSbOpen] = aState(false);
  const closeSb = () => setSbOpen(false);

  // Desktop sidebar collapse state — true = ย่อเหลือเฉพาะไอคอน (persist ใน localStorage)
  const [sbCollapsed, setSbCollapsed] = aState(() => {
    try { return localStorage.getItem('bio-sb-collapsed') === '1'; } catch (_) { return false; }
  });
  const toggleCollapse = () => setSbCollapsed(c => {
    const next = !c;
    try { localStorage.setItem('bio-sb-collapsed', next ? '1' : '0'); } catch (_) {}
    return next;
  });

  // Auto-close drawer when route changes (after tapping a nav item)
  aEffect(() => { setSbOpen(false); }, [route]);

  // Lock body scroll while drawer is open on mobile
  aEffect(() => {
    document.body.style.overflow = sbOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [sbOpen]);

  const go = (r) => {
    if (window.WTPAuth && !window.WTPAuth.canViewPage(r)) return;   // block forbidden routes
    window.location.hash = '#' + r;
    setRoute(r);
  };

  // ── เติม "หน้าที่เลือกเอง" + ตั้งค่าเตือน จากแถว users เข้า session ──────────
  // Supabase Auth (Phase 4) คืนแค่ username/displayName/role จาก JWT — ฟิลด์ที่ manager
  // ตั้งในหน้า Users (pages, notifyDailyBalance) อยู่ในตาราง `users` เท่านั้น → ต้อง
  // merge เข้ามาเองหลังข้อมูล sync ถึง WTPAuth.canViewPage (อ่าน session) จะเห็น.
  // ★ ห้ามทับ `role` — role จาก JWT คือตัวจริงที่ RLS ใช้; ถ้าแถวในตารางไม่ตรงจะกลาย
  //   เป็น UI โชว์สิทธิ์ที่ server ไม่ให้ → กดแล้ว error งงๆ.
  // ผลพลอยได้: manager แก้สิทธิ์ → เครื่องปลายทางเห็นผลใน ~2 นาที (รอบ sync) ไม่ต้อง re-login.
  aEffect(() => {
    if (!isLoggedIn || !currentUser) return;
    const uname = String(currentUser.username || '').trim().toLowerCase();
    if (!uname) return;
    const row = (data.users || []).find(u => String((u && u.username) || '').trim().toLowerCase() === uname);
    if (!row) return;   // ไม่มีแถวในตาราง (เช่น bootstrap config user) → คงสิทธิ์ตาม role
    const nextPages  = wtpPagesToStr(row.pages);
    const nextNotify = String(row.notifyDailyBalance || '');
    if (nextPages === wtpPagesToStr(currentUser.pages) &&
        nextNotify === String(currentUser.notifyDailyBalance || '')) return;   // เหมือนเดิม → เลิก (กัน loop)
    const merged = { ...currentUser, pages: nextPages, notifyDailyBalance: nextNotify };
    try { localStorage.setItem('bio-session', JSON.stringify(merged)); } catch (_) {}
    setCurrentUser(merged);
  }, [data.users, isLoggedIn, currentUser]);

  // Route guard — if user can't view current route, redirect to first allowed page
  aEffect(() => {
    if (!isLoggedIn || !window.WTPAuth) return;
    if (!window.WTPAuth.canViewPage(route)) {
      const allowed = window.WTPAuth.firstAllowedPage(PAGE_ORDER);
      if (allowed !== route) {
        window.location.hash = '#' + allowed;
        setRoute(allowed);
      }
    }
  }, [route, isLoggedIn, currentUser, shellRaw]);

  // Apply tweaks to CSS vars
  aEffect(() => {
    const root = document.documentElement;
    // Theme palette
    const themes = {
      green:   { 500: '#257f45', 600: '#1b6b38', 700: '#17552d', 800: '#124d29', 400: '#47a566', 300: '#7cc48f', 200: '#b0d6b6', 100: '#d9eede', 50: '#eff8f1' },
      blue:    { 500: '#2a6fdb', 600: '#1f56b8', 700: '#1a4490', 800: '#16356f', 400: '#5b94f7', 300: '#8db8ff', 200: '#b9d4ff', 100: '#dceaff', 50: '#f0f6ff' },
      teal:    { 500: '#0d9488', 600: '#0f766e', 700: '#115e59', 800: '#134e4a', 400: '#2dd4bf', 300: '#5eead4', 200: '#99f6e4', 100: '#ccfbf1', 50: '#f0fdfa' },
      indigo:  { 500: '#4f46e5', 600: '#4338ca', 700: '#3730a3', 800: '#312e81', 400: '#818cf8', 300: '#a5b4fc', 200: '#c7d2fe', 100: '#e0e7ff', 50: '#eef2ff' },
      slate:   { 500: '#475569', 600: '#334155', 700: '#1e293b', 800: '#0f172a', 400: '#94a3b8', 300: '#cbd5e1', 200: '#e2e8f0', 100: '#f1f5f9', 50: '#f8fafc' },
    };
    const t = themes[tweaks.themeMode] || themes.blue;
    Object.entries(t).forEach(([k, v]) => root.style.setProperty(`--brand-${k}`, v));
    // Density class
    document.body.classList.toggle('dense', tweaks.density === 'compact');
    // Fonts
    const fonts = {
      plex:    '"IBM Plex Sans Thai", "IBM Plex Sans", ui-sans-serif, system-ui, -apple-system, sans-serif',
      sarabun: '"Sarabun", "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif',
      noto:    '"Noto Sans Thai Looped", "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif',
      kanit:   '"Kanit", "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif',
    };
    document.body.style.fontFamily = fonts[tweaks.fontPair] || fonts.plex;
    // Animations
    document.body.style.setProperty('--anim-toggle', tweaks.showAnimations ? '1' : '0');
    root.classList.toggle('no-anim', !tweaks.showAnimations);
  }, [tweaks]);

  const resetDemo = () => {
    if (!confirm('รีเซ็ตข้อมูลกลับเป็นค่าตั้งต้น?')) return;
    setData(WTPData.reset());
    pushToast('รีเซ็ตข้อมูลเรียบร้อย');
  };

  // ── Render
  if (!isLoggedIn) return <LoginPage onLogin={handleLogin} />;

  const routes = {
    home:  { label: 'หน้าหลัก', title: 'หน้าหลัก · Financial Console', icon: 'home' },
    alerts: { label: 'ศูนย์แจ้งเตือนการเงิน', title: 'Financial Alert Center', icon: 'home' },
    zone_receive: { label: 'ด้านรับ' }, zone_pay: { label: 'ด้านจ่าย' }, zone_bank: { label: 'ด้านธนาคาร' },
    zone_head: { label: 'วิเคราะห์ & นำเสนอ' }, zone_news: { label: 'ประกาศ & ปฏิทิน' }, zone_system: { label: 'ตั้งค่า' },
    announce: { label: 'ประกาศภายในฝ่าย' }, pay_calendar: { label: 'ปฏิทินรอบจ่าย & วันหยุด' }, import: { label: 'ศูนย์นำเข้าข้อมูล' },
    user_approve: { label: 'อนุมัติผู้ใช้' }, roles: { label: 'บทบาท & สิทธิ์' }, menu: { label: 'จัดหมวดหมู่เมนู' },
    daily: { label: 'รายงานรับเงินประจำวัน', title: 'Daily Revenue', icon: 'daily' },
    warroom1: { label: 'War Room — รายรับ (หน้า 1)', title: 'Revenue Collection', icon: 'receivables' },
    warroom2: { label: 'War Room — รายปี (หน้า 2)', title: 'Annual Cash Flow', icon: 'forecast' },
    cashflow: { label: 'Weekly Forecast', title: 'Weekly Forecast', icon: 'chart' },
    recurring: { label: 'ค่าใช้จ่ายประจำ', title: 'Recurring Expenses', icon: 'forecast' },
    cashflow_present: { label: 'งบกระแสเงินสด', title: 'Cash Flow Statement', icon: 'chart' },
    cf_coding:   { label: 'งบกระทบยอดกระแสเงินสด', title: 'Cash Flow Reconciliation', icon: 'chart' },
    debt:        { label: 'ภาระหนี้ทั้งหมด',       title: 'Debt Register',   icon: 'money' },
    debt_ledger: { label: 'Debt Ledger · ดอกเบี้ย', title: 'Debt Ledger',     icon: 'money' },
    iv_report:   { label: 'รายงานติดตาม IV',         title: 'IV Tracking Report', icon: 'invoice' },
    receipts:    { label: 'ประวัติรับเงิน',           title: 'Receipts History', icon: 'receivables' },
    bank_diary:    { label: 'Bank Daily',               title: 'Bank Daily',      icon: 'bank' },
    funding_plan:  { label: 'แผนการเงินล่วงหน้า',      title: 'Forward Financial Plan', icon: 'money' },
    bank_recon:    { label: 'กระทบยอดธนาคาร',          title: 'Bank Reconciliation', icon: 'bank' },
    interest_calc: { label: 'คำนวณดอกเบี้ย',          title: 'Interest Schedule Calculator', icon: 'money' },
    sts_calc:      { label: 'STS Calculator',          title: 'STS Encompass Fee Calculator', icon: 'money' },
    sts_workflow:  { label: 'STS Workflow',             title: 'STS Workflow · review queue',  icon: 'invoice' },
    projects: { label: 'จัดการโครงการ', title: 'Projects', icon: 'projects' },
    guarantees: { label: 'หลักค้ำประกันสัญญา', title: 'Contract Guarantee Tracking', icon: 'shield' },
    invoices: { label: 'ใบแจ้งหนี้', title: 'Invoices', icon: 'invoice' },
    checks:    { label: 'เช็คจ่ายล่วงหน้า', title: 'Checks', icon: 'money' },
    data_forecast: { label: 'ประมาณการนอกระบบ', title: 'Forecast Entries', icon: 'forecast' },
    data_bank:     { label: 'DATA BANK', title: 'Bank Accounts', icon: 'bank' },
    data_pv:       { label: 'DATA PV', title: 'Payment Vouchers', icon: 'money' },
    data_payable:  { label: 'DATA เจ้าหนี้คงค้าง', title: 'Accounts Payable', icon: 'invoice' },
    audit_log:     { label: 'Audit Log',           title: 'Audit Log — ประวัติแก้ไข', icon: 'settings' },
    backup:        { label: 'สำรอง / กู้คืนข้อมูล', title: 'สำรอง / กู้คืนข้อมูล (Backup)', icon: 'settings' },
    users:         { label: 'จัดการผู้ใช้',         title: 'Users · จัดการผู้ใช้ระบบ', icon: 'settings' },
    daily_balance: { label: 'บันทึกยอดธนาคาร',     title: 'บันทึกยอดธนาคารรายวัน', icon: 'bank' },
    pnl:           { label: 'งบกำไรขาดทุน (P&L)',   title: 'Profit & Loss Statement', icon: 'forecast' },
    balance_sheet: { label: 'งบแสดงฐานะการเงิน',    title: 'Statement of Financial Position', icon: 'money' },
    budget:        { label: 'Budget Control Center', title: 'Budget Control Center', icon: 'projects' },
    investor:      { label: 'Investor Dashboard', title: 'Investor Dashboard', icon: 'chart' },
  };

  let page;
  switch (route) {
    case 'home':           page = <HomePage data={data} go={go} currentUser={currentUser} />; break;
    case 'alerts':         page = <AlertCenterPage data={data} />; break;
    case 'zone_receive': case 'zone_pay': case 'zone_bank': case 'zone_head': case 'zone_system':
                           page = <ZoneHubPage zoneKey={route.slice(5)} data={data} go={go} />; break;
    case 'zone_news':      page = <NewsHubPage data={data} go={go} />; break;
    case 'announce':       page = <AnnouncePage go={go} toast={pushToast} />; break;
    case 'pay_calendar':   page = <PayCalendarPage data={data} go={go} toast={pushToast} />; break;
    case 'import':         page = <ImportCenterPage go={go} />; break;
    case 'user_approve':   page = <UserApprovePage data={data} setData={setData} toast={pushToast} />; break;
    case 'roles':          page = <RolesPage data={data} go={go} toast={pushToast} />; break;
    case 'menu':           page = <MenuSettingsPage toast={pushToast} />; break;
    case 'warroom1':       page = <WarRoomPage1 data={data} setData={setData} toast={pushToast} />; break;
    case 'warroom2':       page = <WarRoomPage2 data={data} setData={setData} toast={pushToast} />; break;
    case 'cashflow':       page = <CashFlowDashboard data={data} setData={setData} toast={pushToast} />; break;
    case 'recurring':      page = <RecurringExpensesPage data={data} setData={setData} toast={pushToast} />; break;
    case 'cashflow_present': page = <CashFlowPresentPage data={data} setData={setData} toast={pushToast} />; break;
    case 'cf_coding':      page = <CfCodingPage data={data} setData={setData} toast={pushToast} />; break;
    case 'projects':       page = <ProjectControlPage data={data} setData={setData} toast={pushToast} />; break;
    case 'guarantees':     page = <GuaranteePage data={data} setData={setData} toast={pushToast} />; break;
    case 'investor':       page = <InvestorDashboard data={data} setData={setData} toast={pushToast} />; break;
    case 'invoices':       page = <InvoicesPage data={data} setData={setData} toast={pushToast} />; break;
    case 'debt':           page = <DebtPage data={data} setData={setData} toast={pushToast} />; break;
    case 'debt_ledger':    page = <DebtLedgerPage data={data} setData={setData} toast={pushToast} />; break;
    case 'iv_report':      page = <IvReportStandalonePage data={data} setData={setData} toast={pushToast} />; break;
    case 'receipts':       page = <ReceiptsPage data={data} />; break;
    case 'bank_diary':     page = <BankDiaryPage data={data} setData={setData} toast={pushToast} />; break;
    case 'funding_plan':   page = <FundingPlanPage data={data} toast={pushToast} />; break;
    case 'bank_recon':     page = <BankReconPage data={data} setData={setData} toast={pushToast} />; break;
    case 'interest_calc':  page = <InterestCalcPage data={data} />; break;
    case 'sts_calc':       page = <StsCalcPage data={data} />; break;
    case 'sts_workflow':   page = <StsWorkflowPage data={data} setData={setData} toast={pushToast} />; break;
    case 'checks':         page = <ChecksPage data={data} setData={setData} toast={pushToast} />; break;
    case 'data_forecast':  page = <ForecastEntriesPage data={data} setData={setData} toast={pushToast} />; break;
    case 'data_bank':      page = <DataBankPage data={data} setData={setData} toast={pushToast} />; break;
    case 'data_pv':        page = <DataPVPage data={data} setData={setData} toast={pushToast} />; break;
    case 'data_payable':   page = <DataPayablePage data={data} setData={setData} toast={pushToast} />; break;
    case 'audit_log':      page = <AuditLogPage data={data} toast={pushToast} />; break;
    case 'backup':         page = <BackupPage toast={pushToast} />; break;
    case 'users':          page = <UsersPage data={data} setData={setData} toast={pushToast} />; break;
    case 'daily_balance':  page = <DailyBalancePage data={data} setData={setData} toast={pushToast} />; break;
    case 'pnl':            page = <PnLPage data={data} setData={setData} toast={pushToast} />; break;
    case 'balance_sheet':  page = <BalanceSheetPage data={data} setData={setData} toast={pushToast} />; break;
    case 'budget':         page = <BudgetControlPage toast={pushToast} />; break;
    case 'daily':          page = <DailyRevenueDashboard data={data} setData={setData} toast={pushToast} />; break;
    default:               page = <HomePage data={data} go={go} currentUser={currentUser} />;
  }

  // ★ โชว์ "กำลังโหลดข้อมูล…" แทนหน้าว่าง/ศูนย์ เฉพาะตอน fetch รอบแรก + cache ยังว่าง
  //   (returning user ที่มี cache → coreEmpty=false → เห็นข้อมูลทันที ไม่โดนบัง + sync เบื้องหลัง)
  const coreEmpty = !(
    (data.invoices && data.invoices.length) ||
    (data.bankAccounts && data.bankAccounts.length) ||
    (data.projects && data.projects.length) ||
    (data.payables && data.payables.length)
  );
  const showInitialLoad = !firstLoadDone && coreEmpty;

  return (
    <React.Fragment>
    {/* แถบบนอยู่นอก .app เพื่อให้เต็มความกว้างและ sticky ได้ทั้งหน้า */}
    <Topbar route={route} routes={routes} data={data} currentUser={currentUser} go={go} onMenuClick={() => setSbOpen(o => !o)} menuOpen={sbOpen} onLogout={handleLogout} />
    <div className={`app ${sbCollapsed ? 'sb-collapsed' : ''}`}>
      <Sidebar route={route} go={go} data={data} syncInfo={syncInfo} currentUser={currentUser} isOpen={sbOpen} onClose={closeSb} collapsed={sbCollapsed} onToggleCollapse={toggleCollapse} />
      <div className={`sb-scrim ${sbOpen ? 'is-open' : ''}`} onClick={closeSb} aria-hidden="true" />
      <div className="main">
        <div data-screen-label={route}>
          {/* key={route} → boundary รีเซ็ตเมื่อเปลี่ยนหน้า (หน้าอื่นไม่พังตาม) */}
          {showInitialLoad
            ? <DataLoadingState label={(PAGE_LABEL[route] || (routes[route] || {}).label) || 'ข้อมูล'} />
            : <ErrorBoundary key={route}>{page}</ErrorBoundary>}
        </div>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="ธีมสี" />
        <TweakRadio label="ชุดสี" value={tweaks.themeMode} options={[
          { value: 'blue', label: 'น้ำเงิน' },
          { value: 'teal', label: 'เขียวน้ำ' },
          { value: 'indigo', label: 'คราม' },
          { value: 'slate', label: 'ทึบ' },
        ]} onChange={(v)=>setTweak('themeMode', v)} />

        <TweakSection label="ตัวอักษร / ความหนาแน่น" />
        <TweakRadio label="ฟอนต์ไทย" value={tweaks.fontPair} options={[
          { value: 'plex', label: 'Plex Thai' },
          { value: 'sarabun', label: 'Sarabun' },
          { value: 'noto', label: 'Noto Looped' },
          { value: 'kanit', label: 'Kanit' },
        ]} onChange={(v)=>setTweak('fontPair', v)} />
        <TweakRadio label="ระยะห่าง" value={tweaks.density} options={['compact', 'regular']} onChange={(v)=>setTweak('density', v)} />

        <TweakSection label="แสดงผล" />
        <TweakToggle label="แอนิเมชั่น" value={tweaks.showAnimations} onChange={(v)=>setTweak('showAnimations', v)} />

        <TweakSection label="ข้อมูลตัวอย่าง" />
        <TweakButton label="รีเซ็ต Mock Data" onClick={resetDemo} />
      </TweaksPanel>

      {toastNode}
    </div>
    <ShBottomNav route={route} go={go} />
    </React.Fragment>
  );
}

// Sidebar · Topbar · แถบล่างมือถือ → shell_nav.jsx  |  หน้าหลัก · หน้ารวมด้านงาน · หน้าตาหน้าเข้าสู่ระบบ → page_hubs.jsx

// Present Mode — กดแล้วเข้าเต็มจอ + ซ่อน sidebar/แถบรก + spotlight + การ์ดมน
// จัดการ class บน <body>, fullscreen API, จำสถานะใน localStorage (ใช้ได้ข้ามหน้า)
function PresentModeToggle() {
  const [on, setOn] = aState(() => { try { return localStorage.getItem('bio-present-mode') === '1'; } catch (_) { return false; } });

  // สไตล์ + persist ตามสถานะ on
  aEffect(() => {
    document.body.classList.toggle('present-mode', on);
    try { localStorage.setItem('bio-present-mode', on ? '1' : '0'); } catch (_) {}
  }, [on]);

  // ถ้าผู้ใช้กด Esc / ออกจากเต็มจอเอง → ปิดโหมดให้สอดคล้องกัน
  aEffect(() => {
    const sync = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fsEl) setOn(false);
    };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('webkitfullscreenchange', sync);
    };
  }, []);

  const toggle = async () => {
    const next = !on;
    setOn(next);
    try {
      const el = document.documentElement;
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (next && !fsEl) {
        await (el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen && el.webkitRequestFullscreen());
      } else if (!next && fsEl) {
        await (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen());
      }
    } catch (_) { /* บาง browser/iframe บล็อก fullscreen — สไตล์โหมดนำเสนอยังทำงานปกติ */ }
  };

  return (
    <button type="button" className={`present-toggle${on ? ' is-on' : ''}`} onClick={toggle}
      title={on ? 'โหมดนำเสนอ: เปิด — เต็มจอ + ชี้การ์ด/แถวเพื่อไฮไลต์ (คลิกหรือ Esc เพื่อออก)' : 'เปิดโหมดนำเสนอ — เต็มจอ ซ่อนเมนู จัดหน้าให้สะอาด + ชี้แล้วเด่น เหมาะตอนพรีเซนต์'}>
      <span className="dot" />
      <span className="lbl">{on ? 'ออกจากโหมดนำเสนอ' : 'โหมดนำเสนอ'}</span>
    </button>
  );
}

function LoginPage({ onLogin }) {
  const [username, setUsername] = aState('');
  const [password, setPassword] = aState('');
  const [error, setError]       = aState('');
  const [loading, setLoading]   = aState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    // ── Phase 4: login ผ่าน Supabase Auth (เมื่อเปิด flag) — รหัส hash ฝั่ง server, role จาก app_metadata
    if ((window.WTP_CONFIG && window.WTP_CONFIG.USE_SUPABASE_AUTH) && WTPData.authSignIn) {
      const badPw = () => { setLoading(false); setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'); };
      // เน็ตหลุด/เซิร์ฟเวอร์ไม่ตอบ ≠ รหัสผิด — แยกข้อความให้ผู้ใช้รู้ว่าต้องลองใหม่ ไม่ใช่เปลี่ยนรหัส
      const isNetErr = (err) => !!err && (err.name === 'AuthRetryableFetchError' || err.status === 0 ||
        /failed to fetch|networkerror|load failed/i.test(String(err.message || '')));
      WTPData.authSignIn(username, password)
        .then(userObj => { setLoading(false); onLogin(userObj); })
        .catch(err => {
          if (isNetErr(err)) { setLoading(false); setError('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ — ตรวจอินเทอร์เน็ตแล้วลองใหม่'); return; }
          // ★ บัญชีผู้นำเสนอ (2026-11-25): รหัสของตัวเองไม่ผ่าน → ลอง "ชื่อตัวเอง + รหัสของบัญชีผู้นำเสนอ"
          //   (คนนั้นต้องถูกติ๊ก 🎤 ในหน้าจัดการผู้ใช้) · ไม่ผ่าน/ไม่ได้ติ๊ก = ข้อความเดียวกับรหัสผิด (ไม่บอกว่ารหัสถูกครึ่งทาง)
          if (!WTPData.authSignInPresenterAlias) { badPw(); return; }
          WTPData.authSignInPresenterAlias(username, password)
            .then(userObj => { setLoading(false); onLogin(userObj); })
            .catch(badPw);
        });
      return;
    }
    const uIn = String(username || '').trim().toLowerCase();
    const norm = (n) => String(n || '').trim().toLowerCase();
    const isActive = (u) => {
      const a = String(u.active == null ? 'true' : u.active).toLowerCase().trim();
      return a !== 'false' && a !== 'no' && a !== '0' && a !== 'inactive' && a !== 'disabled';
    };
    const configUsers = (window.WTP_CONFIG && window.WTP_CONFIG.USERS) || [];

    // รวมรายชื่อ + ตัดสินผล (username = ไม่สนพิมพ์ใหญ่-เล็ก/ช่องว่าง · password ตรงเป๊ะ)
    const finish = (sheetUsers) => {
      const users = (Array.isArray(sheetUsers) ? sheetUsers : []).filter(isActive);
      const known = new Set(users.map(u => norm(u.username)));
      configUsers.forEach(u => { if (!known.has(norm(u.username))) users.push(u); });
      const match = users.find(u => norm(u.username) === uIn && u.password === password);
      setLoading(false);
      if (match) onLogin(match);
      else setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    };
    const cachedUsers = () => { try { const c = JSON.parse(localStorage.getItem('bio-fin-data-v8') || 'null'); return (c && Array.isArray(c.users)) ? c.users : []; } catch (_) { return []; } };

    // ★ ดึงรายชื่อจาก "ชีตสด" ก่อน → user ที่อยู่ในชีต (เช่น baikao) ล็อกอินได้แม้ cache ในเครื่องว่าง
    //   (gviz อ่านสาธารณะ ไม่ต้อง auth) · fail/ช้า/ว่าง → fallback cache + config (พฤติกรรมเดิม)
    let done = false;
    const fallback = () => { if (done) return; done = true; finish(cachedUsers()); };
    try {
      if (WTPData.fetchSheetRows) {
        const to = setTimeout(fallback, 7000);  // กัน fetch ค้าง
        WTPData.fetchSheetRows('users')
          .then(rows => { if (done) return; done = true; clearTimeout(to); finish((Array.isArray(rows) && rows.length) ? rows : cachedUsers()); })
          .catch(() => { clearTimeout(to); fallback(); });
      } else { fallback(); }
    } catch (_) { fallback(); }
  };

  return <ShLoginView username={username} setUsername={setUsername} password={password} setPassword={setPassword} error={error} loading={loading} onSubmit={handleSubmit} />;
}

Object.assign(window, { App });

// Mount
const rootEl = document.getElementById('root');
ReactDOM.createRoot(rootEl).render(<App />);
