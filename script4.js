// Constants for HTML elements
const QUIZ_ID = 'quiz_2018_1st'; // Unique identifier for this quiz
const quizData = [
    {
        question: "Which hormone primarily stimulates alveolar breast growth during pregnancy?",
        options: ["Progesterone", "Estrogen", "hCG", "Prolactin"],
        answer: "Progesterone",
        explanation: "**Expalantion:**\n\n- Progesterone has many jobs during pregnancy including: \n **1)** relaxes the smooth muscles of the uterus, preventing premature contractions and ensuring a stable environment for the developing fetus. \n **2)** It maintains the thickened uterine lining (endometrium) essential for the implantation and nourishment of the embryo. \n **3)** modulates the maternal immune response to tolerate the fetus, which is genetically distinct from the mother. \n **4)** Stimulates Alveolar Growth: Progesterone promotes the development of alveoli in the breasts, preparing them for milk production. \n **5)** Works in synergy with estrogen, which stimulates ductal growth. \n **6)** thickens the cervical mucus, forming a protective mucus plug to prevent infection from ascending into the uterus. ",
        image: "images/Screenshot (104).png"
    },
  
      {
        question: "The most common carpal bone fracture when falling on outstreched hand is:",
        options: ["Capitate", "Lunate", "Scaphoid", "Triquetrum"],
        answer: "Scaphoid",
        explanation: "**Expalantion:**\n\n- **Scaphoid (C):** The scaphoid is the most commonly fractured carpal bone when falling on an outstretched hand due to its location and role in transmitting forces between the wrist and the forearm. \n- **Capitate (A):** While the capitate is the largest carpal bone, fractures are relatively rare because it is well-protected by surrounding bones. \n- **Lunate (B):** Lunate fractures are uncommon, and this bone is more prone to dislocations rather than fractures, particularly in high-impact injuries. \n- **Triquetrum (D):** The triquetrum is the second most commonly fractured carpal bone, but it is still less frequent than scaphoid fractures.",
        image: "images/Screenshot (105).png"
    },
  
      {
        question: "In the case of a circumferential burn on the arm, what is the most important monitoring step?",
        options: ["Check distal pulse", "Urine output", "Assess for blisters and eschar formation", "Monitor blood pressure"],
        answer: "Check distal pulse",
        explanation: "",
        image: "images/Screenshot (106).png"
    },
  
      {
        question: "All of the following are true about burn surface area estimation except:",
        options: ["Lower leg 9%", "Anterior chest 9%", "Genitalia 1%", "Each arm 9%"],
        answer: "Anterior chest 9%",
        explanation: "**Expalantion:**\n\n- **Lower leg 9% (A): Correct.** Each lower leg accounts for 9% of the total body surface area (TBSA) according to the Rule of Nines. \n- **Anterior chest 9% (B): Incorrect.** The anterior chest is combined with the anterior abdomen to account for 18% of the TBSA. The chest alone would be approximately 9%, but this is not considered separately in the Rule of Nines. \n- **Genitalia 1% (C): Correct.** The genital area is assigned 1% of the TBSA in burn surface area estimation.\n- **Each arm 9% (D): Correct.** Each arm, including both the anterior and posterior surfaces, accounts for 9% of the TBSA (4.5% for each side).",
        image: "images/rule-of-nines-chart-diagram.png"
    },
  
      {
        question: "Which of the following is true about superficial burns?",
        options: ["Involve both the epidermis and dermis", "Leave permanent scars", "Require immediate skin grafting", "Heal by 2–3 weeks"],
        answer: "Heal by 2–3 weeks",
        explanation: "",
        image: "images/Screenshot (107).png"
    },
  
      {
        question: "All of the following precipitate hepatic encephalopathy except:",
        options: ["Lactulose", "Alkalosis", "Hypokalemia", "Gastrointestinal bleeding"],
        answer: "Lactulose",
        explanation: "https://www.slideshare.net/slideshow/hepatic-encephalopathy-124875667/124875667?from_search=2",
        image: "images/Screenshot (109).png"
    },
  
      {
        question: "Bloody nipple discharge without a palpable mass is commonly due to:",
        options: ["Ductal carcinoma in situ (DCIS)", "Intraductal papilloma", "Mastitis", "Fibrocystic breast changes"],
        answer: "Intraductal papilloma",
        explanation: "",
        image: "images/Screenshot (110).png"
    },
  
      {
        question: "A 24-year-old male patient presents with a history of painful unilateral gynecomastia for 2 months. The best treatment is:",
        options: ["Surgical excision", "Tamoxifen", "Observation", "Radiation therapy"],
        answer: "Tamoxifen",
        explanation: "**Expalantion:**\n\n The best treatment for this case is **B) Tamoxifen.** Here's why: The patient has painful unilateral gynecomastia of recent onset (2 months). This suggests it is early-stage gynecomastia, where hormonal modulation can still be effective. \n Tamoxifen, as a selective estrogen receptor modulator (SERM), is the first-line treatment for early, symptomatic gynecomastia, especially if there is pain or rapid growth. \n It helps by counteracting the estrogen effects on the breast tissue, reducing both pain and breast size. \n Tamoxifen, an estrogen antagonist, is effective for recent-onset and tender gynecomastia. Up to 80% of patients report partial to complete resolution. \n Nausea and epigastric discomfort are the main adverse effects. (from medscape)",
        image: "images/Screenshot (111).png"
    },
  
      {
        question: "Pain increases with walking in all of the following conditions except:",
        options: ["Spinal stenosis", "Varicose veins", "Intermittent claudication", "Arthritis"],
        answer: "Varicose veins",
        explanation: "",
        image: "images/Screenshot (112).png"
    },
  
   {
        question: "A patient on warfarin is found to have an INR of 9.3 but is otherwise hemodynamically stable. The best initial treatment is:",
        options: ["Administer fresh frozen plasma", "Administer Vitamin K", "Continue warfarin but at a lower dose", "Monitor INR without intervention"],
        answer: "Administer Vitamin K",
        explanation: "**Expalantion:**\n\n- Warfarin works by inhibiting the enzyme vitamin K epoxide reductase, which recycles vitamin K into its active form. This prevents the synthesis of functional vitamin K-dependent clotting factors (Factors II, VII, IX, and X, as well as proteins C and S). \n- Administering vitamin K replenishes the active form of vitamin K, allowing the liver to produce functional clotting factors and thereby reducing the INR. \n **Indications of vitamin K use:** \n **1-** Mild INR Elevation (4.5–10 without bleeding): Oral vitamin K may be given, but often stopping warfarin alone is sufficient. \n **2-** Significant INR Elevation (>10 without bleeding): Vitamin K is recommended to prevent spontaneous bleeding. \n **3-** Active Bleeding: Vitamin K is combined with other measures, such as fresh frozen plasma (FFP) or prothrombin complex concentrate (PCC), to rapidly restore coagulation.",
        image: "images/Screenshot (114).png"
      },
  
      {
        question: "What is the most common cause of non-massive hemoptysis?",
        options: ["Tuberculosis", "Bronchitis", "Pulmonary embolism", "Lung cancer"],
        answer: "Bronchitis",
        explanation: "**Expalantion:**\n\n- Non-massive hemoptysis refers to the expectoration of blood in amounts less than 200 mL in 24 hours. \n- It often indicates conditions that irritate or damage the airways, pulmonary vasculature, or lung parenchyma. \n- Here are the common causes: Acute or Chronic Bronchitis, Bronchiectasis, Foreign Body Aspiration, Arteriovenous Malformations (AVMs), Chest Trauma, Infections, Neoplasm, lung abscess...etc. \n- There is some overlap exists between the causes of non-massive hemoptysis and massive hemoptysis, as they are often part of the same spectrum of diseases. \n- The primary difference lies in the severity and volume of blood loss ",
        image: "images/Screenshot (113).png"
   
    },
  
      {
        question: "All of the following are causes of infectious bloody diarrhea except:",
        options: ["Salmonella", "E.coli", "Shigella", "Intussusception"],
        answer: "Intussusception",
        explanation: "",
        image: "images/Screenshot (115).png"
    },
  
      {
        question: "One is true about intussusception:",
        options: ["Air-fluid level on the right lower quadrant on X-ray", "Iliocolic origin", "Early vomiting", "Common in adults"],
        answer: "Iliocolic origin",
        explanation: "",
        image: "images/Screenshot (117).png"
    },
  
      {
        question: "All of the following are true about Henoch-Schönlein Purpura (HSP) except:",
        options: ["Decrease platelet count", "Nephritis", "Palpable purpura", "Arthritis"],
        answer: "Decrease platelet count",
        explanation: "https://www.slideshare.net/slideshow/henoch-schnlein-purpura/56100506?from_search=0",
        image: "images/Screenshot (119).png"
    },
  
      {
        question: "Most important investigation for splenic injury:",
        options: ["Clinical examination", "MRI", "Abdominal ultrasound", "CT"],
        answer: "CT",
        explanation: "",
        image: "images/Untitled Project (3).jpg"
    },
  
      {
        question: "All cause secondary hypertension except:",
        options: ["Renal artery stenosis", "Cushing’s syndrome", "Patent ductus arteriosus", "Hyperaldosteronism"],
        answer: "Patent ductus arteriosus",
        explanation: "",
        image: "images/Screenshot (121).png"
    },
  
      {
        question: "One of the following causes cyanosis at birth:",
        options: ["Ventricular Septal Defect (VSD)", "Transposition of Great Vessels", "Triology of Fallot", "Atrial Septal Defect (ASD)"],
        answer: "Transposition of Great Vessels",
        explanation: "**Expalantion:**\n\n- **B- Transposition of Great Vessels:** In this condition, the aorta arises from the right ventricle and the pulmonary artery from the left ventricle, leading to a parallel circulation. It causes cyanosis immediately after birth, as oxygenated and deoxygenated blood do not mix effectively. \n- **C-** This choice can be easily mixed with **Tetralogy of Fallot**, which is a cyanotic congenital heart defect, typically manifests with cyanosis after birth. However, the question mentions (Fallot’s trilogy), which is rare and usually non-cyanotic congenital heart disease.",
        image: "images/CyanoticHeartDiseaseAcyanoticHeartDisease-1-768x576.jpg"
    },
  
      {
        question: "THE height of a 4 years old child is approximately:",
        options: ["100 cm", "150 cm", "75 cm", "125 cm"],
        answer: "100 cm",
        explanation: "**Expalantion:**\n\n- By 4 years of age, a child’s height is approximately 100 cm. This follows the general pediatric growth rule that the height at 4 years is roughly double the birth length (average birth length is 50 cm).",
        image: "images/9527.jpg"
    },
  
      {
        question: "At what age is an infant's weight typically doubled?",
        options: ["3 months", "one year", "5 months", "6 months"],
        answer: "5 months",
        explanation: "**Expalantion:**\n\n- At birth, the average weight of a baby is around 3.5 kg (7.7 lbs). \n- By around 5 months of age, most infants double their birth weight due to rapid growth. \n- This is influenced by proper nutrition, genetics, and health. \n- By 12 months, the weight typically triples.",
        image: ""
    },
  
      {
        question: "At what gestational age can the fetal heart typically be detected by ultrasound?",
        options: ["12 weeks", "6 weeks", "8 weeks", "10 weeks"],
        answer: "6 weeks",
        explanation: "**Expalantion:**\n\n- The fetal heartbeat can usually be detected by transvaginal ultrasound as early as 6 weeks of gestation. This is when the heart starts beating, and the gestational sac and yolk sac are visible. \n- Transabdominal ultrasounds may detect the heartbeat a bit later, around 7-8 weeks.",
        image: ""
    },
  
      {
        question: "All of the following are true about thyroglossal cyst except:",
        options: ["Located in the midline of the neck", "Elevated with protruding of tongue", "U.S is the investigation of choice", "Papillary carcinoma is common in ductal cell"],
        answer: "Papillary carcinoma is common in ductal cell",
        explanation: "**Expalantion:**\n\n- When malignancy occurs in a thyroglossal cyst, papillary thyroid carcinoma is the most frequent type of cancer found. \n- However, this malignancy is typically associated with the thyroid tissue rather than the ductal cells. \n- In some cases, papillary carcinoma can arise in the remnants of the thyroglossal duct, but this is quite rare. \n- The statement that (papillary carcinoma is common in ductal cells) in the context of thyroglossal cysts is not true. \n- The occurrence of papillary carcinoma in these cysts is rare and does not commonly involve the ductal cells themselves.",
        image: "images/Screenshot (122).png"
    },
  
      {
        question: "Hypofibrinogenemia occurs in:",
        options: ["Incomplete abortion", "Complete abortion", "Missed abortion", "Septic abortion"],
        answer: "Missed abortion",
        explanation: "**Expalantion:**\n\n- Congenital hypofibrinogenemia is a rare disorder in which one of the three genes responsible for producing fibrinogen is unable to make a functional fibrinogen glycoprotein because of an inherited mutation. \n- In consequence liver cells make small amounts of this critical coagulation protein, blood levels of fibrinogen are low. \n- **Hypofibrinogenemia**, a condition characterized by low levels of fibrinogen in the blood, can occur in the context of significant obstetric complications that involve excessive bleeding or clotting. \n- In the case of a missed abortion, prolonged retention of nonviable fetal tissue can trigger disseminated intravascular coagulation (DIC), a condition where fibrinogen levels are consumed, leading to hypofibrinogenemia. \n- This is less likely in incomplete or complete abortions unless complicated by massive hemorrhage or sepsis.",
        image: "images/Screenshot (124).png"
    },
  
      {
        question: "One of the following is true about inevitable miscarriage:",
        options: ["Bleeding + cramps + opened cervix", "Bleeding + cramps", "Bleeding + cramps + opened cervix + complete abortion", "Bleeding + cramps + closed cervix"],
        answer: "Bleeding + cramps + opened cervix",
        explanation: "**Expalantion:**\n\n- **A- Bleeding + cramps + opened cervix:** This is the correct description of an inevitable miscarriage. It refers to a state where the cervix is dilated, and miscarriage is inevitable due to ongoing uterine contractions and bleeding. \n- **B- Bleeding + cramps:** While bleeding and cramps are symptoms of miscarriage, this choice lacks the essential detail about the cervix being open, which is a defining characteristic of an inevitable miscarriage. \n- **C- Bleeding + cramps + opened cervix + complete abortion:** This describes a complete abortion, not an inevitable one. In a complete abortion, all products of conception are expelled, and the uterus is empty. \n- **D- Bleeding + cramps + closed cervix:** This describes a threatened miscarriage, not an inevitable one. In a threatened miscarriage, the cervix remains closed, and the pregnancy may still be viable.",
        image: "images/sab.jpg"
    },
  
      {
        question: "A female presents with an irreducible, painful swelling located lateral and below the pubic tubercle. What is the most likely diagnosis?",
        options: ["Lipoma", "Strangulated inguinal hernia", "Lymphadenopathy", "Strangulated femoral hernia"],
        answer: "Strangulated femoral hernia",
        explanation: "**Expalantion:**\n\n- **A-Lipoma:** A lipoma is a benign, soft, and mobile swelling composed of fat. It is not irreducible and does not typically present lateral and below the pubic tubercle. \n- **B-Strangulated inguinal hernia:** While an inguinal hernia may occur in females, it is located above and medial to the pubic tubercle, not lateral and below it. \n- **C-Lymphadenopathy:** Enlarged lymph nodes could present in this area, but they are not typically irreducible or associated with bowel obstruction or strangulation symptoms. \n- **D-Strangulated femoral hernia:** This is the most appropriate answer. \n A femoral hernia occurs lateral and below the pubic tubercle and is more common in females. \n- If irreducible and strangulated, it presents as a painful swelling with potential bowel obstruction.",
        image: "images/pract_inguinal_femoral_hernias.jpg"
    },
  
      {
        question: "Right colon cancer differs from left colon cancer in which of the following features?",
        options: ["Change in bowel habits", "Blood mixed with stool", "Iron deficiency anemia", "Obstruction is more common"],
        answer: "Iron deficiency anemia",
        explanation: " ",
        image: "images/Screenshot (125).png"
    },
  
      {
        question: "All of the following cause macrocytosis except:",
        options: ["Smoking", "Zinc deficiency", "Vitamin B12 deficiency", "Chronic alcohol use"],
        answer: "Zinc deficiency",
        explanation: "**Expalantion:**\n\n **A- Smoking:** Smoking can lead to increased MCV due to chronic hypoxia caused by carbon monoxide exposure and compensatory erythropoiesis. This makes it a cause of macrocytosis.\n **B- Zinc deficiency:** Zinc deficiency is associated with microcytosis rather than macrocytosis. It often coexists with iron deficiency anemia, particularly in children and women of reproductive age. Hence, it does not cause macrocytosis. \n **C- Vitamin B12 deficiency:** A classic cause of macrocytosis, as B12 is essential for DNA synthesis in red blood cells. A deficiency leads to larger, immature red blood cells (megaloblasts).\n **D- Chronic alcohol use:** Alcohol interferes with folate metabolism and directly affects red blood cell production, leading to macrocytosis even in the absence of anemia.",
        image: "images/Macrocytosis2-2-1-1400x788.png"
    },
  
      {
        question: "All of the following are true about gastroduodenal hemorrhage except:",
        options: ["Initial hematocrit may not reflect blood loss accurately", "Initial PCV not decreased excludes it", "Pulse more than 100", "Can present with hematemesis"],
        answer: "Initial PCV not decreased excludes it",
        explanation: "",
        image: "images/Screenshot (126).png"
    },
  
      {
        question: "In hemorrhage, systolic pressure decreases when:",
        options: ["Loss of 30-40% of blood", "Loss of 15-30% of blood", "Loss of less than 15% of blood", "Loss of 20-25% of blood"],
        answer: "Loss of 30-40% of blood",
        explanation: "**Expalantion:**\n\n **A. Loss of 30-40% of blood:** This is correct. Systolic pressure typically starts to decrease significantly when 30-40% of blood volume is lost, indicating hypovolemic shock.\n **B. Loss of 15-30% of blood:** While this amount of blood loss leads to compensatory tachycardia and narrowed pulse pressure, systolic blood pressure usually remains maintained due to compensatory mechanisms like vasoconstriction.\n **C. Loss of less than 15% of blood:** At this level of blood loss, systolic blood pressure is typically preserved, with minor compensatory responses such as increased heart rate.\n **D. Loss of 20-25% of blood:** This is not correct, as systolic pressure does not typically decrease at this specific level of blood loss. Compensatory mechanisms still maintain blood pressure effectively.",
        image: "images/Class-of-haemorrhagic-shock-JPEG2.jpg"
    },
  
      {
        question: "All of the following electrolytes are present in Hartmann's solution except:",
        options: ["Sodium", "Potassium", "Calcium", "Magnesium"],
        answer: "Magnesium",
        explanation: "**Expalantion:**\n\n Compound Sodium Lactate (Hartmann's) contains **sodium lactate (3.17g/L)**, **sodium chloride (6.0g/L)**, **potassium chloride (400 mg/L)** and **calcium chloride dihydrate (270mg/L)** in water.",
        image: "images/Screenshot (127).png"
    },
  
      {
        question: "All of the following are normal values except:",
        options: ["Chloride 8-10.2 mmol/L", "Sodium 135-145 mmol/L", "Potassium 3.5-5.0 mmol/L", "Calcium 8-10.2 mg/dl"],
        answer: "Chloride 8-10.2 mg/dl",
        explanation: "**Expalantion:**\n\n **Chloride (A):** The value 8-10.2 is incorrect. The normal serum chloride range is approximately 96-106 mmol/L.",
        image: ""
    },
  
      {
        question: "Which of the following is an indication for thoracotomy in a patient with a chest drain (chest tube)?",
        options: ["Chest drain output is less than 300 mL over 24 hours.", "The pH of the chest drain fluid is less than 7.2.", "The chest drain fluid is blood-stained.", "The chest drain outputs more than 1500 mL of blood immediately after insertion."],
        answer: "The chest drain outputs more than 1500 mL of blood immediately after insertion.",
        explanation: "",
        image: "images/Screenshot (128).png"
    },
  
      {
        question: "All of the following are within the normal range except:",
        options: ["Na+ 135–145 mmol/L", "pH 7.2–7.3", "K+ 3.5–4.5 mmol/L", "Cl− 98–106 mmol/L"],
        answer: "pH 7.2–7.3",
        explanation: "",
        image: ""
    },
  
      {
        question: "In trauma, the first thing to check is:",
        options: ["Airway patency", "Circulation", "Neurological status", "Respiratory effort"],
        answer: "Airway patency",
        explanation: "",
        image: "images/Screenshot (129).png"
    },
  
      {
        question: "All of the following are included in the primary survey except:",
        options: ["Airway assessment", "Flail chest", "Rib fracture", "Breathing assessment"],
        answer: "Rib fracture",
        explanation: "**Expalantion:**\n\n The primary survey is a structured approach used in trauma and emergency medicine to rapidly identify and address life-threatening conditions. \n It is based on the ABCDE framework, which prioritizes the most critical systems to stabilize the patient.",
        image: "images/Screenshot (130).png"
    },
  
      {
        question: "About tension pneumothorax, one is true:",
        options: ["Requires imaging for confirmation", "Clinical diagnosis", "Tracheal deviation is an early sign", "Need chest X-ray"],
        answer: "Clinical diagnosis",
        explanation: "**Expalantion:**\n\n In this link; you find a presentation about the topic:\n https://www.slideshare.net/slideshow/tension-pneumothorax-70594361/70594361?from_search=0",
        image: "images/Screenshot (131).png"
    },
  
      {
        question: "All of the following are true about myocardial ischemia except:",
        options: ["Relieved by rest, rarely longer than 10 seconds", "Typically associated with substernal chest pain", "Often triggered by physical exertion or emotional stress", "Radiates to the jaw"],
        answer: "Relieved by rest, rarely longer than 10 seconds",
        explanation: "",
        image: "images/Screenshot (133).png"
    },
  
      {
        question: "Most common cause of hypothyroidism:",
        options: ["Iodine deficiency", "Post-thyroidectomy", "Autoimmune disease", "Riedel thyroiditis"],
        answer: "Autoimmune disease",
        explanation: "",
        image: "images/Screenshot (135).png"
    },
  
      {
        question: "All of the following cause atrial fibrillation except:",
        options: ["Hypothyroidism", "Hyperthyroidism", "Hypertension", "Mitral stenosis"],
        answer: "Hypothyroidism",
        explanation: "",
        image: "images/Screenshot (136).png"
    },
  
      {
        question: "All of the following cause jaundice at the 2nd day of life except:",
        options: ["G6PD deficiency", "Rh incompatibility", "ABO incompatibility", "Congenital hypothyroidism"],
        answer: "Congenital hypothyroidism",
        explanation: " ",
        image: "images/Screenshot (137).png"
    },
  
      {
        question: "Not included in the major criteria of rheumatic fever:",
        options: ["Carditis", "Fever", "Erythema marginatum", "Chorea"],
        answer: "Fever",
        explanation: "**Expalantion:**\n\n- Rheumatic fever is an inflammatory disease that can develop when strep throat or scarlet fever isn't properly treated. \n- Strep throat and scarlet fever are caused by an infection with streptococcus (strep-toe-KOK-us) bacteria.\n- Rheumatic fever most often affects children ages 5 to 15. \n- Although rheumatic fever can affect any heart valve, it most commonly affects the mitral valve",
        image: "images/Major-and-Minor-Jones-criteria-for-the-diagnosis-of-acute-rheumatic-fever-18.png"
    },
  
      {
        question: "Warning sign in urine analysis is:",
        options: ["Pneumaturia", "Proteinuria", "Cloudy appearance", "Hematuria"],
        answer: "Pneumaturia",
        explanation: "",
        image: "images/Screenshot (138).png"
    },
  
      {
        question: "About UTI, the most common symptom is:",
        options: ["Painful urination", "Flank pain", "Fever", "Vomiting"],
        answer: "Painful urination",
        explanation: "",
        image: "images/Screenshot (139).png"
    },
  
      {
        question: "Rate of infusion of green cannula per minute is:",
        options: ["45-60", "30-50", "90-100", "60-90"],
        answer: "90-100",
        explanation: " ",
        image: "images/GOchLfMWUAEALhw.jpeg"
    },
  
      {
        question: "Vaginal pH before puberty is:",
        options: ["6.5-7.2", "4.5-5.5", "7.0-8.0", "5.2-6.2"],
        answer: "6.5-7.2",
        explanation: "",
        image: "images/Screenshot (140).png"
    },
  
      {
        question: "Temporomandibular pain (TMJ) involvement is seen in all of the following except:",
        options: ["Rheumatoid arthritis", "Gout", "Ankylosing spondylitis", "Osteoarthritis"],
        answer: "Gout",
        explanation: "",
        image: "images/Screenshot (141).png"
    },
  
      {
        question: "All of the following cause failure to thrive except:",
        options: ["Congenital heart disease", "Cystic fibrosis", "Chronic malnutrition", "Acute gastroenteritis"],
        answer: "Acute gastroenteritis",
        explanation: "**Expalantion:**\n\n- While acute gastroenteritis can cause temporary dehydration and weight loss, it is not typically associated with long-term failure to thrive. \n- The condition is acute, and once resolved, growth usually resumes.",
        image: ""
    },
  
      {
        question: "All of the following cause hepatosplenomegaly except:",
        options: ["Sickle cell disease", "Gaucher disease", "Cirrhosis", "Chronic myeloid leukemia"],
        answer: "Sickle cell disease",
        explanation: "",
        image: "images/Screenshot (142).png"
    },
  
  
     {
        question: "Normal diploid in man is:",
        options: ["46, XY", "47, XXY", "46, XX", "45, X"],
        answer: "46, XY",
        explanation: "**Expalantion:**\n\n- This is the normal diploid chromosome number for a human male. \n- The (46) represents the total number of chromosomes, and (XY) denotes the male sex chromosomes.",
        image: "images/Screenshot (143).png"
    },
  
      {
        question: "Major risk factor for DVT (Deep Vein Thrombosis) is:",
        options: ["Obesity", "Smoking", "Cancer", "Hypertension"],
        answer: "Cancer",
        explanation: "",
        image: "images/Untitled Project (4).jpg"
    },
  
      {
        question: "All of the following are risk factors for venous thromboembolism (VTE) except:",
        options: ["Prolonged immobilization", "Female", "Major trauma", "Obesity"],
        answer: "Female",
        explanation: "",
        image: "images/Screenshot (144).png"
    },
  
      {
        question: "All of the following are true about testicular torsion except:",
        options: ["Decrease pain with elevation", "Sudden onset of severe scrotal pain", "Testis appears swollen and tender", "Absence of cremasteric reflex"],
        answer: "Decrease pain with elevation",
        explanation: "",
        image: "images/Screenshot (145).png"
    },
  
      {
        question: "All of the following vaccines should be given at 9 months except:",
        options: ["Yellow Fever", "MMR", "Measles", "OPV"],
        answer: "MMR",
        explanation: "",
        image: "images/Screenshot (147).png"
    },
  
      {
        question: "All of the following are risk factors for breast cancer except:",
        options: ["Family history of breast cancer", "Obesity in postmenopausal women", "Early menopause and late menarche", "BRCA 1 and 2 gene mutation"],
        answer: "Early menopause and late menarche",
        explanation: "",
        image: "images/Screenshot (148).png"
    },
  
      {
        question: "All are true except:",
        options: ["Salicylate causes decreased respiratory rate", "Aspirin can cause metabolic acidosis", "Salicylate toxicity leads to mixed acid-base disorder", "High doses of salicylates stimulate respiratory centers"],
        answer: "Salicylate causes decreased respiratory rate",
        explanation: "**Expalantion:**\n\n- **Salicylates**, such as aspirin, increase respiratory rate primarily by directly stimulating the medullary respiratory center in the brainstem by acting on the chemoreceptors in the brainstem, increasing the sensitivity to carbon dioxide (CO₂). \n- This leads to an increase in respiratory rate (hyperventilation) to blow off more CO₂, this hyperventilation causes a drop in blood CO₂ levels (hypocapnia), leading to respiratory alkalosis. \n- As toxicity progresses, metabolic acidosis develops due to the accumulation of organic acids (e.g., lactic acid, ketoacids) and interference with cellular metabolism.",
        image: "images/Screenshot (149).png"
    },
  
      {
        question: "All of the following are fecal-oral transmission except:",
        options: ["Hepatitis A", "Rotavirus", "Brucella", "Toxoplasmosis"],
        answer: "Brucella",
        explanation: "",
        image: "images/Screenshot (150).png"
    },
  
      {
        question: "All of the following are congenital infections except:",
        options: ["Rubella", "Pneumococcal", "Cytomegalovirus", "Toxoplasmosis"],
        answer: "Pneumococcal",
        explanation: " ",
        image: "images/Screenshot (151).png"
    },
  
      {
        question: "Meningitis empirical treatment in a 5-year-old child is:",
        options: ["Ceftriaxone and IV Vancomycin", "Vancomycin only", "Ceftriaxone only", "Ampicillin and Cefotaxime"],
        answer: "Ceftriaxone and IV Vancomycin",
        explanation: "",
        image: "images/Screenshot (152).png"
    },
  
      {
        question: "A 75-year-old male heavy smoker presents with cough and hemoglobin of 18 g/dL. What is the most likely underlying condition?",
        options: ["Lung cancer", "Pulmonary fibrosis", "Chronic bronchitis", "COPD"],
        answer: "COPD",
        explanation: "",
        image: "images/Screenshot (153).png"
    },
  
      {
    question: "Old male with productive cough, scattered rhonchi, and increased chest expansion, and no pleuritic chest pain. What is the most likely diagnosis?",
    options: [
        "Extrinsic allergic alveolitis",
        "Chronic bronchitis",
        "Bronchiectasis",
        "Pulmonary fibrosis"
    ],
    answer: "Chronic bronchitis",
    explanation: "**Explanation:**\n\n• The correct answer is **Chronic bronchitis**.\n\n• The patient's presentation is classic for an **obstructive lung disease**, specifically **Chronic Bronchitis** (which frequently coexists with emphysema under the umbrella of Chronic Obstructive Pulmonary Disease, or COPD).\n\n• **Key Clinical Findings**:\n  • **Productive cough**: The clinical hallmark of chronic bronchitis, defined as a chronic productive cough lasting for at least 3 months of the year for 2 consecutive years.\n  • **Increased chest expansion**: Indicates lung hyperinflation and air trapping, which are classic physical exam findings in obstructive lung diseases (often leading to a \"barrel chest\" with an increased anteroposterior diameter).\n  • **Scattered rhonchi**: These are low-pitched, continuous adventitious breath sounds caused by air moving through large airways narrowed by thick mucus and secretions, a quintessential finding in chronic bronchitis.\n\n• Why the other options are incorrect:\n  • **Pulmonary fibrosis**: False. This is a restrictive lung disease. It classically presents with a **dry** (non-productive) cough, fine end-inspiratory crackles (\"Velcro-like\"), and **decreased** chest expansion due to stiff, non-compliant lungs.\n  • **Extrinsic allergic alveolitis**: False. Also known as hypersensitivity pneumonitis, this is another restrictive lung disease. It typically presents with a dry cough, dyspnea, and decreased lung volumes/chest expansion, not hyperinflation and rhonchi.\n  • **Bronchiectasis**: False. While bronchiectasis also causes a chronic productive cough (often copious, foul-smelling, and purulent), it is characterized by permanent, localized dilation of the bronchi. It does not typically cause generalized lung hyperinflation (increased chest expansion) unless the patient has coexisting COPD.\n\n• **🧠 Exam pearl**: *Obstructive vs. Restrictive Lung Disease High-Yield Facts:*\n  *– **Obstructive Lung Diseases (e.g., COPD, Asthma)**:\n    *  **Pathophysiology**: Airflow limitation and air trapping.\n    *  **Physical Exam**: Prolonged expiratory phase, **hyperinflation** (increased AP diameter/chest expansion), wheezes, and **rhonchi**.\n    *  **Chronic Bronchitis (\"Blue Bloater\")**: Prominent **productive cough**, rhonchi, cyanosis, and potential cor pulmonale (right heart failure/edema).\n    *  **Emphysema (\"Pink Puffer\")**: Prominent dyspnea, minimal cough, severe hyperinflation (barrel chest), and diminished breath sounds.\n  *– **Restrictive Lung Diseases (e.g., Pulmonary Fibrosis)**:\n    *  **Pathophysiology**: Reduced lung compliance and impaired lung expansion.\n    *  **Physical Exam**: Tachypnea, **decreased chest expansion**, fine inspiratory crackles, and digital clubbing.\n    *  **Cough**: Almost always **dry** (non-productive).\n\n• Therefore, **the combination of a productive cough, rhonchi, and hyperinflation (increased chest expansion) points directly to chronic bronchitis within the obstructive lung disease spectrum**.",
    image: ""
},
  
      {
        question: "A 55-year-old male with a history of treated tuberculosis presents with recurrent episodes of hemoptysis and yellow sputum. Chest X-ray shows a cavity with a characteristic air crescent sign. What is the most likely diagnosis?",
        options: ["Bronchitis", "Pneumonia", "Tuberculosis", "Aspergilloma"],
        answer: "Aspergilloma",
        explanation: "",
        image: "images/Untitled Project (5).jpg"
    },
  
      {
        question: "All of the following are causes of uterine atony except:",
        options: ["Operative surgery", "Placenta previa", "Fibroid", "Normal spontaneous vaginal delivery"],
        answer: "Normal spontaneous vaginal delivery",
        explanation: "",
        image: "images/Untitled Project (6).jpg"
    },
  
      {
        question: "The leading cause of death in trauma patients is:",
        options: ["Hemorrhagic shock", "Head injury", "Cervical spine injury", "Thoracic injury"],
        answer: "Head injury",
        explanation: "",
        image: "images/Screenshot (160).png"
    },
  
      {
        question: "All of the following are true about lower limb ischemia except:",
        options: ["Swelling", "Pain", "Pallor", "Paralysis"],
        answer: "Swelling",
        explanation: "**Expalantion:**\n\n- Typical features of acute limb ischaemia include the six Ps: \n **1- Pain** — constantly present and persistent. \n **2- Pallor** (or cyanosis or mottling). \n **3- Pulselessness** — ankle pulses are always absent. \n **4- Poikilothermia** (perishing with cold). \n **5- Paraesthesia** or reduced sensation or numbness. \n **6- Paralysis** or power loss.",
        image: "images/Screenshot (161).png"
    },
  
      {
        question: "Best time for abdominal surgery in pregnant women is:",
        options: ["First trimester", "Second trimester", "10 weeks", "Third trimester"],
        answer: "Second trimester",
        explanation: "",
        image: "images/Screenshot (162).png"
    },
  
      {
        question: "First sign of lidocaine toxicity is:",
        options: ["Tinnitus", "Seizures", "Bradycardia", "Hypertension"],
        answer: "Tinnitus",
        explanation: "",
        image: "images/Untitled Project (7).jpg"
    },
  
      {
        question: "One of the following is true about aortic stenosis:",
        options: ["Loud S1", "Late ejection systolic click", "Crescendo-decrescendo systolic murmur", "Wide pulse pressure"],
        answer: "Crescendo-decrescendo systolic murmur",
        explanation: "",
        image: "images/Screenshot (163).png"
    },
    
      {
        question: "Vegetarian girl with dyspnea may have:",
        options: ["B12 anemia", "Iron deficiency anemia", "Folate deficiency anemia", "Vitamin B1 deficiency"],
        answer: "B12 anemia",
        explanation: "",
        image: "images/Screenshot (164).png"
    },
  
      {
        question: "Treatment of iron deficiency anemia is:",
        options: ["Vitamin B12", "Folic acid", "Ferrous gluconate", "Ferric sulfate"],
        answer: "Ferrous gluconate",
        explanation: "",
        image: "images/Screenshot (165).png"
    },
  
      {
        question: "Drugs that act by reducing dihydrofolate synthesis:",
        options: ["Penicillin", "Sulfonamide", "Aminoglycoside", "Tetracycline"],
        answer: "Sulfonamide",
        explanation: "",
        image: "images/Untitled Project (8).jpg"
    },
    
      {
        question: "Drug of choice for status epilepticus:",
        options: ["Clonazepam", "Diazepam", "Valproate", "Phenytoin"],
        answer: "Diazepam",
        explanation: "**Expalantion:**\n\n- **Lorazepam** is preferred because of its rapid onset of action and is dosed at 0.1 mg/kg IV. No more than 2 mg should be administered per minute. \n- If lorazepam is not available, then **diazepam** can be used at 0.15 mg/kg IV up to a maximum of 5 mg per minute.",
        image: "images/Screenshot (167).png"
    },
    
      {
        question: "carbon monoxide poisoning in an unconscious patient. What is the treatment?",
        options: ["Corticosteroids", "Hyperbaric oxygen therapy", "Ventilator support", "Blood transfusion"],
        answer: "Hyperbaric oxygen therapy",
        explanation: "",
        image: "images/Screenshot (168).png"
    },
    
      {
    question: "All of the following antidotes are correctly matched with their respective drugs/toxins EXCEPT:",
    options: [
        "Cyanide - Oxygen",
        "Calcium channel blocker - Adrenaline",
        "Benzodiazepines - Flumazenil",
        "Acetaminophen - N-Acetylcysteine"
    ],
    answer: "Cyanide - Oxygen",
    explanation: "**Explanation:**\n\n• The correct answer is **Cyanide - Oxygen**.\n\n• **Cyanide** poisoning causes **histotoxic hypoxia** by irreversibly binding to and inhibiting cytochrome c oxidase (Complex IV) in the mitochondrial electron transport chain. This prevents cells from utilizing oxygen, regardless of how much oxygen is present in the blood. While 100% oxygen is given as a supportive measure, it **does not** act as an antidote because it cannot overcome the cellular enzymatic block.\n\n• The true specific antidotes for cyanide are:\n  1. **Hydroxocobalamin** (binds cyanide to form cyanocobalamin, which is safely excreted in urine).\n  2. **Nitrites** (amyl nitrite/sodium nitrite) which intentionally induce methemoglobinemia; methemoglobin has a high affinity for cyanide, pulling it away from cytochrome oxidase.\n  3. **Sodium thiosulfate** (donates sulfur to the enzyme rhodanese, converting cyanide into less toxic thiocyanate for renal excretion).\n\n• Why the other options are incorrect (as they ARE correctly matched or represent standard specific therapies):\n  • **Calcium channel blocker - Adrenaline**: While not a \"classic\" specific antidote like IV Calcium, Glucagon, or High-Dose Insulin, **Adrenaline (epinephrine)** and other catecholamines are explicitly recommended in toxicology guidelines as first-line inotropic/vasopressor support to reverse the profound cardiogenic shock and vasoplegia caused by severe CCB toxicity. In the context of emergency resuscitation, it is a correctly matched pharmacological intervention for this overdose.\n  • **Benzodiazepines - Flumazenil**: True. Flumazenil is a competitive antagonist at the GABA-A receptor and is the specific antidote for benzodiazepine overdose (though used cautiously due to the risk of precipitating seizures in chronic users or mixed overdoses).\n  • **Acetaminophen - N-Acetylcysteine (NAC)**: True. NAC is the definitive antidote for acetaminophen (paracetamol) toxicity. It acts primarily by replenishing hepatic glutathione stores, allowing the safe detoxification of the toxic metabolite NAPQI.\n\n• **🧠 Exam pearl**: *Toxicology Antidotes High-Yield Facts:*\n  *– **Cyanide**: **Hydroxocobalamin** or **Nitrites + Sodium thiosulfate**. (Oxygen is supportive, NOT an antidote).\n  *– **Acetaminophen**: **N-Acetylcysteine (NAC)**.\n  *– **Benzodiazepines**: **Flumazenil**.\n  *– **Opioids**: **Naloxone**.\n  *– **Calcium Channel Blockers**: **IV Calcium**, **Glucagon**, **High-Dose Insulin (HDI)**, and vasopressors (e.g., Adrenaline/Norepinephrine) for shock.\n  *– **Beta-Blockers**: **Glucagon** (increases cAMP independent of the beta-receptor).\n  *– **Heparin**: **Protamine sulfate**.\n  *– **Warfarin**: **Vitamin K** (and Prothrombin Complex Concentrate / FFP for acute bleeding).\n  *– **Digoxin**: **Digoxin-specific Fab fragments** (Digibind).\n  *– **Iron**: **Deferoxamine**.\n\n• Therefore, **Cyanide - Oxygen is the incorrect match, as oxygen cannot reverse the cellular enzymatic blockade caused by cyanide**.",
    image: "images/Screenshot (643).png"
    },
    
      {
        question: "Uterine artery is a branch of:",
        options: ["External iliac artery", "Anterior division of the internal iliac artery", "Directly from the internal iliac artery", "Posterior division of the internal iliac artery"],
        answer: "Anterior division of the internal iliac artery",
        explanation: "",
        image: "images/Screenshot (170).png"
    },
    
      {
        question: "About normal bilirubin, one is true:",
        options: ["Bilirubin is water-soluble", "Bilirubin directly conjugates in the kidneys", "Stercobilinogen in feces and urobilinogen in urine", "Enterohepatic circulation"],
        answer: "Stercobilinogen in feces and urobilinogen in urine",
        explanation: "",
        image: "images/Screenshot (171).png"
    },
    
      {
        question: "All of the following are indications for surgery of fibroadenoma except:",
        options: ["Less than 30 years", "Rapid increase in size", "Symptomatic pain or discomfort", "Multiple"],
        answer: "Less than 30 years",
        explanation: "",
        image: "images/Screenshot (172).png"
    },
    
      {
        question: "Appendicitis most important sign is:",
        options: ["Fever", "Leukocytosis", "Rebound tenderness", "Right lower quadrant pain"],
        answer: "Right lower quadrant pain",
        explanation: "**Expalantion:**\n\n- This is the hallmark symptom of appendicitis, typically associated with **McBurney's point tenderness** and migration of pain from the periumbilical region to the right lower quadrant. \n- It is the most reliable clinical indicator of appendicitis.",
        image: "images/89120661_1778617338935806_4669297511440056320_n.png"
    },
    
      {
        question: "All are true in myxedema except:",
        options: ["Bradycardia", "Weight loss", "Dry skin", "Cold intolerance"],
        answer: "Weight loss",
        explanation: "Here is an overview about the disease: https://justpaste.it/ecepj/pdf",
        image: "images/Screenshot (173).png"
    },
    
      {
        question: "Most common cause of perinatal mortality in pregnancy is:",
        options: ["Prematurity", "Intrauterine growth restriction (IUGR)", "Congenital anomalies", "Birth asphyxia"],
        answer: "Prematurity",
        explanation: "",
        image: "images/Screenshot (174).png"
    },
    
      {
    question: "What is typically the first symptom of the climacteric?",
    options: [
        "Mood swings",
        "Insomnia",
        "Change in menstrual pattern",
        "Hot flushes"
    ],
    answer: "Change in menstrual pattern",
    explanation: "**Explanation:**\n\n• The correct answer is **Change in menstrual pattern**.\n\n• The **climacteric** (specifically the perimenopause or menopausal transition) is the period of declining ovarian function leading up to menopause. The earliest and most consistent clinical sign of this transition is a **change in the menstrual pattern**. As ovarian follicles deplete and hormone levels (estrogen and inhibin) fluctuate, women develop anovulatory cycles, leading to irregular cycle lengths (typically a variation of ≥7 days between cycles), skipped periods, or changes in menstrual flow.\n\n• Why the other options are incorrect:\n  • **Hot flushes**: False. While vasomotor symptoms (hot flushes and night sweats) are the most *classic* and bothersome hallmark of menopause, they typically appear later in the transition (the \"late menopausal transition\") or peak in the early postmenopausal period. **Hot flushes** being the most common symptom and not the earliest. Menstrual irregularity almost always precedes the onset of significant hot flushes.\n  • **Insomnia**: False. Sleep disturbances are very common during menopause, but they are often secondary to night sweats (nocturnal vasomotor symptoms) or mood changes, which occur later in the transition. They are not the initial presenting symptom.\n  • **Mood swings**: False. Mood lability, irritability, and depressive symptoms can occur during the perimenopause due to hormonal fluctuations, but they are non-specific and generally follow the onset of menstrual irregularities.\n\n• **🧠 Exam pearl**: *Menopausal Transition (STRAW Criteria) High-Yield Facts:*\n  *– **Definition of Menopause**: The permanent cessation of menstruation, diagnosed retrospectively after **12 consecutive months of amenorrhea** (absence of periods) in a woman of appropriate age, without other pathological or physiological causes.\n  *– **The Climacteric / Perimenopause**: The transitional years leading up to menopause.\n  *– **First Sign**: **Menstrual irregularity** (change in cycle length or flow) due to anovulatory cycles and fluctuating estrogen/FSH levels.\n  *– **Most Common Vasomotor Symptom**: **Hot flushes** (affecting up to 75% of women), which are the most common reason women seek medical treatment, but they are not the *first* sign of the transition.\n  *– **Hormonal Profile in Transition**: **FSH levels fluctuate** widely and are not reliable for diagnosing the exact stage of perimenopause. Estradiol levels also fluctuate. Anti-Müllerian Hormone (AMH) and Inhibin B steadily decline.\n\n• Therefore, **a change in the menstrual pattern is the earliest clinical marker and first symptom of the climacteric**.",
    image: ""
},
    
      {
        question: "All of the following in surgery are true except:",
        options: ["Adequate sterilization prevents infection", "Prophylactic antibiotics reduce surgical site infections", "Proper technique minimizes complications", "Suture type changes the rate of infection"],
        answer: "Suture type changes the rate of infection",
        explanation: "",
        image: "images/Screenshot (176).png"
    },
    
      {
        question: "All of the following are about pleural effusion except:",
        options: ["Increase tactile vocal fremitus", "Decreased breath sounds", "Mediastinal shift if large", "Stony dullness"],
        answer: "Increase tactile vocal fremitus",
        explanation: "**Expalantion:**\n\n- Vocal (tactile) fremitus is palpation of the chest wall to detect changes in the intensity of vibrations created with certain spoken words in a constant tone and voice indicating underlying lung pathology.",
        image: "images/Screenshot (177).png"
    },
    
      {
        question: "All are causes of mouth ulcers except:",
        options: ["Ulcerative colitis", "Peptic ulcer", "Crohn's disease", "Stevens-Johnson syndrome"],
        answer: "Peptic ulcer",
        explanation: "",
        image: "images/Screenshot (178).png"
    },
    
      {
        question: "Major adverse effect of folate deficiency in pregnancy is:",
        options: ["Low birth weight", "Neural tube defect", "Preterm delivery", "Megaloblastic anemia"],
        answer: "Neural tube defect",
        explanation: "",
        image: "images/Screenshot (179).png"
    },
    
      {
        question: "All of the following are true about diabetes mellitus except:",
        options: ["Statin is the only drug that can affect vascular efficacy, not like fibrates", "Aspirin gives good protection in secondary prevention and some in primary prevention of cardiovascular events", "Metformin improves insulin sensitivity", "Diabetes is a major risk factor for cardiovascular diseases"],
        answer: "Statin is the only drug that can affect vascular efficacy, not like fibrates",
        explanation: "",
        image: "images/Screenshot (180).png"
    },
    
      {
        question: "All are used in the treatment of acute asthma except:",
        options: ["Beta-2 agonists", "Corticosteroids", "3rd generation cephalosporins", "Anticholinergics"],
        answer: "3rd generation cephalosporins",
        explanation: "**Expalantion:**\n\n **A- Beta-2 agonists:** Correct Statement: Short-acting beta-2 agonists (e.g., salbutamol) are the mainstay of acute asthma treatment. They relax the smooth muscles of the airways by stimulating beta-2 adrenergic receptors, leading to bronchodilation and rapid relief of symptoms. \n **B- Corticosteroids:** Correct Statement: Corticosteroids (e.g., prednisone or intravenous hydrocortisone) reduce airway inflammation and prevent further exacerbation. They are crucial in the management of moderate to severe asthma attacks.\n **C- 3rd generation cephalosporins:** Incorrect Statement: 3rd generation cephalosporins are antibiotics used to treat bacterial infections. They have no role in the immediate management of acute asthma, as asthma is not caused by bacterial infections.\n **D- Anticholinergics:** Correct Statement: Anticholinergics (e.g., ipratropium bromide) are used as adjunct therapy in acute asthma. They inhibit muscarinic receptors in the airways, providing additional bronchodilation. \n this link provides you with the proper guidelines for treating acute asthma attack based on severity: https://handbook.ggcmedicines.org.uk/guidelines/respiratory-system/management-of-acute-severe-asthma-in-adults-in-hospital/ ",
        image: "images/Screenshot (182).png"
    },
    
      {
        question: "All decrease in pregnancy except:",
        options: ["Platelet count", "Total protein count", "Blood viscosity", "Neutrophils"],
        answer: "Neutrophils",
        explanation: "**Expalantion:**\n\n **A- Platelet count:** Correct Statement: Platelet count often decreases during pregnancy (a condition known as gestational thrombocytopenia) due to increased plasma volume and hemodilution. \n **B- Total protein count:** Correct Statement: Total protein levels, especially albumin, decrease in pregnancy due to hemodilution and changes in liver function.\n **C- Blood viscosity:** Correct Statement: Blood viscosity decreases during pregnancy because of an increase in plasma volume, leading to a dilutional effect. \n **D- Neutrophils:** Incorrect Statement: Neutrophils increase during pregnancy as part of the physiological immune response to support the growing fetus.",
        image: "images/Untitled Project (10).jpg"
    },
    
      {
        question: "One is true about Hepatitis C virus:",
        options: ["Vaccine available for prevention", "Most common cause of post-transfusion hepatitis", "DNA virus", "All patients will go through acute hepatitis then become chronic"],
        answer: "Most common cause of post-transfusion hepatitis",
        explanation: "",
        image: "images/Screenshot (184).png"
    },
    
      {
        question: "Question: All of the following cause dysphagia except:",
        options: ["Irritable bowel syndrome", "Esophageal stricture", "Achalasia", "Esophageal cancer"],
        answer: "Irritable bowel syndrome",
        explanation: "**Expalantion:**\n\n- IBS primarily affects the colon and does not involve the esophagus, so it does not cause dysphagia (difficulty swallowing).",
        image: "images/Causes+of+Dysphagia+Oesophageal+causes+Lumen+Wall+Outside+the+wall.jpg"
    },
    
      {
        question: "The most common cause of non-culturable otitis externa is:",
        options: ["Non-strepto bacteria", "Actinomycosis", "Aspergillus", "Pseudomonas aeruginosa"],
        answer: "Pseudomonas aeruginosa",
        explanation: "",
        image: "images/Screenshot (185).png"
    },
    
      {
        question: "All are found in cushing syndrome except:",
        options: ["Hyper reflexia", "Hirsutism", "Obesity", "DM", "HTN"],
        answer: "Hyper reflexia",
        explanation: "",
        image: "images/Screenshot (186).png"
    },
    
      {
        question: "Most common cause of death in chronic lymphocytic leukemia is:",
        options: ["Bleeding", "Transformation to aggressive lymphoma (Richter's syndrome)", "Infection", "Leukostasis"],
        answer: "Infection",
        explanation: "",
        image: "images/Screenshot (187).png"
    },
    
      {
        question: "All of the following are indications for admission of a child with pneumonia except:",
        options: ["Fever", "Oxygen saturation <90%", "Inability to tolerate oral intake", "Grunting"],
        answer: "Fever",
        explanation: "",
        image: "images/Screenshot (188).png"
    },
    
      {
        question: "Indication for admission of a pneumonia patient is:",
        options: ["Modified CURB-65 score (MTP) of 9/10", "Stable oxygen saturation >95%", "Urea >10 mmol/L", "Age ≥60 years"],
        answer: "Urea >10 mmol/L",
        explanation: "",
        image: "images/Untitled Project (11).jpg"
    },
    
      {
        question: "Most precise screening test to differentiate between benign and malignant thyroid nodules:",
        options: ["Thyroid function tests", "Ultrasound", "History and general examination", "Fine-needle aspiration (FNA)"],
        answer: "Fine-needle aspiration (FNA)",
        explanation: "",
        image: "images/Screenshot (190).png"
    },
    
      {
        question: "Dietary extra calories in pregnant lady should be:",
        options: ["100–200 kcal/day", "200–300 kcal/day", "300–500 kcal/day", "500–700 kcal/day"],
        answer: "300–500 kcal/day",
        explanation: "**Expalantion:**\n\n Energy requirements are generally the same as non-pregnant women in the first trimester and then increase in the second trimester, estimated at 340 kcal and 452 kcal per day in the second and third trimesters, respectively. Furthermore, energy requirements vary significantly depending on a woman’s age, BMI, and activity level. \n Caloric intake should therefore be individualized based on these factors.",
        image: "images/Screenshot (192).png"
    },
    
      {
        question: "Menstrual blood is related to which layer of the endometrium?",
        options: ["Basal layer", "Functional layer", "Myometrium", "Perimetrium"],
        answer: "Functional layer",
        explanation: "",
        image: "images/Screenshot (193).png"
    },
    
      {
        question: "Most common cause of gastroenteritis in pediatrics is:",
        options: ["Rotavirus", "Norovirus", "Adenovirus", "Escherichia coli (E. coli)"],
        answer: "Rotavirus",
        explanation: "",
        image: "images/Screenshot (194).png"
    },
    
      {
        question: "About amebic liver abscess, one is true:",
        options: ["Multiple abscesses are common", "Solitary abscess is more common", "Typically located in the left lobe of the liver", "Caused by bacterial co-infection"],
        answer: "Solitary abscess is more common",
        explanation: "",
        image: "images/Screenshot (195).png"
    },
    
      {
        question: "One of the following is NOT true about pleomorphic adenoma:",
        options: ["Commonly affects the parotid gland", "Benign mixed tumor", "Slow-growing and painless", "Younger than 30"],
        answer: "Younger than 30",
        explanation: "",
        image: "images/Untitled Project (12).jpg"
    },
    
      {
        question: "All of the following are complications of diuretics except:",
        options: ["Hypokalemia", "Hyponatremia", "Hypoglycemia", "Hyperuricemia"],
        answer: "Hypoglycemia",
        explanation: "",
        image: "images/Screenshot (200).png"
    },
     
     
    // Add more questions here...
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