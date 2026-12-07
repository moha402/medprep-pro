// Constants for HTML elements 
const QUIZ_ID = 'quiz_2019_1st';
const quizData = [
    {
        question: "Which of the following is NOT a cause of diffuse chest wheezing?",
        options: ["Pulmonary edema", "Foreign body aspiration", "Pneumonia", "Asthma"],
        answer: "Foreign body aspiration",
        explanation: "",
        image: "images/Screenshot (201).png"
    },
  
   {
        question: "Which of the following is NOT commonly associated with blunt chest trauma?",
        options: ["Bilateral rib fracture", "Sternal fracture", "Tracheal dissection", "Aortic dissection"],
        answer: "Tracheal dissection",
        explanation: "",
        image: "images/Screenshot (202).png"
    },
  
  {
    question: "Carpal tunnel syndrome causes all of the following EXCEPT:",
    options: [
        "Weakness in thumb abduction",
        "Numbness in the first three fingers",
        "Thenar muscle atrophy",
        "Sensory loss in the radial part of the hand"
    ],
    answer: "Sensory loss in the radial part of the hand",
    explanation: "**Explanation:**\n\n• The correct answer is **Sensory loss in the radial part of the hand**.\n\n• **Carpal tunnel syndrome (CTS)** is caused by the compression of the **median nerve** as it passes through the carpal tunnel in the wrist (beneath the flexor retinaculum). This leads to specific sensory and motor deficits in the areas supplied by the median nerve distal to the compression.\n\n• Why the other options are incorrect (as they ARE classic findings of CTS):\n  • **Weakness in thumb abduction**: True. The recurrent motor branch of the median nerve innervates the thenar muscles, including the **abductor pollicis brevis**. Weakness in thumb abduction is a hallmark motor sign of CTS.\n  • **Numbness in the first three fingers**: True. The sensory branches of the median nerve supply the palmar aspect of the thumb, index, middle, and the radial half of the ring finger. Numbness, tingling, or pain in these digits is the most common presenting symptom.\n  • **Thenar muscle atrophy**: True. In severe or chronic, untreated CTS, prolonged denervation leads to visible wasting (atrophy) of the thenar eminence muscles.\n\n• Why **Sensory loss in the radial part of the hand** is the exception:\n  • The sensory innervation to the **dorsum (back) of the radial side of the hand** is provided by the **superficial branch of the radial nerve**, not the median nerve. Therefore, sensory loss in this area would indicate a radial neuropathy, not carpal tunnel syndrome.\n  • *High-Yield Nuance*: Even on the palmar side, sensation over the **thenar eminence** itself is supplied by the **palmar cutaneous branch of the median nerve**. Crucially, this branch arises *proximal* to the carpal tunnel and travels *superficial* to the flexor retinaculum. Therefore, sensation over the thenar eminence is typically **spared** in CTS.\n\n• **🧠 Exam pearl**: *Median Nerve & Carpal Tunnel Syndrome High-Yield Facts:*\n  *– **Classic Presentation**: Nocturnal pain/tingling in the lateral 3.5 digits, relieved by shaking the hand (the \"flick sign\").\n  *– **Motor Deficit**: Weakness of thumb **abduction** (Abductor pollicis brevis) and **opposition** (Opponens pollicis). Severe cases can lead to an \"ape hand\" deformity.\n  *– **Sensory Deficit**: Numbness in the palmar aspect of the lateral 3.5 digits.\n  *– **What is SPARED in CTS**:\n    1. Sensation over the **thenar eminence** (Palmar cutaneous branch passes *over* the flexor retinaculum).\n    2. Sensation over the **dorsum of the hand** (Supplied by the radial and ulnar nerves).\n    3. Flexion of the DIP joint of the index/middle fingers (Flexor digitorum profundus is innervated by the anterior interosseous nerve, a branch of the median nerve in the *forearm*, proximal to the carpal tunnel).\n  *– **Provocative Tests**: **Tinel's sign** (tapping over the carpal tunnel) and **Phalen's maneuver** (forced wrist flexion for 60 seconds).\n\n• Therefore, **sensory loss in the radial part of the hand (the dorsum) is the exception, as this area is innervated by the radial nerve, not the median nerve**.",
    image: ""
},
  
  {
        question: "Which of the following is the most important factor for fracture healing?",
        options: ["Early weight-bearing", "Immobilization", "Good reduction", "100% reduction"],
        answer: "Immobilization",
        explanation: "Fracture healing is a complex process that depends on stability, vascular supply, and biological factors. Among these, immobilization is the most important external factor because it prevents excessive movement at the fracture site, allowing callus formation and proper healing.",
        image: "images/Screenshot (205).png"
    },
  
  {
        question: "All of the following are true regarding the treatment of a compound (open) fracture EXCEPT:",
        options: ["Immediate IV antibiotics", "Wound irrigation and debridement", "Close the wound", "Fracture stabilization"],
        answer: "Close the wound",
        explanation: "A compound (open) fracture is a fracture where the bone breaks through the skin, exposing it to the external environment. This increases the risk of infection and requires urgent management.",
        image: "images/Screenshot (206).png"
    },
  
  {
        question: "All of the following cause exudative pleural effusion EXCEPT:",
        options: ["Cirrhosis", "Tuberculosis", "Malignancy", "Pneumonia"],
        answer: "Cirrhosis",
        explanation: "Pleural effusions are classified into exudative and transudative based on Light's criteria, which assess protein and LDH levels in pleural fluid. Exudative pleural effusion occurs due to increased capillary permeability and inflammation. Transudative pleural effusion occurs due to systemic pressure imbalances (e.g., increased hydrostatic or decreased oncotic pressure).",
        image: "images/Untitled Project (15).jpg"
    },
  
  {
        question: "All of the following are electrolyte abnormalities seen in Tumor Lysis Syndrome (TLS) except:",
        options: ["Hyperkalemia", "Hypophosphatemia", "Hyperphosphatemia", "Hypocalcemia"],
        answer: "Hypophosphatemia",
        explanation: "",
        image: "images/Screenshot (208).png"
    },
  
  {
    question: "Mild clinical dehydration starts when what percentage of body weight fluid is lost?",
    options: [
        "1%",
        "3%",
        "4%",
        "5%"
    ],
    answer: "3%",
    explanation: "**Explanation:**\n\n• The correct answer is **3%**.\n\n• Dehydration severity is clinically categorized by the percentage of total body weight lost as fluid. While the *physiological* fluid deficit begins earlier (triggering thirst), **mild clinical dehydration**—meaning the point at which objective physical exam signs first become detectable—typically starts at a **3% to 5%** loss of body weight.\n\n• **Dehydration Severity Scale**:\n  • **1% to 2% Loss**: Physiological dehydration begins. The primary manifestation is the stimulation of the **thirst mechanism** and a slight decrease in physical endurance. Objective clinical signs are usually absent.\n  • **3% to 5% Loss**: **Mild clinical dehydration**. Objective signs begin to appear, including dry mucous membranes (dry mouth), mild tachycardia, thirst, and decreased urine output (oliguria).\n  • **6% to 9% Loss**: **Moderate dehydration**. Signs become more pronounced and include poor skin turgor (tenting), sunken eyes, marked tachycardia, delayed capillary refill, lethargy, and orthostatic hypotension.\n  • **≥10% Loss**: **Severe, life-threatening dehydration**. This level of volume depletion leads to hypovolemic shock, altered mental status (confusion or coma), anuria, and multi-organ failure.\n\n• Why the other options are incorrect:\n  • **1%**: False. This is the threshold where the physiological fluid deficit *starts* and triggers thirst, but it does not yet produce reliable *clinical* signs.\n  • **4% & 5%**: False. While these fall within the 3–5% range of mild dehydration, the threshold where mild clinical dehydration *starts* is 3%.\n\n• **🧠 Exam pearl**: *Dehydration Assessment High-Yield Facts:*\n  *– **Thirst vs. Clinical Signs**: Remember the crucial distinction between the onset of **thirst** (1–2% fluid loss) and the onset of **clinical signs** (3–5% fluid loss). \n  *– **Pediatric Note (WHO Guidelines)**: In young children, the WHO often classifies <5% fluid loss (or <3% in some specific guidelines) as \"no clinical dehydration\" because physical exam signs like skin turgor and sunken eyes are not yet reliably detectable at this early stage. \n  *– **Most Reliable Early Indicators**: In both adults and children, the most reliable early indicators of significant volume depletion (moderate dehydration) are **delayed capillary refill (>2 seconds)**, **abnormal respiratory pattern** (deep, rapid breathing as the body attempts to compensate for metabolic acidosis from poor perfusion), and **dry mucous membranes**.\n\n• Therefore, **mild clinical dehydration starts at a 3% loss of body weight, marking the transition from simple thirst to objectively detectable physical signs**.",
    image: "images/Severity-of-the-body-fluid-deficiency-and-its-relationship-to-selected-clinical-signs-of.png"
},
  
  {
        question: "What is the approximate total fluid output for a 70 kg man per day under normal conditions?",
        options: ["1500 mL", "2000 mL", "2500 mL", "3000 mL"],
        answer: "2500 mL",
        explanation: "The total daily fluid output in a healthy adult is around 2500 mL/day, which includes: 1) Urine Output: ~1500 mL. 2) Insensible Losses (Skin & Lungs): ~700–1000 mL. 3) Fecal Water Loss: ~100–200 mL. While 1500 mL (option A) may represent just urine output, it does not account for other losses. The correct total daily fluid output is around 2500 mL (option C) under normal conditions.",
        image: ""
    },
  
  {
        question: "A 2-week-old infant presents with fever (39°C), poor feeding, and hypoactivity. What is the most appropriate next step in management?",
        options: ["Perform a septic workup and wait for the results.", "Admit the infant, perform a septic workup, and start IV antibiotics.", "Start antibiotics without further evaluation.", "Observe the infant without intervention."],
        answer: "Admit the infant, perform a septic workup, and start IV antibiotics.",
        explanation: "Neonates (≤28 days old) with fever are at high risk for serious bacterial infections (e.g., sepsis, meningitis, UTI, pneumonia). Early empirical IV antibiotic treatment is crucial to prevent complications.",
        image: "images/Screenshot (209).png"
    },
  
  {
        question: "A patient with ulcerative colitis (UC) develops jaundice and elevated bilirubin. What is the most likely cause?",
        options: ["Primary sclerosing cholangitis (PSC)", "Autoimmune hepatitis", "Viral hepatitis", "Drug-induced liver injury"],
        answer: "Primary sclerosing cholangitis (PSC)",
        explanation: "PSC is the most common hepatobiliary complication of UC. Presents with cholestatic liver profile (↑ALP, ↑bilirubin, normal/mildly ↑AST/ALT). Diagnosed with MRCP/ERCP showing beaded bile ducts. Can lead to liver failure or cholangiocarcinoma, requiring liver transplant in severe cases.",
        image: "images/Screenshot (210).png"
    },
  
  {
        question: "A one-year-old child presents with fatigue, pallor, and hypoactivity. What is the most likely cause?",
        options: ["Vitamin B12 deficiency", "Lead poisoning", "Iron deficiency anemia", "Hemolytic anemia"],
        answer: "Iron deficiency anemia",
        explanation: "",
        image: "images/Screenshot (212).png"
    },
  
  {
        question: "A 70 kg patient is to receive Lidocaine 1% with Epinephrine for local anesthesia. What is the maximum safe dose?",
        options: ["300 mg", "500 mg", "50 mg", "100 mg"],
        answer: "500 mg",
        explanation: "",
        image: "images/Screenshot (213).png"
    },
  
  {
        question: "What is the most common indication for Cesarean section (C/S)?",
        options: ["Dystocia", "Malpresentation", "Abnormal CTG", "Previous C-section"],
        answer: "Dystocia",
        explanation: "",
        image: "images/Screenshot (214).png"
    },
  
  {
        question: "Which drug causes a shortened QT interval?",
        options: ["Verapamil", "Digoxin", "Quinidine", "Amiodarone"],
        answer: "Digoxin",
        explanation: "",
        image: "images/Screenshot (216).png"
    },
  
  {
        question: "A patient presents with severe preeclampsia. What is the appropriate management?",
        options: ["Stabilize and deliver", "Administer antihypertensive therapy and observe", " Initiate corticosteroid therapy and delay delivery", "Immediate delivery without stabilization"],
        answer: "Stabilize and deliver",
        explanation: "",
        image: "images/Screenshot (217).png"
    },
  
  {
        question: "All of the following laboratory values are normal EXEPT:",
        options: ["Blood pH: 7.24–7.31", "Serum glucose: 90–110 mg/dL", "Serum potassium: 3.5–5.0 mEq/L", "Hemoglobin: 13.5–17.5 g/dL"],
        answer: "Blood pH: 7.24–7.31",
        explanation: "The normal arterial blood pH range is 7.35 to 7.45",
        image: ""
    },
  
  {
        question: "Which of the following laboratory findings is not typically associated with diabetic ketoacidosis (DKA)?",
        options: ["Elevated blood glucose levels", "Metabolic acidosis", "Normal potassium level", "Presence of ketones in the blood"],
        answer: "Normal potassium level",
        explanation: "In diabetic ketoacidosis (DKA), potassium dynamics are complex and require careful monitoring: Initial Presentation: Despite a total body potassium deficit due to factors like increased urinary excretion from osmotic diuresis, serum potassium levels may appear normal or elevated upon presentation. This is because insulin deficiency and acidosis cause potassium to shift from the intracellular to the extracellular space. During Treatment: Administration of insulin and correction of acidosis drive potassium back into cells, which can lead to a rapid decline in serum potassium levels, potentially resulting in hypokalemia.",
        image: ""
    },
  
  {
        question: "Which of the following is not a characteristic feature of Down syndrome?",
        options: ["Hypotonia", "Low-set ears", "Downward-slanting eyes", "Single palmar crease"],
        answer: "Downward-slanting eyes",
        explanation: "",
        image: "images/depositphotos_209540950-stock-illustration-syndrome-physical-characteristics-infographic-diagram.jpg"
    },
  
  {
    question: "Which of the following is the common cause of peptic ulcer bleeding?",
    options: [
        "Hyperacidity",
        "NSAIDs",
        "Cortisone",
        "Smoking"
    ],
    answer: "NSAIDs",
    explanation: "**Explanation:**\n\n• The correct answer is **NSAIDs**.\n\n• Peptic ulcer bleeding is a common and potentially life-threatening complication of peptic ulcer disease (PUD). The two most common causes of PUD worldwide are ***Helicobacter pylori* infection** and the use of **Nonsteroidal Anti-inflammatory Drugs (NSAIDs)** (e.g., ibuprofen, aspirin, naproxen). NSAIDs are particularly notorious for causing ulcerations that present with acute gastrointestinal bleeding.\n\n• **Mechanism**: NSAIDs inhibit the cyclooxygenase-1 (COX-1) enzyme, which drastically reduces the synthesis of mucosal prostaglandins. Prostaglandins are essential for maintaining the protective gastric mucosal barrier (they stimulate mucus and bicarbonate secretion, and maintain local mucosal blood flow). Without this defense, the gastric and duodenal mucosa becomes highly susceptible to acid and pepsin damage, leading to ulceration and subsequent erosion into underlying blood vessels.\n\n• Why the other options are incorrect:\n  • **Hyperacidity**: False. While gastric acid is absolutely necessary for ulcer formation (as the classic surgical adage goes, \"no acid, no ulcer\"), true *hypersecretion* of acid (such as in Zollinger-Ellison syndrome) is a very rare cause of PUD. The vast majority of bleeding ulcers are due to impaired mucosal defense (NSAIDs/H. pylori) rather than absolute hyperacidity.\n  • **Cortisone**: False. Corticosteroids alone are not a significant independent cause of peptic ulceration or bleeding. However, it is important to note that corticosteroids can significantly amplify the ulcerogenic and bleeding risks of NSAIDs when the two are used concurrently.\n  • **Smoking**: False. Smoking is a well-established risk factor that impairs ulcer healing, increases the risk of recurrence, and decreases the effectiveness of treatment, but it is not the primary or most common *cause* of ulcer bleeding.\n\n• **🧠 Exam pearl**: *Peptic Ulcer Disease (PUD) High-Yield Facts:*\n  *– **Top Causes**: **H. pylori** (most common cause of duodenal ulcers and PUD overall) and **NSAIDs** (most common cause of gastric ulcers and acute ulcer bleeding, especially in the elderly).\n  *– **NSAID Pathophysiology**: COX-1 inhibition → ↓ Prostaglandins → ↓ Mucus/Bicarbonate → **Loss of mucosal protection**.\n  *– **Prevention**: If a patient *must* take chronic NSAIDs, co-prescription of a **Proton Pump Inhibitor (PPI)** or **Misoprostol** (a synthetic prostaglandin E1 analog) can protect the gastric mucosa and prevent ulcers.\n  *– **Clinical Presentation**: NSAID-induced ulcers are often **painless** (due to the analgesic and anti-inflammatory properties of the NSAID itself) and may first present catastrophically with hematemesis (vomiting blood), melena (black tarry stools), or hemodynamic instability.\n\n• Therefore, **NSAIDs are the most common cause of peptic ulcer bleeding among the choices provided, driven by their inhibition of protective gastric prostaglandins**.",
    image: ""
},
  
  {
    question: "Which of the following is NOT a diagnostic finding in acute glomerulonephritis?",
    options: [
        "Hematuria with RBC casts",
        "Proteinuria",
        "Hypertension",
        "WBC increase"
    ],
    answer: "WBC increase",
    explanation: "**Explanation:**\n\n• The correct answer is **WBC increase** (or the presence of WBC casts/pyuria).\n\n• **Acute glomerulonephritis** (the classic nephritic syndrome) is characterized by primary inflammation of the glomeruli. This leads to a specific constellation of clinical and urinary findings caused by glomerular damage, sodium/water retention, and decreased glomerular filtration rate (GFR).\n\n• The classic diagnostic findings of acute glomerulonephritis include:\n  • **Hematuria with RBC casts**: The absolute hallmark of glomerular bleeding. Red blood cells become deformed and clump together as they pass through the renal tubules, forming casts.\n  • **Proteinuria**: Typically present, but usually sub-nephrotic (less than 3.5 g/day), distinguishing it from nephrotic syndrome.\n  • **Hypertension**: Caused by the kidneys' inability to excrete sodium and water, leading to intravascular volume expansion.\n  • **Oliguria and Edema**: Decreased urine output and fluid retention often presenting as periorbital or peripheral edema.\n\n• Why **WBC increase** is the exception:\n  • A significant increase in urinary white blood cells (pyuria) or the presence of **WBC casts** is indicative of **tubulointerstitial inflammation**, not glomerular disease. WBC casts are the classic diagnostic finding for **acute pyelonephritis** (kidney infection) or **acute interstitial nephritis** (often drug-induced). While a mild systemic WBC increase (leukocytosis) can happen with any post-infectious inflammatory state, it is not a primary or diagnostic urinary finding of glomerulonephritis.\n\n• **🧠 Exam pearl**: *Urinary Casts & Renal Pathology High-Yield Facts:*\n  *– **RBC casts**: **Glomerulonephritis** (Nephritic syndrome). Think \"glomerular bleeding.\"\n  *– **WBC casts**: **Acute pyelonephritis** or **Acute interstitial nephritis**. Think \"tubulointerstitial inflammation/infection.\"\n  *– **Fatty casts / Oval fat bodies**: **Nephrotic syndrome** (heavy proteinuria >3.5 g/day, hypoalbuminemia, severe edema).\n  *– **Muddy brown granular casts**: **Acute Tubular Necrosis (ATN)**, typically from ischemia or nephrotoxins.\n  *– **Hyaline casts**: Nonspecific; can be seen in normal concentrated urine, dehydration, or prerenal azotemia.\n  *– **Waxy / Broad casts**: **Chronic kidney disease** (advanced renal failure with dilated, hypertrophied tubules).\n\n• Therefore, **a WBC increase (specifically WBC casts or significant pyuria) is not a diagnostic finding of acute glomerulonephritis, as it points instead to tubulointerstitial diseases like pyelonephritis**.",
    image: ""
},
  
  {
        question: "A young man presents with deep vein thrombosis (DVT) and recurrent oral ulcers. Which of the following is the most likely diagnosis?",
        options: ["Systemic Lupus Erythematosus (SLE)", "Antiphospholipid Syndrome (APS)", "Behçet's Disease", "Crohn's Disease"],
        answer: "Behçet's Disease",
        explanation: "https://www.youtube.com/watch?v=Yu-K0w7omXo&ab_channel=RhesusMedicine",
        image: "images/Screenshot (220).png"
    },
  
  {
        question: "Which of the following conditions is NOT typically classified as a myelofibrosis disorder?",
        options: ["Chronic Myelogenous Leukemia (CML)", "Sarcoidosis", "Primary Myelofibrosis (PMF)", "Acute Myeloid Leukemia (AML)"],
        answer: "Sarcoidosis",
        explanation: "",
        image: "images/Screenshot (221).png"
    },
  
  {
        question: "Which of the following hepatitis viruses is most commonly associated with fulminant hepatitis in pregnant women?",
        options: ["Hepatitis A", "Hepatitis B", "Hepatitis C", "Hepatitis E"],
        answer: "Hepatitis E",
        explanation: "",
        image: "images/Screenshot (222).png"
    },
  
  {
        question: "In a 60-year-old patient presenting with a neck mass, what is the most common cause?",
        options: ["Bacterial adenitis", "Metastatic malignancy", "Carotid aneurysm", "Thyroglossal cyst"],
        answer: "Metastatic malignancy",
        explanation: "",
        image: "images/Screenshot (224).png"
    },
  
  {
        question: "Which of the following statements regarding preeclampsia is NOT true?",
        options: ["Preeclampsia typically develops after 20 weeks of gestation and is characterized by new-onset hypertension and proteinuria.", "If left untreated, preeclampsia can progress to eclampsia, leading to seizures and significant maternal and fetal morbidity.", "Low-dose aspirin is not beneficial in preventing preeclampsia.", "Preeclampsia is associated with systemic endothelial dysfunction, which can lead to complications such as placental abruption and disseminated intravascular coagulation."],
        answer: "Low-dose aspirin is not beneficial in preventing preeclampsia.",
        explanation: "",
        image: "images/Screenshot (225).png"
    },
  
  {
        question: "Which of the following is considered the most important physical sign indicative of a fracture?",
        options: ["Crepitus", "Swelling", "Redness", "Tenderness"],
        answer: "Crepitus",
        explanation: "",
        image: "images/Screenshot (226).png"
    },
  
  {
        question: "Which of the following best describes the glomerular filtration rate (GFR) in stage 5 renal failure (end-stage renal disease)?",
        options: ["GFR ≥ 90 mL/min/1.73 m²", "GFR < 15 mL/min/1.73 m²", "GFR < 90 mL/min/1.73 m²", "GFR < 60 mL/min/1.73 m²"],
        answer: "GFR < 15 mL/min/1.73 m²",
        explanation: "",
        image: "images/Stage 2 Chronic Kidney Disease - EGFR.jpg"
    },
  
  {
        question: "A 52-year-old female presents with chronic watery diarrhea and significant hypokalemia. Which of the following endocrine tumors is most likely responsible for her symptoms?",
        options: ["VIPoma", "Gastrinoma", "Insulinoma", "Carcinoid tumor"],
        answer: "VIPoma",
        explanation: "A VIPoma is a rare neuroendocrine tumor most often originating from the pancreas that secretes excessive amounts of vasoactive intestinal peptide (VIP). This hormone normally helps regulate intestinal water and electrolyte balance, but when produced in high levels, it leads to a characteristic syndrome known as WDHA syndrome (Watery Diarrhea, Hypokalemia, and Achlorhydria). In practical terms, patients with a VIPoma often present with severe, chronic watery diarrhea, significant electrolyte disturbances (especially low potassium levels), dehydration, and reduced gastric acid secretion. Diagnosis is established by detecting elevated plasma VIP levels alongside the clinical picture of secretory diarrhea (often >700 mL/day). Imaging studies (CT, MRI, PET-CT with Gallium-68 dotatate) and somatostatin receptor scintigraphy play key roles in locating the primary tumor and identifying metastases, which are common at the time of diagnosis. Treatment strategies combine medical management with surgical intervention. Initial therapy focuses on correcting fluid and electrolyte imbalances and controlling symptoms, typically with somatostatin analogues like octreotide. Surgical resection is the treatment of choice for localized tumors, while peptide receptor radionuclide therapy (PRRT) offers a promising option for patients with metastatic or unresectable disease. Overall, the average survival for patients with VIPoma is approximately 96 months, though prognosis depends on factors such as tumor stage, metastasis, and treatment efficacy.",
        image: "images/Screenshot (228).png"
    },
  
  {
        question: "Which of the following is the most common cause of infective endocarditis in patients with a prosthetic valve?",
        options: ["Streptococcus viridans", "Enterococcus faecalis", "Staphylococcus epidermidis", "Staphylococcus aureus"],
        answer: "Staphylococcus epidermidis",
        explanation: "",
        image: "images/Screenshot (229).png"
    },
  
  {
        question: "What is the earliest ECG change seen in hyperkalemia?",
        options: ["Wide QRS", "Peaked T waves", "Loss of P waves", "Flat T waves"],
        answer: "Peaked T waves",
        explanation: "",
        image: "images/Screenshot (230).png"
    },
  
  {
        question: "Which of the following conditions is most commonly associated with a low serum ceruloplasmin level?",
        options: ["Wilson's disease", "Menkes disease", "Aceruloplasminemia", "Primary biliary cholangitis"],
        answer: "Wilson's disease",
        explanation: "",
        image: "images/Screenshot (232).png"
    },
  
  {
        question: "A 25-year-old male presents with buccal mucosal pigmentation, hypoglycemia, and hyperkalemia. Which of the following is the most likely diagnosis?",
        options: ["Secondary adrenal insufficiency", "Addison's disease (primary adrenal insufficiency)", "Conn's syndrome (primary hyperaldosteronism)", "Cushing's syndrome"],
        answer: "Addison's disease (primary adrenal insufficiency)",
        explanation: "",
        image: "images/Screenshot (233).png"
    },
  
  {
        question: "Which of the following veins is NOT typically used for central venous access?",
        options: ["Cephalic", "Femoral", "Saphenous", "Internal jugular"],
        answer: "Saphenous",
        explanation: "",
        image: "images/Screenshot (234).png"
    },
  
  {
        question: "Which of the following conditions is NOT typically associated with recurrent chest infections?",
        options: ["Bronchiectasis", "Chronic obstructive pulmonary disease (COPD)", "Immunodeficiency (e.g., common variable immunodeficiency)", "Retrosternal goiter"],
        answer: "Retrosternal goiter",
        explanation: "",
        image: "images/Screenshot (235).png"
    },
  
  {
        question: "What is the most common complication following hemorrhoidectomy?",
        options: ["Bleeding", "Urinary retention", "Anal stenosis", "Incontinence"],
        answer: "Urinary retention",
        explanation: "",
        image: "images/Screenshot (236).png"
    },
  
  {
        question: "What is the best test to diagnose vitamin D deficiency?",
        options: ["25-hydroxy vitamin D", "1,25-dihydroxy vitamin D", "Serum calcium level", "Parathyroid hormone (PTH) level"],
        answer: "25-hydroxy vitamin D",
        explanation: "",
        image: "images/Screenshot (237).png"
    },
  
  {
        question: "In the initial management of a patient in shock, what is the first appropriate intervention?",
        options: ["Trendelenburg position", "Airway stabilization", "Supplemental oxygen", "IV fluid resuscitation"],
        answer: "IV fluid resuscitation",
        explanation: "",
        image: "images/Screenshot (238).png"
    },
  
  {
        question: "Which of the following is NOT a typical cause of a scrotal lump?",
        options: ["Saphena varix", "Inguinal Hernia", "Testicular Cancer", "Epididymal Cyst"],
        answer: "Saphena varix",
        explanation: "",
        image: "images/Screenshot (239).png"
    },
  
  {
        question: "Which of the following is considered a strong cause of twin pregnancy?",
        options: ["Family history", "Advanced maternal age", "Multiparity", "Clomiphene citrate"],
        answer: "Clomiphene citrate",
        explanation: "",
        image: "images/Screenshot (240).png"
    },
  
  {
        question: "A 3-year-old boy presents with symptoms of bacterial meningitis (fever, headache, neck stiffness, and altered mental status). What is the most appropriate initial empiric antibiotic regimen for this patient?",
        options: ["Vancomycin plus ampicillin", "Ceftriaxone plus vancomycin", "Meropenem plus vancomycin", "Ceftriaxone alone"],
        answer: "Ceftriaxone plus vancomycin",
        explanation: "",
        image: "images/images.jpeg"
    },
  
  {
        question: "What is the first-line pharmacological treatment for symptomatic bradycardia?",
        options: ["Dopamine", "Epinephrine", "Atropine", "Adrenaline"],
        answer: "Atropine",
        explanation: "",
        image: "images/Screenshot (241).png"
    },
  
  {
        question: "Which of the following abilities is NOT typically expected of a 24-month-old child?",
        options: ["Tell their age, full name, and sex", "Draw a line", "Use two-word phrases", "Ascend stairs in an adult manner"],
        answer: "Tell their age, full name, and sex",
        explanation: "",
        image: "images/Screenshot (243).png"
    },
  
  {
        question: "Which mode of mechanical ventilation is commonly used to facilitate weaning?",
        options: ["Synthetic O₂", "Assisted ventilation", "Pressure support ventilation", "Controlled mechanical ventilation"],
        answer: "Pressure support ventilation",
        explanation: "Weaning is the process of decreasing the degree of ventilator support and allowing the patient to assume a greater proportion of their own ventilation (eg, spontaneous breathing trials or a gradual reduction in ventilator support).",
        image: "images/Screenshot (244).png"
    },
  
  {
        question: "Which of the following is NOT a cause of convulsions?",
        options: ["Hyponatremia", "Hypokalemia", "Hypocalcemia", "Hypoglycemia"],
        answer: "Hypokalemia",
        explanation: "",
        image: "images/Screenshot (245).png"
    },
  
  {
        question: "Which of the following is NOT typically used for the acute treatment of convulsions?",
        options: ["Epanutin", "Valproic acid", "Phenytoin", "Carbamazepine"],
        answer: "Carbamazepine",
        explanation: "",
        image: "images/Screenshot (246).png"
    },
  
  {
        question: "Which of the following is NOT typically used in the treatment of acute gout?",
        options: ["Allopurinol", "NSAIDs", "Colchicine", "Corticosteroids"],
        answer: "Allopurinol",
        explanation: "",
        image: "images/Screenshot (247).png"
    },
  
  {
        question: "Which of the following does NOT decrease mortality in chronic heart failure (CHF)?",
        options: ["Nitrates", "Hydralazine", "Beta-blockers", "Enalapril", "Furosemide"],
        answer: "Furosemide",
        explanation: "",
        image: "images/Screenshot (249).png"
    },
    
    {
        question: "Which of the following cerebrospinal fluid (CSF) findings is NOT characteristic of bacterial meningitis?",
        options: ["Elevated white blood cell count", "High glucose", "Elevated protein", "Low glucose"],
        answer: "High glucose",
        explanation: "",
        image: "images/Screenshot (250).png"
    },
    
    {
        question: "All of the following are true about Disseminated Intravascular Coagulation (DIC) except:",
        options: ["Increased fibrinogen levels", "Prolonged prothrombin time (PT)", "Low platelet count", "High D-dimer levels"],
        answer: "Increased fibrinogen levels",
        explanation: "",
        image: "images/Screenshot (251).png"
    },
    
    {
        question: "All of the following laboratory findings are associated with iron deficiency anemia (IDA) except:",
        options: ["Decreased mean corpuscular volume (MCV)", "Increased reticulocyte count", "Low serum ferritin", "Low serum iron"],
        answer: "Increased reticulocyte count",
        explanation: "",
        image: "images/Screenshot (252).png"
    },
    
    {
        question: "All of the following are differences between breast milk and cow milk except:",
        options: ["Breast milk contains more lactose than cow milk", "Breast milk is richer in essential fatty acids", "Breast has more protein than cow milk", "Breast milk has less iron but better absorption"],
        answer: "Breast has more protein than cow milk",
        explanation: "",
        image: "images/Screenshot (253).png"
    },
    
    {
        question: "Antibiotic prophylaxis before colon surgery is given at which time?",
        options: ["2 hours preoperatively", "Within 60 minutes before incision", "12 hours before surgery", "8 hours preoperatively"],
        answer: "Within 60 minutes before incision",
        explanation: "Preoperative antibiotic prophylaxis is a method of administering antibiotics prior to surgical procedures to decrease surgical site infections. The Center for Disease Control and Prevention (CDC) guidelines recommend administering the chosen antibiotic within 60 minutes prior to incision.",
        image: "images/Screenshot (254).png"
    },
    
    {
        question: "All of the following are indications for laparoscopic cholecystectomy except:",
        options: ["Symptomatic gallstones", "Biliary dyskinesia", "Biliary colic", "Severe cholangitis"],
        answer: "Severe cholangitis",
        explanation: "",
        image: "images/Screenshot (255).png"
    },
    
    {
        question: "All of the following can cause jaundice on the first day of life except:",
        options: ["Hemolytic disease of the newborn (HDN)", "Congenital infections (e.g., TORCH infections)", "Physiological jaundice", "G6PD deficiency"],
        answer: "Physiological jaundice",
        explanation: "Main Causes of Physiological Jaundice are: 1- Increased Red Blood Cell (RBC) Turnover due to higher RBC count in neonates. 2- Immature Liver Enzyme Function (UDP-Glucuronosyltransferase Deficiency): The newborn’s liver has low levels of UDP-glucuronosyltransferase (UGT1A1), the enzyme responsible for conjugating bilirubin in the liver. Since bilirubin is unconjugated (indirect bilirubin), it is poorly excreted and accumulates in the bloodstream. 3- Increased Enterohepatic Circulation: Newborns reabsorb more bilirubin from the intestine due to the low activity of gut bacteria, which normally help excrete bilirubin in stool.",
        image: "images/Screenshot (256).png"
    },
    
    {
        question: "All of the following are features of Parkinson’s disease except:",
        options: ["Hyperkinesis", "Resting tremor", "Muscle rigidity", "Bradykinesia"],
        answer: "Hyperkinesis",
        explanation: "",
        image: "images/Screenshot (257).png"
    },
    
    {
        question: "All of the following are true in Conn’s syndrome (Primary Hyperaldosteronism) except:",
        options: ["Hypernatremia", "Hypokalemia", "Metabolic alkalosis", "Hyperkalemia"],
        answer: "Hyperkalemia",
        explanation: "",
        image: "images/Screenshot (258).png"
    },
    
    {
        question: "The presence of air-fluid levels in the peritoneum is an indication for:",
        options: ["Conservative management", "Laparotomy", "Observation with serial abdominal exams", "Antibiotics only"],
        answer: "Laparotomy",
        explanation: "",
        image: "images/Screenshot (259).png"
    },
    
    {
        question: "The most common site of osteomyelitis in long bones is:",
        options: ["Diaphysis", "Metaphysis", "Articular surface", "Epiphysis"],
        answer: "Metaphysis",
        explanation: "",
        image: "images/Screenshot (260).png"
    },
    
    {
        question: "The original tensile strength of a wound is restored after:",
        options: ["6 months", "Never", "3 weeks", "3 months"],
        answer: "Never",
        explanation: "",
        image: "images/Screenshot (261).png"
    },
    
    {
        question: "The best way to diagnose abruption placenta is:",
        options: ["Clinically", "Transabdominal ultrasound", "MRI", "Transvaginal ultrasound"],
        answer: "Clinically",
        explanation: "Placental Abruption Overview: https://jpst.it/3Ty8g",
        image: "images/Screenshot (262).png"
    },
    
    {
        question: "The most important test to confirm the correct placement of a nasogastric (NG) tube is:",
        options: ["pH testing of aspirate", "Ultrasound", "Chest X-ray", "Auscultation"],
        answer: "Chest X-ray",
        explanation: "",
        image: "images/Screenshot (263).png"
    },
    
    {
        question: "The most common cause of maternal mortality worldwide is:",
        options: ["Hemorrhage", "Uterine rupture", "Hypertensive disorders (e.g., eclampsia, preeclampsia)", "Sepsis"],
        answer: "Hemorrhage",
        explanation: "",
        image: "images/Screenshot (264).png"
    },
    
    {
        question: "The major complication of fetal demise after 20 weeks is:",
        options: ["Allergy", "Toxemia", "Sepsis", "Coagulopathy"],
        answer: "Coagulopathy",
        explanation: "Intrauterine fetal demise (also called IUFD or stillbirth) occurs when a child dies in the womb at or after the 20th week of pregnancy.",
        image: "images/Screenshot (265).png"
    },
    
    {
        question: "All of the following are causes of purpura and ecchymosis in the chest and buttocks, except:",
        options: ["Disseminated Intravascular Coagulation (DIC)", "Child abuse", "Drug allergy", "Meningococcemia"],
        answer: "Child abuse",
        explanation: "",
        image: "images/Screenshot (266).png"
    },
    
    {
        question: "All of the following can cause a gray-white membrane on the tonsils, except:",
        options: ["Diphtheria (Corynebacterium diphtheriae)", "Ludwig’s angina", "Staphylococcus aureus (superinfection)", " Infectious mononucleosis (Epstein-Barr virus - EBV)"],
        answer: "Ludwig’s angina",
        explanation: "",
        image: "images/Screenshot (267).png"
    },
    
    {
        question: "A 50-year-old patient with deep vein thrombosis (DVT) is found to have elevated PTT. The most likely underlying condition is:",
        options: ["Factor V Leiden mutation", "Protein C or S deficiency", "Antiphospholipid syndrome (APS)", "Antithrombin III deficiency"],
        answer: "Antiphospholipid syndrome (APS)",
        explanation: "When a patient presents with deep vein thrombosis (DVT) coupled with an elevated partial thromboplastin time (PTT), Antiphospholipid syndrome is the prime suspect. APS is an autoimmune disorder where the body produces antiphospholipid antibodies that paradoxically promote clot formation while causing prolonged clotting times in laboratory tests.",
        image: "images/Screenshot (268).png"
    },
    
    {
        question: "All of the following are indications for thrombolysis in pulmonary embolism (PE) except:",
        options: ["Massive PE with shock", "Hemodynamically unstable PE", "High D-Dimer", "Respiratory rate of 25"],
        answer: "Respiratory rate of 25",
        explanation: "",
        image: "images/Screenshot (270).png"
    },
    
    {
        question: "All of the following are risk factors for malignancy in a thyroid nodule except:",
        options: ["Female gender", "Rapid progression", "History of radiation exposure", "Local compression symptoms"],
        answer: "Female gender",
        explanation: "",
        image: "images/Screenshot (271).png"
    },
    
    {
    question: "All of the following increase gastrointestinal (GI) absorption except:",
    options: [
        "Hemochromatosis",
        "Wilson’s disease",
        "Celiac disease",
        "Hyperparathyroidism"
    ],
    answer: "Celiac disease",
    explanation: "**Explanation:**\n\n• The correct answer is **Celiac disease**.\n\n• **Celiac disease** is an autoimmune enteropathy triggered by the ingestion of gluten in genetically susceptible individuals. It causes inflammation and blunting (atrophy) of the intestinal villi in the small intestine, leading to a profound decrease in the absorptive surface area. Therefore, it is a classic cause of **malabsorption** (decreased GI absorption) of multiple nutrients, including fats, iron, calcium, folate, and fat-soluble vitamins.\n\n• Why the other options are incorrect (as they DO increase GI absorption):\n  • **Hemochromatosis**: True. This is a genetic disorder (most commonly an HFE gene mutation) characterized by the pathologically **increased intestinal absorption of iron**, leading to toxic iron overload in parenchymal organs (liver, heart, pancreas).\n  • **Wilson’s disease**: True. While the primary defect in Wilson's disease is impaired biliary excretion of copper, classic internal medicine textbooks (such as Harrison's Principles of Internal Medicine) explicitly group it with hemochromatosis as one of the rare clinical conditions where the gastrointestinal **absorption of a specific metal (copper) is inappropriately increased** despite total body overload.\n  • **Hyperparathyroidism**: True. Primary hyperparathyroidism results in elevated parathyroid hormone (PTH). PTH stimulates the enzyme 1-alpha-hydroxylase in the kidneys, which converts vitamin D into its most active form, **calcitriol (1,25-dihydroxycholecalciferol)**. High levels of calcitriol directly **increase gastrointestinal absorption of calcium**.\n\n• **🧠 Exam pearl**: *GI Absorption & Mineral Overload High-Yield Facts:*\n  *– **Increased Absorption States**:\n    1. **Hemochromatosis**: Increased **Iron** absorption (due to low hepcidin).\n    2. **Wilson’s Disease**: Increased **Copper** absorption/retention.\n    3. **Hyperparathyroidism**: Increased **Calcium** absorption (driven by PTH-induced calcitriol production).\n  *– **Decreased Absorption (Malabsorption) States**:\n    1. **Celiac Disease**: Autoimmune villous atrophy (anti-tTG, anti-EMA antibodies).\n    2. **Crohn’s Disease**: Transmural inflammation, especially terminal ileum involvement (decreased B12 and bile acid absorption).\n    3. **Chronic Pancreatitis**: Exocrine insufficiency leading to fat malabsorption (steatorrhea).\n  *– **Clinical Rule**: When evaluating a patient with abnormal mineral levels, always trace the hormonal or genetic pathway. For example, hypercalcemia in primary hyperparathyroidism is driven by bone resorption, renal calcium reabsorption, and *increased GI absorption* via Vitamin D activation.*\n\n• Therefore, **Celiac disease is the exception, as it is a classic malabsorptive disorder that decreases GI absorption, unlike the other conditions which increase it**.",
    image: ""
},
    
    {
    question: "Which of the following is a protein biomarker for preterm premature rupture of membranes (PPROM)?",
    options: [
        "Beta-hCG",
        "Fetal fibronectin (fFN)",
        "Nitrazine test",
        "Pregnancy-associated plasma protein A (PAPP-A)"
    ],
    answer: "Fetal fibronectin (fFN)",
    explanation: "**Explanation:**\n\n• The correct answer is **Fetal fibronectin (fFN)**.\n\n• **Fetal fibronectin (fFN)** is an extracellular matrix glycoprotein that acts as a \"biological glue\" between the fetal membranes and the maternal decidua. Its detection in cervicovaginal secretions between 22 and 35 weeks of gestation is a well-established protein biomarker used to predict the risk of preterm birth, including spontaneous preterm labor and preterm premature rupture of membranes (PPROM). A negative fFN test has a very high negative predictive value, meaning it is excellent for ruling out imminent preterm delivery.\n\n• Why the other options are incorrect:\n  • **Nitrazine test**: False. This is a pH indicator test, **not a protein**. Amniotic fluid is alkaline (pH 7.0–7.5), so it turns Nitrazine paper blue. However, it is prone to false positives (e.g., from blood, semen, or bacterial vaginosis).\n  • **Beta-hCG**: False. While beta-hCG is a glycoprotein hormone and its presence in vaginal fluid can sometimes be used off-label to diagnose membrane rupture, it is primarily a biomarker for confirming pregnancy, monitoring trophoblastic disease, and first-trimester aneuploidy screening. It is not the standard clinical protein biomarker for PPROM risk assessment.\n  • **Pregnancy-associated plasma protein A (PAPP-A)**: False. PAPP-A is a glycoprotein produced by the trophoblast, but it is primarily used as a biomarker in first-trimester combined screening for chromosomal abnormalities (e.g., Down syndrome), not for PPROM.\n\n• **🧠 Exam pearl**: *Premature Rupture of Membranes (PROM) & Preterm Labor High-Yield Facts:*\n  *– **fFN**: A **protein biomarker** for predicting *preterm birth* and PPROM. Best used for its high negative predictive value (reassurance if negative).\n  *– **Specific Diagnostic Protein Biomarkers for ROM**: The most accurate commercial protein biomarker tests specifically designed to *diagnose* ruptured membranes are **Placental alpha-microglobulin-1 (PAMG-1)** (ROM Plus) and **Insulin-like growth factor binding protein-1 (IGFBP-1)** (AmniSure). These proteins are found in very high concentrations in amniotic fluid and are highly specific for membrane rupture.\n  *– **Traditional Diagnostic Triad for ROM**:\n    1. **Pooling** of amniotic fluid in the posterior vaginal fornix on sterile speculum exam.\n    2. **Nitrazine test** (positive = blue/pH > 6.5).\n    3. **Ferning pattern** (arborization) on microscopic examination of dried vaginal fluid.\n\n• Therefore, **fetal fibronectin is the correct answer as it is a recognized protein biomarker used in the risk assessment of preterm birth and PPROM**.",
    image: ""
},
    
    {
        question: "A female has a last menstrual period (LMP) on March 1st. What is her estimated due date (EDD)?",
        options: ["1st December", "8th December", "15th December", "22nd November"],
        answer: "8th December",
        explanation: "",
        image: "images/Screenshot (275).png"
    },
    
     {
    question: "What is the best treatment for Budd-Chiari syndrome?",
    options: [
        "Anticoagulant therapy",
        "Diuretics",
        "Liver transplant",
        "Antibiotics"
    ],
    answer: "Anticoagulant therapy",
    explanation: "**Explanation:**\n\n• The correct answer is **Anticoagulant therapy**.\n\n• **Budd-Chiari syndrome** is a rare condition characterized by the obstruction of hepatic venous outflow, most commonly caused by thrombosis of the hepatic veins or the inferior vena cava (IVC). The cornerstone and best initial medical treatment for acute Budd-Chiari syndrome is **anticoagulant therapy** (e.g., heparin followed by long-term oral anticoagulation). Anticoagulation is critical to prevent further propagation of the thrombus, promote recanalization of the obstructed veins, and improve overall survival.\n\n• Why the other options are incorrect:\n  • **Diuretics**: False. While diuretics (e.g., spironolactone and furosemide) are used as an adjunctive medical therapy to manage symptoms of ascites and fluid overload, they do not treat the underlying pathophysiological cause (venous thrombosis) and are not the primary definitive treatment.\n  • **Liver transplant**: False. Orthotopic liver transplantation is reserved as a salvage therapy for patients who present with fulminant hepatic failure or those who have progressed to end-stage cirrhosis and have failed less invasive interventions (such as thrombolysis, angioplasty, or transjugular intrahepatic portosystemic shunt [TIPS]).\n  • **Antibiotics**: False. Antibiotics have no role in the treatment of Budd-Chiari syndrome unless there is a concurrent, unrelated bacterial infection.\n\n• **🧠 Exam pearl**: *Budd-Chiari Syndrome High-Yield Facts:*\n  *– **Classic Triad**: Abdominal pain, hepatomegaly, and ascites.\n  *– **Pathophysiology**: Hepatic venous outflow obstruction (thrombosis of hepatic veins or IVC).\n  *– **Risk Factors**: Hypercoagulable states are the most common underlying cause. Think **Polycythemia vera**, **Factor V Leiden**, **Protein C/S deficiency**, **Antiphospholipid syndrome**, **Paroxysmal nocturnal hemoglobinuria (PNH)**, pregnancy, and oral contraceptive use.\n  *– **Diagnostic Test of Choice**: Doppler ultrasound of the liver (shows absent or reversed flow in hepatic veins).\n  *– **Management Step-Up Approach**:\n    1. **Anticoagulation** (first-line for all patients).\n    2. **Endovascular interventions** (catheter-directed thrombolysis or angioplasty/stenting).\n    3. **TIPS** (if refractory to medical/endovascular therapy).\n    4. **Liver transplantation** (for fulminant failure or end-stage cirrhosis).\n\n• Therefore, **anticoagulant therapy is the best and most critical initial treatment to address the underlying thrombotic event in Budd-Chiari syndrome**.",
    image: ""
},
    
     {
        question: "A 10-year-old boy presents with a headache for 3 weeks. All of the following are possible causes EXCEPT:",
        options: ["Hypertension (HTN)", "Sinusitis", "Migraine", "Meningitis"],
        answer: "Hypertension (HTN)",
        explanation: "While hypertension can cause headaches, it is less common in children, especially as a primary cause of a headache lasting for three weeks. The other options are more likely causes of prolonged headaches in a child:",
        image: "images/Screenshot (277).png"
    },
    
     {
        question: "A patient presents with a history of severe mid-epigastric pain and a normal (free) chest X-ray. What is the best treatment?",
        options: ["Observation", "Surgical intervention", "Endoscopy", "Barium enema"],
        answer: "Endoscopy",
        explanation: "",
        image: "images/Screenshot (278).png"
    },
    
     {
        question: "What is the most common cause of unilateral nasal discharge in children?",
        options: ["Foreign body", "Sinusitis", "Neoplasm", "Allergic rhinitis"],
        answer: "Foreign body",
        explanation: "",
        image: "images/Screenshot (279).png"
    },
    
     {
        question: "A patient presents with ascending paralysis and hyporeflexia. What is the most likely diagnosis?",
        options: ["Myasthenia Gravis", "Guillain-Barré Syndrome (GBS)", "Amyotrophic Lateral Sclerosis (ALS)", "Multiple Sclerosis (MS)"],
        answer: "Guillain-Barré Syndrome (GBS)",
        explanation: "",
        image: "images/Screenshot (280).png"
    },
    
     {
    question: "Pathologic proteinuria in pregnancy is defined as:",
    options: [
        "100 mg/24 hours",
        "150 mg/24 hours",
        "250 mg/24 hours",
        ">300 mg/24 hours"
    ],
    answer: ">300 mg/24 hours",
    explanation: "**Explanation:**\n\n• The correct answer is **>300 mg/24 hours**.\n\n• During a normal pregnancy, the glomerular filtration rate (GFR) increases significantly (by up to 50%), which leads to an increase in the filtered load of proteins. As a result, normal physiological proteinuria in pregnancy can be up to **300 mg per 24 hours** (compared to the non-pregnant normal limit of <150 mg/24 hours). Therefore, **pathologic proteinuria** in a pregnant woman is defined as the excretion of **$\ge$ 300 mg of protein in a 24-hour urine collection**.\n\n• Why the other options are incorrect:\n  • **150 mg/24 hours**: False. This is the upper limit of normal for a *non-pregnant* adult. In pregnancy, this amount is well within normal physiological limits.\n  • **100 mg/24 hours & 250 mg/24 hours**: False. Both of these values are below the 300 mg threshold and are considered normal physiological findings during pregnancy.\n\n• **🧠 Exam pearl**: *Proteinuria & Preeclampsia High-Yield Facts:*\n  *– **Normal Pregnancy**: Protein excretion can normally increase up to **300 mg/24 hours** due to increased GFR.\n  *– **Pathologic Proteinuria in Pregnancy**: Defined as **$\ge$ 300 mg per 24-hour urine collection**.\n  *– **Alternative Diagnostic Methods**: Since 24-hour urine collection is cumbersome and takes time, a **urine protein-to-creatinine ratio (UPCR) $\ge$ 0.3** is widely accepted as an accurate and faster alternative to the 24-hour collection for diagnosing pathologic proteinuria. A urine dipstick reading of **2+** can also be used if quantitative methods are unavailable.\n  *– **Preeclampsia Criteria**: New-onset hypertension (BP $\ge$ 140/90 mmHg) after 20 weeks of gestation PLUS proteinuria ($\ge$ 300 mg/24h, UPCR $\ge$ 0.3, or dipstick 2+). *Note: Under current ACOG guidelines, in the absence of proteinuria, preeclampsia can still be diagnosed if new-onset hypertension is accompanied by severe features (e.g., thrombocytopenia, impaired liver function, renal insufficiency, pulmonary edema, or new-onset cerebral/visual disturbances).*\n\n• Therefore, **pathologic proteinuria in pregnancy is defined as >300 mg/24 hours, which is a key diagnostic criterion for preeclampsia**.",
    image: ""
},
    
     {
        question: "What is the best way to collect a urine sample for diagnosing UTI in pregnancy?",
        options: ["After voiding", "Midstream urine (clean catch)", "Catheterized sample", "First morning urine sample"],
        answer: "Midstream urine (clean catch)",
        explanation: "",
        image: "images/Screenshot (282).png"
    },
    
     {
        question: "The presence of endometrial tissue within the myometrium is called:",
        options: ["Leiomyoma", "Endometrial hyperplasia", "Adenomyosis", "Endometriosis"],
        answer: "Adenomyosis",
        explanation: "",
        image: "images/Screenshot (283).png"
    },
    
     {
        question: "All of the following statements about peritonitis are true except:",
        options: ["Tuberculous (TB) peritonitis can cause peritonitis with or without ascites.", "Peritonitis usually requires surgery because it is mostly due to bacterial infection.", "Primary peritonitis usually has no intra-abdominal source of infection.", "Peritonitis is more common in women and children."],
        answer: "Peritonitis is more common in women and children.",
        explanation: "",
        image: "images/Screenshot (284).png"
    },
    
     {
        question: "All of the following are signs of appendicitis except:",
        options: ["Iliopsoas sign", "Murphy’s sign", "Rovsing’s sign", "Obturator sign"],
        answer: "Murphy’s sign",
        explanation: "",
        image: "images/Screenshot (285).png"
    },
    
     {
        question: "Trauma to the pancreas can cause all of the following except:",
        options: [" Pancreatic fistula", "Pancreatic pseudocyst", "Pancreatic duct injury", "Pancreas divisum"],
        answer: "Pancreas divisum",
        explanation: "Pancreas divisum is a congenital anomaly where the dorsal and ventral pancreatic ducts fail to fuse during embryological development. Since pancreas divisum is a structural anomaly present from birth, trauma cannot cause this condition. It is the most common congenital pancreatic duct anomaly.",
        image: "images/Screenshot (286).png"
    },
    
     {
        question: "The female structure that correlates with the scrotum in males is:",
        options: ["Labia minora", "Clitoris", "Labia majora", "Ovaries"],
        answer: "Labia majora",
        explanation: "",
        image: "images/Screenshot (287).png"
    },
    
     {
        question: "The best way to detect the cause of bright red blood vomiting in an alcoholic patient is:",
        options: ["Arteriography", "Endoscopy", "CT scan", "Ultrasound"],
        answer: "Endoscopy",
        explanation: "",
        image: "images/Screenshot (288).png"
    },
    
     {
        question: "A 15-year-old male presents with a sudden right lower quadrant (RLQ) tenderness and testicular pain. What is the most likely diagnosis?",
        options: ["Appendicitis", "Epididymitis", "Testicular torsion", "Hernia"],
        answer: "Testicular torsion",
        explanation: "",
        image: "images/Screenshot (290).png"
    },
    
     {
        question: "The oxygen requirement per minute for a 70 kg man is:",
        options: ["150 mL/min", "250 mL/min", "350 mL/min", "450 mL/min"],
        answer: "250 mL/min",
        explanation: "",
        image: "images/Screenshot (291).png"
    },
    
     {
        question: "All are features of Ankylosing Spondylitis (AS) except:",
        options: ["Occurs in patients > 70 years", "More common in males", "Associated with HLA-B27", "Pain lessens with movement"],
        answer: "Occurs in patients > 70 years",
        explanation: "",
        image: "images/Screenshot (292).png"
    },
    
     {
        question: "A 9-month-old baby had gastroenteritis and later developed vomiting and diarrhea with blood and mucus. What is the most likely surgical cause?",
        options: ["Viral gastroenteritis", "Salmonella", "Amebiasis", "Intussusception"],
        answer: "Intussusception",
        explanation: "Intussusception is the most likely surgical cause of bloody-mucoid diarrhea in an infant, often following gastroenteritis. It requires urgent intervention.",
        image: "images/Screenshot (293).png"
    },
    
     {
        question: "Hypercalcemia is seen in all except:",
        options: ["Hyperparathyroidism", "Malignancy", "Sarcoidosis", "Hypoparathyroidism"],
        answer: "Hypoparathyroidism",
        explanation: "",
        image: "images/Screenshot (294).png"
    },
    
     {
        question: "All are causes of thrombocytopenia except:",
        options: ["Essential thrombocytosis", "Immune thrombocytopenic purpura (ITP)", "Disseminated intravascular coagulation (DIC)", "Thrombotic thrombocytopenic purpura (TTP)"],
        answer: "Essential thrombocytosis",
        explanation: "",
        image: "images/Screenshot (295).png"
    },
    
     {
        question: "All of the following can cause huge hepatomegaly except:",
        options: ["Non-alcoholic fatty liver disease (NAFLD)", "Hepatic malignancy (e.g., hepatocellular carcinoma, metastatic cancer)", "Glycogen storage diseases", "Advanced stage of cirrhosis"],
        answer: "Advanced stage of cirrhosis",
        explanation: "",
        image: "images/Screenshot (296).png"
    },
    
     {
        question: "All are causes of cataract except:",
        options: ["Hypertension (HTN)", "Diabetes Mellitus (DM)", "Trauma", "Steroid use", "Ultraviolet (UV) ray exposure"],
        answer: "Hypertension (HTN)",
        explanation: "",
        image: "images/Screenshot (297).png"
    },
    
     {
        question: "What should be done immediately after removing an endotracheal tube (ETT)?",
        options: ["Administer oxygen", "Suction", "Give nebulized bronchodilators", "Perform chest X-ray immediately"],
        answer: "Suction",
        explanation: "",
        image: "images/Screenshot (298).png"
    },
    
     {
        question: "All are true about fluid management except:",
        options: ["Hartmann’s solution is better than normal saline (NS) in renal disease", "Normal saline (NS) can cause hyperchloremic metabolic acidosis", "Dextrose 5% is not suitable for resuscitation", "Colloids have a higher intravascular retention time than crystalloids"],
        answer: "Hartmann’s solution is better than normal saline (NS) in renal disease",
        explanation: "Hartmann’s solution contains potassium (approximately 5 mEq/L), which can be problematic in patients with renal impairment who are already at risk for hyperkalemia.",
        image: "images/Screenshot (299).png"
    },
    
     {
        question: "All are obstructive lung diseases except:",
        options: ["Asthma", "COPD", "Asbestosis", "Cystic Fibrosis"],
        answer: "Asbestosis",
        explanation: "",
        image: "images/Screenshot (300).png"
    },
    
     {
        question: "Engagement occurs when the biparietal diameter (BPD) descends below:",
        options: ["Mid pelvis", "Pelvic inlet", "Pelvic outlet", "Ischial tuberosity"],
        answer: "Pelvic inlet",
        explanation: "",
        image: "images/Screenshot (301).png"
    },
    
     {
        question: "ST elevation in leads II, III, and aVF indicates occlusion of which artery?",
        options: ["Left anterior descending (LAD) artery", "Left circumflex (LCx) artery", "Right coronary artery (RCA)", "Posterior descending artery (PDA)"],
        answer: "Right coronary artery (RCA)",
        explanation: "",
        image: "images/Screenshot (302).png"
    },
    
     {
        question: "All of the following are used to treat asthma except:",
        options: ["Beta-2 agonists (e.g., Albuterol, Salmeterol)", "Inhaled corticosteroids (e.g., Budesonide, Fluticasone)", "Leukotriene receptor antagonists (e.g., Montelukast, Zafirlukast)", "Beta-blockers (e.g., Propranolol, Metoprolol)"],
        answer: "Beta-blockers (e.g., Propranolol, Metoprolol)",
        explanation: "",
        image: "images/Screenshot (303).png"
    },
    
     {
        question: "Laparotomy is NOT indicated in which of the following conditions?",
        options: ["2nd stage liver trauma", "Peritonitis", "Uncontrolled bleeding", "Gallstone"],
        answer: "Gallstone",
        explanation: "",
        image: "images/Screenshot (304).png"
    },
  
  
    // Add more questions here
];

const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options');
const explanationContainer = document.getElementById('explanation');
const imageContainer = document.getElementById('image-container');
const nextButton = document.getElementById('next-btn');
const finishButton = document.getElementById('finish-btn');
const resultContainer = document.getElementById('result');
const tryAgainButton = document.getElementById('try-again-btn');
const startButton = document.getElementById('start-btn');
const quizExplanation = document.getElementById('quiz-explanation');
const timerContainer = document.getElementById('timer-container');
const timerDisplay = document.getElementById('timer');
const toggleTimerButton = document.getElementById('toggle-timer-btn');
const questionSearchForm = document.getElementById('question-search-form');
const sidebar = document.getElementById('sidebar');
const markedQuestionsList = document.getElementById('marked-questions-list');
const toggleSidebarButton = document.getElementById('toggle-sidebar-btn');

// Variables for quiz state and timer - using QUIZ_ID for localStorage keys
let currentQuestionIndex = localStorage.getItem(`currentQuestionIndex_${QUIZ_ID}`) ? 
    parseInt(localStorage.getItem(`currentQuestionIndex_${QUIZ_ID}`)) : 0;
let score = localStorage.getItem(`score_${QUIZ_ID}`) ? 
    parseInt(localStorage.getItem(`score_${QUIZ_ID}`)) : 0;
let timerInterval;
let isTimerPaused = false;
let answeredQuestions = localStorage.getItem(`answeredQuestions_${QUIZ_ID}`) ? 
    JSON.parse(localStorage.getItem(`answeredQuestions_${QUIZ_ID}`)) : [];
let markedQuestions = localStorage.getItem(`markedQuestions_${QUIZ_ID}`) ? 
    JSON.parse(localStorage.getItem(`markedQuestions_${QUIZ_ID}`)) : [];

// Function to recalculate score based on answered questions
function recalculateScore() {
    let correctCount = 0;
    answeredQuestions.forEach(index => {
        // Check if the answer for this question was correct
        const selectedOption = localStorage.getItem(`answer_${QUIZ_ID}_${index}`);
        if (selectedOption && selectedOption === quizData[index].answer) {
            correctCount++;
        }
    });
    score = correctCount;
    localStorage.setItem(`score_${QUIZ_ID}`, score);
    return score;
}

// Call this when loading the page to ensure score is correct
recalculateScore();

// Function to create a checkbox for marking a question
function createCheckbox(questionIndex) {
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `question-${questionIndex}-checkbox`;
    checkbox.checked = markedQuestions.includes(questionIndex);
    checkbox.addEventListener('change', () => toggleMarkQuestion(questionIndex));
    return checkbox;
}

// Function to toggle the marking of a question
function toggleMarkQuestion(questionIndex) {
    if (markedQuestions.includes(questionIndex)) {
        markedQuestions = markedQuestions.filter(index => index !== questionIndex);
    } else {
        markedQuestions.push(questionIndex);
    }
    markedQuestions.sort((a, b) => a - b);
    updateMarkedQuestionsList();
    localStorage.setItem(`markedQuestions_${QUIZ_ID}`, JSON.stringify(markedQuestions));
}

// Update the sidebar with the marked questions
function updateMarkedQuestionsList() {
    markedQuestionsList.innerHTML = '';
    
    // Sort the marked questions in numerical order before displaying
    const sortedMarkedQuestions = [...markedQuestions].sort((a, b) => a - b);
    
    sortedMarkedQuestions.forEach((index) => {
        const li = document.createElement('li');
        li.textContent = `Question ${index + 1}`;
        li.addEventListener('click', () => goToQuestion(index));
        markedQuestionsList.appendChild(li);
    });
    
    // Limit sidebar height to accommodate up to 100 questions
    if (markedQuestions.length > 0) {
        sidebar.style.overflowY = 'auto';
        sidebar.style.maxHeight = 'calc(100vh - 40px)';
    } else {
        sidebar.style.overflowY = 'hidden';
    }
}

// Function to navigate to a specific question
function goToQuestion(questionIndex) {
    currentQuestionIndex = questionIndex;
    loadQuestion();
    sidebar.style.left = '-250px';
    localStorage.setItem(`currentQuestionIndex_${QUIZ_ID}`, currentQuestionIndex);
}

// Function to load a question
function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    const questionNumber = currentQuestionIndex + 1;
    questionContainer.textContent = `Question ${questionNumber}: ${currentQuestion.question}`;
    optionsContainer.innerHTML = '';
    explanationContainer.innerHTML = '';
    imageContainer.innerHTML = '';
    
    explanationContainer.style.display = 'none';

    currentQuestion.options.forEach(option => {
        const choice = document.createElement('div');
        choice.textContent = option;
        choice.classList.add('choice');

        // Check if this question has been answered before
        if (answeredQuestions.includes(currentQuestionIndex)) {
            const selectedAnswer = localStorage.getItem(`answer_${QUIZ_ID}_${currentQuestionIndex}`);
            if (option === currentQuestion.answer) {
                choice.classList.add('correct');
            } else if (option === selectedAnswer && selectedAnswer !== currentQuestion.answer) {
                choice.classList.add('incorrect');
            }
            choice.classList.add('answered');
        }

        choice.addEventListener('click', () => {
            if (!answeredQuestions.includes(currentQuestionIndex)) {
                checkAnswer(option, choice);
            }
        });
        optionsContainer.appendChild(choice);
    });

    nextButton.disabled = false;

    if (answeredQuestions.includes(currentQuestionIndex)) {
        // Display the explanation and image if the question has already been answered
        displayExplanation(currentQuestion);
    }

    // Add checkbox to the question (without removing existing content)
    const existingCheckbox = document.getElementById(`question-${currentQuestionIndex}-checkbox`);
    if (!existingCheckbox) {
        const checkbox = createCheckbox(currentQuestionIndex);
        questionContainer.appendChild(checkbox);
    }
}

// Function to parse bold syntax in text
function parseBoldSyntax(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

// Function to display the explanation and image with organized formatting
function displayExplanation(currentQuestion) {
    explanationContainer.innerHTML = '';
    imageContainer.innerHTML = '';

    let explanationText = currentQuestion.explanation || '';
    
    // Normalize line breaks
    explanationText = explanationText
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n');
    
    const lines = explanationText.split('\n');
    
    lines.forEach(line => {
        line = line.trim();
        if (line === '') {
            const spacer = document.createElement('div');
            spacer.style.height = '12px';
            explanationContainer.appendChild(spacer);
            return;
        }

        const lineElement = document.createElement('div');

        // Handle bullet points
        if (line.startsWith('- ') || line.startsWith('* ') || line.startsWith('• ')) {
            lineElement.classList.add('bullet-point');
            const content = line.substring(2).trim();
            lineElement.innerHTML = parseBoldSyntax('• ' + content);
        }
        // Handle numbered points
        else if (/^\d+\.\s/.test(line)) {
            lineElement.classList.add('numbered-point');
            lineElement.innerHTML = parseBoldSyntax(line);
        }
        // Check if this line contains a URL
        else if (/(https?:\/\/[^\s]+)/.test(line)) {
            lineElement.classList.add('explanation-paragraph');
            const urlRegex = /(https?:\/\/[^\s]+)/g;
            const parts = line.split(urlRegex);
            parts.forEach(part => {
                if (part.match(urlRegex)) {
                    const link = document.createElement('a');
                    link.href = part;
                    link.textContent = part;
                    link.target = '_blank';
                    link.classList.add('url-link');
                    lineElement.appendChild(link);
                } else {
                    const textNode = document.createTextNode(part);
                    lineElement.appendChild(textNode);
                }
            });
        }
        // Regular paragraph
        else {
            lineElement.classList.add('explanation-paragraph');
            lineElement.innerHTML = parseBoldSyntax(line);
        }

        explanationContainer.appendChild(lineElement);
    });

    explanationContainer.style.display = 'block';

    if (currentQuestion.image) {
        const img = document.createElement('img');
        img.src = currentQuestion.image;
        img.alt = 'Explanation Image';
        imageContainer.appendChild(img);
        imageContainer.style.display = 'block';
    } else {
        imageContainer.style.display = 'none';
    }
}

function startQuiz() {
    console.log("Starting quiz...");
    questionSearchForm.style.display = 'none';
    toggleTimerButton.style.display = 'none';
    startButton.style.display = 'none';
    document.querySelector('.medical-assistant-container').style.display = 'block';
    toggleSidebarButton.style.display = 'block';
    quizExplanation.style.display = 'block';
    
    // Reset question index if it's a new quiz (no answered questions)
    if (answeredQuestions.length === 0) {
        currentQuestionIndex = 0;
    }
    
    loadQuestion();
    console.log("Quiz started, first question loaded");

    nextButton.style.display = 'block';
    finishButton.style.display = 'block';
    timerContainer.style.display = 'block';
    toggleTimerButton.style.display = 'block';
    questionSearchForm.style.display = 'block';

    startTimer();
    setTimeout(() => {
        quizExplanation.style.display = 'none';
    }, 50);
}

// Function to start the timer
function startTimer(remainingTime = 7200) {
    updateTimerDisplay(remainingTime);
    timerInterval = setInterval(() => {
        remainingTime--;
        updateTimerDisplay(remainingTime);
        if (remainingTime === 0) {
            clearInterval(timerInterval);
            showResult();
        }
    }, 1000);
}

// Function to update the timer display
function updateTimerDisplay(timeLeft) {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timerDisplay.textContent = formattedTime;
}

// Function to toggle the timer (pause/resume)
function toggleTimer() {
    if (isTimerPaused) {
        resumeTimer();
        toggleTimerButton.textContent = 'Pause Timer';
    } else {
        pauseTimer();
        toggleTimerButton.textContent = 'Resume Timer';
    }
    isTimerPaused = !isTimerPaused;
}

// Function to pause the timer
function pauseTimer() {
    clearInterval(timerInterval);
}

// Function to resume the timer
function resumeTimer() {
    const remainingTime = timerDisplay.textContent.split(":");
    const minutes = parseInt(remainingTime[0]);
    const seconds = parseInt(remainingTime[1]);
    const totalTimeInSeconds = minutes * 60 + seconds;
    startTimer(totalTimeInSeconds);
}

// Function to check the selected answer
function checkAnswer(selectedOption, selectedChoice) {
    const currentQuestion = quizData[currentQuestionIndex];
    const correctOption = currentQuestion.answer;

    const options = Array.from(document.querySelectorAll('.choice'));
    options.forEach(option => option.classList.remove('correct', 'incorrect'));

    if (selectedOption === correctOption) {
        score++;
        selectedChoice.classList.add('correct');
    } else {
        selectedChoice.classList.add('incorrect');
        const correctChoice = options.find(option => option.textContent === correctOption);
        if (correctChoice) {
            correctChoice.classList.add('correct');
        }
    }

    // Save the selected answer
    localStorage.setItem(`answer_${QUIZ_ID}_${currentQuestionIndex}`, selectedOption);

    options.forEach(option => {
        option.classList.add('answered');
    });

    if (!answeredQuestions.includes(currentQuestionIndex)) {
        answeredQuestions.push(currentQuestionIndex);
        localStorage.setItem(`answeredQuestions_${QUIZ_ID}`, JSON.stringify(answeredQuestions));
    }

    // Save the updated score
    localStorage.setItem(`score_${QUIZ_ID}`, score);

    nextButton.disabled = false;

    displayExplanation(currentQuestion);
}

// Function to show the next question
function showNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
        localStorage.setItem(`currentQuestionIndex_${QUIZ_ID}`, currentQuestionIndex);
    } else {
        showResult();
    }
}

// Function to display the score popup
function displayScorePopup() {
    const popup = document.createElement('div');
    popup.classList.add('popup');

    const closeButton = document.createElement('button');
    closeButton.textContent = 'Exit';
    closeButton.addEventListener('click', () => {
        popup.remove();
    });

    const scorePercentage = Math.round((score / quizData.length) * 100);
    const scoreText = document.createElement('p');
    scoreText.textContent = `Your Score: ${scorePercentage}%`;
    popup.appendChild(scoreText);

    const messageText = document.createElement('p');
    messageText.textContent = scorePercentage >= 50 ? "Congratulations you passed 🎉" : "Sorry you failed 😔";
    popup.appendChild(messageText);

    popup.appendChild(closeButton);
    document.body.appendChild(popup);
}

// Function to show the result
function showResult() {
    clearInterval(timerInterval);
    nextButton.style.display = 'none';
    finishButton.style.display = 'none';
    timerContainer.style.display = 'none';
    toggleTimerButton.style.display = 'none';
    tryAgainButton.style.display = 'block';
    
    // Hide sidebar when quiz is finished
    sidebar.style.left = '-250px';
    toggleSidebarButton.style.display = 'none';
    
    displayScorePopup();
}

// Function to restart the quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answeredQuestions = [];
    
    // Clear all saved data for this quiz
    localStorage.removeItem(`currentQuestionIndex_${QUIZ_ID}`);
    localStorage.removeItem(`score_${QUIZ_ID}`);
    localStorage.removeItem(`answeredQuestions_${QUIZ_ID}`);
    localStorage.removeItem(`markedQuestions_${QUIZ_ID}`);
    
    // Clear all individual answer records
    for (let i = 0; i < quizData.length; i++) {
        localStorage.removeItem(`answer_${QUIZ_ID}_${i}`);
    }
    
    tryAgainButton.style.display = 'none';
    timerContainer.style.display = 'block';
    toggleTimerButton.style.display = 'block';
    isTimerPaused = false;
    startQuiz();
}

// Event listeners for buttons
nextButton.addEventListener('click', showNextQuestion);
finishButton.addEventListener('click', showResult);
startButton.addEventListener('click', startQuiz);
toggleTimerButton.addEventListener('click', toggleTimer);
tryAgainButton.addEventListener('click', restartQuiz);
toggleSidebarButton.addEventListener('click', () => {
    if (sidebar.style.left === '0px') {
        sidebar.style.left = '-250px';
    } else {
        sidebar.style.left = '0px';
    }
});

// Event listener for clicking anywhere on the screen to close sidebar
document.addEventListener('click', (event) => {
    if (sidebar.style.left === '0px' && 
        !sidebar.contains(event.target) && 
        event.target !== toggleSidebarButton) {
        sidebar.style.left = '-250px';
    }
});

// Event listener for the form submission
questionSearchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const questionNumber = parseInt(document.getElementById('question-search-input').value);
    if (!isNaN(questionNumber) && questionNumber >= 1 && questionNumber <= quizData.length) {
        currentQuestionIndex = questionNumber - 1;
        loadQuestion();
        localStorage.setItem(`currentQuestionIndex_${QUIZ_ID}`, currentQuestionIndex);
    } else {
        alert('Please enter a valid question number.');
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    tryAgainButton.style.display = 'none';
    const savedMarkedQuestions = localStorage.getItem(`markedQuestions_${QUIZ_ID}`);
    if (savedMarkedQuestions) {
        markedQuestions = JSON.parse(savedMarkedQuestions);
        markedQuestions.sort((a, b) => a - b);
    }
    
    // Recalculate score on page load
    recalculateScore();
    
    updateMarkedQuestionsList();
});

// ========== MEDICAL ASSISTANT INTEGRATION ==========

// Initialize Medical Assistant UI
document.addEventListener('DOMContentLoaded', function() {
  initializeMedicalAssistant();
});

function initializeMedicalAssistant() {
  // Medical Assistant button
  const medicalBtn = document.getElementById('medical-assistant-btn');
  if (medicalBtn) {
    medicalBtn.addEventListener('click', openMedicalAssistant);
  }

  // Close modal button
  const closeBtn = document.querySelector('.close-medical-modal');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeMedicalAssistant);
  }

  // Close modal when clicking outside
  const modal = document.getElementById('medical-modal');
  if (modal) {
    modal.addEventListener('click', function(event) {
      if (event.target === modal) {
        closeMedicalAssistant();
      }
    });
  }

  // Ask button handler
  const askBtn = document.getElementById('ask-medical-btn');
  if (askBtn) {
    askBtn.addEventListener('click', askMedicalQuestion);
  }

  // Enter key handler
  const questionInput = document.getElementById('medical-question');
  if (questionInput) {
    questionInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        askMedicalQuestion();
      }
    });
  }

  // Quick question buttons
  const quickButtons = document.querySelectorAll('.quick-question-btn');
  quickButtons.forEach(button => {
    button.addEventListener('click', function() {
      const question = this.getAttribute('data-question');
      document.getElementById('medical-question').value = question;
      askMedicalQuestion();
    });
  });

  // Show warning on first use
  showMedicalDisclaimerWarning();
}

// Open Medical Assistant Modal
function openMedicalAssistant() {
  const modal = document.getElementById('medical-modal');
  if (modal) {
    modal.style.display = 'block';
    
    // Auto-focus the input
    const input = document.getElementById('medical-question');
    if (input) {
      input.focus();
      
      // Auto-fill with current question context (if available)
      const currentQuestionText = document.querySelector('.question-container')?.textContent;
      if (currentQuestionText && !input.value) {
        // Extract just the question part (remove "Question X:")
        const questionMatch = currentQuestionText.match(/Question \d+:\s*(.*)/);
        if (questionMatch && questionMatch[1]) {
          input.value = questionMatch[1];
        }
      }
    }
  }
}

// Close Medical Assistant Modal
function closeMedicalAssistant() {
  const modal = document.getElementById('medical-modal');
  if (modal) {
    modal.style.display = 'none';
    
    // Clear input and response
    const input = document.getElementById('medical-question');
    const response = document.getElementById('medical-response');
    if (input) input.value = '';
    if (response) {
      response.innerHTML = `
        <p style="color: #666; text-align: center;">
          Ask a medical question to get evidence-based information and AI explanations.
        </p>
      `;
    }
  }
}

// Ask Medical Question
async function askMedicalQuestion() {
  const questionInput = document.getElementById('medical-question');
  const question = questionInput.value.trim();
  const askBtn = document.getElementById('ask-medical-btn');
  
  if (!question) {
    alert('Please enter a medical question.');
    return;
  }
  
  // Disable button during processing
  askBtn.disabled = true;
  askBtn.textContent = 'Processing...';
  
  // Clear previous response
  document.getElementById('medical-response').innerHTML = `
    <p style="text-align: center; color: #666;">Processing your question...</p>
  `;
  
  try {
    // Call the medical assistant
    const result = await window.MedicalAssistant.getAnswer(question);
    
    // Display response
    if (result.html) {
      document.getElementById('medical-response').innerHTML = result.html;
    } else if (result.error) {
      document.getElementById('medical-response').innerHTML = `
        <div style="color: #e74c3c; padding: 15px; background: #ffebee; border-radius: 8px; border-left: 4px solid #e74c3c;">
          <strong>❌ Error:</strong> ${result.error}
        </div>
      `;
    }
    
  } catch (error) {
    console.error('Medical Assistant Error:', error);
    document.getElementById('medical-response').innerHTML = `
      <div style="color: #e74c3c; padding: 15px; background: #ffebee; border-radius: 8px; border-left: 4px solid #e74c3c;">
        <strong>❌ Error:</strong> Unable to get medical information. Please check your internet connection.
      </div>
    `;
  } finally {
    // Re-enable button
    askBtn.disabled = false;
    askBtn.textContent = 'Ask Medical Question';
  }
}

// Show Disclaimer Warning on First Use
function showMedicalDisclaimerWarning() {
  if (!localStorage.getItem('medicalAssistantDisclaimerAccepted')) {
    setTimeout(() => {
      const warning = confirm(`
⚠️ MEDICAL ASSISTANT WARNING

This tool provides educational information only.
It is NOT a substitute for professional medical advice, diagnosis, or treatment.

The information comes from:
• PubMed medical research database
• AI educational explanations (optional)

Do you understand and accept this disclaimer?
      `);
      
      if (warning) {
        localStorage.setItem('medicalAssistantDisclaimerAccepted', 'true');
      } else {
        // Disable the feature if user doesn't accept
        const medicalBtn = document.getElementById('medical-assistant-btn');
        if (medicalBtn) {
          medicalBtn.disabled = true;
          medicalBtn.title = 'You must accept the disclaimer to use this feature';
          medicalBtn.style.opacity = '0.5';
          medicalBtn.style.cursor = 'not-allowed';
        }
      }
    }, 1000);
  }
}

console.log("Medical Assistant integration loaded!");