// Constants for HTML elements 
const QUIZ_ID = 'quiz_2019_2nd';
const quizData = [
    {
        question: "The most common complication of high levels of vitamin B12 and folic acid is:",
        options: ["Diarrhea", "Hypokalemia", "Hyperkalemia", "Seizure"],
        answer: "Hypokalemia",
        explanation: "",
        image: "images/Screenshot (305).png"
    },
    
    {
        question: "All of the following are used in the treatment of hyperkalemia EXCEPT:",
        options: ["Kayexalate", "HCO₃ (Sodium Bicarbonate)", "Calcium Gluconate", "β₂ Agonist (e.g., Albuterol)", "Magnesium Sulfate"],
        answer: "Magnesium Sulfate",
        explanation: "https://jpst.it/4bDg7",
        image: "images/Screenshot (306).png"
    },
    
    {
        question: "A 35-year-old male presents with acute flank pain radiating to the groin, nausea, and hematuria. He has no fever or signs of infection. Renal colic due to a suspected ureteric stone is the likely diagnosis. What is the next best step in management?",
        options: ["Immediate lithotripsy", "Plain abdominal X-ray", "IV fluids", "IV fluids + Lasix"],
        answer: "IV fluids",
        explanation: "",
        image: "images/Untitled Project (17).jpg"
    },
    
    {
        question: "A newborn presents with recurrent seizures shortly after birth. The baby has no history of fever, infection, or metabolic abnormalities. What is the drug of choice for neonatal seizures?",
        options: ["Levetiracetam", "Phenobarbital", "Phenytoin", "Valproic acid"],
        answer: "Phenobarbital",
        explanation: "",
        image: "images/Screenshot (312).png"
    },
    
    {
        question: "A 1-year-old child is expected to achieve several developmental milestones. Which of the following is NOT typically achieved at this age?",
        options: [" Say Mama and Baba", "Play simple games", "Grasp objects", "Wash hands", "Stand without support"],
        answer: "Wash hands",
        explanation: "",
        image: "images/Screenshot (313).png"
    },
    
    {
        question: "What is the most common site of breast cancer?",
        options: ["Lower inner quadrant", "Lower outer quadrant", "Upper inner quadrant", "Upper outer quadrant"],
        answer: "Upper outer quadrant",
        explanation: "",
        image: "images/Screenshot (315).png"
    },
    
    {
        question: "What is the most common presentation of breast cancer?",
        options: ["Breast lump", "Nipple discharge", "Skin dimpling", "Breast pain"],
        answer: "Breast lump",
        explanation: "Invasive ductal carcinoma, also known as infiltrating ductal carcinoma or IDC, is the most common form of breast cancer, accounting for 80% of all breast cancer diagnoses.",
        image: "images/Screenshot (316).png"
    },
    
    {
        question: "A patient presents with fever, right upper quadrant (RUQ) pain, and jaundice. What is the most likely diagnosis?",
        options: ["Acute cholangitis", "Acute cholecystitis", "Hepatitis", "Pancreatitis"],
        answer: "Acute cholangitis",
        explanation: "",
        image: "images/Screenshot (317).png"
    },
    
    {
        question: "A patient with ulcerative colitis (UC) presents with jaundice. What is the most likely diagnosis?",
        options: ["Autoimmune hepatitis", "Hepatic steatosis", "Primary sclerosing cholangitis (PSC)", "Viral hepatitis"],
        answer: "Primary sclerosing cholangitis (PSC)",
        explanation: "Key Facts About Primary Sclerosing Cholangitis (PSC): High ALP, GGT, mildly elevated AST/ALT, and bilirubin. MRCP (gold standard) for diagnosis as it shows beaded bile ducts due to strictures and dilation. Treatment: No cure; ursodeoxycholic acid, endoscopic dilation, or liver transplant in advanced cases.",
        image: "images/Screenshot (318).png"
    },
    
    {
        question: "A child presents with sudden onset of dyspnea and cyanosis. What is the most likely diagnosis?",
        options: ["Asthma attack", "Foreign body aspiration", "Pneumonia", "Bronchiolitis"],
        answer: "Foreign body aspiration",
        explanation: "",
        image: "images/Screenshot (320).png"
    },
    
    {
        question: "A child presents with unilateral nasal discharge. What is the most likely cause?",
        options: ["Sinusitis", "Foreign body", "Allergic rhinitis", "Nasal polyp"],
        answer: "Foreign body",
        explanation: "",
        image: "images/Screenshot (321).png"
    },
    
    {
        question: "Which of the following drugs is contraindicated in pregnancy?",
        options: ["Metformin", "Labetalol", "Lisinopril", "Folic acid"],
        answer: "Lisinopril",
        explanation: "",
        image: "images/Screenshot (322).png"
    },
    
    {
        question: "A patient presents with sudden onset shortness of breath and sinus tachycardia. What is the next step in management?",
        options: ["Thrombolytic therapy", "D-Dimer", "CT scan", "CT Pulmonary Angiogram (CTPA)"],
        answer: "CT Pulmonary Angiogram (CTPA)",
        explanation: "if the patient is unstable (e.g., hypotensive, hypoxic), then thrombolytics might be considered, but the question doesn't mention instability. It just says sudden onset SOB and tachycardia. So the next step would be to confirm the diagnosis. In the absence of more information, the best answer is D, CTPA, because it's the gold standard for diagnosing PE.",
        image: "images/Screenshot (323).png"
    },
    
    {
        question: "A patient presents with frothy, yellow vaginal discharge. What is the most likely diagnosis?",
        options: ["Trichomonas vaginalis", "Bacterial vaginosis", "Candidiasis", "Chlamydia infection"],
        answer: "Trichomonas vaginalis",
        explanation: "",
        image: "images/Screenshot (324).png"
    },
    
    {
        question: "What is the most common site of endometriosis?",
        options: ["Fallopian tubes", "Ovaries", "Uterine myometrium", "Rectovaginal septum"],
        answer: "Ovaries",
        explanation: "",
        image: "images/Screenshot (325).png"
    },
    
  {
        question: "What is the most common site of ectopic pregnancy?",
        options: ["Ovary", "Cervix", "Ampulla of the fallopian tube", "Isthmus of the fallopian tube"],
        answer: "Ampulla of the fallopian tube",
        explanation: "",
        image: "images/Screenshot (327).png"
    },
    
    {
        question: "A 13-year-old child was given penicillin and developed anaphylactic shock. What is the best immediate management?",
        options: ["Epinephrine", "IV antihistamines", "IV fluids", "Corticosteroids"],
        answer: "Epinephrine",
        explanation: "",
        image: "images/Screenshot (328).png"
    },
    
    {
        question: "An elderly patient with a history of congestive heart failure (CHF) underwent surgery. During anesthesia, the blood pressure dropped. What is the most likely cause?",
        options: ["Hypovolemic shock", "Cardiogenic shock", "Septic shock", "Neurogenic shock"],
        answer: "Cardiogenic shock",
        explanation: "",
        image: "images/Screenshot (329).png"
    },
    
    {
        question: "What is the first-line treatment for an acute (1°) attack of gout?",
        options: ["NSAIDs", "Methotrexate", "Allopurinol", "Cyclophosphamide"],
        answer: "NSAIDs",
        explanation: "",
        image: "images/Screenshot (330).png"
    },
    
    {
        question: "What is the most common cause of bleeding in a term pregnancy?",
        options: ["Placenta previa", "Uterine rupture", "Cancer", "Abruption placenta"],
        answer: "Abruption placenta",
        explanation: "",
        image: "images/Screenshot (331).png"
    },
    
    {
        question: "A pregnant lady started to have vaginal bleeding that is fetal in origin. What is the most likely diagnosis?",
        options: ["Uterine rupture", "Vasa previa", "Placenta previa", "Abruption placenta"],
        answer: "Vasa previa",
        explanation: "",
        image: "images/Screenshot (332).png"
    },
    
    {
        question: "What is the most common sexually transmitted disease (STD)?",
        options: ["Chlamydia", "Gonorrhea", "HIV", "Syphilis"],
        answer: "Chlamydia",
        explanation: "",
        image: "images/Screenshot (334).png"
    },
    
    {
        question: "Anti-topoisomerase antibody is most commonly seen in which of the following conditions?",
        options: ["Systemic lupus erythematosus", "Rheumatoid arthritis", "Diffuse systemic scleroderma", "Sjögren’s syndrome"],
        answer: "Diffuse systemic scleroderma",
        explanation: "",
        image: "images/Screenshot (335).png"
    },
    
    {
        question: "What is the most common presentation of Meckel’s diverticulum?",
        options: ["Rectal bleeding", "Intestinal obstruction", "Perforation", "Abdominal pain"],
        answer: "Rectal bleeding",
        explanation: "",
        image: "images/Screenshot (336).png"
    },
    
    {
        question: "What is the initial treatment for tension pneumothorax?",
        options: ["Chest tube insertion", "Oxygen therapy", "Needle decompression", "Endotracheal intubation"],
        answer: "Needle decompression",
        explanation: "",
        image: "images/Screenshot (337).png"
    },
    
    {
        question: "What is the most common complication of a femoral neck fracture?",
        options: ["Deep vein thrombosis (DVT)", "Avascular necrosis", "Nonunion", "Osteoarthritis"],
        answer: "Avascular necrosis",
        explanation: "",
        image: "images/Screenshot (338).png"
    },
    
    {
        question: "A patient had blunt chest trauma and now complains of dyspnea. On examination, there are no breath sounds on one side and hyperresonance on percussion. What is the most likely diagnosis?",
        options: ["Cardiac tamponade", "Spontaneous pneumothorax", "Tension pneumothorax", "Rib fracture"],
        answer: "Tension pneumothorax",
        explanation: "",
        image: "images/Screenshot (339).png"
    },
    
    {
        question: "A patient had a road traffic accident (RTA) and presents with a femur fracture and low blood pressure. What is the most likely type of shock?",
        options: ["Cardiogenic shock", "Hypovolemic shock", "Septic shock", "Neurogenic shock"],
        answer: "Hypovolemic shock",
        explanation: "",
        image: "images/Screenshot (340).png"
    },
    
    {
        question: "What is the most common immune reaction following a blood transfusion?",
        options: ["Febrile non-hemolytic reaction", "Acute hemolytic reaction", "Anaphylactic reaction", "Hypoglycemia"],
        answer: "Febrile non-hemolytic reaction",
        explanation: "",
        image: "images/Screenshot (341).png"
    },
    
    {
        question: "All of the following can be present in gestational diabetes mellitus (GDM) except:",
        options: ["Hypoglycemia", "Respiratory Distress Syndrome (RDS)", "Macrosomia", "Small Baby (Intrauterine Growth Restriction - IUGR)"],
        answer: "Small Baby (Intrauterine Growth Restriction - IUGR)",
        explanation: "",
        image: "images/Screenshot (342).png"
    },
    
    {
        question: "Uncontrolled diabetes mellitus (DM) in pregnancy will lead to all of the following EXCEPT:",
        options: ["Hyperglycemia", "Macrosomia", "Neonatal Respiratory Distress Syndrome (RDS)", "Hypoglycemia"],
        answer: "Hyperglycemia",
        explanation: "",
        image: "images/Screenshot (343).png"
    },
    
    {
        question: "All are signs of moderate dehydration EXCEPT:",
        options: ["Hypotension", "Loss of skin turgor", "Depressed fontanelle", "Decreased urine output", "Sunken eyes"],
        answer: "Hypotension",
        explanation: "",
        image: "images/Screenshot (344).png"
    },
    
    {
        question: "What is the most common cause of painful rectal bleeding?",
        options: ["Foreign body", "Internal hemorrhoids", "External hemorrhoids", "Anal fissure"],
        answer: "Anal fissure",
        explanation: "",
        image: "images/Screenshot (345).png"
    },
    
    {
        question: "All of the following lab results are seen in Disseminated Intravascular Coagulation (DIC) EXCEPT:",
        options: ["Increased PT & PTT", "Increased D-dimer", "Increased fibrinogen", "Decreased platelets"],
        answer: "Increased fibrinogen",
        explanation: "",
        image: "images/Screenshot (346).png"
    },
    
    {
        question: "What is the most common presentation of Urinary Tract Infection (UTI)?",
        options: ["Painful urination (Dysuria)", "Hematuria", "Urinary retention", "Flank pain"],
        answer: "Painful urination (Dysuria)",
        explanation: "",
        image: "images/Screenshot (347).png"
    },
    
    {
        question: "What is the most dangerous sign in Urinary Tract Infection (UTI)?",
        options: ["Dysuria", "Pneumaturia", "Frequency", "Hematuria"],
        answer: "Pneumaturia",
        explanation: "",
        image: "images/Screenshot (348).png"
    },
    
    {
        question: "All are true about testicular torsion except:",
        options: ["Sudden onset of severe scrotal pain", "Absent cremasteric reflex", "Pain is relieved by elevation of testicle", "High-riding testicle"],
        answer: "Pain is relieved by elevation of testicle",
        explanation: "",
        image: "images/Screenshot (350).png"
    },
    
    {
        question: "What is the most common pathogen that causes UTI in pregnancy?",
        options: ["Staphylococcus saprophyticus", "Klebsiella pneumoniae", "Proteus mirabilis", "Escherichia coli (E. coli)"],
        answer: "Escherichia coli (E. coli)",
        explanation: "",
        image: "images/Screenshot (351).png"
    },
    
    {
        question: "An elderly female presents with shoulder pain, ESR 70, negative RF, and negative anti-CCP. What is the best treatment?",
        options: ["Prednisolone", "NSAIDs", "Methotrexate", "Aspirin"],
        answer: "Prednisolone",
        explanation: "",
        image: "images/Screenshot (352).png"
    },
    
    {
        question: "A child with a respiratory tract infection develops proteinuria 16 hours after symptom onset. What is the most likely diagnosis?",
        options: ["Minimal Change Disease", "IgA Nephropathy", "Alport Syndrome", "Post-Streptococcal Glomerulonephritis (PSGN)"],
        answer: "IgA Nephropathy",
        explanation: "",
        image: "images/Screenshot (353).png"
    },
    
    {
        question: "All of the following are causes of a maculopapular rash, except:",
        options: ["Measles", "Drug reaction", "Scarlet fever", "Rheumatic fever"],
        answer: "Rheumatic fever",
        explanation: "",
        image: "images/Screenshot (355).png"
    },
    
    {
        question: "All of the following are causes of stridor, except:",
        options: ["Laryngomalacia", "GERD", "Vocal cord stenosis", "Asthma"],
        answer: "Asthma",
        explanation: "",
        image: "images/Screenshot (356).png"
    },
    
    {
        question: "All are true regarding daily requirements in a 1-year-old baby except:",
        options: ["100 Kcal", "Iron 1-2 mg", "300 cc/kg water", "200 mg calcium"],
        answer: "300 cc/kg water",
        explanation: "",
        image: "images/Screenshot (357).png"
    },
    
    {
        question: "A patient presents with an irregular ECG and an absent P wave. The best management is:",
        options: ["Aspirin", "Start warfarin", "Give LMWH", "Cardioversion"],
        answer: "Give LMWH",
        explanation: "",
        image: "images/Screenshot (358).png"
    },
    
    {
        question: "One of the following is an example of a clean-contaminated wound:",
        options: ["Surgical incision in the bowel", "Penetrating trauma", "Surgical incision in the skin", "Infected appendectomy wound"],
        answer: "Surgical incision in the bowel",
        explanation: "",
        image: "images/Screenshot (359).png"
    },
    
    {
        question: "All are associated with Idiopathic Thrombocytopenic Purpura (ITP) except:",
        options: ["Low platelet count", "Splenomegaly", "Increased megakaryocytes in bone marrow", "Mucocutaneous bleeding"],
        answer: "Splenomegaly",
        explanation: "",
        image: "images/Screenshot (360).png"
    },
    
    {
        question: "A patient presents with the triad of fever, headache, and vomiting. What is the most likely diagnosis?",
        options: ["Encephalitis", "Brain abscess", "Meningitis", "Subarachnoid hemorrhage (SAH)"],
        answer: "Meningitis",
        explanation: "Given the triad of fever, headache, and vomiting, the most likely diagnosis is Meningitis.",
        image: "images/Screenshot (361).png"
    },
    
    {
        question: "All of the following statements about cardiac tamponade are true except:",
        options: ["Beck’s triad includes hypotension, muffled heart sounds, and distended neck veins", "Pulsus paradoxus is a characteristic finding", "Left ventricular function is preserved", "It primarily affects diastolic filling of the heart"],
        answer: "Left ventricular function is preserved",
        explanation: "",
        image: "images/Screenshot (362).png"
    },
    
    {
        question: "A 25-year-old male presents with right lower quadrant pain, nausea, and fever for the past 12 hours. On examination, he has tenderness at McBurney’s point, rebound tenderness, and guarding. lab results show leukocytosis. What is the most appropriate next step in management?",
        options: ["Abdominal ultrasound", "IV antibiotics and observation", "Immediate laparoscopic appendectomy", "CT abdomen with contrast"],
        answer: "Immediate laparoscopic appendectomy",
        explanation: "In the context of strong clinical signs and supportive laboratory findings, a definitive diagnosis of acute appendicitis can be made without further imaging. Prompt surgical intervention is recommended to prevent delay and complications like perforation or abscess formation.",
        image: "images/Screenshot (363).png"
    },
    
    {
        question: "Which vaccine should be given frequently after splenectomy?",
        options: ["Influenza vaccine", "Pneumococcal vaccine", "Hepatitis B vaccine", "Rotavirus vaccine"],
        answer: "Pneumococcal vaccine",
        explanation: "",
        image: "images/Screenshot (364).png"
    },
    
    {
        question: "All of the following are contraindications for NG tube placement except:",
        options: ["Suspected esophageal perforation", "Foreign body", "History of esophageal varices", "Stricture due to benign or malignant lesion"],
        answer: "Foreign body",
        explanation: "",
        image: "images/Screenshot (365).png"
    },
    
     {
        question: "Definition of the Perinatal Period is:",
        options: ["From 20 weeks of gestation to 7 days after birth", "From 22 weeks of gestation to 7 days after birth", "From 24 weeks of gestation to 28 days after birth", "From 22 weeks of gestation to 28 days after birth"],
        answer: "From 22 weeks of gestation to 28 days after birth",
        explanation: "as per WHO and medical definitions, the perinatal period begins at 22 weeks of gestation and ends at 28 days post-birth.",
        image: ""
    },
    
     {
        question: "What is the first sign of puberty in females?",
        options: ["Pubarche (appearance of pubic hair)", "Menarche (first menstrual period)", "Thelarche (breast budding)", "Growth spurt"],
        answer: "Thelarche (breast budding)",
        explanation: "",
        image: "images/Screenshot (366).png"
    },
    
     {
        question: "What is the treatment of choice for Budd-Chiari syndrome?",
        options: ["Anticoagulation", "Thrombolytics", "Liver transplant", "TIPS (Transjugular Intrahepatic Portosystemic Shunt)"],
        answer: "Anticoagulation",
        explanation: "The treatment of Budd-Chiari syndrome is focused on alleviating the obstruction, preventing the progression of the clot, limiting progressive liver injury, and preventing or managing complications. Anticoagulants are the mainstay of treatment. (National Institutes of Health (NIH))",
        image: "images/Screenshot (368).png"
    },
    
     {
        question: "All of the following hormones are increased during surgery except:",
        options: ["Cortisol", "Epinephrine", "Insulin", "Glucagon"],
        answer: "Insulin",
        explanation: "",
        image: "images/Screenshot (369).png"
    },
    
     {
        question: "One of the following is NOT associated with vomiting and abdominal pain:",
        options: ["Acute appendicitis", "Intestinal obstruction", "Acute gastroenteritis", "Anal fissure"],
        answer: "Anal fissure",
        explanation: "",
        image: "images/Screenshot (370).png"
    },
    
     {
        question: "A patient presents with obstipation (severe constipation) and abdominal distension with no history of surgery. The most likely diagnosis is:",
        options: ["Irritable bowel syndrome (IBS)", "Left colon cancer", "Diverticulosis", "Celiac disease"],
        answer: "Left colon cancer",
        explanation: "",
        image: "images/Screenshot (371).png"
    },
    
     {
        question: "Menopause is defined as:",
        options: ["Cessation of menstruation for 6 months", "Amenorrhea for 12 months", "Decline in estrogen levels with irregular cycles", "Last menstrual period before age 50"],
        answer: "Amenorrhea for 12 months",
        explanation: "",
        image: "images/Screenshot (372).png"
    },
    
     {
        question: "The last sign of physical development in females is:",
        options: ["Thelarche (Breast budding)", "Growth spurt", "Pubarche (Pubic hair development)", "Menarche"],
        answer: "Menarche",
        explanation: "",
        image: "images/Screenshot (373).png"
    },
    
     {
        question: "Primigravida is:",
        options: ["A woman who has been pregnant more than once", "A woman who is pregnant for the first time", "A woman who has given birth before", "A woman who has never been pregnant"],
        answer: "A woman who is pregnant for the first time",
        explanation: "",
        image: ""
    },
    
     {
        question: "Which of the following is NOT associated with bleeding during circumcision?",
        options: ["Hemophilia", "von Willebrand disease", "Factor XIII deficiency", "Thalassemia"],
        answer: "Thalassemia",
        explanation: "",
        image: "images/Screenshot (374).png"
    },
    
     {
        question: "Which drug is used in acute gouty arthritis?",
        options: ["Allopurinol", "Probenecid", "Febuxostat", "NSAIDs"],
        answer: "NSAIDs",
        explanation: "",
        image: "images/Screenshot (375).png"
    },
    
     {
        question: "All of the following are signs of heart failure in children except:",
        options: ["Lower limb edem", "Hepatomegaly", "Tachypnea", "Feeding difficulties"],
        answer: "Lower limb edem",
        explanation: "",
        image: "images/Screenshot (376).png"
    },
    
     {
        question: "ST elevation on V3-V4 on ECG indicates occlusion of which artery?",
        options: ["Right Coronary Artery (RCA)", "Left Circumflex Artery (LCX)", "Left Anterior Descending Artery (LAD)", "Posterior Descending Artery (PDA)"],
        answer: "Left Anterior Descending Artery (LAD)",
        explanation: "",
        image: "images/Screenshot (377).png"
    },
    
     {
        question: "All of the following drugs improve survival and decrease mortality in heart failure except:",
        options: ["Beta-blockers", "ACE inhibitors", "Aldosterone antagonists", "Furosemide (Lasix)"],
        answer: "Furosemide (Lasix)",
        explanation: "",
        image: "images/Screenshot (378).png"
    },
    
     {
        question: "Patient comes with hypotension, vein congestion, and Muffled breath sound, first thing to do is:",
        options: ["IV fluids", "Needle decompression", "Pericardiocentesis", "CT scan"],
        answer: "Needle decompression",
        explanation: "",
        image: "images/Screenshot (379).png"
    },
    
     {
        question: "A patient with a history of a road traffic accident (RTA) presents with decreased tactile fremitus, decreased lung sounds, and dullness on percussion. What is the most likely diagnosis?",
        options: ["Pneumothorax", "Hemothorax", "Pulmonary contusion", "Tension pneumothorax"],
        answer: "Hemothorax",
        explanation: "",
        image: "images/Screenshot (380).png"
    },
    
     {
        question: "Conn’s syndrome is NOT associated with:",
        options: ["Hyperkalemia", "Hypertension", "Metabolic alkalosis", "Hypokalemia"],
        answer: "Hyperkalemia",
        explanation: "",
        image: "images/Screenshot (381).png"
    },
    
     {
        question: "The most common cause of hypertension with hypokalemia is:",
        options: ["Pheochromocytoma", "Cushing’s syndrome", "Primary hyperaldosteronism (Conn’s syndrome)", "Renal artery stenosis"],
        answer: "Primary hyperaldosteronism (Conn’s syndrome)",
        explanation: "",
        image: "images/Screenshot (382).png"
    },
    
     {
        question: "One of the following is Not associated with hypercalcemia:",
        options: ["Carpopedal spasm", "Abdominal pain", "Renal stones", "Constipation"],
        answer: "Carpopedal spasm",
        explanation: "",
        image: "images/Screenshot (383).png"
    },
    
     {
        question: "Rapid treatment of hypernatremia will lead to:",
        options: ["Dehydration", "Central pontine myelinolysis", "Cerebral edema", "Metabolic alkalosis"],
        answer: "Cerebral edema",
        explanation: "Hypernatremia should be corrected slowly (≤10-12 mEq/L per day) to avoid cerebral edema.",
        image: "images/Screenshot (384).png"
    },
    
     {
        question: "Nature of pain in GERD is:",
        options: ["Sharp, stabbing pain", "heartburn", "Colicky pain", "Pleuritic pain"],
        answer: "heartburn",
        explanation: "",
        image: "images/Screenshot (385).png"
    },
    
     {
        question: "All are true in GERD except:",
        options: ["Worse with lying down", "Worse with standing", "Radiates to neck", "Radiates to arm"],
        answer: "Worse with standing",
        explanation: "",
        image: "images/Screenshot (386).png"
    },
    
     {
        question: "The normal vaginal epithelium is:",
        options: ["Keratinized stratified squamous epithelium", "Simple cuboidal epithelium", "Non-keratinized stratified squamous epithelium", "Columnar epithelium"],
        answer: "Non-keratinized stratified squamous epithelium",
        explanation: "",
        image: "images/Screenshot (387).png"
    },
    
     {
        question: "Which of the following is NOT normal flora of the vagina?",
        options: ["Lactobacillus", "Treponema", "Group B Streptococcus (GBS)", "Candida albicans"],
        answer: "Treponema",
        explanation: "",
        image: "images/Screenshot (388).png"
    },
    
     {
        question: "All of the following are live attenuated vaccines, EXCEPT:",
        options: ["MMR (Measles, Mumps, Rubella)", "Varicella", "Oral Polio Vaccine (OPV)", "DTP (Diphtheria, Tetanus, Pertussis)"],
        answer: "DTP (Diphtheria, Tetanus, Pertussis)",
        explanation: "",
        image: "images/Screenshot (389).png"
    },
    
     {
        question: "What is the most common cause of osteomyelitis?",
        options: ["Streptococcus pyogenes", "Pseudomonas aeruginosa", "Staphylococcus aureus", "Escherichia coli"],
        answer: "Staphylococcus aureus",
        explanation: "",
        image: "images/Screenshot (390).png"
    },
    
     {
        question: "What is the most common cause of cellulitis?",
        options: ["Staphylococcus aureus", "Pseudomonas aeruginosa", "Beta-hemolytic Streptococcus", "Escherichia coli"],
        answer: "Beta-hemolytic Streptococcus",
        explanation: "",
        image: "images/Screenshot (391).png"
    },
    
     {
        question: "Which of the following is NOT an indicator of a bad prognosis in upper GI bleeding?",
        options: ["Hemodynamic instability (hypotension, tachycardia)", "Recurrent bleeding after initial stabilization", "BP 140/60 on presentation", "Presence of comorbid conditions (e.g., liver cirrhosis, renal failure)"],
        answer: "BP 140/60 on presentation",
        explanation: "",
        image: "images/Screenshot (392).png"
    },
    
     {
        question: "Which of the following is associated with worse prognosis in papillary thyroid cancer?",
        options: ["Young age (<40 years)", "Small tumor size (<2 cm)", "Lymph node metastasis (LN mets)", "Female gender"],
        answer: "Lymph node metastasis (LN mets)",
        explanation: "",
        image: "images/Screenshot (393).png"
    },
    
     {
        question: "Patient with acromegaly and bilateral temporal hemianopia, what is the first-line treatment?",
        options: ["Octreotide", "Radiation therapy", "Cabergoline", "Transsphenoidal surgery"],
        answer: "Transsphenoidal surgery",
        explanation: "temporal hemianopia is the loss of vision on the outer half of both eyes which is commonly caused by a tumor or lesion impinging on the optic chiasm",
        image: "images/Screenshot (394).png"
    },
    
     {
        question: "Which test is used to follow up the response to methimazole treatment?",
        options: ["TSH", "T3", "T4", "Thyroid antibodies"],
        answer: "TSH",
        explanation: "",
        image: "images/Screenshot (395).png"
    },
    
     {
        question: "What is the normal amount of blood loss during a vaginal delivery?",
        options: ["500 cc", "1000 cc", "250 cc", "1500 cc"],
        answer: "500 cc",
        explanation: "The normal blood loss in a vaginal delivery is ≤500 mL (cc). Blood loss beyond this is considered postpartum hemorrhage (PPH).",
        image: ""
    },
    
     {
        question: "Proteinuria is NOT seen in which of the following conditions?",
        options: ["Nephrotic syndrome", "Urinary tract infection (UTI)", "Preeclampsia", "Chronic kidney disease (CKD)"],
        answer: "Urinary tract infection (UTI)",
        explanation: "",
        image: "images/Screenshot (396).png"
    },
    
     {
        question: "Which of the following is NOT typically present in chronic kidney disease (CKD)?",
        options: ["Low T4 and low cholesterol", "High urea", "High creatinine", "Low calcium"],
        answer: "Low T4 and low cholesterol",
        explanation: "",
        image: "images/Screenshot (398).png"
    },
    
     {
        question: "One of the following doesn’t cause macrocytic anemia:",
        options: ["Vitamin B12 deficiency", "Folate deficiency", "Alcoholism", "End-stage renal failure"],
        answer: "End-stage renal failure",
        explanation: "",
        image: "images/Screenshot (400).png"
    },
    
     {
        question: "Prophylactic antibiotic is given in which surgery?",
        options: ["Appendectomy with suppurative appendix", "Inguinal hernia repair (no strangulation)", "Lipoma excision", "Breast lumpectomy"],
        answer: "Appendectomy with suppurative appendix",
        explanation: "",
        image: "images/Screenshot (401).png"
    },
    
     {
        question: "A 50-year-old female presents with a small breast mass (3×2 cm), asymptomatic for 2 months. What is the most likely diagnosis?",
        options: ["Fibroadenoma", "Mastitis", "Breast cancer", "Breast cyst"],
        answer: "Breast cancer",
        explanation: "",
        image: "images/Screenshot (402).png"
    },
    
     {
        question: "A 7×10 cm mass is discovered in the lateral abdomen, asymptomatic. What is the best next step?",
        options: ["Observation", "Biopsy", "Excision", "Imaging follow-up"],
        answer: "Excision",
        explanation: "",
        image: "images/Screenshot (403).png"
    },
    
     {
        question: "The celiac trunk provides blood supply to all of the following except:",
        options: ["Stomach", "Jejunum", "Liver", "Spleen"],
        answer: "Jejunum",
        explanation: "",
        image: "images/Screenshot (404).png"
    },
    
     {
        question: "One of the following is NOT a normal infant developmental milestone:",
        options: ["Social smile at 2 months", "Sitting without support at 6-8 months", "Pincer grasp at 9-12 months", "Doubling birth weight in 5-8 months"],
        answer: "Doubling birth weight in 5-8 months",
        explanation: "",
        image: "images/Screenshot (405).png"
    },
    
     {
        question: "Disseminated Intravascular Coagulation (DIC) is NOT associated with:",
        options: ["Prolonged PT and aPTT", "Thrombocytopenia", "Elevated D-dimer", "Low D-dimer"],
        answer: "Low D-dimer",
        explanation: "",
        image: "images/Screenshot (406).png"
    },
    
     {
        question: "What is the first sign of mild dehydration?",
        options: ["Hypotension", "Thirst", "Sunken eyes", "Decreased urine output"],
        answer: "Thirst",
        explanation: "",
        image: "images/Screenshot (408).png"
    },
    
     {
        question: "Which of the following doesn’t cause nephrogenic diabetes insipidus?",
        options: ["Lithium", "Thiazide diuretics", "Hypercalcemia", "Hypokalemia"],
        answer: "Thiazide diuretics",
        explanation: "",
        image: "images/Screenshot (409).png"
    },
    
     {
        question: "Which of the following is not a cause of disseminated intravascular coagulation (DIC)?",
        options: ["Sepsis", "Trauma", "Threatened miscarriage", "Malignancy"],
        answer: "Threatened miscarriage",
        explanation: "",
        image: "images/Screenshot (410).png"
    },
    
     {
        question: "One of the following is false:",
        options: ["The cervix is closed in inevitable miscarriage", "The cervix is open in inevitable miscarriage", "The fetus is still present in inevitable miscarriage", "Bleeding occurs in inevitable miscarriage"],
        answer: "The cervix is closed in inevitable miscarriage",
        explanation: "",
        image: "images/Screenshot (411).png"
    },
    
     {
        question: "What does a CURB-65 score of 4 indicate in a patient with pneumonia?",
        options: ["Mild severity, outpatient management", "Moderate severity, consider hospitalization", "Severe pneumonia, requires hospitalization", "High mortality risk, consider ICU admission"],
        answer: "High mortality risk, consider ICU admission",
        explanation: "images/Screenshot (412).png",
        image: ""
    },
    
     {
        question: "A 29-year-old patient on insulin with uncontrolled glycemic levels develops vomiting and abdominal pain. What is the most likely cause?",
        options: ["Diabetic ketoacidosis (DKA)", "Acute pancreatitis", "Gastroenteritis", "Gastroparesis"],
        answer: "Diabetic ketoacidosis (DKA)",
        explanation: "",
        image: "images/Screenshot (413).png"
    },
    
     {
        question: "A 40-year-old female presents with epigastric pain, clay-colored stool, and dark urine. What is the most common cause?",
        options: ["Acute gastritis", "Peptic ulcer disease", "Common bile duct (CBD) obstruction", "Gastroesophageal reflux disease (GERD)"],
        answer: "Common bile duct (CBD) obstruction",
        explanation: "",
        image: "images/Screenshot (414).png"
    },
    
     {
        question: "Which of the following is not an acyanotic heart disease?",
        options: ["Atrial septal defect (ASD)", "Ventricular septal defect (VSD)", "Patent ductus arteriosus (PDA)", "Transposition of the great arteries (TGA)"],
        answer: "Transposition of the great arteries (TGA)",
        explanation: "",
        image: "images/Screenshot (415).png"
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