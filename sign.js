// ===== State =====
let pdfBytes = null;          // ArrayBuffer of original PDF
let pdfDoc = null;            // PDF.js document
let totalPages = 0;
let placements = [];          // { pageIndex, x, y, width, height, dataUrl, el }
let currentSignData = null;   // dataUrl of pending signature
let isPlacementMode = false;
let activeTab = 'draw';
let uploadedSignDataUrl = null;
let autoSealDataUrl = null;

const RENDER_SCALE = 1.5;

// ===== PDF.js worker =====
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// ===== Element refs =====
const uploadZone     = document.getElementById('uploadZone');
const pdfFileInput   = document.getElementById('pdfFileInput');
const pdfViewer      = document.getElementById('pdfViewer');
const addSignBtn     = document.getElementById('addSignBtn');
const savePdfBtn     = document.getElementById('savePdfBtn');
const placementHint  = document.getElementById('placementHint');
const signModalOverlay = document.getElementById('signModalOverlay');
const signCanvas     = document.getElementById('signCanvas');
const signCtx        = signCanvas.getContext('2d');
const autoSealCanvas = document.getElementById('autoSealPreview');
const autoNameInput  = document.getElementById('autoNameInput');
const generateSealBtn = document.getElementById('generateSealBtn');
const uploadImgZone  = document.getElementById('uploadImgZone');
const signImgInput   = document.getElementById('signImgInput');
const uploadPreviewImg = document.getElementById('uploadPreviewImg');
const uploadImgPrompt = document.getElementById('uploadImgPrompt');
const modalCancelBtn = document.getElementById('modalCancelBtn');
const modalApplyBtn  = document.getElementById('modalApplyBtn');
const signClearBtn   = document.getElementById('signClearBtn');

// ===== Upload zone =====
uploadZone.addEventListener('click', () => pdfFileInput.click());

uploadZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadZone.classList.add('drag-over');
});

uploadZone.addEventListener('dragleave', () => {
  uploadZone.classList.remove('drag-over');
});

uploadZone.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadZone.classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file && file.type === 'application/pdf') loadPdf(file);
});

pdfFileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) loadPdf(file);
});

// ===== Load & render PDF =====
function loadPdf(file) {
  const reader = new FileReader();
  reader.onload = async (e) => {
    pdfBytes = e.target.result.slice(); // keep ArrayBuffer copy
    const typedArray = new Uint8Array(e.target.result);

    try {
      pdfDoc = await pdfjsLib.getDocument({ data: typedArray }).promise;
      totalPages = pdfDoc.numPages;

      uploadZone.classList.add('hidden');
      pdfViewer.classList.remove('hidden');
      savePdfBtn.disabled = false;

      await renderAllPages();
    } catch (err) {
      alert('PDF를 불러오는 데 실패했습니다: ' + err.message);
    }
  };
  reader.readAsArrayBuffer(file);
}

async function renderAllPages() {
  pdfViewer.innerHTML = '';
  placements = [];

  for (let i = 1; i <= totalPages; i++) {
    const page = await pdfDoc.getPage(i);
    const viewport = page.getViewport({ scale: RENDER_SCALE });

    const wrapper = document.createElement('div');
    wrapper.className = 'pdf-page-wrapper';
    wrapper.style.width = viewport.width + 'px';
    wrapper.style.height = viewport.height + 'px';
    wrapper.dataset.pageIndex = i - 1;

    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');

    await page.render({ canvasContext: ctx, viewport }).promise;
    wrapper.appendChild(canvas);

    // Page click for placement
    wrapper.addEventListener('click', onPageClick);

    const label = document.createElement('div');
    label.className = 'pdf-page-label';
    label.textContent = `${i} / ${totalPages}`;

    const pageContainer = document.createElement('div');
    pageContainer.style.display = 'flex';
    pageContainer.style.flexDirection = 'column';
    pageContainer.style.alignItems = 'center';
    pageContainer.appendChild(wrapper);
    pageContainer.appendChild(label);

    pdfViewer.appendChild(pageContainer);
  }
}

// ===== Placement mode =====
function enterPlacementMode() {
  isPlacementMode = true;
  placementHint.classList.add('visible');
  document.querySelectorAll('.pdf-page-wrapper').forEach(w => {
    w.classList.add('placement-mode');
  });
}

function exitPlacementMode() {
  isPlacementMode = false;
  placementHint.classList.remove('visible');
  document.querySelectorAll('.pdf-page-wrapper').forEach(w => {
    w.classList.remove('placement-mode');
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isPlacementMode) {
    exitPlacementMode();
    currentSignData = null;
  }
});

function onPageClick(e) {
  if (!isPlacementMode || !currentSignData) return;

  // Prevent click on remove buttons from triggering placement
  if (e.target.classList.contains('remove-btn')) return;

  const wrapper = e.currentTarget;
  const rect = wrapper.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const pageIndex = parseInt(wrapper.dataset.pageIndex, 10);

  placeSignature(wrapper, pageIndex, x, y, currentSignData);
  exitPlacementMode();
  currentSignData = null;
}

function placeSignature(wrapper, pageIndex, x, y, dataUrl) {
  const DEFAULT_WIDTH = 80;

  const img = document.createElement('img');
  img.src = dataUrl;
  img.style.width = DEFAULT_WIDTH + 'px';
  img.style.height = 'auto';
  img.draggable = false;

  const removeBtn = document.createElement('button');
  removeBtn.className = 'remove-btn';
  removeBtn.textContent = '✕';
  removeBtn.title = '서명 제거';

  const el = document.createElement('div');
  el.className = 'sign-placement';
  el.style.left = (x - DEFAULT_WIDTH / 2) + 'px';
  el.style.top = (y - 20) + 'px';
  el.style.width = DEFAULT_WIDTH + 'px';

  el.appendChild(img);
  el.appendChild(removeBtn);
  wrapper.appendChild(el);

  // Get natural height after image loads for tracking
  let placedHeight = DEFAULT_WIDTH; // fallback
  img.onload = () => {
    placedHeight = img.naturalHeight * (DEFAULT_WIDTH / img.naturalWidth);
    const placement = placements.find(p => p.el === el);
    if (placement) placement.height = placedHeight;
  };

  const placement = {
    pageIndex,
    x: parseFloat(el.style.left),
    y: parseFloat(el.style.top),
    width: DEFAULT_WIDTH,
    height: placedHeight,
    dataUrl,
    el
  };
  placements.push(placement);

  // Remove button
  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    el.remove();
    const idx = placements.indexOf(placement);
    if (idx !== -1) placements.splice(idx, 1);
  });

  // Drag
  makeDraggable(el, wrapper, placement);
}

function makeDraggable(el, wrapper, placement) {
  let dragging = false;
  let startX, startY, origLeft, origTop;

  el.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('remove-btn')) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origLeft = parseFloat(el.style.left) || 0;
    origTop  = parseFloat(el.style.top)  || 0;
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const newLeft = origLeft + dx;
    const newTop  = origTop  + dy;
    el.style.left = newLeft + 'px';
    el.style.top  = newTop  + 'px';
    placement.x = newLeft;
    placement.y = newTop;
  });

  document.addEventListener('mouseup', () => {
    dragging = false;
  });
}

// ===== Add signature button =====
addSignBtn.addEventListener('click', () => {
  if (!pdfDoc) {
    alert('먼저 PDF를 업로드하세요.');
    return;
  }
  openSignModal();
});

// ===== Modal logic =====
function openSignModal() {
  signModalOverlay.classList.add('open');
  // Reset draw canvas
  signCtx.clearRect(0, 0, signCanvas.width, signCanvas.height);
  signCtx.lineWidth = 3;
  signCtx.lineCap = 'round';
  signCtx.lineJoin = 'round';
  signCtx.strokeStyle = '#000';
  uploadedSignDataUrl = null;
  autoSealDataUrl = null;
  uploadPreviewImg.style.display = 'none';
  uploadImgPrompt.style.display = 'block';
  switchTab('draw');
}

function closeSignModal() {
  signModalOverlay.classList.remove('open');
}

modalCancelBtn.addEventListener('click', closeSignModal);

// Close on overlay click
signModalOverlay.addEventListener('click', (e) => {
  if (e.target === signModalOverlay) closeSignModal();
});

// Tabs
document.querySelectorAll('.modal-tab').forEach(tab => {
  tab.addEventListener('click', () => switchTab(tab.dataset.tab));
});

function switchTab(name) {
  activeTab = name;
  document.querySelectorAll('.modal-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === name);
  });
  document.querySelectorAll('.modal-tab-panel').forEach(p => {
    p.classList.remove('active');
  });
  const panel = document.getElementById('tab' + name.charAt(0).toUpperCase() + name.slice(1));
  if (panel) panel.classList.add('active');
}

// Apply button
modalApplyBtn.addEventListener('click', () => {
  let dataUrl = null;

  if (activeTab === 'draw') {
    // Check not blank
    const blank = document.createElement('canvas');
    blank.width = signCanvas.width;
    blank.height = signCanvas.height;
    if (signCanvas.toDataURL() === blank.toDataURL()) {
      alert('서명을 그려주세요.');
      return;
    }
    dataUrl = signCanvas.toDataURL('image/png');
  } else if (activeTab === 'auto') {
    if (!autoSealDataUrl) {
      // Try to generate with current name
      autoSealDataUrl = generateSeal(autoNameInput.value);
    }
    if (!autoSealDataUrl) {
      alert('이름을 입력하고 도장을 생성하세요.');
      return;
    }
    dataUrl = autoSealDataUrl;
  } else if (activeTab === 'upload') {
    if (!uploadedSignDataUrl) {
      alert('이미지를 업로드하세요.');
      return;
    }
    dataUrl = uploadedSignDataUrl;
  }

  if (dataUrl) {
    currentSignData = dataUrl;
    closeSignModal();
    enterPlacementMode();
  }
});

// ===== Draw signature =====
let isDrawing = false;

function getSignPos(e) {
  const rect = signCanvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: clientX - rect.left, y: clientY - rect.top };
}

signCanvas.addEventListener('mousedown', (e) => {
  isDrawing = true;
  const pos = getSignPos(e);
  signCtx.beginPath();
  signCtx.moveTo(pos.x, pos.y);
  e.preventDefault();
});

signCanvas.addEventListener('mousemove', (e) => {
  if (!isDrawing) return;
  const pos = getSignPos(e);
  signCtx.lineTo(pos.x, pos.y);
  signCtx.stroke();
});

signCanvas.addEventListener('mouseup', () => { isDrawing = false; signCtx.closePath(); });
signCanvas.addEventListener('mouseout', () => { if (isDrawing) { isDrawing = false; signCtx.closePath(); } });

signCanvas.addEventListener('touchstart', (e) => {
  isDrawing = true;
  const pos = getSignPos(e);
  signCtx.beginPath();
  signCtx.moveTo(pos.x, pos.y);
  e.preventDefault();
}, { passive: false });

signCanvas.addEventListener('touchmove', (e) => {
  if (!isDrawing) return;
  const pos = getSignPos(e);
  signCtx.lineTo(pos.x, pos.y);
  signCtx.stroke();
  e.preventDefault();
}, { passive: false });

signCanvas.addEventListener('touchend', () => { isDrawing = false; signCtx.closePath(); });

signClearBtn.addEventListener('click', () => {
  signCtx.clearRect(0, 0, signCanvas.width, signCanvas.height);
});

// ===== Auto-generate seal =====
generateSealBtn.addEventListener('click', () => {
  autoSealDataUrl = generateSeal(autoNameInput.value);
});

autoNameInput.addEventListener('input', () => {
  // Auto-preview as they type
  if (autoNameInput.value.trim()) {
    autoSealDataUrl = generateSeal(autoNameInput.value);
  }
});

function generateSeal(nameInput) {
  const label = (nameInput || '서명').trim().replace(/\s/g, '') || '서명';

  const c = autoSealCanvas;
  c.width = 120;
  c.height = 120;
  const cx = c.getContext('2d');
  const red = 'rgba(215, 30, 30, 0.9)';

  cx.clearRect(0, 0, 120, 120);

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

  // Ink texture noise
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

  return c.toDataURL('image/png');
}

// ===== Image upload =====
uploadImgZone.addEventListener('click', () => signImgInput.click());

signImgInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    uploadedSignDataUrl = evt.target.result;
    uploadPreviewImg.src = uploadedSignDataUrl;
    uploadPreviewImg.style.display = 'block';
    uploadImgPrompt.style.display = 'none';
  };
  reader.readAsDataURL(file);
});

// ===== PDF Download (pdf-lib) =====
savePdfBtn.addEventListener('click', async () => {
  if (!pdfBytes) return;

  savePdfBtn.disabled = true;
  savePdfBtn.textContent = '저장 중...';

  try {
    const { PDFDocument } = PDFLib;
    const doc = await PDFDocument.load(pdfBytes);
    const pages = doc.getPages();

    for (const placement of placements) {
      const page = pages[placement.pageIndex];
      if (!page) continue;

      const { width: pdfW, height: pdfH } = page.getSize();

      // Get canvas for this page to know rendered size
      const wrappers = document.querySelectorAll('.pdf-page-wrapper');
      const wrapper = wrappers[placement.pageIndex];
      const canvas = wrapper ? wrapper.querySelector('canvas') : null;
      const canvasWidth  = canvas ? canvas.width  : pdfW * RENDER_SCALE;
      const canvasHeight = canvas ? canvas.height : pdfH * RENDER_SCALE;

      const scaleX = pdfW / canvasWidth;
      const scaleY = pdfH / canvasHeight;

      // Get actual rendered image height from DOM element
      const imgEl = placement.el.querySelector('img');
      const renderedWidth  = imgEl ? imgEl.offsetWidth  : placement.width;
      const renderedHeight = imgEl ? imgEl.offsetHeight : placement.height;

      const pdfImgW = renderedWidth  * scaleX;
      const pdfImgH = renderedHeight * scaleY;

      // Convert dataUrl to Uint8Array
      const base64 = placement.dataUrl.split(',')[1];
      const binary  = atob(base64);
      const bytes   = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

      // Embed image (try PNG first, fall back to JPEG)
      let embeddedImg;
      try {
        embeddedImg = await doc.embedPng(bytes);
      } catch {
        embeddedImg = await doc.embedJpg(bytes);
      }

      // Coordinate conversion: CSS origin is top-left, PDF origin is bottom-left
      const pdfX = placement.x * scaleX;
      const pdfY = pdfH - (placement.y * scaleY) - pdfImgH;

      page.drawImage(embeddedImg, {
        x: pdfX,
        y: pdfY,
        width:  pdfImgW,
        height: pdfImgH
      });
    }

    const savedBytes = await doc.save();
    const blob = new Blob([savedBytes], { type: 'application/pdf' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'signed.pdf';
    a.click();
    URL.revokeObjectURL(url);
  } catch (err) {
    alert('PDF 저장 중 오류가 발생했습니다: ' + err.message);
    console.error(err);
  } finally {
    savePdfBtn.disabled = false;
    savePdfBtn.textContent = 'PDF 저장';
  }
});
