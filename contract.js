// ===== 에이전시 고정 정보// 전역 변수
const AGENCY = {
  name: '웨이브위브',
  ceo: '김유나',
  address: '인천광역시 연수구 인천타워대로 323, 에이동 20층 A-211호',
  bizNum: '237-26-02027'
};

// 전자서명 데이터
let clientSignData = null;
let agencySignData = null;

// 기본 계약 조항
const DEFAULT_TERMS = `제 1 조 【 목 적 】
본 계약은 "갑"이 의뢰하는 웹 제작 등의 용역에 대하여 "을"이 소유한 지식과 기술 및 설비를 사용하여 "을"이 위 웹 제작 등을 함에 있어 "갑"과 "을"의 권리, 의무 및 기타 필요한 사항을 규정하고 상호 이를 성실히 이행함을 목적으로 한다.

제 2 조 【 일반사항 】
1. 용역개발 이름 : {계약명}
2. 용역대금 : 금 {계약금액}원(부가가치세 포함)
3. 대금지급 방법 : 계좌이체를 원칙으로 하고 세부적인 내용은 제6조에서 정한다.
4. 계약기간 : {시작일}부터 {종료일}까지

제 3 조 【 용역의 범위 】
1. "을"은 "갑"이 지정한 용역 개발의 내용에 적합한 디자인, 개발 및 필요한 용역을 이행하고, 그 결과물을 계약기간 내에 갑(또는 갑이 지정한 자)에게 제출하여야 한다.
2. "갑"이 지정한 용역 개발의 내용은 다음과 같다.
(1) 홈페이지 기본 구조 설계 (메뉴 구성, 페이지 디자인 기획 포함)
(2) 프론트엔드 개발(HTML, CSS, JS)
(3) 반응형 제작 (PC/모바일)
(4) 테스트 및 버그 수정
(5) 위 내용과 관련하여 필요한 부수적 용역으로, 세부 범위는 쌍방이 협의한다.

제 4 조 【 인도와 검수 】
1. "을"은 본 계약상 일정에 따라 용역 개발의 결과물을 "갑"에게 제출해야 하고, 제출방법은 "갑"이 "을"과 협의하여 정한다.
2. "갑"은 "을"로부터 최종 결과물을 공급받은 후 상당한 기간 내에 검수 판정을 "을"에게 통보하여야 한다. 단, 검수 후 "을"의 수정 등이 필요한 경우에는 최종 검수가 종료되어야 검수가 완료된 것으로 본다.
3. "을"은 용역 개발의 결과물을 "갑"에게 제출한 후 영업일 기준 7일 이내에 "갑"에게 검수를 요청해야 하고, "을"의 검수 요청 후 영업일 기준 7일 이내에 "갑"이 피드백을 제공하지 않으면 검수가 완료된 것으로 본다. 

제 5 조 【 자료제공 】
1. "갑"은 "을"의 원활한 용역 수행을 위하여 필요한 자료 및 디자인 구성에 필요한 자료를 제공한다.

제 6 조 【 대금지급 】
1. "갑"은 제3조에 정한 용역에 대하여 대금을 아래와 같은 방법으로 지급한다.
(1) 용역대금: 제2조에서 정한 용역대금에 해당하는 금액을, 본 계약 체결 후 7일 이내에 지급한다. 
(2) 대금 지급 방법: "갑"이 "을"이 지정하는 금융기관의 계좌에 입금한다. 
가. 은행 : OO은행
나. 계좌번호 : 000000-00-0000
다. 예금주 : 김유나(웨이브위브)
2. "을"은 대금 지급 지연이 14일을 초과하는 경우, "갑"에게 사전 서면 통보 후 계약을 해지할 수 있고, 이 경우 "갑"의 귀책사유로 인한 해지로 간주된다.

제 7 조 【 소유권 및 저작권 】
1. 본 계약에 따라 제작된 용역 결과물의 소유권 및 저작권은 "갑"에게 귀속된다.
2. "을"은 해당 결과물을 "갑"과 협의하여 "갑"의 업무상 비밀을 침해·누설하지 아니하는 범위 내에서 "을"의 포트폴리오 및 홍보 목적으로 사용할 수 있다. 용역 결과물에 포함된 유료 폰트, 이미지 리소스 기타 제3자로부터 제공된 라이선스 기반 요소의 저작권은 해당 저작권자에게 있다.
3. "갑"이 선택하지 아니한 중간 결과물(본 계약 4조에 따라 "을"이 "갑"에게 제출한 최종 결과물을 제외한 1· 2차 시안 등)에 대한 권리는 "을"에게 있으며, "갑"이 디자인 시안을 추가로 사용하거나 또는 중간 결과물에 대한 권리를 갖고자 할 때는 비용 지급을 포함하여 별도 협의를 하여야 한다.

제 8 조 【 비밀의 준수 】
1. "을"은 본 계약과 관련하여 취득하거나 "갑"으로부터 제공받은 정보, 자료 등을 제3자에게 누설하여서는 안되고, 본 계약상 웹 개발 이외의 다른 목적으로 사용하여서는 안된다.
2. "을"은 "갑"이 요구하는 보안 사항을 철저히 준수하여야 한다.

제 9 조 【 계약양도 금지 】
1. "갑"과 "을"은 상대방의 사전 서면 동의 없이 본 계약에 의한 제반 권리, 의무를 제3자에게 양도하여서는 안된다.
2. 본 계약의 수정이나 변경은 "갑"과 "을"이 기명날인 또는 서명한 서면으로만 할 수 있다.

제 10 조 【 계약의 해지 및 손해배상 】
1. 본 계약의 당사자 중 어느 일방이 본 계약상의 의무를 태만 또는 불이행하여, 상대방이 일정한 기간 동안 시정조치 등을 요구함에도 불구하고 합리적 기간 내에 시정되지 아니하면 상대방은 해지를 통보할 수 있다.
2. 본 계약이 어느 일방의 귀책사유로 해지되는 경우 귀책사유가 있는 당사자는 해지로 인한 상대방의 손해를 배상해야 한다.
3. 부득이하게 계약을 지속시킬 수 없을 때는 쌍방의 협의 하에 계약을 해지할 수 있다.
4. 본 계약을 위반한 당사자는 이로 인해 상대방이 입은 모든 직·간접적인 손해를 배상하여야 한다.

제 11 조 【 보장 및 유지보수 】
1. "을"은 결과물을 제출한 후 30일간 무상 유지보수를 제공하며, 이 기간 내 발견된 버그 및 기능 오류는 무상으로 수정한다.
2. 무상 유지보수 기간 이후 발생하는 추가 수정 및 기능 추가 요청은 별도의 계약을 통해 진행하며, "을"은 이에 대한 추가 비용을 협의하여 청구할 수 있다.
3. 무상 유지보수의 범위는 버그 수정, 기능 오류 개선, 기본적인 사용법에 한정되고, 디자인 변경, 신규 기능 추가, 콘텐츠 수정 등은 포함되지 않는다.

제 12 조 【 분쟁 】
1. 본 계약과 관련하여 분쟁이 발생하는 경우 당사자의 상호 협의에 의하여 해결하고, 분쟁에 관한 합의가 이루어지지 아니하는 경우에는 관련 법령 및 일반 상관습에 따른다.
2. 제1항에도 불구하고 분쟁이 해결되지 않는 경우에는 본 계약과 관련한 소송은 소제기 당시 "갑"의 사무소(또는 주소)를 관할하는 지방법원이 관할권을 갖는다.

제 13 조 【 특약사항 】
1. 상기 계약 일반사항 이외에 아래 내용을 특약사항으로 정하고, 일반사항과 특약사항이 상충되는 경우에는 특약사항을 우선하여 적용하도록 한다.
2. "을"은 용역 결과물의 최종 제출 후 총 2회까지 무상으로 수정 요청을 받을 수 있고, 이후 추가 수정 요청이 발생할 경우 별도의 추가 비용이 발생할 수 있다.
3. "갑"은 본 계약상 용역 개발 진행에 필요한 모든 자료(텍스트, 이미지, 로고 등)를 계약 체결 후 영업일 기준 3일 이내에 "을"에게 제공해야 한다.
4. "갑"의 자료 제공 또는 피드백 지연으로 인해 용역 개발 일정이 지연될 경우, 해당 지연된 기간만큼 "을"의 작업 기한도 자동 연장된다.
5. "갑"의 자료 제공 또는 피드백 지연이 7일 이상 지속될 경우, "을"은 이에 따른 일정 조정 및 추가 비용 발생 여부를 협의할 수 있다.`;

// ===== 초기화 =====
function init() {
  const today = new Date();
  const nextMonth = new Date();
  nextMonth.setMonth(today.getMonth() + 1);

  document.getElementById('contractDate').value = formatDate(today);
  document.getElementById('startDate').value = formatDate(today);
  document.getElementById('endDate').value = formatDate(nextMonth);

  // 에이전시 고정 입력
  document.getElementById('agencyName').value = AGENCY.name;
  document.getElementById('agencyCeo').value = AGENCY.ceo;
  document.getElementById('agencyAddress').value = AGENCY.address;
  document.getElementById('agencyBizNum').value = AGENCY.bizNum;

  // 에이전시 정보는 기본적으로 읽기 전용 처리 (주소 제외)
  ['agencyName', 'agencyCeo', 'agencyBizNum'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.readOnly = true;
      el.style.color = '#aaa';
    }
  });

  document.getElementById('contractName').value = "웹사이트 제작 계약서";
  document.getElementById('contractAmount').value = 5500000;
  document.getElementById('contractTerms').value = DEFAULT_TERMS;

  // 만약 URL을 통해 공유받은 데이터가 있다면 기본값을 덮어씌웁니다.
  loadFromUrl();
}

function formatDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatDisplayDate(str) {
  if (!str) return '-';
  const [y, m, d] = str.split('-');
  return `${y}년 ${m}월 ${d}일`;
}

function formatMoneyKor(amount) {
  if (!amount) return "0";
  return Number(amount).toLocaleString('ko-KR');
}

document.getElementById('resetBtn').addEventListener('click', () => {
  if (!confirm('초기화하시겠습니까?')) return;
  document.querySelectorAll('input:not([readonly])').forEach(el => el.value = '');
  init();
});

// ===== 미리보기 =====
document.getElementById('previewBtn').addEventListener('click', () => {
  document.getElementById('previewOverlay').classList.remove('hidden');
  generatePreview();
});

document.getElementById('closePreviewBtn').addEventListener('click', () => {
  document.getElementById('previewOverlay').classList.add('hidden');
});

function generatePreview() {
  const agencyName = document.getElementById('agencyName').value || '발주사';
  const agencyCeo = document.getElementById('agencyCeo').value || '';
  const agencyAddress = document.getElementById('agencyAddress').value || '';
  const agencyBizNum = document.getElementById('agencyBizNum').value || '';

  const clientName = document.getElementById('clientName').value || '(주)클라이언트';
  const clientCeo = document.getElementById('clientCeo').value || '';
  const clientAddress = document.getElementById('clientAddress').value || '';
  const clientBizNum = document.getElementById('clientBizNum').value || '';

  const contractName = document.getElementById('contractName').value || '웹사이트 개발 계약서';
  const contractAmount = document.getElementById('contractAmount').value || 0;
  const contractDate = formatDisplayDate(document.getElementById('contractDate').value);
  const startDate = formatDisplayDate(document.getElementById('startDate').value);
  const endDate = formatDisplayDate(document.getElementById('endDate').value);

  let terms = document.getElementById('contractTerms').value || '';

  // 치환
  terms = terms.replace(/\{계약명\}/g, contractName);
  terms = terms.replace(/\{계약금액\}/g, formatMoneyKor(contractAmount));
  terms = terms.replace(/\{시작일\}/g, startDate);
  terms = terms.replace(/\{종료일\}/g, endDate);

  // 조항 줄바꿈 처리 및 덩어리(Fragments) 분리
  const paras = terms.split('\n\n');

  const preamble = `"${clientName}"(대표: ${clientCeo} 이하 "갑"이라 한다)와 "${agencyName}"(대표: ${agencyCeo} 이하 "을")는 아래와 같이 웹 제작 계약을 체결한다.`;
  const conclusion = `위와 같이 계약을 체결하고 본 계약 체결 사실 및 계약 내용을 증명하기 위하여 본 계약서 2통을 작성, 서명 날인 후 "갑"과 "을"이 각각 1통씩 보관한다.`;

  const scrollContainer = document.querySelector('.preview-scroll');
  scrollContainer.innerHTML = ''; // 기존 내용 지우기

  const fragments = [];

  const titleEl = document.createElement('div');
  titleEl.className = 'contract-title';
  titleEl.innerHTML = contractName;
  fragments.push(titleEl);

  const preambleEl = document.createElement('div');
  preambleEl.className = 'contract-preamble';
  preambleEl.innerHTML = preamble;
  fragments.push(preambleEl);

  // 각 조항을 개별 요소로 분리
  paras.forEach(p => {
    const art = document.createElement('div');
    art.className = 'contract-article';
    art.innerHTML = p.replace(/\n/g, '<br>');
    fragments.push(art);
  });

  const concEl = document.createElement('div');
  concEl.style.cssText = 'font-size: 14px; line-height: 1.8; margin: 60px 0 40px; text-align: center; word-break: keep-all;';
  concEl.innerHTML = conclusion;
  fragments.push(concEl);

  const dateEl = document.createElement('div');
  dateEl.style.cssText = 'text-align: center; font-size: 15px; font-weight: 700; margin-bottom: 60px;';
  dateEl.innerHTML = '계약일자 : ' + contractDate;
  fragments.push(dateEl);

  const hrEl = document.createElement('hr');
  hrEl.style.cssText = 'border: none; border-top: 2px solid #0d0d0d; margin: 0 0 30px;';
  fragments.push(hrEl);

  const clientSignHtml = clientSignData
    ? `<img src="${clientSignData}" style="position: absolute; right: 0; bottom: -15px; max-height: 60px; mix-blend-mode: multiply; z-index: 10;" />`
    : '';

  const agencySignHtml = agencySignData
    ? `<img src="${agencySignData}" style="position: absolute; right: 0; bottom: -15px; max-height: 60px; mix-blend-mode: multiply; z-index: 10;" />`
    : '';

  const sigEl = document.createElement('div');
  sigEl.className = 'contract-signatures';
  sigEl.innerHTML = `
      <div class="signature-box">
        <div class="signature-title">[갑] 위탁자 (발주처)</div>
        <div class="signature-row"><div class="signature-label">상 호</div><div class="signature-value">${clientName}</div></div>
        <div class="signature-row"><div class="signature-label">주 소</div><div class="signature-value">${clientAddress}</div></div>
        <div class="signature-row"><div class="signature-label">사업자번호</div><div class="signature-value">${clientBizNum}</div></div>
        <div class="signature-row"><div class="signature-label">대 표 자</div><div class="signature-value">${clientCeo}</div></div>
        <div class="signature-sign" style="position: relative;">
          <div>(인) 또는 서명 : &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
          ${clientSignHtml}
        </div>
      </div>
      <div class="signature-box">
        <div class="signature-title">[을] 수탁자 (수행처)</div>
        <div class="signature-row"><div class="signature-label">상 호</div><div class="signature-value">${agencyName}</div></div>
        <div class="signature-row"><div class="signature-label">주 소</div><div class="signature-value">${agencyAddress}</div></div>
        <div class="signature-row"><div class="signature-label">사업자번호</div><div class="signature-value">${agencyBizNum}</div></div>
        <div class="signature-row"><div class="signature-label">대 표 자</div><div class="signature-value">${agencyCeo}</div></div>
        <div class="signature-sign" style="position: relative;">
          <div>(인) 또는 서명 : &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
          ${agencySignHtml}
        </div>
      </div>
  `;
  fragments.push(sigEl);

  // 워드프로세서 방식의 자동 페이지 생성 및 요소 넘기기 로직
  function createPage() {
    const p = document.createElement('div');
    p.className = 'contract-document';
    return p;
  }

  let currentPage = createPage();
  scrollContainer.appendChild(currentPage);

  for (let i = 0; i < fragments.length; i++) {
    const el = fragments[i];
    currentPage.appendChild(el);

    // 현재 페이지의 높이가 A4 규격 레이아웃(clientHeight)을 초과한 경우
    if (currentPage.scrollHeight > currentPage.clientHeight) {
      currentPage.removeChild(el); // 넘친 요소를 원래 페이지에서 제거
      currentPage = createPage();  // 새 A4 페이지 생성
      scrollContainer.appendChild(currentPage);
      currentPage.appendChild(el); // 새 페이지에 요소 삽입
    }
  }
}

// ===== 전자 서명 로직 =====
let currentSignTarget = null;
const signCanvas = document.getElementById('signCanvas');
const ctx = signCanvas.getContext('2d');
let isDrawing = false;

function getSignPos(e) {
  const rect = signCanvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: clientX - rect.left,
    y: clientY - rect.top
  };
}

const startDrawing = (e) => {
  e.preventDefault();
  isDrawing = true;
  const pos = getSignPos(e);
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
};

const draw = (e) => {
  if (!isDrawing) return;
  e.preventDefault();
  const pos = getSignPos(e);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
};

const stopDrawing = () => {
  if (isDrawing) {
    ctx.closePath();
    isDrawing = false;
  }
};

signCanvas.addEventListener('mousedown', startDrawing);
signCanvas.addEventListener('mousemove', draw);
signCanvas.addEventListener('mouseup', stopDrawing);
signCanvas.addEventListener('mouseout', stopDrawing);

signCanvas.addEventListener('touchstart', startDrawing, { passive: false });
signCanvas.addEventListener('touchmove', draw, { passive: false });
signCanvas.addEventListener('touchend', stopDrawing);

function openSignModal(target) {
  currentSignTarget = target;
  ctx.clearRect(0, 0, signCanvas.width, signCanvas.height);
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#000';
  document.getElementById('signModal').style.display = 'flex';
}

document.getElementById('clientSignBtn').addEventListener('click', () => openSignModal('client'));
document.getElementById('agencySignBtn').addEventListener('click', () => openSignModal('agency'));

document.getElementById('signClearBtn').addEventListener('click', () => {
  ctx.clearRect(0, 0, signCanvas.width, signCanvas.height);
});

document.getElementById('signCancelBtn').addEventListener('click', () => {
  document.getElementById('signModal').style.display = 'none';
});

document.getElementById('signSaveBtn').addEventListener('click', () => {
  const dataURL = signCanvas.toDataURL('image/png');

  // 간단한 빈 캔버스 검사 (대략적)
  const blank = document.createElement('canvas');
  blank.width = signCanvas.width;
  blank.height = signCanvas.height;
  if (dataURL === blank.toDataURL('image/png')) {
    alert('서명을 입력해주세요.');
    return;
  }

  if (currentSignTarget === 'client') {
    clientSignData = dataURL;
    document.getElementById('clientSignPreview').src = dataURL;
    document.getElementById('clientSignPreview').style.display = 'block';
  } else {
    agencySignData = dataURL;
    document.getElementById('agencySignPreview').src = dataURL;
    document.getElementById('agencySignPreview').style.display = 'block';
  }
  document.getElementById('signModal').style.display = 'none';
});

// 위탁자(갑) 도장 업로드
document.getElementById('clientSignUpload').addEventListener('change', function (e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (evt) {
    clientSignData = evt.target.result;
    document.getElementById('clientSignPreview').src = clientSignData;
    document.getElementById('clientSignPreview').style.display = 'block';
  };
  reader.readAsDataURL(file);
});

// 위탁자(갑) 자동 도장 생성
document.getElementById('clientAutoSealBtn').addEventListener('click', () => {
  const ceoName = document.getElementById('clientCeo').value || '대표자';

  const c = document.createElement('canvas');
  c.width = 120;
  c.height = 120;
  const cx = c.getContext('2d');
  const red = 'rgba(215, 30, 30, 0.9)';

  cx.beginPath();
  cx.arc(60, 60, 56, 0, Math.PI * 2);
  cx.strokeStyle = red;
  cx.lineWidth = 4;
  cx.stroke();

  cx.beginPath();
  cx.arc(60, 60, 49, 0, Math.PI * 2);
  cx.lineWidth = 1.5;
  cx.stroke();

  cx.textAlign = 'center';
  cx.textBaseline = 'middle';
  cx.fillStyle = red;
  cx.font = '900 32px "Batang", "바탕", "Gungsuh", "궁서", serif';

  let label = ceoName.trim().replace(/\s/g, '');
  if (label.length === 3) {
    cx.fillText(label[0], 76, 40);
    cx.fillText(label[1], 76, 80);
    cx.fillText(label[2], 44, 40);
    cx.fillText('인', 44, 80);
  } else if (label.length === 4) {
    cx.fillText(label[0], 76, 40);
    cx.fillText(label[1], 76, 80);
    cx.fillText(label[2], 44, 40);
    cx.fillText(label[3], 44, 80);
  } else if (label.length === 2) {
    cx.fillText(label[0], 76, 60);
    cx.fillText(label[1], 44, 40);
    cx.fillText('인', 44, 80);
  } else {
    cx.font = '900 22px "Batang", "Gungsuh", serif';
    cx.fillText(label, 60, 60);
  }

  const imgData = cx.getImageData(0, 0, 120, 120);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 0) {
      if (Math.random() > 0.85) {
        data[i + 3] = Math.random() * 150;
      }
    }
  }
  cx.putImageData(imgData, 0, 0);

  const dataURL = c.toDataURL('image/png');
  clientSignData = dataURL;
  document.getElementById('clientSignPreview').src = dataURL;
  document.getElementById('clientSignPreview').style.display = 'block';
});

// 수탁자(을) 도장 업로드
document.getElementById('agencySignUpload').addEventListener('change', function (e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (evt) {
    agencySignData = evt.target.result;
    document.getElementById('agencySignPreview').src = agencySignData;
    document.getElementById('agencySignPreview').style.display = 'block';
  };
  reader.readAsDataURL(file);
});

// 자동 도장 생성 기능 (을)
document.getElementById('agencyAutoSealBtn').addEventListener('click', () => {
  const ceoName = document.getElementById('agencyCeo').value || '김유나';

  const c = document.createElement('canvas');
  c.width = 120;
  c.height = 120;
  const cx = c.getContext('2d');

  // 실제 도장 잉크(인주) 느낌의 색상 (약간 연하고 바랜 빨강)
  const red = 'rgba(215, 30, 30, 0.9)';

  // 도장 테두리 그리기
  cx.beginPath();
  cx.arc(60, 60, 56, 0, Math.PI * 2);
  cx.strokeStyle = red;
  cx.lineWidth = 4;
  cx.stroke();

  // 안쪽 얇은 테두리
  cx.beginPath();
  cx.arc(60, 60, 49, 0, Math.PI * 2);
  cx.lineWidth = 1.5;
  cx.stroke();

  // 텍스트 설정 (궁서/바탕 등 명조 계열 폰트로 도장 특유의 무게감 연출)
  cx.textAlign = 'center';
  cx.textBaseline = 'middle';
  cx.fillStyle = red;
  cx.font = '900 32px "Batang", "바탕", "Gungsuh", "궁서", serif';

  // 한글 도장의 전통적인 우->좌, 상->하 읽기 규칙에 따른 배자
  let label = ceoName.trim().replace(/\s/g, '');
  if (label.length === 3) {
    // 예) 김유나 -> [우측: 김, 유] [좌측: 나, 인]
    cx.fillText(label[0], 76, 40);
    cx.fillText(label[1], 76, 80);
    cx.fillText(label[2], 44, 40);
    cx.fillText('인', 44, 80);
  } else if (label.length === 4) {
    cx.fillText(label[0], 76, 40);
    cx.fillText(label[1], 76, 80);
    cx.fillText(label[2], 44, 40);
    cx.fillText(label[3], 44, 80);
  } else if (label.length === 2) {
    cx.fillText(label[0], 76, 60);
    cx.fillText(label[1], 44, 40);
    cx.fillText('인', 44, 80);
  } else {
    cx.font = '900 22px "Batang", "Gungsuh", serif';
    cx.fillText(label, 60, 60);
  }

  // 현실감 부여: 낡은 인주 텍스처(노이즈) 이펙트 씌우기
  const imgData = cx.getImageData(0, 0, 120, 120);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    // 빨간 잉크가 칠해진 부분(투명도가 있는 알파픽셀) 선별 추출
    if (data[i + 3] > 0) {
      if (Math.random() > 0.85) { // 15% 확률로 픽셀 구멍 송송
        data[i + 3] = Math.random() * 150; // 알파(투명도) 감소
      }
    }
  }
  cx.putImageData(imgData, 0, 0);

  // 데이터 변환 후 미리보기에 즉시 업로드
  const dataURL = c.toDataURL('image/png');
  agencySignData = dataURL;
  document.getElementById('agencySignPreview').src = dataURL;
  document.getElementById('agencySignPreview').style.display = 'block';
});

// URL 압축 공유 (State Sharing) 로직
const IO_FIELDS = ['agencyName', 'agencyCeo', 'agencyAddress', 'agencyBizNum', 'clientName', 'clientCeo', 'clientAddress', 'clientBizNum', 'contractName', 'contractAmount', 'contractDate', 'startDate', 'endDate', 'contractTerms'];

document.getElementById('shareBtn').addEventListener('click', () => {
  const data = {};
  IO_FIELDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) data[id] = el.value;
  });

  // JSON -> URI 보정 -> Base64로 압축/인코딩 (한글 깨짐 방지)
  const jsonStr = JSON.stringify(data);
  const base64 = btoa(unescape(encodeURIComponent(jsonStr)));
  const shareUrl = window.location.origin + window.location.pathname + "?data=" + base64;

  navigator.clipboard.writeText(shareUrl).then(() => {
    alert('✅ 계약서 링크가 클립보드에 복사되었습니다!\\n\\n서버 없이도 주소 자체에 데이터가 압축되어 있으므로, 이 링크를 그대로 클라이언트(고객)에게 카톡이나 메일로 보내시면 똑같은 화면이 열립니다.');
  }).catch(() => {
    prompt('아래 링크 전체를 복사하여 클라이언트에게 전송해주세요:', shareUrl);
  });
});

function loadFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const dataParam = params.get('data');
  if (!dataParam) return false;

  try {
    // Base64 -> URI 해독 -> JSON 파싱
    const jsonStr = decodeURIComponent(escape(atob(dataParam)));
    const data = JSON.parse(jsonStr);

    IO_FIELDS.forEach(id => {
      const el = document.getElementById(id);
      if (el && data[id] !== undefined) {
        el.value = data[id];
      }
    });
    return true;
  } catch (e) {
    console.error('공유 링크 데이터 해석 실패:', e);
    return false;
  }
}

// ===== 시작 =====
init();
