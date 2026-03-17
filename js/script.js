/* =========================================
   ClearKYC V28.2 - FINAL ENGLISH PRODUCTION BUILD
   - Core Logic: Login, Wizard, AI Report
   - Language: Strict English Only
   - Features: V28 Login, Advanced Risk Logic, PDF Gen
   ========================================= */


// =========================================
// 1. CONFIGURATION & DATA
// =========================================

// CONFIG MOVED TO data.js (PRICES, RISK_CONFIG, COUNTRIES)

// =========================================
// 2. STATE MANAGEMENT
// =========================================

let state = {
    modules: { A: true, B: false, C: false, D: false },
    activeCase: null,
    selectedPlan: null,
    bankType: 'private',
    user: null // Will be set on login
};

// =========================================
// 3. INITIALIZATION
// =========================================

window.onload = function () {
    populateCountries();
    populateYears();
    calculateTotal();
    // No I18N application needed - Native English
};

// =========================================
// 4. AUTHENTICATION (V28.2)
// =========================================

function showLoginModal() {
    console.log("showLoginModal called");
    const el = document.getElementById('loginOverlay');
    if (!el) {
        console.error("loginOverlay element not found!");
        return;
    }
    el.classList.remove('hidden');
    // Micro-delay to allow display:flex to apply before opacity transition
    setTimeout(() => {
        el.classList.add('active');
    }, 10);
}

function hideLoginModal() {
    const el = document.getElementById('loginOverlay');
    if (!el) return;
    el.classList.remove('active');
    setTimeout(() => {
        el.classList.add('hidden');
    }, 300); // Matches CSS transition
}

function performSocialLogin(provider) {
    const btn = document.querySelector(`.btn-social-v28[onclick*="${provider}"]`);
    if (btn) btn.innerHTML = `<span class="icon">↻</span> Connecting...`;

    setTimeout(() => {
        performLogin();
    }, 1000);
}

function performLogin() {
    console.log("performLogin called");

    const btn = document.querySelector('.btn-submit-v28');
    if (!btn) {
        console.error("Login button not found with selector .btn-submit-v28");
        return;
    }

    // Simulate Cloudflare Verification
    const dots = document.querySelector('.verify-loading');
    if (dots) {
        dots.innerHTML = '<span style="color:#00C853; font-weight:bold;">✔ Verified</span>';
    }

    const originalText = btn.innerText;
    btn.innerText = "Authenticating...";
    btn.style.opacity = "0.8";

    setTimeout(() => {
        btn.innerText = "Access Granted";
        btn.style.background = "#00C853";
        btn.style.color = "#fff";

        setTimeout(() => {
            console.log("Transitioning to Main App");

            const landing = document.getElementById('landingPage');
            if (landing) landing.style.display = 'none';

            hideLoginModal();

            setTimeout(() => {
                const mainApp = document.getElementById('mainApp');
                if (mainApp) mainApp.classList.remove('hidden');

                // Initialize App State
                const emailInput = document.getElementById('authEmail');
                const email = emailInput ? emailInput.value : "guest@example.com";

                if (typeof state !== 'undefined') {
                    state.user = {
                        name: "Demo User",
                        role: "Relationship Manager",
                        email: email
                    };
                }

                window.scrollTo(0, 0);
                if (typeof goToStep === 'function') goToStep(1);

            }, 300);
        }, 800);
    }, 1200);
}

function goHome() {
    if (confirm("Are you sure you want to exit?")) location.reload();
}



function toggleProfileMenu() {
    const menu = document.getElementById('userDropdown');
    if (menu) menu.classList.toggle('hidden');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const menu = document.getElementById('userDropdown');
    const btn = document.querySelector('.user-pill');
    if (menu && !menu.classList.contains('hidden') && !menu.contains(e.target) && (!btn || !btn.contains(e.target))) {
        menu.classList.add('hidden');
    }
});

// =========================================
// 5. LANDING PAGE INTERACTION
// =========================================

function selectLandingPlan(plan) {
    state.selectedPlan = plan;
    showLoginModal();
}



// =========================================
// 6. WIZARD NAVIGATION & FORM LOGIC
// =========================================

function showFieldError(el, msg) {
    if (!el) return;
    el.classList.add('field-error');
    if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
        el.dataset.oldBorder = el.style.border;
        el.style.border = '1px solid #ff4444';
    }
    let existingMsg = el.parentNode.querySelector('.error-text');
    if (!existingMsg) {
        const span = document.createElement('span');
        span.className = 'error-text';
        span.style.color = '#ff4444';
        span.style.fontSize = '0.8rem';
        span.style.marginTop = '4px';
        span.style.display = 'block';
        span.innerText = msg;
        el.parentNode.appendChild(span);
    }
}

function clearFieldErrors() {
    document.querySelectorAll('.field-error').forEach(el => {
        el.classList.remove('field-error');
        if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
            el.style.border = el.dataset.oldBorder || '1px solid #444';
        }
    });
    document.querySelectorAll('.error-text').forEach(el => el.remove());
}

function showToast(message, isError = false) {
    const toast = document.createElement('div');
    const bgColor = isError ? '#ff4444' : '#D4AF37';
    const textColor = isError ? '#fff' : '#000';
    toast.style.cssText = `position:fixed;bottom:30px;right:30px;background:${bgColor};color:${textColor};padding:14px 22px;border-radius:8px;font-weight:bold;z-index:99999;font-size:0.9rem;box-shadow:0 4px 20px rgba(0,0,0,0.5);transition:opacity 0.5s ease;`;
    toast.innerHTML = isError ? `&#9888; ${message}` : `&#10003; ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 600); }, 3200);
}

function validateStep3() {
    clearFieldErrors();
    let isValid = true;
    let firstErrorMsg = "";

    function checkReq(idName, isNameAttr = false, customMsg = "Required") {
        let el = isNameAttr ? document.querySelector(`[name="${idName}"]`) : document.getElementById(idName);
        if (!el) return true;
        if (el.type === 'radio' || el.type === 'checkbox') {
            let siblings = isNameAttr ? document.getElementsByName(idName) : [el];
            if (!Array.from(siblings).some(r => r.checked)) {
                showFieldError(el.closest('.form-group') || el.parentNode, customMsg);
                if (!firstErrorMsg) firstErrorMsg = customMsg;
                return false;
            }
            return true;
        } else {
            if (!el.value || el.value.trim() === '') {
                showFieldError(el, customMsg);
                if (!firstErrorMsg) firstErrorMsg = customMsg;
                return false;
            }
            return true;
        }
    }

    // 1. Basic Identity
    if (!checkReq('firstName', false, 'First Name is required')) isValid = false;
    if (!checkReq('lastName', false, 'Last Name is required')) isValid = false;
    if (!checkReq('nationality', false, 'Nationality is required')) isValid = false;
    if (!checkReq('residence', false, 'Residence is required')) isValid = false;
    if (!checkReq('depositRange', true, 'Deposit Range is required')) isValid = false;

    // 2. SOW
    const isSal = document.getElementById('checkSalary')?.checked;
    const isBiz = document.getElementById('checkBusiness')?.checked;
    const isInv = document.getElementById('checkInvest')?.checked;
    const isGift = document.getElementById('checkGift')?.checked;

    if (!isSal && !isBiz && !isInv && !isGift) {
        showFieldError(document.getElementById('checkSalary').closest('.sow-section').parentNode, 'Select at least one Source of Wealth');
        if (!firstErrorMsg) firstErrorMsg = 'Please select at least one Source of Wealth';
        isValid = false;
    }

    if (isSal) {
        if (!checkReq('salaryCompany', true, 'Company is required')) isValid = false;
        if (!checkReq('salaryPosition', true, 'Position is required')) isValid = false;
        if (!checkReq('salaryIndustry', true, 'Industry is required')) isValid = false;
        if (!checkReq('salaryRange', true, 'Annual Income is required')) isValid = false;
    }

    if (isBiz) {
        if (!checkReq('bizCompany', true, 'Company is required')) isValid = false;
        if (!checkReq('bizShare', true, 'Share % is required')) isValid = false;
        if (!checkReq('bizTurnover', true, 'Turnover is required')) isValid = false;
    }

    if (isInv) {
        if (!checkReq('investStatus_1', true, 'Select Status')) isValid = false;
        if (!checkReq('investType_1', true, 'Select Type')) isValid = false;
        if (!checkReq('investValue', true, 'Estimated Value required')) isValid = false;
    }

    const wsSec = document.getElementById('wealthStorySection');
    if (wsSec && !wsSec.classList.contains('hidden')) {
        if (!checkReq('firstGold', false, 'First Pot of Gold is required')) isValid = false;
        if (!checkReq('wealthGrowth', false, 'Wealth Growth Journey is required')) isValid = false;
    }

    if (!isValid) {
        showToast(firstErrorMsg, true);
        return;
    }
    
    goToStep(4);
}

function goToStep(n) {
    // Skip Document Upload (Step 4) completely if only Module A is selected
    if (n === 4 && !state.modules.B) {
        showConfirmModal();
        return;
    }
    document.querySelectorAll('.wizard-step').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById(`step${n}`);
    if (target) target.classList.remove('hidden');

    // Update Progress Bar
    for (let i = 1; i <= 5; i++) {
        let el = document.getElementById(`p-step${i}`);
        if (el) {
            if (i <= n) el.classList.add('active');
            else el.classList.remove('active');
        }
    }

    // Step 4 Layout Routing
    if (n === 4) {
        const req = document.getElementById('uploadRequired');
        const notReq = document.getElementById('uploadNotRequired');
        if (state.modules.B) {
            if (req) req.classList.remove('hidden');
            if (notReq) notReq.classList.add('hidden');
        } else {
            if (req) req.classList.add('hidden');
            if (notReq) notReq.classList.remove('hidden');
        }
    }

    // DEMO DATA LOGIC
    if (n === 3 && state.user && state.user.email === 'demo@privatebank.com') {
        setTimeout(renderDemoButton, 100);
    }
}

function selectClientType(t, el) {
    document.querySelectorAll('.radio-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');

    const input = el.querySelector('input');
    if (input) input.checked = true;

    state.clientType = t;
}

function selectBank(t, el) {
    state.bankType = t;

    document.querySelectorAll('.bank-card').forEach(c => c.classList.remove('selected'));
    if (el) el.classList.add('selected');

    // Update Step 3 (Profile) specific fields
    const wsSection = document.getElementById('wealthStorySection');
    if (wsSection) {
        if (t === 'private') wsSection.classList.remove('hidden');
        else wsSection.classList.add('hidden');
    }
}

function toggleModule(id, card) {
    const checkbox = document.getElementById(`mod${id}`);

    // Prevent double toggling if clicking directly on checkbox
    if (event.target !== checkbox) {
        checkbox.checked = !checkbox.checked;
    }

    // Update State
    state.modules[id] = checkbox.checked;

    if (checkbox.checked) {
        card.classList.add('selected');
        card.style.borderColor = '#D4AF37';
        card.style.boxShadow = '0 0 30px rgba(212, 175, 55, 0.15)';
    } else {
        card.classList.remove('selected');
        card.style.borderColor = '#333';
        card.style.boxShadow = 'none';
    }

    // Dynamic UI Transformation for Module B
    const modBTitle = document.getElementById('modBTitle');
    const modBDesc = document.getElementById('modBDesc');
    const modBPrice = document.getElementById('modBPrice');
    
    if (modBTitle && modBDesc && modBPrice) {
        if (state.modules.A && state.modules.B) {
            modBTitle.innerText = "Module A+B";
            modBDesc.innerText = "Report Writer + Pre-Screening & Probability Predictor. Analyze hard criteria and score risks against bank standards.";
            modBPrice.innerText = "USD 69.8";
        } else {
            modBTitle.innerText = "B. Success Probability";
            modBDesc.innerText = "Predict approval chances before submission. Analyze hard criteria against bank standards.";
            modBPrice.innerText = "USD 39.9";
        }
    }

    calculateTotal();
}

function calculateTotal() {
    let total = 0;
    if (state.modules.A) total += PRICES.A;
    if (state.modules.B) total += PRICES.B;
    if (state.modules.C) total += PRICES.C;
    if (state.modules.D) total += PRICES.D;

    const totalEl = document.getElementById('totalPrice');
    if (totalEl) {
        totalEl.innerText = `USD ${total.toFixed(2)}`;
        totalEl.parentElement.style.display = 'block';
    }
}

function toggleSowSection(type) {
    const section = document.getElementById(`${type}Details`);
    if (section) section.classList.toggle('hidden');
}

function toggleBasicId() {
    const content = document.getElementById('basicIdContent');
    const arrow = document.getElementById('basicIdArrow');
    if (content) {
        content.classList.toggle('hidden');
        if (content.classList.contains('hidden')) {
            arrow.style.transform = 'rotate(-90deg)';
        } else {
            arrow.style.transform = 'rotate(0deg)';
        }
    }
}

function handleIndustryChange(selectElem) {
    const otherInput = selectElem.nextElementSibling;
    if (selectElem.value === 'Others') {
        otherInput.classList.remove('hidden');
    } else {
        otherInput.classList.add('hidden');
        otherInput.value = '';
    }
}

function togglePropertyDetails(checkboxElem) {
    const block = checkboxElem.closest('.sow-item-block');
    const propDetails = block.querySelector('.property-details');
    if (propDetails) {
        // Handle both checkbox and radio logic for reusability if needed though it's radio now
        if (checkboxElem.checked && checkboxElem.value === 'Property') {
            propDetails.classList.remove('hidden');
        } else {
            propDetails.classList.add('hidden');
            // Clear inputs inside
            propDetails.querySelectorAll('input').forEach(i => i.value = '');
        }
    }
}

function toggleOtherInvest(radioElem) {
    const block = radioElem.closest('.sow-item-block');
    // Find the nearest text input intended for "Other" descriptions
    const otherInput = block.querySelector('input[name^="investTypeOther"]');
    if (otherInput) {
        if (radioElem.checked && radioElem.value === 'Other') {
            otherInput.classList.remove('hidden');
        } else {
            otherInput.classList.add('hidden');
            otherInput.value = '';
        }
    }
}

function handleInvestStatus(radioElem) {
    // We can add logic here if specific fields need to show/hide based on Sold vs Holding.
    // The instructions specified "wrap conditionally based on Sold/Holding", meaning we could 
    // hide the Sale Price value if 'Holding'.
    const block = radioElem.closest('.sow-item-block');
    const propSale = block.querySelector('input[name^="propSale"]');
    if (propSale) {
        if (radioElem.value === 'Holding') {
            propSale.parentElement.style.opacity = '0.5';
            propSale.disabled = true;
            propSale.value = '';
        } else {
            propSale.parentElement.style.opacity = '1';
            propSale.disabled = false;
        }
    }
}

function addAdditional(type) {
    const container = document.getElementById(`${type}Container`);
    if (!container) return;

    // Find the current blocks to determine the next ID
    const currentBlocks = container.querySelectorAll('.sow-item-block');
    const nextIdNum = currentBlocks.length + 1;
    
    // Clone the first block
    const firstBlock = currentBlocks[0];
    const clone = firstBlock.cloneNode(true);
    
    // Update ID
    clone.id = `${type}_${nextIdNum}`;
    
    // Clear all inputs and selects
    clone.querySelectorAll('input').forEach(input => {
        if (input.type === 'checkbox' || input.type === 'radio') {
            input.checked = false;
            // Update names for radio buttons to avoid grouping collisions across clones
            if (input.type === 'radio' && input.name) {
                // e.g. investStatus_1 -> investStatus_2
                const baseName = input.name.replace(/_\d+$/, '');
                input.name = `${baseName}_${nextIdNum}`;
            }
        } else {
            input.value = '';
        }
    });

    clone.querySelectorAll('select').forEach(select => {
        select.value = '';
    });

    // Special reset for Others industry input
    const otherInput = clone.querySelector('input[name="salaryIndustryOther"]');
    if (otherInput) otherInput.classList.add('hidden');

    // Special reset for "Other" Investment details
    const otherInvestInput = clone.querySelector('input[name^="investTypeOther"]');
    if (otherInvestInput) {
        otherInvestInput.classList.add('hidden');
        const baseInvestName = otherInvestInput.name.replace(/_\d+$/, '');
        otherInvestInput.name = `${baseInvestName}_${nextIdNum}`;
    }

    // Special reset for Property details
    const propDetails = clone.querySelector('.property-details');
    if (propDetails) propDetails.classList.add('hidden');

    // Special reset for radio interaction visual states
    const propSale = clone.querySelector('input[name^="propSale"]');
    if (propSale) {
        propSale.parentElement.style.opacity = '1';
        propSale.disabled = false;
    }

    // Update names for checkbox arrays so they don't logically collide if being processed server-side
    // But for DOM manipulation, standardizing names with suffixes helps!
    clone.querySelectorAll('input[type="checkbox"]').forEach(input => {
       if (input.name && input.name.includes('_')) {
           const baseName = input.name.replace(/_\d+$/, '');
           input.name = `${baseName}_${nextIdNum}`;
       }
    });

    // Add Remove Button
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'action-btn secondary';
    removeBtn.innerHTML = '🗑️ Remove';
    removeBtn.style.cssText = 'margin-top: 15px; padding: 6px 15px; font-size: 0.9rem; background: transparent; border: 1px solid #FF3D00; color: #FF3D00; border-radius: 4px; cursor: pointer; float: right;';
    removeBtn.onclick = function() {
        this.closest('.sow-item-block').remove();
    };
    clone.appendChild(removeBtn);

    container.appendChild(clone);
}

function checkSkipLogic() {
    // Show/Hide Doc Sets based on modules
    ['B', 'C', 'D'].forEach(m => {
        const el = document.getElementById(`docSet${m}`);
        if (el) {
            if (state.modules[m]) el.classList.remove('hidden');
            else el.classList.add('hidden');
        }
    });

    // Strategy: If ONLY Module A (Report Writer) is selected, we technically could skip documents
    // However, for V28.2 consistency, we enforce the standard flow: Step 2 -> Step 3 (Profile).
    // The "Skip Logic" functionality is reserved for future "Express Mode" updates.

    // Standard Flow: Move to Step 3 (Client Profile)
    goToStep(3);
}

function addJointApplicant() {
    const applicantBlocks = document.querySelectorAll('.applicant-block');
    const totalApplicants = applicantBlocks.length;
    const nextId = totalApplicants + 1;
    
    // Warn if reaching arbitrary max limit
    if (nextId > 4) {
        alert("Maximum 4 applicants allowed per application via online form.");
        return;
    }

    const firstBlock = applicantBlocks[0];
    const newBlock = firstBlock.cloneNode(true);
    
    newBlock.id = `applicant_${nextId}`;
    newBlock.style.marginTop = "40px";
    newBlock.style.borderTop = "2px dashed #D4AF37";
    newBlock.style.paddingTop = "30px";

    // Update section 2.1 Title for visual distinction
    const title = newBlock.querySelector('.form-section-title');
    if (title) {
        title.innerHTML = `2.1 Basic Identity - Joint Applicant #${nextId} <span style="font-size: 0.8rem; color: #888; font-weight: normal; margin-left: 10px;">(Optional)</span>`;
        // Remove the onclick for the clone to avoid complex toggle bugs with duplicated IDs, or update the logic.
        // For simplicity, we keep it expanded.
        title.removeAttribute('onclick');
        const content = newBlock.querySelector('#basicIdContent');
        if (content) {
            content.id = `basicIdContent_${nextId}`;
            content.classList.remove('hidden');
        }
    }

    // Clear string/text inputs
    newBlock.querySelectorAll('input[type="text"], input[type="number"], select').forEach(input => {
        input.value = '';
    });

    // Clear checkboxes and radios
    newBlock.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(input => {
        input.checked = false;
        if (input.name) {
            // Suffix the name so it doesn't group with Applicant 1
            input.name = `${input.name}_App${nextId}`;
        }
    });

    // The addAdditional buttons should technically target this applicant's containers.
    // For simplicity, since the IDs inside the clone are identical to applicant_1,
    // we should randomize or suffix them to prevent querySelector collisions when click addAdditional.
    const containers = ["employeeContainer", "businessContainer", "investorContainer"];
    containers.forEach(c => {
        const elem = newBlock.querySelector(`#${c}`);
        if(elem) {
            elem.id = `${c}_App${nextId}`;
            // Find the Add button immediately after and update its onclick
            const btn = elem.nextElementSibling;
            if(btn && btn.tagName === 'BUTTON') {
                 // Change onclick="addAdditional('employee')" to "addAdditional('employee_App2')"
                 const oldArgs = btn.getAttribute('onclick');
                 if(oldArgs) {
                     btn.setAttribute('onclick', oldArgs.replace("')", `_App${nextId}')`));
                 }
            }
        }
    });

    // Reset collapsible SOW sections to hidden
    const details = ["salaryDetails", "businessDetails", "investDetails", "giftDetails"];
    details.forEach(d => {
        const elem = newBlock.querySelector(`#${d}`);
        if(elem) {
            elem.id = `${d}_App${nextId}`;
            elem.classList.add('hidden');
        }
    });

    // Update the onchange toggles for SOW checkboxes
    const checkboxes = {
        "checkSalary": "salary",
        "checkBusiness": "business",
        "checkInvest": "invest",
        "checkGift": "gift"
    };
    for (const [id, type] of Object.entries(checkboxes)) {
        const checkbox = newBlock.querySelector(`#${id}`);
        if(checkbox) {
            checkbox.id = `${id}_App${nextId}`;
            checkbox.setAttribute('onchange', `document.getElementById('${type}Details_App${nextId}').classList.toggle('hidden')`);
        }
    }

    // Append the newly formed block above the "Add joint applicant" button
    const btnContainer = document.querySelector('button[onclick="addJointApplicant()"]');
    btnContainer.parentElement.insertBefore(newBlock, btnContainer);
}

function uploadSim(btn) {
    btn.innerText = "Uploading...";
    setTimeout(() => {
        btn.innerText = "✅ Done";
        btn.classList.add('done');
    }, 600);
}

// =========================================
// 7. AI & RISK ALGORITHM
// =========================================

function calculateAdvancedRisk() {
    let score = 100;
    const deductions = [];
    let isKillSwitch = false;
    let status = 'low'; // low, med, high, suspend
    let countryRiskLevel = 0; // For UI display logic only (0=Low, 1=Med, 2=High)
    let industryRiskLevel = 0;

    // 0. Empty Data Check (Critical)
    const natInput = document.getElementById('nationality');
    const indInput = document.getElementById('salaryIndustry');
    const bizInput = document.getElementById('bizNature');

    const countryVal = (natInput?.value || "").trim().toLowerCase();
    const indVal = (indInput?.value || bizInput?.value || "").trim().toLowerCase();

    if (!countryVal && !indVal) {
        return {
            score: 0,
            deductions: ["NO DATA PROVIDED - Risk Assessment Impossible", "Please complete Client Intake Form"],
            status: 'high',
            isKillSwitch: false,
            countryRiskLevel: 0,
            industryRiskLevel: 0
        };
    }

    // 1. Country Risk (Direct Deduction from Config)
    let countryDeduction = 0;
    if (RISK_CONFIG.countries[countryVal] !== undefined) {
        const riskVal = RISK_CONFIG.countries[countryVal];
        if (riskVal >= 100) {
            isKillSwitch = true;
            deductions.push(`JURISDICTION BLACKLISTED: ${countryVal.toUpperCase()} (KILL SWITCH)`);
            countryRiskLevel = 3;
        } else if (riskVal > 0) {
            countryDeduction = riskVal;
            score -= riskVal;
            deductions.push(`Jurisdiction Risk (${countryVal.toUpperCase()}): -${riskVal}`);
            // Map to UI Level
            if (riskVal >= 20) countryRiskLevel = 2; // High
            else if (riskVal >= 5) countryRiskLevel = 1; // Med
        }
    }

    // 2. Industry Risk (Keyword Matching)
    let industryDeduction = 0;
    let matchedInd = null;
    Object.keys(RISK_CONFIG.industries).forEach(key => {
        if (indVal.includes(key)) {
            const riskVal = RISK_CONFIG.industries[key];
            if (riskVal > industryDeduction) {
                industryDeduction = riskVal;
                matchedInd = key;
            }
        }
    });

    if (industryDeduction > 0) {
        score -= industryDeduction;
        deductions.push(`High Risk Industry (${matchedInd.toUpperCase()}): -${industryDeduction}`);

        // Kill Switch for Critical Industries
        if (industryDeduction >= 40) {
            isKillSwitch = true;
            deductions.push("CRITICAL INDUSTRY RISK: AUTOMATIC REJECTION");
            industryRiskLevel = 2; // High
        } else if (industryDeduction >= 15) {
            industryRiskLevel = 2; // High
        } else {
            industryRiskLevel = 1; // Med
        }
    }

    // 3. Client Type / Entity Risk
    if (state.clientType === 'corporate') {
        const corpDeduction = 5; // Operating Co / Offshore structure assumption
        score -= corpDeduction;
        deductions.push(`Corporate Entity Structure: -${corpDeduction}`);
    }

    // 4. PEP Screening (Removed from UI, assuming default Clean/0)

    // 5. Documentation Gaps
    const missingDocs = document.querySelectorAll('#step4 .btn-upload:not(.done)').length;
    if (missingDocs > 0) {
        const penalty = missingDocs * 2;
        score -= penalty;
        deductions.push(`Missing Supporting Documents (${missingDocs}): -${penalty}`);
    }

    // 6. Module C Booster
    if (state.modules.C && !isKillSwitch) {
        // Logic Audit adds confidence
        const booster = 5;
        score += booster;
        if (score > 100) score = 100;
        // removing the deduction push, this is a silent boost or maybe positive note?
        // Let's not push positive notes to deductions list to keep it clean, or push as green?
        // deductions.push("Module C Logic Audit: +5 (Confidence Boost)"); 
    }

    // Final Status Logic (Risk Dominance)
    // 1. Calculate Score-based Status
    let scoreStatus = 'low';
    if (isKillSwitch) {
        scoreStatus = 'suspend';
    } else if (score < 60) {
        scoreStatus = 'high';
    } else if (score < 90) { // Tightened threshold from 85 to 90
        scoreStatus = 'med';
    }

    // 2. Determine Highest Component Risk
    // Levels: 0=Low, 1=Med, 2=High, 3=Suspend
    let maxRiskLevel = 0;
    if (scoreStatus === 'med') maxRiskLevel = Math.max(maxRiskLevel, 1);
    if (scoreStatus === 'high') maxRiskLevel = Math.max(maxRiskLevel, 2);
    if (scoreStatus === 'suspend') maxRiskLevel = 3;

    maxRiskLevel = Math.max(maxRiskLevel, countryRiskLevel, industryRiskLevel);

    // PEP / High Risk Screens were removed from UI but conceptually apply to maxRiskLevel if present.

    // 3. Map back to Status String
    if (maxRiskLevel >= 3 || isKillSwitch) {
        status = 'suspend';
        score = 0; // Force 0 if suspended
    } else if (maxRiskLevel === 2) {
        status = 'high';
    } else if (maxRiskLevel === 1) {
        status = 'med';
    } else {
        status = 'low';
    }

    return { score: Math.max(0, score), deductions, status, isKillSwitch, countryRiskLevel, industryRiskLevel };
}

function runSimulation() {
    const btn = document.querySelector('.loading-trigger');
    if (btn) btn.innerHTML = '<span class="spinner-border"></span> AI Processing...';

    goToStep(5);

    const loader = document.querySelector('.result-loader');
    const content = document.getElementById('resultContent');
    if (loader) loader.classList.remove('hidden');
    if (content) content.classList.add('hidden');

    setTimeout(() => {
        if (loader) loader.classList.add('hidden');
        if (content) content.classList.remove('hidden');

        const data = calculateAdvancedRisk();
        renderPremiumReport(data);

        if (btn) btn.innerHTML = 'Generate Result';
    }, 2500);
}

function renderPremiumReport(data) {
    const { score, deductions, status, isKillSwitch, countryRiskLevel, industryRiskLevel } = data;

    // --- CORROBORATION LOGIC ---
    // Generate Corroboration suggestions dynamically based on ticked SOW checkboxes
    const corrList = document.getElementById('corroborationList');
    if (corrList) {
        let suggestions = [];
        const checkedSalary = document.querySelector('input[id^="checkSalary"]')?.checked;
        const checkedBiz = document.querySelector('input[id^="checkBusiness"]')?.checked;
        const checkedInv = document.querySelector('input[id^="checkInvest"]')?.checked;
        const checkedGift = document.querySelector('input[id^="checkGift"]')?.checked;

        if (checkedSalary) suggestions.push("Latest 3 Months Payslip", "Tax Return / Assessment");
        if (checkedBiz) suggestions.push("Business Registration (BR) / Certificate of Incorporation", "Audited Financial Statements (Last 1-2 Yrs)");
        if (checkedInv) suggestions.push("Brokerage Statements (Latest 3 Months)", "Property Sales and Purchase Agreement");
        if (checkedGift) suggestions.push("Deed of Gift / Grant of Probate", "Proof of Donor's SOW");
        
        if (suggestions.length === 0) suggestions.push("Standard Identification Setup (ID & Address Proof).");
        
        corrList.innerHTML = suggestions.map(s => `<li>${s}</li>`).join('');
    }
    // ---------------------------

    const headerContent = document.querySelector('.rh-top h1');
    const dlGoogleBtn = document.getElementById('dlGoogleBtn');
    const gaugeWrapper = document.getElementById('gaugeWrapper');
    const riskBreakdown = document.querySelector('.risk-breakdown-grid');
    const inconst = document.getElementById('inconsistencySection');
    const tDoc = document.getElementById('tableDocumentsWrapper');
    const tGgl = document.getElementById('tableGoogleWrapper');

    if (!state.modules.B) {
        // === PLAN A ONLY LOGIC ===
        if (headerContent) headerContent.innerText = "Report is Ready";
        if (dlGoogleBtn) dlGoogleBtn.style.display = "none";
        
        // Hide Traffic Light components & Inconsistencies & Tables
        if (gaugeWrapper) gaugeWrapper.style.visibility = 'hidden';
        if (riskBreakdown) riskBreakdown.style.display = 'none';
        if (inconst) inconst.style.display = 'none';
        if (tDoc) tDoc.style.display = 'none';
        if (tGgl) tGgl.style.display = 'none';

        // Fake Credit Deduction Log
        console.log("Plan A Report Built. Credits Deducted: 1");

    } else {
        // === PLAN A+B LOGIC ===
        if (headerContent) headerContent.innerText = "Analysis Complete";
        if (dlGoogleBtn) dlGoogleBtn.style.display = "inline-block";
        
        // Show Traffic Light components & Inconsistencies & Tables
        if (gaugeWrapper) gaugeWrapper.style.visibility = 'visible';
        if (riskBreakdown) riskBreakdown.style.display = 'grid';
        if (inconst) inconst.style.display = 'block';
        if (tDoc) tDoc.style.display = 'block';
        if (tGgl) tGgl.style.display = 'block';

        console.log("Plan A+B Built. Credits Deducted: 2");
    }

    // Default Risk Traffic Light computations
    let statusText = state.modules.B ? "Application Ready" : "Report Saved";
    let statusColor = "low";
    let probability = state.modules.B ? "High probability of approval" : "KYC Document Corroboration Pack Ready";
    let mainColor = "#00C853";

    if (state.modules.B) {
        if (status === 'med') {
            statusText = "Review Required";
            statusColor = "med";
            probability = "Manual review needed (Missing docs or logic gap)";
            mainColor = "#FFD600";
        } else if (status === 'high') {
            statusText = "High Risk Warning";
            statusColor = "high";
            probability = "Enhanced Due Diligence (EDD) Required";
            mainColor = "#FF9100";
        } else if (status === 'suspend') {
            statusText = "Application Blocked";
            statusColor = "suspend";
            probability = "Critical Risk Detected - Immediate Rejection";
            mainColor = "#FF3D00";
        }
    }

    // Header Status
    const headerStatus = document.getElementById('resStatus');
    if (headerStatus) {
        headerStatus.innerText = statusText;
        headerStatus.className = `res-status-text ${statusColor}`;
    }

    const headerProb = document.getElementById('resProb');
    if (headerProb) {
        headerProb.innerText = probability;
        headerProb.style.color = mainColor;
    }

    // Gauge & Score
    const gauge = document.getElementById('resGauge');
    const scoreText = document.getElementById('resScore');
    if (gauge) {
        gauge.style.borderColor = mainColor;
        gauge.style.boxShadow = `0 0 20px ${mainColor}40`;
    }
    if (scoreText) {
        scoreText.innerText = score;
        scoreText.style.color = mainColor;
    }

    // Breakdown Cards
    const cRiskText = ['Low', 'Medium', 'High', 'Blacklist'][countryRiskLevel];
    const cRiskClass = ['low', 'med', 'high', 'suspend'][countryRiskLevel];
    updateRiskCard('rc-country', cRiskText, cRiskClass);

    const iRiskText = ['Low', 'Medium', 'High'][industryRiskLevel] || 'Low';
    const iRiskClass = ['low', 'med', 'high'][industryRiskLevel] || 'low';
    updateRiskCard('rc-industry', iRiskText, iRiskClass);

    const pep = false; // Check PEP was removed from UI
    updateRiskCard('rc-screening', 'Clean', 'low');

    // Deductions
    const dedList = document.getElementById('deductionList');
    if (dedList) {
        dedList.innerHTML = deductions.length > 0
            ? deductions.map(d => `<li>${d}</li>`).join('')
            : `<li style="color:#666;">No negative signals detected.</li>`;
    }

    // Action Button
    const actBtn = document.getElementById('finalActionBtn');
    if (actBtn) {
        // Remove existing event listeners by cloning
        const newBtn = actBtn.cloneNode(true);
        actBtn.parentNode.replaceChild(newBtn, actBtn);

        // Bind new PDF generation
        newBtn.innerText = "Download KYC Report (PDF)";
        newBtn.style.background = "#00C853";
        newBtn.onclick = () => generateKYCReportPDF(data, newBtn);
    }
}

function updateRiskCard(id, text, type) {
    const el = document.getElementById(id);
    if (el) {
        el.innerText = text;
        // Reset classes
        el.className = 'rc-val';
        el.classList.add(type);
    }
}

function startNewCase() {
    if (confirm("Start a new case? Current data will be lost.")) {
        resetApp();
        goToStep(1); // Go to Step 1: Case Initialization (id="step1")
    }
}

function resetApp() {
    // 1. Reset State
    state = {
        modules: { A: true, B: false, C: false, D: false },
        activeCase: null,
        selectedPlan: null,
        bankType: 'private',
        user: state.user // Keep logged in user
    };

    // 2. Clear Form Inputs
    document.querySelectorAll('input, textarea, select').forEach(el => {
        if (el.type === 'checkbox' || el.type === 'radio') {
            el.checked = false;
            if (el.name === 'clientType' && el.value === 'personal') el.checked = true;
        } else {
            el.value = '';
        }
    });

    // 3. Reset UI Selections
    document.querySelectorAll('.radio-card, .bank-card, .mod-row').forEach(el => el.classList.remove('selected'));

    const defaultRadio = document.querySelector('.radio-card input[value="personal"]');
    if (defaultRadio) defaultRadio.closest('.radio-card')?.classList.add('selected');

    const defaultBank = document.querySelector('.bank-card[onclick*="private"]');
    if (defaultBank) defaultBank.classList.add('selected');

    // 4. Reset Module Checkboxes
    // Trigger module A selection safely
    const modA = document.querySelector('input[onchange*="toggleModule(\'A\'"]');
    if (modA) {
        modA.checked = true;
        if (typeof toggleModule === 'function') toggleModule('A', modA);
    }

    // 5. Reset Price
    const priceEl = document.getElementById('totalPrice');
    if (priceEl) priceEl.innerText = 'USD 29.90';

    // 6. Reset AI Polish Button
    const polishBtn = document.querySelector('.btn-polish');
    if (polishBtn) polishBtn.innerText = "✨ AI Polish";

    // 7. Reset Upload Buttons
    document.querySelectorAll('.btn-upload').forEach(btn => {
        btn.innerText = "Upload";
        btn.classList.remove('done');
    });

    // 8. Clear Results
    const resContent = document.getElementById('resultContent');
    if (resContent) resContent.classList.add('hidden');

    // Reset Loading Trigger if exists (it might be result-center or similar)
    const loader = document.querySelector('.loading-trigger');
    if (loader) {
        loader.innerHTML = 'Generate Result <div class="spinner"></div>';
        loader.classList.remove('hidden');
    }

    // 9. Reset Steps visual
    document.querySelectorAll('.step-item').forEach((el, index) => {
        if (index === 0) el.classList.add('active');
        else el.classList.remove('active');
    });

    // 10. Hide Kill Msg if shown
    const killMsg = document.getElementById('killMsg');
    if (killMsg) killMsg.classList.add('hidden');
}

async function generateKYCReportPDF(data, btnElement) {
    if (!window.jspdf) {
        alert("PDF Library not loaded. Please try again.");
        return;
    }

    // --- Loading UI Simulation ---
    const originalText = btnElement.innerText;
    btnElement.innerHTML = `Generating PDF... <div class="spinner-border" style="width: 1rem; height: 1rem; border-width: 0.2em; display: inline-block; vertical-align: middle; margin-left: 5px;"></div>`;
    btnElement.disabled = true;

    await new Promise(r => setTimeout(r, 2000));

    // --- Data Extraction ---
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'pt', 'a4');
    
    // Theme colors
    const primaryColor = [20, 20, 20];
    const goldColor = [212, 175, 55];

    // Client IDs
    const clientType = state.clientType === 'corporate' ? "Corporate" : "Individual";
    const firstName = document.getElementById('firstName')?.value || "";
    const lastName = document.getElementById('lastName')?.value || "";
    const fullName = [firstName, lastName].filter(Boolean).join(" ") || "Client Entity";
    
    // Safety check for empty strings causing double commas elsewhere
    const cleanStr = (str) => str ? str.toString().trim() : "N/A";
    
    const nationality = cleanStr(document.getElementById('nationality')?.value);
    const residence = cleanStr(document.getElementById('residence')?.value);
    const yob = cleanStr(document.getElementById('yob')?.value);
    
    // Mocks
    const dob = `01-01-${yob}`;
    const passportNo = "A123456789";
    const dateOfReport = new Date().toISOString().split('T')[0];

    // ---------------------------------------------------------
    // PAGE 1: Bank KYC Report Format V1
    // ---------------------------------------------------------
    
    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(...primaryColor);
    doc.text("Bank KYC Report", 40, 60);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Generated by ClearKYC AI System", 40, 75);

    // Section 1: Report Administration
    doc.setFontSize(14);
    doc.setTextColor(...goldColor);
    doc.text("1. Report Administration", 40, 110);

    doc.autoTable({
        startY: 125,
        theme: 'grid',
        headStyles: { fillColor: primaryColor, textColor: 255, halign: 'center' },
        bodyStyles: { textColor: 50 },
        head: [['Date of Report', 'Client Name']],
        body: [
            [dateOfReport, fullName]
        ],
    });

    // Section 2: Entity & Ownership Identification
    let currentY = doc.lastAutoTable.finalY + 30;
    doc.setFontSize(14);
    doc.setTextColor(...goldColor);
    doc.text("2. Entity & Ownership Identification", 40, currentY);
    
    doc.setFontSize(12);
    doc.setTextColor(...primaryColor);
    doc.text("2.1 Client Identification", 40, currentY + 20);

    doc.autoTable({
        startY: currentY + 30,
        theme: 'grid',
        headStyles: { fillColor: primaryColor, textColor: 255 },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 160 } },
        body: [
            ['Client Type', clientType],
            ['Full Legal Name', fullName],
            ['Nationality / Jurisdiction', nationality],
            ['Date of Birth / Incorporation', dob],
            ['Passport / Reg Number', passportNo],
            ['Residential / Reg Address', residence],
        ],
    });

    currentY = doc.lastAutoTable.finalY + 25;
    doc.text("2.2 UBO & Control Structure", 40, currentY);
    
    const uboData = clientType === 'Corporate' 
        ? [['1', fullName, 'Direct Owner', '100%']] 
        : [['1', fullName, 'Self', '100%']];

    doc.autoTable({
        startY: currentY + 15,
        theme: 'grid',
        headStyles: { fillColor: [240, 240, 240], textColor: 0 },
        head: [['No.', 'Name of UBO', 'Role / Title', 'Ownership %']],
        body: uboData,
    });

    // ---------------------------------------------------------
    // PAGE 2: Executive Summary & Financial Journey
    // ---------------------------------------------------------
    doc.addPage();
    currentY = 60;
    
    doc.setFontSize(14);
    doc.setTextColor(...goldColor);
    doc.text("3. Executive Summary & Financial Journey", 40, currentY);

    // Dynamic SOW Analysis
    const isEmp = document.getElementById('checkSalary')?.checked;
    const isBiz = document.getElementById('checkBusiness')?.checked;
    const isInv = document.getElementById('checkInvest')?.checked;
    
    let sowArr = [];
    if (isEmp) sowArr.push("Salary");
    if (isBiz) sowArr.push("Business Profits");
    if (isInv) sowArr.push("Investment Returns");
    
    const sowStr = sowArr.length > 0 ? sowArr.join(', ') : "General Savings";
    
    // Grab elements from Timeline arrays (taking [0] as primary for the summary)
    const empRole = document.querySelector('input[name="salaryPosition"]')?.value || "Professional";
    const bizRole = document.querySelector('input[name="bizPosition"]')?.value || "Owner";
    const primaryRole = isBiz ? bizRole : (isEmp ? empRole : "Investor");
    
    // Mapped total Net Worth String logic (just for summary)
    const netStr = document.getElementById('depositAmt')?.value || "1,000,000+";

    // 3.1 Exec Summary Paragraph
    doc.setFontSize(12);
    doc.setTextColor(...primaryColor);
    doc.text("3.1 Executive Summary", 40, currentY + 25);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(50);
    const execText = `${fullName} is currently acting as ${primaryRole}. Their major source of wealth is primarily derived from ${sowStr}. The total estimated net worth to be managed is approximately USD ${netStr}.`;
    const splitExec = doc.splitTextToSize(execText, 500);
    doc.text(splitExec, 40, currentY + 45);

    currentY = currentY + 45 + (splitExec.length * 15) + 10;

    // Timeline Table extraction
    let timelineList = [];
    
    if (isEmp) {
        document.querySelectorAll('div[id^="employee_"]').forEach(block => {
            const period = block.querySelector('input[name^="salaryPeriod"]')?.value || "N/A";
            const comp = block.querySelector('input[name^="salaryCompany"]')?.value || document.getElementById('salaryCompany')?.value || "N/A";
            const role = block.querySelector('input[name^="salaryPosition"]')?.value || document.getElementById('salaryPosition')?.value || "N/A";
            const inc = block.querySelector('select[name^="salaryRange"]')?.value || "N/A";
            timelineList.push([period, comp, role, inc]);
        });
    }

    if (isBiz) {
        document.querySelectorAll('div[id^="business_"]').forEach(block => {
            const period = block.querySelector('input[name^="bizPeriod"]')?.value || "N/A";
            const comp = block.querySelector('input[name^="bizCompany"]')?.value || document.getElementById('bizCompany')?.value || "N/A";
            
            const share = block.querySelector('input[name^="bizShare"]')?.value || document.getElementById('bizShare')?.value || "";
            const position = block.querySelector('input[name^="bizPosition"]')?.value || document.getElementById('bizPosition')?.value || "Owner";
            const role = share ? `${position} (${share}%)` : position;

            const inc = block.querySelector('select[name^="bizTurnover"]')?.value || "N/A";
            timelineList.push([period, comp, role, `Turnover: ${inc}`]);
        });
    }

    if (timelineList.length === 0) {
        timelineList.push(["N/A", "No specific active roles provided.", "-", "-"]);
    }

    doc.autoTable({
        startY: currentY,
        theme: 'striped',
        headStyles: { fillColor: goldColor, textColor: 255 },
        head: [['Year / Period', 'Company Name', 'Role & Position', 'Said Annual Income (USD) / Turnover']],
        body: timelineList,
    });

    currentY = doc.lastAutoTable.finalY + 30;

    // 3.2 Narrative Journey
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...primaryColor);
    doc.text("3.2 Client Background Summary & Financial Journey", 40, currentY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(50);
    
    // Narrative Fallback Logic
    const rawNarrative = document.getElementById('sowInput')?.value;
    const fallbackNarrative = `${fullName} has built their wealth primarily through ${sowStr}. They are currently engaged as ${primaryRole} at ${document.getElementById('salaryCompany')?.value || document.getElementById('bizCompany')?.value || 'their respective organization'}.`;
    const narrativeText = rawNarrative ? rawNarrative : fallbackNarrative;
    
    const splitNarrative = doc.splitTextToSize(narrativeText, 500);
    
    // check if it spills off page
    if (currentY + 20 + (splitNarrative.length * 12) > 800) {
        doc.addPage();
        currentY = 40;
    }

    doc.text(splitNarrative, 40, currentY + 20);

    // ---------------------------------------------------------
    // PAGE 3: Net Worth Estimation
    // ---------------------------------------------------------
    doc.addPage();
    currentY = 60;
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(...goldColor);
    doc.text("4. Estimated Net Worth Summary", 40, currentY);

    // Mock/Calc rows
    let propTotal = 0;
    if (isInv) {
        document.querySelectorAll('div[id^="investor_"]').forEach(block => {
            const type = block.querySelector('select[name^="investAssetType"]')?.value;
            if (type === 'property') {
                const val = parseFloat(block.querySelector('input[name^="propCurrentVal"]')?.value) || 0;
                propTotal += val;
            }
        });
    }
    
    const propStr = propTotal > 0 ? `USD ${propTotal.toLocaleString()}` : "N/A";
    const depositDeposit = (document.getElementById('depositAmt')?.value || "0").replace(/[^0-9.-]+/g,"");
    let fakeBankable = parseInt(depositDeposit) || 500000;
    
    const tableNW = [
        ['Bankable', 'Cash deposits & Equities / Funds to be managed', `USD ${fakeBankable.toLocaleString()}`],
        ['Real Estate', 'Real Estate Properties Held', propStr],
        ['Other', 'Alternative investments / Business Equities', `USD ${(fakeBankable * 0.5).toLocaleString()}`],
        ['Liabilities', 'Estimated Mortgages / Loans', `(USD ${(fakeBankable * 0.2).toLocaleString()})`],
    ];

    doc.autoTable({
        startY: currentY + 20,
        theme: 'grid',
        headStyles: { fillColor: primaryColor, textColor: 255 },
        styles: { fontSize: 10 },
        columnStyles: { 0: { fontStyle: 'bold' }, 2: { halign: 'right' } },
        head: [['Category', 'Item / Description', 'Current Value']],
        body: tableNW,
    });

    // --- Save PDF ---
    doc.save(`KYC_Report_${fullName.replace(/\s+/g, '_')}.pdf`);

    // Reset UI
    btnElement.innerText = originalText;
    btnElement.disabled = false;
}

// =========================================
// 8. UTILITIES
// =========================================

function populateCountries() {
    const dataList = document.getElementById('countryList');
    if (!dataList) return;

    dataList.innerHTML = ''; // Clear existing
    COUNTRIES.forEach(c => {
        const option = document.createElement('option');
        option.value = c;
        dataList.appendChild(option);
    });
}

function populateYears() {
    const yearList = document.getElementById('yearList');
    if (!yearList) return;

    yearList.innerHTML = '';
    const currentYear = new Date().getFullYear();
    const endYear = currentYear + 1; // "Next year add one more" -> Current + 1 (e.g., 2026 -> 2027)

    for (let y = endYear; y >= 1900; y--) {
        const option = document.createElement('option');
        option.value = y;
        yearList.appendChild(option);
    }
}
function polishText() {
    const btn = document.querySelector('.btn-polish');
    btn.innerText = "Analyzing...";
    setTimeout(() => {
        let current = document.getElementById('sowInput').value;
        document.getElementById('sowInput').value = `[AI Optimized]: ${current}\n\n>> AI Analysis: Source of Wealth is consistent with selected industry profile.\n>> Suggested Evidence: 6-months Bank Statements, Dividend Vouchers.`;
    }, 1200);
}

function analyzeQuery() {
    const btn = document.querySelector('#rescueField .btn-polish');
    btn.innerText = "Decoding Bank Speak...";
    setTimeout(() => {
        let current = document.getElementById('queryInput').value;
        document.getElementById('queryInput').value = `[AI Analysis]: The bank is questioning the *beneficial ownership structure*, not the source of funds.\n\n>> Recommended Strategy: Provide the Trust Deed and UBO Declaration.`;
        btn.innerText = "🔍 Analyze Intent";
    }, 1500);
}

function downloadPDF() {
    const content = document.getElementById('reportStore').innerHTML;
    const printWindow = window.open('', '', 'height=800,width=800');
    printWindow.document.write('<html><head><title>ClearKYC Report</title>');
    printWindow.document.write('<link rel="stylesheet" href="styles.css">');
    printWindow.document.write('<style>');
    printWindow.document.write(`
        body { font-family: 'Inter', sans-serif; padding: 40px; color: #333; }
        .report-header { border-bottom: 2px solid #D4AF37; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; }
        .report-header h1 { margin: 0; font-size: 24px; color: #0a192f; }
        .report-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .report-table td { padding: 8px; border-bottom: 1px solid #eee; }
        .report-table tr:last-child td { border-bottom: none; }
        .red-text { color: #d32f2f; font-weight: bold; }
        .green-text { color: #388e3c; font-weight: bold; }
        h2, h3, h4 { color: #0a192f; margin-top: 20px; }
        .report-footer { margin-top: 50px; font-size: 12px; color: #666; text-align: center; border-top: 1px solid #eee; padding-top: 20px; }
    `);
    printWindow.document.write('</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(content);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
}

// =========================================
// 9. DEMO DATA FEATURE (Private Bank Demo)
// =========================================

function renderDemoButton() {
    // Only run if specific objects exist to avoid errors
    const step3 = document.getElementById('step3');
    if (!step3) return;

    // Avoid duplicates
    if (document.getElementById('demoDataBtn')) return;

    // Find the header inside Step 3
    const header = step3.querySelector('.step-header');

    if (header) {
        const btn = document.createElement('button');
        btn.id = 'demoDataBtn';
        btn.className = 'action-btn secondary';
        btn.style.marginLeft = 'auto'; // Push to right
        btn.style.background = 'rgba(212, 175, 55, 0.15)';
        btn.style.borderColor = '#D4AF37';
        btn.style.color = '#D4AF37';
        btn.innerHTML = '⚡ Load Demo Data';
        btn.type = 'button'; // Prevent form submit
        btn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            showDemoModal();
        };
        header.style.display = 'flex'; // Ensure flex layout
        header.style.alignItems = 'center';
        header.appendChild(btn);
    }
}

function showDemoModal() {
    // Check if modal exists
    let modal = document.getElementById('demoModal');
    if (!modal) {
        // Create Modal logic
        const overlay = document.createElement('div');
        overlay.id = 'demoModal';
        overlay.className = 'demo-modal-overlay';

        const content = document.createElement('div');
        content.className = 'demo-modal';

        content.innerHTML = `
            <div class="demo-header">
                <h3>Select Demo Profile (${state.clientType === 'corporate' ? 'Corporate' : 'Personal'})</h3>
                <button class="demo-close" onclick="closeDemoModal()">×</button>
            </div>
            <div class="demo-grid" id="demoGrid"></div>
        `;

        overlay.appendChild(content);
        document.body.appendChild(overlay);
        modal = overlay;
    }

    // Safety check for data
    if (typeof DEMO_PROFILES === 'undefined' || !Array.isArray(DEMO_PROFILES)) {
        console.error("DEMO_PROFILES not found in data.js");
        alert("Demo Data Source Missing");
        return;
    }

    // Filter profiles based on current Client Type
    const currentType = state.clientType || 'personal';
    const relevantProfiles = DEMO_PROFILES.filter(p => p.type === currentType);

    const grid = document.getElementById('demoGrid');
    if (relevantProfiles.length === 0) {
        grid.innerHTML = '<div style="padding:20px; color:#666;">No profiles found for this client type.</div>';
    } else {
        grid.innerHTML = relevantProfiles.map(p => `
            <div class="demo-card risk-${p.risk}" onclick="loadDemoProfile(${p.id})">
                <span class="d-name">${p.name}</span>
                <span class="d-meta">${p.nation} • ${p.res}</span>
                <div class="d-tags">
                    <span class="d-tag">${p.sow.toUpperCase()}</span>
                    <span class="d-tag" style="color:${getRiskColor(p.risk)}">${p.risk.toUpperCase()}</span>
                </div>
            </div>
        `).join('');
    }

    modal.style.display = 'flex';
}

function closeDemoModal() {
    const modal = document.getElementById('demoModal');
    if (modal) modal.style.display = 'none';
}

function getRiskColor(risk) {
    if (risk === 'Low') return '#00C853';
    if (risk === 'Med') return '#FFD600';
    if (risk === 'High') return '#FF9100';
    return '#FF3D00';
}

function loadDemoProfile(id) {
    const p = DEMO_PROFILES.find(x => x.id === id);
    if (!p) return;

    // 1. Basic Personal Info
    const nameParts = p.name.split(' ');
    setVal('firstName', nameParts[0] || '');
    setVal('middleName', '');
    setVal('lastName', nameParts.slice(1).join(' ') || '');
    setVal('nationality', p.nation);
    setVal('residence', p.res);
    setVal('yob', p.yob !== 'N/A' ? p.yob : '');

    // 2. Deposit
    clickRadio('depositRange', p.dep);
    if (p.depositAmt) setVal('depositAmt', p.depositAmt);

    // 3. SOW - reset all sections first
    uncheck('checkSalary'); uncheck('checkBusiness'); uncheck('checkInvest'); uncheck('checkGift');
    ['salaryDetails', 'businessDetails', 'investDetails', 'giftDetails'].forEach(sid => {
        const el = document.getElementById(sid);
        if (el) el.classList.add('hidden');
    });

    if (p.sow === 'salary') {
        check('checkSalary');
        const salEl = document.getElementById('salaryDetails');
        if (salEl) salEl.classList.remove('hidden');
        setByName('salaryCompany',  p.company      || '');
        setByName('salaryPosition', p.title        || '');
        setByName('salaryPeriod',   p.salaryPeriod || '');
        setByName('salaryIndustry', p.ind          || '');
        setByName('salaryRange',    p.income       || '');

    } else if (p.sow === 'business') {
        check('checkBusiness');
        const bizEl = document.getElementById('businessDetails');
        if (bizEl) bizEl.classList.remove('hidden');
        setByName('bizCompany',  p.company     || '');
        setByName('bizShare',    p.share       || '');
        setByName('bizPosition', p.bizPosition || 'Founder / Manager');
        setByName('bizPeriod',   p.bizPeriod   || '');
        setByName('bizNature',   p.nature      || '');
        setByName('bizTurnover', p.turn        || '');

    } else if (p.sow === 'invest') {
        check('checkInvest');
        const invEl = document.getElementById('investDetails');
        if (invEl) invEl.classList.remove('hidden');
        if (p.investStatus) clickRadioByName('investStatus_1', p.investStatus);
        if (p.investType)   clickRadioByName('investType_1',   p.investType);
        setByName('investValue',   p.investValue   || '');
        setByName('investCapital', p.investCapital || '');
    }

    // 4. PEP / Adverse Media
    const pepEl = document.getElementById('checkPEP');
    if (pepEl) pepEl.checked = (p.pep === true);
    if (p.news) setVal('negNews', p.news);

    // 5. Wealth Story
    const sowLabels = { salary: 'Employment Income', business: 'Business Ownership', invest: 'Investment Portfolio' };
    const ageApprox = new Date().getFullYear() - (parseInt(p.yob) || 1980);
    setVal('firstGold',    `[Demo] Wealth originated from ${sowLabels[p.sow] || p.sow}.`);
    setVal('wealthGrowth', `[Demo] ${p.name}'s wealth has grown consistently through ${sowLabels[p.sow] || p.sow} over approximately ${Math.max(ageApprox - 22, 5)} years.`);

    closeDemoModal();

    // 6. Gold toast notification
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;bottom:30px;right:30px;background:#D4AF37;color:#000;padding:14px 22px;border-radius:8px;font-weight:bold;z-index:99999;font-size:0.9rem;box-shadow:0 4px 20px rgba(0,0,0,0.5);transition:opacity 0.5s ease;';
    toast.innerHTML = `&#10003; Demo Loaded: <strong>${p.name}</strong> &nbsp;|&nbsp; Expected Risk: <span style="text-transform:uppercase;font-weight:900;">${p.risk}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 600); }, 3200);
}

// Helper Utils
function setVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = val;
}
function check(id) {
    const el = document.getElementById(id);
    if (el) el.checked = true;
}
function uncheck(id) {
    const el = document.getElementById(id);
    if (el) el.checked = false;
}
function clickRadio(name, val) {
    const radios = document.getElementsByName(name);
    for (let r of radios) {
        if (r.value === val) r.checked = true;
    }
}
// Fill first element with matching [name] attribute (input, select, textarea)
function setByName(name, val) {
    const el = document.querySelector(`[name="${name}"]`);
    if (el) el.value = val;
}
// Click a radio button matching both name and value attributes
function clickRadioByName(name, val) {
    const radios = document.getElementsByName(name);
    for (let r of radios) {
        if (r.value === val) { r.checked = true; r.dispatchEvent(new Event('change')); break; }
    }
}

function toggleDonorSow(radioElem) {
    const parent = radioElem.closest('.form-group.full-width');
    const type = radioElem.value;
    
    // Hide all nested sections inside this specific donor block
    parent.querySelectorAll('.donor-sow-fields').forEach(field => {
        field.classList.add('hidden');
    });
    
    // Show the targeted section
    const targetSection = parent.querySelector(`.donor-sow-fields[data-type="${type}"]`);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
}

// =========================================
// 10. CONFIRMATION MODAL & PAYMENT HANDLER
// =========================================
function showConfirmModal() {
    const modal = document.getElementById('confirmModal');
    const nameEl = document.getElementById('confirmPlanName');
    const priceEl = document.getElementById('confirmPlanPrice');

    if (modal && nameEl && priceEl) {
        if (state.modules.A && state.modules.B) {
            nameEl.innerHTML = "Module A+B<br><span style='font-size: 0.85rem; color: #888; font-weight: normal;'>(Report Writer + Pre-Screening Predictor)</span>";
            priceEl.innerText = "USD 898";
        } else {
            nameEl.innerText = "Module A (Report Writer)";
            priceEl.innerText = "USD 299";
        }
        // Use .active class to trigger opacity transition (same pattern as auth-v28-overlay)
        modal.classList.add('active');
    }
}

function hideConfirmModal() {
    const modal = document.getElementById('confirmModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function executeProceed() {
    hideConfirmModal();
    runSimulation();
}
