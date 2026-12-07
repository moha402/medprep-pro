// Constants for HTML elements 
const QUIZ_ID = 'quiz_2021_2nd';
const quizData = [
    
    
     {
        question: "How many kilocalories are in 500 mL of a 5% dextrose (D5W) solution?",
        options: ["20 kcal", "10 kcal", "100 kcal", "200 kca"],
        answer: "100 kcal",
        explanation: "",
        image: "images/Screenshot (750).png"
    },
    
     {
        question: "In patients with metastatic Breast cancer, which of the following sites is most commonly involved?",
        options: ["Lung", "Liver", "Bone", "Brain"],
        answer: "Bone",
        explanation: "",
        image: "images/Screenshot (751).png"
    },
    
    {
        question: "Which of the following panels best describes the neonatal screening tests routinely included in Jordan?",
        options: ["Phenylketonuria + Galactosemia + Congenital hypothyroidism + G6PD deficiency", "Phenylketonuria + Congenital hypothyroidism + G6PD deficiency", "Galactosemia + G6PD deficiency + Cystic fibrosis + congenital adrenal hyperplasia", "Phenylketonuria + Hemoglobinopathies + Congenital hypothyroidism + Biotinidase deficiency"],
        answer: "Phenylketonuria + Congenital hypothyroidism + G6PD deficiency",
        explanation: "",
        image: "images/Screenshot (752).png"
    },
    
     {
        question: "Which of the following secretions contains the highest potassium (K⁺) concentration among the listed options?",
        options: ["Bile", "Pancreatic juice", "Gastric secretion", "Saliva"],
        answer: "Saliva",
        explanation: "",
        image: "images/Screenshot (753).png"
    },
    
     {
        question: "A 43-year-old woman with three children presents after noticing an accidental painless firm lump in her left breast. Which of the following is the most likely diagnosis?",
        options: ["Breast cancer", "Fibroadenoma", "Fat necrosis", "Breast abscess", "Breast cyst"],
        answer: "Breast cancer",
        explanation: "https://justpaste.it/8tdsf/pdf",
        image: "images/Screenshot (754).png"
    },
    
     {
        question: "All of the following arteries supply the stomach except:",
        options: ["Left gastric artery", "Right gastro-epiploic artery", "Short gastric arteries", "Superior mesenteric artery"],
        answer: "Superior mesenteric artery",
        explanation: "",
        image: "https://i.postimg.cc/bJjQxvzj/11-1-2025-1-27-12-PM.png"
    },
    
    {
        question: "In nutritional rickets, which of the following laboratory findings is correct?",
        options: ["Low alkaline phosphatase (ALP)", "High parathyroid hormone (PTH)", "High calcium (Ca)", "High phosphate (PO₄)"],
        answer: "High parathyroid hormone (PTH)",
        explanation: "",
        image: "images/Screenshot (757).png"
    },
    
     {
        question: "A 40-year-old patient presents with 5 months of weight loss, polyuria, and polydipsia. His BMI is 23 kg/m², fasting blood glucose is 380 mg/dL, and HbA1c is 11%. The best initial medication to start is:",
        options: ["Insulin", "Metformin", "Glipizide", "A GLP-1 receptor agonist"],
        answer: "Insulin",
        explanation: "",
        image: "images/Screenshot (758).png"
    },
    
     {
        question: "A young male presents with 18 hours of periumbilical pain which has now migrated to the right iliac fossa. On examination there is tenderness in the right iliac fossa, and his urinalysis shows 4-5 RBCs, with a white blood cell count of 10,000. What is the best next step?",
        options: ["Prepare for appendectomy", "Complete full UTI/renal work-up", "Provide analgesia and observe for 8 hours", "Obtain an abdominal imaging (ultrasound or CT)"],
        answer: "Obtain an abdominal imaging (ultrasound or CT)",
        explanation: "",
        image: "images/Screenshot (759).png"
    },
    
     {
        question: "In the diagnostic work-up of Wilson disease, which one initial test is most commonly ordered?",
        options: ["Liver copper concentration", "Serum ceruloplasmin", "Serum total copper", "24‑hour urinary copper excretion", "Slit‑lamp examination for Kayser–Fleischer ring"],
        answer: "Serum ceruloplasmin",
        explanation: "While 24-hour urinary copper excretion is more reliable in supporting the diagnosis (especially in symptomatic patients), serum ceruloplasmin is typically the first test ordered because: It is inexpensive, widely available, and part of routine blood work. Low ceruloplasmin (<20 mg/dL) is present in ~85–90% of patients with Wilson disease. It serves as a good screening test to prompt further investigation (e.g., 24-hour urine copper, slit-lamp exam, liver biopsy, or genetic testing).",
        image: "images/Screenshot (761).png"
    },
    
    {
        question: "An incomplete abortion (spontaneous pregnancy loss with partial expulsion of products of conception) occurs most commonly during which gestational age range?",
        options: ["0‑6 weeks", "6‑12 weeks", "12‑18 weeks", "20‑24 weeks"],
        answer: "6‑12 weeks",
        explanation: "",
        image: "images/Screenshot (763).png"
    },
    
     {
        question: "All of the following conditions cause hypercalcaemia except:",
        options: ["Primary hyperparathyroidism", "Secondary hyperparathyroidism", "Tertiary hyperparathyroidism", "Vitamin D toxicity", "Malignancy"],
        answer: "Secondary hyperparathyroidism",
        explanation: "",
        image: "images/Screenshot (764).png"
    },
    
     {
        question: "All of the following increase the risk of surgical wound infection except:",
        options: ["Jaundice", "Diabetes mellitus", "Obesity", "Exposure to water after 24 hours of surgery"],
        answer: "Exposure to water after 24 hours of surgery",
        explanation: "",
        image: "images/Screenshot (766).png"
    },
    
     {
        question: "All of the following can cause polyuria except:",
        options: ["Hyperkalemia", "Hypercalcemia", "Diabetes mellitus", "Nephrogenic diabetes insipidus"],
        answer: "Hyperkalemia",
        explanation: "",
        image: "images/Screenshot (767).png"
    },
    
    {
        question: "Which of the following is the most common cause of urinary tract infection (UTI)?",
        options: ["Escherichia coli (E. coli)", "Staphylococcus saprophyticus", "Klebsiella pneumoniae", "Proteus mirabilis"],
        answer: "Escherichia coli (E. coli)",
        explanation: "E. coli is responsible for the majority of uncomplicated community-acquired UTIs.",
        image: ""
    },
    
     {
        question: "A 9-month-old boy is brought to the emergency department with 6 hours of intermittent, intense crying episodes, and drawing his legs up to his abdomen. He had a mild cough two days ago, and now has non-bilious vomiting and a single episode of red-mucus-streaked stool. On exam you palpate a vague sausage-shaped mass in the right upper quadrant and the right lower quadrant feels relatively empty. What is the most likely diagnosis and first-line management?",
        options: ["Mid-gut volvulus; immediate laparotomy", "Necrotizing enterocolitis; IV antibiotics and bowel rest", "Intussusception; ultrasound-guided air (or contrast) enema reduction", "Meckel’s diverticulum with bleeding; technetium scan", "Acute appendicitis; prepare for appendectomy"],
        answer: "Intussusception; ultrasound-guided air (or contrast) enema reduction",
        explanation: "",
        image: "images/Screenshot (768).png"
    },
    
    {
    question: "Which of the following is not an action of angiotensin II?",
    options: [
        "Reduces renin release from the kidney",
        "Promotes proteinuria",
        "Causes vasodilation",
        "Increases plasminogen activator inhibitor-1",
        "Increases aldosterone release"
    ],
    answer: "Causes vasodilation",
    explanation: "**Explanation:**\n\n• The correct answer is **Causes vasodilation**.\n\n• **Angiotensin II** is a potent **vasoconstrictor**, not a vasodilator. It acts primarily on AT1 receptors in the vascular smooth muscle to cause profound systemic vasoconstriction, which significantly increases systemic vascular resistance (SVR) and arterial blood pressure. \n\n• Why the other options are incorrect (as they ARE true physiological or pathophysiological actions of Angiotensin II):\n  • **Reduces renin release from the kidney**: True. Angiotensin II exerts a direct \"short-loop\" negative feedback effect on the juxtaglomerular cells of the kidney, inhibiting further renin secretion to prevent overactivation of the RAAS pathway.\n  • **Promotes proteinuria**: True. Angiotensin II preferentially constricts the **efferent arteriole** of the glomerulus. While this helps maintain the glomerular filtration rate (GFR) in states of low renal perfusion, it significantly increases intraglomerular hydrostatic pressure. Over time, this hyperfiltration and high pressure damage the glomerular basement membrane, promoting proteinuria (which is why ACE inhibitors and ARBs are renoprotective and reduce proteinuria).\n  • **Increases plasminogen activator inhibitor-1 (PAI-1)**: True. Angiotensin II promotes endothelial dysfunction and a prothrombotic state by stimulating the release of PAI-1. PAI-1 inhibits fibrinolysis (clot breakdown), increasing the risk of thrombosis and contributing to vascular remodeling and fibrosis.\n  • **Increases aldosterone release**: True. This is one of its most classic functions. Angiotensin II stimulates the zona glomerulosa of the adrenal cortex to synthesize and secrete aldosterone, which acts on the kidneys to increase sodium reabsorption and potassium excretion.\n\n• **🧠 Exam pearl**: *Angiotensin II & RAAS High-Yield Facts:*\n  *– **Primary Actions of Angiotensin II (via AT1 receptors)**:\n    1. **Vascular**: Potent **vasoconstriction** (increases BP).\n    2. **Adrenal**: Stimulates **aldosterone** release (Na+ retention, K+ loss).\n    3. **Renal**: Constricts **efferent arterioles** (maintains GFR but increases filtration fraction and intraglomerular pressure), directly increases proximal tubule Na+ reabsorption, and inhibits renin release.\n    4. **CNS**: Stimulates the thirst center (dipsogenic effect) and triggers the posterior pituitary to release **ADH (vasopressin)**.\n    5. **Cellular**: Promotes cardiac and vascular **hypertrophy/fibrosis** and increases **PAI-1** (prothrombotic).\n  *– **Clinical Rule**: ACE inhibitors (e.g., lisinopril) and ARBs (e.g., losartan) block the effects of Angiotensin II, leading to vasodilation, decreased aldosterone, and efferent arteriole dilation (which lowers intraglomerular pressure and reduces proteinuria).\n\n• Therefore, **causing vasodilation is the exception, as Angiotensin II is one of the most potent vasoconstrictors in the human body**.",
    image: ""
},
    
     {
        question: "Regarding acute Otitis media, all of the following statements are true except:",
        options: ["It always needs to be treated with antibiotics", "The most common causative organism is Streptococcus pneumoniae", "It may cause otorrhea", "The best first-line antibiotic treatment is Amoxicillin"],
        answer: "It always needs to be treated with antibiotics",
        explanation: "",
        image: "images/Screenshot (770).png"
    },
    
    {
        question: "The most common cause of postpartum hemorrhage (PPH) is:",
        options: ["Uterine atony", "Genital tract lacerations (trauma)", "Retained placental tissue", "Coagulopathy"],
        answer: "Uterine atony",
        explanation: "",
        image: "images/Screenshot (771).png"
    },
    
     {
        question: "Regarding wound healing by primary intention (vs. healing by secondary intention), which of the following statements is true?",
        options: ["There is less abscess formation", "There is less scar formation", "There is more granuloma formation", "The wound takes longer to heal"],
        answer: "There is less scar formation",
        explanation: "",
        image: "images/Screenshot (772).png"
    },
    
     {
        question: "What is the typical length of a nulliparous (never pregnant) adult uterus?",
        options: ["2.5–3.5 cm", "4–6 cm", "6–8 cm", "7–9 cm", "10–12 cm"],
        answer: "7–9 cm",
        explanation: "",
        image: "images/Screenshot (773).png"
    },
    
     {
        question: "A 36-week pregnant woman presents with severe epigastric pain and headache and a blood pressure of 170/100 mmHg. What is the best next step in management?",
        options: ["Urgent cesarean section", "Start antihypertensive medications", "Induce labour for urgent delivery", "Administer magnesium sulfate"],
        answer: "Administer magnesium sulfate",
        explanation: "",
        image: "images/Screenshot (774).png"
    },
    
    {
        question: "Which of the following is not considered part of the normal vaginal flora?",
        options: ["Streptococcus spp.", "Aerobic bacteria (general)", "Treponema spp.", "Candida spp."],
        answer: "Treponema spp.",
        explanation: "",
        image: "images/Screenshot (775).png"
    },
    
     {
        question: "Regarding Organophosphates toxicity, all of the following are true except:",
        options: ["Lacrimation", "Salivation", "Tachycardia", "Pin-point pupils"],
        answer: "Tachycardia",
        explanation: "",
        image: "images/Screenshot (776).png"
    },
    
     {
        question: "After surgery with a closed wound, you are typically allowed to take a shower after how many days?",
        options: ["2 weeks", "5 days", "1 day", "1 week"],
        answer: "1 day",
        explanation: "",
        image: "images/Screenshot (777).png"
    },
    
     {
        question: "Prophylactic antibiotics are indicated in which of the following surgical situations?",
        options: ["Perforated peptic ulcer", "Before a suppurative (i.e., purulent) appendectomy", "Elective incisional hernia repair in a low‑risk patient", "None of the above"],
        answer: "Before a suppurative (i.e., purulent) appendectomy",
        explanation: "",
        image: "images/Screenshot (778).png"
    },
    
    {
        question: "Which of the following cancers has the best prognosis when treated appropriately?",
        options: ["Basal cell carcinoma of the skin", "Prostate cancer", "Breast cancer", "Squamous cell carcinoma of the skin"],
        answer: "Basal cell carcinoma of the skin",
        explanation: "",
        image: "images/Screenshot (779).png"
    },
    
     {
        question: "The Abdominal aorta typically bifurcates into the left and right common iliac arteries at which vertebral level?",
        options: ["L2", "L4", "L6", "S2"],
        answer: "L4",
        explanation: "",
        image: "images/Screenshot (780).png"
    },
    
     {
        question: "Which of the following medications is most likely to cause ototoxicity in children?",
        options: ["Ibuprofen", "Gentamicin", "Amoxicillin", "Acetaminophen"],
        answer: "Gentamicin",
        explanation: "",
        image: "images/Screenshot (781).png"
    },
    
     {
        question: "All of the following can cause ototoxicity except:",
        options: ["Amikacin", "Streptomycin", "Azithromycin", "Gentamicin", "Cisplatin"],
        answer: "Azithromycin",
        explanation: "",
        image: "images/Screenshot (782).png"
    },
    
    {
        question: "A 5-year-old child presents with 8 days of fever, bilateral non-exudative conjunctivitis, strawberry tongue, polymorphous rash, and joint pain. What is the most likely diagnosis?",
        options: ["Scarlet fever", "Kawasaki disease", "Juvenile idiopathic arthritis", "Multisystem inflammatory syndrome in children"],
        answer: "Kawasaki disease",
        explanation: "",
        image: "images/Screenshot (783).png"
    },
    
     {
        question: "A 40-year-old female with a long history of joint pain and myalgia reports morning stiffness lasting more than 2 hours, and her anti-CCP antibody test is positive. What is the most likely diagnosis?",
        options: ["Osteoarthritis", "Rheumatoid Arthritis", "Psoriatic Arthritis", "Systemic Lupus Erythematosus (SLE)"],
        answer: "Rheumatoid Arthritis",
        explanation: "",
        image: "images/Screenshot (784).png"
    },
    
    {
        question: "In the early assessment of Diabetic nephropathy, the earliest detectable sign is:",
        options: ["Elevated serum creatinine", "Reduced glomerular filtration rate (GFR)", "Persistent microalbuminuria (albumin in the urine 30-300 mg/day)", "Overt proteinuria (>300 mg/day)"],
        answer: "Persistent microalbuminuria (albumin in the urine 30-300 mg/day)",
        explanation: "",
        image: "images/Screenshot (785).png"
    },
    
     {
        question: "Regarding Graves’ disease, which of the following statements is false?",
        options: ["It is sometimes preceded by a form of toxic multinodular goiter", "It may cause pretibial (peritibial) myxedema", "Tachycardia is a common feature", "Radioactive iodine uptake is typically increased"],
        answer: "It is sometimes preceded by a form of toxic multinodular goiter",
        explanation: "Graves’ disease is an autoimmune disorder caused by thyroid-stimulating immunoglobulins (TSI) that bind to and activate the TSH receptor, leading to diffuse thyroid enlargement and excess thyroid hormone production (hyperthyroidism). Toxic multinodular goiter (TMNG) and Graves’ disease are distinct causes of hyperthyroidism.",
        image: "images/Screenshot (786).png"
    },
    
    {
        question: "Regarding female puberty, which of the following physical changes is typically the last to occur?",
        options: ["Thelarche", "Pubarche", "Menarche", "Adrenarche"],
        answer: "Menarche",
        explanation: "",
        image: "images/Screenshot (787).png"
    },
    
     {
        question: "The cartilaginous joint located between the left and right pubic bones is called the:",
        options: ["Hip acetabular joint", "Pubic symphysis", "Iliac crest joint", "Sacroiliac joint"],
        answer: "Pubic symphysis",
        explanation: "-**The Pubic symphysis** is a secondary cartilaginous (fibrocartilaginous) joint located in the midline between the bodies of the left and right pubic bones.",
        image: ""
    },
    
     {
        question: "In the context of spontaneous abortion, an inevitable abortion is characterised by all of the following except:",
        options: ["Vaginal bleeding is present", "The cervical os is dilated or open", "No expulsion of products of conception yet", "Closed cervical os"],
        answer: "Closed cervical os",
        explanation: "",
        image: "images/Screenshot (788).png"
    },
    
     {
        question: "Regarding Cushing’s syndrome, which of the following statements is incorrect?",
        options: ["Delayed bone age", "Tall stature", "Hypertension", "Growth retardation"],
        answer: "Tall stature",
        explanation: "**Explanation:** \n\n- Cushing’s syndrome in children typically causes growth retardation, not tall stature. \n- Overexposure to cortisol inhibits growth hormone effects and causes reduced linear growth. \n- Bone age is usually normal or advanced, rather than delayed, in children with Cushing’s syndrome. \n- Hypertension is a common feature of Cushing’s syndrome. \n\n **Therefore**, the statement “tall stature” is incorrect in this context.",
        image: ""
    },
    
    {
        question: "A young male presents with jaundice. His lab results show: total bilirubin 10 mg/dL, direct bilirubin 1.5 mg/dL, hemoglobin 9 g/dL, and a high reticulocyte count. Which of the following is the most likely diagnosis?",
        options: ["Gilbert syndrome", "G6PD deficiency", "Bile duct stone", "Hepatitis"],
        answer: "G6PD deficiency",
        explanation: "",
        image: "images/Screenshot (789).png"
    },
    
     {
        question: "A 65-year-old woman with long-standing osteoarthritis has been taking NSAIDs continuously for several years. She now presents with acute severe epigastric pain. Which of the following is the most likely diagnosis?",
        options: ["Perforated duodenal ulcer", "Gastritis", "Acute pancreatitis", "Gallstone obstruction"],
        answer: "Perforated duodenal ulcer",
        explanation: "",
        image: "images/Screenshot (790).png"
    },
    
     {
        question: "Regarding Celiac disease, all of the following are true except:",
        options: ["If anti-tissue transglutaminase (anti tTG) is positive, no need for biopsy", "Short stature may be the only symptom", "Patients can eat potato and rice", "Their gluten-free diet should be life-long"],
        answer: "If anti-tissue transglutaminase (anti tTG) is positive, no need for biopsy",
        explanation: "",
        image: "images/Screenshot (791).png"
    },
    
     {
        question: "A male patient presents with coffee-ground hematemesis. Which of the following is the most likely diagnosis?",
        options: ["Esophageal varices", "Gastric carcinoma", "Duodenal peptic ulcer", "Mallory-Weiss tear"],
        answer: "Duodenal peptic ulcer",
        explanation: "",
        image: "images/Screenshot (792).png"
    },
    
    {
        question: "In Celiac disease, which of the following nutrients is most commonly impaired in absorption?",
        options: ["Calcium", "Iron", "Vitamin B₁₂", "Folic acid"],
        answer: "Iron",
        explanation: "",
        image: "images/Screenshot (793).png"
    },
    
     {
        question: "Regarding reactionary hemorrhage, which one of the following statements is false?",
        options: ["It is arterial in origin", "It occurs within 24 hours after surgery", "It can occur after giving IV fluids or when a clot is dislodged", "It is caused by an infection"],
        answer: "It is caused by an infection",
        explanation: "**Explanation:** \n\n- Reactionary (or reactive) hemorrhage typically occurs within the first 24 hours after surgery. \n- It is often due to slipped ligatures, dislodgement of postoperative clots, or rise in blood pressure/vasodilation after initial intraoperative hypotension. \n- Although it can be arterial or venous, the key is the early timing rather than infection. \n- The statement that it is caused by an infection is false—post-operative bleeding caused by infection is characteristic of secondary hemorrhage, which occurs later (days to weeks after surgery).",
        image: "images/Screenshot (795).png"
    },
    
     {
        question: "A young female presents with epistaxis, widespread purpura and ecchymosis, and a platelet count of 8,000/µL with otherwise normal white cells and hemoglobin levels. What is the most likely diagnosis?",
        options: ["Immune Thrombocytopenia (ITP)", "Factor V Leiden mutation", "Henoch–Schönlein purpura", "Measles"],
        answer: "Immune Thrombocytopenia (ITP)",
        explanation: "",
        image: "images/Screenshot (796).png"
    },
    
     {
        question: "For the management of Guillain–Barré syndrome, which of the following treatments is best?",
        options: ["Corticosteroids", "Plasmapheresis (plasma exchange)", "Oral prednisone", "Intravenous immunoglobulin (IVIG)"],
        answer: "Intravenous immunoglobulin (IVIG)",
        explanation: "**Explanation:** \n\n Clinical studies show that IVIG and plasmapheresis are the two main effective therapies for Guillain–Barré syndrome. \n\n- IVIG is often preferred because it is easier to administer and has fewer complications compared with plasmapheresis.\n- Corticosteroids alone (oral or IV) have not been shown to improve outcomes in Guillain–Barré syndrome and are not standard of care. ",
        image: ""
    },
    
    {
        question: "All of the following can cause unconjugated (indirect) non-hemolytic hyperbilirubinaemia except:",
        options: ["Gilbert syndrome", "Crigler–Najjar syndrome", "Dubin–Johnson syndrome", "Wilson disease"],
        answer: "Dubin–Johnson syndrome",
        explanation: "",
        image: "images/Screenshot (797).png"
    },
    
     {
        question: "A young male presents with sudden onset severe sharp chest pain, a systolic murmur heard in his back, high blood pressure, and a weak femoral pulse. What is the most likely diagnosis?",
        options: ["Acute pericarditis", "Pulmonary embolism", "Acute aortic dissection", "Isolated aortic stenosis"],
        answer: "Acute aortic dissection",
        explanation: "",
        image: "images/Screenshot (798).png"
    },
    
    {
        question: "Which one of the following is an indicator of exposure (past or current) to Hepatitis B infection?",
        options: ["HBsAg", "HBeAg", "Anti-HBc", "Anti-HBs"],
        answer: "Anti-HBc",
        explanation: "",
        image: "images/Screenshot (799).png"
    },
    
     {
        question: "In developmental dysplasia of the hip (DDH), all of the following are risk factors except:",
        options: ["More common in the left hip", "More common in the first-born child", "More common in breech presentation", "More common in oligohydramnios", "More common in males"],
        answer: "More common in males",
        explanation: "**Explanation:** \n\n- DDH is significantly more common in **females** than in males. \n- It more frequently affects the left hip. \n- First-born status is a known risk factor, likely due to tighter uterine conditions. \n- Breech presentation is a strong risk factor. \n- Oligohydramnios is also associated with increased risk. \n\n Therefore, “more common in males” is the false statement among the options.   ",
        image: ""
    },
    
    {
        question: "Which of the following is not a cause of high-anion gap metabolic acidosis?",
        options: ["Renal tubular acidosis type 2", "Renal failure", "Lactic acidosis", "Alcohol (keto)acidosis"],
        answer: "Renal tubular acidosis type 2",
        explanation: "\u2705 **Explanation:**\r\nHigh-anion gap metabolic acidosis (HAGMA) occurs when there is an accumulation of unmeasured anions in the blood. The anion gap is calculated as:\r\n\r\n\r\nAnion Gap = Na\u207A \u2013 (Cl\u207B + HCO\u2083\u207B)\r\nNormal range: 8\u201312 mEq\/L (some labs use 10\u201320)\r\n\r\nA high anion gap (>12\u201320) indicates the presence of excess organic acids (e.g., lactate, ketones, toxins).\r\n\r\n**Let\u2019s evaluate each option:**\r\n**A.** Renal tubular acidosis type 2 (Proximal RTA)\r\nMechanism: Impaired bicarbonate reabsorption in the proximal tubule \u2192 bicarbonate wasted in urine\r\nResult: Normal anion gap metabolic acidosis (also called hyperchloremic metabolic acidosis)\r\n\u274C NOT a cause of high-anion gap acidosis \u2192 This is the correct answer\r\n\r\n\r\n**B.** Renal failure (Uremia)\r\nMechanism: Kidneys fail to excrete acids (phosphates, sulfates, etc.) \u2192 accumulation of unmeasured anions\r\nResult: Classic high-anion gap metabolic acidosis\r\n\u2705 Cause of HAGMA\r\n\r\n\r\n**C.** Lactic acidosis\r\nMechanism: Excess lactate production (e.g., hypoxia, sepsis, shock)\r\nLactate is an unmeasured anion\r\n\u2705 Classic cause of HAGMA\r\n\r\n\r\n**D.** Alcohol (keto)acidosis\r\nMechanism: Ethanol metabolism \u2192 increased NADH \u2192 inhibits gluconeogenesis \u2192 promotes ketogenesis \u2192 accumulation of beta-hydroxybutyrate and acetoacetate (unmeasured anions)\r\n\u2705 Classic cause of HAGMA (often seen in alcoholic ketoacidosis or starvation)\r\n\r\n\r\n**Mnemonic for HAGMA:**\r\n\r\nUse **MUDPILES** or **KULT** to remember causes:\r\n\r\n**M**ethanol\r\n**U**remia\r\n**D**iabetic ketoacidosis\r\n**P**ropylene glycol \/ **P**araldehyde\r\n**I**ron \/ **I**nborn errors\r\n**L**actic acidosis\r\n**E**thylene glycol\r\n**S**alicylates",
        image: ""
    },
    
     {
        question: "All of the following are causes of metabolic acidosis except:",
        options: ["Vomiting with mild dehydration", "Lactic acidosis", "Renal failure", "Alcohol (keto)acidosis"],
        answer: "Vomiting with mild dehydration",
        explanation: "**Explanation:** \n\n- Vomiting most commonly causes a metabolic alkalosis, not acidosis, due to the loss of stomach acid (HCl). \n- Lactic acidosis (B), renal failure (C), and alcohol ketoacidosis (D) are all well-recognized causes of metabolic acidosis.",
        image: ""
    },
    
     {
        question: "All of the following can cause disseminated intravascular coagulation (DIC) except:",
        options: ["Placental abruption", "Amniotic fluid embolism", "Septic abortion", "Threatened abortion"],
        answer: "Threatened abortion",
        explanation: "**Explanation:** \n\n- DIC in obstetrics is most commonly triggered by severe conditions that lead to massive tissue factor release or endothelial damage, such as placental abruption, amniotic fluid embolism, or septic abortion. \n- **A threatened abortion** (e.g., bleeding in early pregnancy with a closed cervix) is not typically associated with the massive coagulant activation needed to cause DIC. There’s no large-scale release of tissue factor or widespread endothelial disruption in a simple threatened abortion.",
        image: ""
    },
    
     {
        question: "Regarding the management of diabetic ketoacidosis (DKA), which one of the following statements is correct?",
        options: ["Add dextrose when blood sugar reaches 300 mg/dL", "Rehydrate with normal saline during the first 12 hours", "Give sodium bicarbonate if pH is less than 7.2", "Replace potassium only if it is low", "Give a bolus of rapid insulin"],
        answer: "Rehydrate with normal saline during the first 12 hours",
        explanation: "**Let\u2019s evaluate each option:**\r\n**1. Rehydration with normal saline in first 12h** \u2192 \u2705 **CORRECT**\r\nFluid resuscitation is the first and most critical step in DKA management.\r\nIsotonic saline (0.9% NaCl) is the fluid of choice initially.\r\nTypical regimen:\r\n1\u20132 L in the first 1\u20132 hours, then\r\n250\u2013500 mL\/h over the next 8\u201312 hours, adjusted based on hydration status and electrolytes.\r\nGoal: restore intravascular volume, improve perfusion, and lower blood glucose.\r\n**2. Add dextrose when blood sugar reaches 300** \u2192 \u274C **INCORRECT**\r\nDextrose (usually 5% or 10%) is added when blood glucose drops to ~200\u2013250 mg\/dL (not 300).\r\nRationale: Insulin must be continued to clear ketones, but dextrose is needed to prevent hypoglycemia while allowing insulin to resolve ketosis.\r\n**3. Give NaHCO\u2083 if pH < 7.2** \u2192 \u274C **GENERALLY NOT RECOMMENDED**\r\nBicarbonate therapy is controversial and not routinely recommended.\r\nGuidelines (e.g., ADA) suggest bicarbonate only if pH < 6.9, and even then, evidence of benefit is weak.\r\nRisks: paradoxical CNS acidosis, hypokalemia, impaired oxygen delivery.\r\npH < 7.2 alone is NOT an indication for bicarbonate.\r\n**4. Replace K\u207A only if it is low** \u2192 \u274C **INCORRECT**\r\nTotal body potassium is depleted in DKA (due to osmotic diuresis), even if serum K\u207A appears normal or high.\r\nInsulin drives K\u207A into cells, which can cause severe hypokalemia.\r\nPotassium replacement should begin early\u2014once serum K\u207A is <5.2 mEq\/L and urine output is adequate\u2014even if serum K\u207A is in the normal range.\r\nIf K\u207A is <3.3 mEq\/L, insulin should be delayed until K\u207A is repleted.\r\n**5. Bolus of rapid insulin** \u2192 \u274C **NOT RECOMMENDED**\r\nNo IV bolus of insulin is needed.\r\nStandard of care: continuous IV infusion of regular insulin at 0.1 units\/kg\/h after initial fluid resuscitation.\r\nA bolus does not improve outcomes and may increase hypoglycemia or hypokalemia risk.",
        image: ""
    },
    
    {
        question: "In a patient with euvolemic hyponatremia, which of the following is the most likely diagnosis?",
        options: ["SIADH", "Heart failure", "Nephrotic syndrome", "Cirrhosis"],
        answer: "SIADH",
        explanation: "The **syndrome of inappropriate antidiuretic hormone secretion (SIADH)** is the most common cause of euvolemic (normovolemic) hypotonic hyponatremia.\n -Other causes in the choices are hypervolemic not euvolemic.  ",
        image: "images/Screenshot (802).png"
    },
    
     {
        question: "All of the following conditions can cause an increased JVP (jugular venous pressure) except:",
        options: ["Hypovolemic shock", "Cardiac tamponade", "Pulmonary embolism (PE)", "Tension pneumothorax"],
        answer: "Hypovolemic shock",
        explanation: "",
        image: "images/Screenshot (803).png"
    },
    
     {
        question: "A 30-year-old woman suddenly develops dizziness, difficulty breathing, and a diffuse itchy rash about 5 minutes after eating at a restaurant. In the ED, her blood pressure is 70/40 mmHg, her pulse is 135 bpm, and she has marked swelling of her lips and tongue. What is the best immediate treatment?",
        options: ["Oxygen via face mask", "Intravenous hydrocortisone", "Intramuscular epinephrine (1:1000) into the anterolateral thigh", "Intravenous diphenhydramine"],
        answer: "Intramuscular epinephrine (1:1000) into the anterolateral thigh",
        explanation: "",
        image: "images/Screenshot (804).png"
    },
    
     {
        question: "In a patient with severe asthma exacerbation, the most appropriate emergent therapy is:",
        options: ["Adrenaline (epinephrine)", "Short-acting β₂-agonist", "Intravenous theophylline", "Cromolyn sodium", "Oxygen by nasal cannula"],
        answer: "Short-acting β₂-agonist",
        explanation: "Rapid-acting inhaled β₂-agonists are the **first-line treatment** in acute severe asthma to rapidly reverse bronchospasm.",
        image: "images/Screenshot (805).png"
    },
    
    {
        question: "In a patient with liver cirrhosis, all of the following are risk (precipitating) factors for hepatic encephalopathy except:",
        options: ["Pneumonia", "Sedation", "Hypokalemia", "Constipation", "Hypertension"],
        answer: "Hypertension",
        explanation: "**Hepatic encephalopathy (HE)** is a neuropsychiatric syndrome that occurs in patients with acute or chronic liver failure, especially cirrhosis. It results from the accumulation of toxins (especially ammonia) in the bloodstream due to impaired liver clearance and portosystemic shunting.",
        image: "images/Screenshot (806).png"
    },
    
     {
        question: "What is the average blood loss in a normal vaginal delivery?",
        options: ["150 mL", "200 mL", "500 mL", "1000 mL"],
        answer: "500 mL",
        explanation: "",
        image: "images/Screenshot (807).png"
    },
    
     {
        question: "Proteinuria is a significant or useful indicator in all of the following except:",
        options: ["Preeclampsia", "Urinary Tract Infection (UTI)", "Nephrotic syndrome", "Gestational diabetes"],
        answer: "Gestational diabetes",
        explanation: "",
        image: "images/Screenshot (808).png"
    },
    
     {
        question: "What is the most common hereditary bleeding disorder?",
        options: ["Hemophilia A", "Hemophilia B", "von Willebrand disease", "Factor XI deficiency"],
        answer: "von Willebrand disease",
        explanation: "**Explanation:**\n\n• The correct answer is **Von Willebrand disease**.\n\n• **Von Willebrand disease (vWD)** is the most common inherited bleeding disorder, affecting approximately 1% of the general population. It is caused by a quantitative deficiency (Type 1 and Type 3) or qualitative defect (Type 2) of von Willebrand factor (vWF). vWF plays two crucial roles in hemostasis: it mediates platelet adhesion to the injured subendothelium (primary hemostasis) and acts as a carrier protein for Factor VIII, protecting it from rapid degradation in the circulation (secondary hemostasis).\n\n• Why the other options are incorrect:\n  • **Hemophilia A**: False. While Hemophilia A (Factor VIII deficiency) is the most common *severe* inherited bleeding disorder and the second most common overall, it is far less prevalent than vWD (affecting roughly 1 in 5,000 male births). It is an X-linked recessive disorder, whereas most types of vWD are autosomal dominant.\n  • **Hemophilia B**: False. Hemophilia B (Factor IX deficiency, or Christmas disease) is much rarer than Hemophilia A, affecting about 1 in 30,000 male births. It is also X-linked recessive.\n  • **Factor XI deficiency**: False. Also known as Hemophilia C, this is a rare autosomal recessive bleeding disorder that is most commonly seen in individuals of Ashkenazi Jewish descent. \n\n• **🧠 Exam pearl**: *Inherited Bleeding Disorders High-Yield Facts:*\n  *– **Von Willebrand Disease (vWD)**:\n    *  **Most common** inherited bleeding disorder.\n    *  **Inheritance**: Usually autosomal dominant (Type 1, 2) or autosomal recessive (Type 3).\n    *  **Clinical Presentation**: Mucocutaneous bleeding (e.g., frequent epistaxis, easy bruising, menorrhagia, bleeding after dental extractions).\n    *  **Lab Findings**: Prolonged bleeding time (or PFA-100), normal or mildly prolonged aPTT (due to low Factor VIII), normal PT, normal platelet count.\n    *  **Treatment**: Desmopressin (DDAVP) for mild cases (releases stored vWF from endothelial cells), vWF-containing concentrates for severe cases.\n  *– **Hemophilia A & B**:\n    *  **Inheritance**: X-linked recessive (primarily affects males).\n    *  **Clinical Presentation**: Deep tissue bleeding, such as hemarthroses (bleeding into joints) and intramuscular hematomas.\n    *  **Lab Findings**: Prolonged aPTT, normal PT, normal bleeding time, normal platelet count.\n    *  **Treatment**: Recombinant Factor VIII (for A) or Factor IX (for B) replacement.\n\n• Therefore, **Von Willebrand disease is the most common hereditary bleeding disorder**.",
        image: "images/Screenshot (809).png"
    },
    
    {
        question: "A 55-year-old man suddenly develops crushing, central chest pain while at rest. He appears anxious, diaphoretic, and slightly short of breath. His blood pressure is 140/90 mmHg, pulse 95 bpm, and his oxygen saturation is 97% on room air. What is the most important first medication you should give him?",
        options: ["Sublingual nitroglycerin", "Chewable aspirin", "Intravenous morphine", "High-flow oxygen"],
        answer: "Chewable aspirin",
        explanation: "",
        image: "images/Screenshot (811).png"
    },
    
     {
        question: "Presenting fetal skull diameters: all of the following are correct except:",
        options: ["Suboccipitobregmatic ≈ 9.5 cm", "Submentobregmatic ≈ 9.5 cm", "Mentovertical ≈ 11.5 cm", "Submentovertical ≈ 11.5 cm"],
        answer: "Mentovertical ≈ 11.5 cm",
        explanation: "According to Myles\u2019 Textbook for Midwives, the mento-vertical diameter (chin to the vertex) is ~13.5 cm, not 11.5 cm.",
        image: "images/fetal-diameters-for-labour.jpg"
    },
    
    {
        question: "In exocrine pancreatic insufficiency, which of the following fat-soluble vitamins is least likely to be deficient?",
        options: ["Vitamin K", "Vitamin A", "Vitamin E", "Vitamin D"],
        answer: "Vitamin K",
        explanation: "",
        image: "images/Screenshot (812).png"
    },
    
     {
        question: "All of the following can cause bloody diarrhea except:",
        options: ["Salmonella", "Campylobacter", "Shigella", "Cholera","Amebiasis"],
        answer: "Cholera",
        explanation: "Cholera typically causes **profuse watery diarrhea** rather than bloody stools.",
        image: ""
    },
    
    {
        question: "Infant mortality rate is defined as:",
        options: ["The number of stillbirths per 1,000 total births", "The number of deaths of children under 1 year old per 1,000 live births", "The number of deaths under 28 days of age per 1,000 live births", "The number of deaths of children under 5 years old per 1,000 live births"],
        answer: "The number of deaths of children under 1 year old per 1,000 live births",
        explanation: "**Explanation:**\r\n**Infant mortality rate (IMR)** is a key public health indicator that measures the number of deaths of infants under one year of age per 1,000 live births in a given year.\r\n\r\n- **Includes:** All deaths from birth up to exactly 12 months of age \u2192 This encompasses both neonatal deaths (0\u201327 days) and post-neonatal deaths (28 days to 1 year)\r\n- **Excludes:** Stillbirths, fetal deaths, or deaths after 1 year",
        image: "images/Screenshot (813).png"
    },
    
     {
        question: "All of the following are examples of multifactorial (polygenic + environmental) inheritance except:",
        options: ["Diabetes mellitus (type 2)", "Congenital pyloric stenosis", "Achondroplasia", "Congenital hypothyroidism"],
        answer: "Achondroplasia",
        explanation: "**Achondroplasia** is the most common cause of disproportionate dwarfism, driven by a gain-of-function mutation in the **FGFR3** (*Fibroblast Growth Factor Receptor 3*) gene on chromosome **4p16.3**:\n\n" +
                 "* **Genetics & Pathophysiology:** **Autosomal dominant** (100% penetrance), with **~80% occurring via sporadic (*de novo*) mutations** strongly associated with **advanced paternal age**. Constitutive FGFR3 activation inhibits chondrocyte proliferation in the epiphyseal growth plate, impairing **endochondral ossification** (long bones, skull base) while sparing **intramembranous ossification** (calvarium, clavicles, trunk).\n" +
                 "* **Clinical Features:** **Rhizomelic shortening** (proximal femur/humerus shorter than distal segments), **macrocephaly with frontal bossing**, midface hypoplasia with depressed nasal bridge, **trident hand** (divergent 3rd and 4th digits), exaggerated **lumbar lordosis**, **genu varum** (bowlegs), and **normal intelligence**.\n" +
                 "* **High-Yield Complications:** **Foramen magnum stenosis** in infants (cervicomedullary compression, central apnea—screen with neuroimaging/sleep study), **lumbar spinal stenosis** in adults (neurogenic claudication), obstructive sleep apnea, and recurrent otitis media.\n" +
                 "* **Management:** Multidisciplinary surveillance using **achondroplasia-specific growth charts**, surgical decompression for symptomatic foramen magnum or spinal stenosis, and **vosoritide** (a C-type natriuretic peptide analog that counteracts FGFR3 signaling in children with open growth plates).",
        image: "images/Screenshot (815).png"
    },
    
     {
        question: "Which of the following is a live attenuated vaccine?",
        options: ["MMR", "Rabies vaccine", "DTP", "Influenza"],
        answer: "MMR",
        explanation: "",
        image: "images/Screenshot (816).png"
    },
    
     {
        question: "In a normal human somatic cell, the number of autosomes is:",
        options: ["22", "23", "44", "46"],
        answer: "44",
        explanation: "",
        image: "images/Screenshot (817).png"
    },
    
    {
        question: "All of the following are parts of the pudendum except:",
        options: ["Perineum", "Anus", "Vestibular fossa", "Clitoris", "Urethral os"],
        answer: "Anus",
        explanation: "",
        image: "images/Screenshot (818).png"
    },
    
     {
        question: "According to the latest ACLS (2020) guidelines, in a patient with ventricular fibrillation (VF) and no immediately available defibrillator, what should you do?",
        options: ["Wait for defibrillator — no CPR until then", "Start high-quality CPR until the defibrillator is available", "Give a precordial thump instead of CPR", "Administer IV epinephrine immediately before CPR"],
        answer: "Start high-quality CPR until the defibrillator is available",
        explanation: "",
        image: "images/Screenshot (819).png"
    },
    
     {
        question: "All of the following are cyanotic congenital heart diseases except:",
        options: ["Atrioventricular septal defect (AVSD)", "Tetralogy of Fallot", "Hypoplastic left heart syndrome", "Transposition of the great arteries"],
        answer: "Atrioventricular septal defect (AVSD)",
        explanation: "AVSD is generally classified as an **acyanotic** heart defect (left-to-right shunt) in many cases.",
        image: "images/Screenshot (820).png"
    },
    
     {
        question: "All of the following can cause a systolic murmur except:",
        options: ["Aortic regurgitation", "Mitral regurgitation", "Aortic stenosis", "Ventricular septal defect"],
        answer: "Aortic regurgitation",
        explanation: "",
        image: "images/Screenshot (821).png"
    },
    
    {
        question: "A trauma patient develops persistent hypotension that does not respond to intravenous fluid resuscitation. All of the following could be causes except:",
        options: ["Myocardial infarction", "Air embolism", "Intracerebral hemorrhage", "Tension pneumothorax", "Cardiac tamponade"],
        answer: "Intracerebral hemorrhage",
        explanation: "",
        image: "images/Screenshot (822).png"
    },
    
     {
        question: "A young male complains of pain during defecation, especially when constipated. The pain continues for about 30 minutes after defecation and has been present for 2 years, with periods of improvement and worsening. On examination, there is a nodule in the posterior aspect of the anal canal. What is the most likely diagnosis?",
        options: ["Hemorrhoid", "Abscess", "Chronic anal fissure", "Fistula"],
        answer: "Chronic anal fissure",
        explanation: "**Key Clinical Clues:**\n\n- Pain during defecation, worsened by constipation. \n- Pain persists for ~30 minutes after bowel movement. \n- Chronic course (2 years) with relapsing-remitting symptoms. \n- Nodule in the posterior anal canal → likely a sentinel pile (skin tag). \n\nThese features are **classic** for a **chronic anal fissure.**",
        image: "images/Screenshot (823).png"
    },
    
     {
        question: "All are true about abruptio placentae (placental abruption) except:",
        options: ["Chronic hypertension is a risk factor", "Trauma to the abdomen can cause it", "Smoking increases the risk", "Hypertension can never be the cause of it"],
        answer: "Hypertension can never be the cause of it",
        explanation: "**Major Causes and Risk Factors for Placental Abruption**\n1. Trauma.\n2. Hypertensive Disorders of Pregnancy. \n3. Substance Use like Cigarette smoking, Cocaine, or amphetamine use.\n4.  Premature Rupture of Membranes (PROM) & Polyhydramnios. \n5. Multigravida (especially >3 pregnancies)/ Advanced Maternal Age (Age >35 years). \n6. Previous Placental Abruption. \n7. Thrombophilias and Coagulopathies. \n8. Uterine Anomalies (Bicornuate uterus, fibroids). \n9. Short Umbilical Cord. ",
        image: ""
    },
    
     {
        question: "All are true about ulcer edges except:",
        options: ["Sloping — healing ulcer", "Punched-out — syphilis", "Undermined — TB", "Rolled — basal cell carcinoma", "Everted — TB"],
        answer: "Everted — TB",
        explanation: "",
        image: "https://i.postimg.cc/sf8qDbYh/536272021-1307022400786083-5805662710015770190-n.jpg"
    },
    
    {
        question: "Colostrum contains all of the following except:",
        options: ["High immunoglobulins (e.g., IgA, IgG)", "White blood cells", "High lactose (sugar) content", "Lactoferrin"],
        answer: "High lactose (sugar) content",
        explanation: "**Colostrum** is the **first milk** produced by the mammary glands during late pregnancy and the initial days after childbirth (days 1–5). It is thick, yellowish, and rich in immune and growth factors — tailored to meet the newborn’s needs.",
        image: "images/Screenshot (826).png"
    },
    
     {
        question: "Breast milk contains all of the following except:",
        options: ["Lactoferrin", "Complement", "Lysozyme", "High levels of neutrophils"],
        answer: "High levels of neutrophils",
        explanation: "- While breast milk does contain white blood cells (leukocytes), the majority are **macrophages (~80%)**, not neutrophils. \n- Their count **decreases** rapidly as milk matures, especially after the colostrum phase.",
        image: "images/Screenshot (827).png"
    },
    
    {
        question: "Fine-needle aspiration (FNA) can reliably diagnose all of the following except:",
        options: ["Papillary thyroid carcinoma", "Medullary thyroid carcinoma", "Anaplastic thyroid carcinoma", "Follicular carcinoma"],
        answer: "Follicular carcinoma",
        explanation: "",
        image: "images/Screenshot (828).png"
    },
    
     {
        question: "Suture type associated with the highest rate of infection is:",
        options: ["Silk", "Nylon", "Polypropylene", "Polyethylene"],
        answer: "Silk",
        explanation: "",
        image: "images/Screenshot (829).png"
    },
    
    {
        question: "Regarding physiological jaundice in a newborn, which one is correct:",
        options: ["It usually appears within the first 24 hours of life", "It is mostly due to conjugated bilirubin", "It peaks around days 3–5 (in term infants)", "It always requires phototherapy"],
        answer: "It peaks around days 3–5 (in term infants)",
        explanation: "",
        image: "images/Screenshot (830).png"
    },
    
     {
        question: "Regarding Streptococcus, all are true except:",
        options: ["They are Gram-positive", "All don’t respond to penicillins", "They can release streptokinase", "They are catalase-negative"],
        answer: "All don’t respond to penicillins",
        explanation: "",
        image: "images/Screenshot (831).png"
    },
    
     {
        question: "Which of the following statements about the diagnosis of cystic fibrosis (CF) is correct?",
        options: ["A sweat chloride concentration ≥ 60 mmol/L on one test is sufficient for diagnosis, regardless of genetic testing.", "Genetic testing for two CF-causing CFTR mutations is not needed if the sweat test is clearly positive.", "In cases with an intermediate sweat chloride result, further testing such as nasal potential difference or intestinal current measurement may be required.", "A normal sweat chloride (< 30 mmol/L) excludes CF in all cases."],
        answer: "In cases with an intermediate sweat chloride result, further testing such as nasal potential difference or intestinal current measurement may be required.",
        explanation: "",
        image: "images/Screenshot (832).png"
    },
    
     {
        question: "Drugs that improve survival in heart failure include all of the following except:",
        options: ["Digoxin", "Spironolactone", "Valsartan", "Carvedilol", "Enalapril"],
        answer: "Digoxin",
        explanation: "",
        image: "images/Screenshot (833).png"
    },
    
    {
        question: "Indication for herniotomy is:",
        options: ["Direct hernia", "Children", "Femoral hernia", "Incisional hernia", "Diaphragmatic hernia"],
        answer: "Children",
        explanation: "Herniotomy refers to the surgical removal (ligation and excision) of the hernial sac without repairing the posterior wall of the inguinal canal. It is primarily indicated in children.",
        image: "images/Screenshot (834).png"
    },
    
     {
        question: "A 23‑day-old boy presents with fever for 4 hours and no obvious source. What is the most appropriate next step?",
        options: ["Do a septic work-up and send him home with oral antibiotics, then re-evaluate the next day", "Do a septic work-up and send him home on cefixime, with outpatient follow-up", "Admit to hospital for a full septic work-up and start empiric IV antibiotics", "Reassess after observation in the ED for a few more hours — if he looks well, discharge"],
        answer: "Admit to hospital for a full septic work-up and start empiric IV antibiotics",
        explanation: "**Explanation:**\r\n\r\n- Infants **under 28 days old** with fever are considered high risk for serious bacterial infection and should undergo a **full sepsis evaluation** (blood, urine, CSF cultures) and be admitted. \r\n\r\n- Multiple guidelines recommend hospital admission for IV antibiotics in this age group. \r\n\r\n- Even if the infant appears well, physical exam alone does not reliably exclude serious bacterial infection in neonates.",
        image: ""
    },
    
     {
        question: "Least common risk factor for ectopic pregnancy is:",
        options: ["Tubal surgery", "Pelvic infection (PID)", "Hydatidiform mole", "Previous ectopic pregnancy"],
        answer: "Hydatidiform mole",
        explanation: "",
        image: "images/Screenshot (835).png"
    },
    
     {
        question: "A patient whose mother has type 1 diabetes and whose sister has hypothyroidism, now presents with diarrhea and abdominal pain. What is the best initial diagnostic test?",
        options: ["Endoscopy with duodenal biopsy", "Anti‑tTG IgA", "Anti–endomysial antibody (EMA) IgA", "HLA-DQ2/DQ8 genetic testing"],
        answer: "Anti‑tTG IgA",
        explanation: "**Celiac disease** is the top suspected diagnosis because chronic **diarrhea and abdominal pain** (classic malabsorptive GI symptoms) occur alongside a strong **first-degree family history of autoimmune endocrinopathies** (**type 1 diabetes mellitus** and **autoimmune hypothyroidism**). These conditions frequently cluster together due to shared genetic susceptibility—specifically the **HLA-DQ2 and HLA-DQ8** haplotypes on chromosome 6—making patients with personal or family autoimmune thyroid disease or T1DM significantly more likely to develop immune-mediated gluten enteropathy.\n\n" +
                 "**IgA anti-tissue transglutaminase (anti-tTG IgA)**—ordered alongside **total serum IgA** while the patient remains on a gluten-containing diet—is the **best initial diagnostic test**:\n\n" +
                 "* **Anti‑tTG IgA (Correct — best initial test):** Offers the optimal balance of high sensitivity (~95–98%), high specificity (~95%), low cost, and wide availability as the first-line screen. Total serum IgA is measured simultaneously to rule out **selective IgA deficiency** (which occurs in ~2–3% of celiac patients and causes false-negative IgA serologies).\n" +
                 "* **Endoscopy with duodenal biopsy (Incorrect — gold standard, not initial):** Performed **after** positive serology (or despite negative serology if clinical suspicion stays high) to confirm diagnosis via **villous atrophy**, crypt hyperplasia, and increased intraepithelial lymphocytes.\n" +
                 "* **Anti–endomysial antibody / EMA IgA (Incorrect):** Carries the highest specificity (> 99%), but is expensive, labor-intensive (indirect immunofluorescence), and operator-dependent, reserving it as a secondary confirmatory serology.\n" +
                 "* **HLA-DQ2/DQ8 genetic testing (Incorrect):** Useful mainly to **exclude** celiac disease in equivocal cases (nearly 100% negative predictive value), but poor for initial screening because ~30–40% of the general population carries HLA-DQ2/DQ8 without ever developing the disease.",
        image: "images/Screenshot (836).png"
    },
    
    {
        question: "Which hormone primarily increases the growth of breast ducts?",
        options: ["Progesterone", "β-hCG", "Growth hormone (GH)", "Estrogen"],
        answer: "Estrogen",
        explanation: "**Explanation:**\n\n- Estrogen is the main driver of ductal elongation and branching in mammary (breast) development. \r\n\r\n- Growth hormone (GH), via IGF\u20111, also contributes to ductal development and works synergistically with estrogen. \r\n\r\n- Progesterone plays a role as well, particularly in branching and side\u2011branching, but it is less central than estrogen for primary duct growth. \r\n\r\n\- u03B2\u2011hCG is not a major physiological hormone involved in normal ductal growth in breast development.",
        image: ""
    },
    
     {
        question: "Which of the following is most consistent with a diagnosis of primary hypothyroidism?",
        options: ["Low TSH, low free T4", "Normal TSH, low free T4", "High TSH, low free T4", "High TSH, high free T4"],
        answer: "High TSH, low free T4",
        explanation: "**Explanation:** \n\n- Primary hypothyroidism is due to dysfunction of the thyroid gland itself. \n- In this condition, **TSH is elevated** because the pituitary is trying to stimulate the underactive thyroid. \n- The **free T4 (thyroxine)** is low in overt (clinical) primary hypothyroidism. \n- Subclinical hypothyroidism is when TSH is elevated but free T4 remains normal.  ",
        image: ""
    },
    
     {
        question: "What is the most common cause (MCC) of amenorrhea?",
        options: ["Pregnancy", "Polycystic ovary syndrome (PCOS)", "Hypothalamic amenorrhea", "Hyperprolactinemia"],
        answer: "Pregnancy",
        explanation: "",
        image: "images/Screenshot (838).png"
    },
    
     {
        question: "Which of the following is NOT typically considered an indication for vaginal delivery?",
        options: ["A term fetus with cephalic presentation", "Delivery through the birth canal (vagina)", "A breech presentation", "A term fetus without requirement for episiotomy"],
        answer: "A breech presentation",
        explanation: "",
        image: "images/Screenshot (839).png"
    },
    
    {
        question: "Which of the following is NOT a standard indication for initiating dialysis (renal replacement therapy)?",
        options: ["Anuria / oliguria", "Persistent hypercalcemia", "Severe metabolic acidosis", "Volume (fluid) overload", "BUN 35 mmol/L"],
        answer: "Persistent hypercalcemia",
        explanation: "**Hypercalcemia** is not typically managed by dialysis as first-line therapy.\n\n**Main treatments:**\n- Hydration (with normal saline). \n- Loop diuretics (after volume repletion). \n- Bisphosphonates, calcitonin, denosumab. \n- Treat underlying cause (e.g., hyperparathyroidism, malignancy). \n\n**AEIOU** is a mnemonic used for the urgent indications for dialysis \n(**A**cidosis, **E**lectrolyte abnormalities, **I**ntoxication, **O**verload, **U**remia) ",
        image: "images/Screenshot (840).png"
    },
    
     {
        question: "To help differentiate between liver disease–associated coagulopathy and disseminated intravascular coagulation (DIC), which of the following laboratory tests is most useful?",
        options: ["Factor VIII level", "ALT / AST", "Serum bilirubin", "Albumin"],
        answer: "Factor VIII level",
        explanation: "**Factor VIII** is the only coagulation factor synthesized predominantly by **vascular endothelial cells** (hepatic sinusoidal and systemic endothelium) rather than hepatocytes. Because both **liver disease–associated coagulopathy** and **disseminated intravascular coagulation (DIC)** present with prolonged PT/INR, prolonged aPTT, thrombocytopenia (from hypersplenism in cirrhosis vs. consumption in DIC), and elevated D-dimer (from impaired hepatic clearance vs. fibrinolysis), measuring **Factor VIII activity** reliably distinguishes the two:\n\n" +
                 "* **Factor VIII level (Correct — most useful discriminator):** **Normal or elevated** in **liver disease** (as an acute-phase reactant released by intact vascular endothelium, which is spared by hepatocellular failure), whereas it is **markedly decreased** in **DIC** due to widespread consumptive coagulopathy.\n" +
                 "* **ALT / AST (Incorrect):** Reflect hepatocellular injury, which can be elevated in both acute liver failure and DIC complicated by ischemic hepatitis (\"shock liver\"), and may be normal or near-normal in end-stage cirrhosis.\n" +
                 "* **Serum bilirubin (Incorrect):** Elevates in cholestasis and hepatocellular dysfunction, but can also rise in DIC due to microangiopathic hemolytic anemia (schistocyte destruction) or sepsis-related cholestasis.\n" +
                 "* **Albumin (Incorrect):** Assesses chronic hepatic synthetic function, but can also fall in acute critical illness/DIC due to capillary leak and negative acute-phase suppression, making it non-specific in acute coagulopathy.",
        image: ""
    },
    
    {
        question: "A female patient complains of weakness and loss of the intrinsic muscles of the hand, along with wrist pain. Which nerve is most likely injured?",
        options: ["Brachial nerve", "Radial nerve", "Ulnar nerve", "Axillary nerve"],
        answer: "Ulnar nerve",
        explanation: "",
        image: "images/Screenshot (842).png"
    },
    
     {
        question: "During thyroidectomy for papillary thyroid carcinoma, a tumor is very close to a nerve in the right tracheoesophageal groove. If this nerve is injured, what is the most likely result?",
        options: ["Right vocal cord paralysis", "Loss of shoulder abduction", "Loss of sensation over the external ear", "Immobility of the cricothyroid muscle"],
        answer: "Right vocal cord paralysis",
        explanation: "",
        image: "images/Screenshot (843).png"
    },
    
    {
        question: "Regarding neonatal seizures, all of the following can occur except:",
        options: ["Blinking", "Nystagmus", "Apnea", "Sucking",  "Jitteriness"],
        answer: "Jitteriness",
        explanation: "",
        image: "images/Screenshot (844).png"
    },
    
     {
        question: "Which of the following bones is most commonly fractured in facial fractures?",
        options: ["Orbital floor", "Zygoma", "Mandible", "Nasal bones"],
        answer: "Nasal bones",
        explanation: "",
        image: "images/Screenshot (845).png"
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