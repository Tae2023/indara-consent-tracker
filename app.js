(function () {
  'use strict';

  const CFG = window.APP_CONFIG || {};
  const API_URL = (CFG.GAS_WEB_APP_URL || '').trim();
  const IS_LIVE = /^https:\/\/script\.google\.com\//i.test(API_URL);
  const OVERDUE_DAYS = Number(CFG.OVERDUE_DAYS || 7);
  const SIG_CHAYAPHON_SRC = 'data:image/png;base64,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';

  const STATUS_PENDING = 'รออู่ดำเนินการ';
  const STATUS_GARAGE_DONE = 'อู่ดำเนินการแล้ว';
  const STATUS_SENT_CUSTOMER = 'ส่งเอกสารให้ลูกค้าแล้ว';

  const LS_USERS = 'indara_ct_users_v3';
  const LS_JOBS = 'indara_ct_jobs_v3';
  const LS_COMMENTS = 'indara_ct_comments_v3';
  const LS_SEQ_PREFIX = 'indara_ct_doc_seq_';
  const LS_SESSION = 'indara_ct_session_v3';

  const FILTER_LABELS = {
    pending_ok: 'INBOX: รออู่ดำเนินการ ไม่เกิน 7 วัน',
    pending_overdue: 'INBOX: รออู่ดำเนินการ เกิน 7 วัน',
    garage_done: 'OUTBOX: อู่ดำเนินการแล้ว',
    sent_customer: 'OUTBOX: ส่งเอกสารให้ลูกค้าแล้ว'
  };

  const state = {
    users: [],
    departments: [],
    hasNoDeptUsers: false,
    jobs: [],
    comments: [],
    currentUser: null,
    selectedDept: '__ALL__',
    statusFilter: 'all',
    sortOldestFirst: false,
    filters: { eclaimNo: '', claimNo: '', reportNo: '', plate: '', garage: '' },
    parsedPreview: [],
    activeDetailJob: null,
    activeDocJob: null,
    pendingFirstLoginUser: null,
    detailDirty: false
  };

  const $ = (id) => document.getElementById(id);

  function showToast(msg, kind) {
    const el = $('toast');
    el.textContent = msg;
    el.className = 'toast ' + (kind || '');
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 3400);
  }

  function confirmDialog({ title = 'ยืนยันการลบ', message = '', okText = 'ยืนยัน', variant = 'danger' } = {}) {
    return new Promise((resolve) => {
      $('confirmTitle').textContent = title;
      $('confirmMessage').textContent = message;
      $('confirmOkBtn').textContent = okText;
      $('confirmIcon').className = 'confirm-icon ' + (variant === 'primary' ? 'confirm-icon-primary' : 'confirm-icon-danger');
      $('confirmIcon').textContent = variant === 'primary' ? '?' : '!';
      $('confirmOkBtn').className = 'btn ' + (variant === 'primary' ? 'btn-primary' : 'btn-danger');
      openModal('confirmModal');

      const cleanup = (val) => {
        closeModal('confirmModal');
        $('confirmOkBtn').removeEventListener('click', onOk);
        $('confirmCancelBtn').removeEventListener('click', onCancel);
        resolve(val);
      };
      const onOk = () => cleanup(true);
      const onCancel = () => cleanup(false);
      $('confirmOkBtn').addEventListener('click', onOk);
      $('confirmCancelBtn').addEventListener('click', onCancel);
    });
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openModal(id) { $(id).classList.remove('hidden'); }
  function closeModal(id) { $(id).classList.add('hidden'); }

  async function copyToClipboard(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(okMsg, 'ok');
  }

  // ---------------- Thai Date Parser & Formatter ----------------
  const TH_MONTHS = {
    'ม.ค.': 0, 'ม.ค': 0, 'มกราคม': 0,
    'ก.พ.': 1, 'ก.พ': 1, 'กุมภาพันธ์': 1,
    'มี.ค.': 2, 'มี.ค': 2, 'มีนาคม': 2,
    'เม.ย.': 3, 'เม.ย': 3, 'เมษายน': 3,
    'พ.ค.': 4, 'พ.ค': 4, 'พฤษภาคม': 4,
    'มิ.ย.': 5, 'มิ.ย': 5, 'มิถุนายน': 5,
    'ก.ค.': 6, 'ก.ค': 6, 'กรกฎาคม': 6,
    'ส.ค.': 7, 'ส.ค': 7, 'สิงหาคม': 7,
    'ก.ย.': 8, 'ก.ย': 8, 'กันยายน': 8,
    'ต.ค.': 9, 'ต.ค': 9, 'ตุลาคม': 9,
    'พ.ย.': 10, 'พ.ย': 10, 'พฤศจิกายน': 10,
    'ธ.ค.': 11, 'ธ.ค': 11, 'ธันวาคม': 11
  };
  const TH_MONTH_NAMES = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

  function parseThaiDateToISO(raw) {
    const s = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!s) return new Date().toISOString();

    const mTh = s.match(/(\d{1,2})\s+([^\s\d]+)\s+(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
    if (mTh) {
      const day = parseInt(mTh[1], 10);
      const monKey = mTh[2].trim();
      let year = parseInt(mTh[3], 10);
      const hh = mTh[4] ? parseInt(mTh[4], 10) : 0;
      const mm = mTh[5] ? parseInt(mTh[5], 10) : 0;
      if (TH_MONTHS[monKey] !== undefined) {
        if (year > 2400) year -= 543;
        const dt = new Date(year, TH_MONTHS[monKey], day, hh, mm, 0);
        if (!isNaN(dt.getTime())) return dt.toISOString();
      }
    }

    const mNum = s.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
    if (mNum) {
      const day = parseInt(mNum[1], 10);
      const mon = parseInt(mNum[2], 10) - 1;
      let year = parseInt(mNum[3], 10);
      const hh = mNum[4] ? parseInt(mNum[4], 10) : 0;
      const mm = mNum[5] ? parseInt(mNum[5], 10) : 0;
      if (year > 2400) year -= 543;
      const dt = new Date(year, mon, day, hh, mm, 0);
      if (!isNaN(dt.getTime())) return dt.toISOString();
    }

    const p = Date.parse(s);
    if (!isNaN(p)) return new Date(p).toISOString();
    return new Date().toISOString();
  }

  function formatThaiDateDisplay(iso, fallbackRaw) {
    if (fallbackRaw && fallbackRaw.trim()) return fallbackRaw.trim();
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '-';
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${d.getDate()} ${TH_MONTH_NAMES[d.getMonth()]} ${d.getFullYear() + 543} ${hh}:${mm}`;
  }

  function formatThaiDateShort(d) {
    return `${d.getDate()} ${TH_MONTH_NAMES[d.getMonth()]} ${d.getFullYear() + 543}`;
  }

  function toLocalISODate(d) {
    const yy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  }

  function formatReasonsText(p) {
    if (!p) return '';
    const list = [];
    if (p.r1) list.push('รอการจัดหา/จัดส่งอะไหล่ (ในประเทศ/นำเข้า)');
    if (p.r2) list.push('สภาพความเสียหายหนัก/ซ่อมโครงสร้าง');
    if (p.r3) list.push(p.rOther ? `อื่นๆ: ${p.rOther}` : 'อื่นๆ');
    return list.join(' | ');
  }

  function getAgeDays(eclaimDateISO) {
    const ms = Date.parse(eclaimDateISO);
    if (isNaN(ms)) return 0;
    return Math.floor((Date.now() - ms) / 86400000);
  }

  function isJobOverdue(job) {
    return job.status === STATUS_PENDING && getAgeDays(job.eclaimDateISO) >= OVERDUE_DAYS;
  }

  function isCreator(job) {
    if (!state.currentUser || !job) return false;
    return String(job.createdByEmail || '').toLowerCase() === String(state.currentUser.email || '').toLowerCase();
  }

  function canChangeStatus(job) {
    if (!state.currentUser || !job) return false;
    if (isCreator(job)) return true;
    const myDept = String(state.currentUser.department || '').trim();
    const jobDept = String(job.createdByDepartment || '').trim();
    return myDept !== '' && myDept === jobDept;
  }

  function getUserPhone(user) {
    if (!user) return '-';
    const comp = String(user.companyPhone || '').trim();
    if (comp && comp !== '-') return comp;
    const pers = String(user.personalPhone || '').trim();
    if (pers && pers !== '-') return pers;
    return '02-631-1314 ต่อ 5752';
  }

  // ---------------- TSV Parser ----------------
  function parseTSV(text) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    const src = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (ch === '"') {
        if (inQuotes && src[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === '\t' && !inQuotes) {
        row.push(field);
        field = '';
      } else if (ch === '\n' && !inQuotes) {
        row.push(field);
        if (row.some((c) => c.trim() !== '')) rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
    if (field !== '' || row.length > 0) {
      row.push(field);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
    }
    return rows;
  }

  function cleanClaimNo(val) {
    return String(val || '').replace(/-\s*\n\s*/g, '-').replace(/\s+/g, ' ').trim();
  }

  function cleanGarage(val) {
    return String(val || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .join(' ')
      .replace(/สา\s+ขา/g, 'สาขา');
  }

  function parseEclaimPaste(rawText) {
    const matrix = parseTSV(rawText);
    const results = [];
    const existingSet = new Set(state.jobs.map((j) => String(j.eclaimNo || '').trim().toUpperCase()));
    const seenInBatch = new Set();

    for (const cols of matrix) {
      const c0 = (cols[0] || '').replace(/\s+/g, ' ').trim();
      const c1 = (cols[1] || '').replace(/\s+/g, ' ').trim();
      if (c0.includes('วันที่') && c1.toLowerCase().includes('claim')) continue;
      if (cols.length < 4 && !c1) continue;

      const eclaimNo = c1;
      const eclaimDateRaw = c0;
      const eclaimDateISO = parseThaiDateToISO(eclaimDateRaw);
      const claimNo = cleanClaimNo(cols[2]);
      const reportNo = (cols[3] || '').replace(/\s+/g, '').trim();
      const plate = (cols[4] || '').replace(/\s+/g, ' ').trim();
      const brand = (cols[5] || '').replace(/\s+/g, ' ').trim();
      const model = (cols[6] || '').replace(/\s+/g, ' ').trim();
      const garage = cleanGarage(cols[7]);
      const claimStatus = (cols[8] || '').replace(/\s+/g, ' ').trim();

      const key = eclaimNo.toUpperCase();
      let dup = false;
      const invalid = !eclaimNo;
      if (key && (existingSet.has(key) || seenInBatch.has(key))) dup = true;
      if (key) seenInBatch.add(key);

      results.push({
        eclaimDateRaw, eclaimDateISO, eclaimNo, claimNo, reportNo,
        plate, brand, model, garage, claimStatus,
        isDuplicate: dup, isInvalid: invalid
      });
    }
    return results;
  }

  // ---------------- Storage / API Layer ----------------
  function loadLocalUsers() {
    const seed = (window.INDARA_USERS_SEED || []);
    let savedUsers = [];
    try { savedUsers = JSON.parse(localStorage.getItem(LS_USERS) || '[]'); } catch (_) {}
    const byEmail = {};
    savedUsers.forEach((u) => { byEmail[String(u.email || '').toLowerCase()] = u; });

    const merged = seed.map((u) => {
      const old = byEmail[String(u.email || '').toLowerCase()];
      return old ? { ...u, password: old.password || '', isFirstLogin: !!old.isFirstLogin } : { ...u, password: '', isFirstLogin: true };
    });
    localStorage.setItem(LS_USERS, JSON.stringify(merged));
    return merged;
  }

  function saveLocalUsers(users) {
    localStorage.setItem(LS_USERS, JSON.stringify(users));
  }

  function loadLocalJobs() {
    const saved = localStorage.getItem(LS_JOBS);
    if (saved) {
      try { return JSON.parse(saved); } catch (_) {}
    }
    const now = Date.now();
    const d2 = new Date(now - 2 * 86400000);
    const d9 = new Date(now - 9 * 86400000);
    const demo = [
      {
        jobId: 'JOB-DEMO01',
        eclaimDateRaw: '22 ธ.ค. 2569 10:46',
        eclaimDateISO: d2.toISOString(),
        eclaimNo: 'RFA226121011',
        claimNo: '21801VMI-26-00010001',
        reportNo: '261200001402A',
        plate: '2ฆผ5675',
        brand: 'YAMAHA',
        model: 'FAZZIO 125',
        garage: 'บริษัท ทรัพย์เจริญ เซอร์วิส จำกัด (สาขากทมและปริมณฑล/ตจว (มอเตอร์ไซค์))',
        claimStatus: 'อนุมัติแล้ว',
        status: STATUS_PENDING,
        createdByEmail: 'thanakit.s@tgh.co.th',
        createdByName: 'ธนกฤต ศิลปโอสถ',
        createdByDepartment: 'ศูนย์บริการ',
        createdAt: d2.toISOString(),
        updatedAt: d2.toISOString(),
        completedAt: '',
        note: '',
        docNo: '',
        docDate: '',
        docPayload: '',
        sendChannel: '',
        sendChannelDetail: ''
      },
      {
        jobId: 'JOB-DEMO02',
        eclaimDateRaw: '13 ธ.ค. 2569 14:20',
        eclaimDateISO: d9.toISOString(),
        eclaimNo: 'RFA226120884',
        claimNo: '21801VMI-26-00009812',
        reportNo: '261200001105B',
        plate: '3กข1234',
        brand: 'TOYOTA',
        model: 'YARIS ATIV',
        garage: 'บริษัท ตัวอย่าง การช่าง จำกัด',
        claimStatus: 'รอเสนอราคา',
        status: STATUS_PENDING,
        createdByEmail: 'nattaphong.k@tgh.co.th',
        createdByName: 'นัฐพงศ์ กะวะละสูตร',
        createdByDepartment: 'ศูนย์บริการ',
        createdAt: d9.toISOString(),
        updatedAt: d9.toISOString(),
        completedAt: '',
        note: '',
        docNo: '',
        docDate: '',
        docPayload: '',
        sendChannel: '',
        sendChannelDetail: ''
      }
    ];
    localStorage.setItem(LS_JOBS, JSON.stringify(demo));
    return demo;
  }

  function saveLocalJobs(jobs) {
    localStorage.setItem(LS_JOBS, JSON.stringify(jobs));
  }

  function loadLocalComments() {
    try { return JSON.parse(localStorage.getItem(LS_COMMENTS) || '[]'); } catch (_) { return []; }
  }

  function saveLocalComments(comments) {
    localStorage.setItem(LS_COMMENTS, JSON.stringify(comments));
  }

  function formatThaiDateTimeShort(d) {
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${formatThaiDateShort(d)} ${hh}:${mm}`;
  }

  function findLocalUser(users, dept, name) {
    const dNorm = dept === '__NONE__' ? '' : String(dept || '').trim();
    return users.find((x) => String(x.department || '').trim() === dNorm && x.name === name);
  }

  async function apiCall(payload) {
    if (IS_LIVE) {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return await res.json();
    }

    const action = payload.action;
    if (action === 'getInitData') {
      const users = loadLocalUsers();
      const jobs = loadLocalJobs();
      const depts = [...new Set(users.map((u) => u.department).filter(Boolean))];
      return {
        ok: true,
        departments: depts,
        users: users.map(({ password, ...rest }) => ({ ...rest, isFirstLogin: !!rest.isFirstLogin || !password })),
        jobs,
        comments: loadLocalComments()
      };
    }

    if (action === 'login') {
      const users = loadLocalUsers();
      const u = findLocalUser(users, payload.department, payload.name);
      if (!u) return { ok: false, error: 'ไม่พบรายชื่อผู้ใช้งานที่เลือก' };
      const isFirst = !!u.isFirstLogin || !u.password;
      if (isFirst) {
        const { password, ...safe } = u;
        return { ok: true, needSetPassword: true, user: { ...safe, isFirstLogin: true } };
      }
      if (payload.password !== u.password) {
        return { ok: false, error: 'รหัสผ่านไม่ถูกต้อง' };
      }
      const { password, ...safe } = u;
      return { ok: true, needSetPassword: false, user: { ...safe, isFirstLogin: false } };
    }

    if (action === 'setFirstPassword') {
      const users = loadLocalUsers();
      const u = findLocalUser(users, payload.department, payload.name);
      if (!u) return { ok: false, error: 'ไม่พบรายชื่อผู้ใช้งาน' };
      if ((payload.newPassword || '').trim().length < 4) {
        return { ok: false, error: 'กรุณาตั้งรหัสผ่านอย่างน้อย 4 ตัวอักษร' };
      }
      u.password = payload.newPassword.trim();
      u.isFirstLogin = false;
      saveLocalUsers(users);
      const { password, ...safe } = u;
      return { ok: true, user: safe };
    }

    if (action === 'resetPassword') {
      const users = loadLocalUsers();
      const u = findLocalUser(users, payload.department, payload.name);
      if (!u) return { ok: false, error: 'ไม่พบรายชื่อผู้ใช้งาน' };
      if (!u.password) return { ok: false, error: 'บัญชีนี้ยังไม่เคยตั้งรหัสผ่าน กดเข้าสู่ระบบเพื่อตั้งได้เลย' };
      return { ok: true, sentTo: u.email, demoPassword: u.password };
    }

    if (action === 'addJobs') {
      const jobs = loadLocalJobs();
      const existing = new Set(jobs.map((j) => String(j.eclaimNo || '').toUpperCase()));
      const now = new Date().toISOString();
      const addedJobs = [];
      const skippedEclaims = [];
      for (const it of (payload.jobs || [])) {
        const key = String(it.eclaimNo || '').toUpperCase();
        if (!key) continue;
        if (existing.has(key)) { skippedEclaims.push(it.eclaimNo); continue; }
        existing.add(key);
        const job = {
          jobId: 'JOB-' + Math.random().toString(36).slice(2, 10).toUpperCase(),
          eclaimDateRaw: it.eclaimDateRaw || '',
          eclaimDateISO: it.eclaimDateISO || now,
          eclaimNo: it.eclaimNo || '',
          claimNo: it.claimNo || '',
          reportNo: it.reportNo || '',
          plate: it.plate || '',
          brand: it.brand || '',
          model: it.model || '',
          garage: it.garage || '',
          claimStatus: it.claimStatus || '',
          status: STATUS_PENDING,
          createdByEmail: payload.actor.email,
          createdByName: payload.actor.name,
          createdByDepartment: payload.actor.department,
          createdAt: now,
          updatedAt: now,
          completedAt: '',
          note: it.note || '',
          docNo: '',
          docDate: '',
          docPayload: '',
          sendChannel: '',
          sendChannelDetail: ''
        };
        jobs.unshift(job);
        addedJobs.push(job);
      }
      saveLocalJobs(jobs);
      return { ok: true, addedCount: addedJobs.length, skippedEclaims, addedJobs };
    }

    if (action === 'updateJob') {
      const jobs = loadLocalJobs();
      const idx = jobs.findIndex((j) => j.jobId === payload.jobId);
      if (idx === -1) return { ok: false, error: 'ไม่พบรายการงานนี้' };
      if (jobs[idx].createdByEmail.toLowerCase() !== payload.actor.email.toLowerCase()) {
        return { ok: false, error: 'แก้ไขข้อมูลได้เฉพาะผู้สร้างงานเท่านั้น' };
      }
      jobs[idx] = { ...jobs[idx], ...payload.patch, updatedAt: new Date().toISOString() };
      saveLocalJobs(jobs);
      return { ok: true, job: jobs[idx] };
    }

    if (action === 'updateStatus') {
      const jobs = loadLocalJobs();
      const idx = jobs.findIndex((j) => j.jobId === payload.jobId);
      if (idx === -1) return { ok: false, error: 'ไม่พบรายการงานนี้' };
      const j = jobs[idx];
      const actorDept = String(payload.actor.department || '').trim();
      const jobDept = String(j.createdByDepartment || '').trim();
      const allowed = (j.createdByEmail.toLowerCase() === payload.actor.email.toLowerCase()) ||
        (actorDept !== '' && actorDept === jobDept);
      if (!allowed) {
        return { ok: false, error: 'เปลี่ยนสถานะได้เฉพาะผู้สร้างงานหรือส่วนงานเดียวกันเท่านั้น' };
      }
      const now = new Date().toISOString();
      j.status = payload.status;
      j.updatedAt = now;
      j.completedAt = payload.status === STATUS_PENDING ? '' : (j.completedAt || now);
      if (payload.status === STATUS_SENT_CUSTOMER) {
        j.sendChannel = String(payload.sendChannel || j.sendChannel || '').trim();
        j.sendChannelDetail = String(payload.sendChannelDetail || '').trim();
      } else {
        j.sendChannel = '';
        j.sendChannelDetail = '';
      }
      saveLocalJobs(jobs);
      return { ok: true, job: j };
    }

    if (action === 'deleteJob') {
      const jobs = loadLocalJobs();
      const target = jobs.find((j) => j.jobId === payload.jobId);
      if (!target) return { ok: false, error: 'ไม่พบรายการงานนี้' };
      if (target.createdByEmail.toLowerCase() !== payload.actor.email.toLowerCase()) {
        return { ok: false, error: 'ลบงานได้เฉพาะผู้สร้างงานเท่านั้น' };
      }
      saveLocalJobs(jobs.filter((j) => j.jobId !== payload.jobId));
      return { ok: true, deletedJobId: payload.jobId };
    }

    if (action === 'issueDocNumber') {
      const jobs = loadLocalJobs();
      const idx = jobs.findIndex((j) => j.jobId === payload.jobId);
      if (idx === -1) return { ok: false, error: 'ไม่พบรายการงานนี้' };
      const j = jobs[idx];
      let reused = false;

      let chosenDate = null;
      if (payload.docDateISO && /^\d{4}-\d{2}-\d{2}$/.test(payload.docDateISO)) {
        const parts = payload.docDateISO.split('-');
        chosenDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 12, 0, 0);
      }
      const now = new Date();

      if (!j.docNo) {
        const base = chosenDate || now;
        const yy = String(base.getFullYear()).slice(-2);
        const mm = String(base.getMonth() + 1).padStart(2, '0');
        const key = LS_SEQ_PREFIX + yy + mm;
        const nextSeq = Number(localStorage.getItem(key) || '0') + 1;
        localStorage.setItem(key, String(nextSeq));
        j.docNo = `สร.ย${yy}${mm}${String(nextSeq).padStart(3, '0')}`;
      } else {
        reused = true;
      }

      if (payload.docDateISO && chosenDate) {
        j.docDateISO = payload.docDateISO;
        j.docDate = formatThaiDateShort(chosenDate);
      } else if (!j.docDate) {
        j.docDateISO = toLocalISODate(now);
        j.docDate = formatThaiDateShort(now);
      }

      const p = payload.docPayload || null;
      j.docPayload = p ? JSON.stringify(p) : (j.docPayload || '');
      if (p) {
        j.docCustomerName = String(p.customerName || '').trim();
        j.docPhone = String(p.phone || '').trim();
        j.docRole = String(p.role || '').trim();
        j.docRelation = String(p.relation || '').trim();
        j.docVehicleType = String(p.vehicleType || '').trim();
        j.docPolicyNo = String(p.policyNo || '').trim();
        j.docDamageEvidenceNo = String(p.damageEvidenceNo || '').trim();
        j.docReasons = formatReasonsText(p);
        j.docEstDays = String(p.estDays || '').trim();
      }

      const nowIso = new Date().toISOString();
      j.updatedAt = nowIso;

      if (payload.autoMarkSent) {
        const actorDept = String((payload.actor && payload.actor.department) || '').trim();
        const jobDept = String(j.createdByDepartment || '').trim();
        const allowed = (j.createdByEmail.toLowerCase() === String((payload.actor && payload.actor.email) || '').toLowerCase()) ||
          (actorDept !== '' && actorDept === jobDept);
        if (allowed) {
          j.status = STATUS_SENT_CUSTOMER;
          j.completedAt = j.completedAt || nowIso;
          j.sendChannel = String(payload.sendChannel || '').trim();
          j.sendChannelDetail = String(payload.sendChannelDetail || '').trim();
        }
      }

      saveLocalJobs(jobs);
      return { ok: true, docNo: j.docNo, docDate: j.docDate, reused, job: j };
    }

    if (action === 'saveDocDraft') {
      const jobs = loadLocalJobs();
      const idx = jobs.findIndex((j) => j.jobId === payload.jobId);
      if (idx === -1) return { ok: false, error: 'ไม่พบรายการงานนี้' };
      const j = jobs[idx];
      const p = payload.docPayload || {};
      j.docPayload = JSON.stringify(p);

      if (payload.docDateISO && /^\d{4}-\d{2}-\d{2}$/.test(payload.docDateISO)) {
        const parts = payload.docDateISO.split('-');
        const chosenDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 12, 0, 0);
        j.docDateISO = payload.docDateISO;
        j.docDate = formatThaiDateShort(chosenDate);
      }
      j.docCustomerName = String(p.customerName || '').trim();
      j.docPhone = String(p.phone || '').trim();
      j.docRole = String(p.role || '').trim();
      j.docRelation = String(p.relation || '').trim();
      j.docVehicleType = String(p.vehicleType || '').trim();
      j.docPolicyNo = String(p.policyNo || '').trim();
      j.docDamageEvidenceNo = String(p.damageEvidenceNo || '').trim();
      j.docReasons = formatReasonsText(p);
      j.docEstDays = String(p.estDays || '').trim();
      if (p.sendChannel !== undefined) {
        j.sendChannel = String(p.sendChannel || '').trim();
        j.sendChannelDetail = String(p.sendChannelDetail || '').trim();
      }
      j.updatedAt = new Date().toISOString();
      saveLocalJobs(jobs);
      return { ok: true, job: j };
    }

    if (action === 'addComment') {
      const msg = String(payload.message || '').trim();
      if (!msg) return { ok: false, error: 'กรุณากรอกข้อความความคิดเห็น' };
      const comments = loadLocalComments();
      const now = new Date();
      const cmt = {
        commentId: 'CMT-' + Math.random().toString(36).slice(2, 10).toUpperCase(),
        jobId: String(payload.jobId || ''),
        eclaimNo: String(payload.eclaimNo || ''),
        timestamp: now.toISOString(),
        timestampDisplay: formatThaiDateTimeShort(now),
        authorEmail: payload.actor.email,
        authorName: payload.actor.name,
        authorDepartment: payload.actor.department || '',
        message: msg
      };
      comments.push(cmt);
      saveLocalComments(comments);
      return { ok: true, comment: cmt };
    }

    return { ok: false, error: 'Unknown action' };
  }

  // ---------------- UI Rendering ----------------
  function populateLoginDropdowns() {
    state.hasNoDeptUsers = state.users.some((u) => !String(u.department || '').trim());
    const deptSel = $('loginDept');
    const prevDept = deptSel.value;

    let opts = '<option value="">เลือกส่วนงาน</option>' +
      state.departments.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('');
    if (state.hasNoDeptUsers) {
      opts += '<option value="__NONE__">ผู้บริหาร / ไม่ระบุส่วนงาน</option>';
    }
    deptSel.innerHTML = opts;

    if (prevDept) {
      deptSel.value = prevDept;
      populateLoginNames(prevDept);
    }

    const df = $('deptFilter');
    df.innerHTML = '<option value="__ALL__">ทั้งหมดในบริษัท</option>' +
      state.departments.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('');
  }

  function populateLoginNames(dept) {
    const nameSel = $('loginName');
    $('firstLoginHint').classList.add('hidden');
    if (!dept) {
      nameSel.disabled = true;
      nameSel.innerHTML = '<option value="">เลือกชื่อ-สกุล</option>';
      return;
    }
    const targetDept = dept === '__NONE__' ? '' : dept;
    const list = state.users
      .filter((u) => String(u.department || '').trim() === targetDept)
      .sort((a, b) => a.name.localeCompare(b.name, 'th'));

    nameSel.disabled = false;
    nameSel.innerHTML = '<option value="">เลือกชื่อ-สกุล</option>' +
      list.map((u) => `<option value="${esc(u.name)}">${esc(u.name)}</option>`).join('');
  }

  function updateFirstLoginHint() {
    const dept = $('loginDept').value;
    const name = $('loginName').value;
    const u = findLocalUser(state.users, dept, name);
    $('firstLoginHint').classList.toggle('hidden', !(u && u.isFirstLogin));
  }

  function enterApp(user) {
    state.currentUser = user;
    sessionStorage.setItem(LS_SESSION, JSON.stringify(user));

    $('loginView').classList.add('hidden');
    $('appView').classList.remove('hidden');
    $('detailView').classList.add('hidden');
    $('docView').classList.add('hidden');
    $('dashboardView').classList.remove('hidden');
    toggleStripJobInfo(null);

    $('userChipName').textContent = user.name;
    $('userChipMeta').textContent = [user.department || 'ทั้งหมดในบริษัท', user.position].filter(Boolean).join(' • ');

    state.selectedDept = user.department && state.departments.includes(user.department)
      ? user.department
      : '__ALL__';
    $('deptFilter').value = state.selectedDept;
    state.statusFilter = 'all';
    renderDashboard();
  }

  function logout() {
    state.currentUser = null;
    state.activeDetailJob = null;
    sessionStorage.removeItem(LS_SESSION);
    $('appView').classList.add('hidden');
    $('loginView').classList.remove('hidden');
    $('loginPassword').value = '';
    $('loginError').classList.add('hidden');
  }

  function formatSendChannel(j) {
    if (!j || !j.sendChannel) return '';
    return j.sendChannel === 'อื่นๆ' && j.sendChannelDetail ? j.sendChannelDetail : j.sendChannel;
  }

  function makeStatusBadge(j) {
    if (j.status === STATUS_PENDING) {
      return isJobOverdue(j)
        ? `<span class="badge badge-overdue">รออู่เกิน ${OVERDUE_DAYS} วัน</span>`
        : `<span class="badge badge-ok">รออู่ (≤ ${OVERDUE_DAYS} วัน)</span>`;
    }
    if (j.status === STATUS_GARAGE_DONE) {
      return `<span class="badge badge-garage">${STATUS_GARAGE_DONE}</span>`;
    }
    const ch = formatSendChannel(j);
    return `<span class="badge badge-sent">${ch ? `ส่งเอกสารแล้ว (${esc(ch)})` : STATUS_SENT_CUSTOMER}</span>`;
  }

  function renderDashboard() {
    const deptJobs = state.selectedDept === '__ALL__'
      ? state.jobs
      : state.jobs.filter((j) => j.createdByDepartment === state.selectedDept);

    let pendingOk = 0, pendingOverdue = 0, garageDone = 0, sentCustomer = 0;
    for (const j of deptJobs) {
      if (j.status === STATUS_PENDING) {
        if (getAgeDays(j.eclaimDateISO) >= OVERDUE_DAYS) pendingOverdue++;
        else pendingOk++;
      } else if (j.status === STATUS_GARAGE_DONE) {
        garageDone++;
      } else if (j.status === STATUS_SENT_CUSTOMER) {
        sentCustomer++;
      }
    }

    $('kpiPendingOk').textContent = pendingOk;
    $('kpiPendingOverdue').textContent = pendingOverdue;
    $('kpiGarageDone').textContent = garageDone;
    $('kpiSentCustomer').textContent = sentCustomer;

    document.querySelectorAll('.box-row').forEach((row) => {
      row.classList.toggle('active', row.dataset.statusFilter === state.statusFilter);
    });

    const f = state.filters;
    const filtered = deptJobs.filter((j) => {
      if (state.statusFilter === 'pending_ok' && !(j.status === STATUS_PENDING && getAgeDays(j.eclaimDateISO) < OVERDUE_DAYS)) return false;
      if (state.statusFilter === 'pending_overdue' && !(j.status === STATUS_PENDING && getAgeDays(j.eclaimDateISO) >= OVERDUE_DAYS)) return false;
      if (state.statusFilter === 'garage_done' && j.status !== STATUS_GARAGE_DONE) return false;
      if (state.statusFilter === 'sent_customer' && j.status !== STATUS_SENT_CUSTOMER) return false;
      if (f.eclaimNo && !String(j.eclaimNo || '').toLowerCase().includes(f.eclaimNo)) return false;
      if (f.claimNo && !String(j.claimNo || '').toLowerCase().includes(f.claimNo)) return false;
      if (f.reportNo && !String(j.reportNo || '').toLowerCase().includes(f.reportNo)) return false;
      if (f.plate && !String(j.plate || '').toLowerCase().includes(f.plate)) return false;
      if (f.garage && !String(j.garage || '').toLowerCase().includes(f.garage)) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sortOldestFirst) {
        return Date.parse(a.eclaimDateISO) - Date.parse(b.eclaimDateISO);
      }
      const ao = isJobOverdue(a) ? 0 : (a.status === STATUS_PENDING ? 1 : 2);
      const bo = isJobOverdue(b) ? 0 : (b.status === STATUS_PENDING ? 1 : 2);
      if (ao !== bo) return ao - bo;
      return Date.parse(b.eclaimDateISO) - Date.parse(a.eclaimDateISO);
    });

    const deptLabel = state.selectedDept === '__ALL__' ? 'ทั้งหมดในบริษัท' : state.selectedDept;
    $('tableCountText').textContent = `แสดง ${filtered.length} รายการ (${deptLabel})`;
    $('tablePageInfo').textContent = `แสดงทั้งหมด ${filtered.length} รายการ`;

    const pill = $('activeFilterPill');
    if (state.statusFilter !== 'all' && FILTER_LABELS[state.statusFilter]) {
      pill.textContent = FILTER_LABELS[state.statusFilter] + '  ✕';
      pill.classList.remove('hidden');
    } else {
      pill.classList.add('hidden');
    }

    const tbody = $('jobsTbody');
    if (filtered.length === 0) {
      tbody.innerHTML = '';
      $('emptyState').classList.remove('hidden');
      return;
    }
    $('emptyState').classList.add('hidden');

    // Compact single-row (10 columns): no รุ่นรถ / เลข สร. / เลขที่เคลม / ส่วนงาน; ผู้บันทึกแสดงเฉพาะชื่อต้น
    tbody.innerHTML = filtered.map((j) => {
      const age = getAgeDays(j.eclaimDateISO);
      const overdue = isJobOverdue(j);
      const ageBadge = j.status === STATUS_PENDING
        ? `<span class="badge ${overdue ? 'badge-overdue' : 'badge-ok'}">${age} วัน</span>`
        : `<span class="muted small">-</span>`;
      const creatorFirst = String(j.createdByName || '-').trim().split(/\s+/)[0] || '-';

      return `<tr class="job-row ${overdue ? 'row-overdue' : ''}" data-job-id="${esc(j.jobId)}">
        <td>${esc(formatThaiDateDisplay(j.eclaimDateISO, j.eclaimDateRaw))}</td>
        <td>${ageBadge}</td>
        <td><span class="eclaim-link">${esc(j.eclaimNo)}</span></td>
        <td>${esc(j.reportNo)}</td>
        <td>${esc(j.plate)}</td>
        <td>${esc(j.brand)}</td>
        <td class="cell-garage-trunc" title="${esc(j.garage)}">${esc(j.garage)}</td>
        <td>${esc(j.claimStatus)}</td>
        <td title="${esc(j.createdByName || '')}">${esc(creatorFirst)}</td>
        <td>${makeStatusBadge(j)}</td>
      </tr>`;
    }).join('');
  }

  function toggleStripJobInfo(job) {
    const show = !!job;
    $('stripJobEclaim').classList.toggle('hidden', !show);
    $('stripJobPlate').classList.toggle('hidden', !show);
    $('stripJobClaim').classList.toggle('hidden', !show);
    if (job) {
      $('stripEclaimVal').textContent = job.eclaimNo || '-';
      $('stripPlateVal').textContent = job.plate || '-';
      $('stripClaimVal').textContent = job.claimNo || '-';
    }
  }

  function renderComments(jobId) {
    const list = state.comments
      .filter((c) => c.jobId === jobId)
      .sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp));
    const tbody = $('commentsTbody');
    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="3" class="ec-comment-empty">ยังไม่มีความคิดเห็น</td></tr>';
      return;
    }
    tbody.innerHTML = list.map((c) => `<tr>
      <td>${esc(c.timestampDisplay || formatThaiDateDisplay(c.timestamp, ''))}</td>
      <td>${esc(c.authorName || '-')}</td>
      <td>${esc(c.message || '')}</td>
    </tr>`).join('');
  }

  // ---------------- Full-Page Detail / Edit View ----------------
  function openDetailView(job) {
    state.activeDetailJob = job;
    const owner = isCreator(job);
    const statusAllowed = canChangeStatus(job);

    toggleStripJobInfo(job);

    // Classic e-Claim summary header values
    $('sumEclaim').textContent = job.eclaimNo || '-';
    $('sumClaim').textContent = job.claimNo || '-';
    $('sumReport').textContent = job.reportNo || '-';
    $('sumDate').textContent = formatThaiDateDisplay(job.eclaimDateISO, job.eclaimDateRaw);
    $('sumPlate').textContent = job.plate || '-';
    $('sumVehicle').textContent = [job.brand, job.model].filter(Boolean).join(' ') || '-';
    $('sumCreator').textContent = job.createdByName || '-';
    $('sumGarage').textContent = job.garage || '-';
    const ch = formatSendChannel(job);
    $('sumDocNo').textContent = job.docNo ? `${job.docNo}${ch ? ' (' + ch + ')' : ''}` : '-';

    $('detailStatusBadge').outerHTML = makeStatusBadge(job).replace('<span ', '<span id="detailStatusBadge" ');
    $('detailDocBtn').textContent = job.docNo ? `ออก/พิมพ์หนังสือ (${job.docNo})` : 'ออกหนังสือให้ความยินยอม';
    $('detailEditHint').textContent = owner ? 'แก้ไขได้' : 'ดูอย่างเดียว';

    // Compact bottom status buttons
    document.querySelectorAll('#detailStatusButtons .ec-status-btn').forEach((btn) => {
      const st = btn.dataset.setStatus;
      btn.disabled = !statusAllowed;
      btn.classList.remove('active-pending', 'active-garage', 'active-sent');
      if (st === job.status) {
        if (st === STATUS_PENDING) btn.classList.add('active-pending');
        else if (st === STATUS_GARAGE_DONE) btn.classList.add('active-garage');
        else btn.classList.add('active-sent');
      }
    });

    $('editJobId').value = job.jobId;
    $('editEclaimDateRaw').value = job.eclaimDateRaw || formatThaiDateDisplay(job.eclaimDateISO, '');
    $('editEclaimNo').value = job.eclaimNo || '';
    $('editClaimNo').value = job.claimNo || '';
    $('editReportNo').value = job.reportNo || '';
    $('editPlate').value = job.plate || '';
    $('editBrand').value = job.brand || '';
    $('editModel').value = job.model || '';
    $('editClaimStatus').value = job.claimStatus || '';
    $('editGarage').value = job.garage || '';
    $('editNote').value = job.note || '';

    ['editEclaimDateRaw', 'editEclaimNo', 'editClaimNo', 'editReportNo', 'editPlate', 'editBrand', 'editModel', 'editClaimStatus', 'editGarage', 'editNote']
      .forEach((id) => { $(id).disabled = !owner; });
    $('detailSaveBtn').classList.toggle('hidden', !owner);
    $('detailDeleteBtn').classList.toggle('hidden', !owner);

    renderComments(job.jobId);
    state.detailDirty = false;

    $('dashboardView').classList.add('hidden');
    $('docView').classList.add('hidden');
    $('detailView').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeDetailView() {
    state.activeDetailJob = null;
    state.detailDirty = false;
    toggleStripJobInfo(null);
    $('detailView').classList.add('hidden');
    $('docView').classList.add('hidden');
    $('dashboardView').classList.remove('hidden');
    renderDashboard();
  }

  function readDetailPatch() {
    const rawDate = $('editEclaimDateRaw').value.trim();
    return {
      eclaimDateRaw: rawDate,
      eclaimDateISO: parseThaiDateToISO(rawDate),
      eclaimNo: $('editEclaimNo').value.trim(),
      claimNo: $('editClaimNo').value.trim(),
      reportNo: $('editReportNo').value.trim(),
      plate: $('editPlate').value.trim(),
      brand: $('editBrand').value.trim(),
      model: $('editModel').value.trim(),
      garage: $('editGarage').value.trim(),
      claimStatus: $('editClaimStatus').value.trim(),
      note: $('editNote').value.trim()
    };
  }

  async function saveDetailChanges(silentIfClean) {
    const job = state.activeDetailJob;
    if (!job || !isCreator(job)) return true;
    if (silentIfClean && !state.detailDirty) return true;
    const res = await apiCall({ action: 'updateJob', jobId: job.jobId, patch: readDetailPatch(), actor: state.currentUser });
    if (!res.ok) { showToast(res.error, 'err'); return false; }
    state.detailDirty = false;
    const idx = state.jobs.findIndex((x) => x.jobId === job.jobId);
    if (idx !== -1 && res.job) state.jobs[idx] = res.job;
    state.activeDetailJob = res.job || job;
    return true;
  }

  async function confirmLeaveIfDirty() {
    if (!state.detailDirty || $('detailView').classList.contains('hidden')) return true;
    return await confirmDialog({
      title: 'มีการแก้ไขที่ยังไม่ได้บันทึก',
      message: 'ข้อมูลรายการงานมีการแก้ไขแต่ยังไม่ได้กดบันทึก ต้องการออกจากหน้านี้โดยไม่บันทึกหรือไม่?',
      okText: 'ออกโดยไม่บันทึก',
      variant: 'danger'
    });
  }

  // ---------------- Paste Preview ----------------
  function runParsePreview() {
    const raw = $('pasteInput').value;
    const rows = parseEclaimPaste(raw);
    state.parsedPreview = rows;

    const validCount = rows.filter((r) => !r.isDuplicate && !r.isInvalid).length;
    const dupCount = rows.filter((r) => r.isDuplicate).length;
    $('parseSummary').textContent = `พบ ${rows.length} แถว • พร้อมบันทึก ${validCount} แถว${dupCount ? ` • ซ้ำข้าม ${dupCount} แถว` : ''}`;
    $('savePastedBtn').disabled = validCount === 0;

    if (rows.length === 0) {
      $('previewWrap').classList.add('hidden');
      return;
    }
    $('previewWrap').classList.remove('hidden');
    $('previewTbody').innerHTML = rows.map((r) => {
      const st = r.isInvalid
        ? '<span class="badge badge-dup">ข้อมูลไม่ครบ</span>'
        : r.isDuplicate
          ? '<span class="badge badge-dup">ซ้ำ</span>'
          : '<span class="badge badge-sent">พร้อมบันทึก</span>';
      return `<tr class="${(r.isDuplicate || r.isInvalid) ? 'row-dup' : ''}">
        <td>${st}</td>
        <td>${esc(formatThaiDateDisplay(r.eclaimDateISO, r.eclaimDateRaw))}</td>
        <td>${esc(r.eclaimNo)}</td>
        <td>${esc(r.reportNo)}</td>
        <td>${esc(r.plate)}</td>
        <td>${esc(r.brand)}</td>
        <td class="cell-garage-trunc" title="${esc(r.garage)}">${esc(r.garage)}</td>
        <td>${esc(r.claimStatus)}</td>
      </tr>`;
    }).join('');
  }

  // ---------------- Consent Letter Form (No preview, No policy, Dummy option, 1-page A4 print) ----------------
  function syncPolicyRequired() {
    const isInsured = $('docRole').value === 'insured';
    $('docPolicyReq').classList.toggle('hidden', !isInsured);
    $('docPolicyOpt').classList.toggle('hidden', isInsured);
    $('docPolicyNo').required = isInsured;
    $('docPolicyNo').placeholder = isInsured ? 'กรุณาระบุเลขกรมธรรม์' : 'เว้นว่างได้';
  }

  function openDocView(job) {
    state.activeDocJob = job;
    $('docFormError').classList.add('hidden');
    toggleStripJobInfo(job);

    $('docInfoPlate').textContent = job.plate || '-';
    $('docInfoClaim').textContent = job.claimNo || '-';
    $('docInfoReport').textContent = job.reportNo || '-';
    $('docInfoGarage').textContent = job.garage || '-';

    let prev = {};
    if (job.docPayload) {
      try { prev = JSON.parse(job.docPayload); } catch (_) {}
    }

    $('docDateInput').value = job.docDateISO || prev.docDateISO || toLocalISODate(new Date());
    $('docCustomerName').value = prev.customerName || job.docCustomerName || '';
    $('docPhone').value = prev.phone || job.docPhone || '';
    $('docRole').value = prev.role || job.docRole || '';
    $('docRelation').value = prev.relation || job.docRelation || '';
    $('docVehicleType').value = prev.vehicleType || job.docVehicleType || '';
    $('docEstDays').value = prev.estDays || job.docEstDays || '';
    $('docPolicyNo').value = prev.policyNo || job.docPolicyNo || '';
    $('docDamageEvidenceNo').value = prev.damageEvidenceNo || job.docDamageEvidenceNo || '';
    $('docSendChannel').value = job.sendChannel || prev.sendChannel || '';
    $('docSendChannelDetail').value = job.sendChannelDetail || prev.sendChannelDetail || '';
    syncChannelDetailInput('docSendChannel', 'docSendChannelDetail', 'docSendChannelDetailReq');
    syncPolicyRequired();
    $('docR1').checked = !!prev.r1;
    $('docR2').checked = !!prev.r2;
    $('docR3').checked = !!prev.r3;
    $('docROther').value = prev.rOther || '';

    const banner = $('docExistingBanner');
    if (job.docNo) {
      banner.textContent = `เลข สร. เดิม: ${job.docNo} (${job.docDate || '-'})`;
      banner.classList.remove('hidden');
      $('printDocBtn').textContent = `พิมพ์เอกสารซ้ำ (${job.docNo})`;
      $('docOpenEmailBtn').classList.remove('hidden');
    } else if (job.docPayload || job.docCustomerName) {
      banner.textContent = 'โหลดฉบับร่าง (Draft) ที่บันทึกไว้แล้ว';
      banner.classList.remove('hidden');
      $('printDocBtn').textContent = 'พิมพ์เอกสาร / PDF';
      $('docOpenEmailBtn').classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
      $('printDocBtn').textContent = 'พิมพ์เอกสาร / PDF';
      $('docOpenEmailBtn').classList.add('hidden');
    }

    $('dashboardView').classList.add('hidden');
    $('detailView').classList.add('hidden');
    $('docView').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeDocView() {
    $('docView').classList.add('hidden');
    if (state.activeDetailJob) {
      const latest = state.jobs.find((x) => x.jobId === state.activeDetailJob.jobId) || state.activeDetailJob;
      openDetailView(latest);
    } else {
      $('dashboardView').classList.remove('hidden');
      toggleStripJobInfo(null);
      renderDashboard();
    }
  }

  function readDocFormData() {
    return {
      docDateISO: $('docDateInput').value,
      customerName: $('docCustomerName').value.trim(),
      phone: $('docPhone').value.trim(),
      role: $('docRole').value,
      relation: $('docRelation').value,
      vehicleType: $('docVehicleType').value,
      estDays: $('docEstDays').value.trim(),
      policyNo: $('docPolicyNo').value.trim(),
      damageEvidenceNo: $('docDamageEvidenceNo').value.trim(),
      sendChannel: $('docSendChannel').value,
      sendChannelDetail: $('docSendChannelDetail').value.trim(),
      r1: $('docR1').checked,
      r2: $('docR2').checked,
      r3: $('docR3').checked,
      rOther: $('docROther').value.trim()
    };
  }

  function syncChannelDetailInput(selId, inpId, reqId) {
    const isOther = $(selId).value === 'อื่นๆ';
    $(inpId).disabled = !isOther;
    $(reqId).classList.toggle('hidden', !isOther);
    if (!isOther) $(inpId).value = '';
  }

  function preloadPrintAssets() {
    [SIG_CHAYAPHON_SRC, 'assets/indara_logo.png'].forEach((u) => {
      const img = new Image();
      img.src = u;
      if (typeof img.decode === 'function') img.decode().catch(() => {});
    });
  }

  function waitForPrintImages(root) {
    const imgs = root ? Array.from(root.querySelectorAll('img')) : [];
    if (imgs.length === 0) return Promise.resolve();
    const checks = imgs.map((el) => {
      const u = el.currentSrc || el.getAttribute('src') || '';
      if (!u) return Promise.resolve();
      return new Promise((resolve) => {
        const done = () => resolve();
        const probe = new Image();
        const finalize = () => {
          if (typeof probe.decode === 'function') {
            probe.decode().then(done, done);
          } else {
            done();
          }
        };
        probe.onload = finalize;
        probe.onerror = done;
        probe.src = u;
        if (probe.complete) finalize();
      });
    });
    const timeout = new Promise((resolve) => setTimeout(resolve, 1500));
    return Promise.race([Promise.all(checks), timeout]);
  }

  function renderPrintLetterHTML(job, docNo, docDate, data) {
    const chk = (on) => `<span class="ps-box${on ? ' ps-checked' : ''}">${on ? '✓' : ''}</span>`;
    const val = (t) => (t && String(t).trim()) ? `<span class="ps-val">${esc(t)}</span>` : '';
    // หากกรอก Dummy หลักฐานความเสียหายฯ -> เว้นเลขรับแจ้งว่าง และลงเลข Dummy ในบรรทัดหลักฐานความเสียหายฯ
    // กรณีปกติ -> ลงเฉพาะเลขรับแจ้ง (ไม่นำเลขเคลมมาใส่ในบรรทัดหลักฐานความเสียหายฯ)
    const useDummy = !!(data.damageEvidenceNo && data.damageEvidenceNo.trim());
    const reportDisplay = useDummy ? '' : (job.reportNo || '');
    const evidenceDisplay = useDummy ? data.damageEvidenceNo.trim() : '';

    return `
      <img src="assets/indara_logo.png" alt="INDARA" class="ps-logo" />
      <div class="ps-title">หนังสือให้ความยินยอมและรับทราบระยะเวลาการซ่อมทรัพย์สิน</div>
      <div class="ps-docmeta">
        <span><strong>เลข สร.</strong> &nbsp;${val(docNo)}</span>
        <span><strong>วันที่</strong> &nbsp;${val(docDate)}</span>
      </div>

      <div class="ps-row indent">
        <span>ข้าพเจ้า</span><span class="ps-dots">${val(data.customerName)}</span>
        <span>เบอร์โทรศัพท์มือถือ</span><span class="ps-dots" style="max-width:170px;">${val(data.phone)}</span>
      </div>

      <div class="ps-cols-3">
        <span>ในฐานะเป็น</span>
        <span class="ps-cb">${chk(data.role === 'insured')} ผู้เอาประกันภัย</span>
        <span class="ps-cb">${chk(data.role === 'thirdparty')} คู่กรณีของรถประกันภัย</span>
        <span class="ps-cb">${chk(data.role === 'owner')} เจ้าของ/ผู้ครอบครองทรัพย์สิน</span>
      </div>

      <div class="ps-cols-3">
        <span>ความสัมพันธ์</span>
        <span class="ps-cb">${chk(data.relation === 'owner')} เจ้าของรถ</span>
        <span class="ps-cb">${chk(data.relation === 'driver')} ผู้ขับขี่</span>
        <span class="ps-cb">${chk(data.relation === 'proxy')} ผู้รับมอบอำนาจ/ผู้นำรถเข้าซ่อม</span>
      </div>

      <div class="ps-row">
        <span style="min-width:105px;">ประเภททรัพย์สิน</span>
        <span class="ps-cb" style="min-width:145px;">${chk(data.vehicleType === 'car')} รถยนต์</span>
        <span class="ps-cb" style="min-width:150px;">${chk(data.vehicleType === 'moto')} รถจักรยานยนต์</span>
        <span>หมายเลขทะเบียน</span><span class="ps-dots">${val(job.plate)}</span>
      </div>

      <div class="ps-row">
        <span style="min-width:105px;"></span>
        <span class="ps-cb">${chk(data.vehicleType === 'other')} อื่นๆ</span><span class="ps-dots"></span>
      </div>

      <div class="ps-row">
        <span>ตามกรมธรรม์เลขที่</span><span class="ps-dots">${val(data.policyNo)}</span>
        <span>เลขรับแจ้ง หรือ เคลมเลขที่</span><span class="ps-dots">${val(reportDisplay)}</span>
      </div>

      <div class="ps-row">
        <span>หรือหลักฐานความเสียหายที่บริษัท อินทรประกันภัย จำกัด (มหาชน) (“บริษัท”) ออกให้เลขที่</span>
        <span class="ps-dots">${val(evidenceDisplay)}</span>
      </div>

      <div class="ps-para">ข้าพเจ้าตกลงและรับทราบว่าบริษัทจะชดใช้ค่าสินไหมทดแทนต่อความเสียหายแก่ทรัพย์สินของข้าพเจ้าโดยวิธีการ คือ</div>
      <div class="ps-row">
        <span class="ps-cb">${chk(true)} จัดซ่อม โดยผู้รับจ้างซ่อม/อู่ซ่อมชื่อ</span>
        <span class="ps-dots left">${val(job.garage)}</span>
      </div>
      <div class="ps-row">
        <span class="ps-cb" style="margin-right:18px;">${chk(false)} การสร้างให้ใหม่</span>
        <span class="ps-cb" style="margin-right:18px;">${chk(false)} การจัดหาทรัพย์สินมาทดแทน</span>
        <span class="ps-cb">${chk(false)} อื่นๆ (โปรดระบุ)</span><span class="ps-dots"></span>
      </div>

      <div class="ps-para">บริษัทได้แจ้งให้ข้าพเจ้าทราบว่าการชดใช้ค่าสินไหมทดแทนตามความเสียหายแก่ทรัพย์สินของข้าพเจ้าโดยวิธีการข้างต้น (รวมถึงกรณีการจัดส่งอะไหล่หรืออุปกรณ์ให้แก่ผู้รับจ้างซ่อม) <strong>ไม่สามารถดำเนินการให้แล้วเสร็จได้ภายใน 15 วัน</strong> เนื่องจากเหตุอันสมควร ดังนี้</div>

      <div class="ps-reasons-list">
        <span class="ps-cb">${chk(data.r1)} รอการจัดหา/จัดส่งอะไหล่ (ในประเทศ/นำเข้า)</span>
        <span class="ps-cb">${chk(data.r2)} สภาพความเสียหายหนัก/ซ่อมโครงสร้าง</span>
        <div class="ps-row" style="margin:0;"><span class="ps-cb">${chk(data.r3)} อื่นๆ</span><span class="ps-dots left">${val(data.rOther)}</span></div>
      </div>

      <div class="ps-para">โดยต้องใช้ระยะเวลาประมาณการจัดซ่อมเบื้องต้น <span class="ps-inline-blank">${val(data.estDays)}</span> วันทำการ นับแต่วันที่การตกลงเป็นที่ยุติและบริษัทได้รับเอกสารครบถ้วน (หรือนับแต่วันที่ผู้รับจ้างซ่อมได้รับมอบทรัพย์สินและคำสั่งซ่อมจากบริษัท แล้วแต่กรณี) ทั้งนี้ ระยะเวลาดังกล่าวอาจเปลี่ยนแปลงได้ตามสภาพความเสียหายจริงหรือการจัดหาอะไหล่ โดยบริษัทหรือผู้รับจ้างซ่อมจะแจ้งให้ข้าพเจ้าทราบต่อไป</div>
      <div class="ps-para">ข้าพเจ้าตกลงให้ความยินยอมเป็นลายลักษณ์อักษรและรับทราบระยะเวลาการซ่อมทรัพย์สินของข้าพเจ้าตามรายละเอียดข้างต้น จึงลงลายมือชื่อไว้เป็นหลักฐาน</div>

      <div class="ps-sig-grid">
        <div class="ps-sig-box">
          <div class="ps-sig-img-wrap"></div>
          <div>ลงชื่อ ....................................................</div>
          <div>( ${val(data.customerName)} )</div>
          <div><strong>ผู้ให้ความยินยอม (ลูกค้า/ผู้นำรถเข้าซ่อม)</strong></div>
          <div>วันที่ ............................................</div>
        </div>
        <div class="ps-sig-box">
          <div class="ps-sig-img-wrap"><img src="${SIG_CHAYAPHON_SRC}" alt="ลายเซ็นคุณชยพล" class="ps-sig-img" /></div>
          <div>ลงชื่อ ....................................................</div>
          <div>( นายชยพล หมื่นแก้ว )</div>
          <div><strong>เจ้าหน้าที่บริษัท</strong></div>
          <div>วันที่ &nbsp;${val(docDate)}</div>
        </div>
      </div>
    `;
  }

  // ---------------- Customer Email Template Builder (#8) ----------------
  function openEmailModal(job) {
    let payload = {};
    if (job.docPayload) {
      try { payload = JSON.parse(job.docPayload); } catch (_) {}
    }
    const custName = payload.customerName || '[ชื่อลูกค้า]';
    const refLabel = payload.damageEvidenceNo
      ? `เลขที่หลักฐานความเสียหาย: ${payload.damageEvidenceNo}`
      : (job.reportNo ? `เลขที่รับแจ้ง: ${job.reportNo}` : `เลขที่เคลม: ${job.claimNo}`);
    const docRef = job.docNo ? `เลขที่เอกสาร: ${job.docNo}\n` : '';

    const reasons = [];
    if (payload.r1) reasons.push('รอการจัดหา/จัดส่งอะไหล่ (ในประเทศ/นำเข้า)');
    if (payload.r2) reasons.push('สภาพความเสียหายหนัก/ซ่อมโครงสร้าง');
    if (payload.r3 && payload.rOther) reasons.push(payload.rOther);
    const reasonText = reasons.length > 0 ? reasons.join(', ') : '[ระบุเหตุผล]';
    const estText = payload.estDays ? `${payload.estDays} วันทำการ` : '[ระบุจำนวนวัน] วันทำการ';

    const actor = state.currentUser || {};
    const phone = getUserPhone(actor);

    const subject = `แจ้งระยะเวลาการจัดซ่อมและขอความยินยอม ทะเบียน ${job.plate || '-'}${job.docNo ? ' (' + job.docNo + ')' : ''}`;
    const body =
`เรียน คุณ${custName}

บริษัท อินทรประกันภัย จำกัด (มหาชน) ขอแจ้งรายละเอียดการจัดซ่อมทรัพย์สินของท่าน ดังนี้
${docRef}ทะเบียนรถ: ${job.plate || '-'}
${refLabel}
สถานที่จัดซ่อม: ${job.garage || '-'}

เนื่องจากการจัดซ่อมดังกล่าวไม่สามารถดำเนินการให้แล้วเสร็จได้ภายใน 15 วัน เนื่องจาก ${reasonText} โดยใช้ระยะเวลาประมาณการเบื้องต้น ${estText} (ระยะเวลาอาจเปลี่ยนแปลงได้ตามสภาพความเสียหายจริงหรือการจัดหาอะไหล่ ซึ่งบริษัทฯ จะแจ้งให้ท่านทราบต่อไป)

ทั้งนี้ บริษัทฯ ได้แนบหนังสือให้ความยินยอมและรับทราบระยะเวลาการซ่อมทรัพย์สินมาพร้อมนี้ รบกวนท่านพิจารณาลงลายมือชื่อและส่งกลับทางอีเมลนี้ หรือตอบกลับ (Reply) อีเมลเพื่อยืนยันการรับทราบด้วยครับ

หากติดปัญหาหรือมีข้อสงสัย โปรดติดต่อ คุณ${actor.name || '-'} โทร. ${phone}

ขอแสดงความนับถือ
บริษัท อินทรประกันภัย จำกัด (มหาชน)`;

    $('emailSubjectInput').value = subject;
    $('emailBodyInput').value = body;
    openModal('emailModal');
  }

  // ---------------- Init & Events ----------------
  async function loadInitData() {
    const res = await apiCall({ action: 'getInitData' });
    if (!res.ok) {
      showToast(res.error || 'โหลดข้อมูลไม่สำเร็จ', 'err');
      return;
    }
    state.users = res.users || [];
    state.departments = res.departments || [];
    state.jobs = res.jobs || [];
    state.comments = res.comments || [];
    populateLoginDropdowns();
    if (state.currentUser) {
      $('deptFilter').value = state.selectedDept;
      renderDashboard();
      if (state.activeDetailJob && !$('detailView').classList.contains('hidden')) {
        const refreshed = state.jobs.find((x) => x.jobId === state.activeDetailJob.jobId);
        if (refreshed) openDetailView(refreshed);
        else closeDetailView();
      }
    }
  }

  function applySearchFields() {
    state.filters = {
      eclaimNo: $('sEclaimNo').value.trim().toLowerCase(),
      claimNo: $('sClaimNo').value.trim().toLowerCase(),
      reportNo: $('sReportNo').value.trim().toLowerCase(),
      plate: $('sPlate').value.trim().toLowerCase(),
      garage: $('sGarage').value.trim().toLowerCase()
    };
    state.selectedDept = $('deptFilter').value;
    renderDashboard();
  }

  function bindEvents() {
    $('loginDept').addEventListener('change', (e) => populateLoginNames(e.target.value));
    $('loginName').addEventListener('change', updateFirstLoginHint);

    // Show/hide password toggle
    $('togglePassBtn').addEventListener('click', () => {
      const inp = $('loginPassword');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });

    $('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      $('loginError').classList.add('hidden');
      const department = $('loginDept').value;
      const name = $('loginName').value;
      const password = $('loginPassword').value;
      if (!department || !name) return;

      $('loginBtn').disabled = true;
      try {
        const res = await apiCall({ action: 'login', department, name, password });
        if (!res.ok) {
          $('loginError').textContent = res.error;
          $('loginError').classList.remove('hidden');
          return;
        }
        if (res.needSetPassword) {
          state.pendingFirstLoginUser = res.user;
          const deptTxt = res.user.department ? ` (${res.user.department})` : '';
          $('setPassUserText').textContent = `${res.user.name}${deptTxt}`;
          $('newPass1').value = '';
          $('newPass2').value = '';
          $('setPassError').classList.add('hidden');
          openModal('setPassModal');
          return;
        }
        enterApp(res.user);
      } finally {
        $('loginBtn').disabled = false;
      }
    });

    $('setPassForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const p1 = $('newPass1').value.trim();
      const p2 = $('newPass2').value.trim();
      if (p1.length < 4) {
        $('setPassError').textContent = 'รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร';
        $('setPassError').classList.remove('hidden');
        return;
      }
      if (p1 !== p2) {
        $('setPassError').textContent = 'รหัสผ่านทั้งสองช่องไม่ตรงกัน';
        $('setPassError').classList.remove('hidden');
        return;
      }
      const u = state.pendingFirstLoginUser;
      const deptKey = u.department ? u.department : '__NONE__';
      const res = await apiCall({ action: 'setFirstPassword', department: deptKey, name: u.name, newPassword: p1 });
      if (!res.ok) {
        $('setPassError').textContent = res.error;
        $('setPassError').classList.remove('hidden');
        return;
      }
      closeModal('setPassModal');
      showToast('ตั้งรหัสผ่านเรียบร้อยแล้ว', 'ok');
      await loadInitData();
      enterApp(res.user);
    });

    $('forgotPassBtn').addEventListener('click', async () => {
      const department = $('loginDept').value;
      const name = $('loginName').value;
      if (!department || !name) {
        showToast('กรุณาเลือกส่วนงานและชื่อ-สกุลก่อน', 'err');
        return;
      }
      const res = await apiCall({ action: 'resetPassword', department, name });
      if (!res.ok) { showToast(res.error, 'err'); return; }
      if (!IS_LIVE && res.demoPassword) {
        showToast(`รหัสผ่านเดิมคือ "${res.demoPassword}" (ระบบจริงจะส่งไปที่ ${res.sentTo})`, 'ok');
      } else {
        showToast(`ส่งรหัสผ่านเดิมไปยัง ${res.sentTo} แล้ว`, 'ok');
      }
    });

    $('logoutBtn').addEventListener('click', async () => {
      if (!(await confirmLeaveIfDirty())) return;
      logout();
    });
    $('navHomeBtn').addEventListener('click', async () => {
      if (!(await confirmLeaveIfDirty())) return;
      if (state.activeDetailJob) closeDetailView();
      else renderDashboard();
    });
    $('navRefreshBtn').addEventListener('click', async () => {
      if (!(await confirmLeaveIfDirty())) return;
      await loadInitData();
      showToast('อัปเดตข้อมูลล่าสุดแล้ว', 'ok');
    });
    $('navPasteBtn').addEventListener('click', () => $('openPasteFab').click());
    $('navClearBtn').addEventListener('click', () => $('clearSearchBtn').click());
    $('sortOldestFirst').addEventListener('change', (e) => {
      state.sortOldestFirst = e.target.checked;
      renderDashboard();
    });

    // Search
    $('searchForm').addEventListener('submit', (e) => { e.preventDefault(); applySearchFields(); });
    $('deptFilter').addEventListener('change', applySearchFields);
    ['sEclaimNo', 'sClaimNo', 'sReportNo', 'sPlate', 'sGarage'].forEach((id) => {
      $(id).addEventListener('input', applySearchFields);
    });
    $('clearSearchBtn').addEventListener('click', () => {
      ['sEclaimNo', 'sClaimNo', 'sReportNo', 'sPlate', 'sGarage'].forEach((id) => { $(id).value = ''; });
      state.statusFilter = 'all';
      state.filters = { eclaimNo: '', claimNo: '', reportNo: '', plate: '', garage: '' };
      renderDashboard();
    });

    // INBOX / OUTBOX filters
    document.querySelectorAll('.box-row').forEach((row) => {
      row.addEventListener('click', () => {
        const target = row.dataset.statusFilter;
        state.statusFilter = state.statusFilter === target ? 'all' : target;
        renderDashboard();
      });
    });
    $('activeFilterPill').addEventListener('click', () => {
      state.statusFilter = 'all';
      renderDashboard();
    });

    // Click table row -> open FULL-PAGE Detail View
    $('jobsTbody').addEventListener('click', (e) => {
      const tr = e.target.closest('tr.job-row');
      if (!tr) return;
      const job = state.jobs.find((j) => j.jobId === tr.dataset.jobId);
      if (job) openDetailView(job);
    });

    // Track dirty edits inside #detailEditForm
    ['editEclaimDateRaw', 'editEclaimNo', 'editClaimNo', 'editReportNo', 'editPlate', 'editBrand', 'editModel', 'editClaimStatus', 'editGarage', 'editNote']
      .forEach((id) => {
        $(id).addEventListener('input', () => {
          if (state.activeDetailJob && isCreator(state.activeDetailJob)) state.detailDirty = true;
        });
      });

    // Detail View controls
    $('backToHomeBtn').addEventListener('click', async () => {
      if (!(await confirmLeaveIfDirty())) return;
      closeDetailView();
    });
    $('detailDocBtn').addEventListener('click', async () => {
      if (!(await confirmLeaveIfDirty())) return;
      if (state.activeDetailJob) openDocView(state.activeDetailJob);
    });
    $('docBackBtn').addEventListener('click', closeDocView);
    $('docCancelBtn').addEventListener('click', closeDocView);
    $('detailSaveBtn').addEventListener('click', () => {
      $('detailEditForm').requestSubmit();
    });
    $('detailEmailBtn').addEventListener('click', () => {
      if (state.activeDetailJob) openEmailModal(state.activeDetailJob);
    });
    $('docOpenEmailBtn').addEventListener('click', () => {
      if (state.activeDocJob) openEmailModal(state.activeDocJob);
    });

    // Comments multiline toggle & submit
    $('commentMultiline').addEventListener('change', (e) => {
      const multi = e.target.checked;
      const singleInp = $('commentInputSingle');
      const multiInp = $('commentInputMulti');
      if (multi) {
        multiInp.value = singleInp.value;
        singleInp.classList.add('hidden');
        multiInp.classList.remove('hidden');
        multiInp.focus();
      } else {
        singleInp.value = multiInp.value.replace(/\n+/g, ' ');
        multiInp.classList.add('hidden');
        singleInp.classList.remove('hidden');
        singleInp.focus();
      }
    });

    $('commentForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const job = state.activeDetailJob;
      if (!job) return;
      const multi = $('commentMultiline').checked;
      const inp = multi ? $('commentInputMulti') : $('commentInputSingle');
      const msg = inp.value.trim();
      if (!msg) { showToast('กรุณากรอกข้อความความคิดเห็น', 'err'); return; }

      // เตือนหากมีการแก้ไขข้อมูลรายการงานค้างไว้ก่อนกดบันทึกคอมเมนต์
      if (state.detailDirty && isCreator(job)) {
        const saveToo = await confirmDialog({
          title: 'มีการแก้ไขที่ยังไม่ได้บันทึก',
          message: 'คุณแก้ไขข้อมูลรายการงานไว้แต่ยังไม่ได้กดบันทึก ต้องการบันทึกการแก้ไขข้อมูลงานไปพร้อมกับความคิดเห็นเลยหรือไม่?',
          okText: 'บันทึกทั้งหมด',
          variant: 'primary'
        });
        if (!saveToo) return;
        const okSave = await saveDetailChanges(true);
        if (!okSave) return;
      }

      $('commentSaveBtn').disabled = true;
      try {
        const res = await apiCall({
          action: 'addComment',
          jobId: job.jobId,
          eclaimNo: job.eclaimNo,
          message: msg,
          actor: state.currentUser
        });
        if (!res.ok) { showToast(res.error, 'err'); return; }
        state.comments.push(res.comment);
        inp.value = '';
        renderComments(job.jobId);
        showToast('บันทึกความคิดเห็นแล้ว', 'ok');
      } finally {
        $('commentSaveBtn').disabled = false;
      }
    });

    // Save Draft (without issuing docNo or changing status)
    $('docSaveDraftBtn').addEventListener('click', async () => {
      const job = state.activeDocJob;
      if (!job) return;
      const data = readDocFormData();
      $('docSaveDraftBtn').disabled = true;
      try {
        const res = await apiCall({
          action: 'saveDocDraft',
          jobId: job.jobId,
          docDateISO: data.docDateISO,
          docPayload: data,
          actor: state.currentUser
        });
        if (!res.ok) { showToast(res.error || 'บันทึกร่างไม่สำเร็จ', 'err'); return; }
        const idx = state.jobs.findIndex((x) => x.jobId === job.jobId);
        if (idx !== -1 && res.job) state.jobs[idx] = res.job;
        state.activeDocJob = res.job || job;
        if (state.activeDetailJob && state.activeDetailJob.jobId === job.jobId) {
          state.activeDetailJob = state.activeDocJob;
        }
        $('docExistingBanner').textContent = state.activeDocJob.docNo
          ? `บันทึกการแก้ไขแล้ว (${state.activeDocJob.docNo})`
          : 'บันทึกร่าง (Draft) เรียบร้อยแล้ว';
        $('docExistingBanner').classList.remove('hidden');
        $('docOpenEmailBtn').classList.remove('hidden');
        showToast('บันทึกร่าง (Draft) เรียบร้อยแล้ว', 'ok');
      } finally {
        $('docSaveDraftBtn').disabled = false;
      }
    });

    // Channel & Role toggles
    $('docSendChannel').addEventListener('change', () => syncChannelDetailInput('docSendChannel', 'docSendChannelDetail', 'docSendChannelDetailReq'));
    $('scChannel').addEventListener('change', () => syncChannelDetailInput('scChannel', 'scDetail', 'scDetailReq'));
    $('docRole').addEventListener('change', syncPolicyRequired);

    // Compact bottom status buttons (auto-save; prompt sendChannel modal when choosing ส่งเอกสารให้ลูกค้าแล้ว)
    document.querySelectorAll('#detailStatusButtons .ec-status-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const job = state.activeDetailJob;
        if (!job) return;
        const newStatus = btn.dataset.setStatus;
        if (newStatus === job.status) return;
        if (newStatus === STATUS_SENT_CUSTOMER) {
          $('scChannel').value = job.sendChannel || '';
          $('scDetail').value = job.sendChannelDetail || '';
          syncChannelDetailInput('scChannel', 'scDetail', 'scDetailReq');
          $('scError').classList.add('hidden');
          openModal('sendChannelModal');
          return;
        }
        const res = await apiCall({ action: 'updateStatus', jobId: job.jobId, status: newStatus, actor: state.currentUser });
        if (!res.ok) { showToast(res.error, 'err'); return; }
        showToast(`บันทึกสถานะ "${newStatus}" แล้ว`, 'ok');
        await loadInitData();
      });
    });

    // Save status with send channel
    $('sendChannelForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      $('scError').classList.add('hidden');
      const job = state.activeDetailJob;
      if (!job) return;
      const sendChannel = $('scChannel').value;
      const sendChannelDetail = $('scDetail').value.trim();
      if (!sendChannel) {
        $('scError').textContent = 'กรุณาเลือกช่องทางส่งเอกสาร';
        $('scError').classList.remove('hidden');
        return;
      }
      if (sendChannel === 'อื่นๆ' && !sendChannelDetail) {
        $('scError').textContent = 'กรุณาระบุรายละเอียดช่องทางอื่นๆ';
        $('scError').classList.remove('hidden');
        return;
      }
      const res = await apiCall({
        action: 'updateStatus',
        jobId: job.jobId,
        status: STATUS_SENT_CUSTOMER,
        sendChannel,
        sendChannelDetail,
        actor: state.currentUser
      });
      if (!res.ok) {
        $('scError').textContent = res.error;
        $('scError').classList.remove('hidden');
        return;
      }
      closeModal('sendChannelModal');
      showToast(`บันทึกสถานะ "ส่งเอกสารให้ลูกค้าแล้ว" (${sendChannel === 'อื่นๆ' ? sendChannelDetail : sendChannel})`, 'ok');
      await loadInitData();
    });

    // Save edit
    $('detailEditForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const ok = await saveDetailChanges(false);
      if (!ok) return;
      showToast('บันทึกการแก้ไขแล้ว', 'ok');
      await loadInitData();
    });

    // Pretty Delete Confirm Modal (#2)
    $('detailDeleteBtn').addEventListener('click', async () => {
      const job = state.activeDetailJob;
      if (!job) return;
      const ok = await confirmDialog({
        title: 'ยืนยันการลบรายการ',
        message: `ต้องการลบรายการ ${job.eclaimNo} (ทะเบียน ${job.plate || '-'}) หรือไม่?`,
        okText: 'ลบรายการ'
      });
      if (!ok) return;
      const res = await apiCall({ action: 'deleteJob', jobId: job.jobId, actor: state.currentUser });
      if (!res.ok) { showToast(res.error, 'err'); return; }
      showToast('ลบรายการเรียบร้อยแล้ว', 'ok');
      await loadInitData();
      closeDetailView();
    });

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    // Floating + Paste button (#5)
    $('openPasteFab').addEventListener('click', () => {
      $('pasteInput').value = '';
      $('parseSummary').textContent = '';
      $('previewWrap').classList.add('hidden');
      $('savePastedBtn').disabled = true;
      state.parsedPreview = [];
      openModal('pasteModal');
      setTimeout(() => $('pasteInput').focus(), 80);
    });
    $('pasteInput').addEventListener('paste', () => setTimeout(runParsePreview, 60));
    $('parseBtn').addEventListener('click', runParsePreview);

    $('savePastedBtn').addEventListener('click', async () => {
      const valid = state.parsedPreview.filter((r) => !r.isDuplicate && !r.isInvalid);
      if (valid.length === 0) return;
      $('savePastedBtn').disabled = true;
      try {
        const res = await apiCall({ action: 'addJobs', jobs: valid, actor: state.currentUser });
        if (!res.ok) { showToast(res.error, 'err'); return; }
        closeModal('pasteModal');
        const skipTxt = res.skippedEclaims && res.skippedEclaims.length
          ? ` (ข้ามเลขซ้ำ ${res.skippedEclaims.length})`
          : '';
        showToast(`บันทึกแล้ว ${res.addedCount} รายการ${skipTxt}`, 'ok');
        await loadInitData();
      } finally {
        $('savePastedBtn').disabled = false;
      }
    });

    // Copy email buttons
    $('copyEmailBodyBtn').addEventListener('click', () => {
      copyToClipboard($('emailBodyInput').value, 'คัดลอกเนื้อหาอีเมลแล้ว');
    });
    $('copyEmailAllBtn').addEventListener('click', () => {
      const full = `หัวข้อ: ${$('emailSubjectInput').value}\n\n${$('emailBodyInput').value}`;
      copyToClipboard(full, 'คัดลอกหัวข้อและเนื้อหาอีเมลแล้ว');
    });

    // Submit consent letter form
    $('docForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      $('docFormError').classList.add('hidden');
      const job = state.activeDocJob;
      if (!job) return;

      const data = readDocFormData();
      const docDateISO = data.docDateISO;

      if (!docDateISO || !data.customerName || !data.phone || !data.role || !data.relation || !data.vehicleType || !data.estDays || !data.sendChannel) {
        $('docFormError').textContent = 'กรุณากรอกข้อมูลให้ครบทุกช่องที่มีเครื่องหมาย *';
        $('docFormError').classList.remove('hidden');
        return;
      }
      if (data.role === 'insured' && !data.policyNo) {
        $('docFormError').textContent = 'กรุณาระบุเลขกรมธรรม์ (บังคับสำหรับผู้เอาประกันภัย)';
        $('docFormError').classList.remove('hidden');
        return;
      }
      if (data.sendChannel === 'อื่นๆ' && !data.sendChannelDetail) {
        $('docFormError').textContent = 'กรุณาระบุรายละเอียดช่องทางส่งอื่นๆ';
        $('docFormError').classList.remove('hidden');
        return;
      }
      if (!data.r1 && !data.r2 && !data.r3) {
        $('docFormError').textContent = 'กรุณาเลือกเหตุผลอย่างน้อย 1 ข้อ';
        $('docFormError').classList.remove('hidden');
        return;
      }
      if (data.r3 && !data.rOther) {
        $('docFormError').textContent = 'กรุณาระบุรายละเอียดเหตุผล "อื่นๆ"';
        $('docFormError').classList.remove('hidden');
        return;
      }

      $('printDocBtn').disabled = true;
      try {
        const res = await apiCall({
          action: 'issueDocNumber',
          jobId: job.jobId,
          docDateISO,
          docPayload: data,
          autoMarkSent: true,
          sendChannel: data.sendChannel,
          sendChannelDetail: data.sendChannelDetail,
          actor: state.currentUser
        });
        if (!res.ok) {
          $('docFormError').textContent = res.error || 'ออกเลขเอกสารไม่สำเร็จ';
          $('docFormError').classList.remove('hidden');
          return;
        }

        const idx = state.jobs.findIndex((x) => x.jobId === job.jobId);
        if (idx !== -1 && res.job) state.jobs[idx] = res.job;
        state.activeDocJob = res.job || job;

        $('printOnlyRoot').innerHTML = `<div class="print-sheet">${renderPrintLetterHTML(state.activeDocJob, res.docNo, res.docDate, data)}</div>`;
        const chLabel = data.sendChannel === 'อื่นๆ' ? data.sendChannelDetail : data.sendChannel;
        showToast(res.reused ? `ใช้เลขเดิม ${res.docNo} • บันทึกส่งแล้ว (${chLabel})` : `ออกเลข ${res.docNo} • บันทึกส่งแล้ว (${chLabel})`, 'ok');

        $('docExistingBanner').textContent = `เลข สร. เดิม: ${res.docNo} (${res.docDate})`;
        $('docExistingBanner').classList.remove('hidden');
        $('printDocBtn').textContent = `พิมพ์เอกสารซ้ำ (${res.docNo})`;
        $('docOpenEmailBtn').classList.remove('hidden');

        if (state.activeDetailJob && state.activeDetailJob.jobId === job.jobId) {
          state.activeDetailJob = state.activeDocJob;
        }

        await waitForPrintImages($('printOnlyRoot'));
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        window.print();
      } finally {
        $('printDocBtn').disabled = false;
      }
    });
  }

  async function boot() {
    preloadPrintAssets();
    bindEvents();
    await loadInitData();

    const savedSession = sessionStorage.getItem(LS_SESSION);
    if (savedSession) {
      try {
        const u = JSON.parse(savedSession);
        if (u && u.email) enterApp(u);
      } catch (_) {}
    }
  }

  boot();
})();
