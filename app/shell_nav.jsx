// app/shell_nav.jsx — โครงหน้าเว็บใหม่ (2026-12-22 · ตามแบบ "BIOAXEL Financial Console · ออกแบบใหม่")
//   แถบบน (Topbar) · เมนูข้างของด้านงาน (Sidebar) · แถบด้านงานบนมือถือ (ShBottomNav)
//   + ของที่ใช้ร่วมกับหน้าหลัก/หน้ารวมด้านงาน: ไอคอน · ด้านงาน · คำอธิบายหน้า · เมนูโปรด · งานของฉัน
// ★ รายชื่อหน้าทั้งหมดยังมาจาก PAGE_GROUPS (app.jsx) ที่เดียว — ไฟล์นี้อ่านผ่าน window.WTP_PAGE_GROUPS ตอนใช้งาน
// ★ class `app` `sb` `sb-scrim` `topbar` `menu-btn` `main` ห้ามเปลี่ยนชื่อ (CSS ตอนพิมพ์ + exec_notes.js + present_sync.js อ้างถึง)
// identifier ขึ้นต้น sh* / Sh* / SH_*  ·  CSS ขึ้นต้น sh-* (ท้าย styles.css)
const { useState: shState, useEffect: shEffect, useMemo: shMemo, useRef: shRef } = React;

/* ── ไอคอนเส้น 24×24 (path เดียว) ─────────────────────────────────────── */
const SH_IC = {
  home: 'M3 10.5 12 3l9 7.5M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5',
  receive: 'M12 3v11M7.5 9.5 12 14l4.5-4.5M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  pay: 'M12 14V3M7.5 7.5 12 3l4.5 4.5M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  bank: 'M3 9.5 12 4l9 5.5M5 10v7M9.7 10v7M14.3 10v7M19 10v7M3 20h18',
  insight: 'M4 4v16h16M8 15l3.5-4 3 3L19 8',
  system: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
  search: 'M17.5 11a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0zM16 16l4 4',
  file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4',
  calendar: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 3v4M16 3v4',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 7v5l3 2',
  list: 'M9 4h6v3H9zM9 5.5H6.5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1H15M9 12h6M9 16h4',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
  recon: 'M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',
  calc: 'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  cheque: 'M3 7h18v10H3zM6 11h7M6 14h4M16 14h2',
  coins: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM15 9.5c-.6-.9-1.7-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.3 0-2.4-.6-3-1.5M12 6v2M12 16v2',
  percent: 'M19 5 5 19M7.5 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM16.5 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z',
  pie: 'M21 12A9 9 0 1 1 12 3v9zM15 3.5A9 9 0 0 1 20.5 9H15z',
  scale: 'M12 3v18M7 21h10M5 7h14M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z',
  gauge: 'M4.9 19a9 9 0 1 1 14.2 0M12 13l4-4',
  present: 'M3 4h18M5 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4M12 15v4M8 21l4-2 4 2',
  users: 'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 20v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 4.2a3.5 3.5 0 0 1 0 6.6',
  history: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2',
  database: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  upload: 'M12 15V4M7.5 8.5 12 4l4.5 4.5M5 20h14',
  right: 'M9 6l6 6-6 6', down: 'M6 9l6 6 6-6', up: 'M6 15l6-6 6 6',
  sync: 'M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4',
  collapse: 'M11 7l-5 5 5 5M18 7l-5 5 5 5', expand: 'M13 7l5 5-5 5M6 7l5 5-5 5',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  x: 'M6 6l12 12M18 6 6 18', menu: 'M4 7h16M4 12h16M4 17h11',
  bell: 'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.3 21a1.9 1.9 0 0 0 3.4 0',
  tasks: 'M9 6h11M9 12h11M9 18h11M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17',
  logout: 'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3',
  check: 'M5 12l5 5L19 7',
  wallet: 'M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7l11-3v3M16 13.5h.01',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5.5M12 7.6v.1',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0',
  lock: 'M6 10V8a6 6 0 1 1 12 0v2M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM12 15v2',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  eyeoff: 'M4 4l16 16M9.9 5.2A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.3 7.2A16.5 16.5 0 0 0 2 12s3.6 7 10 7a10 10 0 0 0 4.2-.9M10 10a3 3 0 0 0 4 4',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  mega: 'M4 10v4h3l8 5V5L7 10zM18.5 9a4 4 0 0 1 0 6M8 14l1.5 6',
  cloud: 'M7 18.5A4.5 4.5 0 0 1 6.3 9.6a6 6 0 0 1 11.5-1.3A4.5 4.5 0 0 1 17.5 18.5M12 20v-8M9 15l3-3 3 3',
  ucheck: 'M15 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 3 18.5V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM16 11l2 2 4-4',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z',
  warn: 'M12 4 2.5 20h19zM12 10v4M12 17.5h.01',
};
function ShIcon({ d, size = 16, sw = 2, fill = 'none', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={sw}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none', ...style }}>
      <path d={SH_IC[d] || SH_IC.file} />
    </svg>
  );
}

/* ── ด้านงาน (โซน) — สี/ไอคอน/คำอธิบาย · หน้าในแต่ละด้านมาจาก PAGE_GROUPS[].zone ── */
const SH_ZONES = [
  { key: 'home',    route: 'home',         name: 'หน้าหลัก',           icon: 'home',    tint: '#EFF8F1', fg: '#1B6B38', sol: '#1B6B38', bg: ['#ECF6EE', '#E1F0E4'],
    desc: 'หน้ารวมของทุกด้านงาน' },
  { key: 'receive', route: 'zone_receive', name: 'ด้านรับ',            icon: 'receive', tint: '#E2F4E7', fg: '#1B6B38', sol: '#1B6B38', bg: ['#E6F5EA', '#D8EEDE'],
    desc: 'ลูกหนี้ ใบแจ้งหนี้ รับเงิน โครงการ และหลักค้ำ' },
  { key: 'pay',     route: 'zone_pay',     name: 'ด้านจ่าย',           icon: 'pay',     tint: '#FFEFE5', fg: '#A3460F', sol: '#A3460F', bg: ['#FFF1E7', '#FDE6D6'],
    desc: 'เจ้าหนี้ ใบสำคัญจ่าย เช็ค และค่าใช้จ่ายประจำ' },
  { key: 'bank',    route: 'zone_bank',    name: 'ด้านธนาคาร',         icon: 'bank',    tint: '#F0F6FF', fg: '#1F56B8', sol: '#1F56B8', bg: ['#EEF4FF', '#E3EDFD'],
    desc: 'ยอดธนาคารรายวัน กระทบยอด เงินกู้ และดอกเบี้ย' },
  { key: 'head',    route: 'zone_head',    name: 'วิเคราะห์ & นำเสนอ', icon: 'insight', tint: '#EFEDFD', fg: '#5443C8', sol: '#4C3BB8', bg: ['#F1EFFE', '#E7E3FC'],
    desc: 'แผนการเงิน งบการเงิน และหน้านำเสนอผู้บริหาร' },
  { key: 'news',    route: 'zone_news',    name: 'ประกาศ & ปฏิทิน',    icon: 'mega',    tint: '#FFF8EC', fg: '#8A5A00', sol: '#8A5A00', bg: ['#FFF9EE', '#FCF0DA'],
    desc: 'ประกาศของฝ่าย ปฏิทินรอบจ่าย และวันหยุดบริษัท' },
  { key: 'import',  route: 'import',       name: 'ศูนย์นำเข้า',        icon: 'cloud',   tint: '#EFF8F1', fg: '#1B6B38', sol: '#1B6B38', bg: ['#ECF6EE', '#E1F0E4'],
    desc: 'ไฟล์ไหนลงที่หน้าไหน ดูและเปิดจากที่เดียว' },
  { key: 'system',  route: 'zone_system',  name: 'ตั้งค่า',             icon: 'system',  tint: '#EEF2EF', fg: '#48554D', sol: '#414D46', bg: ['#EFF3F0', '#E4EAE6'],
    desc: 'ผู้ใช้และสิทธิ์ การจัดเมนู ประวัติการแก้ไข สำรองข้อมูล' },
];
const SH_TOOLS = new Set(['news', 'import', 'system']);   // เครื่องมือ = ไม่อยู่ในรายการด้านงานหลัก/แถบล่างมือถือ
const shZone = (key) => SH_ZONES.find(z => z.key === key) || SH_ZONES[0];

/* คำอธิบายหน้า: [คำอธิบาย, หัวข้อย่อย, นำเข้า/ส่งออก] — ใช้ในหน้ารวมด้านงาน + ช่องค้นหาเมนู */
const SH_PAGE_INFO = {
  invoices:      ['ติดตาม IV ที่ยังไม่ได้รับเงิน บันทึกรอบติดตาม ผู้ติดต่อ และวันคาดรับ', ['โครงการ (P)', 'อื่นๆ (O)', 'สถานะการติดตาม'], 'นำเข้าใบแจ้งหนี้'],
  daily:         ['สรุปเงินเข้าวันนี้ และประมาณการรับจาก IV คงค้าง', ['รับเงินวันนี้', 'ประมาณการรับ'], ''],
  receipts:      ['ค้นหาใบรับเงินย้อนหลัง ดูยอดรับและเงินเข้าจริง', ['ค้นหาใบรับ', 'กรองปี / เดือน'], ''],
  iv_report:     ['รายงาน IV ที่ยังไม่ชำระ พร้อมสถานะการติดตามล่าสุด', ['IV ยังไม่ชำระ', 'รอบการติดตาม'], ''],
  projects:      ['ติดตามโครงการตั้งแต่ลงนามจนปิดงาน งวดงาน ใบตรวจรับ และการเงิน', ['ภาพรวม', 'งวดงาน', 'Finance Master'], 'อัปโหลด Project Control · ส่งออก Excel/PDF/CSV'],
  guarantees:    ['ติดตามหลักค้ำประกันสัญญาจนได้รับคืน แยกตามสถานะ', ['ต้องติดตาม', 'ยังไม่หมดประกัน', 'ได้รับคืนแล้ว'], 'ดึงรายการจากหน้าโครงการ'],
  sts_workflow:  ['จับคู่เงินรับกับสัญญา STS แล้วตรวจยอดดอกเบี้ย', ['รอตรวจ', 'ตรวจแล้ว'], 'พิมพ์ PDF'],
  sts_calc:      ['คำนวณดอกเบี้ย STS และค่าบริการเอนคอมพาส', ['ดอกเบี้ย STS', 'ค่าบริการเอนคอมพาส'], ''],
  data_payable:  ['รายการเจ้าหนี้ที่ยังไม่จ่าย ล้างใบที่จ่ายแล้ว และตั้งหนี้ลอย', ['เจ้าหนี้คงค้าง', 'ตั้งหนี้ลอย'], 'นำเข้าไฟล์ EXPRESS (XML)'],
  data_pv:       ['ใบสำคัญจ่ายที่จ่ายจริงแล้ว กดดูบิลที่แต่ละใบจ่ายได้', ['รายใบ PV', 'บิลที่จ่าย', 'ต้องตรวจ'], 'นำเข้ารายงานจ่าย EXPRESS (XML)'],
  data_forecast: ['ประมาณการรับ–จ่ายทุกแหล่ง แยกตามที่มาของข้อมูล', ['ตั้งมือ', 'AP วางแผนจ่าย', 'จ่ายจริงจาก STM'], 'ก็อปประมาณการข้ามเดือน'],
  checks:        ['เช็คจ่ายล่วงหน้า แยกตามสถานะจนเช็คผ่าน', ['รอจ่าย', 'กำลังเรียกเก็บ', 'ผ่านแล้ว'], ''],
  recurring:     ['ทะเบียนรายจ่ายที่จ่ายซ้ำ แล้วสร้างงวดล่วงหน้าเข้าประมาณการ', ['ทะเบียนรายการ', 'งวดที่จะถึง'], ''],
  daily_balance: ['บันทึกยอดคงเหลือรายวันของบัญชีหลัก และจัดการรายชื่อบัญชี', ['บันทึกยอดวันนี้', 'บัญชีธนาคาร'], ''],
  bank_diary:    ['ยอดคงเหลือทุกบัญชี โอนระหว่างบัญชี และรายการจ่ายที่วางแผนไว้', ['ใบสรุปรอบจ่าย', 'รายบัญชี', 'แผนเงินสดล่วงหน้า'], 'บันทึกใบสรุปเป็นรูป'],
  bank_recon:    ['เทียบ Statement กับ PV และ Express รายบัญชีรายเดือน', ['เทียบ PV', 'เทียบ Express'], 'นำเข้า Statement · งบกระทบยอด Express'],
  cf_coding:     ['จัดรายการเงินสดเป็นกิจกรรมดำเนินงาน ลงทุน และจัดหาเงิน', ['ดำเนินงาน', 'ลงทุน', 'จัดหาเงิน'], 'นำเข้างบกระทบยอด Express · ส่งออก Excel'],
  debt:          ['สัญญาเงินกู้และวงเงินทั้งหมด แยกสินเชื่อโอนสิทธิ์กับเงินนักลงทุน', ['โอนสิทธิ์', 'นักลงทุน', 'ธนาคาร'], 'นำเข้า Excel'],
  debt_ledger:   ['ตารางคืนเงินต้นและดอกเบี้ยรายเดือน บันทึกการจ่ายจริง', ['คืนเงินต้น', 'ดอกเบี้ย', 'ภาพรวมทุกสัญญา'], 'ส่งออก Excel'],
  interest_calc: ['คำนวณดอกเบี้ยรายเดือนหรือรายไตรมาส', ['รายเดือน', 'รายไตรมาส'], ''],
  funding_plan:  ['งบประมาณการรับ–จ่ายรายเดือน จากสัญญาที่จะลงนาม เงินกู้ และค่าใช้จ่ายประจำ', ['ภาพรวม', 'ตารางรับ–จ่าย', 'โครงการที่จะลงนาม'], 'นำเข้าไฟล์ฝ่ายขาย · ส่งออก Excel'],
  cashflow:      ['แผนรับ–จ่ายรายสัปดาห์ เทียบแผนกับที่เกิดจริง', ['ประมาณการ', 'จ่ายจริง'], 'พิมพ์ A4'],
  budget:        ['งบเทียบใช้จริงของสำนักงานใหญ่ รายบัญชี', ['งบ vs ใช้จริง'], 'อัปโหลด Excel'],
  cashflow_present: ['งบกระแสเงินสดแบบแท็บสำหรับนำเสนอ', ['Executive Summary', 'Category Analysis', 'Bank Accounts'], 'อัปโหลดไฟล์ Cash Flow · พิมพ์ PDF'],
  pnl:           ['งบกำไรขาดทุนรายเดือนและรายไตรมาส', ['รายเดือน', 'รายไตรมาส', 'คะแนนสุขภาพ'], 'อัปโหลด Excel'],
  balance_sheet: ['สินทรัพย์ หนี้สิน และส่วนของเจ้าของ พร้อมอัตราส่วนทางการเงิน 5 ตัว', ['ตารางงบ', 'อัตราส่วน', 'วิเคราะห์'], 'อัปโหลด Excel · บันทึกเป็นรูป'],
  warroom1:      ['ภาพรวมการรับเงินและลูกหนี้ สำหรับประชุม', ['การรับเงิน', 'ลูกหนี้'], 'พิมพ์'],
  warroom2:      ['ประมาณการกระแสเงินสดรายปีจากโครงการที่มีอยู่', ['ประมาณการรายปี'], 'พิมพ์'],
  investor:      ['งานนำเสนอนักลงทุน ไทย / อังกฤษ', ['10 หัวข้อ', 'โหมดนำเสนอ'], 'พิมพ์'],
  users:         ['เพิ่ม–แก้ผู้ใช้ กำหนดหน้าที่เห็นรายคน และดูว่าใครออนไลน์', ['ผู้ใช้', 'สิทธิ์รายหน้า'], ''],
  announce:      ['เก็บไฟล์ประกาศ PDF ฉบับลงนามของฝ่าย เปิดอ่านได้ทันที', ['ใช้อยู่', 'จะมีผล', 'ปักหมุด'], 'แนบไฟล์ PDF'],
  pay_calendar:  ['ดูวันตัดรอบ วันจ่าย และวันหยุด ส่งเอกสารวันไหนจะได้จ่ายวันไหน', ['รายเดือน', 'ทั้งปี', 'วันหยุด'], ''],
  import:        ['วางไฟล์แล้วบอกว่าเป็นข้อมูลอะไร ลงที่หน้าไหน', ['ตรวจชนิดไฟล์', 'รายการไฟล์ทั้งหมด'], ''],
  user_approve:  ['คำขอเปิดบัญชีและลืมรหัสผ่านจากหน้าเข้าสู่ระบบ', ['ขอเปิดบัญชี', 'ลืมรหัสผ่าน'], ''],
  roles:         ['ตั้งหน้าที่แต่ละบทบาทเห็นเป็นค่าเริ่มต้น', ['หน้าที่เห็น', 'สิทธิ์แก้ไข / ลบ'], ''],
  menu:          ['จัดกลุ่ม ลำดับ และชื่อหมวดของเมนูให้ทั้งทีม', ['จัดหมวด', 'ตัวอย่างเมนู'], ''],
  audit_log:     ['ประวัติว่าใครแก้อะไรเมื่อไร', ['เข้าสู่ระบบ', 'แก้ไขข้อมูล'], ''],
  backup:        ['สำรองข้อมูลทั้งระบบ และกู้คืนเมื่อจำเป็น', ['สำรอง', 'กู้คืน'], ''],
};

/* ── สิทธิ์ + รายชื่อหน้า ─────────────────────────────────────────────── */
const shCan = (k) => (window.WTPAuth ? window.WTPAuth.canViewPage(k) : true);
const shGroups = () => (window.wtpMenuGroups ? window.wtpMenuGroups() : []);   // เมนูตามที่หัวหน้าจัดไว้ (หน้า #menu)
function shZoneGroups(zoneKey) {
  return shGroups().filter(g => g.zone === zoneKey)
    .map(g => ({ ...g, items: g.items.filter(it => shCan(it[0])) }))
    .filter(g => g.items.length);
}
const shZoneCount = (zoneKey) => shZoneGroups(zoneKey).reduce((n, g) => n + g.items.length, 0);
function shZoneOfRoute(route) {
  const hub = SH_ZONES.find(z => z.route === route);
  if (hub) return hub.key;
  const g = shGroups().find(x => x.items.some(it => it[0] === route));
  return (g && g.zone) || 'home';
}
const shVisibleZones = () => SH_ZONES.filter(z => (z.key === 'home' ? shCan('home') : shZoneCount(z.key) > 0));
// หน้าทั้งหมดที่ผู้ใช้คนนี้เปิดได้ (ไม่รวมหน้าหลัก) → {k, name, icon, zone, desc}
function shAllPages() {
  const out = [];
  shGroups().forEach(g => {
    if (g.zone === 'home') return;
    g.items.forEach(([k, name, icon]) => {
      if (shCan(k)) out.push({ k, name, icon, zone: shZone(g.zone), group: g.label, desc: (SH_PAGE_INFO[k] || [''])[0] });
    });
  });
  return out;
}

/* ── ที่เก็บส่วนตัวต่อคน (ในเบราว์เซอร์เครื่องนี้เท่านั้น — ไม่ขึ้นฐานข้อมูล) ── */
function shSession() { try { return JSON.parse(localStorage.getItem('bio-session') || 'null') || {}; } catch (_) { return {}; } }
const shLsKey = (name) => 'bio-' + name + '-' + (String(shSession().username || 'guest').trim().toLowerCase());
function shLoad(name, fallback) {
  try { const v = JSON.parse(localStorage.getItem(shLsKey(name)) || 'null'); return Array.isArray(v) ? v : fallback; } catch (_) { return fallback; }
}
function shSave(name, v) {
  try { localStorage.setItem(shLsKey(name), JSON.stringify(v)); } catch (_) {}
  window.dispatchEvent(new CustomEvent('bio-sh-store', { detail: { name } }));
}
function useShStore(name, fallback) {
  const [v, setV] = shState(() => shLoad(name, fallback));
  shEffect(() => {
    const on = () => setV(shLoad(name, fallback));
    window.addEventListener('bio-sh-store', on); window.addEventListener('storage', on);
    return () => { window.removeEventListener('bio-sh-store', on); window.removeEventListener('storage', on); };
  }, [name]);
  return [v, (nv) => shSave(name, nv)];
}
const SH_FAV_DEFAULT = ['invoices', 'daily_balance', 'bank_diary', 'funding_plan', 'data_payable'];
const SH_FAV_MAX = 10;
function useShFavs() {
  const [raw, save] = useShStore('fav', SH_FAV_DEFAULT);
  const all = shAllPages();
  const favs = raw.filter(k => all.some(p => p.k === k)).slice(0, SH_FAV_MAX);
  const toggle = (k) => {
    if (favs.includes(k)) save(favs.filter(x => x !== k));
    else if (favs.length < SH_FAV_MAX) save(favs.concat([k]));
  };
  return { favs, save, toggle, all, full: favs.length >= SH_FAV_MAX };
}

/* ── วันที่ ────────────────────────────────────────────────────────────── */
const shISOd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const shToday = () => shISOd(new Date());
function shAddDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return shISOd(d); }
function shISO(v) {
  if (!v) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(String(v))) return String(v).slice(0, 10);
  const d = parseDateFlexible(v);
  return d && !isNaN(d) ? shISOd(d) : '';
}
const shTodayLabel = () => new Date().toLocaleDateString('th-TH-u-ca-gregory', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });

/* ── กล่องลอย: ปิดเมื่อคลิกข้างนอก / Esc ─────────────────────────────── */
function useShPop() {
  const [open, setOpen] = shState(false);
  const ref = shRef(null);
  shEffect(() => {
    if (!open) return;
    const off = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', off); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', off); document.removeEventListener('keydown', esc); };
  }, [open]);
  return { open, setOpen, ref };
}
const shInitial = (n) => { const s = String(n || '').replace(/^(นาย|นางสาว|นาง|คุณ)\s*/, '').trim(); return (s.replace(/^[เแโใไ]/, '')[0] || s[0] || '?').toUpperCase(); };
const SH_AV = ['#257F45', '#1F56B8', '#A3460F', '#5443C8', '#0F766E', '#B4540A'];
const shAvColor = (n) => SH_AV[[...String(n || '')].reduce((s, c) => s + c.charCodeAt(0), 0) % SH_AV.length];
const SH_ROLE = { viewer: 'ผู้บริหาร', owner: 'เจ้าของ', staff: 'ฝ่ายการเงิน', manager: 'หัวหน้าการเงิน', presenter: 'ผู้นำเสนอ' };

/* โลโก้เฉพาะสัญลักษณ์ (เฟือง+ใบไม้) — ตัดจาก bioaxel_logo.png 640×427 ช่วง x160–475 y3–293 */
function ShLogoMark({ h = 34 }) {
  const s = h / 290;
  return <span aria-hidden="true" style={{ flex: 'none', display: 'block', width: 315 * s, height: h, backgroundImage: 'url(bioaxel_logo.png)', backgroundRepeat: 'no-repeat', backgroundSize: `${640 * s}px ${427 * s}px`, backgroundPosition: `${-160 * s}px ${-3 * s}px` }} />;
}

/* ── ตัวสลับด้านงาน ───────────────────────────────────────────────────── */
function ShZoneSwitch({ zone, go }) {
  const pop = useShPop();
  const zs = shVisibleZones();
  const parts = [['ด้านงาน', zs.filter(z => !SH_TOOLS.has(z.key))], ['เครื่องมือ', zs.filter(z => SH_TOOLS.has(z.key))]];
  return (
    <div ref={pop.ref} className="sh-popwrap sh-wide sh-nopresent">
      <button type="button" className="sh-zbtn" aria-expanded={pop.open} aria-haspopup="dialog" aria-label={'สลับด้านงาน — ตอนนี้อยู่ ' + zone.name}
        style={{ background: zone.tint, borderColor: `color-mix(in srgb, ${zone.sol} 22%, #E5EDE7)` }} onClick={() => pop.setOpen(!pop.open)}>
        <span className="sh-zic" style={{ background: zone.sol, color: '#fff' }}><ShIcon d={zone.icon} size={15} /></span>
        {zone.name}
        <ShIcon d="down" size={14} sw={2.2} style={{ color: '#6C756F', transform: pop.open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
      </button>
      {pop.open && (
        <div role="dialog" aria-label="สลับด้านงาน" className="sh-pop" style={{ left: 0, width: 280, gap: 6 }}>
          {parts.filter(p => p[1].length).map(([label, list]) => (
            <div key={label} className="sh-col2">
              <span className="sh-poplbl">{label}</span>
              {list.map(z => (
                <button key={z.key} type="button" className="sh-row" aria-current={z.key === zone.key ? 'true' : undefined}
                  style={z.key === zone.key ? { background: z.tint, fontWeight: 700 } : undefined}
                  onClick={() => { pop.setOpen(false); go(z.route); }}>
                  <span className="sh-zic" style={{ background: z.key === zone.key ? z.sol : z.tint, color: z.key === zone.key ? '#fff' : z.fg }}><ShIcon d={z.icon} size={15} /></span>
                  <span style={{ flex: 1 }}>{z.name}</span>
                  {z.key === zone.key && <span className="sh-here">อยู่ที่นี่</span>}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── ช่องค้นหาเมนู (Ctrl K) ───────────────────────────────────────────── */
function ShSearch({ go }) {
  const pop = useShPop();
  const [q, setQ] = shState('');
  const [i, setI] = shState(0);
  const inp = shRef(null);
  shEffect(() => {
    const k = (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault(); if (inp.current) { pop.setOpen(true); inp.current.focus(); inp.current.select(); }
      }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, []);
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list = !pop.open ? [] : shAllPages().filter(p => {
    const hay = (p.name + ' ' + p.k + ' ' + p.zone.name + ' ' + p.group + ' ' + p.desc).toLowerCase();
    return words.every(w => hay.includes(w));
  });
  const cur = Math.min(i, Math.max(0, list.length - 1));
  const pick = (p) => { if (!p) return; setQ(''); pop.setOpen(false); inp.current && inp.current.blur(); go(p.k); };
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI(Math.min(cur + 1, list.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI(Math.max(cur - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); pick(list[cur]); }
    else if (e.key === 'Escape') { setQ(''); pop.setOpen(false); inp.current && inp.current.blur(); }
  };
  const box = shRef(null);
  shEffect(() => {   // เลื่อนรายการเอง (ไม่ใช้ scrollIntoView — ทั้งหน้าจะขยับตาม)
    const b = box.current, el = b && b.children[cur];
    if (!el) return;
    if (el.offsetTop < b.scrollTop) b.scrollTop = el.offsetTop;
    else if (el.offsetTop + el.offsetHeight > b.scrollTop + b.clientHeight) b.scrollTop = el.offsetTop + el.offsetHeight - b.clientHeight;
  }, [cur, q, pop.open]);
  return (
    <div ref={pop.ref} className={'sh-search sh-nopresent' + (pop.open ? ' is-open' : '')}>
      <ShIcon d="search" size={16} style={{ position: 'absolute', left: 13, top: 12, color: '#6C756F', pointerEvents: 'none' }} />
      <input ref={inp} type="text" role="combobox" aria-autocomplete="list" aria-expanded={pop.open} aria-controls="sh-sres" aria-label="ค้นหาเมนู"
        autoComplete="off" spellCheck={false} placeholder="ค้นหาเมนู" value={q}
        onChange={e => { setQ(e.target.value); setI(0); pop.setOpen(true); }} onFocus={() => pop.setOpen(true)} onKeyDown={key} />
      {!q && <span className="sh-kbd" aria-hidden="true">Ctrl K</span>}
      {q && <button type="button" className="sh-clr" aria-label="ล้างคำค้น" onClick={() => { setQ(''); inp.current && inp.current.focus(); }}><ShIcon d="x" size={14} sw={2.4} /></button>}
      {pop.open && (
        <div className="sh-pop sh-sres">
          <span className="sh-poplbl">{words.length ? 'พบ ' + list.length + ' เมนู' : 'เมนูทั้งหมด'}</span>
          <div id="sh-sres" role="listbox" aria-label="ผลการค้นหาเมนู" ref={box} className="sh-sreslist">
            {list.map((p, n) => (
              <button key={p.k} type="button" role="option" aria-selected={n === cur} tabIndex={-1} className="sh-row" style={{ fontSize: 13, background: n === cur ? '#EFF8F1' : 'transparent' }}
                onMouseEnter={() => setI(n)} onClick={() => pick(p)}>
                <span className="sh-ztag" style={{ background: p.zone.tint, color: p.zone.fg }}>{p.zone.name}</span>
                <span style={{ flex: 1, minWidth: 0 }}>{p.name}</span>
                {n === cur && <span className="sh-enter" aria-hidden="true">Enter</span>}
              </button>
            ))}
            {!list.length && <span style={{ padding: 10, fontSize: 12.5, color: '#6C756F' }}>ไม่พบเมนูที่ตรงกับ “{q}”</span>}
          </div>
          <span className="sh-hint">↑ ↓ เลือก · Enter เปิด · Esc ปิด</span>
        </div>
      )}
    </div>
  );
}

/* ── ใครออนไลน์ (ตาราง presence — เครื่องที่เปิดอยู่ส่งมาทุก ~5 นาที · เกณฑ์เดียวกับหน้าจัดการผู้ใช้) ── */
function ShOnline({ data, currentUser, go }) {
  const pop = useShPop();
  const now = Date.now();
  const HB = (window.WTP_CONFIG && window.WTP_CONFIG.PRESENCE_HEARTBEAT_MS) || 300000;
  const win = Math.max(HB * 2, 6 * 60 * 1000);
  const me = String((currentUser && currentUser.username) || '').toLowerCase();
  const rows = (data.presence || []).map(p => {
    const ls = Number(p.lastSeen) || Date.parse(p.lastSeen) || 0;
    const isMe = String(p.username || '').toLowerCase() === me;
    return { u: p.username, n: p.displayName || p.username, role: SH_ROLE[p.role] || '', ls, isMe, on: isMe || (ls > 0 && now - ls <= win) };
  }).sort((a, b) => b.ls - a.ls);
  if (me && !rows.some(r => r.isMe)) rows.unshift({ u: me, n: currentUser.displayName || me, role: SH_ROLE[currentUser.role] || '', ls: now, isMe: true, on: true });
  const on = rows.filter(r => r.on), off = rows.filter(r => !r.on && r.ls).slice(0, 5);
  const ago = (r) => {
    if (r.isMe) return 'ตอนนี้';
    const m = Math.floor((now - r.ls) / 60000);
    return m < 1 ? 'เมื่อสักครู่' : m < 60 ? m + ' นาทีก่อน' : m < 1440 ? Math.floor(m / 60) + ' ชม.ก่อน' : Math.floor(m / 1440) + ' วันก่อน';
  };
  return (
    <div ref={pop.ref} className="sh-popwrap sh-wide sh-nopresent">
      <button type="button" className={'sh-tb' + (pop.open ? ' is-on' : '')} style={{ padding: '0 11px 0 6px', gap: 7 }} aria-expanded={pop.open} aria-haspopup="dialog"
        aria-label={'ออนไลน์ ' + on.length + ' คน'} title={'ออนไลน์ ' + on.length + ' คน'} onClick={() => pop.setOpen(!pop.open)}>
        <span className="sh-stack" aria-hidden="true">{on.slice(0, 3).map((r, i) => <span key={r.u} className="sh-av" style={{ width: 26, height: 26, fontSize: 11, border: '2px solid #fff', marginLeft: i ? -9 : 0, background: shAvColor(r.n) }}>{shInitial(r.n)}</span>)}</span>
        <span className="sh-ondot" aria-hidden="true" /><b style={{ fontSize: 12.5 }}>{on.length}</b>
      </button>
      {pop.open && (
        <div role="dialog" aria-label="ผู้ใช้ที่ออนไลน์" className="sh-pop" style={{ right: 0, width: 320 }}>
          <div className="sh-pophd"><b>ออนไลน์ตอนนี้</b><span>{on.length} คน</span></div>
          {on.map(r => (
            <div key={r.u} className="sh-urow" style={r.isMe ? { background: '#F3F9F4' } : undefined}>
              <span className="sh-av" style={{ width: 34, height: 34, fontSize: 13, background: shAvColor(r.n) }}>{shInitial(r.n)}</span>
              <span className="sh-utxt"><b>{r.n}{r.isMe && <span className="sh-here" style={{ marginLeft: 6 }}>คุณ</span>}</b><span>{r.role}</span></span>
              <span className="sh-ago" style={{ color: '#177A4D' }}>{ago(r)}</span>
            </div>
          ))}
          {off.length > 0 && <span className="sh-poplbl" style={{ paddingTop: 10 }}>ออฟไลน์ล่าสุด</span>}
          {off.map(r => (
            <div key={r.u} className="sh-urow" style={{ padding: '6px 8px', opacity: .85 }}>
              <span className="sh-av" style={{ width: 28, height: 28, fontSize: 12, background: '#E5EDE7', color: '#48524C' }}>{shInitial(r.n)}</span>
              <span style={{ flex: 1, minWidth: 0, fontSize: 12.5 }}>{r.n}{r.role && <span style={{ color: '#6C756F' }}> · {r.role}</span>}</span>
              <span className="sh-ago">{ago(r)}</span>
            </div>
          ))}
          {shCan('users') && <button type="button" className="sh-more" onClick={() => { pop.setOpen(false); go('users'); }}>ดูผู้ใช้ทั้งหมด ›</button>}
        </div>
      )}
    </div>
  );
}

/* ── กระดิ่ง: รายการเดียวกับหน้าศูนย์แจ้งเตือนการเงิน (hpBuildAlerts) ────── */
const SH_SEV = { urgent: ['#C23B2B', 'ด่วน'], watch: ['#B4540A', 'เฝ้าระวัง'], track: ['#1F56B8', 'ติดตาม'] };
function useShAlerts(data) {
  return shMemo(() => {
    try { const d = shToday(); return hpBuildAlerts(data, d, hpWeekProj(data, d)); }
    catch (e) { console.warn('[shell] สร้างรายการแจ้งเตือนไม่สำเร็จ', e); return []; }
  }, [data.invoices, data.payables, data.bankAccounts, data.forecastEntries, data.projects, data.debtLedger, data.cashflowSnapshots]);
}
function ShBell({ data, go }) {
  const pop = useShPop();
  const alerts = useShAlerts(data);
  const urgent = alerts.filter(a => a.severity === 'urgent').length;
  const req = saReqOpen(useSaReq()).length;   // คำขอบัญชีที่รอหัวหน้า (0 เสมอถ้าไม่ใช่ manager)
  const n = alerts.length + (req ? 1 : 0);
  return (
    <div ref={pop.ref} className="sh-popwrap sh-nopresent">
      <button type="button" className={'sh-tb sh-sq' + (pop.open ? ' is-on' : '')} aria-expanded={pop.open} aria-haspopup="dialog"
        aria-label={'การแจ้งเตือน ' + n + ' รายการ'} title={'การแจ้งเตือน ' + n + ' รายการ'} onClick={() => pop.setOpen(!pop.open)}>
        <ShIcon d="bell" size={18} />
        {n > 0 && <span className="sh-badge" style={{ background: urgent ? '#C23B2B' : '#257F45' }}>{n}</span>}
      </button>
      {pop.open && (
        <div role="dialog" aria-label="การแจ้งเตือน" className="sh-pop sh-popnar" style={{ right: 0, width: 360, gap: 4 }}>
          <div className="sh-pophd"><b>การแจ้งเตือน</b><span>{n} รายการ{urgent ? ' · ด่วน ' + urgent : ''}</span></div>
          {req > 0 && <button type="button" className="sh-nrow" onClick={() => { pop.setOpen(false); go('user_approve'); }}>
            <span className="sh-av" style={{ width: 32, height: 32, background: '#1F56B8' }}><ShIcon d="ucheck" size={16} /></span>
            <span className="sh-utxt"><b>คำขอบัญชีรอดำเนินการ {req} รายการ</b><span>ขอเปิดบัญชี / ลืมรหัสผ่าน</span></span></button>}
          {!n && <span style={{ padding: '8px 10px 14px', fontSize: 13, color: '#6C756F' }}>ไม่มีรายการที่ต้องดูตอนนี้</span>}
          {alerts.slice(0, 5).map(a => (
            <button key={a.id} type="button" className="sh-nrow" onClick={() => { pop.setOpen(false); go(a.action && shCan(a.action.route) ? a.action.route : 'alerts'); }}>
              <span className="sh-av" style={{ width: 32, height: 32, background: SH_SEV[a.severity][0] }}><ShIcon d={a.severity === 'track' ? 'clock' : 'warn'} size={16} /></span>
              <span className="sh-utxt"><b>{a.title}</b><span className="sh-clamp">{a.desc}</span></span>
              <span className="sh-ago" style={{ color: SH_SEV[a.severity][0], fontWeight: 600 }}>{SH_SEV[a.severity][1]}</span>
            </button>
          ))}
          <button type="button" className="sh-more" onClick={() => { pop.setOpen(false); go('alerts'); }}>ดูทั้งหมด ›</button>
        </div>
      )}
    </div>
  );
}

/* ── งานของฉัน — จดเองส่วนตัว เก็บในเบราว์เซอร์เครื่องนี้ ──────────────── */
function useShTasks() {
  const [tasks, save] = useShStore('tasks', []);
  const t = shToday();
  const open = tasks.filter(x => !x.done);
  return { tasks, save, late: open.filter(x => x.due && x.due < t).length, today: open.filter(x => x.due === t).length, open: open.length };
}
function ShTaskList({ onClose }) {
  const { tasks, save, late, today, open } = useShTasks();
  const [title, setTitle] = shState('');
  const [due, setDue] = shState('');
  const [showDone, setShowDone] = shState(false);
  const t = shToday();
  const add = () => {
    const s = title.trim();
    if (!s) return;
    save([{ id: 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: s, due, done: false }].concat(tasks));
    setTitle(''); setDue('');
  };
  const set = (id, patch) => save(tasks.map(x => (x.id === id ? { ...x, ...patch } : x)));
  const list = tasks.filter(x => showDone || !x.done).slice()
    .sort((a, b) => (a.done - b.done) || (a.due || '9999').localeCompare(b.due || '9999'));
  const nDone = tasks.length - open;
  return (
    <section aria-label="งานของฉัน" className="sh-tk">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <span className="sh-tkic"><ShIcon d="tasks" size={20} /></span>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <h2 className="sh-h" style={{ fontSize: 18, fontWeight: 700 }}>งานของฉัน</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {late > 0 && <span className="sh-chip" style={{ background: '#FDECEA', color: '#C23B2B' }}>เลยกำหนด {late}</span>}
            {today > 0 && <span className="sh-chip" style={{ background: '#FFF4DE', color: '#8A5A00' }}>วันนี้ {today}</span>}
            <span className="sh-chip" style={{ background: '#EFF8F1', color: '#1B6B38' }}>ค้างอยู่ {open}</span>
          </div>
        </div>
        {onClose && <button type="button" className="sh-x" aria-label="ปิดงานของฉัน" onClick={onClose}><ShIcon d="x" size={18} sw={2.2} /></button>}
      </div>
      <div className="sh-tkadd">
        <div style={{ display: 'flex', gap: 8 }}>
          <input type="text" aria-label="ชื่องานใหม่" placeholder="+ เพิ่มงานใหม่ พิมพ์แล้วกด Enter" value={title} onChange={e => setTitle(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} />
          <button type="button" onClick={add} disabled={!title.trim()}>เพิ่ม</button>
        </div>
        {title.trim() && (
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: '#48524C' }}>กำหนดเสร็จ (ไม่บังคับ)
            <DateInput value={due} onChange={setDue} />
          </label>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {list.map(x => (
          <div key={x.id} className="sh-tkrow" style={x.done ? { opacity: .6 } : undefined}>
            <button type="button" role="checkbox" aria-checked={x.done} aria-label={x.t} className={'sh-ck' + (x.done ? ' is-on' : '')} onClick={() => set(x.id, { done: !x.done })}>{x.done && <ShIcon d="check" size={13} sw={3} />}</button>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontSize: 14, fontWeight: 500, lineHeight: 1.45, overflowWrap: 'anywhere', textDecoration: x.done ? 'line-through' : 'none' }}>{x.t}</span>
              {x.due && <span style={{ fontSize: 12, fontWeight: 600, color: x.done ? '#6C756F' : x.due < t ? '#C23B2B' : x.due === t ? '#8A5A00' : '#6C756F' }}>{x.due === t ? 'วันนี้' : fmtDate(x.due)}{!x.done && x.due < t ? ' · เลยกำหนด' : ''}</span>}
            </span>
            <button type="button" className="sh-del" aria-label={'ลบ ' + x.t} title="ลบ" onClick={() => save(tasks.filter(y => y.id !== x.id))}><ShIcon d="x" size={14} sw={2.2} /></button>
          </div>
        ))}
        {!list.length && <span style={{ padding: '14px 4px', textAlign: 'center', fontSize: 13, color: '#6C756F' }}>ยังไม่มีงานค้าง</span>}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, fontSize: 12, color: '#6C756F' }}>
        <span>เห็นเฉพาะคุณ · เก็บในเครื่องนี้</span>
        {nDone > 0 && <button type="button" className="sh-lnk" onClick={() => setShowDone(!showDone)}>{showDone ? 'ซ่อนที่เสร็จแล้ว' : 'ดูที่เสร็จแล้ว (' + nDone + ')'}</button>}
      </div>
    </section>
  );
}
function ShTasksButton() {
  const [open, setOpen] = shState(false);
  const { late, today } = useShTasks();
  shEffect(() => {
    if (!open) return;
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);
  const n = late + today;
  return (
    <React.Fragment>
      <button type="button" className={'sh-tb sh-tkbtn sh-nopresent' + (open ? ' is-on' : '')} aria-expanded={open} aria-label={'งานของฉัน' + (n ? ' — ถึงกำหนด ' + n : '')} title="งานของฉัน" onClick={() => setOpen(true)}>
        <ShIcon d="tasks" size={18} style={{ color: '#1B6B38' }} /><span className="sh-tktxt">งานของฉัน</span>
        {n > 0 && <span className="sh-tkn" style={{ background: late ? '#C23B2B' : '#257F45' }}>{n}</span>}
      </button>
      {open && ReactDOM.createPortal(
        <div className="sh-draw">
          <div className="sh-drawbg" onClick={() => setOpen(false)} />
          <div role="dialog" aria-modal="true" aria-label="งานของฉัน" className="sh-drawbox"><ShTaskList onClose={() => setOpen(false)} /></div>
        </div>, document.body)}
    </React.Fragment>
  );
}

/* ── บัญชีของฉัน ───────────────────────────────────────────────────────── */
// โหมดมืด = กลับสีทั้งหน้าด้วย CSS (ท้าย styles.css) · จำต่อเครื่อง 'bio-theme' · index.html อ่านค่านี้ก่อนวาดหน้า
function shSetTheme(dark) {
  if (dark) document.documentElement.dataset.theme = 'dark'; else delete document.documentElement.dataset.theme;
  try { localStorage.setItem('bio-theme', dark ? 'dark' : 'light'); } catch (_) {}
}
function ShAccount({ currentUser, onLogout }) {
  const pop = useShPop();
  const [dark, setDark] = shState(() => document.documentElement.dataset.theme === 'dark');
  const u = currentUser || {};
  const name = u.displayName || u.username || 'ผู้ใช้';
  return (
    <div ref={pop.ref} className="sh-popwrap sh-nopresent">
      <button type="button" className={'sh-acc' + (pop.open ? ' is-on' : '')} aria-expanded={pop.open} aria-haspopup="dialog" aria-label={'บัญชีของ ' + name} onClick={() => pop.setOpen(!pop.open)}>
        <span className="sh-av" style={{ width: 32, height: 32, background: '#D9EEDE', color: '#17552D' }}>{shInitial(name)}</span>
        <span className="sh-accn">{name}</span>
        <ShIcon d="down" size={13} sw={2.2} style={{ color: '#6C756F' }} />
      </button>
      {pop.open && (
        <div role="dialog" aria-label="บัญชีของฉัน" className="sh-pop" style={{ right: 0, width: 270 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '6px 8px 10px', borderBottom: '1px solid #EEF3EF', marginBottom: 4 }}>
            <b style={{ fontSize: 14, color: '#0F1913' }}>{name}</b>
            <span style={{ fontSize: 12, color: '#6C756F' }}>{[SH_ROLE[u.role], u.username].filter(Boolean).join(' · ')}</span>
            {u.presentedBy && <span style={{ fontSize: 12, color: '#6C756F' }}>🎤 เข้าโดย {u.presentedBy}</span>}
          </div>
          <button type="button" role="switch" aria-checked={dark} className="sh-row" onClick={() => { shSetTheme(!dark); setDark(!dark); }}><ShIcon d="moon" size={16} /><span style={{ flex: 1 }}>โหมดมืด</span><span className={'sh-sw' + (dark ? ' is-on' : '')} aria-hidden="true" /></button>
          <button type="button" className="sh-row" style={{ color: '#B42318' }} onClick={onLogout}><ShIcon d="logout" size={16} />ออกจากระบบ</button>
        </div>
      )}
    </div>
  );
}

/* ── แถบบน ─────────────────────────────────────────────────────────────── */
function Topbar({ route, routes, data, currentUser, go, onMenuClick, menuOpen, onLogout }) {
  const r = routes[route] || {};
  const zone = shZone(shZoneOfRoute(route));
  const canHome = shCan('home');
  const isPresentation = ['daily', 'warroom1', 'warroom2', 'cashflow', 'cashflow_present', 'pnl', 'balance_sheet', 'projects', 'budget', 'investor', 'funding_plan'].includes(route);
  const goHome = () => go(canHome ? 'home' : window.WTPAuth.firstAllowedPage());
  return (
    <header className="topbar">
      <button type="button" className="menu-btn" onClick={onMenuClick} aria-label={menuOpen ? 'ปิดเมนู' : 'เปิดเมนู'} aria-expanded={!!menuOpen}><ShIcon d={menuOpen ? 'x' : 'menu'} size={22} /></button>
      <button type="button" className="sh-logo" onClick={goHome} aria-label="BIOAXEL หน้าแรก">
        <ShLogoMark h={34} /><span className="sh-brand"><b>BIOAXEL</b><span>Financial Console</span></span>
      </button>
      <span className="sh-vline sh-wide sh-nopresent" aria-hidden="true" />
      <ShZoneSwitch zone={zone} go={go} />
      <span className="crumbs"><span className="now">{r.label}</span></span>
      <div className="tb-actions">
        <ShSearch go={go} />
        {isPresentation && <PresentModeToggle />}
        {canHome && <ShOnline data={data} currentUser={currentUser} go={go} />}
        {canHome && <ShBell data={data} go={go} />}
        {canHome && <ShTasksButton />}
        <ShAccount currentUser={currentUser} onLogout={onLogout} />
      </div>
    </header>
  );
}

/* ── แถบด้านงานล่างจอ (มือถือ/แท็บเล็ต) ─────────────────────────────── */
function ShBottomNav({ route, go }) {
  const cur = shZoneOfRoute(route);
  const short = { head: 'วิเคราะห์', receive: 'รับ', pay: 'จ่าย', bank: 'ธนาคาร' };
  const tabs = shVisibleZones().filter(z => !SH_TOOLS.has(z.key));
  if (tabs.length < 2) return null;   // เปิดได้ด้านเดียว (เช่นผู้นำเสนอ) = ไม่ต้องมีแถบสลับ
  return (
    <nav className="sh-bottom" aria-label="ด้านงาน" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
      {tabs.map(z => (
        <button key={z.key} type="button" aria-current={z.key === cur ? 'page' : undefined} style={{ color: z.key === cur ? z.sol : '#6C756F', fontWeight: z.key === cur ? 700 : 500 }} onClick={() => go(z.route)}>
          <span style={z.key === cur ? { background: z.sol, color: '#fff', transform: 'translateY(-2px)', boxShadow: `0 6px 14px color-mix(in srgb, ${z.sol} 35%, transparent)` } : undefined}><ShIcon d={z.icon} size={18} /></span>
          {short[z.key] || z.name}
        </button>
      ))}
    </nav>
  );
}

/* ── เมนูข้าง: แสดงเฉพาะเมนูของด้านงานที่เปิดอยู่ ──────────────────────── */
function Sidebar({ route, go, data, syncInfo = {}, currentUser, isOpen, onClose, collapsed = false, onToggleCollapse }) {
  const { favs, toggle, full } = useShFavs();
  const zone = shZone(shZoneOfRoute(route));
  const isHome = zone.key === 'home';
  const groups = isHome
    ? [
        { key: 'z', label: 'ด้านงาน', items: shVisibleZones().filter(z => z.key !== 'home' && !SH_TOOLS.has(z.key)).map(z => [z.route, z.name, z.icon]) },
        { key: 't', label: 'เครื่องมือ', items: [['alerts', 'ศูนย์แจ้งเตือนการเงิน', 'bell']].concat(shVisibleZones().filter(z => SH_TOOLS.has(z.key)).map(z => [z.route, z.name, z.icon])) },
      ]
    : zone.key === 'import' ? [] : shZoneGroups(zone.key);   // ศูนย์นำเข้ามีหน้าเดียว = หน้ารวมของตัวเอง
  const reqN = saReqOpen(useSaReq()).length;
  const nOpen = (list, f) => (list || []).filter(f).length || null;
  const counts = {
    projects: (data.projects || []).length || null,
    iv_report: nOpen(data.invoices, iv => iv.status !== 'paid'),
    data_payable: (data.payables || []).length || null,
    checks: nOpen(data.checks, c => c.status === 'pending' || c.status === 'clearing'),
    debt: nOpen(data.debtMaster, r => r.status === 'Active'),
    user_approve: reqN || null, zone_system: reqN || null,
    // เตือนเฉพาะคนที่เปิดการเตือนบันทึกยอดธนาคารไว้ (หน้าจัดการผู้ใช้)
    daily_balance: currentUser && currentUser.notifyDailyBalance ? (shBalanceToday(data).missing || null) : null,
  };

  // สถานะ sync
  const fmtAgo = (ts) => {
    const s = Math.round((Date.now() - ts) / 1000);
    if (s < 10) return 'เมื่อกี้';
    if (s < 60) return s + ' วิก่อน';
    const m = Math.round(s / 60);
    return m < 60 ? m + ' นาทีก่อน' : Math.round(m / 60) + ' ชม.ก่อน';
  };
  const st = syncInfo.status || 'offline', ts = syncInfo.time;
  const syncLabel = st === 'offline' ? 'ออฟไลน์ — ใช้ข้อมูลในเครื่อง'
    : st === 'syncing' ? 'กำลัง sync…'
    : st === 'error' ? (ts ? 'ใช้ข้อมูล ' + fmtAgo(ts) + ' · จะลองใหม่' : 'เชื่อมต่อไม่ได้')
    : ts ? 'Sync ' + fmtAgo(ts) : 'เชื่อมต่อแล้ว';
  const syncDot = st === 'error' && ts ? '#E0A21B' : { offline: '#95A59B', syncing: '#E0A21B', error: '#E0533F', ok: '#22A06B' }[st] || '#22A06B';
  const syncTip = [ts && 'Sync ล่าสุด: ' + new Date(ts).toLocaleTimeString('th-TH'), syncInfo.lastError && 'Error ล่าสุด: ' + syncInfo.lastError, 'กดเพื่อโหลดข้อมูลใหม่'].filter(Boolean).join('\n');
  // ★ ห้าม disable ปุ่มตาม syncInfo.status — สถานะค้างได้ ผู้ใช้จะโหลดใหม่เองไม่ได้ · refreshing ปลดเองใน 1.5 วิ
  const [refreshing, setRefreshing] = shState(false);
  const refresh = () => {
    if (refreshing || !(window.WTPData && WTPData.refreshFromServer)) return;
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
    try { WTPData.refreshFromServer(); } catch (_) {}
  };

  const link = (k, name, icon, opts = {}) => {
    const cur = route === k, on = favs.includes(k);
    const pinTip = on ? 'เอา “' + name + '” ออกจากเมนูโปรด' : full ? 'เมนูโปรดเต็มแล้ว (' + SH_FAV_MAX + ')' : 'ปักหมุด “' + name + '” เป็นเมนูโปรดบนหน้าหลัก';
    return (
      <div key={k} className={'sh-link' + (cur ? ' is-cur' : '')} style={cur ? { color: zone.sol } : undefined}>
        <button type="button" className="sh-linkb" onClick={() => go(k)} aria-current={cur ? 'page' : undefined} title={collapsed ? name : undefined} aria-label={collapsed ? name : undefined}>
          <ShIcon d={icon} size={16} sw={1.9} /><span className="sh-lname">{name}</span>
          {counts[k] != null && <span className="sh-cnt">{fmtInt(counts[k])}</span>}
        </button>
        {cur && opts.pin && <button type="button" className="sh-pin" aria-pressed={on} aria-label={pinTip} title={pinTip} disabled={!on && full} style={{ color: on ? '#E8890C' : '#95A59B' }} onClick={() => toggle(k)}><ShIcon d="star" size={17} fill={on ? '#F5B83D' : 'none'} /></button>}
      </div>
    );
  };
  return (
    <aside className={'sb' + (isOpen ? ' is-open' : '') + (collapsed ? ' is-collapsed' : '')} style={{ background: `linear-gradient(180deg, ${zone.bg[0]} 0%, ${zone.bg[1]} 100%)` }}>
      <nav aria-label={'เมนู ' + zone.name}>
        <div className="sh-sbhd">
          <button type="button" className="sh-sbz" onClick={() => go(zone.route)} title={zone.name}>
            <span className="sh-sbic" style={{ color: zone.sol }}><ShIcon d={zone.icon} size={18} /></span>
            <span className="sh-sbt"><span>เมนูของ</span><b style={{ color: zone.sol }}>{zone.name}</b></span>
          </button>
          <button type="button" className="sh-sbx sh-sbcol" aria-label={collapsed ? 'ขยายเมนู' : 'ยุบเมนู'} title={collapsed ? 'ขยายเมนู' : 'ยุบเมนู'} onClick={onToggleCollapse}><ShIcon d={collapsed ? 'expand' : 'collapse'} size={15} sw={2.2} /></button>
          <button type="button" className="sh-sbx sh-sbclose" aria-label="ปิดเมนู" onClick={onClose}><ShIcon d="collapse" size={15} sw={2.2} /></button>
        </div>
        {link(zone.route, isHome ? 'ภาพรวมทั้งหมด' : zone.key === 'import' ? 'นำเข้าข้อมูล' : 'ภาพรวม' + zone.name, 'grid')}
        {groups.map(g => (
          <div key={g.key} className="sh-grp">
            <div className="sh-glbl">{g.label}</div>
            {g.items.map(([k, name, icon]) => link(k, name, icon, { pin: !isHome }))}
          </div>
        ))}
      </nav>
      <button type="button" className="sh-sync" onClick={refresh} title={syncTip} aria-label={syncLabel + ' — โหลดข้อมูลใหม่'}>
        <span style={{ flex: 'none', width: 8, height: 8, borderRadius: 99, background: syncDot }} />
        <span className="sh-synct">{syncLabel}</span>
        <ShIcon d="sync" size={13} sw={2.2} style={{ animation: refreshing ? 'spin .9s linear infinite' : 'none' }} />
      </button>
    </aside>
  );
}

// บัญชีหลักที่ต้องบันทึกยอดทุกวัน (เกณฑ์เดียวกับหน้าบันทึกยอดธนาคาร: ไม่ใช่ closed / dormant)
function shBalanceToday(data) {
  const mains = (data.bankAccounts || []).filter(a => !['closed', 'dormant'].includes(String(a.accountType || 'main').toLowerCase()));
  const t = shToday();
  const has = new Set((data.cashflowSnapshots || []).filter(s => s.date === t).map(s => s.bankAc));
  const missing = mains.filter(a => !has.has(a.Bank_AC)).length;
  return { total: mains.length, missing, done: mains.length - missing };
}

Object.assign(window, { Topbar, Sidebar, ShBottomNav, ShIcon, SH_ZONES, shZone, shZoneOfRoute, shCan });
