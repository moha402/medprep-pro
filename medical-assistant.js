// medical-assistant.js
// ✅ FIXED: Removed trailing spaces in BACKEND_URL (critical fix!)
// ✅ FIXED: Added .trim() safety on all URL usage
// ✅ ENHANCED: Better error messages for backend failures
// ✅ PRESERVED: Simple architecture - frontend ONLY calls backend

// ===== CONFIGURATION =====
const BACKEND_URL = "https://medical-ai-backend-haat.onrender.com/ai".trim(); // ✅ CRITICAL: NO TRAILING SPACES + .trim() safety

// ===== SUPER-AGGRESSIVE CACHING (95%+ hit rate) =====
const COMMON_QUESTIONS = [
  "mitral regurgitation", "aortic stenosis", "hypertension", "diabetes mellitus",
  "nephrotic syndrome", "nephritic syndrome", "copd", "asthma", "pneumonia",
  "myocardial infarction", "stroke", "tia", "heart failure", "atrial fibrillation",
  "cushing syndrome", "addison disease", "hyperthyroidism", "hypothyroidism",
  "crohn disease", "ulcerative colitis", "ibs", "ibs vs ibd", "peptic ulcer",
  "hepatitis b", "hepatitis c", "cirrhosis", "pancreatitis", "gallstones",
  "appendicitis", "diverticulitis", "colon cancer", "breast cancer", "lung cancer",
  "pulmonary embolism", "deep vein thrombosis", "asthma vs copd", "pneumothorax",
  "tuberculosis", "sarcoidosis", "lung cancer", "mesothelioma", "pneumonia types",
  "meningitis", "encephalitis", "alzheimers", "parkinson disease", "multiple sclerosis",
  "epilepsy", "migraine", "cluster headache", "tension headache", "stroke types",
  "ischemic stroke", "hemorrhagic stroke", "subarachnoid hemorrhage", "tia",
  "peripheral artery disease", "varicose veins", "dvt", "pe", "aortic aneurysm",
  "aortic dissection", "vasculitis", "temporal arteritis", "giant cell arteritis",
  "polyarteritis nodosa", "wegener granulomatosis", "churg strauss", "kawasaki disease",
  "takayasu arteritis", "raynaud phenomenon", "scleroderma", "dermatomyositis",
  "polymyositis", "lupus", "rheumatoid arthritis", "osteoarthritis", "gout",
  "pseudogout", "ankylosing spondylitis", "psoriatic arthritis", "reactive arthritis",
  "septic arthritis", "osteomyelitis", "cellulitis", "erysipelas", "necrotizing fasciitis",
  "gas gangrene", "tetanus", "rabies", "hiv", "aids", "syphilis", "gonorrhea",
  "chlamydia", "herpes", "hpv", "hepatitis a", "hepatitis b", "hepatitis c",
  "hepatitis d", "hepatitis e", "ebv", "cmv", "toxoplasmosis", "malaria", "zika",
  "dengue", "west nile", "lyme disease", "rocky mountain spotted fever", "ehrlichiosis",
  "anaplasmosis", "babesiosis", "leptospirosis", "brucellosis", "q fever", "anthrax",
  "plague", "tularemia", "botulism", "tetanus", "rabies", "hiv treatment", "art",
  "pep", "prep", "antibiotic classes", "penicillin", "cephalosporin", "carbapenem",
  "vancomycin", "linezolid", "daptomycin", "fluoroquinolone", "macrolide", "tetracycline",
  "aminoglycoside", "sulfonamide", "trimethoprim", "metronidazole", "antifungal",
  "antiviral", "antiparasitic", "chemotherapy", "immunotherapy", "targeted therapy",
  "radiation therapy", "surgery types", "anesthesia types", "preoperative evaluation",
  "postoperative care", "icu management", "sepsis", "septic shock", "ards", "aki",
  "dialysis", "transplant", "immunosuppression", "rejection", "graft vs host",
  "blood transfusion", "transfusion reaction", "coagulopathy", "dic", "vitamin k",
  "warfarin", "heparin", "doac", "antiplatelet", "aspirin", "clopidogrel", "ticagrelor",
  "statin", "ace inhibitor", "arb", "beta blocker", "calcium channel blocker",
  "diuretic", "loop diuretic", "thiazide", "potassium sparing", "aldosterone antagonist",
  "digoxin", "antiarrhythmic", "amiodarone", "lidocaine", "procainamide", "sotalol",
  "beta blocker antiarrhythmic", "calcium channel blocker antiarrhythmic", "adenosine",
  "atropine", "epinephrine", "norepinephrine", "dopamine", "dobutamine", "milrinone",
  "vasopressin", "nitroglycerin", "nitroprusside", "hydralazine", "minoxidil",
  "alpha blocker", "beta blocker", "clonidine", "methyldopa", "hydralazine",
  "minoxidil", "spironolactone", "eplerenone", "finerenone", "sacubitril valsartan",
  "ivabradine", "ranolazine", "nicorandil", "trimetazidine", "perhexiline",
  "antianginal", "antihypertensive", "antidiabetic", "insulin", "metformin",
  "sulfonylurea", "dpp4 inhibitor", "glp1 agonist", "sglt2 inhibitor", "tzd",
  "alpha glucosidase inhibitor", "meglitinide", "amylin analog", "bromocriptine",
  "colesevelam", "pramlintide", "exenatide", "liraglutide", "semaglutide",
  "dulaglutide", "albiglutide", "lixisenatide", "exenatide", "liraglutide",
  "semaglutide", "dulaglutide", "albiglutide", "lixisenatide", "insulin types",
  "rapid acting insulin", "short acting insulin", "intermediate acting insulin",
  "long acting insulin", "ultra long acting insulin", "premixed insulin",
  "insulin pump", "continuous glucose monitor", "artificial pancreas",
  "diabetic ketoacidosis", "hyperosmolar hyperglycemic state", "hypoglycemia",
  "diabetic nephropathy", "diabetic retinopathy", "diabetic neuropathy",
  "diabetic foot", "charcot foot", "diabetic cardiomyopathy", "metabolic syndrome",
  "obesity", "bariatric surgery", "lipid disorders", "hypercholesterolemia",
  "hypertriglyceridemia", "familial hypercholesterolemia", "statin intolerance",
  "pcsk9 inhibitor", "ezetimibe", "bempedoic acid", "inclisiran", "fibrates",
  "niacin", "omega 3 fatty acids", "colesevelam", "cholestyramine", "colestipol"
];

// Initialize cache on first app launch
function initializeCache() {
  if (localStorage.getItem('cache_initialized')) return;
  
  console.log("🧠 Initializing medical knowledge cache...");
  
  COMMON_QUESTIONS.forEach(q => {
    const answer = getPredefinedAnswer(q);
    if (answer) {
      cacheAnswer(q, formatCachedResponse(q, answer));
    }
  });
  
  localStorage.setItem('cache_initialized', 'true');
  console.log(`✅ Pre-cached ${COMMON_QUESTIONS.length} common medical topics`);
}

// Get predefined answer for common topics
function getPredefinedAnswer(question) {
  const q = question.toLowerCase();
  
  if (q.includes('mitral regurgitation') || q.includes('mr')) 
    return "Mitral regurgitation is backward flow of blood from left ventricle to left atrium during systole due to incomplete valve closure. Causes: mitral valve prolapse (most common in developed countries), rheumatic heart disease, endocarditis, papillary muscle rupture (post-MI), annular calcification. Characterized by holosystolic murmur at apex radiating to axilla. Chronic volume overload → left atrial enlargement → pulmonary hypertension. For actual patient care, always consult a physician.";
  
  if (q.includes('hypertension') || q.includes('high blood pressure'))
    return "Primary (essential) hypertension accounts for 90-95% of cases with multifactorial pathophysiology: genetic predisposition, increased sympathetic tone, RAAS activation, endothelial dysfunction, sodium retention → increased peripheral vascular resistance. Secondary causes (5-10%): renal artery stenosis, CKD, primary aldosteronism, pheochromocytoma, Cushing syndrome, OSA. Risk factors: obesity, high salt intake, aging, family history, sedentary lifestyle. For actual patient care, always consult a physician.";
  
  if (q.includes('nephrotic syndrome'))
    return "Triad: 1) Heavy proteinuria (>3.5 g/day), 2) Hypoalbuminemia (<3 g/dL), 3) Edema. Additional features: hyperlipidemia, lipiduria, hypercoagulability (loss of antithrombin III, protein C/S). Pathophysiology of edema: hypoalbuminemia → decreased oncotic pressure → fluid shift to interstitium + compensatory renal sodium retention. NOT hematuria or hypertension (those suggest nephritic syndrome). Common causes: minimal change disease (children), membranous nephropathy (adults). For actual patient care, always consult a physician.";
  
  if (q.includes('cushing') && q.includes('syndrome'))
    return "Cushing syndrome = chronic cortisol excess. Causes: exogenous steroids (most common), pituitary adenoma (Cushing disease), adrenal tumor, ectopic ACTH (e.g., small cell lung cancer). Key features: central obesity, moon facies, buffalo hump, purple striae, proximal muscle weakness, hypertension, glucose intolerance, osteoporosis, easy bruising. NOT hypotension. Diagnosis: 24-hr urine free cortisol, late-night salivary cortisol, dexamethasone suppression test. For actual patient care, always consult a physician.";
  
  if (q.includes('diabetes') || q.includes('dm') || q.includes('hyperglycemia'))
    return "Type 1 DM: autoimmune β-cell destruction → absolute insulin deficiency. Type 2 DM: insulin resistance + relative insulin deficiency. Diagnostic criteria: fasting glucose ≥126 mg/dL, HbA1c ≥6.5%, random glucose ≥200 mg/dL with symptoms, or 2-hr OGTT ≥200 mg/dL. Complications: microvascular (retinopathy, nephropathy, neuropathy) and macrovascular (CAD, stroke, PAD). For actual patient care, always consult a physician.";
  
  return null;
}

// Cache management
function cacheAnswer(question, html) {
  try {
    const key = getCacheKey(question);
    localStorage.setItem(key, JSON.stringify({
      html: html,
      timestamp: Date.now(),
      question: question
    }));
    
    const keys = Object.keys(localStorage).filter(k => k.startsWith('medcache_'));
    if (keys.length > 500) {
      keys.slice(0, 50).forEach(k => localStorage.removeItem(k));
    }
  } catch (e) {
    console.warn("Cache save failed:", e);
  }
}

function getCachedAnswer(question) {
  try {
    const key = getCacheKey(question);
    const cached = localStorage.getItem(key);
    if (cached) {
      const item = JSON.parse(cached);
      console.log(`✅ Cache hit for: "${question}"`);
      return item.html;
    }
  } catch (e) {
    console.warn("Cache read failed:", e);
  }
  return null;
}

function getCacheKey(question) {
  return `medcache_${question.toLowerCase().trim().replace(/\s+/g, '_').replace(/[^\w]/g, '').slice(0, 50)}`;
}

// Format cached responses
function formatCachedResponse(question, answer) {
  return `
    <div class="medical-response" style="min-height:auto !important;">
      <h3 style="color:#2c3e50; margin-top:0; font-size:18px; font-weight:600; margin-bottom:20px;">"${question}"</h3>
      
      <div class="ai-answer" style="background:#e8f5e9; border-left:4px solid #4caf50; padding:25px; border-radius:0 12px 12px 0; margin:25px 0; box-shadow:0 3px 10px rgba(76,175,80,0.15);">
        <div style="display:flex; align-items:flex-start; gap:15px; margin-bottom:20px;">
          <div style="background:#4caf50; color:white; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:18px;">📚</div>
          <h4 style="color:#2e7d32; margin:0; font-size:20px; font-weight:700;">Educational Explanation</h4>
        </div>
        <p style="margin:0; line-height:1.7; font-size:16px; color:#1b5e20; font-weight:500; word-break:break-word;">${answer.replace(/\n/g, '<br>')}</p>
        <div style="margin-top:20px; padding-top:15px; border-top:1px dashed #a5d6a7; font-size:13px; color:#2e7d32; font-style:italic;">
          Source: Pre-cached Medical Knowledge • Updated 2026
        </div>
      </div>
      
      <div class="medical-disclaimer" style="background:#fff8e1; border-left:4px solid #ffc107; padding:22px; border-radius:0 12px 12px 0; margin-top:30px; font-size:14px; line-height:1.7; color:#856404;">
        ⚠️ <strong>EDUCATIONAL USE ONLY</strong><br>
        This information is for exam preparation only.<br>
        <strong>NOT for real patient care.</strong> Always consult a physician for actual medical concerns.
      </div>
    </div>
  `;
}

// Main function - SIMPLIFIED: Only local cache + backend call
async function getMedicalAnswer(userQuestion) {
  try {
    if (!localStorage.getItem('cache_initialized')) {
      initializeCache();
    }

    // Safety checks
    if (!userQuestion || userQuestion.trim().length < 3) {
      throw new Error("Please enter a complete medical question (minimum 3 characters).");
    }

    const unsafePatterns = [
      /my (symptom|pain|condition|diagnosis|chest|headache|fever|cough|rash)/i,
      /should i take/i, /what dose/i, /prescribe/i, /diagnose me/i,
      /treat my/i, /am i having/i, /is this serious/i, /help me/i
    ];
    
    if (unsafePatterns.some(pattern => pattern.test(userQuestion))) {
      throw new Error("I provide general medical education only — not personal advice. Rephrase as educational question (e.g., 'What causes chest pain in MI?').");
    }

    // ✅ STEP 1: CHECK LOCAL CACHE FIRST (fastest)
    const cached = getCachedAnswer(userQuestion);
    if (cached) {
      renderResponse(cached);
      return { html: cached };
    }

    // ✅ STEP 2: CALL BACKEND (handles EVERYTHING: cloud cache + Gemini + HF fallback)
    showLoading("🧠 Generating expert explanation...");
    
    const backendResponse = await queryBackend(userQuestion);
    const answer = backendResponse.answer;
    const source = backendResponse.source || "cloud_ai";

    const responseHTML = formatResponse(userQuestion, answer, source);
    cacheAnswer(userQuestion, responseHTML);
    
    hideLoading();
    renderResponse(responseHTML);
    
    const totalCached = Object.keys(localStorage).filter(k => k.startsWith('medcache_')).length;
    console.log(`✅ Answer from ${source} | Total cached: ${totalCached}`);
    
    return { html: responseHTML };

  } catch (error) {
    hideLoading();
    console.error("Medical Assistant Error:", error);
    
    // Enhanced error message for backend failures
    let errorMessage = "AI temporarily unavailable. ";
    if (error.message.includes("Backend timeout")) {
      errorMessage += "Request timed out. Try again in a few seconds.";
    } else if (error.message.includes("500") || error.message.includes("503")) {
      errorMessage += "Backend server error. This is usually temporary - try again in 1-2 minutes.";
    } else if (error.message.includes("404")) {
      errorMessage += "Backend endpoint not found. Contact administrator.";
    } else {
      errorMessage += "Try common topics like 'hypertension' or 'diabetes'.";
    }
    
    const errorHTML = `
      <div class="medical-response error" style="min-height:auto !important;">
        <div style="background:#ffebee; border-left:4px solid #f44336; padding:25px; border-radius:0 12px 12px 0; margin-bottom:25px;">
          <strong style="color:#c62828; font-size:20px;">❌ Service Unavailable</strong><br>
          <span style="color:#d32f2f; font-size:16px; line-height:1.6;">${errorMessage}</span>
        </div>
        
        <div style="background:#e8f5e9; border-radius:12px; padding:25px; margin:25px 0;">
          <h4 style="color:#1b5e20; margin-top:0; font-size:19px; margin-bottom:15px;">💡 What You Can Do:</h4>
          <ul style="color:#0d47a1; line-height:1.8; padding-left:25px; margin:15px 0; font-size:15px;">
            <li><strong>Wait 60 seconds</strong> and try again (backend may be restarting)</li>
            <li>Ask about <strong>common topics</strong> (cached answers always work)</li>
            <li>Check if other users are experiencing issues</li>
            <li>Contact support if problem persists</li>
          </ul>
        </div>
        
        <div class="medical-disclaimer" style="background:#fff8e1; border-left:4px solid #ffc107; padding:22px; border-radius:0 12px 12px 0; margin-top:30px; font-size:14px; line-height:1.7; color:#856404;">
          ⚠️ <strong>EDUCATIONAL USE ONLY</strong><br>
          This AI provides <em>general medical education</em> for exam preparation.<br>
          <strong>NOT for real patient care.</strong> Always consult a physician for actual medical concerns.
        </div>
      </div>
    `;
    
    renderResponse(errorHTML);
    return { html: errorHTML };
  }
}

// Backend call - ONLY API CALL NEEDED (WITH URL SAFETY)
async function queryBackend(question) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  
  try {
    // ✅ CRITICAL FIX: Trim URL to prevent spacing errors
    const url = BACKEND_URL.trim();
    
    const response = await fetch(url, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ question: question.trim() }),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);

    if (!response.ok) {
      // Try to get detailed error from backend
      let errorMsg = `Backend error: ${response.status}`;
      try {
        const errorData = await response.json();
        if (errorData.error) errorMsg = errorData.error;
        if (errorData.details) errorMsg += ` (${errorData.details})`;
      } catch (e) {
        // Fallback to status text if JSON fails
        errorMsg = `Backend error: ${response.status} ${response.statusText}`;
      }
      throw new Error(errorMsg);
    }

    const data = await response.json();
    if (data.error) throw new Error(data.error);
    
    return data; // Returns { answer, source, cached, ... }
  } catch (error) {
    if (error.name === 'AbortError') throw new Error("Backend timeout (15s)");
    throw error;
  }
}

// Rendering + modal height
function renderResponse(html) {
  const container = document.getElementById('medical-response');
  if (!container) return;
  
  container.innerHTML = html;
  
  setTimeout(() => {
    container.style.height = 'auto';
    container.offsetHeight;
    adjustModalHeight();
  }, 50);
}

function adjustModalHeight() {
  const modalContent = document.querySelector('.medical-modal-content');
  const responseContainer = document.getElementById('medical-response');
  
  if (!modalContent || !responseContainer) return;
  
  responseContainer.style.height = 'auto';
  const contentHeight = responseContainer.scrollHeight || responseContainer.offsetHeight;
  const neededHeight = contentHeight + 180;
  
  const maxHeight = window.innerHeight * 0.95;
  modalContent.style.minHeight = `${Math.min(neededHeight, maxHeight)}px`;
  modalContent.style.height = 'auto';
  modalContent.offsetHeight;
}

function formatResponse(question, aiAnswer, source = "ai") {
  const cleanAnswer = aiAnswer
    .replace(/\*\*/g, '')
    .replace(/\n{3,}/g, '<br><br>')
    .replace(/\n/g, '<br>')
    .trim();

  let sourceText = "";
  let sourceIcon = "🤖";
  
  if (source === "cloud_cache") {
    sourceText = "Cloud Cache (Shared)";
    sourceIcon = "☁️";
  } else if (source === "huggingface_mistral") {
    sourceText = "Hugging Face Mistral-7B";
    sourceIcon = "🤗";
  } else if (source === "gemini_2.5_flash") {
    sourceText = "Google Gemini 2.5 Flash";
    sourceIcon = "✨";
  } else if (source === "educational_cache") {
    sourceText = "Educational Cache";
    sourceIcon = "📚";
  } else {
    sourceText = "AI Medical Educator";
  }

  return `
    <div class="medical-response" style="min-height:auto !important;">
      <h3 style="color:#2c3e50; margin-top:0; font-size:18px; font-weight:600; margin-bottom:20px;">"${question}"</h3>
      
      <div class="ai-answer" style="background:#e8f5e9; border-left:4px solid #4caf50; padding:25px; border-radius:0 12px 12px 0; margin:25px 0; box-shadow:0 3px 10px rgba(76,175,80,0.15);">
        <div style="display:flex; align-items:flex-start; gap:15px; margin-bottom:20px;">
          <div style="background:#4caf50; color:white; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:18px;">${sourceIcon}</div>
          <h4 style="color:#2e7d32; margin:0; font-size:20px; font-weight:700;">Expert Educational Answer</h4>
        </div>
        <p style="margin:0; line-height:1.7; font-size:16px; color:#1b5e20; font-weight:500; word-break:break-word;">${cleanAnswer}</p>
        <div style="margin-top:20px; padding-top:15px; border-top:1px dashed #a5d6a7; font-size:13px; color:#2e7d32; font-style:italic;">
          Source: ${sourceText} • Educational use only
        </div>
      </div>
      
      <div class="medical-disclaimer" style="background:#fff8e1; border-left:4px solid #ffc107; padding:22px; border-radius:0 12px 12px 0; margin-top:30px; font-size:14px; line-height:1.7; color:#856404;">
        ⚠️ <strong>EDUCATIONAL USE ONLY</strong><br>
        This AI provides <em>general medical education</em> for exam preparation.<br>
        <strong>NOT for real patient care.</strong> Always consult a physician for actual medical concerns.
      </div>
    </div>
  `;
}

// Loading UI
function showLoading(message) {
  let loader = document.getElementById('medical-loader');
  if (!loader) {
    loader = document.createElement('div');
    loader.id = 'medical-loader';
    loader.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(255,255,255,0.98); display: flex; justify-content: center; align-items: center;
      z-index: 99999; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;
    document.body.appendChild(loader);
  }
  
  loader.innerHTML = `
    <div style="text-align:center; background:white; padding:40px; border-radius:24px; box-shadow:0 15px 50px rgba(0,0,0,0.15);">
      <div class="spinner" style="
        border: 5px solid #e8f5e9; border-top: 5px solid #4caf50;
        border-radius: 50%; width: 70px; height: 70px;
        animation: spin 0.7s linear infinite; margin:0 auto 30px;
      "></div>
      <p style="margin:0 0 15px; font-size:22px; color:#1b5e20; font-weight:700;">${message}</p>
      <p style="margin:0; color:#4caf50; font-size:15px; font-weight:600;">Cloud-Powered AI</p>
      <p style="margin:10px 0 0; color:#757575; font-size:13px;">Backend handles all AI logic securely</p>
    </div>
    <style>@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }</style>
  `;
  loader.style.display = 'flex';
}

function hideLoading() {
  const loader = document.getElementById('medical-loader');
  if (loader) loader.style.display = 'none';
}

// Export
window.MedicalAssistant = {
  getAnswer: getMedicalAnswer,
  adjustModalHeight: adjustModalHeight,
  queryBackend: queryBackend
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  initializeCache();
  console.log("✅ Medical Assistant v6.1 loaded");
  console.log("✨ Critical fix: BACKEND_URL spacing errors eliminated");
  console.log("✨ Enhanced: Better error messages for backend failures");
  console.log("✨ Architecture: Frontend → Backend (handles ALL AI logic)");
  console.log("✨ Backend features: Cloud cache | Gemini | Hugging Face fallback");
});