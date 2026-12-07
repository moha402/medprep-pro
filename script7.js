// Constants for HTML elements 
const QUIZ_ID = 'quiz_2020_1st';
const quizData = [
    {
        question: "All of the following cause purpura and echymosis in children except :",
        options: ["Immune thrombocytopenic purpura (ITP)", "Henoch-Schönlein purpura (HSP)", "Child abuse", "Meningococcemia" , "Rheumatic fever"],
        answer: "Rheumatic fever",
        explanation: "",
        image: "images/Screenshot (416).png"
    },
    
    {
    question: "A patient presents weeks after a myocardial infarction (MI) for a routine visit, complaining of dyspnea on exertion. ECG shows persistent ST elevation in leads V1, V2, V3, and V4. What is the most likely cause of his symptoms?",
    options: [
        "Recurrent myocardial infarction",
        "Dressler's syndrome",
        "Left ventricular aneurysm",
        "Unstable angina"
    ],
    answer: "Left ventricular aneurysm",
    explanation: "**Explanation:**\n\n• The correct answer is **Left ventricular aneurysm**.\n\n• A **left ventricular (LV) aneurysm** is a classic late complication of a transmural myocardial infarction, most commonly occurring after a large anterior wall MI (involving the Left Anterior Descending artery territory). It occurs when the infarcted, necrotic myocardium is replaced by thin, fibrotic scar tissue that lacks contractility and bulges outward (dyskinesia) during systole.\n\n• The hallmark ECG finding of an LV aneurysm is **persistent ST-segment elevation** in the leads corresponding to the prior infarct (e.g., V1-V4 for an anterior MI) that lasts for weeks to months after the acute event. This is typically accompanied by deep, persistent Q waves and an absence of reciprocal ST depression.\n\n• The dyskinetic outward bulging of the aneurysm during systole acts as a \"sink,\" reducing the effective forward stroke volume and cardiac output. This leads to symptoms of progressive heart failure, such as the **dyspnea on exertion** seen in this patient.\n\n• Why the other options are incorrect:\n  • **Recurrent myocardial infarction**: False. A recurrent acute MI would present with acute ischemic symptoms (e.g., severe chest pain, diaphoresis), dynamic ECG changes (new ST elevation or depression), and rising cardiac biomarkers (troponins). It does not present as stable, persistent ST elevation on a routine follow-up visit weeks later.\n  • **Dressler's syndrome**: False. This is a secondary, autoimmune-mediated pericarditis that occurs 2 to 10 weeks post-MI. While it can cause ST elevation, the elevation is typically *diffuse* (seen in most leads) rather than localized to the infarct territory, and it is accompanied by pleuritic chest pain, fever, and a pericardial friction rub.\n  • **Unstable angina**: False. Unstable angina presents with new-onset, rest, or crescendo angina. The ECG typically shows ST-segment *depression* or T-wave inversions during episodes of pain, not persistent ST elevation.\n\n• **🧠 Exam pearl**: *Post-MI Complications High-Yield Facts:*\n  *– **Persistent ST elevation > 2 weeks post-MI**: Think **Left ventricular aneurysm** until proven otherwise.\n  *– **Classic Triad of LV Aneurysm Complications**:\n    1. **Heart failure** (due to reduced stroke volume/dyskinesia).\n    2. **Ventricular arrhythmias** (due to the irritable scar tissue border zone).\n    3. **Mural thrombus** (due to blood stasis in the aneurysmal sac), which carries a high risk of systemic embolization (e.g., ischemic stroke).\n  *– **Diagnosis**: Best confirmed with a **transthoracic echocardiogram**, which will show a thinned, dyskinetic, or akinetic bulging of the ventricular wall during systole.\n  *– **Early vs. Late Post-MI Complications**:\n    *  **Days 1–3**: Fibrinous pericarditis (pleuritic pain, friction rub).\n    *  **Days 3–14**: Ventricular free wall rupture, papillary muscle rupture, or interventricular septal rupture (causes sudden cardiogenic shock/murmurs).\n    *  **Weeks to Months**: LV aneurysm, Dressler syndrome.\n\n• Therefore, **a left ventricular aneurysm is the most likely cause of this patient's heart failure symptoms and localized, persistent ST elevation weeks after an anterior MI**.",
    image: ""
},
    
    {
        question: "What is the most common cause of death after a myocardial infarction (MI)?",
        options: ["Cardiogenic shock", "Ventricular fibrillation", "Heart failure", "Myocardial rupture"],
        answer: "Ventricular fibrillation",
        explanation: "",
        image: "images/screenshot (418).png"
    },
    
    {
        question: "What is the best drug to use in the acute treatment of supraventricular tachycardia (SVT)?",
        options: ["Amlodipine", "Adenosine", "Beta-blockers", "Amiodarone"],
        answer: "Adenosine",
        explanation: "",
        image: "images/Screenshot (421).png"
    },
    
    {
        question: "What is the cause of scurvy?",
        options: ["Vitamin A deficiency", "Vitamin B12 deficiency", "Vitamin C deficiency", "Vitamin D deficiency"],
        answer: "Vitamin C deficiency",
        explanation: "",
        image: "images/Screenshot (422).png"
    },
    
    {
        question: "A 50-year-old male presents with obstipation for 3 days, abdominal distension, and pain. What is the most likely diagnosis?",
        options: ["Small bowel obstruction", "Right-sided colon cancer", "Left-sided colon cancer", "Diverticulitis"],
        answer: "Left-sided colon cancer",
        explanation: "",
        image: "images/Screenshot (423).png"
    },
    
    {
        question: "How many autosomes are present in human somatic cells?",
        options: ["22 autosomes", "44 autosomes", "46 autosomes", "23 autosomes"],
        answer: "44 autosomes",
        explanation: "",
        image: "images/Screenshot (424).png"
    },
    
    {
        question: "What is the most accurate indication of obstructive jaundice?",
        options: ["Pale stools", "Yellow sclera (scleral icterus)", "Dark urine color", "Pruritus"],
        answer: "Dark urine color",
        explanation: "",
        image: "images/Screenshot (425).png"
    },
    
    {
        question: "What is the most common cause of anemia in a one-year-old child?",
        options: ["Iron deficiency anemia", "Thalassemia", "Lead poisoning", "Vitamin B12 deficiency"],
        answer: "Iron deficiency anemia",
        explanation: "",
        image: "images/Screenshot (426).png"
    },
    
    {
        question: "A patient with ulcerative colitis (UC) presents with jaundice. What is the most likely cause?",
        options: ["Autoimmune hepatitis", "Primary sclerosing cholangitis (PSC)", "Cholelithiasis (gallstones)", "Viral hepatitis"],
        answer: "Primary sclerosing cholangitis (PSC)",
        explanation: "",
        image: "images/Screenshot (427).png"
    },
    
    {
        question: "Which of the following conditions can cause hypertension with hypokalemia?",
        options: ["Cushing’s syndrome", "Renal artery stenosis", "Primary hyperaldosteronism", "Pheochromocytoma"],
        answer: "Primary hyperaldosteronism",
        explanation: "",
        image: "images/Screenshot (428).png"
    },
    
    {
        question: "One of the following is NOT a known complication of chronic kidney failure:",
        options: ["Decreased triglycerides and cholesterol", "Anemia", "Hyperphosphatemia", "Metabolic acidosis"],
        answer: "Decreased triglycerides and cholesterol",
        explanation: "",
        image: "images/Screenshot (429).png"
    },
    
    {
        question: "A patient presents with epigastric pain that worsens early with meals, is relieved by vomiting, and is associated with anorexia and weight loss. What is the best next step in management?",
        options: ["Upper GI endoscopy", "Abdominal ultrasound", "H. pylori stool antigen test", "Empirical proton pump inhibitor (PPI) therapy"],
        answer: "Upper GI endoscopy",
        explanation: "",
        image: "images/Screenshot (430).png"
    },
    
    {
    question: "What is the initial source of hCG during pregnancy?",
    options: [
        "Corpus luteum",
        "Chorion",
        "Endometrium",
        "Placenta"
    ],
    answer: "Chorion",
    explanation: "**Explanation:**\n\n• The correct answer is **Chorion**.\n\n• **Human chorionic gonadotropin (hCG)** is initially produced by the **syncytiotrophoblast**, which is the outermost cellular layer of the **chorion**. Shortly after the blastocyst implants into the uterine wall (around days 6–8 post-fertilization), these chorionic cells begin secreting hCG into the maternal circulation. This early hCG is absolutely crucial for rescuing and maintaining the corpus luteum, ensuring it continues to produce the progesterone needed to sustain the early pregnancy.\n\n• Why the other options are incorrect:\n  • **Corpus luteum**: False. The corpus luteum is the *target* of hCG, not the source. It is maintained by hCG and produces progesterone and estrogen during the first trimester.\n  • **Endometrium**: False. The endometrium is the uterine lining where implantation occurs, but it does not produce hCG.\n  • **Placenta**: False. While the mature placenta eventually takes over hCG production (and overall endocrine function) from the corpus luteum around the end of the first trimester (the \"luteal-placental shift\" at 8–10 weeks), the *initial* source in the very early days of pregnancy is the chorionic trophoblast before the definitive placenta is fully formed.\n\n• **🧠 Exam pearl**: *Early Pregnancy Endocrinology High-Yield Facts:*\n  *– **Initial Source of hCG**: **Syncytiotrophoblast (Chorion)**.\n  *– **Primary Function of hCG**: Acts as an LH analog to **rescue the corpus luteum**, maintaining progesterone production to prevent menstruation and support the decidua.\n  *– **Luteal-Placental Shift**: Around **8–10 weeks** of gestation, the placenta matures enough to take over progesterone production from the corpus luteum. If the corpus luteum is removed or fails before 8 weeks, the pregnancy will miscarry unless exogenous progesterone is provided.\n  *– **Clinical Detection**: hCG can be detected in maternal serum as early as **8 days post-fertilization** and in urine (home pregnancy tests) around the time of a missed period. In a normal early pregnancy, serum hCG levels typically **double every 48 hours**.\n\n• Therefore, **the chorion (specifically the syncytiotrophoblast) is the initial source of hCG, which is essential for maintaining the corpus luteum in early pregnancy**.",
    image: ""
},
    
    {
        question: "At what gestational age is incomplete abortion most common?",
        options: ["<6 weeks", "6–12 weeks", "12–20 weeks", ">20 weeks"],
        answer: "6–12 weeks",
        explanation: "",
        image: "images/Screenshot (432).png"
    },
    
    {
        question: "Which artery supplies the lower third of the vagina?",
        options: ["Uterine artery", "Ovarian artery", "Internal pudendal artery", "Superior vesical artery"],
        answer: "Internal pudendal artery",
        explanation: "",
        image: "images/Screenshot (433).png"
    },
    
    {
        question: "Which of the following abscesses is treated without drainage?",
        options: ["Hepatic amoebic abscess", "Breast abscess", "Sebaceous cyst abscess", "Appendiceal abscess", "Perianal abscess"],
        answer: "Hepatic amoebic abscess",
        explanation: "",
        image: "images/Screenshot (434).png"
    },
    
    {
        question: "Which vaccine is given after splenectomy?",
        options: ["Hepatitis B vaccine", "BCG vaccine", "Tetanus vaccine", "Pneumococcal vaccine"],
        answer: "Pneumococcal vaccine",
        explanation: "",
        image: "images/Screenshot (435).png"
    },
    
    {
        question: "What is the best surgical procedure for an indirect inguinal hernia in a child?",
        options: ["Lichtenstein repair", "Inguinal herniotomy", "Laparoscopic hernia repair with mesh", "McVay repair"],
        answer: "Inguinal herniotomy",
        explanation: "",
        image: "images/Screenshot (436).png"
    },
    
    {
        question: "At what gestational age does amniotic fluid reach its maximum level?",
        options: ["20 weeks", "28 weeks", "34 weeks", "40 weeks"],
        answer: "34 weeks",
        explanation: "",
        image: "images/Screenshot (437).png"
    },
    
    {
        question: "What is the first sign of puberty in females?",
        options: ["Pubic hair growth (Pubarche)", "Menstruation (Menarche)", "Breast budding (Thelarche)", "Growth spurt"],
        answer: "Breast budding (Thelarche)",
        explanation: "",
        image: "images/Screenshot (438).png"
    },
    
    {
    question: "Which of the following hormones is primarily responsible for ductal breast development?",
    options: [
        "Estrogen",
        "Progesterone",
        "Prolactin",
        "Oxytocin"
    ],
    answer: "Estrogen",
    explanation: "**Explanation:**\n\n• The correct answer is **Estrogen**.\n\n• **Estrogen** is the primary hormone responsible for **ductal breast development** during puberty and pregnancy. It stimulates the elongation, branching, and growth of the mammary ductal system, as well as the deposition of adipose (fatty) tissue in the breasts.\n\n• Why the other options are incorrect:\n  • **Progesterone**: False. While it works synergistically with estrogen, progesterone is primarily responsible for **lobuloalveolar development** (the maturation of the milk-producing alveoli/acinus at the terminal ends of the ducts) in preparation for lactation.\n  • **Prolactin**: False. Prolactin is produced by the anterior pituitary gland and is responsible for **milk synthesis and production (lactogenesis)** after delivery. During pregnancy, high levels of estrogen and progesterone inhibit its milk-producing action until the placenta is delivered and hormone levels drop.\n  • **Oxytocin**: False. Oxytocin is produced by the posterior pituitary gland and is responsible for the **milk ejection (let-down) reflex**. It causes the contraction of myoepithelial cells surrounding the alveoli to push milk into the ducts.\n\n• **🧠 Exam pearl**: *Breast Development & Lactation High-Yield Facts:*\n  *– **Puberty**: **Estrogen** drives initial ductal growth and stromal fat deposition.\n  *– **Pregnancy**: **Estrogen** (ducts) and **Progesterone** (lobuloalveolar structures) prepare the breast for milk production, assisted by prolactin, human placental lactogen (hPL), and glucocorticoids.\n  *– **Postpartum Lactation**:\n    1. **Milk Production**: **Prolactin** (inhibited by dopamine; stimulated by infant suckling).\n    2. **Milk Ejection**: **Oxytocin** (stimulated by infant suckling, causes myoepithelial contraction).\n  *– **Clinical Rule**: Remember the mnemonics: **\"E for Elongation\"** (Estrogen = Ducts) and **\"P for Pouches/Alveoli\"** (Progesterone = Lobules). Prolactin *makes* the milk, Oxytocin *moves* the milk.\n\n• Therefore, **estrogen is the primary hormone responsible for the development and branching of the mammary ductal system**.",
    image: ""
},
    
    {
        question: "What is the most common cause of osteomyelitis?",
        options: ["Streptococcus pyogenes", "Pseudomonas aeruginosa", "Staphylococcus aureus", "Salmonella species"],
        answer: "Staphylococcus aureus",
        explanation: "",
        image: "images/Screenshot (441).png"
    },
    
    {
        question: "All of the following are associated with obstructive jaundice except:",
        options: ["Skin itching (Pruritus)", "Dark urine by unconjugated bilirubin", "Pale (clay-colored) stools", "Elevated conjugated bilirubin"],
        answer: "Dark urine by unconjugated bilirubin",
        explanation: "",
        image: "images/Screenshot (442).png"
    },
    
    {
        question: "Low ceruloplasmin is seen in which of the following conditions?",
        options: ["Wilson's disease", "Hepatitis B", "Iron deficiency anemia", "Hemochromatosis"],
        answer: "Wilson's disease",
        explanation: "",
        image: "images/Screenshot (443).png"
    },
    
    {
        question: "What is the most common symptom of menopause?",
        options: ["Vaginal dryness", "Hot flushes", "Mood swings", "Fatigue"],
        answer: "Hot flushes",
        explanation: "",
        image: "images/Screenshot (444).png"
    },
    
    {
        question: "Which of the following is found in mild dehydration?",
        options: ["Extensive thirst", "Hypotension", "Tachycardia", "Altered mental status"],
        answer: "Extensive thirst",
        explanation: "",
        image: "images/Screenshot (445).png"
    },
    
    {
        question: "Which of the following is not typically found in moderate dehydration?",
        options: ["Dry mucous membranes", "Tachycardia", "Hypotension", "Oliguria"],
        answer: "Hypotension",
        explanation: "",
        image: "images/Screenshot (446).png"
    },
    
    {
        question: "A 36-week pregnant woman presents with epigastric pain, headache, and BP 170/110. What is the best next step?",
        options: ["Immediate delivery", "Stabilization with magnesium sulfate and antihypertensive drugs", "Observe and monitor", "Only give antihypertensive drugs"],
        answer: "Stabilization with magnesium sulfate and antihypertensive drugs",
        explanation: "",
        image: "images/Screenshot (449).png"
    },
    
    {
        question: "Which of the following is the preferred antihypertensive drug in pregnancy?",
        options: ["Amlodipine", "Lisinopril", "Losartan", "Methyldopa"],
        answer: "Methyldopa",
        explanation: "",
        image: "images/Screenshot (447).png"
    },
    
    {
        question: "What is the cause of mucoid vaginal discharge in a neonate?",
        options: ["Neonatal infection", "Congenital adrenal hyperplasia", "Estrogen-mediated endocervical stimulation", "Foreign body"],
        answer: "Estrogen-mediated endocervical stimulation",
        explanation: "",
        image: "images/Screenshot (448).png"
    },
    
    {
        question: "Which of the following is the most common intracellular electrolyte?",
        options: ["Sodium (Na⁺)", "Potassium (K⁺)", "Calcium (Ca²⁺)", "Chloride (Cl⁻)"],
        answer: "Potassium (K⁺)",
        explanation: "",
        image: "images/Screenshot (450).png"
    },
    
    {
        question: "Which of the following does not cause stridor?",
        options: ["Croup (laryngotracheobronchitis)", "Epiglottitis", "Foreign body aspiration", "Asthma"],
        answer: "Asthma",
        explanation: "",
        image: "images/Screenshot (451).png"
    },
    
    {
        question: "Which of the following is NOT elevated in a trauma (stress) patient?",
        options: ["Growth hormone (GH)", "T4 (Thyroxine)", "Insulin", "Glucagon", "Adrenaline"],
        answer: "Insulin",
        explanation: "",
        image: "images/Screenshot (452).png"
    },
    
    {
        question: "Which of the following does NOT cause normal anion gap metabolic acidosis?",
        options: ["Diarrhea", "Renal tubular acidosis (RTA)", "Paracetamol toxicity", "Hyperparathyroidism"],
        answer: "Paracetamol toxicity",
        explanation: "",
        image: "images/Screenshot (453).png"
    },
    
    {
        question: "What is the most common presentation of twin pregnancy at term?",
        options: ["Cephalic-cephalic", "Cephalic-breech", "Breech-cephalic", "Breech-breech"],
        answer: "Cephalic-cephalic",
        explanation: "",
        image: "images/Screenshot (454).png"
    },
    
    {
        question: "What is the most common cause of postpartum hemorrhage (PPH)?",
        options: ["Retained placental tissue", "Genital tract trauma", "Coagulopathy", "Uterine atony"],
        answer: "Uterine atony",
        explanation: "",
        image: "images/Screenshot (455).png"
    },
    
    {
        question: "What is the most likely cause of sudden onset stridor or shortness of breath in a child?",
        options: ["Croup (laryngotracheobronchitis)", "Epiglottitis", "Foreign body aspiration", "Bronchiolitis"],
        answer: "Foreign body aspiration",
        explanation: "",
        image: "images/Screenshot (456).png"
    },
    
    {
        question: "What is the first step in managing a trauma patient with loss of consciousness?",
        options: ["Secure airway", "Check blood pressure", "Perform a neurological exam", "Order a CT scan"],
        answer: "Secure airway",
        explanation: "",
        image: "images/Screenshot (457).png"
    },
    
    {
        question: "A young patient presents with sudden onset of shortness of breath and congested neck veins. What is the first step in management?",
        options: ["Administer oxygen", "Needle decompression", "Chest X-ray", "IV fluid resuscitation"],
        answer: "Needle decompression",
        explanation: "",
        image: "images/Screenshot (458).png"
    },
    
    {
        question: "What is the most common cause of amenorrhea?",
        options: ["Polycystic ovary syndrome (PCOS)", "Hypothalamic dysfunction", "Pregnancy", "Premature ovarian failure"],
        answer: "Pregnancy",
        explanation: "",
        image: "images/Screenshot (459).png"
    },
    
    {
        question: "Which of the following drugs is associated with drug-induced lupus?",
        options: ["Methotrexate", "Isoniazid", "Azathioprine", "Rifampin"],
        answer: "Isoniazid",
        explanation: "",
        image: "images/Screenshot (461).png"
    },
    
    {
        question: "Which of the following is NOT used in the treatment of hyperkalemia?",
        options: ["Calcium gluconate", " Insulin with glucose", "Sodium bicarbonate", "Magnesium (Mg)"],
        answer: "Magnesium (Mg)",
        explanation: "",
        image: "images/Screenshot (462).png"
    },
    
    {
        question: "Which of the following is NOT found in hypercalcemia?",
        options: ["Polyuria", "Constipation", "Carpopedal spasm", "Nephrolithiasis"],
        answer: "Carpopedal spasm",
        explanation: "",
        image: "images/Screenshot (463).png"
    },
    
    {
        question: "What is the best drug for maintenance therapy in tonic-clonic seizures in children?",
        options: ["Valproic acid", "Carbamazepine (Tegretol)", "Levetiracetam", "Phenytoin"],
        answer: "Valproic acid",
        explanation: "",
        image: "images/Screenshot (464).png"
    },
    
    {
        question: "Inevitable Abortion is Characterized By:",
        options: ["Vaginal bleeding", "Vaginal bleeding & cramping", "Vaginal bleeding, cramping & open cervix", "Vaginal bleeding, cramping, open cervix & passage of material", "Vaginal bleeding, cramping, open cervix & no content inside"],
        answer: "Vaginal bleeding, cramping & open cervix",
        explanation: "",
        image: "images/Screenshot (465).png"
    },
    
    {
        question: "Hypofibrinogenemia is at high risk in which type of abortion?",
        options: ["Inevitable abortion", "Incomplete abortion", "Complete abortion", "Missed abortion"],
        answer: "Missed abortion",
        explanation: "",
        image: "images/Screenshot (466).png"
    },
    
    {
        question: "What is the total daily fluid requirement for a 70 kg adult?",
        options: ["1400 cc", "2000 cc", "2400 cc", "3000 cc"],
        answer: "2400 cc",
        explanation: "",
        image: "images/Screenshot (467).png"
    },
    
    {
        question: "Which of the following is NOT true about the nutritional needs of a one-year-old child?",
        options: ["Need fluid 300 cc/kg/day", "Need 100 kcal/kg/day", "Need 1-2 mEq/kg/day potassium", "Need 2-3 mEq/kg/day sodium", "Need 1 mg/kg/day iron"],
        answer: "Need fluid 300 cc/kg/day",
        explanation: "",
        image: "images/Screenshot (468).png"
    },
    
    {
    question: "Which of the following can a 36-month-old child NOT do?",
    options: [
        "Draw a circle",
        "Draw a triangle",
        "Stack 9-10 blocks",
        "Speak in sentences of 3-4 words"
    ],
    answer: "Draw a triangle",
    explanation: "**Explanation:**\n\n• The correct answer is **Draw a triangle**.\n\n• **Drawing or copying a triangle** is a classic **5-year-old (60-month)** fine motor milestone. A 36-month-old (3-year-old) child's fine motor skills and visual-spatial coordination are not yet advanced enough to accurately copy geometric shapes with angles. \n\n• Why the other options are incorrect (as they ARE typical 36-month milestones):\n  • **Draw a circle**: True. Copying a circle is the quintessential fine motor milestone for a 3-year-old.\n  • **Stack 9-10 blocks**: True. Block tower building progresses predictably: 3 blocks at 15 months, 6 blocks at 2 years, and 9 to 10 blocks at 3 years.\n  • **Speak in sentences of 3-4 words**: True. A 3-year-old can typically speak in 3- to 4-word sentences, know their age and gender, and be understood by strangers about 75% of the time.\n\n• **🧠 Exam pearl**: *Pediatric Fine Motor & Drawing Milestones High-Yield Facts:*\n  *– **Shape Copying Progression** (highly tested on exams):\n    *  **2 Years**: Copies a straight **line**.\n    *  **3 Years**: Copies a **circle**.\n    *  **4 Years**: Copies a **cross (+)** and a **square**.\n    *  **5 Years**: Copies a **triangle**.\n    *  **6 Years**: Copies a **diamond**.\n  *– **Other Key 3-Year Milestones**:\n    *  **Gross Motor**: Rides a tricycle, walks up stairs alternating feet.\n    *  **Fine Motor**: Uses scissors, builds a 9-block tower.\n    *  **Language**: 3-word sentences, knows age/gender, 75% intelligible to strangers.\n    *  **Social**: Plays cooperatively with other children (associative/cooperative play begins).\n\n• Therefore, **drawing a triangle is the exception, as it is a 5-year-old milestone that a 36-month-old child cannot yet achieve**.",
    image: ""
},
    
    {
        question: "Which of the following causes severe cyanosis in the first few neonatal days?",
        options: ["Transposition of great vessels", "Tetralogy of Fallot", "Atrial septal defect (ASD)", "Ventricular septal defect (VSD)"],
        answer: "Transposition of great vessels",
        explanation: "",
        image: "images/Screenshot (470).png"
    },
    
    {
        question: "Which of the following conditions requires prophylactic antibiotics?",
        options: ["Thyroid surgery", "Perianal abscess", "Appendectomy of suppurative appendicitis", "Child hernia surgery", "Surgery for peritonitis"],
        answer: "Appendectomy of suppurative appendicitis",
        explanation: "",
        image: "images/Screenshot (471).png"
    },
    
    {
        question: "Which condition is characterized by the triad of vomiting, headache, and fever?",
        options: ["Meningitis", "Gastroenteritis", "Migraine", "Encephalopathy"],
        answer: "Meningitis",
        explanation: "",
        image: "images/Screenshot (472).png"
    },
    
    {
        question: "Which of the following hernias is most commonly associated with strangulation?",
        options: ["Inguinal hernia", "Femoral hernia", "Umbilical hernia", "Incisional hernia"],
        answer: "Femoral hernia",
        explanation: "",
        image: "images/Screenshot (473).png"
    },
    
    {
        question: "Which of the following structures are part of the vulva?",
        options: ["Ovaries and fallopian tubes", "Labia majora and minora, clitoris, vestibule, and hymen", "Cervix and vagina", "Uterus and endometrium"],
        answer: "Labia majora and minora, clitoris, vestibule, and hymen",
        explanation: "",
        image: "images/Screenshot (474).png"
    },
    
    {
        question: "Which of the following is NOT supplied by branches of the celiac trunk?",
        options: ["Liver", "Spleen", "Jejunum", "Pancreas", "Stomach"],
        answer: "Jejunum",
        explanation: "",
        image: "images/Screenshot (476).png"
    },
    
    {
        question: "Left Lower Lobe Pneumonia Presents with All of the Following EXCEPT:",
        options: ["Cough and fever", "Dullness to percussion", "Hyperresonance", "Increased vocal resonance"],
        answer: "Hyperresonance",
        explanation: "",
        image: "images/Screenshot (477).png"
    },
    
    {
        question: "Which One Needs Prophylactic Antibiotics Before a Dental Procedure?",
        options: ["Prosthetic heart valve", "Previous infective endocarditis", "Congenital heart disease with residual defects", "All of the above"],
        answer: "All of the above",
        explanation: "",
        image: "images/Screenshot (478).png"
    },
    
    {
        question: "Most Important Risk in a Pregnant Woman with Folate Deficiency Is:",
        options: ["Maternal anemia", "Preterm labor", "Congenital malformation", "Gestational hypertension"],
        answer: "Congenital malformation",
        explanation: "",
        image: "images/Screenshot (479).png"
    },
    
    {
        question: "A Patient with Epigastric Pain, Especially in the Morning, Relieved by Meals, Most Likely Has:",
        options: ["Gastric ulcer", "Duodenal ulcer", "Gastritis", "GERD"],
        answer: "Duodenal ulcer",
        explanation: "",
        image: "images/Screenshot (480).png"
    },
    
    {
        question: "Heartburn Is Mostly Associated With:",
        options: ["Gastric ulcer", "Duodenal ulcer", "GERD", "Gastritis"],
        answer: "GERD",
        explanation: "",
        image: "images/Screenshot (481).png"
    },
    
    {
        question: "All are characteristics of anginal chest pain except:",
        options: ["Sharp stabbing character", "Retrosternal", "Radiates to shoulder and jaw", "Exertional", "Relieves with rest"],
        answer: "Sharp stabbing character",
        explanation: "",
        image: "images/Screenshot (482).png"
    },
    
    {
        question: "All are characteristics of inflammatory arthropathy except:",
        options: ["Morning stiffness", "Joint swelling", "Better with rest", "Improves with activity"],
        answer: "Better with rest",
        explanation: "",
        image: "images/Screenshot (483).png"
    },
    
    {
        question: "A patient presents with a red, warm, swollen, and painful knee. Joint aspiration reveals 100,000 WBCs. What is the next step?",
        options: ["Start IV antibiotics immediately", "Send for gram stain and culture, then start antibiotics", "Perform arthroscopy", "Give NSAIDs and observe"],
        answer: "Send for gram stain and culture, then start antibiotics",
        explanation: "",
        image: "images/Screenshot (484).png"
    },
    
    {
        question: "All are causes of indirect hyperbilirubinemia in the first few days of life except:",
        options: ["Physiological jaundice", "Biliary atresia", "Hemolytic disease of the newborn", "Breastfeeding jaundice"],
        answer: "Biliary atresia",
        explanation: "",
        image: "images/Screenshot (486).png"
    },
    
    {
        question: "All of the following are live attenuated vaccines except:",
        options: ["Oral polio vaccine (OPV)", "Diphtheria, Tetanus, and Pertussis (DTP)", "Influenza vaccine", "Measles, Mumps, and Rubella (MMR)"],
        answer: "Diphtheria, Tetanus, and Pertussis (DTP)",
        explanation: "",
        image: "images/Screenshot (487).png"
    },
    
    {
        question: "A patient presents with epigastric pain for 3 days, jaundice, and pain worsening after meals. What is the most likely diagnosis?",
        options: ["Acute cholecystitis", "Choledocholithiasis", "Acute pancreatitis", "Peptic ulcer disease"],
        answer: "Choledocholithiasis",
        explanation: "",
        image: "images/Screenshot (488).png"
    },
    
    {
        question: "A 50-year-old male presents with gross painless hematuria. What is the most likely diagnosis?",
        options: ["Bladder cancer", "Urinary tract infection (UTI)", "Urolithiasis (kidney stones)", "Benign prostatic hyperplasia (BPH)"],
        answer: "Bladder cancer",
        explanation: "",
        image: "images/Screenshot (489).png"
    },
    
    {
        question: "All of the following are features of measles except:",
        options: ["High fever >40°C", "Koplik spots", "Maculopapular rash starting on the face", "Vesicular rash on the trunk"],
        answer: "Vesicular rash on the trunk",
        explanation: "",
        image: "images/Screenshot (490).png"
    },
    
    {
        question: "What is the best site to insert a cannula for anesthesia in a 22-year-old patient preparing for indirect hernia surgery?",
        options: ["Antecubital fossa", "Dorsum of the dominant hand", "Forearm", "Dorsum of the non-dominant hand"],
        answer: "Dorsum of the non-dominant hand",
        explanation: "",
        image: "images/Screenshot (491).png"
    },
    
    {
        question: "A patient presents with a soft, 7–10 cm left abdominal wall mass with no symptoms, only a cosmetic concern. What is the best management?",
        options: ["Observation", "Surgical excision", "Chemotherapy", "Radiotherapy"],
        answer: "Surgical excision",
        explanation: "",
        image: "images/Screenshot (492).png"
    },
    
    {
        question: "A neck mass moves with swallowing and elevates with tongue protrusion. What is the most likely diagnosis?",
        options: ["Branchial cleft cyst", "Dermoid cyst", "Thyroglossal duct cyst", "Reactive lymph node"],
        answer: "Thyroglossal duct cyst",
        explanation: "",
        image: "images/Screenshot (493).png"
    },
    
    {
        question: "A 50-year-old female presents with a 2–3 cm painless breast mass for 2 months. What is the most likely diagnosis?",
        options: ["Breast abscess", "Breast cyst", "Breast cancer", "Fibroadenoma"],
        answer: "Breast cancer",
        explanation: "",
        image: "images/Screenshot (494).png"
    },
    
    {
    question: "Which of the following is most specific for diagnosing systemic lupus erythematosus (SLE)?",
    options: [
        "ANA (Antinuclear Antibody)",
        "Anti-Smith antibody",
        "Anti-SS-A (Ro)",
        "Anti-mitochondrial antibody"
    ],
    answer: "Anti-Smith antibody",
    explanation: "**Explanation:**\n\n• The correct answer is **Anti-Smith antibody**.\n\n• **Systemic Lupus Erythematosus (SLE)** is a systemic autoimmune disease characterized by the production of various autoantibodies. When evaluating serology for SLE, it is crucial to distinguish between tests that are *sensitive* (good for screening/ruling out) and those that are *specific* (good for confirming the diagnosis).\n\n• **Anti-Smith (Anti-Sm) antibodies** are directed against small nuclear ribonucleoproteins (snRNPs) in the cell nucleus. While they are only present in about 20–30% of SLE patients (low sensitivity), they are **highly specific (near 99%)** for the disease. Therefore, a positive Anti-Sm test essentially confirms the diagnosis of SLE.\n\n• Why the other options are incorrect:\n  • **ANA (Antinuclear Antibody)**: False. ANA is the best initial screening test for SLE because it is highly **sensitive** (positive in >95% of patients). However, it is **not specific**, as it can be positive in many other autoimmune diseases (e.g., Sjögren's syndrome, scleroderma, rheumatoid arthritis), chronic infections, and even in a small percentage of healthy individuals.\n  • **Anti-SS-A (Ro)**: False. Anti-Ro antibodies are classically associated with Sjögren's syndrome, SLE, and neonatal lupus (which can cause congenital heart block in the fetus). While they can be seen in SLE, they are not the most specific marker.\n  • **Anti-mitochondrial antibody (AMA)**: False. This antibody is the hallmark serological marker for **Primary Biliary Cholangitis (PBC)**, an autoimmune liver disease causing destruction of intrahepatic bile ducts. It has no association with SLE.\n\n• **🧠 Exam pearl**: *SLE Autoantibodies High-Yield Facts:*\n  *– **Best Screening Test**: **ANA** (Highly sensitive, low specificity).\n  *– **Most Specific Antibodies**: **Anti-Smith (Anti-Sm)** and **Anti-double-stranded DNA (Anti-dsDNA)**. Both are highly specific for SLE.\n  *– **Disease Activity Marker**: **Anti-dsDNA** levels fluctuate and correlate with disease activity, particularly the development of **lupus nephritis**. High levels are associated with complement consumption (low C3 and C4 levels).\n  *– **Drug-Induced Lupus**: Classically associated with **Anti-histone** antibodies (e.g., from hydralazine, procainamide, isoniazid). Anti-dsDNA and Anti-Sm are typically negative.\n  *– **Neonatal Lupus**: Associated with maternal **Anti-Ro (SSA)** and **Anti-La (SSB)** antibodies crossing the placenta, leading to congenital heart block or a transient rash in the newborn.\n\n• Therefore, **the Anti-Smith antibody is the most specific marker for diagnosing SLE among the choices provided**.",
    image: ""
},
    
    {
    question: "Which of the following is the best serological marker for active viral replication and high infectivity in a patient with Hepatitis B?",
    options: [
        "Hepatitis B surface antigen (HBsAg)",
        "Hepatitis B e antigen (HBeAg)",
        "Hepatitis B surface antibody (Anti-HBs)",
        "Hepatitis B core antibody (Anti-HBc IgG)"
    ],
    answer: "Hepatitis B e antigen (HBeAg)",
    explanation: "**Explanation:**\n\n• The correct answer is **Hepatitis B e antigen (HBeAg)**.\n\n• **HBeAg** is a viral protein secreted by infected hepatocytes. Its presence in the serum correlates strongly with high levels of viral DNA and serves as the classic serological marker for **active viral replication and high infectivity**. Patients who are HBeAg-positive are highly contagious and have a higher risk of transmitting the virus.\n\n• Why the other options are incorrect:\n  • **Hepatitis B surface antigen (HBsAg)**: False. HBsAg is the hallmark of active infection (either acute or chronic) but does not specifically indicate the *level* of viral replication or infectivity.\n  • **Hepatitis B surface antibody (Anti-HBs)**: False. This is the protective surface antibody. Its presence indicates **immunity**, either from resolved natural infection or from the Hepatitis B vaccine.\n  • **Hepatitis B core antibody (Anti-HBc IgG)**: False. This indicates past or chronic infection, not necessarily high active replication.\n\n• **🧠 Exam pearl**: *HBV Serology High-Yield Facts:*\n  *– **HBsAg**: First marker to appear, indicates **active infection** (acute or chronic).\n  *– **HBeAg**: Marker of **high infectivity** and active viral replication.\n  *– **Anti-HBe**: Indicates **low infectivity** (seroconversion from HBeAg to Anti-HBe is a favorable prognostic sign).\n  *– **Anti-HBc IgM**: Indicates **acute** infection (positive during the \"core window period\" when HBsAg has disappeared but Anti-HBs has not yet appeared).\n  *– **Anti-HBc IgG**: Indicates **chronic or resolved** infection.\n  *– **Anti-HBs**: Indicates **immunity**. (Vaccination = isolated Anti-HBs; Natural infection = Anti-HBs + Anti-HBc IgG).\n  *– **HBV DNA**: The most accurate direct measure of viral load, used to monitor response to antiviral therapy.\n\n• Therefore, **HBeAg is the best serological marker for active viral replication and high infectivity**.",
    image: ""
},
    
    {
        question: "What is the most common cause of chronic pancreatitis in Jordan?",
        options: ["Gallbladder (GB) stones", "Alcohol", "Hypertriglyceridemia", "Autoimmune disease"],
        answer: "Gallbladder (GB) stones",
        explanation: "",
        image: "images/Screenshot (497).png"
    },
    
    {
        question: "All of the following cause short stature EXCEPT:",
        options: ["Constitutional growth delay", "Klinefelter syndrome", "Turner syndrome", "Achondroplasia"],
        answer: "Klinefelter syndrome",
        explanation: "",
        image: "images/Screenshot (498).png"
    },
    
    {
        question: "All of the following about Parkinson's disease are true, EXCEPT:",
        options: ["Associated with degeneration of dopaminergic neurons in the substantia nigra", "Diagnosed by CSF protein electrophoresis", "Can present with resting tremor, rigidity, and bradykinesia", "Treatment includes dopaminergic medications like levodopa"],
        answer: "Diagnosed by CSF protein electrophoresis",
        explanation: "",
        image: "images/Screenshot (499).png"
    },
    
    {
        question: "All of the following are true in Disseminated Intravascular Coagulation (DIC) EXCEPT:",
        options: ["Prolonged PT & PTT", "Low Platelet", "Low WBC", "Low Fibrinogen"],
        answer: "Low WBC",
        explanation: "",
        image: "images/Screenshot (500).png"
    },
    
    {
        question: "All the following are seen in Disseminated Intravascular Coagulation (DIC), EXCEPT:",
        options: ["High platelet", "Elevated D-dimer", "Prolonged PT & PTT", "Low fibrinogen"],
        answer: "High platelet",
        explanation: "",
        image: "images/Screenshot (501).png"
    },
    
    {
        question: "Thrombolytic therapy in pulmonary embolism is indicated in which of the following?",
        options: ["Stable patient with small subsegmental PE", "Asymptomatic patient with incidental PE", "Patient with massive PE and hemodynamic instability", "Patient with minor symptoms and normal vital signs"],
        answer: "Patient with massive PE and hemodynamic instability",
        explanation: "",
        image: "images/Screenshot (502).png"
    },
    
    {
        question: "What is the most accurate test to diagnose multiple myeloma?",
        options: ["Bone marrow biopsy", "X-ray", "Serum protein electrophoresis", "Urine test for Bence Jones protein"],
        answer: "Bone marrow biopsy",
        explanation: "",
        image: "images/Screenshot (503).png"
    },
    
    {
        question: "All the following cancers are contraindications for organ donation, EXCEPT:",
        options: ["Lung cancer", "Basal cell carcinoma", "Breast cancer", "Colon cancer"],
        answer: "Basal cell carcinoma",
        explanation: "",
        image: "images/Screenshot (505).png"
    },
    
    {
        question: "If the Last Menstrual Period (LMP) was 27 April, what is the Expected Date of Delivery (EDD)?",
        options: ["27 January", "4 February", "3 February", "20 January"],
        answer: "4 February",
        explanation: "",
        image: "images/Screenshot (506).png"
    },
    
    {
        question: "All of the following are found in rickets EXCEPT:",
        options: ["Bowing of legs", "Rachitic rosary", "Widened epiphyseal plates", "Advanced chronological bone age"],
        answer: "Advanced chronological bone age",
        explanation: "",
        image: "images/Screenshot (507).png"
    },
    
    {
        question: "Which of the following affects the disease course of COPD?",
        options: ["Inhaled bronchodilators", "Smoking cessation", "Oxygen therapy", "Pulmonary rehabilitation"],
        answer: "Smoking cessation",
        explanation: "",
        image: "images/Screenshot (508).png"
    },
    
    {
        question: "All of the following are complications of gestational diabetes mellitus (GDM) EXCEPT:",
        options: ["Macrosomia", "Neonatal hypoglycemia", "Polyhydramnios", "Small for date fetus"],
        answer: "Small for date fetus",
        explanation: "",
        image: "images/Screenshot (509).png"
    },
    
    {
        question: "Which of the following is the most likely cause of painless rectal bleeding after defecation?",
        options: ["Hemorrhoids", "Anal fissure", "Colorectal cancer", "Inflammatory bowel disease"],
        answer: "Hemorrhoids",
        explanation: "",
        image: "images/Screenshot (510).png"
    },
    
    {
        question: "A 9-month-old infant presents with continuous crying and (currant jelly) stool. What is the most likely diagnosis?",
        options: ["Intussusception", "Hirschsprung disease", "Meckel’s diverticulum", "Gastroenteritis"],
        answer: "Intussusception",
        explanation: "",
        image: "images/Screenshot (511).png"
    },
    
    {
        question: "Symptoms of upper respiratory tract infection with jaundice suggest:",
        options: ["Hepatitis A", "Hepatitis B", "Hepatitis C", "Autoimmune hepatitis"],
        answer: "Hepatitis A",
        explanation: "",
        image: "images/Screenshot (512).png"
    },
    
    {
        question: "All of the following hormones are secreted by the anterior pituitary EXCEPT:",
        options: ["Growth hormone (GH)", "Adrenocorticotropic hormone (ACTH)", "Oxytocin", "Prolactin"],
        answer: "Oxytocin",
        explanation: "",
        image: "images/Screenshot (513).png"
    },
    
    {
        question: "What are the correct cardinal movements of labor in order?",
        options: ["Engagement → Descent → Flexion → Internal Rotation → Extension → External Rotation → Expulsion", "Descent → Engagement → Flexion → Extension → Internal Rotation → External Rotation → Expulsion", "Flexion → Descent → Engagement → Extension → Internal Rotation → External Rotation → Expulsion", "Engagement → Flexion → Descent → Internal Rotation → Extension → External Rotation → Expulsion"],
        answer: "Engagement → Descent → Flexion → Internal Rotation → Extension → External Rotation → Expulsion",
        explanation: "",
        image: "images/Screenshot (514).png"
    },
    
    {
        question: "What is the major complication of rapid correction of hypernatremic dehydration?",
        options: ["Pulmonary edema", "Cerebral edema", "Central pontine myelinolysis", "Seizures"],
        answer: "Cerebral edema",
        explanation: "",
        image: "images/Screenshot (515).png"
    },
    
    {
        question: "A known case of tuberculosis presents with photosensitivity and signs suggestive of systemic lupus erythematosus (SLE). Which drug is the most likely cause?",
        options: ["Rifampin", "Ethambutol", "Pyrazinamide", "Isoniazid"],
        answer: "Isoniazid",
        explanation: "",
        image: "images/Screenshot (516).png"
    },
    
    {
        question: "Which of the following is not a cause of hepatomegaly?",
        options: ["Hepatitis", "Fatty liver", "Advanced cirrhosis", "Congestive heart failure"],
        answer: "Advanced cirrhosis",
        explanation: "",
        image: "images/Screenshot (518).png"
    },
    
    {
    question: "A patient with a duodenal ulcer is not improving despite treatment with omeprazole. What is the most likely explanation?",
    options: [
        "Malignant transformation of the duodenal ulcer",
        "Concurrent antacid use",
        "It is Zollinger-Ellison syndrome",
        "No diet modification"
    ],
    answer: "It is Zollinger-Ellison syndrome",
    explanation: "**Explanation:**\n\n• The correct answer is **It is Zollinger-Ellison syndrome**.\n\n• **Zollinger-Ellison syndrome (ZES)** is caused by a gastrin-secreting neuroendocrine tumor (gastrinoma), most commonly located in the duodenum or pancreas. The massive, unregulated hypersecretion of gastrin leads to extreme gastric acid production. This acid hypersecretion can be so profound that it overwhelms standard doses of proton pump inhibitor (PPI) therapy (like omeprazole), resulting in **refractory peptic ulcer disease**.\n\n• Why the other options are incorrect:\n  • **Malignant transformation of the duodenal ulcer**: False. While *gastric* ulcers can harbor malignancy and require biopsy and follow-up endoscopy to confirm healing, **duodenal ulcers are almost universally benign**. Malignant transformation of a duodenal ulcer is exceedingly rare and would not be the most likely explanation for a refractory ulcer.\n  • **Concurrent antacid use**: False. Antacids provide temporary symptomatic relief by neutralizing existing gastric acid. They do not interfere with the mucosal healing mechanism of PPIs. If anything, they would act synergistically for symptom control, not prevent the ulcer from healing.\n  • **No diet modification**: False. Although certain foods, alcohol, or smoking can exacerbate dyspepsia symptoms, diet itself does not cause the failure of a PPI to heal an established duodenal ulcer. The primary driver of ulcer healing is adequate acid suppression.\n\n• **🧠 Exam pearl**: *Refractory Peptic Ulcer & Zollinger-Ellison Syndrome High-Yield Facts:*\n  *– **Definition of Refractory Ulcer**: An ulcer that fails to heal after 8–12 weeks of standard PPI therapy.\n  *– **Classic Clues for ZES on Exams**:\n    1. Ulcers that are **refractory** to standard PPI therapy.\n    2. **Multiple** ulcers or ulcers in **atypical locations** (e.g., distal duodenum or jejunum).\n    3. Ulcers accompanied by chronic **diarrhea** (excess acid inactivates pancreatic enzymes and damages the intestinal mucosa, leading to malabsorption/steatorrhea).\n    4. Association with **MEN 1 syndrome** (parathyroid hyperplasia, pituitary tumors, pancreatic/gastrinomas).\n  *– **Diagnosis**: Fasting serum gastrin level (markedly elevated, typically >1000 pg/mL) off PPI therapy, confirmed by a positive **secretin stimulation test** (secretin normally inhibits gastrin, but in ZES, it paradoxically *stimulates* a massive release of gastrin).\n  *– **Gastric vs. Duodenal Ulcers**: Gastric ulcers have a risk of malignancy and require repeat endoscopy to document healing. Duodenal ulcers are virtually never malignant and do not routinely require repeat endoscopy if symptoms resolve.\n\n• Therefore, **Zollinger-Ellison syndrome is the correct explanation for a duodenal ulcer that remains refractory to standard PPI therapy due to massive gastrin-driven acid hypersecretion**.",
    image: ""
},
    
    {
        question: "All of the following are true regarding normal physiological changes in pregnancy except:",
        options: ["Cardiac output increases", "Tidal volume increases", "RBC mass decreases", "Plasma volume increases"],
        answer: "RBC mass decreases",
        explanation: "",
        image: "images/Screenshot (520).png"
    },
    
    {
        question: "All of the following respiratory patterns match correctly with disease except:",
        options: ["Pulmonary embolism → Tachypnea", "Asthma → Wheezing", "Staphylococcus pneumonia → Bloody sputum", "COPD → Barrel chest"],
        answer: "Staphylococcus pneumonia → Bloody sputum",
        explanation: "",
        image: "images/Screenshot (521).png"
    },
    
    {
        question: "Vaginal pH in an adult woman is:",
        options: ["2–3", "4–5", "6–7", ">7"],
        answer: "4–5",
        explanation: "",
        image: "images/Screenshot (522).png"
    },
    
    {
        question: "What is the most common causative agent in cellulitis?",
        options: ["Methicillin-sensitive Staphylococcus aureus (MSSA)", "Beta-hemolytic Streptococcus", "Methicillin-resistant Staphylococcus aureus (MRSA)", "Pseudomonas aeruginosa"],
        answer: "Beta-hemolytic Streptococcus",
        explanation: "",
        image: "images/Screenshot (523).png"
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