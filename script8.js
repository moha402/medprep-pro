// Constants for HTML elements
const QUIZ_ID = 'quiz_2021_1st'; 
const quizData = [
    {
        question: "What is the most common cause of cellulitis?",
        options: ["Staphylococcus aureus", "Pseudomonas aeruginosa", "Beta-hemolytic Streptococcus", "E. coli"],
        answer: "Beta-hemolytic Streptococcus",
        explanation: "",
        image: "images/Screenshot (524).png"
    },
    
    {
        question: "A child presents with cough and fever. Chest X-ray shows a pneumatocele. What is the most likely causative agent?",
        options: ["Streptococcus pneumoniae", "Influenza virus", "Parainfluenza virus", "Staphylococcus aureus"],
        answer: "Staphylococcus aureus",
        explanation: "A pneumatocele is a thin-walled, air-filled cyst that forms within the lung tissue. It is often a result of post-infectious complications, particularly following pneumonia caused by organisms like Staphylococcus aureus.",
        image: "images/Screenshot (525).png"
    },
    
    {
        question: "What is the most common cause of aseptic (viral) meningitis?",
        options: ["HSV (Herpes Simplex Virus)", "Enterovirus", "CMV (Cytomegalovirus)", "EBV (Epstein-Barr Virus)"],
        answer: "Enterovirus",
        explanation: "",
        image: "images/Screenshot (526).png"
    },
    
    {
        question: "All of the following are associated with cellulitis except:",
        options: ["Poorly localized", "Most common cause is Streptococcus", "Blood cultures usually negative", "Is not associated with systemic findings" , "Non-suppurative invasive infection"],
        answer: "Is not associated with systemic findings",
        explanation: "",
        image: "images/Screenshot (527).png"
    },
    
    {
        question: "All are used in the management of croup except:",
        options: ["IM/Oral dexamethasone", "Nebulizer with epinephrine", "Antihistamine", "Cold steam" , "Adrenaline"],
        answer: "Antihistamine",
        explanation: "",
        image: "images/Screenshot (528).png"
    },
    
    {
        question: "Most common laryngeal anomaly that causes stridor:",
        options: ["Laryngomalacia", "Vocal cord paralysis", "Subglottic stenosis", "Laryngeal web"],
        answer: "Laryngomalacia",
        explanation: "",
        image: "images/Screenshot (530).png"
    },
    
    {
        question: "One is true about Guillain-Barré Syndrome (GBS):",
        options: ["It is a descending motor paralysis", "Symmetrical ascending muscle paralysis", "Autosomal recessive is the type of inheritance", "Does not affect the cranial nerves"],
        answer: "Symmetrical ascending muscle paralysis",
        explanation: "",
        image: "images/Screenshot (531).png"
    },
    
    {
    question: "A 10-year-old child is complaining of proximal muscle weakness and calf muscle hypertrophy. On examination, Gower’s sign is positive and serum CPK is markedly elevated. What is the most likely diagnosis?",
    options: [
        "Myasthenia Gravis",
        "Spinal Muscular Atrophy",
        "Duchenne Muscular Dystrophy",
        "Polio (Poliomyelitis)"
    ],
    answer: "Duchenne Muscular Dystrophy",
    explanation: "**Explanation:**\n\n• The correct answer is **Duchenne Muscular Dystrophy**.\n\n• **Duchenne Muscular Dystrophy (DMD)** is an X-linked recessive neuromuscular disorder caused by a frameshift or nonsense mutation in the *dystrophin* gene, leading to a complete absence of the dystrophin protein. This protein normally anchors the muscle cytoskeleton to the extracellular matrix; without it, muscle fibers undergo continuous damage and necrosis.\n\n• **Classic Clinical Presentation**:\n  • **Proximal muscle weakness**: Affects the pelvic and shoulder girdles first.\n  • **Gower's sign**: The child must use their hands to \"walk up\" their own legs to stand from the floor, compensating for severe proximal pelvic girdle weakness.\n  • **Calf pseudohypertrophy**: The calf muscles appear enlarged, but this is due to the replacement of dead muscle tissue with fat and fibrotic connective tissue, not true muscle growth.\n  • **Markedly elevated CPK**: Serum creatine phosphokinase is typically 10 to 100 times the upper limit of normal due to massive muscle breakdown.\n\n• Why the other options are incorrect:\n  • **Myasthenia Gravis**: False. This is an autoimmune disorder of the neuromuscular junction (anti-AChR antibodies) characterized by *fluctuating* weakness that worsens with use (e.g., ptosis, diplopia, bulbar symptoms). It does not cause calf hypertrophy or significantly elevated CPK.\n  • **Spinal Muscular Atrophy (SMA)**: False. SMA is caused by a mutation in the *SMN1* gene leading to the degeneration of anterior horn cells (lower motor neurons). It presents with profound hypotonia (\"floppy baby\"), fasciculations, and absent deep tendon reflexes, but not calf pseudohypertrophy.\n  • **Polio (Poliomyelitis)**: False. Polio is a viral infection that also destroys anterior horn cells, but it classically presents with acute, *asymmetric* flaccid paralysis, fever, and signs of aseptic meningitis. It does not cause symmetric calf pseudohypertrophy.\n\n• **🧠 Exam pearl**: *Muscular Dystrophies & Neuromuscular Disorders High-Yield Facts:*\n  *– **Duchenne vs. Becker**: DMD is caused by a **frameshift/nonsense** mutation (absent dystrophin, severe, wheelchair-bound by age 12, death in 20s from cardiac/respiratory failure). Becker MD is caused by an **in-frame** mutation (partially functional dystrophin, later onset, milder course).\n  *– **Genetics**: **X-linked recessive** (primarily affects males).\n  *– **Diagnosis**: Genetic testing for the *DMD* gene mutation is the gold standard. Muscle biopsy (showing absent dystrophin) is rarely needed now but would show muscle fiber necrosis and regeneration.\n  *– **Complications**: Dilated cardiomyopathy, respiratory failure, and scoliosis.\n  *– **Treatment**: Glucocorticoids (e.g., prednisone, deflazacort) to slow disease progression, and exon-skipping therapies for specific mutations.\n\n• Therefore, **the classic triad of proximal weakness, calf pseudohypertrophy, and a positive Gower's sign with elevated CPK is pathognomonic for Duchenne Muscular Dystrophy**.",
    image: ""
},
    
    {
        question: "What is the most common fetal presentation after cephalic?",
        options: ["Face", "Brow", "Transverse", "Breech"],
        answer: "Breech",
        explanation: "",
        image: "images/Screenshot (534).png"
    },
    
    {
        question: "What is the most common sexually transmitted disease (STD) in women?",
        options: ["Chlamydia", "Gonorrhea", "HBV", "HPV"],
        answer: "HPV",
        explanation: "- If the question is asking about the most common **bacterial** cause, then it is chlamydia.\n- If the question is asking about the most common **viral** cause, then it is HPV.\n- The most common cause overall is also **HPV**",
        image: "images/Screenshot (535).png"
    },
    
    {
        question: "What is the treatment of choice for Trichomonas vaginitis?",
        options: ["Erythromycin", "Metronidazole", "Fluconazole", "Clindamycin"],
        answer: "Metronidazole",
        explanation: "",
        image: "images/Screenshot (537).png"
    },
    
    {
        question: "Pica is associated with which of the following?",
        options: ["Minerals such as iron", "Excess vitamin D", "Protein deficiency", "Hyperthyroidism"],
        answer: "Minerals such as iron",
        explanation: "",
        image: "images/Screenshot (540).png"
    },
    
    {
        question: "Nerve roots responsible for pain during vaginal delivery are:",
        options: ["L5/S1", "S1/S2/S3/S4", "L2/L3", "T8–T10"],
        answer: "S1/S2/S3/S4",
        explanation: "",
        image: "images/Screenshot (542).png"
    },
    
    {
        question: "All the following hormones increase in trauma except:",
        options: ["Adrenaline", "Cortisol", "Insulin", "Growth hormone"],
        answer: "Insulin",
        explanation: "",
        image: "images/Screenshot (543).png"
    },
    
    {
        question: "The prepubertal vaginal pH is:",
        options: ["3.5 – 4.3", "5.8 – 6.3", "6 – 7", "4.0 – 5.0"],
        answer: "6 – 7",
        explanation: "",
        image: "images/Screenshot (544).png"
    },
    
    {
        question: "Most common cause of vaginal bleeding at term is:",
        options: ["Placental abruption", "Placenta previa", "Genital trauma", "Uterine rupture"],
        answer: "Placental abruption",
        explanation: "",
        image: "images/Screenshot (545).png"
    },
    
    {
        question: "The cause of vaginal bleeding of fetal origin is:",
        options: ["Uterine atony", "Genital trauma", "Vasa previa", "Placental abruption"],
        answer: "Vasa previa",
        explanation: "",
        image: "images/Screenshot (546).png"
    },
    
    {
        question: "Ovulation time in a 35-day cycle is:",
        options: ["Mid of the cycle", "2 weeks before menstruation", "At time of maximum prolactin secretion", "At time of maximum progesterone secretion"],
        answer: "2 weeks before menstruation",
        explanation: "",
        image: "images/Screenshot (547).png"
    },
    
    {
        question: "FSH (Follicle-Stimulating Hormone) is secreted from:",
        options: ["Anterior pituitary gland", "Posterior pituitary gland", "Ovary", "Hypothalamus"],
        answer: "Anterior pituitary gland",
        explanation: "",
        image: "images/Screenshot (548).png"
    },
    
    {
    question: "A patient presented with myocardial infarction involving the anterior wall of the left ventricle and the anterior part of the interventricular septum. Which artery is most likely involved?",
    options: [
        "Left Anterior Descending (LAD) artery",
        "Right Coronary Artery (RCA)",
        "Posterior Descending Artery (PDA)",
        "Left Circumflex Artery"
    ],
    answer: "Left Anterior Descending (LAD) artery",
    explanation: "**Explanation:**\n\n• The correct answer is **Left Anterior Descending (LAD) artery**.\n\n• The **Left Anterior Descending (LAD)** artery, a major branch of the left main coronary artery, is responsible for supplying blood to the **anterior wall of the left ventricle**, the **anterior two-thirds of the interventricular septum** (via its septal perforator branches), and the apex of the heart. Occlusion of the LAD classically results in an anterior wall myocardial infarction.\n\n• Why the other options are incorrect:\n  • **Right Coronary Artery (RCA)**: False. The RCA primarily supplies the right ventricle, the right atrium, the SA node (in ~60% of people), the AV node (in ~90% of people), and the **inferior wall** of the left ventricle (in right-dominant circulations). \n  • **Posterior Descending Artery (PDA)**: False. The PDA (which arises from the RCA in 85% of people/right-dominant, or the LCx in 10%/left-dominant) supplies the **inferior wall** of the left ventricle and the **posterior one-third of the interventricular septum**. \n  • **Left Circumflex Artery (LCx)**: False. The LCx supplies the **lateral and posterolateral walls** of the left ventricle and the left atrium.\n\n• **🧠 Exam pearl**: *Coronary Artery Territories & ECG Changes High-Yield Facts:*\n  *– **LAD Occlusion (Anterior MI)**: ST elevations in precordial leads **V1–V4**. (Often called the \"widowmaker\" if occluded proximally, as it compromises a massive amount of left ventricular muscle).\n  *– **RCA Occlusion (Inferior MI)**: ST elevations in inferior leads **II, III, and aVF**. Frequently associated with bradyarrhythmias (AV blocks) due to AV node ischemia, and right ventricular infarction (check right-sided ECG leads like V4R).\n  *– **LCx Occlusion (Lateral MI)**: ST elevations in lateral leads **I, aVL, V5, and V6**.\n  *– **Septal Blood Supply Rule**: \n    *  **Anterior 2/3** of the interventricular septum = **LAD** (The Bundle of His and bundle branches run here; LAD occlusion can cause new bundle branch blocks).\n    *  **Posterior 1/3** of the interventricular septum = **PDA**.\n\n• Therefore, **the LAD is the artery most likely involved in an infarction affecting the anterior left ventricular wall and the anterior interventricular septum**.",
    image: ""
},
    
    {
    question: "One is true about the Maturation (Remodeling) Phase in the wound healing process:",
    options: [
        "Starts 6 weeks after injury",
        "Fibroblasts continue secretion of collagen in matrix",
        "Neovascularization continues",
        "Tissue loses elasticity because elastin is never secreted",
        "Cell apoptosis and collagen remodeling start"
    ],
    answer: "Cell apoptosis and collagen remodeling start",
    explanation: "**Explanation:**\n\n• The correct answer is **Cell apoptosis and collagen remodeling start**.\n\n• The **Maturation (or Remodeling) Phase** is the final and longest phase of wound healing, typically beginning around **3 weeks (day 21)** post-injury and lasting for 1 to 2 years. The hallmark events of this phase are the **reorganization and remodeling of collagen** (where weak, disorganized Type III collagen is degraded by matrix metalloproteinases and replaced by stronger, cross-linked Type I collagen) and the **apoptosis** (programmed cell death) of cells that are no longer needed, such as fibroblasts, myofibroblasts, and endothelial cells.\n\n• Why the other options are incorrect:\n  • **Starts 6 weeks after injury**: False. The remodeling phase typically begins much earlier, around the 3-week mark, as the proliferative phase winds down.\n  • **Fibroblasts continue secretion of collagen in matrix**: False. While there is a balance of synthesis and degradation, the *net* secretion of collagen decreases significantly. The dominant process is the remodeling and realignment of existing collagen along lines of mechanical tension, not continuous net secretion.\n  • **Neovascularization continues**: False. Angiogenesis (new blood vessel formation) peaks during the proliferative phase. During the maturation phase, the dense capillary network of the granulation tissue regresses, and the excess endothelial cells undergo apoptosis, causing the scar to become relatively avascular and pale over time.\n  • **Tissue loses elasticity because elastin is never secreted**: False (or overly absolute). While it is true that adult human skin scars generally lack a functional elastin network (resulting in decreased elasticity compared to normal skin), stating it is \"never\" secreted is too absolute for a primary defining feature of the phase. Furthermore, collagen remodeling and cellular apoptosis are the universally recognized, active physiological drivers that define the onset of the maturation phase.\n\n• **🧠 Exam pearl**: *Wound Healing Phases High-Yield Facts:*\n  *– **Hemostasis**: Immediate. Platelet plug and fibrin clot formation.\n  *– **Inflammation (Days 1–4)**: Neutrophils followed by macrophages clear debris and release growth factors.\n  *– **Proliferation (Days 4–21)**: Fibroblasts deposit Type III collagen, angiogenesis occurs, and granulation tissue/epithelialization forms.\n  *– **Maturation/Remodeling (Week 3 to 1–2 years)**: **Type III collagen is replaced by Type I collagen** (increasing tensile strength up to ~80% of uninjured skin), and **apoptosis** clears excess cells and vessels.\n  *– **Clinical Rule**: The tensile strength of a healed wound will never reach 100% of the original, uninjured skin (it maxes out at about 70–80%).\n\n• Therefore, **the onset of cell apoptosis and the active remodeling of collagen are the defining, true characteristics of the maturation phase**.",
    image: ""
},
    
    {
        question: "An elderly patient with BMI = 35 complains of breathing problems during sleep and has started developing high blood pressure. The most likely cause of his hypertension is:",
        options: ["Congestive heart failure", "Obstructive sleep apnea", "Primary (essential) hypertension", "Pulmonary embolism"],
        answer: "Obstructive sleep apnea",
        explanation: "",
        image: "images/Screenshot (554).png"
    },
    
    {
        question: "What is the earliest time after ovulation that β-hCG can be detected in blood and urine?",
        options: ["8–9 days", "10–11 days", "5–6 days", "14–16 days"],
        answer: "8–9 days",
        explanation: "",
        image: "images/Screenshot (555).png"
    },
    
    {
        question: "One of the following is a bacteriostatic antibiotic:",
        options: ["Erythromycin", "Penicillin", "Cephalosporins", "Vancomycin"],
        answer: "Erythromycin",
        explanation: "",
        image: "images/Screenshot (556).png"
    },
    
    {
        question: "A female hypertensive patient is on enalapril and amlodipine, and she's planning to get pregnant. What is the best step?",
        options: ["Continue both medications", "Stop enalapril", "Switch enalapril to valsartan", "Switch amlodipine to another antihypertensive"],
        answer: "Stop enalapril",
        explanation: "",
        image: "images/Screenshot (558).png"
    },
    
    {
        question: "Heparin mechanism of action is:",
        options: ["Inhibition of intrinsic pathway", "Inhibition of extrinsic pathway", "Indirect inhibition of factor II & X by activation of antithrombin III", "Direct inhibition of thrombin"],
        answer: "Indirect inhibition of factor II & X by activation of antithrombin III",
        explanation: "https://www.youtube.com/watch?v=_2B40juput0&ab_channel=DrMatt%26DrMike",
        image: "images/Screenshot (559).png"
    },
    
    {
        question: "Female patient will undergo laparoscopic cholecystectomy. What is the best indicator for bleeding tendency?",
        options: ["CBC", "PT", "History and physical examination", "PTT"],
        answer: "History and physical examination",
        explanation: "",
        image: "images/Screenshot (560).png"
    },
    
    {
        question: "All about keloid is true EXCEPT:",
        options: ["Occur above the sternum", "Hypopigmented", "Extend beyond the wound site", "Race affects it"],
        answer: "Hypopigmented",
        explanation: "",
        image: "images/Screenshot (561).png"
    },
    
    {
        question: "Labia minora correlate to which part of male genitalia?",
        options: ["Glans penis", "Scrotum", "Prostate", "Penile skin"],
        answer: "Penile skin",
        explanation: "",
        image: "images/Screenshot (562).png"
    },
    
    {
        question: "In chronic kidney disease (CKD), which of the following is a cause of large-sized kidneys?",
        options: ["Systemic lupus erythematosus (SLE)", "Amyloidosis", "Chronic glomerulonephritis", "Hypertensive nephrosclerosis"],
        answer: "Amyloidosis",
        explanation: "",
        image: "images/Screenshot (563).png"
    },
    
    {
        question: "A 45-year-old male presents with a non-tender, matted lateral neck mass that discharges pus through a sinus. What is the most likely diagnosis?",
        options: ["Non-Hodgkin's lymphoma", "Hodgkin's lymphoma", "AIDS", "TB adenitis"],
        answer: "TB adenitis",
        explanation: "",
        image: "images/Screenshot (564).png"
    },
  
  {
        question: "One of the following is normal regarding the daily electrolyte requirement for a 70 kg adult:",
        options: ["Potassium (K⁺) 140 mmol", "Sodium (Na⁺) 100 mmol", "Chloride (Cl⁻) 100 mmol", "Magnesium (Mg²⁺) 2 mmol"],
        answer: "Sodium (Na⁺) 100 mmol",
        explanation: "",
        image: "images/Screenshot (565).png"
    },
  
  {
        question: "A young patient presents with a malar rash, hematuria, proteinuria, and elevated creatinine. What is the most likely diagnosis?",
        options: ["Systemic Lupus Erythematosus (SLE)", "SLE with Lupus Nephritis", "Acute Glomerulonephritis", "Post-Streptococcal Glomerulonephritis"],
        answer: "SLE with Lupus Nephritis",
        explanation: "",
        image: "images/Screenshot (566).png"
    },
    
    {
        question: "All of the following are causes of marked edema except:",
        options: ["Chronic kidney disease", "Liver cirrhosis", "Glomerulonephritis", "Horseshoe kidney"],
        answer: "Horseshoe kidney",
        explanation: "",
        image: "images/Screenshot (568).png"
    },
    
    {
        question: "The least likely cause of unilateral lower limb edema is:",
        options: ["Ruptured Baker's cyst", "Deep vein thrombosis (DVT)", "Nephrotic syndrome", "Cellulitis"],
        answer: "Nephrotic syndrome",
        explanation: "",
        image: "images/Screenshot (569).png"
    },
    
    {
    question: "A patient presents with a red streak extending from the foot to the groin. What is the most likely diagnosis?",
    options: [
        "Superficial thrombophlebitis",
        "Cellulitis",
        "Lymphangitis",
        "Lymphadenitis",
        "Necrotizing fasciitis"
    ],
    answer: "Lymphangitis",
    explanation: "**Explanation:**\n\n• The correct answer is **Lymphangitis**.\n\n• **Acute lymphangitis** is an inflammation of the lymphatic channels, most commonly caused by a bacterial infection (classically Group A *Streptococcus* / *Streptococcus pyogenes*, or *Staphylococcus aureus*) that spreads from a distal site of inoculation (e.g., a wound, ulcer, or localized skin infection on the foot).\n\n• The hallmark clinical sign is the presence of **tender, erythematous, linear streaks** extending proximally from the primary infection site toward the regional draining lymph nodes (e.g., from the foot up the leg to the inguinal lymph nodes in the groin).\n\n• Why the other options are incorrect:\n  • **Cellulitis**: False. Cellulitis is an infection of the deep dermis and subcutaneous tissues. It presents as a diffuse, spreading area of erythema, warmth, swelling, and tenderness, rather than a distinct, linear streak.\n  • **Superficial thrombophlebitis**: False. This involves inflammation and thrombosis of a superficial vein. It typically presents as a localized, tender, palpable \"cord\" along the course of a vein, often with overlying erythema, but it is not a rapidly spreading red streak originating from a distal infection.\n  • **Lymphadenitis**: False. This refers to the inflammation of the lymph nodes themselves (e.g., swollen, tender, and warm inguinal lymph nodes). While it frequently *accompanies* lymphangitis as the infection reaches the nodes, it does not describe the red streak on the leg.\n  • **Necrotizing fasciitis**: False. This is a severe, life-threatening infection of the deep fascia. It presents with severe pain out of proportion to physical findings, rapid progression, skin necrosis, bullae, crepitus (if gas-forming organisms are present), and systemic toxicity. It does not present as a simple superficial red streak.\n\n• **🧠 Exam pearl**: *Skin and Soft Tissue Infections High-Yield Facts:*\n  *– **Lymphangitis**: Red, tender **linear streaks** extending proximally toward lymph nodes. Pathogen: *Streptococcus pyogenes* (Group A Strep).\n  *– **Cellulitis**: Diffuse, spreading erythema and edema of the deep dermis/subcutaneous tissue. Pathogens: *Strep pyogenes*, *Staph aureus*.\n  *– **Erysipelas**: Well-demarcated, raised, bright red plaque involving the upper dermis and superficial lymphatics. Pathogen: *Strep pyogenes*.\n  *– **Necrotizing fasciitis**: Pain out of proportion, crepitus, rapid spread, systemic toxicity. Requires emergent surgical debridement.\n  *– **Clinical Rule**: The presence of a red streak (lymphangitis) indicates that the infection is actively spreading through the lymphatic system and requires prompt systemic antibiotic therapy to prevent bacteremia and sepsis.\n\n• Therefore, **lymphangitis is the most likely diagnosis for a red streak extending proximally from a distal infection site toward the regional lymph nodes**.",
    image: ""
},
    
    {
        question: "A female patient underwent a mastectomy two years ago and now presents to the emergency room with back pain, vomiting, and polyuria. What is the most appropriate initial investigation?",
        options: ["Head CT", "Spinal X-ray", "Serum Calcium Level", "Blood Glucose Level" , "Serum Sodium Level"],
        answer: "Serum Calcium Level",
        explanation: "Hypercalcemia is a common paraneoplastic syndrome associated with breast cancer, especially in cases of recurrence or metastatic disease.",
        image: "images/Screenshot (571).png"
    },
    
    {
        question: "Which of the following is the least essential amino acid for the fetus?",
        options: ["Arginine", "Lysine", "Threonine", "Cystine" , "Valine"],
        answer: "Cystine",
        explanation: "",
        image: "images/Screenshot (572).png"
    },
    
    {
        question: "A patient presents with muscle cramps, fatigue, and hyperkalemia. Which of the following is NOT typically included in the management of hyperkalemia?",
        options: ["Insulin", "Beta-agonist nebulizer", "Sodium bicarbonate (NaHCO₃)", "Magnesium sulfate (MgSO₄)" , "Calcium gluconate"],
        answer: "Magnesium sulfate (MgSO₄)",
        explanation: "",
        image: "images/Screenshot (574).png"
    },
    
    {
        question: "Which immunoglobulin crosses the placenta in significant amounts?",
        options: ["IgG", "IgM", "IgA", "IgE"],
        answer: "IgG",
        explanation: "",
        image: "images/Screenshot (575).png"
    },
    
    {
        question: "What defines nephrotic-range proteinuria?",
        options: ["More than 100 mg/dL in a 24-hour urine sample", "More than 150 mg/dL", "More than 200 mg/dL", "More than 3 g/day"],
        answer: "More than 3 g/day",
        explanation: "**Nephrotic-range proteinuria generally corresponds to ≥300 mg/dL or higher (3+ or 4+) on a urine dipstick**",
        image: "images/Screenshot (576).png"
    },
    
    {
        question: "Which of the following is part of the Apgar score?",
        options: ["Color", "Respiratory rate", "Primitive reflexes", "Deep tendon reflexes"],
        answer: "Color",
        explanation: "",
        image: "images/Screenshot (577).png"
    },
    
    {
        question: "What is the smallest distance between the sacral promontory and the pubic symphysis?",
        options: ["Anatomical conjugate", "Obstetric conjugate", "Diagonal conjugate", "External conjugate"],
        answer: "Obstetric conjugate",
        explanation: "",
        image: "images/Screenshot (578).png"
    },
    
    {
        question: "What is the best antibiotic for a pregnant woman presenting with enteric (typhoid) fever?",
        options: ["Doxycycline", "Ciprofloxacin", "Levofloxacin", "Ceftriaxone"],
        answer: "Ceftriaxone",
        explanation: "",
        image: "images/Screenshot (579).png"
    },
    
    {
    question: "Which of the following is true about physiological jaundice in newborns?",
    options: [
        "Total serum bilirubin (TSB) less than 20 mg/dL",
        "Occurs on the first day of life",
        "More common in preterm infants",
        "Requires immediate phototherapy"
    ],
    answer: "More common in preterm infants",
    explanation: "**Explanation:**\n\n• The correct answer is **More common in preterm infants**.\n\n• **Physiological jaundice** is a common, mild, and transient condition in newborns caused by the immature liver's inability to rapidly conjugate and excrete bilirubin, combined with a higher rate of red blood cell turnover [[1]]. It is **more common and often more severe in preterm infants** compared to term infants, primarily due to the greater immaturity of hepatic enzymes (such as UDP-glucuronosyltransferase) and a shorter red blood cell lifespan [[10]].\n\n• Why the other options are incorrect:\n  • **Total serum bilirubin (TSB) less than 20 mg/dL**: False. While physiological jaundice typically stays well below 20 mg/dL (peaking around 5–6 mg/dL, and usually not exceeding 12 mg/dL in full-term infants), stating \"less than 20 mg/dL\" is not a defining characteristic, as it is a very high upper limit that borders on pathological [[9]].\n  • **Occurs on the first day of life**: False. Physiological jaundice classically appears **between 24 and 72 hours** of age. Jaundice appearing within the first 24 hours of life is *always* considered pathological (e.g., due to hemolysis from ABO/Rh incompatibility) until proven otherwise [[9]].\n  • **Requires immediate phototherapy**: False. Physiological jaundice is usually self-limiting and resolves on its own as the baby's liver matures and begins feeding regularly [[14]]. Phototherapy is only indicated if the bilirubin levels rise above specific risk-stratified thresholds on the Bhutani nomogram.\n\n• **🧠 Exam pearl**: *Neonatal Jaundice High-Yield Facts:*\n  *– **Physiological Jaundice**: Appears after 24 hours (peaks day 2–4), unconjugated hyperbilirubinemia, resolves by 1–2 weeks. More common in preterm infants [[10]].\n  *– **Pathological Jaundice**: Appears within the **first 24 hours of life**, rises rapidly (>5 mg/dL/day), is often conjugated (direct) hyperbilirubinemia, or persists beyond 2 weeks.\n  *– **Breastfeeding Jaundice**: Occurs in the first week of life due to inadequate milk intake and dehydration (increased enterohepatic circulation).\n  *– **Breast Milk Jaundice**: Occurs after the first week (peaks at 2–3 weeks) due to factors in breast milk that inhibit bilirubin conjugation; usually benign and resolves with continued breastfeeding.\n  *– **Clinical Rule**: Any jaundice in the first 24 hours of life requires an immediate workup for hemolytic disease or sepsis.\n\n• Therefore, **physiological jaundice is most accurately described as being more common in preterm infants due to hepatic immaturity**.",
    image: ""
},
    
    {
        question: "Which of the following is not an indication for thyroidectomy?",
        options: ["Graves' disease", "Papillary thyroid carcinoma", "Hashimoto's thyroiditis", "Medullary thyroid carcinoma"],
        answer: "Hashimoto's thyroiditis",
        explanation: "",
        image: "images/Screenshot (582).png"
    },
    
    {
        question: "Which of the following vaccines is not included in the Jordanian National Immunization Program?",
        options: ["Hepatitis A (HepA)", "Varicella (Chickenpox)", "DTP (Diphtheria, Tetanus, Pertussis)", "Rotavirus"],
        answer: "Varicella (Chickenpox)",
        explanation: "",
        image: "images/Screenshot (583).png"
    },
    
    {
        question: "What is the most common cause of megaloblastic anemia in pregnant women?",
        options: ["Folic acid deficiency", "Vitamin B12 deficiency", "Iron deficiency", "Copper deficiency"],
        answer: "Folic acid deficiency",
        explanation: "",
        image: "images/Screenshot (584).png"
    },
    
    {
        question: "Which of the following is not a recognized risk factor for developmental dysplasia of the hip (DDH)?",
        options: ["Female sex", "Family history", "Oligohydramnios", "Breech presentation", "Advanced maternal age"],
        answer: "Advanced maternal age",
        explanation: "",
        image: "images/Screenshot (585).png"
    },
    
    {
        question: "What is the most common chromosomal cause of first-trimester miscarriage?",
        options: ["Trisomy 21 (Down syndrome)", "Trisomy 16", "Monosomy (e.g., Turner syndrome)", "Tetraploidy"],
        answer: "Trisomy 16",
        explanation: "",
        image: "images/Screenshot (586).png"
    },
    
    {
        question: "What is the anatomical composition of the clitoris?",
        options: ["Fat mainly", "Muscular tissue", "Corpus and crura", "Corpus with two crura"],
        answer: "Corpus with two crura",
        explanation: "",
        image: "images/Screenshot (587).png"
    },
    
    {
        question: "What is the most common cause of ambiguous genitalia in newborns?",
        options: ["21-hydroxylase deficiency", "11β-hydroxylase deficiency", "Androgen insensitivity syndrome", "5α-reductase deficiency"],
        answer: "21-hydroxylase deficiency",
        explanation: "",
        image: "images/Screenshot (588).png"
    },
    
    {
    question: "Which of the following structures does not pass through the diaphragm?",
    options: [
        "Esophagus",
        "Aorta",
        "Thoracic duct",
        "Left phrenic nerve",
        "Left gastric artery"
    ],
    answer: "Left gastric artery",
    explanation: "**Explanation:**\n\n• The correct answer is **Left gastric artery**.\n\n• The **left gastric artery** is a branch of the celiac trunk that supplies the lesser curvature of the stomach and the lower esophagus. While its *esophageal branches* pass upward through the esophageal hiatus to supply the distal esophagus, the main trunk of the left gastric artery itself remains entirely within the **abdominal cavity** and does not pass through the diaphragm into the thorax.\n\n• Why the other options are incorrect (as they DO pass through or pierce the diaphragm):\n  • **Esophagus**: True. Passes through the **esophageal hiatus** at the level of the **T10** vertebra.\n  • **Aorta**: True. Passes through the **aortic hiatus** at the level of the **T12** vertebra.\n  • **Thoracic duct**: True. Passes through the **aortic hiatus** at **T12** alongside the aorta and the azygos vein.\n  • **Left phrenic nerve**: True. While the right phrenic nerve passes through the caval opening (T8) with the inferior vena cava, the **left phrenic nerve** pierces the muscular portion of the diaphragm independently to innervate its undersurface.\n\n• **🧠 Exam pearl**: *Diaphragmatic Apertures High-Yield Facts:*\n  *– **Mnemonic for the 3 main openings**: \"I ate ten eggs at twelve\" \n    *  **I** (Inferior Vena Cava + Right phrenic nerve) at **T8** (Caval opening)\n    *  **Eggs** (Esophagus + Vagal trunks) at **T10** (Esophageal hiatus)\n    *  **Aorta** (Aorta + Thoracic duct + Azygos vein) at **T12** (Aortic hiatus)\n  *– **Other structures passing through/piercing**:\n    *  **Left phrenic nerve**: Pierces the muscular part of the diaphragm independently.\n    *  **Greater, lesser, and least splanchnic nerves**: Pierce the crura of the diaphragm.\n    *  **Sympathetic trunks**: Pass behind the medial arcuate ligaments.\n    *  **Esophageal branches of the left gastric artery/vein**: Pass through the esophageal hiatus (but the main vessels remain abdominal).\n\n• Therefore, **the left gastric artery is the correct answer, as the main vessel is confined to the abdomen and does not traverse the diaphragm**.",
    image: ""
},
    
    {
        question: "What is the most common cause of palpable purpura?",
        options: ["Scurvy", "Thrombocytopenia", "Systemic Lupus Erythematosus (SLE)", "Leukocytoclastic vasculitis"],
        answer: "Leukocytoclastic vasculitis",
        explanation: "The most common cause of palpable purpura is **leukocytoclastic vasculitis**. The second most common is **Henoch-Schönlein purpura (HSP)**.\n\n" + 
                 "**Leukocytoclastic vasculitis (LCV)** is an immune complex-mediated (**Type III hypersensitivity**) small-vessel vasculitis predominantly affecting **postcapillary venules**:\n\n" +
                 "* **Triggers:** Medications (~50% of identifiable cases—**penicillins/cephalosporins, sulfonamides, NSAIDs, thiazides**), infections (Group A *Strep*, **HCV/HBV**), autoimmune disease (SLE, RA), or malignancy.\n" +
                 "* **Clinical Presentation:** Symmetric, gravity-dependent **palpable purpura** (non-blanching raised macules/papules) on the **lower extremities and buttocks**, occasionally with arthralgias or mild pruritus/burning.\n" +
                 "* **Histopathology (Gold Standard):** Punch biopsy of a fresh lesion (< 48 hours) shows **fibrinoid necrosis** of vessel walls, RBC extravasation, and **leukocytoclasia** (neutrophil fragmentation leaving **\"nuclear dust\"**). Direct immunofluorescence (DIF) rules out **IgA vasculitis (Henoch-Schönlein purpura)**.\n" +
                 "* **Management:** **Discontinue the offending drug** and provide supportive care (leg elevation, rest); most skin-limited cases resolve within **2–4 weeks**. Use **colchicine, dapsone, or systemic corticosteroids** for severe ulcerative or persistent disease, and always check **urinalysis** to exclude renal involvement.",
        image: "images/Screenshot (590).png"
    },
    
    {
        question: "Which of the following statements about umbilical hernia is true?",
        options: ["Highly infected", "Highly strangulated", "Everted umbilicus", "Commonly associated with congenital anomalies"],
        answer: "Everted umbilicus",
        explanation: "",
        image: "images/Screenshot (591).png"
    },
    
    {
        question: "Which of the following statements about venous ulcers is not true?",
        options: ["Lateral aspect of the leg", "Mainly superficial", "Associated with varicose veins", "Commonly painless"],
        answer: "Lateral aspect of the leg",
        explanation: "",
        image: "images/Screenshot (592).png"
    },
    
    {
        question: "What is the most common site of ectopic pregnancy?",
        options: ["Ovaries", "Fallopian tube", "Abdominal", "Cervix"],
        answer: "Fallopian tube",
        explanation: "",
        image: "images/Screenshot (593).png"
    },
    
    {
        question: "Which of the following is a cause of clubbing?",
        options: ["Bronchiectasis", "Chronic Obstructive Pulmonary Disease (COPD)", "Asthma", "Pneumonia"],
        answer: "Bronchiectasis",
        explanation: "",
        image: "images/Screenshot (603).png"
    },
     
    {
        question: "Which of the following indicates acute leukemia?",
        options: ["Mature lymphocytes on peripheral blood smear", "Blast cells on peripheral blood smear", "Smudge cells on peripheral blood smear", "Hypersegmented neutrophils on peripheral blood smear"],
        answer: "Blast cells on peripheral blood smear",
        explanation: "",
        image: "images/Screenshot (594).png"
    },
    
    {
        question: "Which of the following statements about Acute Myeloid Leukemia (AML) is not true?",
        options: ["Splenomegaly is present", "Associated with cervical lymphadenopathy", "Most common cause of malignancy in children", "Presence of blast cells in peripheral blood"],
        answer: "Most common cause of malignancy in children",
        explanation: "",
        image: "images/Screenshot (597).png"
    },
    
    {
        question: "Which of the following statements about body fluids is not true?",
        options: ["Most body fluid is intracellular", "Interstitial fluid volume exceeds intravascular fluid volume", "Maintenance fluid requirement for a 75 kg adult is 1400 mL per 24 hours", "Extracellular fluid comprises about one-third of total body water"],
        answer: "Maintenance fluid requirement for a 75 kg adult is 1400 mL per 24 hours",
        explanation: "",
        image: "images/Screenshot (604).png"
    },
    
    {
        question: "Which of the following statements about hemophilia is not true?",
        options: ["Prolonged PTT", "X-linked inheritance", "Prolonged bleeding time", "Normal platelet count"],
        answer: "Prolonged bleeding time",
        explanation: "",
        image: "images/Screenshot (598).png"
    },
    
    {
        question: "A patient presents with complete right-sided facial paralysis. What is the most likely cause?",
        options: ["Right cerebral infarction", "Left facial nerve paralysis", "Right facial nerve paralysis", "Right trigeminal nerve paralysis"],
        answer: "Right facial nerve paralysis",
        explanation: "",
        image: "images/Screenshot (599).png"
    },
    
    {
        question: "Which of the following statements about caustic poisoning is true?",
        options: ["Alkali is more dangerous than acid", "Early endoscopy is contraindicated", "Absence of mouth ulcers rules out esophageal damage", "Gastric lavage is useful"],
        answer: "Alkali is more dangerous than acid",
        explanation: "",
        image: "images/Screenshot (600).png"
    },
    
    {
        question: "Which of the following does not increase insensible fluid loss?",
        options: ["Hot weather", "Dry weather", "Diarrhea", "Fever", "Tracheostomy"],
        answer: "Diarrhea",
        explanation: "",
        image: "images/Screenshot (601).png"
    },
    
    {
        question: "What is the most common cyanotic congenital heart disease in newborns?",
        options: ["Tetralogy of Fallot", "Patent Ductus Arteriosus (PDA)", "Transposition of the Great Arteries (TGA)", "Truncus Arteriosus"],
        answer: "Transposition of the Great Arteries (TGA)",
        explanation: "While Tetralogy of Fallot (TOF) is the most common cyanotic congenital heart disease overall, Transposition of the Great Arteries (TGA) is more common in newborns specifically. because TOF often presents later in infancy or childhood, as the degree of cyanosis depends on the severity of pulmonary stenosis.",
        image: "images/Screenshot (602).png"
    },
     
    {
        question: "Fasting blood sugar level in diabetic patients is more than:",
        options: ["140 mg/dL", "125 mg/dL", "200 mg/dL", "100 mg/dL"],
        answer: "125 mg/dL",
        explanation: "A fasting blood glucose level of 126 mg/dL (7.0 mmol/L) or higher is diagnostic for diabetes mellitus.",
        image: ""
    },
    
    {
        question: "All of the following are causes of gynecomastia except:",
        options: ["Spironolactone", "Hypopituitarism", "Liver cirrhosis", "Lung malignancy", "Hyperthyroidism"],
        answer: "Hypopituitarism",
        explanation: "",
        image: "images/Screenshot (605).png"
    },
    
    {
        question: "All of the following are risk factors for deep vein thrombosis (DVT) except:",
        options: ["Malignancies", "Pregnancy", "Vitamin K deficiency", "Prolonged immobility"],
        answer: "Vitamin K deficiency",
        explanation: "",
        image: "images/Screenshot (606).png"
    },
    
    {
        question: "All of the following are absolute contraindications to thrombolytic therapy except:",
        options: ["Recent surgery", "Recent head trauma", "Active menstruation", "Active gastrointestinal bleeding"],
        answer: "Active menstruation",
        explanation: "",
        image: "images/Screenshot (607).png"
    },
    
    {
        question: "All of the following are true about polypropylene sutures except:",
        options: ["Non-absorbable", "Monofilament", "Has high tissue reaction", "Has high memory"],
        answer: "Has high tissue reaction",
        explanation: "https://coreem.net/core/suture-materials/",
        image: "images/Screenshot (608).png"
    },
    
    {
        question: "All of the following normally increase during pregnancy except:",
        options: ["Platelet count", "Plasma volume", "Cardiac output", "Red blood cell mass"],
        answer: "Platelet count",
        explanation: "",
        image: "images/Screenshot (610).png"
    },
    
    {
        question: "Which of the following does not decrease during pregnancy?",
        options: ["Platelet count", "Hemoglobin concentration", "Neutrophil count", "Serum albumin levels"],
        answer: "Neutrophil count",
        explanation: "",
        image: "images/Screenshot (611).png"
    },
    
    {
        question: "The metabolic disturbance associated with pyloric stenosis is:",
        options: ["Hyperkalemic hypochloremic metabolic acidosis", "Hypokalemic hypochloremic metabolic alkalosis", "Hypokalemic hypochloremic metabolic acidosis", "Hyperkalemic hyperchloremic metabolic alkalosis"],
        answer: "Hypokalemic hypochloremic metabolic alkalosis",
        explanation: "",
        image: "images/Screenshot (612).png"
    },
    
    {
        question: "Activated charcoal is useful in the management of which of the following drugs?",
        options: ["Acetaminophen", "Aminophylline", "Lead", "Iron"],
        answer: "Aminophylline",
        explanation: "",
        image: "images/Screenshot (613).png"
    },
    
    {
        question: "All of the following are common findings in child abuse except:",
        options: ["Anterior leg bruises", "Retinal hemorrhage", "Multiple fractures", "Multiple burns", "Abdominal bruises"],
        answer: "Anterior leg bruises",
        explanation: "",
        image: "images/Screenshot (614).png"
    },
    
  {
        question: "All of the following are true about pyloric stenosis except:",
        options: ["Bile-stained vomits", "Hypokalemic hypochloremic metabolic alkalosis", "Projectile vomiting after feeding", "Palpable olive-shaped abdominal mass"],
        answer: "Bile-stained vomits",
        explanation: "",
        image: "images/Screenshot (615).png"
    },
    
    {
        question: "A female presents with right upper quadrant (RUQ) pain 36 hours after consuming cheesecake. Abdominal ultrasound reveals gallstones. What is the best management for her condition?",
        options: ["Cholecystectomy as soon as possible", "Intravenous antibiotics followed by cholecystectomy 6 weeks later", "Endoscopic retrograde cholangiopancreatography (ERCP)", "Percutaneous cholecystostomy"],
        answer: "Cholecystectomy as soon as possible",
        explanation: "If the patient is hemodynamically unstable or critically ill, delayed cholecystectomy is safer option after stabilization with intravenous antibiotics. but this question does not mention instability, so early surgery is the best management.",
        image: "images/Screenshot (616).png"
    },
    
    {
        question: "All of the following measures are decreased in hypovolemic shock except:",
        options: ["Peripheral vascular resistance", "Cardiac output", "Stroke volume", "Heart rate"],
        answer: "Heart rate",
        explanation: "If forced to choose one answer, we select heart rate because increased heart rate (tachycardia) is a hallmark of the body's response in hypovolemic shock. Keep in mind that increased peripheral vascular resistance is also a compensatory change in hypovolemic shock.",
        image: "images/Screenshot (617).png"
    },
    
    {
        question: "An elderly patient presents with lower abdominal pain, blood in stool, and tenesmus. What is the most likely diagnosis?",
        options: ["Sigmoid cancer", "Rectal cancer", "Crohn's disease", "Cecal cancer"],
        answer: "Rectal cancer",
        explanation: "",
        image: "images/Screenshot (618).png"
    },
    
    {
        question: "A diabetic patient on insulin presents with sudden loss of consciousness, is sweaty, and arrives at the emergency department conscious but confused. His blood glucose level is 30 mg/dL. What is the best management for his condition?",
        options: ["Intravenous 50% dextrose (D50)", "Drink glucose solution", "Sublingual glucose", "Intravenous glucagon"],
        answer: "Intravenous 50% dextrose (D50)",
        explanation: "",
        image: "images/Screenshot (619).png"
    },
    
   {
        question: "A patient presents with severe epigastric pain and dizziness. A supine abdominal X-ray reveals air under the diaphragm. What is the most probable diagnosis?",
        options: ["Acute cholecystitis", "Perforated peptic ulcer", "Acute pancreatitis", "Small bowel obstruction"],
        answer: "Perforated peptic ulcer",
        explanation: "",
        image: "images/Screenshot (620).png"
    },
    
    {
        question: "A baby presents with recurrent colicky abdominal pain and bloody stool. What is the most useful initial test?",
        options: ["Stool analysis", "Urine analysis", "Complete blood count (CBC)", "Abdominal ultrasound"],
        answer: "Abdominal ultrasound",
        explanation: "",
        image: "images/Screenshot (621).png"
    },
    
   {
        question: "Which of the following favors an inflammatory over a non-inflammatory cause of joint pain?",
        options: ["Morning stiffness", "Pain that increases with activity", "Pain relieved by rest", "Pain worsens with use"],
        answer: "Morning stiffness",
        explanation: "",
        image: "images/Screenshot (622).png"
    },
    
    {
        question: "An elderly diabetic patient presents with hematemesis following recurrent episodes of vomiting. What is the most probable cause?",
        options: ["Esophageal varices", "Mallory-Weiss syndrome", "Gastric ulcer", "Esophageal carcinoma"],
        answer: "Mallory-Weiss syndrome",
        explanation: "",
        image: "images/Screenshot (623).png"
    },
    
    {
        question: "A young male patient collapses while playing basketball. He has no prior history of heart disease but a positive family history of similar events. ECG shows ventricular fibrillation. What is the most probable diagnosis?",
        options: ["Coronary artery disease", "Hypertrophic obstructive cardiomyopathy (HOCM)", "Brugada syndrome", "Long QT syndrome"],
        answer: "Hypertrophic obstructive cardiomyopathy (HOCM)",
        explanation: "",
        image: "images/Screenshot (625).png"
    },
    
    {
        question: "A female patient presents with mucosal bleeding, lower limb bruises, and gingival bleeding when brushing her teeth. Her platelet count is 19,000/μL, with normal hemoglobin, white blood cell count, and bone marrow aspiration. What is the most appropriate initial treatment?",
        options: ["Oral prednisolone", "Chemotherapy", "Intravenous immunoglobulin (IVIG)", "Platelet transfusion"],
        answer: "Oral prednisolone",
        explanation: "",
        image: "images/Screenshot (626).png"
    },
    
    {
        question: "A patient presents with hemoptysis, hematuria, and proteinuria. Which of the following investigations is least useful in this clinical scenario?",
        options: ["Anti-glomerular basement membrane (anti-GBM) antibody", "Cytoplasmic antineutrophil cytoplasmic antibody (C-ANCA)", "Antinuclear antibody (ANA)", "Erythrocyte sedimentation rate (ESR)", "Kidney biopsy"],
        answer: "Erythrocyte sedimentation rate (ESR)",
        explanation: "",
        image: "images/Screenshot (627).png"
    },
    
    {
        question: "Which of the following is not a cause of metabolic acidosis?",
        options: ["Pancreatic fistula", "Salicylic acid overdose", "Gastric outlet obstruction", "Renal failure"],
        answer: "Gastric outlet obstruction",
        explanation: "",
        image: "images/Screenshot (628).png"
    },
    
    {
        question: "A patient with a history of rheumatic heart disease presents with signs of infective endocarditis following a dental procedure. What is the most probable causative organism?",
        options: ["Streptococcus viridans", "Staphylococcus aureus", "Escherichia coli", "Enterococcus faecalis"],
        answer: "Streptococcus viridans",
        explanation: "",
        image: "images/Screenshot (629).png"
    },
    
    {
        question: "Regarding arthritis in acute rheumatic fever, which of the following statements is true?",
        options: ["Only affects the small joints", "Transient, resolves within less than a month", "More severe in children than adults", "Presents as monoarthritis"],
        answer: "Transient, resolves within less than a month",
        explanation: "",
        image: "images/Screenshot (630).png"
    },
    
    {
        question: "A 12-year-old male patient with low hemoglobin, normal mean corpuscular volume (MCV), signs of hemolytic jaundice (indirect hyperbilirubinemia), and a high reticulocyte count (7%) develops symptoms after taking co-trimoxazole. What is the most probable diagnosis?",
        options: ["Autoimmune Hemolytic Anemia", "Hereditary Spherocytosis", "Glucose-6-Phosphate Dehydrogenase (G6PD) Deficiency", "Sickle Cell Anemia"],
        answer: "Glucose-6-Phosphate Dehydrogenase (G6PD) Deficiency",
        explanation: "",
        image: "images/Screenshot (631).png"
    },
    
    {
        question: "Which of the following is true regarding hypokalemia?",
        options: ["Prominent U wave", "Peaked T wave", "Wide QRS complex", "Short QT interval"],
        answer: "Prominent U wave",
        explanation: "",
        image: "images/Screenshot (632).png"
    },
    
    {
        question: "A 16-year-old patient experiences recurrent palpitations and presents with a heart rate of 230 bpm, suggestive of ventricular tachycardia (VT). Which of the following is not used in the management of VT?",
        options: ["Adenosine", "Electrical cardioversion", "Spironolactone", "Verapamil","Ice on face"],
        answer: "Spironolactone",
        explanation: "",
        image: "images/Screenshot (633).png"
    },
    
    {
        question: "Which of the following is not a typical symptom of hypercalcemia?",
        options: ["Bone pain", "Diarrhea", "Vomiting", "Abdominal cramps","Psychological problems"],
        answer: "Diarrhea",
        explanation: "",
        image: "images/Screenshot (634).png"
    },
    
    {
        question: "Which of the following is not a vitamin K-dependent coagulation factor?",
        options: ["Factor X", "Factor IX", "Factor VII", "Factor II","Factor IV"],
        answer: "Factor IV",
        explanation: "",
        image: "images/Screenshot (635).png"
    },
    
    {
        question: "Preterm is defined as less than how many weeks of gestation?",
        options: ["28 weeks", "38 weeks", "34 weeks", "37 weeks"],
        answer: "37 weeks",
        explanation: "",
        image: "images/Screenshot (636).png"
    },
    
    {
        question: "A patient presents with ankle swelling. Which of the following findings is not typically associated with gout?",
        options: ["Involvement of a single joint", "Most commonly affects the first metatarsophalangeal joint", "Swelling extends beyond the joint area", "Association with renal stones", "Female patient"],
        answer: "Female patient",
        explanation: "",
        image: "images/Screenshot (637).png"
    },
    
    {
        question: "Heparin is monitored by which of the following tests?",
        options: ["Prothrombin Time (PT)", "Partial Thromboplastin Time (PTT)", "Bleeding Time", "Activated Clotting Time (ACT)"],
        answer: "Partial Thromboplastin Time (PTT)",
        explanation: "",
        image: "images/Screenshot (638).png"
    },
    
    {
        question: "Regarding Hemophilia A, all of the following are true except:",
        options: ["X-linked recessive inheritance", "Deficiency of Factor VIII", "Abnormal Factor IX", "Prolonged activated partial thromboplastin time (aPTT)"],
        answer: "Abnormal Factor IX",
        explanation: "",
        image: "images/Screenshot (639).png"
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