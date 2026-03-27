// ===== 상수 =====
const CATEGORIES = ['기획', '디자인/개발', 'SEO 최적화', '기타'];

// ===== 에이전시 고정 정보 =====
const AGENCY = {
  name: 'waveweave',
  manager: '김유나',
  phone: '010-3503-0740',
  email: 'rozie.dexu@gmail.com',
  bizNum: '237-26-02027',
};

// items 구조:
// { id, category, rows: [{ id, name, price }, ...] }
let items = [];
let nextId = 1;

// ===== 초기화 =====
function init() {
  const today = new Date();
  const expiry = new Date();
  expiry.setDate(today.getDate() + 14);

  document.getElementById('quoteDate').value = formatDate(today);
  document.getElementById('quoteExpiry').value = formatDate(expiry);
  document.getElementById('quoteNumber').value = generateQuoteNumber();

  // 에이전시 고정 입력
  [
    ['agencyName', AGENCY.name],
    ['agencyManager', AGENCY.manager],
    ['agencyPhone', AGENCY.phone],
    ['agencyEmail', AGENCY.email],
    ['agencyBizNum', AGENCY.bizNum],
  ].forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) { el.value = val; el.readOnly = true; el.style.color = '#aaa'; el.style.cursor = 'default'; }
  });

  // 기본 항목
  addItem({
    category: '기획', rows: [
      { name: '요구사항 분석', price: 0 },
      { name: '경쟁사 분석 및 벤치마킹', price: 0 },
      { name: '컨셉 및 전략 수립', price: 0 },
      { name: '사이트맵 및 와이어프레임', price: 0 },
      { name: '콘텐츠 구조 설계(IA)', price: 0 },
    ]
  });
  addItem({
    category: '디자인/개발', rows: [
      { name: '메인 페이지', price: 0 },
      { name: '서브페이지', price: 0 },
      { name: '반응형 디자인', price: 0 },
    ]
  });
  addItem({
    category: 'SEO 최적화', rows: [
      { name: 'On-Page SEO', price: 0 },
      { name: 'Technical SEO', price: 0 },
    ]
  });
  addItem({
    category: '기타', rows: [
      { name: '수정 2회 제공', price: 0 },
    ]
  });

  renderItems();
  updateSummary();
}

function formatDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function generateQuoteNumber() {
  const now = new Date();
  return `Q${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 900) + 100)}`;
}

// ===== 세액 계산 =====
function getTax(price) {
  const vatOpt = document.getElementById('vatOption').value;
  if (vatOpt === 'none') return 0;
  if (vatOpt === 'included') return Math.round(price * 0.1 / 1.1);
  return Math.round(price * 0.1); // excluded (default)
}

function getRowAmount(price) {
  const vatOpt = document.getElementById('vatOption').value;
  if (vatOpt === 'excluded') return price + Math.round(price * 0.1);
  return price; // included or none → 단가가 곧 금액
}

// ===== 항목 관리 =====
function makeRow(d = {}) {
  return { id: nextId++, name: d.name || '', price: d.price || 0 };
}

function addItem(defaults = {}) {
  const item = {
    id: nextId++,
    category: defaults.category || '기타',
    rows: (defaults.rows || [{}]).map(r => makeRow(r)),
  };
  items.push(item);
  return item;
}

function removeItem(id) {
  items = items.filter(i => i.id !== id);
  renderItems();
  updateSummary();
}

function addSubRow(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;
  item.rows.push(makeRow());
  renderItems();
  updateSummary();
  setTimeout(() => {
    const last = document.querySelector(`tr[data-item="${itemId}"]:last-of-type .name-input`);
    if (last) last.focus();
  }, 80);
}

function removeSubRow(itemId, rowId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;
  if (item.rows.length === 1) { removeItem(itemId); return; }
  item.rows = item.rows.filter(r => r.id !== rowId);
  renderItems();
  updateSummary();
}

function getGroupSupply(item) {
  return item.rows.reduce((s, r) => s + r.price, 0);
}

// ===== 렌더링 =====
function renderItems() {
  const tbody = document.getElementById('itemsBody');
  tbody.innerHTML = '';

  if (items.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="7">
          <div class="empty-icon">📋</div>
          <div>견적 항목이 없습니다. <strong>'항목 추가'</strong> 버튼을 클릭해 추가하세요.</div>
        </td>
      </tr>`;
    return;
  }

  let groupNum = 0;
  items.forEach(item => {
    groupNum++;
    const span = item.rows.length + 1; // 합계 행 포함
    const groupSupply = getGroupSupply(item);
    const groupTax = item.rows.reduce((s, r) => s + getTax(r.price), 0);
    const groupAmount = item.rows.reduce((s, r) => s + getRowAmount(r.price), 0);

    const categoryOptions = CATEGORIES.map(c =>
      `<option value="${c}" ${c === item.category ? 'selected' : ''}>${c}</option>`
    ).join('');

    // ── 합계 행 (첫 번째 행) ──
    const trSubtotal = document.createElement('tr');
    trSubtotal.dataset.item = item.id;
    trSubtotal.dataset.subtotalItem = item.id;
    trSubtotal.classList.add('subtotal-row');
    trSubtotal.innerHTML = `
      <td class="col-num" rowspan="${span}" style="vertical-align:middle">
        <span class="row-num">${groupNum}</span>
      </td>
      <td class="col-category" rowspan="${span}" style="vertical-align:middle">
        <select class="table-select" data-field="category" data-item="${item.id}">${categoryOptions}</select>
      </td>
      <td><span class="subtotal-label">합계</span></td>
      <td class="auto-cell right bold subtotal-price">${formatMoney(groupSupply)}</td>
      <td class="auto-cell right subtotal-tax">${formatMoney(groupTax)}</td>
      <td class="auto-cell right bold subtotal-amount">${formatMoney(groupAmount)}</td>
      <td class="col-del" rowspan="${span}" style="vertical-align:middle">
        <div style="display:flex;flex-direction:column;align-items:center;gap:6px">
          <button class="delete-btn" data-del-item="${item.id}" title="그룹 삭제">✕</button>
          <button class="add-sub-btn" data-add-sub="${item.id}" title="항목 추가">＋</button>
        </div>
      </td>`;
    tbody.appendChild(trSubtotal);

    // ── 개별 작업 행들 ──
    item.rows.forEach((row) => {
      const tax = getTax(row.price);
      const amount = getRowAmount(row.price);

      const tr = document.createElement('tr');
      tr.dataset.item = item.id;
      tr.dataset.row = row.id;
      tr.innerHTML = `
        <td>
          <input class="table-input name-input" type="text" data-field="name" data-item="${item.id}" data-row="${row.id}" value="${escHtml(row.name)}" placeholder="작업명" style="padding-left:12px" />
        </td>
        <td>
          <input class="table-input right" type="number" data-field="price" data-item="${item.id}" data-row="${row.id}" value="${row.price}" min="0" step="10000" placeholder="0" />
        </td>
        <td class="auto-cell right">${formatMoney(tax)}</td>
        <td class="auto-cell right bold">${formatMoney(amount)}</td>
        <td class="col-del">
          <button class="delete-btn" data-del-row="${row.id}" data-del-item="${item.id}" title="행 삭제">✕</button>
        </td>`;
      tbody.appendChild(tr);
    });
  });
}

function escHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ===== 합계 =====
function updateSummary() {
  const supply = items.reduce((s, item) => s + getGroupSupply(item), 0);
  const vatOpt = document.getElementById('vatOption').value;
  let vat = 0, vatLabel = '부가세 미적용', total = supply;

  if (vatOpt === 'excluded') { vat = Math.round(supply * 0.1); vatLabel = '세액 (10%)'; total = supply + vat; }
  else if (vatOpt === 'included') { vat = Math.round(supply * 0.1 / 1.1); vatLabel = '세액 (포함)'; }
  else { vatLabel = '세액 미적용'; }

  document.getElementById('supplyAmount').textContent = formatMoney(supply) + ' 원';
  document.getElementById('vatAmount').textContent = vatOpt === 'none' ? '-' : formatMoney(vat) + ' 원';
  document.getElementById('vatLabel').textContent = vatLabel;
  document.getElementById('totalAmount').textContent = formatMoney(total) + ' 원';
}

function formatMoney(n) {
  return Number(n || 0).toLocaleString('ko-KR');
}

// ===== 이벤트 =====
document.getElementById('itemsBody').addEventListener('input', e => {
  const el = e.target;
  const itemId = Number(el.dataset.item);
  const rowId = Number(el.dataset.row);
  const field = el.dataset.field;
  if (!itemId || !field) return;
  const item = items.find(i => i.id === itemId);
  if (!item) return;
  const row = item.rows.find(r => r.id === rowId);
  if (!row) return;

  if (field === 'price') {
    row.price = Number(el.value) || 0;
    // 개별 행 세액/금액 업데이트
    const tr = el.closest('tr');
    const cells = tr.querySelectorAll('.auto-cell');
    if (cells.length >= 2) {
      cells[0].textContent = formatMoney(getTax(row.price));
      cells[1].textContent = formatMoney(getRowAmount(row.price));
    }
    // 합계 행 업데이트
    const subTr = document.querySelector(`tr[data-subtotal-item="${itemId}"]`);
    if (subTr) {
      subTr.querySelector('.subtotal-price').textContent = formatMoney(getGroupSupply(item));
      subTr.querySelector('.subtotal-tax').textContent = formatMoney(item.rows.reduce((s, r) => s + getTax(r.price), 0));
      subTr.querySelector('.subtotal-amount').textContent = formatMoney(item.rows.reduce((s, r) => s + getRowAmount(r.price), 0));
    }
  } else {
    row[field] = el.value;
  }
  updateSummary();
});

document.getElementById('itemsBody').addEventListener('change', e => {
  const el = e.target;
  const itemId = Number(el.dataset.item);
  const field = el.dataset.field;
  if (!itemId || field !== 'category') return;
  const item = items.find(i => i.id === itemId);
  if (item) item.category = el.value;
});

document.getElementById('itemsBody').addEventListener('click', e => {
  const delItem = e.target.closest('[data-del-item]:not([data-del-row])');
  if (delItem) { removeItem(Number(delItem.dataset.delItem)); return; }
  const delRow = e.target.closest('[data-del-row]');
  if (delRow) { removeSubRow(Number(delRow.dataset.delItem), Number(delRow.dataset.delRow)); return; }
  const addSub = e.target.closest('[data-add-sub]');
  if (addSub) { addSubRow(Number(addSub.dataset.addSub)); }
});

document.getElementById('addItemBtn').addEventListener('click', () => {
  addItem();
  renderItems();
  updateSummary();
  const lastRow = document.getElementById('itemsBody').lastElementChild;
  if (lastRow) { lastRow.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  setTimeout(() => lastRow?.querySelector('.name-input')?.focus(), 100);
});

document.getElementById('vatOption').addEventListener('change', () => { renderItems(); updateSummary(); });

document.getElementById('resetBtn').addEventListener('click', () => {
  if (!confirm('모든 내용을 초기화하시겠습니까?')) return;
  items = []; nextId = 1;
  document.querySelectorAll('input:not([readonly]), textarea').forEach(el => { if (el.type !== 'date') el.value = ''; });
  document.getElementById('vatOption').value = 'excluded';
  init();
});

// ===== 미리보기 =====
document.getElementById('previewBtn').addEventListener('click', () => { document.getElementById('previewOverlay').classList.remove('hidden'); generatePreview(); });
document.getElementById('closePreviewBtn').addEventListener('click', () => { document.getElementById('previewOverlay').classList.add('hidden'); });

function getValue(id) { return (document.getElementById(id)?.value || '').trim(); }

function generatePreview() {
  const clientName = getValue('clientName') || '고객사';
  const clientManager = getValue('clientManager');
  const clientPhone = getValue('clientPhone');
  const clientEmail = getValue('clientEmail');
  const quoteNum = getValue('quoteNumber');
  const quoteDate = formatDisplayDate(getValue('quoteDate'));
  const quoteExpiry = formatDisplayDate(getValue('quoteExpiry'));
  const projectName = getValue('projectName') || '웹 프로젝트';
  const quoteNote = getValue('quoteNote');
  const vatOpt = document.getElementById('vatOption').value;

  const supply = items.reduce((s, item) => s + getGroupSupply(item), 0);
  let vat = 0, total = supply;
  if (vatOpt === 'excluded') { vat = Math.round(supply * 0.1); total = supply + vat; }
  else if (vatOpt === 'included') { vat = Math.round(supply * 0.1 / 1.1); }

  const vatLabel = vatOpt === 'excluded' ? '세액 (10%)' : vatOpt === 'included' ? '세액 (포함)' : '세액 미적용';
  const vatStr = vatOpt === 'none' ? '-' : `${formatMoney(vat)} 원`;

  // 물리적 JS 페이징 로직 (계약서 엔진과 동일)
  const scrollContainer = document.querySelector('.preview-scroll');
  scrollContainer.innerHTML = '';

  function createPage() {
    const page = document.createElement('div');
    page.className = 'quote-document';
    return page;
  }
  let currentPage = createPage();
  scrollContainer.appendChild(currentPage);

  function createTable() {
    const tbl = document.createElement('table');
    tbl.className = 'doc-items-table';
    tbl.innerHTML = `
      <thead>
        <tr>
          <th style="width:32px">#</th>
          <th style="width:72px">분류</th>
          <th>작업명</th>
          <th style="width:120px;text-align:right">단가</th>
          <th style="width:100px;text-align:right">세액</th>
          <th style="width:130px;text-align:right">금액</th>
        </tr>
      </thead>
    `;
    return tbl;
  }

  const agencyLines = [AGENCY.manager && `담당: ${AGENCY.manager}`, AGENCY.bizNum && `사업자번호: ${AGENCY.bizNum}`, AGENCY.phone && `전화번호: ${AGENCY.phone}`, AGENCY.email && `이메일: ${AGENCY.email}`].filter(Boolean);
  const clientLines = [clientManager && `담당: ${clientManager}`, clientPhone, clientEmail].filter(Boolean);
  const hr = `<hr style="border:none;border-top:1px solid #d8d8cc;margin:0">`;
  const hrB = `<hr style="border:none;border-top:1px solid #0d0d0d;margin:0">`;

  const headerDiv = document.createElement('div');
  headerDiv.innerHTML = `
    <div class="doc-header">
      <div class="doc-title">INVOICE</div>
      <div class="doc-agency-info">
        <div style="font-size:12px;color:#888;margin-bottom:3px">${quoteDate}</div>
        <div style="font-size:14px;font-weight:700">${escHtml(quoteNum)}</div>
      </div>
    </div>
    ${hrB}
    <div style="padding:20px 0 24px;display:flex;justify-content:space-between;align-items:flex-start">
      <div>
        <div style="font-size:11px;font-weight:700;letter-spacing:1px;color:#888;text-transform:uppercase;margin-bottom:10px">Billed to:</div>
        <div style="font-size:15px;font-weight:600;margin-bottom:5px">${escHtml(clientName)}</div>
        <div style="font-size:13px;color:#555;line-height:1.7">${clientLines.join('<br>') || '&nbsp;'}</div>
      </div>
      <div style="text-align:right">
        <div style="font-size:11px;font-weight:700;letter-spacing:1px;color:#888;text-transform:uppercase;margin-bottom:10px">From:</div>
        <div style="font-size:15px;font-weight:600;margin-bottom:5px">${escHtml(AGENCY.name)}</div>
        <div style="font-size:13px;color:#555;line-height:1.7">${agencyLines.join('<br>')}</div>
      </div>
    </div>
    ${hr}
    <div style="height:28px"></div>
  `;
  currentPage.appendChild(headerDiv);

  let currentTable = createTable();
  currentPage.appendChild(currentTable);

  if (items.length === 0) {
    const emptyBody = document.createElement('tbody');
    emptyBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#aaa;padding:28px;font-size:12px">항목이 없습니다</td></tr>';
    currentTable.appendChild(emptyBody);
  }

  // 항목별 테이블 Body 분할 삽입 로직
  items.forEach((item, idx) => {
    // 해당 분류 전체 소계 계산
    const groupSupply = getGroupSupply(item);
    const groupTax = item.rows.reduce((s, r) => s + getTax(r.price), 0);
    const groupAmount = item.rows.reduce((s, r) => s + getRowAmount(r.price), 0);

    const span = item.rows.length + 1; // 합계 행 포함
    let itemRows = `
      <tr style="background:#fafafa;">
        <td style="text-align:center;color:#bbb;font-size:12px" rowspan="${span}">${idx + 1}</td>
        <td rowspan="${span}" style="vertical-align:top;padding-top:13px">
          <span class="doc-category-badge">${escHtml(item.category)}</span>
        </td>
        <td style="font-weight:700;color:#333">합계</td>
        <td style="text-align:right;font-variant-numeric:tabular-nums;font-weight:700">${formatMoney(groupSupply)}</td>
        <td style="text-align:right;color:#888;font-variant-numeric:tabular-nums;font-weight:700">${formatMoney(groupTax)}</td>
        <td style="text-align:right;font-weight:800;font-variant-numeric:tabular-nums">${formatMoney(groupAmount)} 원</td>
      </tr>`;
    item.rows.forEach((row) => {
      const tax = getTax(row.price);
      const amount = getRowAmount(row.price);
      itemRows += `
        <tr>
          <td style="font-weight:500;padding-left:14px;color:#666;font-size:12px">${escHtml(row.name)}</td>
          <td style="text-align:right;font-variant-numeric:tabular-nums;color:#666;font-size:12px">${formatMoney(row.price)}</td>
          <td style="text-align:right;color:#aaa;font-variant-numeric:tabular-nums;font-size:12px">${formatMoney(tax)}</td>
          <td style="text-align:right;font-weight:600;font-variant-numeric:tabular-nums;color:#666;font-size:12px">${formatMoney(amount)} 원</td>
        </tr>`;
    });

    const tbody = document.createElement('tbody');
    tbody.innerHTML = itemRows;
    currentTable.appendChild(tbody);

    // 넘침 계산 및 페이지 넘김
    if (currentPage.scrollHeight > currentPage.clientHeight) {
      currentTable.removeChild(tbody);

      if (currentTable.querySelectorAll('tbody').length === 0) {
        currentPage.removeChild(currentTable);
      }

      currentPage = createPage();
      scrollContainer.appendChild(currentPage);

      currentTable = createTable();
      currentPage.appendChild(currentTable);
      currentTable.appendChild(tbody);
    }
  });

  const noteSection = quoteNote ? `
    <div style="padding:32px 0 0">
      <div class="doc-note-title">비고 및 특이사항</div>
      <div class="doc-note-content">${escHtml(quoteNote)}</div>
    </div>` : '';

  // 1. 합계 영역 분할 처리
  const summaryDiv = document.createElement('div');
  summaryDiv.innerHTML = `
    <div class="doc-summary">
      <div class="doc-summary-box">
        <div class="doc-summary-row"><span>공급가액</span><span>${formatMoney(supply)} 원</span></div>
        <div class="doc-summary-row"><span>${vatLabel}</span><span>${vatStr}</span></div>
        <div class="doc-summary-total"><span>합계</span><span>${formatMoney(total)} 원</span></div>
      </div>
    </div>
  `;
  currentPage.appendChild(summaryDiv);

  if (currentPage.scrollHeight > currentPage.clientHeight) {
    currentPage.removeChild(summaryDiv);
    currentPage = createPage();
    scrollContainer.appendChild(currentPage);
    currentPage.appendChild(summaryDiv);
  }

  // 2. 비고 및 서명/결제 정보 영역 분할 처리
  const signDiv = document.createElement('div');
  signDiv.innerHTML = `
    ${noteSection}
  `;
  currentPage.appendChild(signDiv);

  if (currentPage.scrollHeight > currentPage.clientHeight) {
    currentPage.removeChild(signDiv);
    currentPage = createPage();
    scrollContainer.appendChild(currentPage);
    currentPage.appendChild(signDiv);
  }
}

function formatDisplayDate(str) {
  if (!str) return '-';
  const [y, m, d] = str.split('-');
  return `${y}년 ${m}월 ${d}일`;
}

// ===== 시작 =====
init();
