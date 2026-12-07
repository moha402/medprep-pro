// Constants for HTML elements
const QUIZ_ID = 'quiz_2020_2nd'; 
const quizData = [
    {
        question: "A 1-year-old child can do all except:?",
        options: ["Wash hands", "Pull up to stand", "Say “mama” or “dada” specifically", "Use finger-foods / pick up small items (pincer grasp)"],
        answer: "Wash hands",
        explanation: "",
        image: "images/Screenshot (645).png"
    },
    
     {
        question: "A 3-year-old child can do all of the following except:",
        options: ["Ride a tricycle", "Walk up and downstairs without support", "Pedal a tricycle", "Hop on one foot"],
        answer: "Hop on one foot",
        explanation: "",
        image: "images/Screenshot (646).png"
    },
    
     {
        question: "Which of the following cyanotic congenital heart diseases is most likely to present with cyanosis within the first day of life?",
        options: ["Transposition of the Great Arteries (TGA)", "Truncus Arteriosus", "Total Anomalous Pulmonary Venous Return (TAPVR)", "Tetralogy of Fallot"],
        answer: "Transposition of the Great Arteries (TGA)",
        explanation: "",
        image: "images/Screenshot (648).png"
    },
    
     {
        question: "Regarding intravascular hemolysis, which of the following statements is false?",
        options: ["Hemoglobinuria", "Low plasma haptoglobin", "Low urine hemosiderin", "Increased lactate dehydrogenase (LDH)"],
        answer: "Low urine hemosiderin",
        explanation: "",
        image: "images/Screenshot (649).png"
    },
    
     {
        question: "Regarding body fluids, which of the following statements is false?",
        options: ["Total body water in a 70 kg adult is about 60% of body weight.", "A 70 kg adult has about 1400 cc of plasma volume.", "Extracellular fluid makes up about one-third of total body water.", "Intracellular fluid makes up about two-thirds of total body water."],
        answer: "A 70 kg adult has about 1400 cc of plasma volume.",
        explanation: "",
        image: "images/Screenshot (650).png"
    },
    
     {
        question: "The triad of vomiting, fever, and headache is most suggestive of:",
        options: ["Meningitis", "Subarachnoid hemorrhage", "Migraine", "Raised intracranial pressure (ICP)"],
        answer: "Meningitis",
        explanation: "",
        image: "images/Screenshot (651).png"
    },
    
     {
        question: "Which of the following is false regarding cerebrospinal fluid (CSF) analysis in bacterial meningitis?",
        options: ["Increased opening pressure", "Low glucose (CSF to serum glucose ratio < 0.4)", "Elevated protein levels", "Low protein levels"],
        answer: "Low protein levels",
        explanation: "",
        image: "images/Screenshot (652).png"
    },
    
     {
        question: "A patient with uncontrolled hypertension presents with severe abdominal pain radiating to the back. Which is the most likely diagnosis?",
        options: ["Acute pancreatitis", "Abdominal aortic aneurysm (AAA) rupture/dissection", "Acute mesenteric ischemia", "Peptic ulcer perforation"],
        answer: "Abdominal aortic aneurysm (AAA) rupture/dissection",
        explanation: "",
        image: "images/Screenshot (653).png"
    },
    
     {
        question: "What is the most common cause of anemia in children worldwide?",
        options: ["Iron deficiency anemia", "Hemolytic anemia (e.g., G6PD deficiency)", "Aplastic anemia", "Megaloblastic anemia"],
        answer: "Iron deficiency anemia",
        explanation: "",
        image: "images/Screenshot (654).png"
    },
    
     {
    question: "A young male presents with a 4-month history of low back pain and morning stiffness that improves with activity. What is the most likely diagnosis?",
    options: [
        "Mechanical back pain",
        "Rheumatoid arthritis",
        "Ankylosing spondylitis",
        "Osteoarthritis of the spine"
    ],
    answer: "Ankylosing spondylitis",
    explanation: "**Explanation:**\n\n• The correct answer is **Ankylosing spondylitis**.\n\n• **Ankylosing spondylitis (AS)** is a chronic, systemic inflammatory disease that primarily affects the axial skeleton, particularly the sacroiliac joints and spine. The classic presentation is a **young male** (typically onset before age 40) with an insidious onset of chronic low back pain lasting **>3 months**. The hallmark of this *inflammatory* back pain is **morning stiffness that improves with physical activity and worsens with rest**.\n\n• Why the other options are incorrect:\n  • **Mechanical back pain**: False. This is the most common cause of back pain overall, but it typically presents with pain that *worsens* with activity and *improves* with rest. It does not classically cause prolonged morning stiffness that gets better with exercise.\n  • **Rheumatoid arthritis**: False. RA classically presents as a symmetric polyarthritis affecting the small joints of the hands and feet (MCP, PIP, wrists). It rarely involves the lumbar spine (though it can affect the cervical spine, e.g., C1-C2 subluxation).\n  • **Osteoarthritis of the spine**: False. Spinal osteoarthritis (spondylosis) typically affects older adults and follows a *mechanical* pain pattern (worsens with activity, improves with rest), unlike the inflammatory pattern seen in this patient.\n\n• **🧠 Exam pearl**: *Inflammatory vs. Mechanical Back Pain High-Yield Facts:*\n  *– **Inflammatory Back Pain (e.g., Ankylosing Spondylitis)**:\n    *  **Onset**: Insidious, typically in patients **<40 years old**.\n    *  **Duration**: Chronic (**>3 months**).\n    *  **Pattern**: Morning stiffness >30 minutes, **improves with exercise**, worsens with rest, may wake the patient in the second half of the night.\n    *  **Associations**: **HLA-B27** positive, acute anterior uveitis, inflammatory bowel disease (IBD), psoriasis, and aortic regurgitation.\n    *  **Imaging**: X-ray may show **sacroiliitis** (early) or \"**bamboo spine**\" (late, due to syndesmophyte formation and fusion).\n  *– **Mechanical Back Pain**:\n    *  **Pattern**: Worsens with activity/loading, improves with rest.\n    *  **Causes**: Muscle strain, herniated disc, spinal stenosis, osteoarthritis.\n  *– **First-line Treatment for AS**: **NSAIDs** (e.g., indomethacin, naproxen) and dedicated **physical therapy/exercise**. TNF-alpha inhibitors (e.g., adalimumab, infliximab) or IL-17 inhibitors (e.g., secukinumab) are used for refractory cases.\n\n• Therefore, **ankylosing spondylitis is the most likely diagnosis given the classic demographic and the hallmark inflammatory back pain pattern**.",
    image: ""
},
    
     {
        question: "Which of the following is an indication for antibiotic prophylaxis before a dental procedure?",
        options: ["Prosthetic mitral valve", "Bicuspid aortic valve", "Mitral valve prolapse", "All of the above"],
        answer: "Prosthetic mitral valve",
        explanation: "",
        image: "images/Screenshot (656).png"
    },
    
     {
        question: "An elderly man presents with gross, painless hematuria. What is the most likely diagnosis?",
        options: ["Urinary tract infection", "Bladder cancer", "Kidney stone", "Glomerulonephritis"],
        answer: "Bladder cancer",
        explanation: "",
        image: "images/Screenshot (657).png"
    },
    
     {
        question: "All are true regarding strokes except:",
        options: ["Hypertension is a major risk factor", "Ischemic stroke is more common than hemorrhagic", "Hemorrhagic strokes generally have higher mortality", "The most common cause of stroke is hemorrhage"],
        answer: "The most common cause of stroke is hemorrhage",
        explanation: "",
        image: "images/Screenshot (658).png"
    },
    
     {
        question: "A patient presents with full (entire) right-side facial palsy, including inability to raise the right eyebrow, close the right eye, or move right side of mouth. Which of the following is the most likely localization?",
        options: ["Left cortical (upper motor neuron) lesion", "Right facial nerve lesion (lower motor neuron)", "Left facial nerve lesion (lower motor neuron)", "Right cortical (upper motor neuron) lesion"],
        answer: "Right facial nerve lesion (lower motor neuron)",
        explanation: "",
        image: "images/Screenshot (659).png"
    },
    
     {
        question: "Ovulation typically occurs:",
        options: ["7 days before the next menstrual period", "14 days before the next menstrual period", "14 days after the start of menstruation", "7 days after the start of menstruation"],
        answer: "14 days before the next menstrual period",
        explanation: "For example: In a 30-day cycle, ovulation typically occurs around Day 16, which is 14 days before the start of the next period.",
        image: "images/Screenshot (660).png"
    },
    
     {
        question: "All are true about menstruation except:",
        options: ["Average blood loss is 30–40 mL per cycle", "Heavy menstrual bleeding is defined as blood loss >80 mL per cycle", "Blood loss >100 mL per cycle is considered normal", "Menstrual duration typically ranges from 3 to 7 days"],
        answer: "Blood loss >100 mL per cycle is considered normal",
        explanation: "",
        image: "images/Screenshot (661).png"
    },
    
     {
        question: "Which of the following is not considered a sexually transmitted disease (STD)?",
        options: ["Gonorrhea", "Chlamydia", "Group B Streptococcus (GBS)", "Syphilis"],
        answer: "Group B Streptococcus (GBS)",
        explanation: "",
        image: "images/Screenshot (662).png"
    },
    
     {
        question: "The drug of choice for maintenance therapy in patients with generalized tonic-clonic seizures is:",
        options: ["Phenytoin", "Valproic acid", "Carbamazepine", "Lamotrigine"],
        answer: "Valproic acid",
        explanation: "Valproic acid is considered the first-line drug for maintenance therapy in generalized tonic-clonic seizures because of its broad-spectrum efficacy and favorable pharmacokinetics.",
        image: "images/Screenshot (663).png"
    },
    
     {
        question: "All of the following are complications of gestational diabetes mellitus (GDM) on the fetus except:",
        options: ["Macrosomia", "Neonatal hypoglycemia", "Neonatal hypocalcemia", "Respiratory distress syndrome"],
        answer: "Neonatal hypocalcemia",
        explanation: "",
        image: "images/Screenshot (664).png"
    },
    
     {
        question: "What is the first-line drug for acute seizure (status epilepticus) management in the emergency room?",
        options: ["Phenytoin", "Valproic acid", "Diazepam", "Levetiracetam"],
        answer: "Diazepam",
        explanation: "",
        image: "images/Screenshot (665).png"
    },
    
     {
        question: "All are true about measles except:",
        options: ["Koplik’s spots", "Maculopapular rash beginning on face and spreading downward", "Vesicular rash", "Conjunctivitis"],
        answer: "Vesicular rash",
        explanation: "",
        image: "images/Screenshot (666).png"
    },
    
     {
        question: "All are associated with short stature except:",
        options: ["Turner syndrome", "Achondroplasia", "Hypothyroidism in childhood", "Klinefelter syndrome"],
        answer: "Klinefelter syndrome",
        explanation: "",
        image: "images/Screenshot (667).png"
    },
    
     {
        question: "All are causes of indirect (unconjugated) hyperbilirubinemia in the first days of life except:",
        options: ["Physiologic jaundice", "ABO incompatibility", "Rh incompatibility", "Biliary atresia"],
        answer: "Biliary atresia",
        explanation: "",
        image: "images/Screenshot (668).png"
    },
    
     {
        question: "All of the following are causes of chronic diarrhea with failure to thrive (FTT) except:",
        options: ["Celiac disease", "Inflammatory bowel disease", "Rotavirus gastroenteritis", "Cow’s milk protein allergy"],
        answer: "Rotavirus gastroenteritis",
        explanation: "",
        image: "images/Screenshot (669).png"
    },
    
     {
        question: "All are used to treat hyperkalemia except:",
        options: ["Insulin + glucose", "Sodium bicarbonate", "Calcium gluconate", "Magnesium sulfate"],
        answer: "Magnesium sulfate",
        explanation: "",
        image: "images/Screenshot (670).png"
    },
    
     {
        question: "All are seen in rickets except:",
        options: ["Advanced chronological bone age", "Frontal bossing", "Delayed closure of fontanelles", "Widened wrists and ankles"],
        answer: "Advanced chronological bone age",
        explanation: "",
        image: "images/Screenshot (671).png"
    },
    
     {
        question: "Which vitamin should be given immediately to a baby after birth?",
        options: ["Vitamin A", "Vitamin D", "Vitamin K", "Vitamin C"],
        answer: "Vitamin K",
        explanation: "",
        image: "images/Screenshot (672).png"
    },
    
     {
        question: "Which of the following is harmful to the fetus?",
        options: ["Vitamin A", "Vitamin C", "Folic acid", "Vitamin D"],
        answer: "Vitamin A",
        explanation: "",
        image: "images/Screenshot (673).png"
    },
    
     {
    question: "A child presents with anemia, bruising, fever, and loss of appetite. What is the most important investigation to do?",
    options: [
        "Peripheral blood smear",
        "Coagulation profile",
        "Bone marrow aspiration",
        "Serum iron studies"
    ],
    answer: "Bone marrow aspiration",
    explanation: "**Explanation:**\n\n• The correct answer is **Bone marrow aspiration**.\n\n• The clinical presentation of anemia (pallor, fatigue), bruising (thrombocytopenia), fever (neutropenia/infection), and loss of appetite in a child is highly suspicious for **bone marrow failure** or **acute leukemia** (most commonly Acute Lymphoblastic Leukemia, ALL). The **most important and definitive investigation** to establish the diagnosis, differentiate between leukemia and aplastic anemia, and determine the specific subtype for targeted treatment is a **bone marrow aspiration and biopsy**.\n\n• Why the other options are incorrect:\n  • **Peripheral blood smear**: False. While this is an excellent *initial* test and may show circulating blasts or cytopenias, it is not definitive. A normal peripheral smear does not rule out leukemia (e.g., aleukemic leukemia), making bone marrow examination the most crucial diagnostic step.\n  • **Coagulation profile**: False. This may be useful if there is concern for disseminated intravascular coagulation (DIC), such as in Acute Promyelocytic Leukemia (APL), but it does not diagnose the underlying bone marrow pathology.\n  • **Serum iron studies**: False. These are used to evaluate iron deficiency anemia, which typically presents with isolated microcytic anemia and does not explain the presence of fever and bruising.\n\n• **🧠 Exam pearl**: *Pediatric Pancytopenia & Leukemia High-Yield Facts:*\n  *– **Classic Triad of Bone Marrow Failure/Leukemia**: \n    1. **Anemia** → Pallor, fatigue, weakness.\n    2. **Thrombocytopenia** → Petechiae, purpura, easy bruising, mucosal bleeding.\n    3. **Neutropenia** → Fever, recurrent or severe infections.\n  *– **Additional Red Flags**: Bone pain (due to marrow expansion), hepatosplenomegaly, and lymphadenopathy (highly suggestive of ALL).\n  *– **Diagnostic Pathway**: \n    1. **Initial**: Complete Blood Count (CBC) with differential and Peripheral Blood Smear.\n    2. **Definitive/Most Important**: **Bone marrow aspiration and biopsy** (looking for >20% blasts for acute leukemia diagnosis).\n  *– **Clinical Rule**: Any child presenting with unexplained cytopenias (especially bicytopenia or pancytopenia) accompanied by systemic symptoms (fever, bone pain, weight loss) must be evaluated urgently for leukemia.\n\n• Therefore, **bone marrow aspiration is the most important investigation to definitively diagnose the underlying cause of these alarming symptoms**.",
    image: ""
},
    
     {
        question: "A malignant thyroid mass can be differentiated from a benign one by:",
        options: ["Plain neck X-ray", "Radioactive iodine uptake", "Fine-needle aspiration (FNA)", "Serum thyroglobulin level"],
        answer: "Fine-needle aspiration (FNA)",
        explanation: "",
        image: "images/Screenshot (675).png"
    },
    
     {
        question: "One of the following is used as a prognostic sign indicating that treatment is effective in a patient with hypovolemic shock:",
        options: ["Normal blood pressure", "Urine output", "Pulse oximetry", "Skin color"],
        answer: "Urine output",
        explanation: "",
        image: "images/Screenshot (676).png"
    },
    
     {
    question: "A male patient presents with pneumonia and cavitation on imaging. What is the best choice of treatment?",
    options: [
        "Cephalosporin for 10 days",
        "Erythromycin for 3 weeks",
        "Fluoroquinolone for 10 days",
        "Clindamycin (or similar anaerobic coverage)"
    ],
    answer: "Clindamycin (or similar anaerobic coverage)",
    explanation: "**Explanation:**\n\n• The correct answer is **Clindamycin (or similar anaerobic coverage)**.\n\n• **Cavitary pneumonia** or a **lung abscess** is most commonly caused by the aspiration of oropharyngeal secretions containing mixed **anaerobic bacteria** (e.g., *Peptostreptococcus*, *Fusobacterium*, *Prevotella*, and *Bacteroides* species). This is especially common in patients with risk factors for aspiration, such as altered mental status, alcohol use disorder, poor dentition, or dysphagia. The cornerstone of treatment is prolonged antibiotic therapy with reliable **anaerobic coverage**.\n\n• **Clindamycin** has historically been the classic antibiotic of choice for anaerobic lung infections due to its excellent penetration into lung tissue and abscess cavities. (Note: In modern practice, **Amoxicillin-clavulanate** is also a first-line alternative, but Clindamycin remains the classic board-exam answer for this specific scenario).\n\n• Why the other options are incorrect:\n  • **Cephalosporin for 10 days**: False. Most standard cephalosporins (like ceftriaxone or cephalexin) have poor or no activity against anaerobic bacteria. They would not adequately treat an anaerobic lung abscess.\n  • **Erythromycin for 3 weeks**: False. Erythromycin is a macrolide used primarily for atypical pneumonias (e.g., *Mycoplasma*, *Legionella*). It does not provide adequate coverage for the mixed anaerobic flora responsible for cavitary lung disease.\n  • **Fluoroquinolone for 10 days**: False. While respiratory fluoroquinolones (like levofloxacin or moxifloxacin) are excellent for typical and atypical community-acquired pneumonia, standard fluoroquinolones lack reliable anaerobic coverage (with the exception of moxifloxacin, but even then, it is not the classic first-line monotherapy for a frank lung abscess compared to clindamycin or beta-lactam/beta-lactamase inhibitors).\n\n• **🧠 Exam pearl**: *Cavitary Lung Lesions & Lung Abscess High-Yield Facts:*\n  *– **Classic Presentation**: Indolent onset of fever, night sweats, weight loss, and a **foul-smelling, putrid sputum** (highly specific for anaerobes).\n  *– **Imaging**: Chest X-ray or CT shows a thick-walled cavity with an **air-fluid level**, typically in gravity-dependent lung segments (e.g., superior segments of the lower lobes or posterior segments of the upper lobes).\n  *– **Treatment Duration**: Lung abscesses require **prolonged antibiotic therapy** (typically 3 to 6 weeks, or until imaging shows resolution of the cavity), not just a standard 7- to 10-day course.\n  *– **Alternative First-Line**: **Amoxicillin-clavulanate** is increasingly preferred over clindamycin in modern guidelines due to a better side-effect profile (lower risk of *C. difficile* colitis), but Clindamycin remains the classic tested answer for anaerobic lung coverage.\n  *– **Red Flag**: If a cavitary lesion does not improve with appropriate antibiotics, always consider **malignancy** (e.g., squamous cell carcinoma), **tuberculosis**, or **fungal infection**.\n\n• Therefore, **Clindamycin (or similar anaerobic coverage) is the best choice of treatment for cavitary pneumonia, as it specifically targets the anaerobic bacteria responsible for lung abscesses**.",
    image: ""
},
    
     {
        question: "All are possible differential diagnoses for a right iliac fossa mass (or tenderness) except:",
        options: ["Crohn’s disease", "Appendicitis", "Retroperitoneal accessory spleen", "Pyelonephrosis"],
        answer: "Retroperitoneal accessory spleen",
        explanation: "",
        image: "images/Screenshot (678).png"
    },
    
     {
        question: "Regarding anemia in pregnancy, which one of the following is true?",
        options: ["Hematocrit increases", "Normal hemoglobin (Hb) is 10 g/dL in the third trimester", "Anemia is associated with preterm labor (PTL)", "Plasma volume decreases"],
        answer: "Anemia is associated with preterm labor (PTL)",
        explanation: "",
        image: "images/Screenshot (679).png"
    },
    
     {
        question: "One of the following does not match with iron deficiency anemia:",
        options: ["Pica", "Decreased ferritin", "Decreased transferrin saturation", "Decreased iron binding capacity"],
        answer: "Decreased iron binding capacity",
        explanation: "",
        image: "images/Screenshot (680).png"
    },
    
    {
        question: "Which of the following antidote pairings is incorrect?",
        options: ["Iron → Deferoxamine", "Paracetamol → N-acetylcysteine", "Benzodiazepines → Naloxone", "Organophosphate → Atropine"],
        answer: "Benzodiazepines → Naloxone",
        explanation: "",
        image: "images/Screenshot (681).png"
    },
    
     {
    question: "Which of the following is NOT used to determine the severity of acute pancreatitis?",
    options: [
        "Age",
        "White Blood Cell count (WBC)",
        "Lactate Dehydrogenase (LDH)",
        "Serum Amylase"
    ],
    answer: "Serum Amylase",
    explanation: "**Explanation:**\n\n• The correct answer is **Serum Amylase**.\n\n• **Serum amylase** (and lipase) are excellent and essential tests for *diagnosing* acute pancreatitis (typically defined as >3 times the upper limit of normal). However, their absolute levels do **not** correlate with the severity, extent of necrosis, or prognosis of the disease. A patient with mildly elevated amylase can have severe necrotizing pancreatitis, while a patient with massively elevated amylase might have a mild, self-limiting case.\n\n• Why the other options are incorrect (as they ARE used to determine severity):\n  • **Age**: True. Age > 55 years is a classic criterion in **Ranson's criteria** for predicting severe pancreatitis, and age is also a component of other severity scores like APACHE II and BISAP.\n  • **White Blood Cell count (WBC)**: True. A WBC count > 16,000/mm³ at admission is a Ranson's criterion, reflecting the systemic inflammatory response.\n  • **Lactate Dehydrogenase (LDH)**: True. Serum LDH > 350 IU/L at admission is a Ranson's criterion, serving as a marker of tissue necrosis and cellular damage.\n\n• **🧠 Exam pearl**: *Acute Pancreatitis Severity High-Yield Facts:*\n  *– **Diagnosis vs. Severity**: Lipase is more specific and stays elevated longer than amylase, but **neither enzyme level predicts disease severity**.\n  *– **Ranson's Criteria** (Mnemonic: **GA LAW** at admission, **CHOBBS** at 48 hours):\n    *  **Admission**: **G**lucose > 200 mg/dL, **A**ge > 55, **L**DH > 350 IU/L, **A**ST > 250 IU/L, **W**BC > 16,000/mm³.\n    *  **48 Hours**: **C**alcium < 8 mg/dL, **H**ematocrit drop > 10%, **O**xygen (PaO2) < 60 mmHg, **B**UN increase > 5 mg/dL, **B**ase deficit > 4 mEq/L, **S**equestration of fluid > 6 L.\n  *– **Modern Severity Assessment**: The **Revised Atlanta Classification** is now most commonly used, defining severe pancreatitis by the presence of persistent organ failure (>48 hours) or local complications (e.g., necrosis, pseudocyst).\n  *– **Best Initial Imaging for Complications**: Contrast-enhanced **CT of the abdomen** (usually performed after 48–72 hours if the patient is not improving) to assess for necrosis.\n\n• Therefore, **serum amylase is the exception, as it is a diagnostic marker only and has no prognostic value for determining the severity of acute pancreatitis**.",
    image: ""
},
    
     {
    question: "Which of the following is true regarding mesenteric ischemia?",
    options: [
        "All patients present with gastrointestinal bleeding",
        "Abdomino-pelvic CT scan is always diagnostic",
        "Angiography is the gold standard diagnostic method",
        "Serum lactate is specific for the diagnosis"
    ],
    answer: "Angiography is the gold standard diagnostic method",
    explanation: "**Explanation:**\n\n• The correct answer is **Angiography is the gold standard diagnostic method**.\n\n• Among the listed statements, this is the best/intended answer. Mesenteric angiography has historically been the reference standard for acute arterial mesenteric ischemia, and the provided source states: 'Angiography remains the gold standard for diagnosing acute arterial ischemia' [[18]].\n\n• **Important modern nuance:** In current practice, **CT angiography (CTA)** is usually the preferred first-line and gold-standard *imaging* test for suspected mesenteric ischemia. One review describes computed tomography angiography as the gold-standard imaging modality for mesenteric ischemic syndromes [[14]]. Another source notes that CTA has replaced conventional angiography as the gold standard for diagnosing mesenteric ischemia, with reported sensitivity of 0.96 and specificity of 0.94 [[10]]. Conventional catheter angiography remains especially valuable when endovascular intervention is planned or when suspicion remains high despite non-diagnostic CTA.\n\n• Why the other options are false:\n  • **All patients present with gastrointestinal bleeding**: False. GI bleeding is not universal. The classic early clue is severe abdominal pain out of proportion to physical examination findings; the provided source highlights this as the classic description of acute mesenteric ischemia [[9]].\n  • **Abdomino-pelvic CT scan is always diagnostic**: False. The word 'always' is incorrect. Early ischemia can be subtle, and a routine non-angiographic CT may miss vascular occlusion. Contrast-enhanced CT/CTA is central to early diagnosis, but no single CT scan is guaranteed to be diagnostic in every case [[1]].\n  • **Serum lactate is specific for the diagnosis**: False. Lactate is neither specific nor reliably early. The provided source states: 'An elevated lactate level is sensitive for mesenteric ischemia however is frequently seen in late disease after bowel infarction' [[11]]. Another review warns that serum lactate can be misleading in mesenteric ischemia [[16]].\n\n• **🧠 Exam pearl**: *Acute Mesenteric Ischemia High-Yield Facts:*\n  *– **Classic presentation**: Sudden severe abdominal pain **out of proportion to exam**, often in an elderly patient with atrial fibrillation, atherosclerosis, or recent MI; early abdomen may be soft, with peritonitis developing later.\n  *– **Major mechanisms**: SMA embolism, SMA thrombosis, mesenteric venous thrombosis, and non-occlusive mesenteric ischemia from low-flow states.\n  *– **Best initial imaging in a stable patient**: **CTA abdomen/pelvis** with arterial and venous phases; do not rely on lactate to rule out early disease.\n  *– **Lactate rule**: A normal lactate does **not** exclude early mesenteric ischemia; a rising lactate suggests advanced ischemia/infarction but is nonspecific.\n  *– **Management**: Urgent surgical/vascular consultation, resuscitation, broad-spectrum antibiotics, anticoagulation when appropriate, and revascularization or resection of necrotic bowel as needed.\n\n• Therefore, **angiography is the intended true statement**, with the practical caveat that modern evaluation usually begins with CTA rather than routine CT or serum lactate.",
    image: ""
},
    
     {
        question: "Which of the following statements is wrong?",
        options: ["In mesenteric ischemia, pain is often out of proportion to abdominal findings.", "In small bowel obstruction, patients may present with colicky abdominal pain, vomiting, and distension.", "Large bowel obstruction is commonly caused by colorectal cancer in elderly patients.", "In intestinal obstruction, pain increases with walking or moving."],
        answer: "In intestinal obstruction, pain increases with walking or moving.",
        explanation: "",
        image: "images/Screenshot (684).png"
    },
    
     {
        question: "A patient presents with multiple fractures and hypovolemia. What is the best initial fluid of choice for resuscitation?",
        options: ["Ringer’s Lactate", "Hypertonic Saline", "Normal Saline", "5% Dextrose"],
        answer: "Ringer’s Lactate",
        explanation: "",
        image: "images/Screenshot (685).png"
    },
    
     {
        question: "Which of the following is NOT used in the treatment of hyperkalemia?",
        options: ["Calcium gluconate", "Insulin with glucose", "Sodium bicarbonate", "Ammonium chloride"],
        answer: "Ammonium chloride",
        explanation: "",
        image: "images/Screenshot (686).png"
    },
    
     {
        question: "Which of the following indicates Heparin overdose?",
        options: ["Activated Partial Thromboplastin Time (aPTT) = 75 seconds", "Prothrombin Time (PT) = 15 seconds", "INR = 1.2", "Platelet count = 250,000 /µL"],
        answer: "Activated Partial Thromboplastin Time (aPTT) = 75 seconds",
        explanation: "",
        image: "images/Screenshot (687).png"
    },
    
     {
        question: "Which of the following is a radiological sign of pericardial effusion?",
        options: ["Boot-shaped heart", "Water bottle sign", "Snowman sign", "Egg on side appearance"],
        answer: "Water bottle sign",
        explanation: "",
        image: "images/9_30_2025 9_02_54 PM.png"
    },
    
     {
        question: "Which of the following is NOT a feature of tension pneumothorax?",
        options: ["Hypotension", "Tracheal deviation", "Collapsed neck veins", "Absent breath sounds on the affected side"],
        answer: "Collapsed neck veins",
        explanation: "",
        image: "images/Screenshot (689).png"
    },
    
     {
        question: "A 28-year-old woman underwent an uncomplicated vaginal delivery 2 weeks ago. She now presents with vaginal bleeding. What is the most likely cause?",
        options: ["Uterine atony", "Retained products of conception", "Cervical laceration", "Uterine perforation"],
        answer: "Retained products of conception",
        explanation: "",
        image: "images/Screenshot (690).png"
    },
    
     {
        question: "Which of the following is true regarding HbA1c?",
        options: ["Gives precise measurement of glucose control in the past 3 days", "Reflects glucose control in the past week", "Reflects glucose control in the past weeks to months", "Not used to diagnose diabetes mellitus"],
        answer: "Reflects glucose control in the past weeks to months",
        explanation: "",
        image: "images/Screenshot (691).png"
    },
    
     {
    question: "Pneumococcal meningitis is best treated with:",
    options: [
        "Cephalosporin",
        "Cephalosporin with ampicillin",
        "Ampicillin alone",
        "Vancomycin alone"
    ],
    answer: "Cephalosporin",
    explanation: "**Explanation:**\n\n• The correct answer is **Cephalosporin** (specifically, a third-generation cephalosporin such as ceftriaxone or cefotaxime).\n\n• **Third-generation cephalosporins** are the cornerstone of targeted therapy for *Streptococcus pneumoniae* meningitis due to their excellent penetration into the cerebrospinal fluid (CSF) and high bactericidal activity against susceptible strains [[47]]. \n\n• Why the other options are incorrect:\n  • **Cephalosporin with ampicillin**: False. While this combination is used for *empiric* treatment of bacterial meningitis in specific populations (e.g., neonates, adults >50 years, or immunocompromised patients) to cover *Listeria monocytogenes*, ampicillin adds no additional benefit once the organism is confirmed to be *S. pneumoniae*.\n  • **Ampicillin alone**: False. There are high and increasing rates of penicillin and ampicillin resistance among *S. pneumoniae* isolates, making ampicillin monotherapy unreliable and potentially dangerous.\n  • **Vancomycin alone**: False. While vancomycin is frequently added to a third-generation cephalosporin in *empiric* regimens to cover cephalosporin-resistant pneumococci, it is not recommended as monotherapy due to relatively poor CSF penetration and inferior bactericidal efficacy in the central nervous system compared to beta-lactams.\n\n• **🧠 Exam pearl**: *Bacterial Meningitis Treatment High-Yield Facts:*\n  *– **Empiric Therapy (Adults 18–50 years)**: Vancomycin + 3rd-generation cephalosporin (ceftriaxone or cefotaxime).\n  *– **Empiric Therapy (Adults >50 years or immunocompromised)**: Vancomycin + 3rd-generation cephalosporin + **Ampicillin** (for *Listeria* coverage).\n  *– **Targeted Therapy (Known Pneumococcus)**: 3rd-generation cephalosporin. If the isolate is highly resistant to cephalosporins, vancomycin is continued, and rifampin may be added.\n  *– **Adjunctive Therapy**: **Dexamethasone** should be administered shortly before or with the first dose of antibiotics in suspected pneumococcal meningitis to reduce the risk of neurologic complications (e.g., hearing loss) and mortality.\n  *– **Duration of Therapy**: Pneumococcal meningitis typically requires 10 to 14 days of intravenous antibiotic treatment.\n\n• Therefore, **a third-generation cephalosporin is the best primary treatment for confirmed pneumococcal meningitis among the choices provided**.",
    image: ""
},
    
     {
        question: "All of the following are drugs used in the treatment of tuberculosis EXCEPT:",
        options: ["Isoniazid", "Rifampin", "Ethambutol", "Methimazole"],
        answer: "Methimazole",
        explanation: "",
        image: "images/Screenshot (693).png"
    },
    
     {
        question: "Which of the following is the most common indication for endotracheal intubation?",
        options: ["Unconscious patient with loss of protective airway reflexes", "Facial injury", "Upper airway obstruction", "Severe bronchospasm"],
        answer: "Unconscious patient with loss of protective airway reflexes",
        explanation: "",
        image: "images/Screenshot (694).png"
    },
    
     {
        question: "Which of the following is the most important investigation to diagnose infective endocarditis?",
        options: ["Blood culture", "ECG changes", "Chest X-ray", "Serum electrolytes"],
        answer: "Blood culture",
        explanation: "see this image:  https://i.postimg.cc/15qFn9qB/FIG02-3.jpg",
        image: "images/Screenshot (695).png"
    },
    
     {
        question: "Which of the following is NOT a major diagnostic criterion for acute rheumatic fever?",
        options: ["Carditis", "Polyarthritis", "Chorea", "Erythema multiforme"],
        answer: "Erythema multiforme",
        explanation: "",
        image: "images/Screenshot (696).png"
    },
    
     {
        question: "A 5-month-old infant presents with persistent crying, a bulging anterior fontanelle, and increased head circumference. The parents provide inconsistent history. What is the most likely diagnosis?",
        options: ["Hydrocephalus", "Child abuse", "Meningitis", "Benign familial macrocephaly"],
        answer: "Hydrocephalus",
        explanation: "",
        image: "images/Screenshot (697).png"
    },
    
     {
        question: "What is the initial treatment for a patient presenting with ventricular fibrillation (VF)?",
        options: ["Immediate defibrillation", "Administering intravenous epinephrine", "Performing synchronized cardioversion", "Initiating high-quality cardiopulmonary resuscitation (CPR)"],
        answer: "Immediate defibrillation",
        explanation: "",
        image: "images/Screenshot (698).png"
    },
    
     {
        question: "Which of the following statements is true regarding midgut pain?",
        options: ["Midgut pain is localized to the lower right quadrant.", "Midgut pain is typically sharp and well-localized.", "Midgut pain is periumbilical and vague.", "Midgut pain is associated with upper abdominal pain."],
        answer: "Midgut pain is periumbilical and vague.",
        explanation: "",
        image: "images/Screenshot (699).png"
    },
    
     {
        question: "A patient known to have diabetes mellitus presents on different occasions with elevated blood pressure readings (hypertension). Which of the following drugs is best to use for controlling the blood pressure in a diabetic patient?",
        options: ["Thiazide diuretic", "Calcium channel blocker", "ACE inhibitor", "Beta-blocker"],
        answer: "ACE inhibitor",
        explanation: "",
        image: "images/Screenshot (700).png"
    },
    
     {
        question: "A patient with acute pancreatitis is admitted to the ICU. Which of the following management steps is most important for improving survival?",
        options: ["Start IV fluid resuscitation", "Early ERCP", "Treat hyperkalemia", "Give antibiotic & analgesia"],
        answer: "Start IV fluid resuscitation",
        explanation: "",
        image: "images/Screenshot (701).png"
    },
    
     {
        question: "A patient presents with obstructive jaundice — history of abdominal pain after fatty meals and pale (clay-colored) stools. Which of the following is true?",
        options: ["Stone in CBD is the most common cause", "Lipase is specific for diagnosis", "GGT is always increased", "She needs painkillers and antibiotics"],
        answer: "Stone in CBD is the most common cause",
        explanation: "",
        image: "images/Screenshot (702).png"
    },
    
     {
        question: "Which of the following statements about blood transfusion is wrong?",
        options: ["It must be given over 12 hours", "Blood must be warmed before use (in certain situations)", "Allergic reactions respond to corticosteroids", "You must check the label and blood group before giving"],
        answer: "It must be given over 12 hours",
        explanation: "",
        image: "images/Screenshot (704).png"
    },
    
     {
        question: "Which of the following is NOT a typical cause of hypercalcemia?",
        options: ["Primary hyperparathyroidism", "Malignancy (e.g. PTHrP-secreting tumor)", "Vitamin D intoxication", "Hypoparathyroidism"],
        answer: "Hypoparathyroidism",
        explanation: "",
        image: "images/Screenshot (705).png"
    },
    
     {
        question: "All of the following drugs are known to improve survival after a myocardial infarction (MI), except:",
        options: ["Beta-blockers", "Spironolactone", "Aspirin + statin", "Amlodipine"],
        answer: "Amlodipine",
        explanation: "",
        image: "images/Screenshot (706).png"
    },
    
     {
        question: "A patient’s ECG shows no visible P waves, a narrow QRS complex (≈ 0.08 s), and a heart rate of 125 beats/min. Which of the following is the most likely diagnosis?",
        options: ["Atrial fibrillation", "Ventricular tachycardia", "Ventricular fibrillation", "Junctional tachycardia"],
        answer: "Atrial fibrillation",
        explanation: "",
        image: "images/Screenshot (707).png"
    },
    
     {
        question: "A 45-year-old farmer presents with progressive dry cough, weight loss, non-erosive joint pains, and digital clubbing. A chest X-ray shows bilateral hilar lymphadenopathy. Which of the the following is the most likely diagnosis?",
        options: ["Bronchogenic carcinoma", "Interstitial lung disease", "Extrinsic allergic alveolitis (hypersensitivity pneumonitis)", "Sarcoidosis"],
        answer: "Sarcoidosis",
        explanation: "if sarcoidosis was not in the options, then, Interstitial lung disease would be the best answer since sarcoidosis is classified as a type of interstitial lung disease (ILD)",
        image: "images/Screenshot (708).png"
    },
    
     {
        question: "A man is brought in after a tricycle accident. On examination he opens his eyes to commands, moves his arms and legs to command, and is disoriented but comprehends speech. What is his Glasgow Coma Scale (GCS) score?",
        options: ["11", "12", "13", "14"],
        answer: "13",
        explanation: "",
        image: "images/Glasgow_coma_scale.jpg"
    },
    
     {
        question: "A baby starts reaching for objects voluntarily and becomes excited when he sees food. At what age is this milestone most likely occurring?",
        options: ["4 months", "6 months", "7 months", "10 months"],
        answer: "6 months",
        explanation: "",
        image: "images/Screenshot (709).png"
    },
    
     {
        question: "A chest X-ray shows air under the diaphragm (pneumoperitoneum). All of the following could be causes except:",
        options: ["Perforated peptic ulcer", "Recent laparoscopy", "Pulmonary–peritoneal fistula", "Ruptured ectopic pregnancy"],
        answer: "Ruptured ectopic pregnancy",
        explanation: "",
        image: "images/Screenshot (710).png"
    },
    
     {
        question: "A boy presents to the ER with signs of anaphylaxis after eating nuts — swollen lips and tongue, shortness of breath. Which of the following is the best initial treatment?",
        options: ["IV epinephrine", "IM epinephrine", "IV hydrocortisone", "IV antihistamine"],
        answer: "IM epinephrine",
        explanation: "",
        image: "images/Screenshot (711).png"
    },
    
     {
        question: "A 15-week pregnant woman presents to the clinic with a positive dipstick test for leukocytes and nitrites. What is the first-line treatment for her urinary tract infection (UTI)?",
        options: ["Trimethoprim", "Tetracycline", "Cephalexin", "Ampicillin"],
        answer: "Cephalexin",
        explanation: "Ampicillin is also used, but it has high resistance rates among E. coli (the most common UTI pathogen) which limit its utility and not preferred as first-line unless culture data support susceptibility.",
        image: "images/Screenshot (712).png"
    },
    
     {
        question: "A 35-year-old man presents with a 10-day history of right upper quadrant (RUQ) pain. A CT scan reveals multiple hydatid cysts in the liver. Which of the following statements is true regarding this condition?",
        options: ["It predominantly affects the lungs", "It is transmitted by contact with infected sheep", "Metronidazole is the drug of choice", "Interventional radiology has a role in treatment"],
        answer: "Interventional radiology has a role in treatment",
        explanation: "",
        image: "images/Screenshot (713).png"
    },
    
     {
    question: "A 39-year-old man presents with a 10-day history of right upper quadrant (RUQ) pain, constipation, and depressed mood following the death of a relative. He also reports taking analgesics for lower right back pain radiating to the front. Given the clinical presentation, what is the investigation of choice?",
    options: [
        "Parathyroid hormone (PTH)",
        "Thyroid-stimulating hormone (TSH)",
        "Fasting serum calcium",
        "Serum albumin"
    ],
    answer: "Fasting serum calcium",
    explanation: "**Explanation:**\n\n• The correct answer is **Fasting serum calcium**.\n\n• This patient's clinical presentation is a classic textbook description of **hypercalcemia**. The symptoms can be neatly categorized using the classic medical mnemonic: **\"Stones, bones, abdominal groans, and psychiatric overtones.\"**\n  - **Stones**: Lower right back pain radiating to the front is highly suggestive of renal colic (nephrolithiasis).\n  - **Bones**: Bone pain requiring analgesics.\n  - **Abdominal groans**: Constipation and RUQ pain (hypercalcemia increases the risk of gallstones and acute pancreatitis).\n  - **Psychiatric overtones**: Depressed mood (which may be mistakenly attributed solely to the recent death of a relative).\n\n• To confirm the diagnosis of hypercalcemia, the initial investigation of choice is a **fasting serum calcium** level (often checked alongside serum albumin to calculate corrected calcium, or an ionized calcium level).\n\n• Why the other options are incorrect:\n  • **Parathyroid hormone (PTH)**: False. While PTH is essential for determining the *etiology* of hypercalcemia (e.g., primary hyperparathyroidism vs. malignancy), it is only checked *after* hypercalcemia has been biochemically confirmed with a serum calcium test.\n  • **Thyroid-stimulating hormone (TSH)**: False. TSH is used to evaluate thyroid dysfunction. While hypothyroidism can cause depression and constipation, it does not explain the renal colic or the full constellation of symptoms.\n  • **Serum albumin**: False. Albumin is measured concurrently to calculate a \"corrected\" calcium level (since roughly 40% of serum calcium is bound to albumin), but it is not the primary diagnostic test for the underlying pathology itself.\n\n• **🧠 Exam pearl**: *Hypercalcemia Workup High-Yield Facts:*\n  *– **Classic Mnemonic**: **S**tones (renal), **B**ones (pain, osteitis fibrosa cystica), **A**bdominal **G**roans (constipation, nausea, pancreatitis, gallstones), **P**sychiatric **O**vertones (depression, confusion, lethargy).\n  *– **Step 1**: Confirm with **Serum Calcium** (and albumin/ionized calcium).\n  *– **Step 2**: Check **Intact PTH**.\n    - **High or inappropriately normal PTH**: Primary hyperparathyroidism (most common outpatient cause) or Familial Hypocalciuric Hypercalcemia (FHH).\n    - **Low PTH**: PTH-independent causes, most commonly **malignancy** (e.g., PTHrP from squamous cell carcinoma, osteolytic metastases, or multiple myeloma) or vitamin D toxicity.\n  *– **ECG Finding**: Shortened QT interval.\n\n• Therefore, **fasting serum calcium is the most appropriate initial investigation to confirm the suspected diagnosis of hypercalcemia**.",
    image: ""
},
    
     {
        question: "A 6-month-old infant presents with a 10-day history of fever and hepatosplenomegaly. Given these findings, what is the most beneficial initial investigation?",
        options: ["Parathyroid hormone (PTH)", "Full blood count (CBC)", "Urea and electrolytes", "Fasting serum calcium"],
        answer: "Full blood count (CBC)",
        explanation: "",
        image: "images/Screenshot (716).png"
    },
    
    {
    question: "Which of the following conditions does not cause cor pulmonale?",
    options: [
        "Pulmonary hypertension",
        "Myasthenia gravis",
        "Multiple sclerosis",
        "Chronic obstructive pulmonary disease (COPD)"
    ],
    answer: "Multiple sclerosis",
    explanation: "**Explanation:**\n\n• The correct answer is **Multiple sclerosis**.\n\n• **Cor pulmonale** is defined as right ventricular hypertrophy and eventual failure secondary to a primary pulmonary disorder that causes pulmonary artery hypertension. The underlying mechanism is almost always chronic hypoxia leading to pulmonary vasoconstriction and increased right ventricular afterload.\n\n• Why the other options are incorrect (as they ARE established causes of cor pulmonale):\n  • **Chronic obstructive pulmonary disease (COPD)**: True. COPD is by far the most common cause of cor pulmonale worldwide. The chronic airflow obstruction and destruction of the pulmonary capillary bed (in emphysema) lead to chronic hypoxemia and pulmonary hypertension.\n  • **Pulmonary hypertension**: True. Primary (idiopathic) pulmonary hypertension directly increases the afterload on the right ventricle, rapidly leading to right heart failure (cor pulmonale).\n  • **Myasthenia gravis**: True. Neuromuscular diseases that cause chronic respiratory muscle weakness and chronic alveolar hypoventilation (such as myasthenia gravis, ALS, poliomyelitis, and muscular dystrophies) can lead to chronic hypoxia, pulmonary hypertension, and cor pulmonale.\n\n• Why **Multiple sclerosis** is the exception:\n  • **Multiple sclerosis** is an autoimmune demyelinating disease of the central nervous system. While it can cause a wide variety of neurological deficits, it does not typically cause the severe, chronic respiratory muscle paralysis or primary lung parenchymal disease required to induce chronic alveolar hypoventilation and subsequent cor pulmonale. Therefore, it is not classified as a cause of cor pulmonale.\n\n• **🧠 Exam pearl**: *Causes of Cor Pulmonale High-Yield Facts:*\n  *– **Lung Parenchymal Diseases**: **COPD** (most common), interstitial lung diseases (e.g., idiopathic pulmonary fibrosis), cystic fibrosis, pneumoconiosis.\n  *– **Pulmonary Vascular Diseases**: Primary pulmonary hypertension, chronic thromboembolic pulmonary hypertension (CTEPH), recurrent pulmonary emboli.\n  *– **Chest Wall/Neuromuscular Disorders**: **Kyphoscoliosis**, severe obesity (obesity hypoventilation syndrome), ALS, **myasthenia gravis**, poliomyelitis, muscular dystrophies.\n  *– **Clinical Rule**: To cause cor pulmonale, a neuromuscular disease must lead to chronic respiratory failure and hypoxia. MS does not typically affect the phrenic nerve or lower motor neurons to this extent.\n\n• Therefore, **multiple sclerosis is the exception, as it is not a recognized cause of cor pulmonale**.",
    image: ""
},
    
     {
        question: "A woman at 34 weeks’ gestation is diagnosed with pulmonary embolism and started on therapeutic LMWH. She delivers at 38 weeks. After delivery, she should:",
        options: ["Switch to prophylactic LMWH for 3 months from the day of diagnosis", "Switch to prophylactic LMWH for 3 months from the day of delivery", "Switch to oral anticoagulant (e.g. warfarin) immediately", "Continue therapeutic anticoagulation for 6 weeks postpartum"],
        answer: "Continue therapeutic anticoagulation for 6 weeks postpartum",
        explanation: "",
        image: "images/10_20_2025 2_09_25 PM.png"
    },
    
     {
        question: "A 65-year-old woman presents with vaginal spotting. She has no family history of gynecological cancer. What is the most common cause of this presentation?",
        options: ["Endometrial atrophy", "Endometrial carcinoma", "Endometrial hyperplasia", "Endometrial polyp"],
        answer: "Endometrial atrophy",
        explanation: "",
        image: "images/Screenshot (721).png"
    },
    
     {
        question: "A patient diagnosed with cirrhosis presents now with bleeding from esophageal varices. Which of the following drugs is preferred for prevention of future variceal bleeding episodes?",
        options: ["Enalapril", "Amlodipine", "Digoxin", "Propranolol"],
        answer: "Propranolol",
        explanation: "",
        image: "images/Screenshot (722).png"
    },
    
     {
        question: "All of the following conditions are absolute contraindications to combined oral contraceptive pills (OCPs) except:",
        options: ["Current thromboembolic disease (e.g., DVT/PE)", "Elevated liver enzymes / marked liver dysfunction", "Uncomplicated diabetes mellitus without vascular complications", "Acute coronary disease"],
        answer: "Uncomplicated diabetes mellitus without vascular complications",
        explanation: "",
        image: "images/Screenshot (723).png"
    },
    
     {
        question: "A woman complains of bilateral hand joint pain each morning and is considering taking an NSAID for relief—but she wants one that is less likely to cause gastrointestinal (GI) bleeding. Which of the following drugs is the best choice in terms of lower GI bleeding risk?",
        options: ["Aspirin", "Celecoxib", "Ibuprofen (profen)", "Naproxen"],
        answer: "Celecoxib",
        explanation: "",
        image: "images/Screenshot (724).png"
    },
    
     {
        question: "A patient is diagnosed with an inguinal hernia. All of the following statements are correct about inguinal hernia repair except:",
        options: ["Indirect inguinal hernias have a higher risk of obstruction/strangulation than direct inguinal hernias.", "Direct inguinal hernias result from weakness in the posterior wall of the inguinal canal in older adults.", "Treatment choice depends on whether the hernia is direct or indirect, because direct hernias carry 10× higher risk of obstruction.", "Mesh repair (open or laparoscopic) is the most common technique used in adult inguinal hernia repair."],
        answer: "Treatment choice depends on whether the hernia is direct or indirect, because direct hernias carry 10× higher risk of obstruction.",
        explanation: "",
        image: "images/Screenshot (725).png"
    },
    
     {
    question: "A patient presents with a blood glucose of 600 mg/dL and a serum sodium of 110–120 mEq/L. After insulin therapy his glucose drops to 100 mg/dL. What is the most likely behavior of his serum sodium level?",
    options: [
        "Sodium will decrease further unless the patient is given isotonic normal saline",
        "Sodium will remain unchanged",
        "Sodium will decrease but then come back to the same level",
        "Sodium will increase toward normal"
    ],
    answer: "Sodium will increase toward normal",
    explanation: "**Explanation:**\n\n• The correct answer is **Sodium will increase toward normal**.\n\n• **Hyperglycemia** significantly increases the osmolality of the extracellular fluid (ECF). This creates an osmotic gradient that pulls water out of the cells (intracellular space) and into the bloodstream (ECF). This influx of free water into the blood *dilutes* the serum sodium, causing a phenomenon known as **dilutional** or **translocational hyponatremia**. Therefore, the measured serum sodium of 110–120 mEq/L is artifactually low and does not reflect the patient's true baseline sodium concentration.\n\n• When **insulin** is administered, it drives glucose into the cells. As the blood glucose normalizes, the ECF osmolality drops, and the excess water shifts back into the intracellular space. As this dilutional effect resolves, the measured serum sodium concentration will naturally **increase toward its true, normal baseline**.\n\n• Why the other options are incorrect:\n  • **Sodium will decrease further...**: False. The sodium increases due to the reversal of the translocational fluid shift, not because of the administration of normal saline.\n  • **Sodium will remain unchanged**: False. The measured sodium will change significantly as the factitious dilution is corrected.\n  • **Sodium will decrease but then come back...**: False. The sodium does not drop further; it simply rises as the dilution resolves.\n\n• **🧠 Exam pearl**: *Hyperglycemia & Serum Sodium High-Yield Facts:*\n  *– **Correction Formula**: To find the *true* serum sodium in the setting of hyperglycemia, add **1.6 mEq/L** (some modern sources use 2.4 mEq/L for glucose >400 mg/dL) to the measured sodium for every **100 mg/dL** increase in glucose above 100 mg/dL.In this patient, the true sodium is likely much higher than the measured 110–120 mEq/L.\n*– **Clinical Rule**: Never treat dilutional hyponatremia with hypertonic saline or aggressive sodium correction. The treatment is to correct the underlying hyperglycemia with insulin and provide IV fluids (usually isotonic normal saline) to correct the severe volume depletion caused by osmotic diuresis.\n\n• Therefore, **as insulin normalizes the blood glucose, the serum sodium will increase toward normal due to the reversal of the translocational fluid shift**.",
    image: ""
},
    
     {
        question: "A patient presents after trauma in hypovolemic shock, and arterial blood gas shows pH 7.25, PCO₂ 25 mmHg, HCO₃⁻ 15 mEq/L. Which of the following is the best initial treatment of his condition?",
        options: ["An ampoule of sodium bicarbonate", "Infusion of calcium bicarbonate", "Lactated Ringer’s solution", "Hyperventilation"],
        answer: "Lactated Ringer’s solution",
        explanation: "",
        image: "images/Screenshot (727).png"
    },
    
     {
        question: "A patient with known hypertension and diabetes presents with muscle weakness and paresthesias. His ECG shows prolonged QT interval. What is the most appropriate initial treatment?",
        options: ["Calcium gluconate", "Insulin and glucose", "Aspirin and refer to cath lab", "Mechanical ventilation"],
        answer: "Calcium gluconate",
        explanation: "",
        image: "images/Screenshot (728).png"
    },
    
     {
        question: "In which of the following scenarios is the use of a mechanical heart valve preferred over a tissue (bioprosthetic) valve?",
        options: ["Young age (e.g., 40-year-old) with good life expectancy", "A young woman who wants to conceive", "Elderly patient (>70 years) with limited life expectancy", "A patient unable to take anticoagulants"],
        answer: "Young age (e.g., 40-year-old) with good life expectancy",
        explanation: "",
        image: "images/Screenshot (729).png"
    },
    
     {
        question: "Which of the following types of immune cells is not known to be present in human breast milk?",
        options: ["Mast cells", "Natural killer (NK) cells", "Macrophages", "Secretory IgA"],
        answer: "Mast cells",
        explanation: "",
        image: "images/Screenshot (730).png"
    },
    
     {
        question: "All of the following are causes of small-bowel ulceration except:",
        options: ["Ulcerative colitis", "Nonsteroidal anti-inflammatory drug (NSAID) use", "Crohn’s disease", "Celiac disease"],
        answer: "Ulcerative colitis",
        explanation: "",
        image: "images/Screenshot (731).png"
    },
    
     {
        question: "Which of the following infections is most likely to be transmitted by hand‐to‐mouth contact between medical staff (i.e., via contaminated hands) rather than by blood or needles?",
        options: ["Hepatitis A", "Hepatitis C", "Hepatitis B", "Hepatitis D"],
        answer: "Hepatitis A",
        explanation: "",
        image: "images/Screenshot (732).png"
    },
    
     {
        question: "All of the following are causes of avascular necrosis (osteonecrosis) of the femoral head except:",
        options: ["Hyperthyroidism", "Nephrotic syndrome", "Long-term high-dose corticosteroid use", "Alcohol abuse"],
        answer: "Hyperthyroidism",
        explanation: "",
        image: "images/Screenshot (733).png"
    },
    
     {
        question: "A female patient presents with abdominal pain, dark urine, clay-colored stool, fever and jaundice. Which of the following statements is false (i.e., except) for the likely diagnosis?",
        options: ["The most likely diagnosis is gallstone disease with acute cholangitis", "She needs hospital admission with IV fluids, pain-relief and antibiotics", "Her liver function tests (LFTs) will show elevated GGT", "It is unlikely to have elevated lipase or amylase"],
        answer: "It is unlikely to have elevated lipase or amylase",
        explanation: "",
        image: "images/Screenshot (736).png"
    },
    
     {
        question: "Regarding the management of Status Epilepticus, all of the following statements are true except:",
        options: ["Benzodiazepines are the first-line therapy.", "Intravenous Phenytoin can be given over 1 minute.", "Phenobarbital is used if there is no response to first-line therapy.", "Continuous monitoring of ECG and vital signs is required when giving IV phenytoin."],
        answer: "Intravenous Phenytoin can be given over 1 minute.",
        explanation: "",
        image: "images/Screenshot (737).png"
    },
    
     {
        question: "Which of the following is the most likely mode of transmission for Entamoeba histolytica?",
        options: ["Dirty food (ingestion of contaminated food/water)", "Contact/drip let (droplet) transmission", "Insect bite", "Blood-borne transmission"],
        answer: "Dirty food (ingestion of contaminated food/water)",
        explanation: "",
        image: "images/Screenshot (738).png"
    },
    
     {
        question: "A trauma patient requires endotracheal intubation. Which of the following is the most common indication for intubation in trauma?",
        options: ["Inhalation injury", "Altered level of consciousness", "Facial trauma", "Risk of aspiration"],
        answer: "Altered level of consciousness",
        explanation: "",
        image: "images/Screenshot (739).png"
    },
    
     {
        question: "Which of the following is the most common symptom of Meckel’s diverticulum?",
        options: ["Vomiting", "Per rectal bleeding", "Abdominal pain", "Constipation"],
        answer: "Per rectal bleeding",
        explanation: "",
        image: "images/Screenshot (740).png"
    },
    
     {
        question: "A patient is diagnosed with Endometrial Hyperplasia. Which of the following is the most common presentation?",
        options: ["Vaginal bleeding", "Vaginal discharge", "Pelvic pain", "Asymptomatic"],
        answer: "Vaginal bleeding",
        explanation: "",
        image: "images/Screenshot (741).png"
    },
    
     {
        question: "Regarding fracture management, which of the following statements is incorrect?",
        options: ["Reduction means restoring the fracture fragments to normal anatomy.", "Relative fixation allows some micromotion and promotes callus formation.", "Absolute fixation permits no inter‐fragmentary motion and results in healing without callus.", "Absolute fixation is always preferable to relative fixation regardless of fracture type."],
        answer: "Absolute fixation is always preferable to relative fixation regardless of fracture type.",
        explanation: "",
        image: "images/Screenshot (742).png"
    },
    
     {
        question: "Regarding Peptic Ulcer Disease (PUD), which one of the following statements is true?",
        options: ["Vomiting is a notable symptom", "Bleeding is very rare", "It never radiates to the back", "It may cause gastric outlet obstruction"],
        answer: "It may cause gastric outlet obstruction",
        explanation: "",
        image: "images/Screenshot (743).png"
    },
    
     {
        question: "Which one of the following cancers is not able to be cured without surgery (i.e., requires surgical removal to achieve cure)?",
        options: ["Leukemia", "Lymphoma", "Breast cancer", "Medulloblastoma"],
        answer: "Medulloblastoma",
        explanation: "",
        image: "images/Screenshot (744).png"
    },
    
    {
    question: "Regarding wound management, which of the following statements is false?",
    options: [
        "Hematoma should never be drained.",
        "A puncture wound needs exploration.",
        "Wounds should be cleansed, irrigated and debrided if contaminated or deep.",
        "Puncture wounds carry a higher risk of infection compared to clean lacerations."
    ],
    answer: "Hematoma should never be drained.",
    explanation: "**Explanation:**\n\n• The correct answer is **Hematoma should never be drained.**\n\n• This statement is **false**. While many small, stable hematomas will resorb on their own and can be managed conservatively with compression and elevation, there are several clinical scenarios where a hematoma **must** be drained or evacuated. \n\n• **Indications for draining a hematoma**:\n  1. **Subungual hematomas**: Draining (trephination) is frequently performed to relieve severe pressure and pain under the nail bed.\n  2. **Expanding or large hematomas**: Evacuation is required to prevent overlying skin necrosis, wound breakdown, or compressive neuropathies (e.g., compartment syndrome).\n  3. **Infected hematomas**: If a hematoma becomes infected or forms an abscess, it requires prompt incision and drainage along with antibiotic therapy.\n  4. **Joint hematomas (hemarthrosis)**: Large hemarthroses may require aspiration to relieve pain and prevent cartilage damage.\n\n• Why the other options are true:\n  • **A puncture wound needs exploration**: True. While blind probing with instruments is generally avoided to prevent pushing debris deeper, puncture wounds still require thorough clinical and often radiographic exploration (e.g., X-rays or ultrasound) to assess the depth of the tract and rule out retained foreign bodies or deep structure damage.\n  • **Wounds should be cleansed, irrigated and debrided...**: True. Copious irrigation and debridement of devitalized tissue are the absolute cornerstones of preventing infection in contaminated or deep wounds.\n  • **Puncture wounds carry a higher risk of infection**: True. Because the narrow entry tract seals over quickly, it creates an ideal anaerobic environment for bacteria to proliferate (e.g., *Pseudomonas* from puncture wounds through rubber-soled shoes), making them significantly higher risk for deep space infections than clean, easily irrigated lacerations.\n\n• **🧠 Exam pearl**: *Wound Management High-Yield Facts:*\n  *– **Puncture Wounds**: High risk for deep space infection and retained foreign bodies. Always get an X-ray to check for radiopaque foreign bodies (e.g., glass, metal) and consider ultrasound for radiolucent ones (e.g., wood, plastic). Never close them primarily.\n  *– **Subungual Hematoma**: If painful and covering >25-50% of the nail, perform trephination (drainage using a heated paperclip or electrocautery device).\n  *– **The \"Never\" Rule**: The word \"never\" is almost always incorrect in clinical medicine. Large, painful, expanding, or infected fluid collections (including hematomas and abscesses) typically require prompt drainage.\n\n• Therefore, **the statement that a hematoma should never be drained is false, as many clinical scenarios require prompt evacuation of the hematoma**.",
    image: ""
},

     {
        question: "In a patient with hypertension and diabetes mellitus, which drug class is generally considered the first-line therapy for blood pressure management?",
        options: ["A thiazide diuretic", "A calcium channel blocker", "An angiotensin-converting enzyme inhibitor (ACE-I) or angiotensin receptor blocker (ARB)", "A beta-blocker"],
        answer: "An angiotensin-converting enzyme inhibitor (ACE-I) or angiotensin receptor blocker (ARB)",
        explanation: "",
        image: "images/Screenshot (746).png"
    },
    
     {
        question: "All of the following are causes of hypercalcemia except:",
        options: ["Acute pancreatitis", "Primary hyperparathyroidism", "Malignancy (bone metastases or PTHrP)", "Vitamin D intoxication"],
        answer: "Acute pancreatitis",
        explanation: "Acute pancreatitis causes **hypocalcemia** (a serum calcium < 8 mg/dL at 48 hours is a key marker of severe disease in **Ranson's criteria**) through three main mechanisms:\n\n" +
                 "1. **Fat Saponification (Primary Mechanism):** Activated pancreatic **lipase** leaks into retroperitoneal and peripancreatic fat, breaking down triglycerides into **free fatty acids (FFAs)**. These FFAs bind and chelate ionized calcium (Ca²⁺) to form insoluble calcium soaps.\n" +
                 "2. **Hypomagnesemia & PTH Resistance:** Concurrent magnesium loss impairs **parathyroid hormone (PTH)** secretion and blunts end-organ bone/renal responsiveness to PTH.\n" +
                 "3. **Hypoalbuminemia:** Third-spacing and capillary leak lower serum albumin, further reducing total measured calcium (requiring **ionized calcium** check for accuracy).",
        image: "images/Screenshot (747).png"
    },
    
     {
        question: "A post-menopausal woman presents with an irregular-shaped uterus on exam, no menorrhagia or pain, and a negative Pap smear. What is the best next step in management?",
        options: ["Transvaginal ultrasound", "Endometrial biopsy", "Hysterectomy", "Magnetic resonance imaging (MRI) of the pelvis"],
        answer: "Transvaginal ultrasound",
        explanation: "",
        image: "images/Screenshot (748).png"
    },
    
     {
        question: "A baby presents with a “barking” cough and stridor, consistent with laryngotracheobronchitis. Which of the following viruses is the most common cause?",
        options: ["Influenza virus", "Parainfluenza virus", "Adenovirus", "Rotavirus"],
        answer: "Parainfluenza virus",
        explanation: "Croup (laryngotracheobronchitis) is most commonly caused by the Human parainfluenza virus (HPIV) types 1 and 2.",
        image: ""
    },
    
     {
        question: "Which of the following hormones is stimulated by Gonadotropin‑Releasing Hormone (GnRH)?",
        options: ["TSH", "LH", "ACTH", "GH"],
        answer: "LH",
        explanation: "",
        image: "images/Screenshot (749).png"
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