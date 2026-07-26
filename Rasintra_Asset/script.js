/* ==========================================================================
   Rasintra Website Interactivity & Calculations Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle & modal listeners
  initMobileNav();
  initModalListeners();
});

function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const dropdowns = document.querySelectorAll('.nav-links .dropdown');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('active');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    // Close menu on clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
        navLinks.classList.remove('active');
        const icon = toggleBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      }
    });
  }

  // Handle dropdown toggle on mobile touch
  dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('a');
    if (link) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          dropdown.classList.toggle('active');
        }
      });
    }
  });
}

// Format numbers into 1,xxx,xxx Baht format
function formatCurrency(amount) {
  if (isNaN(amount) || amount === null) return '฿0';
  return '฿' + new Intl.NumberFormat('th-TH', { maximumFractionDigits: 0 }).format(amount);
}

function formatNumber(amount) {
  if (isNaN(amount) || amount === null) return '0';
  return new Intl.NumberFormat('th-TH', { maximumFractionDigits: 0 }).format(amount);
}

// Parse comma formatted string into raw number
function parseRawNumber(valStr) {
  if (typeof valStr === 'number') return valStr;
  if (!valStr) return 0;
  const cleanStr = valStr.toString().replace(/,/g, '');
  return parseFloat(cleanStr) || 0;
}

// Automatically format textbox input with commas while typing
function formatInputCurrency(inputEl) {
  if (!inputEl) return;
  const cursorPosition = inputEl.selectionStart;
  const originalLength = inputEl.value.length;
  
  const rawNum = parseRawNumber(inputEl.value);
  if (rawNum === 0 && inputEl.value.trim() === '') {
    inputEl.value = '';
    return;
  }
  
  inputEl.value = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(rawNum);
  
  const newLength = inputEl.value.length;
  const newCursorPosition = cursorPosition + (newLength - originalLength);
  try {
    inputEl.setSelectionRange(newCursorPosition, newCursorPosition);
  } catch (e) {}
}

// ---------------------------------------------------------
// Modal System Functions
// ---------------------------------------------------------
function initModalListeners() {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');

  if (modalClose && modalOverlay) {
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }
}

function closeModal() {
  const modalOverlay = document.getElementById('modal-overlay');
  if (modalOverlay) modalOverlay.classList.remove('active');
}

function openArticleModal(articleId) {
  if (typeof RASINTRA_ARTICLES === 'undefined') return;
  const article = RASINTRA_ARTICLES.find(a => a.id === articleId);
  if (!article) return;

  const modalBody = document.getElementById('modal-body-content');
  const modalOverlay = document.getElementById('modal-overlay');

  if (modalBody && modalOverlay) {
    modalBody.innerHTML = `
      <div style="padding:10px;">
        <span style="color:var(--gold-primary); font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:1px;">${article.category}</span>
        <h2 style="font-size:1.6rem; color:#1a1a1d; margin:8px 0 15px; line-height:1.4;">${article.title}</h2>
        <div style="display:flex; align-items:center; gap:15px; color:#888; font-size:0.85rem; margin-bottom:20px; border-bottom:1px solid #eee; padding-bottom:12px;">
          <span><i class="far fa-calendar-alt" style="color:var(--gold-primary);"></i> ${article.date}</span>
          <span><i class="far fa-clock" style="color:var(--gold-primary);"></i> อ่าน 3 นาที</span>
        </div>
        <div style="width:100%; height:280px; border-radius:12px; overflow:hidden; margin-bottom:20px;">
          <img src="${article.image}" alt="${article.title}" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <div style="color:#444; font-size:0.98rem; line-height:1.8;" class="article-modal-body">
          ${article.content}
        </div>
        <div style="margin-top:30px; padding-top:20px; border-top:1px solid #eee; text-align:center;">
          <a href="contact.html" class="btn-red" style="padding:12px 28px; font-size:0.95rem; text-decoration:none;">
            <i class="fab fa-line"></i> ปรึกษาผู้เชี่ยวชาญ Rasintra ฟรี
          </a>
        </div>
      </div>
    `;
    modalOverlay.classList.add('active');
  }
}

function renderArticlesPage() {
  const container = document.getElementById('articles-grid-container');
  if (!container || typeof RASINTRA_ARTICLES === 'undefined') return;

  container.innerHTML = RASINTRA_ARTICLES.map(art => `
    <article class="card" onclick="openArticleModal('${art.id}')" style="background:#ffffff; border:1px solid rgba(0,0,0,0.08); border-radius:16px; overflow:hidden; box-shadow:0 6px 20px rgba(0,0,0,0.04); cursor:pointer; transition:transform 0.3s ease, box-shadow 0.3s ease;">
      <div style="height:200px; overflow:hidden; position:relative;">
        <img src="${art.image}" alt="${art.title}" style="width:100%; height:100%; object-fit:cover; transition:transform 0.5s ease;">
        <span style="position:absolute; top:12px; left:12px; background:rgba(26,26,29,0.85); color:var(--gold-primary); font-size:0.75rem; padding:4px 10px; border-radius:20px; backdrop-filter:blur(4px);">${art.category}</span>
      </div>
      <div style="padding:22px;">
        <h3 style="font-size:1.15rem; margin:0 0 10px; color:#1a1a1d; line-height:1.4;">${art.title}</h3>
        <p style="color:var(--text-muted); font-size:0.88rem; line-height:1.6; margin-bottom:15px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${art.summary}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #f0f0f0; padding-top:12px; margin-top:10px;">
          <span style="color:#888; font-size:0.8rem;"><i class="far fa-calendar-alt"></i> ${art.date}</span>
          <span style="color:var(--gold-primary); font-weight:600; font-size:0.85rem;">อ่านต่อ <i class="fas fa-chevron-right" style="font-size:0.75rem;"></i></span>
        </div>
      </div>
    </article>
  `).join('');
}

// Open Land Detail Modal
function openLandDetail(landId) {
  const land = RASINTRA_LANDS.find(l => l.id === landId);
  if (!land) return;

  const modalBody = document.getElementById('modal-body-content');
  const modalOverlay = document.getElementById('modal-overlay');

  // Find 3 recommended houses
  const recHouses = RASINTRA_HOUSES.filter(h => land.recommendedHouseIds.includes(h.id));

  let recommendedHousesHTML = recHouses.map(h => `
    <div class="card" onclick="openHouseDetail('${h.id}')" style="cursor:pointer; background:#121215;">
      <div class="card-img-wrapper" style="height:150px;">
        <img src="${h.image}" alt="${h.name}">
      </div>
      <div class="card-content" style="padding:15px;">
        <h4 style="color:#fff; font-size:1.05rem;">${h.name}</h4>
        <p style="color:var(--gold-primary); font-size:0.85rem; margin-bottom:8px;">${h.style}</p>
        <p style="color:var(--text-muted); font-size:0.8rem;">พื้นที่ ${h.area} | ${h.bedrooms} นอน ${h.bathrooms} น้ำ</p>
        <p style="color:var(--gold-light); font-weight:700; margin-top:8px; font-size:0.95rem;">${h.priceDisplay}</p>
      </div>
    </div>
  `).join('');

  modalBody.innerHTML = `
    <div style="margin-bottom:20px;">
      <span class="red-tag" style="margin-bottom:10px;">${land.status}</span>
      <h2 style="font-size:2rem; color:#fff; margin-bottom:5px;">${land.title}</h2>
      <p style="color:var(--gold-primary); font-size:1.1rem;"><i class="fas fa-map-marker-alt"></i> ทำเล: ${land.zone}</p>
    </div>

    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px; margin-bottom:25px;">
      <div style="height:320px; border-radius:12px; overflow:hidden;">
        <img src="${land.image}" alt="${land.title}" style="width:100%; height:100%; object-fit:cover;">
      </div>
      <div style="background:#121215; padding:20px; border-radius:12px; border:1px solid var(--gold-border); display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <h3 style="color:var(--gold-primary); margin-bottom:15px; border-bottom:1px dashed rgba(255,255,255,0.1); padding-bottom:8px;">รายละเอียดที่ดิน</h3>
          <p style="color:#ddd; font-size:0.95rem; margin-bottom:15px;">${land.description}</p>
          <ul style="color:var(--text-muted); font-size:0.9rem; list-style:none; line-height:2;">
            <li><strong>ขนาดเนื้อที่:</strong> ${land.size} (${land.sizeSqWa} ตร.วา)</li>
            <li><strong>ราคาประเมิน/เสนอขาย:</strong> <span style="color:var(--gold-primary); font-weight:bold;">${land.priceDisplay}</span></li>
            <li><strong>เฉลี่ยตารางวาละ:</strong> ${land.pricePerSqWa}</li>
          </ul>
        </div>
        <div style="margin-top:15px;">
          <a href="contact.html?interest=${encodeURIComponent(land.title)}" class="btn-red" style="width:100%; justify-content:center;">สนใจนัดชมที่ดินแปลงนี้</a>
        </div>
      </div>
    </div>

    <!-- Recommended Houses Section (At least 3 houses) -->
    <div style="margin-top:35px; border-top:1px solid rgba(212,175,55,0.2); padding-top:25px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
        <h3 style="color:#fff; font-size:1.4rem;">🏡 แบบบ้านแนะนำที่เหมาะกับที่ดินแปลงนี้ (3 แบบบ้าน)</h3>
        <span style="color:var(--text-muted); font-size:0.85rem;">คลิกเพื่อดูรายละเอียดแปลนบ้าน</span>
      </div>
      <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:15px;">
        ${recommendedHousesHTML}
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');
}

// Open House Detail Modal
function openHouseDetail(houseId) {
  const house = RASINTRA_HOUSES.find(h => h.id === houseId);
  if (!house) return;

  const modalBody = document.getElementById('modal-body-content');
  const modalOverlay = document.getElementById('modal-overlay');

  let highlightsHTML = house.highlights.map(item => `<li style="margin-bottom:6px;"><i class="fas fa-check-circle" style="color:var(--gold-primary);"></i> ${item}</li>`).join('');

  modalBody.innerHTML = `
    <div style="margin-bottom:20px;">
      <span class="red-tag" style="margin-bottom:10px;">${house.style}</span>
      <h2 style="font-size:2rem; color:#fff; margin-bottom:5px;">${house.name}</h2>
      <p style="color:var(--gold-primary); font-size:1.1rem;">ประมาณการราคาก่อสร้างเริ่มต้น: ${house.priceDisplay}</p>
    </div>

    <div style="display:grid; grid-template-columns: 1.2fr 0.8fr; gap:20px; margin-bottom:25px;">
      <div>
        <div style="height:300px; border-radius:12px; overflow:hidden; margin-bottom:15px;">
          <img src="${house.image}" alt="${house.name}" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <h4 style="color:var(--gold-primary); margin-bottom:10px;">แปลนบ้าน (Floor Plan)</h4>
        <div style="height:200px; border-radius:12px; overflow:hidden; border:1px solid var(--gold-border);">
          <img src="${house.planImage}" alt="Plan" style="width:100%; height:100%; object-fit:cover;">
        </div>
      </div>

      <div style="background:#121215; padding:20px; border-radius:12px; border:1px solid var(--gold-border); display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <h3 style="color:var(--gold-primary); margin-bottom:15px; border-bottom:1px dashed rgba(255,255,255,0.1); padding-bottom:8px;">ข้อมูลฟังก์ชันการใช้งาน</h3>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; background:rgba(255,255,255,0.03); padding:12px; border-radius:8px; margin-bottom:15px; text-align:center;">
            <div><strong style="color:var(--gold-primary); font-size:1.2rem; display:block;">${house.area}</strong>พื้นที่ใช้สอย</div>
            <div><strong style="color:var(--gold-primary); font-size:1.2rem; display:block;">${house.bedrooms}</strong>ห้องนอน</div>
            <div><strong style="color:var(--gold-primary); font-size:1.2rem; display:block;">${house.bathrooms}</strong>ห้องน้ำ</div>
            <div><strong style="color:var(--gold-primary); font-size:1.2rem; display:block;">${house.parking}</strong>คันจอดรถ</div>
          </div>
          <h4 style="color:#fff; margin-bottom:8px; font-size:0.95rem;">จุดเด่นสถาปัตยกรรม:</h4>
          <ul style="color:var(--text-muted); font-size:0.88rem; list-style:none; line-height:1.8;">
            ${highlightsHTML}
          </ul>
        </div>
        <div style="margin-top:20px;">
          <a href="contact.html?house=${encodeURIComponent(house.name)}" class="btn-gold" style="width:100%; justify-content:center;">ปรึกษาการปลูกสร้างแบบบ้านนี้</a>
        </div>
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');
}

// ---------------------------------------------------------
// CALCULATORS LOGIC
// ---------------------------------------------------------

// 0. Rent vs Buy Calculator
function calculateRentVsBuy() {
  const rentInput = document.getElementById('rvb-monthly-rent');
  if (!rentInput) return;

  const monthlyRent = parseRawNumber(rentInput.value);
  const years = parseInt(document.getElementById('rvb-years').value) || 20;
  const monthlyMortgage = parseRawNumber(document.getElementById('rvb-monthly-mortgage').value);

  const totalRentPaid = monthlyRent * 12 * years;
  const totalMortgagePaid = monthlyMortgage * 12 * years;

  document.getElementById('res-rvb-total-rent').innerText = formatCurrency(totalRentPaid);
  document.getElementById('res-rvb-total-mortgage').innerText = formatCurrency(totalMortgagePaid);

  const diffMonth = Math.abs(monthlyMortgage - monthlyRent);
  let summary = '';

  if (monthlyMortgage <= monthlyRent) {
    summary = `ค่างวดผ่อนบ้านถูกกว่าค่าเช่า ${formatCurrency(monthlyRent - monthlyMortgage)}/เดือน! การซื้อบ้านและที่ดินจึงคุ้มค่ากว่าอย่างชัดเจน`;
  } else {
    summary = `ค่างวดผ่อนต่างจากค่าเช่าเพียง ${formatCurrency(diffMonth)}/เดือน แต่ทุกงวดที่คุณผ่อนคือการสร้าง "กรรมสิทธิ์" ในบ้านและที่ดินมูลค่า ${formatCurrency(totalMortgagePaid)} ให้กับตัวเองและลูกหลาน!`;
  }

  document.getElementById('res-rvb-summary').innerText = summary;
}

// Global variable to store last calculated schedule data
let currentMortgageSchedule = [];

// 1. Bank Loan Mortgage Calculator (Effective Rate / Reducing Balance)
function calculateMortgage() {
  const loanAmountInput = document.getElementById('loan-amount');
  if (!loanAmountInput) return;

  const loanAmount = parseRawNumber(loanAmountInput.value);
  const interestRate = parseFloat(document.getElementById('interest-rate').value) || 0;
  const loanTermYears = parseInt(document.getElementById('loan-term').value) || 1;

  if (loanAmount <= 0) return;

  const monthlyRate = (interestRate / 100) / 12;
  const totalPayments = loanTermYears * 12;

  let monthlyPayment = 0;
  if (monthlyRate > 0) {
    monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
  } else {
    monthlyPayment = loanAmount / totalPayments;
  }

  // Generate Amortization Schedule (Reducing Balance)
  let remainingBalance = loanAmount;
  let totalInterest = 0;
  currentMortgageSchedule = [];

  const tbody = document.getElementById('mortgage-schedule-tbody');
  let tableRowsHTML = '';

  for (let month = 1; month <= totalPayments; month++) {
    // Standard monthly interest calculation
    const interestPayment = remainingBalance * monthlyRate;
    let principalPayment = monthlyPayment - interestPayment;

    if (remainingBalance < principalPayment || month === totalPayments) {
      principalPayment = remainingBalance;
    }

    remainingBalance -= principalPayment;
    if (remainingBalance < 0) remainingBalance = 0;

    totalInterest += interestPayment;

    currentMortgageSchedule.push({
      month,
      payment: monthlyPayment,
      interest: interestPayment,
      principal: principalPayment,
      balance: remainingBalance
    });

    tableRowsHTML += `
      <tr style="border-bottom:1px solid rgba(0,0,0,0.05); background:${month % 2 === 0 ? 'var(--bg-secondary)' : '#ffffff'};">
        <td style="padding:10px 15px; font-weight:600;">${month}</td>
        <td style="padding:10px 15px;">${formatCurrency(monthlyPayment)}</td>
        <td style="padding:10px 15px; color:var(--red-accent);">${formatCurrency(interestPayment)}</td>
        <td style="padding:10px 15px; color:var(--gold-primary); font-weight:600;">${formatCurrency(principalPayment)}</td>
        <td style="padding:10px 15px; font-weight:600;">${formatCurrency(remainingBalance)}</td>
      </tr>
    `;
  }

  const totalPayable = loanAmount + totalInterest;

  document.getElementById('res-monthly-pay').innerText = formatCurrency(monthlyPayment);
  document.getElementById('res-total-principal').innerText = formatCurrency(loanAmount);
  document.getElementById('res-total-interest').innerText = formatCurrency(totalInterest);
  document.getElementById('res-total-payable').innerText = formatCurrency(totalPayable);

  if (tbody) {
    tbody.innerHTML = tableRowsHTML;
  }
}

// Download Amortization Schedule as Excel/CSV file
function downloadMortgageCSV() {
  if (!currentMortgageSchedule || currentMortgageSchedule.length === 0) return;

  let csvContent = "\uFEFF"; // UTF-8 BOM for Thai support in Excel
  csvContent += "งวดที่,ค่างวด (บาท),ดอกเบี้ย (บาท),เงินต้นที่ชำระ (บาท),เงินต้นคงเหลือ (บาท)\n";

  currentMortgageSchedule.forEach(row => {
    csvContent += `${row.month},${Math.round(row.payment)},${Math.round(row.interest)},${Math.round(row.principal)},${Math.round(row.balance)}\n`;
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `Rasintra_Mortgage_Schedule_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Switch sub-modes inside Yield tab
function switchYieldMode(mode) {
  const mode1 = document.getElementById('yield-mode-1');
  const mode2 = document.getElementById('yield-mode-2');
  const btnYield = document.getElementById('mode-btn-yield');
  const btnPrice = document.getElementById('mode-btn-price');

  if (!mode1 || !mode2) return;

  if (mode === 'calc-price') {
    mode1.style.display = 'none';
    mode2.style.display = 'grid';
    btnYield.className = 'btn-outline-gold';
    btnPrice.className = 'btn-gold';
    calculateTargetPurchasePrice();
  } else {
    mode1.style.display = 'grid';
    mode2.style.display = 'none';
    btnYield.className = 'btn-gold';
    btnPrice.className = 'btn-outline-gold';
    calculateYield();
  }
}

// 2. Investment Yield Calculator Mode 1 (Yield % & Payback Period)
function calculateYield() {
  const propertyPriceInput = document.getElementById('yield-prop-price');
  if (!propertyPriceInput) return;

  const propertyPrice = parseRawNumber(propertyPriceInput.value);
  const monthlyRent = parseRawNumber(document.getElementById('yield-monthly-rent').value);
  const annualExpenses = parseRawNumber(document.getElementById('yield-annual-exp').value);

  if (propertyPrice <= 0) return;

  const annualRentIncome = monthlyRent * 12;
  const grossYield = (annualRentIncome / propertyPrice) * 100;
  
  const netAnnualIncome = annualRentIncome - annualExpenses;
  const netYield = (netAnnualIncome / propertyPrice) * 100;

  // Payback period formula: 100 / grossYield (or propertyPrice / annualRentIncome)
  const paybackYears = grossYield > 0 ? (100 / grossYield).toFixed(1) : 'N/A';

  // Evaluation Rating Badge
  let badgeText = '';
  let badgeBg = '';
  let badgeColor = '#fff';

  if (grossYield < 5) {
    badgeText = '📊 Yield 3-5%: ค่อนข้างต่ำ';
    badgeBg = 'rgba(255, 255, 255, 0.1)';
  } else if (grossYield <= 7) {
    badgeText = '👍 Yield 5-7%: อยู่ในเกณฑ์ดี';
    badgeBg = 'rgba(212, 175, 55, 0.2)';
    badgeColor = 'var(--gold-primary)';
  } else {
    badgeText = '🔥 Yield 7-9%+: ผลตอบแทนดีมาก';
    badgeBg = 'rgba(128, 0, 32, 0.4)';
    badgeColor = '#fff';
  }

  document.getElementById('res-gross-yield').innerText = grossYield.toFixed(2) + ' %';
  document.getElementById('res-net-yield').innerText = netYield.toFixed(2) + ' %';
  document.getElementById('res-annual-income').innerText = formatCurrency(annualRentIncome);
  document.getElementById('res-payback-years').innerText = paybackYears + ' ปี';

  const badgeEl = document.getElementById('res-yield-badge');
  if (badgeEl) {
    badgeEl.innerText = badgeText;
    badgeEl.style.background = badgeBg;
    badgeEl.style.color = badgeColor;
  }
}

// 2. Investment Yield Calculator Mode 2 (Target Purchase Price = Annual Rent / Desired Yield)
function calculateTargetPurchasePrice() {
  const monthlyRent = parseRawNumber(document.getElementById('target-monthly-rent').value);
  const desiredYieldPct = parseFloat(document.getElementById('target-yield-pct').value) || 0;

  if (desiredYieldPct <= 0) return;

  const annualRentIncome = monthlyRent * 12;
  const yieldDecimal = desiredYieldPct / 100;
  
  // Formula: Max Purchase Price = Annual Rent / (Yield % / 100)
  const maxPurchasePrice = annualRentIncome / yieldDecimal;
  const paybackYears = (100 / desiredYieldPct).toFixed(1);

  document.getElementById('res-target-max-price').innerText = formatCurrency(maxPurchasePrice);
  document.getElementById('res-target-annual-rent').innerText = formatCurrency(annualRentIncome);
  document.getElementById('res-target-payback').innerText = paybackYears + ' ปี';

  const summaryText = `หากซื้อไม่เกิน ${formatCurrency(maxPurchasePrice)} และปล่อยเช่าได้ ${formatCurrency(monthlyRent)}/เดือน จะได้ผลตอบแทนจากค่าเช่าประมาณ ${desiredYieldPct}% ต่อปี`;
  document.getElementById('res-target-summary').innerText = summaryText;
}

// Helper for exact decimal formatting (1,xxx.00 บาท)
function formatCurrencyDec(amount) {
  if (isNaN(amount) || amount === null) return '0.00 บาท';
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount) + ' บาท';
}

// 3. Property Transfer Fee Calculator (Official Land Department Format - Image 1, 2, 3)
function calculateTransferFee() {
  const actualInput = document.getElementById('trans-actual');
  if (!actualInput) return;

  const actualPrice = parseRawNumber(actualInput.value);
  const appraisedValue = parseRawNumber(document.getElementById('trans-appraised').value);
  const yearsHeld = parseInt(document.getElementById('trans-years').value) || 1;
  const isBusinessTax = document.getElementById('trans-business-tax').checked;

  // 1. ค่าธรรมเนียมโอน = ราคาประเมิน x 2%
  const transferFee = appraisedValue * 0.02;

  // 2. ภาษีธุรกิจเฉพาะ (SBT 3%) & ภาษีท้องถิ่น (10% ของ SBT = 0.3%) -> รวม 3.3% ของราคาซื้อขาย
  let sbt = 0;
  let localTax = 0;
  let stampDuty = 0;

  if (isBusinessTax) {
    sbt = actualPrice * 0.03;       // ภาษีธุรกิจเฉพาะ 3%
    localTax = sbt * 0.10;          // ภาษีท้องถิ่น 10% ของ SBT (17,100 บาท)
  } else {
    const higherPrice = Math.max(appraisedValue, actualPrice);
    stampDuty = higherPrice * 0.005;
  }

  // 3. ภาษีเงินได้บุคคลธรรมดาหัก ณ ที่จ่าย (สูตรกรมที่ดิน)
  // หักค่าใช้จ่ายเหมาตามปีถือครอง (1 ปี = 92%)
  const deductionPercentages = [0, 92, 84, 77, 71, 65, 60, 55, 50];
  const deductionPct = yearsHeld >= 8 ? 50 : (deductionPercentages[yearsHeld] || 92);

  const netTaxableTotal = appraisedValue * (1 - (deductionPct / 100)); // 3,798,800.40 * 8% = 303,904.032
  const taxableBasePerYear = netTaxableTotal / yearsHeld;               // 303,904.032 / 1

  // ขั้นบันไดภาษีเงินได้บุคคลธรรมดากรมที่ดิน (ไม่มีการยกเว้น 150,000 บาทแรก)
  let taxPerYear = 0;
  if (taxableBasePerYear <= 300000) {
    taxPerYear = taxableBasePerYear * 0.05;
  } else if (taxableBasePerYear <= 500000) {
    taxPerYear = 15000 + (taxableBasePerYear - 300000) * 0.10;
  } else if (taxableBasePerYear <= 750000) {
    taxPerYear = 35000 + (taxableBasePerYear - 500000) * 0.15;
  } else if (taxableBasePerYear <= 1000000) {
    taxPerYear = 72500 + (taxableBasePerYear - 750000) * 0.20;
  } else if (taxableBasePerYear <= 2000000) {
    taxPerYear = 122500 + (taxableBasePerYear - 1000000) * 0.25;
  } else {
    taxPerYear = 372500 + (taxableBasePerYear - 2000000) * 0.30;
  }

  // ภาษีหัก ณ ที่จ่ายรวม = ภาษีต่อปี x จำนวนปีถือครอง (303,904.032 - 300,000 = 3,904.032 * 10% = 390.4 + 15,000 = 15,390.4 -> Math.round/floor)
  const withholdingTax = Math.round(taxPerYear * yearsHeld);

  // ค่าอากร ปก.37 (15 บาท), ค่าคำขอ (15 บาท), ค่าพยาน (20 บาท)
  const pok37 = 15;
  const reqFee = 15;
  const witnessFee = 20;

  const sbtTotal = sbt + localTax;
  const grandTotal = transferFee + withholdingTax + sbtTotal + stampDuty + pok37 + reqFee + witnessFee;

  // DOM Updates matching Image 3 Land Office Slip
  const elActual = document.getElementById('disp-trans-actual');
  if (elActual) elActual.innerText = formatCurrencyDec(actualPrice);

  const elAppraised = document.getElementById('disp-trans-appraised');
  if (elAppraised) elAppraised.innerText = formatCurrencyDec(appraisedValue);

  const elFee = document.getElementById('rec-fee');
  if (elFee) elFee.innerText = formatCurrencyDec(transferFee);

  const elWithholding = document.getElementById('rec-withholding');
  if (elWithholding) elWithholding.innerText = formatCurrencyDec(withholdingTax);

  const elSbt = document.getElementById('rec-sbt');
  if (elSbt) elSbt.innerText = formatCurrencyDec(sbt);

  const elLocal = document.getElementById('rec-local');
  if (elLocal) elLocal.innerText = formatCurrencyDec(localTax);

  const elStamp = document.getElementById('rec-stamp-cash');
  if (elStamp) elStamp.innerText = formatCurrencyDec(stampDuty);

  const elGrand = document.getElementById('rec-grand-total');
  if (elGrand) elGrand.innerText = formatCurrencyDec(grandTotal);

  // Old layout compatibility
  const elOldFee = document.getElementById('res-trans-fee');
  if (elOldFee) elOldFee.innerText = formatCurrencyDec(transferFee);

  const elOldTax = document.getElementById('res-stamp-tax');
  if (elOldTax) elOldTax.innerText = isBusinessTax ? formatCurrencyDec(sbtTotal) + ' (ภาษีธุรกิจเฉพาะ 3.3%)' : formatCurrencyDec(stampDuty) + ' (อากรแสตมป์ 0.5%)';

  const elOldWith = document.getElementById('res-withholding-tax');
  if (elOldWith) elOldWith.innerText = formatCurrencyDec(withholdingTax);

  const elOldTotal = document.getElementById('res-total-transfer-cost');
  if (elOldTotal) elOldTotal.innerText = formatCurrencyDec(grandTotal);

  const elOldHalf = document.getElementById('res-half-split');
  if (elOldHalf) elOldHalf.innerText = formatCurrencyDec(grandTotal / 2) + ' / คน';
}

// ---------------------------------------------------------
// STANDALONE PAGE RENDERERS
// ---------------------------------------------------------

function renderLandDetailPage(landId) {
  const land = RASINTRA_LANDS.find(l => l.id === landId);
  const container = document.getElementById('land-detail-content');
  if (!land || !container) return;

  const recHouses = RASINTRA_HOUSES.filter(h => land.recommendedHouseIds.includes(h.id));

  let recommendedHousesHTML = recHouses.map(h => `
    <a href="house-detail.html?id=${h.id}" target="_blank" class="card" style="text-decoration:none; background:#ffffff; border:1px solid rgba(0,0,0,0.08);">
      <div class="card-img-wrapper" style="height:180px;">
        <img src="${h.image}" alt="${h.name}">
      </div>
      <div class="card-content" style="padding:18px;">
        <h4 style="color:#1a1a1d; font-size:1.1rem; margin-bottom:5px;">${h.name}</h4>
        <p style="color:var(--gold-primary); font-size:0.85rem; margin-bottom:8px;">${h.style}</p>
        <p style="color:var(--text-muted); font-size:0.85rem;">พื้นที่ ${h.area} | ${h.bedrooms} นอน ${h.bathrooms} น้ำ</p>
        <p style="color:var(--gold-primary); font-weight:700; margin-top:10px; font-size:1rem;">${h.priceDisplay}</p>
      </div>
    </a>
  `).join('');

  container.innerHTML = `
    <div style="margin-bottom:25px;">
      <a href="land.html" style="color:var(--gold-primary); text-decoration:none; font-size:0.95rem;"><i class="fas fa-arrow-left"></i> ย้อนกลับไปหน้าที่ดินทั้งหมด</a>
    </div>

    <div style="display:grid; grid-template-columns: 1.2fr 0.8fr; gap:35px; margin-bottom:40px;">
      <div>
        <div style="height:420px; border-radius:16px; overflow:hidden; border:1px solid var(--gold-border); margin-bottom:20px; box-shadow:0 6px 20px rgba(0,0,0,0.05);">
          <img src="${land.image}" alt="${land.title}" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <div style="background:#ffffff; padding:25px; border-radius:16px; border:1px solid rgba(0,0,0,0.08); box-shadow:0 4px 15px rgba(0,0,0,0.03);">
          <h3 style="color:var(--gold-primary); margin-bottom:15px; font-size:1.4rem;">รายละเอียดและทัศนียภาพที่ดิน</h3>
          <p style="color:#444; font-size:1.05rem; line-height:1.8; margin-bottom:20px;">${land.description}</p>
          <div style="position:relative; border-radius:12px; overflow:hidden; border:1px solid var(--gold-border);">
            <video style="width:100%; height:auto; display:block;" controls poster="${land.image}">
              <source src="Video/Video1.mp4" type="video/mp4">
            </video>
          </div>
        </div>
      </div>

      <div style="background:#ffffff; padding:30px; border-radius:16px; border:1px solid var(--gold-border); display:flex; flex-direction:column; justify-content:space-between; height:fit-content; box-shadow:0 6px 20px rgba(0,0,0,0.04);">
        <div>
          <span class="red-tag" style="margin-bottom:15px;">${land.status}</span>
          <h1 style="font-size:2rem; color:#1a1a1d; margin-bottom:10px;">${land.title}</h1>
          <p style="color:var(--gold-primary); font-size:1.1rem; margin-bottom:25px;"><i class="fas fa-map-marker-alt"></i> ทำเล: ${land.zone}</p>
          
          <div style="background:#f8f9fa; border:1px solid rgba(184,134,11,0.25); padding:20px; border-radius:12px; margin-bottom:25px;">
            <div style="margin-bottom:12px; font-size:0.95rem; color:var(--text-muted);">เสนอขายที่ราคา:</div>
            <div style="font-size:2.2rem; font-weight:700; color:var(--gold-primary); margin-bottom:15px;">${land.priceDisplay}</div>
            <ul style="color:#444; font-size:0.95rem; list-style:none; line-height:2.2; border-top:1px dashed rgba(0,0,0,0.1); padding-top:12px;">
              <li><strong>ขนาดเนื้อที่:</strong> ${land.size} (${land.sizeSqWa} ตร.วา)</li>
              <li><strong>เฉลี่ยตารางวาละ:</strong> ${land.pricePerSqWa}</li>
              <li><strong>การถือครอง:</strong> โฉนดพร้อมโอน ปลอดภาระ</li>
            </ul>
          </div>
        </div>

        <div>
          <a href="contact.html?interest=${encodeURIComponent(land.title)}" class="btn-red" style="width:100%; justify-content:center; padding:15px; font-size:1.05rem;">
            <i class="fas fa-calendar-check"></i> นัดหมายชมที่ดินแปลงนี้
          </a>
        </div>
      </div>
    </div>

    <!-- Recommended Houses Section -->
    <div style="margin-top:50px; border-top:1px solid rgba(184,134,11,0.2); padding-top:40px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:25px;">
        <div>
          <span style="color:var(--gold-primary); font-size:0.85rem; text-transform:uppercase; letter-spacing:2px; font-weight:600;">RECOMMENDED VILLAS</span>
          <h2 style="color:#1a1a1d; font-size:1.8rem; margin-top:5px;">🏡 แบบบ้านแนะนำที่เหมาะกับที่ดินแปลงนี้ (3 แบบบ้าน)</h2>
        </div>
        <a href="houses.html" class="btn-outline-gold">ดูแบบบ้านทั้งหมด</a>
      </div>
      <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:20px;">
        ${recommendedHousesHTML}
      </div>
    </div>
  `;
}

function renderHouseDetailPage(houseId) {
  const house = RASINTRA_HOUSES.find(h => h.id === houseId);
  const container = document.getElementById('house-detail-content');
  if (!house || !container) return;

  let highlightsHTML = house.highlights.map(item => `<li style="margin-bottom:10px; font-size:1rem; color:#444;"><i class="fas fa-check-circle" style="color:var(--gold-primary);"></i> ${item}</li>`).join('');

  let floor1HTML = (house.floor1Specs || []).map(item => `<li style="margin-bottom:6px; font-size:0.92rem; color:#444;"><i class="fas fa-check" style="color:var(--gold-primary); font-size:0.8rem;"></i> ${item}</li>`).join('');
  let floor2HTML = (house.floor2Specs || []).map(item => `<li style="margin-bottom:6px; font-size:0.92rem; color:#444;"><i class="fas fa-check" style="color:var(--gold-primary); font-size:0.8rem;"></i> ${item}</li>`).join('');
  let suitableHTML = (house.suitableFor || []).map(item => `<span style="background:rgba(184,134,11,0.08); border:1px solid rgba(184,134,11,0.25); color:#1a1a1d; padding:6px 14px; border-radius:20px; font-size:0.85rem; display:inline-block;"><i class="fas fa-user-check" style="color:var(--gold-primary);"></i> ${item}</span>`).join(' ');

  container.innerHTML = `
    <div style="margin-bottom:25px;">
      <a href="houses.html" style="color:var(--gold-primary); text-decoration:none; font-size:0.95rem;"><i class="fas fa-arrow-left"></i> ย้อนกลับไปหน้าแบบบ้านทั้งหมด</a>
    </div>

    <div style="display:grid; grid-template-columns: 1.2fr 0.8fr; gap:35px;">
      <div>
        <!-- Main Exterior Image -->
        <div style="height:420px; border-radius:16px; overflow:hidden; border:1px solid var(--gold-border); margin-bottom:25px; box-shadow:0 6px 20px rgba(0,0,0,0.05);">
          <img src="${house.image}" alt="${house.name}" style="width:100%; height:100%; object-fit:cover;">
        </div>

        <!-- Description Box -->
        <div style="background:#ffffff; padding:25px; border-radius:16px; border:1px solid rgba(0,0,0,0.08); margin-bottom:25px; box-shadow:0 4px 15px rgba(0,0,0,0.03);">
          <h3 style="color:var(--gold-primary); margin-bottom:12px; font-size:1.3rem;"><i class="fas fa-align-left"></i> แนวคิดและคำอธิบายแบบบ้าน</h3>
          <p style="color:#444; font-size:1.02rem; line-height:1.8;">${house.description || ''}</p>
        </div>

        <!-- Floor Plan Switcher Section -->
        <div style="background:#ffffff; padding:30px; border-radius:16px; border:1px solid rgba(0,0,0,0.08); margin-bottom:25px; box-shadow:0 4px 15px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:10px;">
            <h3 style="color:var(--gold-primary); font-size:1.3rem; margin:0;"><i class="fas fa-layer-group"></i> แปลนบ้านอย่างละเอียด (Floor Plan)</h3>
            
            ${house.id === 'house-1' ? `
            <div style="display:flex; gap:10px;">
              <button id="btn-floor-1" class="btn-gold" style="padding:6px 18px; font-size:0.85rem; border-radius:20px;" onclick="switchFloorPlan(1)">
                ชั้นที่ 1 (1st Floor)
              </button>
              <button id="btn-floor-2" class="btn-outline-gold" style="padding:6px 18px; font-size:0.85rem; border-radius:20px;" onclick="switchFloorPlan(2)">
                ชั้นที่ 2 (2nd Floor)
              </button>
            </div>` : ''}
          </div>

          <div style="border-radius:12px; overflow:hidden; border:1px solid var(--gold-border); box-shadow:0 4px 15px rgba(0,0,0,0.04);">
            <div id="floor-view-1">
              <img src="${house.planImage}" alt="แปลนบ้านชั้นที่ 1" style="width:100%; display:block;">
            </div>
            ${house.id === 'house-1' ? `
            <div id="floor-view-2" style="display:none;">
              <img src="Images/Home Model1/Floor.jpg" alt="แปลนบ้านชั้นที่ 2" style="width:100%; display:block;">
            </div>` : ''}
          </div>
        </div>

        <!-- Floor 1 & Floor 2 Specs Breakdown -->
        ${house.id === 'house-1' ? `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:25px;">
          <div style="background:#ffffff; padding:22px; border-radius:16px; border:1px solid rgba(184,134,11,0.25); box-shadow:0 4px 15px rgba(0,0,0,0.03);">
            <h4 style="color:var(--gold-primary); font-size:1.1rem; margin-bottom:12px; border-bottom:1px dashed rgba(0,0,0,0.1); padding-bottom:8px;">
              <i class="fas fa-home"></i> การจัดพื้นที่ ชั้นที่ 1
            </h4>
            <ul style="list-style:none; padding:0; margin:0;">
              ${floor1HTML}
            </ul>
          </div>

          <div style="background:#ffffff; padding:22px; border-radius:16px; border:1px solid rgba(184,134,11,0.25); box-shadow:0 4px 15px rgba(0,0,0,0.03);">
            <h4 style="color:var(--gold-primary); font-size:1.1rem; margin-bottom:12px; border-bottom:1px dashed rgba(0,0,0,0.1); padding-bottom:8px;">
              <i class="fas fa-bed"></i> การจัดพื้นที่ ชั้นที่ 2
            </h4>
            <ul style="list-style:none; padding:0; margin:0;">
              ${floor2HTML}
            </ul>
          </div>
        </div>` : ''}
      </div>

      <!-- Right Column: Specs & Contact -->
      <div style="background:#ffffff; padding:30px; border-radius:16px; border:1px solid var(--gold-border); display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 6px 20px rgba(0,0,0,0.04); height:fit-content;">
        <div>
          <span class="red-tag" style="margin-bottom:15px;">${house.style}</span>
          <h1 style="font-size:2.2rem; color:#1a1a1d; margin-bottom:10px;">${house.name}</h1>
          <p style="color:var(--gold-primary); font-size:1.05rem; margin-bottom:22px;">ประมาณการราคาก่อสร้างเริ่มต้น: <strong style="font-size:1.6rem; color:var(--gold-primary);">${house.priceDisplay}</strong></p>

          <!-- Key Specs Grid -->
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; background:#f8f9fa; padding:18px; border-radius:12px; border:1px solid rgba(184,134,11,0.25); margin-bottom:25px; text-align:center;">
            <div><strong style="color:var(--gold-primary); font-size:1.3rem; display:block;">${house.area}</strong>พื้นที่ใช้สอย</div>
            <div><strong style="color:var(--gold-primary); font-size:1.3rem; display:block;">${house.bedrooms}</strong>ห้องนอน</div>
            <div><strong style="color:var(--gold-primary); font-size:1.3rem; display:block;">${house.bathrooms}</strong>ห้องน้ำ</div>
            <div><strong style="color:var(--gold-primary); font-size:1.3rem; display:block;">${house.parking}</strong>คันจอดรถ</div>
          </div>

          <!-- Suitable For Badges -->
          ${suitableHTML ? `
          <div style="margin-bottom:25px;">
            <h4 style="color:#1a1a1d; font-size:1rem; margin-bottom:10px;">แบบบ้านนี้เหมาะสำหรับ:</h4>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${suitableHTML}
            </div>
          </div>` : ''}

          <!-- Highlights -->
          <h3 style="color:#1a1a1d; margin-bottom:12px; font-size:1.15rem;"><i class="fas fa-star" style="color:var(--gold-primary);"></i> จุดเด่นของแบบบ้าน</h3>
          <ul style="color:#444; list-style:none; line-height:1.9; margin-bottom:25px;">
            ${highlightsHTML}
          </ul>

          <p style="color:#888; font-size:0.8rem; margin-bottom:20px; font-style:italic;">
            *หมายเหตุ: รายละเอียดแบบบ้านสามารถปรับเปลี่ยนให้เหมาะสมกับขนาดที่ดินและความต้องการของคุณได้
          </p>
        </div>

        <div>
          <a href="contact.html?house=${encodeURIComponent(house.name)}" class="btn-gold" style="width:100%; justify-content:center; padding:15px; font-size:1.05rem;">
            <i class="fas fa-home"></i> ปรึกษาและสั่งสร้างแบบบ้านนี้
          </a>
        </div>
      </div>
    </div>
  `;
}

// Floor Plan Tab Switcher
function switchFloorPlan(floorNum) {
  const f1 = document.getElementById('floor-view-1');
  const f2 = document.getElementById('floor-view-2');
  const btn1 = document.getElementById('btn-floor-1');
  const btn2 = document.getElementById('btn-floor-2');

  if (!f1 || !f2 || !btn1 || !btn2) return;

  if (floorNum === 2) {
    f1.style.display = 'none';
    f2.style.display = 'block';
    btn1.className = 'btn-outline-gold';
    btn2.className = 'btn-gold';
  } else {
    f1.style.display = 'block';
    f2.style.display = 'none';
    btn1.className = 'btn-gold';
    btn2.className = 'btn-outline-gold';
  }
}
