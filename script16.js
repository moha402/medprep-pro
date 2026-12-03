// Constants for HTML elements
const QUIZ_ID = 'quiz_2026_1st';
const quizData = [
{
    question: "A patient presents with heartburn and episodes of choking at night for the past 2 years. What is the most likely diagnosis?",
    options: [
        "Gastric ulcer",
        "Duodenal ulcer",
        "Gastric cancer",
        "Gastroesophageal reflux disease (GERD)"
    ],
    answer: "Gastroesophageal reflux disease (GERD)",
    explanation: "**Explanation:**\n\n• The correct answer is **Gastroesophageal reflux disease (GERD)**.\n\n• GERD occurs when gastric acid and contents frequently reflux from the stomach into the esophagus due to transient relaxations or incompetence of the lower esophageal sphincter (LES). The classic symptoms include:\n  • **Heartburn**: A burning retrosternal sensation.\n  • **Nocturnal choking/coughing**: When lying flat, refluxed acid can reach the upper airway (pharynx/larynx), triggering protective reflexes like choking, coughing, or laryngospasm.\n  • **Regurgitation**: The sensation of acid or fluid backing up into the throat or mouth.\n• The chronic 2-year history of heartburn combined with positional (nighttime) choking episodes makes GERD the most likely diagnosis.\n\n• Why the other options are incorrect:\n  • **Gastric ulcer**: False. Peptic ulcer disease typically presents with epigastric pain. Gastric ulcer pain often worsens shortly after eating, leading to food avoidance and weight loss. It does not classically cause heartburn or nocturnal choking.\n  • **Duodenal ulcer**: False. Duodenal ulcer pain classically occurs 2–3 hours after a meal or at night (when the stomach is empty) and is typically *relieved* by eating. It does not cause reflux or choking symptoms.\n  • **Gastric cancer**: False. While it can cause epigastric discomfort, gastric cancer typically presents with \"alarm\" symptoms such as progressive weight loss, early satiety, dysphagia, iron deficiency anemia, or overt GI bleeding (melena/hematemesis), rather than isolated chronic heartburn and choking.\n\n• **🧠 Exam pearl**: *GERD Presentation and Alarm Features:*\n  *– **Classic Symptoms**: Heartburn (pyrosis) and acid regurgitation, often worse when lying down or bending over.*\n  *– **Extraesophageal Symptoms**: Chronic cough, nocturnal choking/asthma-like symptoms, hoarseness (reflux laryngitis), and dental erosions.*\n  *– **Alarm Features (\"Red Flags\")** requiring prompt endoscopy (EGD) to rule out malignancy or strictures: **Dysphagia** (difficulty swallowing), **Odynophagia** (painful swallowing), unexplained **weight loss**, **GI bleeding** (anemia, melena), or onset of symptoms in an older patient (>60 years).*\n  *– **Initial Management**: Lifestyle modifications (weight loss, head-of-bed elevation, avoiding late meals) and a trial of Proton Pump Inhibitors (PPIs).*\n\n• Therefore, **gastroesophageal reflux disease (GERD) is the most likely diagnosis for chronic heartburn and nocturnal choking**.",
    image: ""
},

{
    question: "A patient with a history of liver cirrhosis presents with confusion, disorientation, altered sleep patterns, and asterixis. What is the most appropriate initial treatment for this patient?",
    options: [
        "Lactulose",
        "Propranolol",
        "Spironolactone",
        "Furosemide"
    ],
    answer: "Lactulose",
    explanation: "**Explanation:**\n\n• The correct answer is **Lactulose**.\n\n• The patient's presentation of confusion, altered sleep-wake cycles, and asterixis (a flapping tremor) in the setting of liver cirrhosis is classic for **hepatic encephalopathy (HE)**. This neuropsychiatric syndrome is caused by the accumulation of neurotoxins, primarily **ammonia**, due to impaired hepatic detoxification and portosystemic shunting.\n\n• **Lactulose**, a non-absorbable synthetic disaccharide, is the first-line pharmacological treatment. It works via three main mechanisms:\n  1. Colonic bacteria metabolize lactulose into short-chain fatty acids, **acidifying the colonic contents**.\n  2. This acidic environment promotes the conversion of absorbable ammonia (NH₃) into non-absorbable ammonium (NH₄⁺), a process known as \"ion trapping.\"\n  3. Its osmotic laxative effect increases bowel movements, facilitating the rapid excretion of the trapped ammonium and other nitrogenous wastes.\n\n• Why the other options are incorrect:\n  • **Propranolol**: False. This is a non-selective beta-blocker used for primary and secondary prophylaxis of esophageal variceal bleeding in patients with portal hypertension. It does not treat hepatic encephalopathy.\n  • **Spironolactone**: False. This is an aldosterone antagonist and the first-line diuretic for managing cirrhotic ascites.\n  • **Furosemide**: False. This is a loop diuretic often used in combination with spironolactone (typically in a 40:100 mg ratio) to manage ascites while maintaining normokalemia.\n\n• **🧠 Exam pearl**: *Hepatic Encephalopathy Management:*\n  *– **First-line treatment**: **Lactulose** (titrate dose to achieve 2–3 soft bowel movements per day).*\n  *– **Second-line/Adjunct**: **Rifaximin** (a non-absorbable antibiotic that decreases ammonia-producing gut flora), added for recurrent HE or if lactulose alone is insufficient.*\n  *– **Crucial Step**: Always identify and treat **precipitating factors**! Common triggers include **GI bleeding** (increased nitrogen load), **infections** (e.g., spontaneous bacterial peritonitis, UTI), **constipation**, **electrolyte imbalances** (hypokalemia), **dehydration**, and **sedative use**.*\n  *– **Classic Triad**: Cirrhosis + altered mental status + **asterixis** = Hepatic Encephalopathy.*\n\n• Therefore, **lactulose is the most appropriate initial treatment for hepatic encephalopathy**.",
    image: ""
},

{
    question: "According to the Rome IV criteria, which of the following patients does NOT meet the required symptom-duration criteria for a diagnosis of irritable bowel syndrome (IBS)?",
    options: [
        "A patient with abdominal pain",
        "A patient with bloating",
        "A patient with a change in stool frequency for 2 years",
        "A patient with weight gain",
        "A patient with a change in stool consistency for 2 months"
    ],
    answer: "A patient with a change in stool consistency for 2 months",
    explanation: "**Explanation:**\n\n• The correct answer is **A patient with a change in stool consistency for only 2 months**.\n\n• According to the Rome IV criteria, the diagnosis of Irritable Bowel Syndrome (IBS) requires recurrent abdominal pain, on average, at least 1 day per week in the **last 3 months**, associated with 2 or more of the following: related to defecation, associated with a change in stool frequency, or associated with a change in stool form (consistency).\n\n• Crucially, these symptom criteria must be fulfilled for the **last 3 months**, with the initial symptom onset occurring at least **6 months** prior to diagnosis. A patient whose symptoms have been present for only 2 months does not satisfy this mandatory duration requirement.\n\n• Why the other options are incorrect:\n  • **Abdominal pain / Change in stool frequency**: These are core diagnostic criteria for IBS. If they meet the time parameters, they are consistent with the diagnosis.\n  • **Bloating**: While not a formal diagnostic criterion in Rome IV, it is a very common supportive symptom in IBS patients.\n  • **Weight gain**: Weight gain is not a symptom of IBS. (Note: Unintentional weight *loss* is an \"alarm feature\" or red flag that points toward an organic disease like malignancy or inflammatory bowel disease, not IBS). However, the question specifically asks which patient fails the *symptom-duration* criteria, making the 2-month timeline the direct violation.\n\n• **🧠 Exam pearl**: *Rome IV Criteria for IBS:*\n  *– **Core symptom**: Recurrent abdominal pain ≥ 1 day/week in the **last 3 months**.*\n  *– **Must be associated with ≥ 2 of**: 1) Related to defecation, 2) Change in stool frequency, 3) Change in stool form (appearance).*\n  *– **Time requirement**: Criteria met for the last 3 months, with symptom onset at least **6 months** before diagnosis.*\n  *– **Alarm features (Red Flags) that rule OUT IBS**: Onset > 50 years, unintentional weight **loss**, overt GI bleeding, nocturnal diarrhea, iron deficiency anemia, or family history of IBD/colorectal cancer.*\n\n• Therefore, **a patient with symptoms lasting only 2 months does not meet the Rome IV duration criteria for IBS**.",
    image: ""
},

{
    question: "Which of the following is NOT a recognized cause of heavy menstrual bleeding (HMB)?",
    options: [
        "Uterine fibroids (leiomyomas)",
        "Adenomyosis",
        "Endometrial polyps",
        "Bleeding disorders (e.g., von Willebrand disease)",
        "Irritable bowel syndrome (IBS)"
    ],
    answer: "Irritable bowel syndrome (IBS)",
    explanation: "**Explanation:**\n\n• The correct answer is **Irritable bowel syndrome (IBS)**.\n\n• Heavy menstrual bleeding (HMB), formerly known as menorrhagia, can result from structural uterine abnormalities, hormonal/ovulatory disturbances, or systemic conditions affecting coagulation. IBS is a functional gastrointestinal disorder characterized by abdominal pain and altered bowel habits; it does not affect the menstrual cycle or uterine hemostasis and therefore does not cause HMB.\n\n• Why the other options are incorrect (as they ARE recognized causes of HMB):\n  • **Uterine fibroids (leiomyomas)**: True. Submucosal and large intramural fibroids increase the bleeding surface area of the endometrium and alter local uterine contractility, leading to HMB.\n  • **Adenomyosis**: True. The presence of endometrial tissue within the myometrium causes an enlarged, boggy uterus and is classically associated with heavy, painful periods (dysmenorrhea).\n  • **Endometrial polyps**: True. These benign overgrowths of endometrial tissue can cause irregular or heavy uterine bleeding.\n  • **Bleeding disorders**: True. Systemic coagulopathies, most notably **von Willebrand disease**, are a significant cause of HMB, particularly in adolescents presenting with heavy menses since menarche.\n\n• **🧠 Exam pearl**: *Abnormal Uterine Bleeding (AUB) Classification (FIGO **PALM-COEIN** system):*\n  *– **Structural causes (PALM - diagnosed by imaging/histopathology)**:*\n    *  ***P**olyp*\n    *  ***A**denomyosis*\n    *  ***L**eiomyoma (fibroids)*\n    *  ***M**alignancy and hyperplasia*\n  *– **Non-structural causes (COEIN)**:*\n    *  ***C**oagulopathy (e.g., von Willebrand disease, leukemia)*\n    *  ***O**vulatory dysfunction (e.g., PCOS, thyroid disorders, stress)*\n    *  ***E**ndometrial (primary endometrial hemostasis defects)*\n    *  ***I**atrogenic (e.g., copper IUDs, anticoagulants)*\n    *  ***N**ot otherwise classified*\n\n• Therefore, **IBS is the exception, as it is a gastrointestinal disorder and not a cause of heavy menstrual bleeding**.",
    image: ""
},

{
    question: "A 20-year-old patient presents with anemia, diarrhea, a bleeding tendency, abdominal pain, a right lower quadrant abdominal mass, and perianal skin tags. What is the most likely diagnosis?",
    options: [
        "Celiac disease",
        "Crohn's disease",
        "Ulcerative colitis",
        "Irritable bowel syndrome (IBS)"
    ],
    answer: "Crohn's disease",
    explanation: "**Explanation:**\n\n• The correct answer is **Crohn's disease**.\n\n• Crohn's disease is a chronic inflammatory bowel disease (IBD) that can affect any part of the gastrointestinal tract from the mouth to the anus, but it most commonly involves the terminal ileum and cecum. The clinical picture presented is classic for ileocecal Crohn's disease.\n\n• Why the other options are incorrect:\n  • **Celiac disease**: False. While celiac disease causes malabsorption, diarrhea, and nutritional-deficiency anemia (e.g., iron, folate), it does not cause a right lower quadrant inflammatory mass or perianal skin tags.\n  • **Ulcerative colitis**: False. UC typically presents with bloody diarrhea and involves continuous mucosal inflammation starting from the rectum and extending proximally. Perianal disease (like fistulas or large skin tags) and a distinct RLQ inflammatory mass are much less characteristic of UC compared to Crohn's.\n  • **Irritable bowel syndrome (IBS)**: False. IBS is a functional gastrointestinal disorder. By definition, it does not cause \"alarm\" or structural features such as anemia, overt bleeding, or a palpable inflammatory abdominal mass.\n  • **Crohn's disease**: True. The combination of an RLQ mass (representing an inflammatory phlegmon or thickened terminal ileum), perianal disease (skin tags, fissures, fistulas), chronic diarrhea, and abdominal pain in a young adult strongly points to Crohn's disease. The anemia can result from chronic disease, intestinal blood loss, or malabsorption (e.g., B12 in the terminal ileum). The bleeding tendency may reflect vitamin K deficiency secondary to fat malabsorption.\n\n• **🧠 Exam pearl**: *Crohn's Disease vs. Ulcerative Colitis:*\n  *– **Crohn's Disease**: **Skip lesions**, **transmural inflammation** (leads to fistulas, strictures, and abscesses), **perianal disease** (tags, fissures, fistulas), noncaseating granulomas, and right lower quadrant (RLQ) pain/mass (terminal ileitis).*\n  *– **Ulcerative Colitis**: **Continuous lesions**, **mucosal/submucosal inflammation** only, always involves the **rectum**, crypt abscesses, and bloody diarrhea. Associated with Primary Sclerosing Cholangitis (PSC) and p-ANCA.*\n  *– **Key Clinical Clue**: A right lower quadrant mass in a young patient with chronic diarrhea and perianal findings should always raise high suspicion for **ileocecal Crohn's disease**.*\n\n• Therefore, **Crohn's disease is the most likely diagnosis for this patient's presentation**.",
    image: ""
},

{
    question: "A patient with a known history of ulcerative colitis (UC) presents with jaundice and hyperbilirubinemia. What is the most likely associated diagnosis?",
    options: [
        "Primary sclerosing cholangitis (PSC)",
        "Primary biliary cholangitis (PBC)",
        "Acute cholecystitis",
        "Acute viral hepatitis"
    ],
    answer: "Primary sclerosing cholangitis (PSC)",
    explanation: "**Explanation:**\n\n• The correct answer is **Primary sclerosing cholangitis (PSC)**.\n\n• Primary sclerosing cholangitis is a chronic, progressive cholestatic liver disease characterized by inflammation, fibrosis, and stricturing of the medium and large intrahepatic and extrahepatic bile ducts. It has a very strong, classic association with inflammatory bowel disease, particularly **ulcerative colitis (UC)**. Approximately 70–80% of patients with PSC have underlying UC.\n\n• Why the other options are incorrect:\n  • **Primary biliary cholangitis (PBC)**: False. PBC is an autoimmune disease characterized by the destruction of small *intrahepatic* bile ducts. It predominantly affects middle-aged women and is associated with other autoimmune conditions (like Sjögren syndrome or Hashimoto thyroiditis) and anti-mitochondrial antibodies (AMA), but it does *not* have a strong association with ulcerative colitis.\n  • **Acute cholecystitis**: False. This is acute inflammation of the gallbladder, typically due to gallstone impaction in the cystic duct. It presents with right upper quadrant pain, fever, and a positive Murphy's sign, rather than painless progressive jaundice, and has no specific association with UC.\n  • **Acute viral hepatitis**: False. While it causes jaundice and elevated liver enzymes (a hepatocellular pattern rather than a cholestatic one), it is caused by hepatotropic viruses (HAV, HBV, HCV, etc.) and has no specific epidemiological association with ulcerative colitis.\n\n• **🧠 Exam pearl**: *Cholestatic Liver Diseases: PSC vs. PBC:*\n  *– **Primary Sclerosing Cholangitis (PSC)**: Affects **intra- and extrahepatic** bile ducts. Strongly associated with **Ulcerative Colitis**. Imaging (MRCP/ERCP) shows a **\"beaded\" appearance** (multifocal strictures and dilations). Histology shows **\"onion-skin\" fibrosis**. High risk of **cholangiocarcinoma**. Often p-ANCA positive.*\n  *– **Primary Biliary Cholangitis (PBC)**: Affects only small **intrahepatic** bile ducts. Associated with other autoimmune diseases. Serology is highly positive for **Anti-Mitochondrial Antibodies (AMA)**. Histology shows florid duct lesions (granulomatous destruction of bile ducts).*\n  *– **Rule of thumb**: Ulcerative Colitis + Cholestatic Jaundice (elevated ALP/GGT) = Think **PSC**.*\n\n• Therefore, **primary sclerosing cholangitis (PSC) is the most likely associated diagnosis for a UC patient presenting with jaundice**.",
    image: ""
},

{
    question: "Which of the following is the most common extraintestinal manifestation of inflammatory bowel disease (IBD)?",
    options: [
        "Chronic obstructive pulmonary disease (COPD)",
        "Asthma",
        "Seronegative arthritis",
        "Valvular heart disease"
    ],
    answer: "Seronegative arthritis",
    explanation: "**Explanation:**\n\n• The correct answer is **Seronegative arthritis**.\n\n• Musculoskeletal manifestations are the most common extraintestinal manifestations of inflammatory bowel disease (IBD), affecting up to 30% of patients. They typically present as a **seronegative spondyloarthropathy** (meaning they are rheumatoid factor-negative).\n\n• This can manifest as:\n  • **Peripheral arthritis**: Often asymmetric and affecting large joints (e.g., knees, ankles, wrists). Type 1 (pauciarticular) often parallels bowel disease activity, while Type 2 (polyarticular) may run an independent course.\n  • **Axial arthritis**: Includes sacroiliitis and ankylosing spondylitis, which typically progress independently of intestinal inflammation and are strongly associated with the HLA-B27 genotype.\n\n• Why the other options are incorrect:\n  • **Chronic obstructive pulmonary disease (COPD)**: False. While rare pulmonary manifestations of IBD exist (such as bronchiectasis or chronic bronchitis-like airway inflammation), COPD is primarily caused by smoking or environmental exposures and is not a characteristic extraintestinal manifestation of IBD.\n  • **Asthma**: False. Asthma is an atopic/allergic airway disease and is not classically associated with IBD.\n  • **Valvular heart disease**: False. While IBD patients are in a hypercoagulable state (increasing the risk of DVT/PE) and can rarely have myocarditis, valvular heart disease is not a recognized common extraintestinal manifestation.\n\n• **🧠 Exam pearl**: *Classic Extraintestinal Manifestations of IBD:*\n  *– **Joints (Most common)**: Peripheral arthritis, sacroiliitis, ankylosing spondylitis.*\n  *– **Skin**: **Erythema nodosum** (tender red nodules on shins; parallels bowel disease activity), **Pyoderma gangrenosum** (painful ulcerating lesions; often independent of bowel activity).*\n  *– **Eyes**: **Episcleritis** (parallels disease activity), **Uveitis** (independent of disease activity; requires urgent ophthalmology evaluation to prevent blindness).*\n  *– **Hepatobiliary**: **Primary sclerosing cholangitis (PSC)** (strongly associated with UC, independent of bowel activity), gallstones (due to bile acid malabsorption in Crohn's terminal ileitis).*\n  *– **Renal**: Calcium oxalate kidney stones (due to fat malabsorption binding calcium in the gut, leaving oxalate free to be absorbed in Crohn's disease).*\n\n• Therefore, **seronegative arthritis is the most common extraintestinal manifestation of inflammatory bowel disease**.",
    image: ""
},

{
    question: "A patient presents with tremors, palpitations, and weight loss. On physical examination, a midline neck nodule is noted that moves with swallowing. Eye examination is normal. What is the most likely diagnosis?",
    options: [
        "Graves' disease",
        "Thyroid cancer",
        "Thyroglossal duct cyst",
        "Toxic thyroid nodule"
    ],
    answer: "Toxic thyroid nodule",
    explanation: "**Explanation:**\n\n• The correct answer is **Toxic thyroid nodule**.\n\n• The patient is presenting with classic symptoms of hyperthyroidism (tremors, palpitations, and weight loss). The physical exam reveals a midline neck nodule that moves with swallowing, which is characteristic of a thyroid mass (since the thyroid gland is enclosed in the pretracheal fascia, attaching it to the larynx and trachea).\n\n• A **toxic thyroid nodule** (toxic adenoma) is a benign, autonomously functioning thyroid nodule that produces excess thyroid hormone independent of TSH regulation, leading to hyperthyroidism. The normal eye examination (absence of exophthalmos or Graves' ophthalmopathy) further supports a non-Graves' etiology.\n\n• Why the other options are incorrect:\n  • **Graves' disease**: False. Graves' disease is the most common cause of hyperthyroidism, but it typically presents with a *diffuse*, smooth goiter rather than a distinct solitary nodule. Furthermore, Graves' is uniquely associated with infiltrative ophthalmopathy (exophthalmos, periorbital edema), which is absent in this patient.\n  • **Thyroid cancer**: False. While thyroid cancer presents as a thyroid nodule that moves with swallowing, it is almost always non-functioning (\"cold\" on a radioactive iodine scan) and does *not* cause hyperthyroidism.\n  • **Thyroglossal duct cyst**: False. A thyroglossal duct cyst presents as a midline neck mass, but its classic distinguishing physical exam finding is that it moves upward with **tongue protrusion** (as well as swallowing), because it is connected to the base of the tongue via the thyroglossal tract. It also does not secrete thyroid hormone.\n\n• **🧠 Exam pearl**: *Differentiating Neck Masses and Hyperthyroidism:*\n  *– **Moves with swallowing**: Thyroid masses (goiter, adenoma, carcinoma) and thyroglossal duct cysts.*\n  *– **Moves with tongue protrusion**: **Thyroglossal duct cyst** (classic board clue).*\n  *– **Hyperthyroidism + Diffuse Goiter + Eye/Skin changes**: **Graves' disease** (TSH receptor antibodies).*\n  *– **Hyperthyroidism + Solitary Nodule**: **Toxic adenoma**.*\n  *– **Hyperthyroidism + Multiple Nodules**: **Toxic multinodular goiter**.*\n  *– **Thyroid nodule + Normal thyroid function**: Suspect benign adenoma or **thyroid cancer** (requires ultrasound and FNA biopsy).*\n\n• Therefore, **a toxic thyroid nodule is the most likely diagnosis for a patient with hyperthyroid symptoms and a solitary functioning thyroid nodule without eye involvement**.",
    image: ""
},

{
    question: "What is the most common congenital neck mass in children?",
    options: [
        "Dermoid cyst",
        "Branchial cleft cyst",
        "Thyroglossal duct cyst",
        "Cystic hygroma"
    ],
    answer: "Thyroglossal duct cyst",
    explanation: "**Explanation:**\n\n• The correct answer is **Thyroglossal duct cyst**.\n\n• A thyroglossal duct cyst is the most common congenital midline neck mass in children. It results from the incomplete obliteration of the thyroglossal duct during embryological development as the thyroid gland descends from the foramen cecum at the base of the tongue to its final position in the lower neck.\n\n• **Typical features:**\n  • Presents as a painless, fluctuant **midline** neck mass.\n  • Commonly located just inferior to the hyoid bone.\n  • **Moves upward with swallowing** (due to attachment to the larynx/hyoid).\n  • **Moves upward with tongue protrusion** (due to attachment to the base of the tongue via the thyroglossal tract) — *this is the most important diagnostic clinical clue.*\n\n• Why the other options are incorrect:\n  • **Dermoid cyst**: False. While it can present as a midline neck mass, it is much less common than a thyroglossal duct cyst. Furthermore, dermoid cysts typically do *not* move with tongue protrusion.\n  • **Branchial cleft cyst**: False. This is the most common congenital *lateral* neck mass. It typically presents along the anterior border of the sternocleidomastoid (SCM) muscle (usually a 2nd branchial cleft anomaly) and does not move with tongue protrusion.\n  • **Cystic hygroma**: False. This is a congenital lymphatic malformation (lymphangioma) that typically presents as a soft, compressible, transilluminating mass in the *posterior triangle* (lateral neck). It is strongly associated with chromosomal aneuploidies like Turner syndrome and Down syndrome.\n\n• **🧠 Exam pearl**: *Congenital Neck Masses:*\n  *– **Midline mass + moves with tongue protrusion** = **Thyroglossal duct cyst**.*\n  *– **Lateral mass (anterior to SCM)** = **Branchial cleft cyst**.*\n  *– **Lateral mass (posterior triangle, transilluminates)** = **Cystic hygroma**.*\n  *– **Crucial Pre-op Step**: Before surgically excising a thyroglossal duct cyst (via the **Sistrunk procedure**, which removes the cyst, the tract, and the mid-portion of the hyoid bone to prevent recurrence), you **must** perform a thyroid ultrasound. This confirms the presence of a normal thyroid gland in the lower neck, because in some cases, the cyst itself may contain the patient's *only* functioning ectopic thyroid tissue!*\n\n• Therefore, **a thyroglossal duct cyst is the most common congenital neck mass in children**.",
    image: ""
},

{
    question: "What is the most common cause of hypercalcemia in the general population?",
    options: [
        "Primary hyperparathyroidism",
        "Malignancy",
        "Vitamin D intoxication",
        "Sarcoidosis"
    ],
    answer: "Primary hyperparathyroidism",
    explanation: "**Explanation:**\n\n• The correct answer is **Primary hyperparathyroidism**.\n\n• The etiology of hypercalcemia depends heavily on the clinical setting. In the general, asymptomatic outpatient population, **primary hyperparathyroidism** is by far the most common cause (accounting for >90% of cases). It is usually caused by a solitary parathyroid adenoma that autonomously secretes excessive parathyroid hormone (PTH), leading to increased bone resorption, renal calcium reabsorption, and intestinal calcium absorption.\n\n• Why the other options are incorrect:\n  • **Malignancy**: False. Malignancy is the most common cause of hypercalcemia in *hospitalized* (inpatient) populations and is usually a sign of advanced, symptomatic disease. It occurs via bone metastases (local osteolytic hypercalcemia) or the secretion of parathyroid hormone-related peptide (PTHrP) by tumors (e.g., squamous cell carcinomas, renal cell carcinoma).\n  • **Vitamin D intoxication**: False. Excessive intake of vitamin D supplements can cause hypercalcemia by increasing intestinal calcium absorption, but it is much less common than primary hyperparathyroidism.\n  • **Sarcoidosis**: False. Granulomatous diseases like sarcoidosis can cause hypercalcemia because the macrophages within the granulomas possess 1-alpha-hydroxylase activity, which converts 25-hydroxyvitamin D to the active 1,25-dihydroxyvitamin D independent of PTH regulation. However, it is a much less common cause overall.\n\n• **🧠 Exam pearl**: *Hypercalcemia Etiology by Setting:*\n  *– **Outpatient (ambulatory)**: **Primary hyperparathyroidism** (>90% of cases).*\n  *– **Inpatient (hospitalized)**: **Malignancy** (e.g., multiple myeloma, breast cancer, squamous cell lung cancer).*\n  *– **Diagnostic workup step 1**: After confirming true (ionized or albumin-corrected) hypercalcemia, the very next step is to measure **intact PTH**.*\n    *  *High or inappropriately normal PTH → **PTH-mediated** (Primary hyperparathyroidism, Familial hypocalciuric hypercalcemia).*\n    *  *Low/suppressed PTH → **PTH-independent** (Malignancy, Vitamin D toxicity, Granulomatous disease, Thiazide diuretics).*\n\n• Therefore, **primary hyperparathyroidism is the most common cause of hypercalcemia in the general outpatient population**.",
    image: ""
},

{
    question: "Which of the following electrolyte abnormalities is characteristically associated with type 4 renal tubular acidosis (RTA)?",
    options: [
        "Hypokalemia",
        "Hyperkalemia",
        "Hypernatremia",
        "Hypercalcemia"
    ],
    answer: "Hyperkalemia",
    explanation: "**Explanation:**\n\n• The correct answer is **Hyperkalemia**.\n\n• Type 4 renal tubular acidosis (RTA) results from reduced aldosterone production or impaired aldosterone action (aldosterone resistance). Aldosterone normally promotes sodium reabsorption in exchange for potassium and hydrogen ion excretion in the distal tubule and collecting duct.\n\n• When aldosterone is deficient or ineffective:\n  • Reduced potassium secretion → **hyperkalemia**.\n  • Reduced hydrogen ion secretion → metabolic acidosis.\n  • Hyperkalemia also impairs renal ammoniagenesis, further reducing the kidney's ability to excrete acid (H⁺).\n  • This results in a normal anion gap (hyperchloremic) metabolic acidosis.\n• Common causes include diabetic nephropathy (hyporeninemic hypoaldosteronism), ACE inhibitors, ARBs, NSAIDs, and potassium-sparing diuretics (e.g., spironolactone).\n\n• Why the other options are incorrect:\n  • **Hypokalemia**: False. Hypokalemia is characteristically seen in Type 1 (distal) and Type 2 (proximal) RTA, not Type 4.\n  • **Hypernatremia**: False. Sodium handling is usually relatively preserved; hypernatremia is not a characteristic finding of Type 4 RTA.\n  • **Hypercalcemia**: False. Hypercalcemia is not associated with Type 4 RTA. (Hypercalcemia and hypercalciuria are more commonly associated with kidney stone formation in Type 1 RTA).\n\n• **🧠 Exam pearl**: *Renal Tubular Acidosis (RTA) Summary:*\n  *– **Type 1 (Distal)**: Impaired H⁺ secretion. Urine pH > 5.5. **Hypokalemia**. Associated with kidney stones (calcium phosphate).*\n  *– **Type 2 (Proximal)**: Impaired HCO₃⁻ reabsorption. Urine pH < 5.5 (once plasma HCO₃⁻ is depleted). **Hypokalemia**. Associated with Fanconi syndrome.*\n  *– **Type 4 (Hyperkalemic)**: Hypoaldosteronism or aldosterone resistance. Urine pH < 5.5. **Hyperkalemia**. Most common type, often seen in mild renal insufficiency (e.g., diabetic nephropathy).*\n  *– **Rule of thumb**: Type 4 RTA is the *only* RTA associated with **hyperkalemia**.*\n\n• Therefore, **hyperkalemia is the characteristic electrolyte abnormality associated with type 4 RTA**.",
    image: ""
},

{
    question: "A patient presents with severe hyperkalemia (serum potassium >7.5 mmol/L). Which of the following is the most effective method for definitive removal of excess potassium from the body?",
    options: [
        "Furosemide",
        "Insulin and dextrose",
        "Calcium gluconate",
        "Urgent hemodialysis"
    ],
    answer: "Urgent hemodialysis",
    explanation: "**Explanation:**\n\n• The correct answer is **Urgent hemodialysis**.\n\n• Hemodialysis is the most effective, rapid, and definitive method for removing excess potassium directly from the bloodstream. It is the treatment of choice for severe, life-threatening hyperkalemia (e.g., K⁺ >7.0–7.5 mmol/L), hyperkalemia refractory to medical therapy, or in patients with severe renal impairment (e.g., oliguric acute kidney injury or end-stage renal disease) who cannot excrete potassium via the kidneys.\n\n• Why the other options are incorrect:\n  • **Furosemide**: False. While loop diuretics increase urinary potassium excretion, they require adequate renal function and urine output to be effective. They are not rapid or reliable enough as a standalone definitive treatment for severe, life-threatening hyperkalemia.\n  • **Insulin and dextrose**: False. Intravenous regular insulin (co-administered with dextrose to prevent hypoglycemia) activates the Na⁺/K⁺-ATPase pump, rapidly shifting potassium from the extracellular fluid into the cells. This temporarily lowers *serum* potassium levels to protect the heart, but it does **not** remove total-body potassium.\n  • **Calcium gluconate**: False. IV calcium (gluconate or chloride) is the most critical *first step* when ECG changes are present because it stabilizes the cardiac resting membrane potential and prevents fatal arrhythmias. However, it has absolutely **no effect** on serum potassium levels.\n\n• **🧠 Exam pearl**: *The 3 Pillars of Severe Hyperkalemia Management:*\n  *– **1. Stabilize the myocardium**: **IV Calcium gluconate/chloride**. (Acts in minutes. Does NOT lower K⁺).*\n  *– **2. Shift K⁺ intracellularly (Temporary bridge)**: **Insulin + Dextrose**, high-dose beta-2 agonists (Albuterol), or Sodium Bicarbonate (if acidotic). (Acts in 15-30 mins. Does NOT remove K⁺ from the body).*\n  *– **3. Eliminate K⁺ from the body (Definitive fix)**: **Hemodialysis** (most effective/rapid), Gastrointestinal cation exchangers (e.g., Patiromer, Sodium zirconium cyclosilicate - takes hours to days), or Loop diuretics (only if kidneys are functioning).*\n  *– **Golden Rule**: Always obtain an immediate **ECG** in severe hyperkalemia to look for peaked T waves, PR prolongation, QRS widening, or a sine-wave pattern.*\n\n• Therefore, **urgent hemodialysis is the most effective method for the definitive removal of excess potassium from the body**.",
    image: ""
},

{
    question: "A pediatric patient presents with severe hyperkalemia (K⁺ = 7.5 mmol/L). ECG shows peaked T waves. What is the first-line treatment?",
    options: [
        "Urgent hemodialysis",
        "Beta-2 agonist (e.g., salbutamol)",
        "Insulin with dextrose",
        "IV calcium gluconate"
    ],
    answer: "IV calcium gluconate",
    explanation: "**Explanation:**\n\n• The correct answer is **IV calcium gluconate**.\n\n• Severe hyperkalemia with concurrent ECG changes (such as peaked T waves, PR prolongation, widened QRS complexes, or a sine-wave pattern) is a life-threatening medical emergency due to the imminent risk of fatal ventricular arrhythmias or asystole. The absolute first step in management is the administration of **intravenous calcium** (calcium gluconate or calcium chloride) to stabilize the cardiac cell membrane.\n\n• Calcium raises the threshold potential, restoring the normal gradient between the resting membrane potential and the threshold potential, thereby reducing myocardial excitability. It works within 1 to 3 minutes to protect the heart, buying time for potassium-lowering therapies to take effect. Note that calcium does *not* lower serum potassium levels.\n\n• Why the other options are incorrect as the *first* step:\n  • **Urgent hemodialysis**: False. While hemodialysis is the most effective and definitive method for removing potassium from the body, it takes time to arrange and initiate. It is not the immediate first step when the heart requires urgent stabilization.\n  • **Beta-2 agonist (e.g., salbutamol)**: False. Nebulized albuterol drives potassium into the cells via the Na⁺/K⁺-ATPase pump, but its onset of action is 15–30 minutes. It is used as an adjunctive shifting agent, not the initial cardioprotective step.\n  • **Insulin with dextrose**: False. IV regular insulin (with dextrose to prevent hypoglycemia) is the most reliable agent for shifting potassium intracellularly. However, it takes 15–30 minutes to begin working. It should be administered immediately *after* IV calcium has been given to protect the myocardium.\n\n• **🧠 Exam pearl**: *The 3-Step Management of Severe Hyperkalemia with ECG Changes:*\n  *– **1. Protect the heart (Stabilize)**: **IV Calcium gluconate/chloride**. (Acts in 1–3 mins, lasts 30–60 mins. Does NOT lower K⁺).*\n  *– **2. Shift K⁺ intracellularly (Temporary fix)**: **Insulin + Dextrose**, nebulized **salbutamol**, or sodium bicarbonate (if acidotic). (Acts in 15–30 mins. Does NOT remove total body K⁺).*\n  *– **3. Remove K⁺ from the body (Definitive fix)**: **Hemodialysis**, loop diuretics (if kidneys are functioning), or GI cation exchangers (e.g., sodium polystyrene sulfonate, patiromer). (Acts in hours to days).*\n  *– **Golden Rule**: Never delay IV calcium to wait for lab confirmation or dialysis setup if characteristic ECG changes are present!*\n\n• Therefore, **IV calcium gluconate is the first-line treatment to immediately stabilize the cardiac membrane in severe hyperkalemia with ECG changes**.",
    image: ""
},

{
    question: "Which of the following conditions is characteristically associated with giant platelets (macrothrombocytes) and macrocytosis?",
    options: [
        "Immune thrombocytopenic purpura (ITP)",
        "Disseminated intravascular coagulation (DIC)",
        "Glanzmann thrombasthenia",
        "Bernard–Soulier syndrome"
    ],
    answer: "Bernard–Soulier syndrome",
    explanation: "**Explanation:**\n\n• The correct answer is **Bernard–Soulier syndrome**.\n\n• Bernard–Soulier syndrome is a rare, autosomal recessive inherited platelet adhesion disorder caused by a quantitative or qualitative defect in the **GPIb-IX-V receptor complex**, which normally binds von Willebrand factor (vWF) to mediate platelet adhesion to the injured subendothelium.\n\n• Characteristic findings include:\n  • **Giant platelets** (macrothrombocytes) on peripheral blood smear.\n  • Mild to moderate **thrombocytopenia**.\n  • Prolonged bleeding time.\n  • Impaired platelet adhesion.\n  • Absent or reduced ristocetin-induced platelet agglutination (which does *not* correct with the addition of normal plasma/vWF, distinguishing it from von Willebrand disease).\n\n• Why the other options are incorrect:\n  • **Immune thrombocytopenic purpura (ITP)**: False. While ITP causes increased platelet destruction and subsequent increased bone marrow production of young, large platelets (megathrombocytes), they are typically not as massively enlarged as the classic \"giant\" platelets seen in Bernard-Soulier syndrome, and ITP is an acquired autoimmune condition, not an inherited receptor defect.\n  • **Disseminated intravascular coagulation (DIC)**: False. DIC is a consumptive coagulopathy characterized by widespread microthrombi, thrombocytopenia, prolonged PT/aPTT, and elevated D-dimer. Giant platelets are not a characteristic finding.\n  • **Glanzmann thrombasthenia**: False. This is an inherited defect in the **GPIIb/IIIa receptor**, which is required for platelet *aggregation* (binding fibrinogen). Patients have normal platelet counts and normal platelet size/morphology.\n\n• **🧠 Exam pearl**: *Inherited Platelet Function Disorders:*\n  *– **Bernard–Soulier syndrome**: Defect in **GPIb** (Adhesion). **Giant platelets** + thrombocytopenia. Ristocetin assay is abnormal and does NOT correct with vWF.*\n  *– **Glanzmann thrombasthenia**: Defect in **GPIIb/IIIa** (Aggregation). **Normal platelet count and size**. Ristocetin assay is normal, but aggregation with ADP/epinephrine/collagen is absent.*\n  *– **Von Willebrand Disease (vWD)**: Defect in **vWF** (Adhesion and Factor VIII stabilization). Normal platelet morphology. Ristocetin assay is abnormal but **DOES correct** with the addition of normal vWF/plasma.*\n\n• Therefore, **Bernard–Soulier syndrome is classically associated with giant platelets (macrothrombocytes) and a defect in platelet adhesion**.",
    image: ""
},

{
    question: "What is the most common type of anemia during pregnancy?",
    options: [
        "Iron deficiency anemia",
        "Folate deficiency anemia",
        "Vitamin B12 deficiency anemia",
        "Hemolytic anemia"
    ],
    answer: "Iron deficiency anemia",
    explanation: "**Explanation:**\n\n• The correct answer is **Iron deficiency anemia**.\n\n• Iron deficiency anemia is by far the most common pathological anemia encountered during pregnancy. Pregnancy significantly increases maternal iron requirements due to:\n  • Expansion of the maternal red blood cell mass.\n  • Fetal and placental iron demands.\n  • The need to build maternal iron stores to compensate for blood loss during delivery and postpartum recovery.\n\n• Additionally, a \"physiological anemia\" of pregnancy occurs due to hemodilution; the maternal plasma volume expands disproportionately more (by about 40–50%) than the red blood cell mass (by about 20–30%), leading to a dilutional drop in hemoglobin concentration.\n\n• Why the other options are incorrect:\n  • **Folate deficiency anemia**: False. While folate requirements do increase during pregnancy (and deficiency can cause a megaloblastic anemia), it is much less common than iron deficiency, especially with routine prenatal vitamin supplementation containing folic acid.\n  • **Vitamin B12 deficiency anemia**: False. B12 deficiency is relatively rare in pregnancy unless the patient has a strict vegan diet, pernicious anemia, or a history of gastric bypass/malabsorption.\n  • **Hemolytic anemia**: False. While pregnancy-specific hemolytic conditions exist (e.g., HELLP syndrome, TTP, HUS, or autoimmune hemolytic anemia), they are relatively rare and represent pathological emergencies rather than the most common cause of anemia.\n\n• **🧠 Exam pearl**: *Anemia in Pregnancy:*\n  *– **Most common pathological anemia**: **Iron deficiency anemia** (microcytic, hypochromic, low ferritin, high TIBC).*\n  *– **Physiological anemia of pregnancy**: Dilutional effect due to disproportionate **plasma volume expansion** relative to RBC mass.*\n  *– **Diagnostic cutoffs for anemia in pregnancy (WHO/CDC)**: Hemoglobin **< 11.0 g/dL** in the 1st and 3rd trimesters, and **< 10.5 g/dL** in the 2nd trimester.*\n  *– **Folate vs. Iron**: Always remember that folic acid supplementation is critical *preconception* and in early pregnancy to prevent neural tube defects, but iron is the most common *deficiency* causing anemia later on.*\n\n• Therefore, **iron deficiency anemia is the most common type of anemia during pregnancy**.",
    image: ""
},

{
    question: "Which type of anemia is classically associated with low MCV and high RDW?",
    options: [
        "Aplastic anemia",
        "Thalassemia trait",
        "Anemia of chronic disease",
        "Iron deficiency anemia"
    ],
    answer: "Iron deficiency anemia",
    explanation: "**Explanation:**\n\n• The correct answer is **Iron deficiency anemia**.\n\n• Iron deficiency anemia (IDA) classically presents as a microcytic, hypochromic anemia. On a complete blood count (CBC), it is characterized by:\n  • **Low MCV (Mean Corpuscular Volume)**: The red blood cells are smaller than normal (microcytic) due to decreased hemoglobin synthesis.\n  • **High RDW (Red Cell Distribution Width)**: There is a high variation in red blood cell size (anisocytosis). As iron stores become progressively depleted, the bone marrow produces increasingly smaller RBCs, leading to a mix of normal-sized older cells and very small newer cells, which raises the RDW.\n\n• Why the other options are incorrect:\n  • **Thalassemia trait**: False. While thalassemia trait also causes microcytosis (often with a profoundly low MCV), the RDW is typically **normal** because the genetic defect causes a uniform reduction in globin chain synthesis, resulting in a homogeneous population of small cells. Additionally, the RBC count is often normal or elevated in thalassemia trait, whereas it is low in IDA.\n  • **Anemia of chronic disease (ACD)**: False. ACD is typically normocytic and normochromic, though it can become mildly microcytic in long-standing disease. The RDW is usually normal or only slightly elevated, and ferritin is normal or high (as it is an acute-phase reactant).\n  • **Aplastic anemia**: False. Aplastic anemia is a bone marrow failure syndrome causing pancytopenia. The few red blood cells that are produced are typically normocytic (normal MCV) or slightly macrocytic, with a normal RDW.\n\n• **🧠 Exam pearl**: *Differentiating Microcytic Anemias (IDA vs. Thalassemia Trait):*\n  *– **Iron Deficiency Anemia (IDA)**: **Low MCV**, **High RDW**, **Low RBC count**, **Low Ferritin**, High TIBC.*\n  *– **Thalassemia Trait**: **Very Low MCV**, **Normal RDW**, **Normal/High RBC count**, **Normal Ferritin**, Normal TIBC. (Target cells and basophilic stippling may be seen on peripheral smear).*\n  *– **Mentzer Index (MCV / RBC count)**: < 13 suggests Thalassemia trait; > 13 suggests Iron deficiency anemia.*\n  *– **Rule of thumb**: Microcytosis + High RDW = Iron deficiency. Microcytosis + Normal RDW = Thalassemia trait.*\n\n• Therefore, **iron deficiency anemia is classically associated with a low MCV and a high RDW**.",
    image: ""
},

{
    question: "A patient presents with signs and symptoms of anemia. Laboratory investigations reveal:\n- Hemoglobin: 9.7 g/dL (normal: 13–18 g/dL)\n- MCV: 112 fL (normal: 80–100 fL)\n- Bilirubin: Within normal range\nWhat is the most likely diagnosis?",
    options: [
        "Iron deficiency anemia (IDA)",
        "Anemia of chronic disease",
        "Hemolytic anemia",
        "Vitamin B12 deficiency anemia"
    ],
    answer: "Vitamin B12 deficiency anemia",
    explanation: "**Explanation:**\n\n• The correct answer is **Vitamin B12 deficiency anemia**.\n\n• The key laboratory finding here is an **MCV of 112 fL**, which classifies this as a **macrocytic anemia** (MCV > 100 fL). Vitamin B12 (and folate) deficiency leads to impaired DNA synthesis, resulting in delayed nuclear maturation relative to cytoplasmic maturation. This produces large, abnormal red blood cells known as a megaloblastic macrocytic anemia.\n\n• Why the other options are incorrect:\n  • **Iron deficiency anemia (IDA)**: False. IDA classically causes a *microcytic*, hypochromic anemia (MCV < 80 fL) due to insufficient hemoglobin synthesis.\n  • **Anemia of chronic disease**: False. This is typically a *normocytic*, normochromic anemia (MCV 80–100 fL), though it can occasionally be mildly microcytic in long-standing disease.\n  • **Hemolytic anemia**: False. While hemolytic anemia can present with an elevated MCV (due to a high number of large, immature reticulocytes), it is classically associated with increased RBC destruction. This would typically cause an **elevated indirect bilirubin**, elevated LDH, and low haptoglobin. The normal bilirubin in this patient makes significant hemolysis unlikely.\n\n• **🧠 Exam pearl**: *Anemia Classification by MCV:*\n  *– **Microcytic (MCV < 80 fL)**: Iron deficiency, Thalassemia, Lead poisoning, Sideroblastic anemia, Anemia of chronic disease (late).*\n  *– **Normocytic (MCV 80–100 fL)**: Acute blood loss, Anemia of chronic disease, Renal failure (low EPO), Bone marrow failure (aplastic anemia).*\n  *– **Macrocytic (MCV > 100 fL)**:*\n    *  ***Megaloblastic** (impaired DNA synthesis): **Vitamin B12 deficiency**, **Folate deficiency**. Look for **hypersegmented neutrophils** and macro-ovalocytes on the peripheral smear.*\n    *  ***Non-megaloblastic**: Alcohol use disorder, Liver disease, Hypothyroidism, Reticulocytosis (e.g., hemolysis).*\n  *– **B12 vs. Folate**: Both cause megaloblastic macrocytic anemia, but **B12 deficiency** presents with **neurological symptoms** (subacute combined degeneration of the spinal cord, paresthesias) and elevated **methylmalonic acid (MMA)** and homocysteine. Folate deficiency has no neurological symptoms and normal MMA.*\n\n• Therefore, **Vitamin B12 deficiency anemia is the most likely diagnosis for a patient with macrocytic anemia and normal bilirubin**.",
    image: ""
},

{
    question: "A patient with sickle cell anemia presents with a vaso-occlusive crisis. Which of the following findings is least consistent with sickle cell anemia and may suggest an alternative diagnosis?",
    options: [
        "Ankle ulcer",
        "Leukocytosis",
        "Scleral icterus",
        "Splenomegaly"
    ],
    answer: "Splenomegaly",
    explanation: "**Explanation:**\n\n• The correct answer is **Splenomegaly**.\n\n• In classic sickle cell anemia (Homozygous HbSS), the spleen is subjected to repeated episodes of microvascular occlusion and infarction due to sickled red blood cells. By early childhood (typically between ages 2 and 4), this repeated damage leads to a shrunken, fibrotic, and non-functional spleen—a process known as **autosplenectomy** (functional asplenia). Therefore, finding an enlarged spleen (splenomegaly) in an older child or adult with presumed HbSS is highly unusual and should prompt consideration of alternative diagnoses, such as HbSC disease, sickle beta-thalassemia, or another hemolytic disorder.\n\n• Why the other options are incorrect (as they ARE consistent with sickle cell disease):\n  • **Ankle ulcer**: True. Chronic lower extremity (especially medial malleolus/ankle) ulcers are a well-recognized complication of sickle cell disease, caused by chronic vaso-occlusion, poor tissue perfusion, and hemolysis-induced nitric oxide depletion.\n  • **Leukocytosis**: True. A mildly elevated white blood cell count is a common baseline finding in sickle cell patients due to chronic inflammation, bone marrow hyperplasia, and demargination. It frequently spikes further during a vaso-occlusive crisis or concurrent infection.\n  • **Scleral icterus**: True. Sickle cell anemia is a chronic hemolytic anemia. The continuous destruction of red blood cells leads to increased production of unconjugated bilirubin, commonly resulting in baseline jaundice and scleral icterus.\n\n• **🧠 Exam pearl**: *Sickle Cell Disease and the Spleen:*\n  *– **HbSS (Sickle Cell Anemia)**: Repeated infarctions lead to **autosplenectomy** (shrunken, fibrotic spleen) by early childhood. This renders patients highly susceptible to infections by **encapsulated organisms** (e.g., *Streptococcus pneumoniae*, *Haemophilus influenzae*, *Neisseria meningitidis*).*\n  *– **HbSC Disease & Sickle β-thalassemia**: These milder variants have less severe sickling. **Splenomegaly often persists into adulthood**, and these patients are at risk for splenic sequestration crises later in life.*\n  *– **Splenic Sequestration Crisis**: A life-threatening emergency seen mostly in *young children* with HbSS (before autosplenectomy occurs) or adults with HbSC, characterized by rapid pooling of blood in the spleen, causing sudden splenomegaly, severe anemia, and hypovolemic shock.*\n\n• Therefore, **splenomegaly is the least consistent finding in an older patient with classic sickle cell anemia (HbSS)**.",
    image: ""
},

{
    question: "Which of the following conditions can cause metabolic alkalosis?",
    options: [
        "Hemorrhagic shock",
        "Septic shock",
        "Vomiting",
        "Diabetic ketoacidosis (DKA)"
    ],
    answer: "Vomiting",
    explanation: "**Explanation:**\n\n• The correct answer is **Vomiting**.\n\n• Vomiting causes a direct loss of gastric hydrochloric acid (HCl) from the stomach. This results in the loss of hydrogen ions (H⁺) and chloride ions (Cl⁻), leading to a relative increase in serum bicarbonate and the generation of a **metabolic alkalosis**. Furthermore, the resulting volume depletion and chloride loss stimulate the renin-angiotensin-aldosterone system (RAAS) and impair the kidney's ability to excrete excess bicarbonate, thereby *maintaining* the alkalosis (often termed contraction alkalosis).\n\n• Why the other options are incorrect:\n  • **Hemorrhagic shock**: False. Severe blood loss leads to tissue hypoperfusion and anaerobic metabolism, which generates lactic acid. This causes a **high-anion-gap metabolic acidosis**, not alkalosis.\n  • **Septic shock**: False. Similar to hemorrhagic shock, sepsis causes systemic vasodilation, microvascular dysfunction, and poor tissue perfusion, leading to lactic acid accumulation and a **high-anion-gap metabolic acidosis**.\n  • **Diabetic ketoacidosis (DKA)**: False. DKA is characterized by an absolute or relative insulin deficiency, leading to the unregulated breakdown of fats and the accumulation of ketoacids (beta-hydroxybutyrate and acetoacetate). This causes a classic **high-anion-gap metabolic acidosis**.\n\n• **🧠 Exam pearl**: *Common Acid-Base Disturbances:*\n  *– **Metabolic Alkalosis**: **Vomiting/NG suction** (loss of H⁺ and Cl⁻), diuretic use (loop/thiazides), hyperaldosteronism.*\n  *– **High-Anion-Gap Metabolic Acidosis (MUDPILES)**: **DKA**, **Lactic acidosis** (shock, sepsis, ischemia), Uremia, Salicylates, Methanol, Ethylene glycol.*\n  *– **Normal-Anion-Gap Metabolic Acidosis (HARDASS)**: **Diarrhea** (loss of intestinal HCO₃⁻), Renal tubular acidosis (RTA), Addison's disease.*\n  *– **Rule of thumb**: Vomiting (loss of stomach acid) = metabolic alkalosis. Diarrhea (loss of intestinal base) = metabolic acidosis.*\n\n• Therefore, **vomiting is the classic cause of metabolic alkalosis among the choices provided**.",
    image: ""
},

{
    question: "Which of the following coagulation profiles is characteristic of Hemophilia A?",
    options: [
        "Prolonged PT and normal aPTT",
        "Normal PT and prolonged aPTT",
        "Prolonged PT and prolonged aPTT",
        "Normal PT and normal aPTT"
    ],
    answer: "Normal PT and prolonged aPTT",
    explanation: "**Explanation:**\n\n• The correct answer is **Normal PT and prolonged aPTT**.\n\n• Hemophilia A is an X-linked recessive bleeding disorder caused by a deficiency of **coagulation Factor VIII**. Factor VIII is a crucial cofactor in the **intrinsic coagulation pathway**.\n\n• The coagulation cascade is evaluated using two main screening tests:\n  • **Prothrombin Time (PT)**: Evaluates the *extrinsic* and common pathways (Factors VII, X, V, II, fibrinogen). Since Factor VIII is not involved here, the PT remains **normal**.\n  • **Activated Partial Thromboplastin Time (aPTT)**: Evaluates the *intrinsic* and common pathways (Factors XII, XI, IX, VIII, X, V, II, fibrinogen). Because Factor VIII is deficient, the aPTT is **prolonged**.\n  • *Note*: Platelet count and bleeding time are typically normal in hemophilias, as these are disorders of secondary hemostasis (coagulation factors), not primary hemostasis (platelets).\n\n• Why the other options are incorrect:\n  • **Prolonged PT and normal aPTT**: False. This pattern indicates a defect isolated to the *extrinsic* pathway, classically seen in early Vitamin K deficiency, early liver disease, or a rare Factor VII deficiency.\n  • **Prolonged PT and prolonged aPTT**: False. This indicates a defect in the *common* pathway (Factors X, V, II, fibrinogen) or a global coagulopathy, such as severe liver disease, disseminated intravascular coagulation (DIC), supratherapeutic anticoagulation, or severe Vitamin K deficiency.\n  • **Normal PT and normal aPTT**: False. While mild Hemophilia A (Factor VIII levels 5-40%) can occasionally yield a normal aPTT depending on the sensitivity of the laboratory reagent used, the *characteristic* and classic board profile for Hemophilia A is a prolonged aPTT.\n\n• **🧠 Exam pearl**: *Coagulation Cascade & Bleeding Disorders:*\n  *– **Intrinsic Pathway (aPTT)**: Factors XII, XI, IX, **VIII**. Deficiencies (**Hemophilia A** [VIII], **Hemophilia B** [IX]) cause **isolated prolonged aPTT**.*\n  *– **Extrinsic Pathway (PT)**: Factor VII. Deficiency causes **isolated prolonged PT**.*\n  *– **Common Pathway (PT & aPTT)**: Factors X, V, II (prothrombin), I (fibrinogen). Deficiencies cause **prolonged PT and aPTT**.*\n  *– **von Willebrand Disease (vWD)**: vWF stabilizes Factor VIII and mediates platelet adhesion. Bleeding time is prolonged. PT is normal. aPTT can be **normal or prolonged** (depending on how low Factor VIII drops).*\n  *– **Vitamin K Deficiency / Warfarin**: Affects Factors II, VII, IX, X, Proteins C & S. PT prolongs first (Factor VII has the shortest half-life), followed by aPTT.*\n  *– **Platelet disorders (e.g., ITP, Bernard-Soulier, Glanzmann)**: PT and aPTT are **normal**; Bleeding time is prolonged.*\n\n• Therefore, **an isolated prolonged aPTT with a normal PT is the characteristic coagulation profile of Hemophilia A**.",
    image: ""
},

{
    question: "Which of the following is the most sensitive clinical sign of spinal muscular atrophy type 1 (Werdnig–Hoffmann disease)?",
    options: [
        "Absent deep tendon reflexes",
        "Tongue fasciculations",
        "Frog-leg position",
        "Floppy baby (generalized hypotonia)"
    ],
    answer: "Tongue fasciculations",
    explanation: "**Explanation:**\n\n• The correct answer is **Tongue fasciculations**.\n\n• Spinal muscular atrophy (SMA) type 1 (Werdnig-Hoffmann disease) is an autosomal recessive neurodegenerative disorder caused by a mutation or deletion in the *SMN1* gene. This leads to the progressive degeneration of the anterior horn cells in the spinal cord and motor nuclei in the lower brainstem.\n\n• Because anterior horn cells are lower motor neurons (LMNs), their destruction produces classic LMN signs. While generalized hypotonia, absent deep tendon reflexes, and a frog-leg posture are all seen in SMA type 1, **tongue fasciculations** are a highly specific and characteristic clinical clue. Observing a fasciculating tongue in a profoundly hypotonic infant strongly points toward SMA and helps distinguish it from the many other causes of a \"floppy baby.\"\n\n• Why the other options are incorrect (as they are less specific):\n  • **Absent deep tendon reflexes**: False exception. While areflexia is a classic LMN sign seen in SMA, it is not specific and occurs in many other lower motor neuron, peripheral nerve, or neuromuscular junction disorders (e.g., Guillain-Barré syndrome, infant botulism).\n  • **Frog-leg position**: False. This posture (hips abducted and externally rotated, knees flexed) is a non-specific mechanical result of severe proximal muscle weakness and gravity, seen in many neuromuscular diseases.\n  • **Floppy baby (generalized hypotonia)**: False exception. While SMA type 1 classically presents as a \"floppy infant,\" hypotonia is a very broad symptom with a vast differential diagnosis. It includes central causes (e.g., hypoxic-ischemic encephalopathy, Down syndrome, Prader-Willi syndrome) and other peripheral causes (e.g., congenital myopathies, metabolic disorders). It is highly sensitive for neuromuscular illness but lacks the specificity of tongue fasciculations for SMA.\n\n• **🧠 Exam pearl**: *SMA Type 1 (Werdnig-Hoffmann Disease) High-Yield Facts:*\n  *– **Genetics**: Autosomal recessive, *SMN1* gene mutation (chromosome 5q).*\n  *– **Pathology**: Degeneration of **anterior horn cells** (Lower Motor Neurons).*\n  *– **Classic Presentation**: **\"Floppy infant\"** presenting **< 6 months of age**.*\n  *– **Key Distinguishing Sign**: **Tongue fasciculations** (due to cranial nerve XII lower motor neuron involvement).*\n  *– **Other signs**: Areflexia, bell-shaped chest with paradoxical breathing (due to severe intercostal weakness with relative sparing of the diaphragm), and severe symmetric weakness (proximal > distal).*\n  *– **Prognosis**: Historically fatal by age 2 due to respiratory failure, though newer disease-modifying therapies (e.g., nusinersen, onasemnogene abeparvovec) have significantly improved outcomes if started early.*\n\n• Therefore, **tongue fasciculations are the most characteristic and diagnostically useful clinical sign for identifying SMA type 1 among the causes of a floppy infant**.",
    image: ""
},

{
    question: "Which of the following diseases is characterized by a combination of upper motor neuron (UMN) and lower motor neuron (LMN) signs?",
    options: [
        "Alzheimer's disease",
        "Parkinson's disease",
        "Multiple sclerosis (MS)",
        "Amyotrophic lateral sclerosis (ALS)"
    ],
    answer: "Amyotrophic lateral sclerosis (ALS)",
    explanation: "**Explanation:**\n\n• The correct answer is **Amyotrophic lateral sclerosis (ALS)**.\n\n• Amyotrophic lateral sclerosis (ALS), also known as Lou Gehrig's disease, is a progressive, fatal neurodegenerative disorder that uniquely affects both upper and lower motor neurons.\n  • **Upper motor neurons (UMNs)**: Degeneration occurs in the motor cortex and corticospinal/corticobulbar tracts.\n  • **Lower motor neurons (LMNs)**: Degeneration occurs in the brainstem motor nuclei and the anterior horn cells of the spinal cord.\n• The simultaneous presence of UMN and LMN signs in multiple body regions without sensory deficits is the clinical hallmark of ALS.\n\n• Why the other options are incorrect:\n  • **Alzheimer's disease**: False. Alzheimer's is a neurodegenerative disease primarily affecting the cerebral cortex and hippocampus, leading to progressive cognitive decline and dementia, not motor neuron degeneration.\n  • **Parkinson's disease**: False. Parkinson's is a movement disorder caused by the loss of dopaminergic neurons in the substantia nigra pars compacta. It presents with extrapyramidal signs (resting tremor, bradykinesia, cogwheel rigidity), not classic UMN/LMN signs.\n  • **Multiple sclerosis (MS)**: False. MS is an autoimmune demyelinating disease of the central nervous system (CNS). While it can cause UMN signs (e.g., spasticity, hyperreflexia) due to CNS white matter lesions, it does not cause LMN signs because it spares the peripheral nervous system and anterior horn cells.\n\n• **🧠 Exam pearl**: *Upper vs. Lower Motor Neuron Signs:*\n  *– **UMN Signs** (Corticospinal tract lesions): **Hyperreflexia**, **spasticity**, **positive Babinski sign** (upgoing plantar reflex), increased muscle tone, pronator drift.*\n  *– **LMN Signs** (Anterior horn cell or peripheral nerve lesions): **Hyporeflexia/areflexia**, **flaccidity** (decreased muscle tone), **fasciculations**, profound **muscle atrophy**.*\n  *– **ALS Clinical Picture**: Asymmetric limb weakness, bulbar symptoms (dysarthria, dysphagia), and eventual respiratory failure. Sensation, bowel/bladder function, and extraocular movements are typically **spared**.*\n\n• Therefore, **ALS is uniquely characterized by the simultaneous degeneration of both upper and lower motor neurons**.",
    image: ""
},

{
    question: "A patient presents with chest pain. ECG shows ST-segment elevation in leads II, III, and aVF.\n\nWhich coronary artery is most likely affected?",
    options: [
        "Left anterior descending artery (LAD)",
        "Left circumflex artery (LCX)",
        "Right coronary artery (RCA)",
        "Left main coronary artery"
    ],
    answer: "Right coronary artery (RCA)",
    explanation: "**Explanation:**\n\n• The correct answer is **Right coronary artery (RCA)**.\n\n• ST-segment elevation in leads II, III, and aVF on an ECG is the classic hallmark of an **inferior wall myocardial infarction**. The inferior wall of the left ventricle is supplied by the posterior descending artery (PDA). In approximately 80% of the population, the coronary circulation is \"right-dominant,\" meaning the PDA arises from the **Right Coronary Artery (RCA)**.\n\n• Why the other options are incorrect:\n  • **Left anterior descending artery (LAD)**: False. The LAD supplies the anterior wall of the left ventricle and the anterior two-thirds of the interventricular septum. Occlusion classically causes ST elevations in the precordial leads (**V1–V4**).\n  • **Left circumflex artery (LCX)**: False. The LCX supplies the lateral wall of the left ventricle. Occlusion typically causes ST elevations in the lateral leads (**I, aVL, V5, V6**). While the LCX *can* cause an inferior MI in the ~10% of people with a \"left-dominant\" circulation, the RCA is overwhelmingly the most common culprit.\n  • **Left main coronary artery**: False. Occlusion of the left main stem is often catastrophic, causing extensive ischemia/infarction of both the anterior and lateral walls (LAD + LCX territories). It typically presents with widespread ST depressions and ST elevation in lead aVR.\n\n• **🧠 Exam pearl**: *ECG Localization of Myocardial Infarctions:*\n  *– **Anterior/Septal (V1–V4)**: **LAD**.*\n  *– **Lateral (I, aVL, V5–V6)**: **LCX** (or diagonal branches of the LAD).*\n  *– **Inferior (II, III, aVF)**: **RCA** (most common, ~80%) or LCX (~10%).*\n  *– **Posterior (V7–V9, or ST depression in V1–V3 with tall R waves)**: **PDA** (from RCA or LCX).*\n  *– **Right Ventricle (V4R)**: **RCA** (proximal occlusion).*\n  *– **Clinical Pearl**: In an inferior MI, if ST elevation in **lead III is greater than lead II**, it strongly favors an RCA occlusion over an LCX occlusion. Always evaluate for right ventricular involvement (using right-sided lead V4R) and **strictly avoid nitrates** if an RV infarct is suspected, as these patients are highly preload-dependent and nitrates can cause profound hypotension!*\n\n• Therefore, **the right coronary artery (RCA) is the most likely affected vessel in an inferior wall STEMI**.",
    image: ""
},

{
    question: "A patient presents with pleuritic chest pain that worsens when lying flat and improves when leaning forward. ECG shows widespread (diffuse) ST-segment elevation.\n\nWhat is the most likely diagnosis?",
    options: [
        "Acute myocardial infarction",
        "Acute pericarditis",
        "Pulmonary embolism",
        "Myocarditis"
    ],
    answer: "Acute pericarditis",
    explanation: "**Explanation:**\n\n• The correct answer is **Acute pericarditis**.\n\n• Acute pericarditis is inflammation of the pericardial sac. It classically presents with sharp, pleuritic chest pain that is highly positional: it **worsens when lying supine** and **improves when sitting up and leaning forward**. The pain may also radiate to the trapezius ridge (a highly specific finding) and worsen with deep inspiration or coughing.\n\n• The characteristic ECG finding is **widespread (diffuse), concave-upward ST-segment elevation** across most leads, often accompanied by **PR-segment depression** (especially in lead II) and PR elevation in lead aVR.\n\n• Why the other options are incorrect:\n  • **Acute myocardial infarction (STEMI)**: False. A STEMI typically produces *regional* (focal) ST-segment elevation that corresponds to a specific coronary artery territory (e.g., LAD, RCA), along with *reciprocal ST depressions* in opposite leads. The pain is typically described as crushing or pressure-like and does not change with position.\n  • **Pulmonary embolism**: False. PE presents with acute dyspnea, pleuritic chest pain, and tachycardia. The most common ECG finding is sinus tachycardia, though the classic (but rare) finding is the S1Q3T3 pattern (right heart strain). It does not cause diffuse ST elevation.\n  • **Myocarditis**: False. While myocarditis can cause chest pain, heart failure symptoms, and ECG changes (sometimes mimicking pericarditis or STEMI), the classic highly positional pain and diffuse ST elevation with PR depression are the hallmark of acute pericarditis. (Note: Myopericarditis can occur, but pericarditis is the primary diagnosis for this specific clinical picture).\n\n• **🧠 Exam pearl**: *Acute Pericarditis ECG Evolution (4 Stages):*\n  *– **Stage 1**: Diffuse, concave **ST-segment elevation** and **PR-segment depression** (except in aVR and V1).*\n  *– **Stage 2**: ST segments return to baseline; T waves flatten.*\n  *– **Stage 3**: Widespread **T-wave inversions**.*\n  *– **Stage 4**: ECG normalizes.*\n  *– **Key Distinction from STEMI**: Pericarditis = **Diffuse** ST elevation + **PR depression** + **NO reciprocal changes** (except in aVR/V1). STEMI = **Regional** ST elevation + **Reciprocal ST depressions** + convex (tombstone) ST morphology.*\n  *– **Physical Exam**: A **pericardial friction rub** (a high-pitched, scratchy, \"leather-rubbing\" sound best heard at the left lower sternal border with the diaphragm of the stethoscope while the patient leans forward) is pathognomonic.*\n\n• Therefore, **acute pericarditis is the most likely diagnosis for positional, pleuritic chest pain with diffuse ST-segment elevation**.",
    image: ""
},

{
    question: "A patient with angina underwent percutaneous coronary intervention (PCI) with stent implantation 4 weeks ago. The patient now presents with anginal chest pain that is not relieved by nitrates. What is the most probable cause?",
    options: [
        "Restenosis",
        "Stent thrombosis",
        "Pericarditis",
        "Aortic dissection",
        "Coronary artery dissection"
    ],
    answer: "Stent thrombosis",
    explanation: "**Explanation:**\n\n• The correct answer is **Stent thrombosis**.\n\n• Stent thrombosis is an acute, potentially catastrophic thrombotic occlusion of a stented coronary artery. It typically presents as sudden, severe ischemic chest pain (unstable angina or acute myocardial infarction) that is characteristically **not relieved by nitrates**.\n\n• Subacute stent thrombosis occurs between 24 hours and 30 days post-PCI. At 4 weeks (28 days), this patient is in the high-risk window for subacute thrombosis, which is most commonly triggered by the premature discontinuation of dual antiplatelet therapy (DAPT).\n\n• Why the other options are incorrect:\n  • **Restenosis**: False. In-stent restenosis is caused by **neointimal hyperplasia** (smooth muscle proliferation and scar tissue formation) and develops gradually over **months** (typically peaking at 3–6 months). It usually presents as recurrent *stable* exertional angina, which may still be relieved by rest or nitrates, unlike the acute, refractory pain of thrombosis.\n  • **Pericarditis**: False. Pericarditis causes sharp, pleuritic, positional chest pain (worse when supine, better when leaning forward) with diffuse ECG changes, rather than classic refractory anginal pain.\n  • **Aortic dissection**: False. This presents with sudden, tearing chest pain radiating to the back and is not a delayed complication of coronary stenting.\n  • **Coronary artery dissection**: False. This is typically an acute mechanical complication that occurs *during* or immediately after the PCI procedure itself, not 4 weeks later.\n\n• **🧠 Exam pearl**: *Post-PCI Complications:*\n  *– **Stent Thrombosis**: Acute/subacute occlusion. Presents as an **Acute Coronary Syndrome (STEMI/NSTEMI)**. Pain is severe and **refractory to nitrates**. The most important preventable risk factor is **stopping DAPT** prematurely.*\n  *– **In-Stent Restenosis**: Gradual narrowing over **months**. Presents as **recurrent stable angina**. Pathophysiology is **neointimal hyperplasia** (which is why drug-eluting stents are used to inhibit cell proliferation).*\n  *– **Clinical Rule**: Any patient with new or worsening chest pain after a recent PCI needs an **urgent ECG and serial troponins** to rule out stent thrombosis and acute MI. Do not rely on nitrate response alone!*\n\n• Therefore, **stent thrombosis is the most probable cause of acute, severe anginal pain unresponsive to nitrates 4 weeks post-PCI**.",
    image: ""
},

{
    question: "A patient presents with pulmonary embolism (PE). Which of the following is the most common clinical sign?",
    options: [
        "Tachypnea",
        "Tachycardia",
        "Shortness of breath (dyspnea)",
        "Chest pain"
    ],
    answer: "Tachypnea",
    explanation: "**Explanation:**\n\n• The correct answer is **Tachypnea**.\n\n• Pulmonary embolism (PE) is a potentially life-threatening condition caused by the obstruction of the pulmonary arterial bed, most commonly by a thrombus originating from the deep veins of the legs (DVT). The clinical presentation can range from asymptomatic to sudden cardiac death.\n\n• When evaluating patients with PE, it is crucial to distinguish between *symptoms* (what the patient reports) and *signs* (what the clinician observes on physical examination):\n  • **Most common symptom**: **Dyspnea** (shortness of breath), reported by over 70–80% of patients.\n  • **Most common physical sign**: **Tachypnea** (respiratory rate > 16–20 breaths/min), observed in over 50–70% of patients.\n\n• Why the other options are incorrect:\n  • **Tachycardia**: False. While tachycardia (heart rate > 100 bpm) is a very common physical sign of PE (occurring in about 30–40% of cases), it is statistically less frequent than tachypnea.\n  • **Shortness of breath (dyspnea)**: False exception. Dyspnea is indeed the most common *symptom* of PE, but the question specifically asks for the most common *clinical sign* (objective physical examination finding).\n  • **Chest pain**: False. Pleuritic chest pain is a common *symptom* (especially with peripheral emboli causing pulmonary infarction and pleural irritation), but it is not an objective physical sign.\n\n• **🧠 Exam pearl**: *Pulmonary Embolism High-Yield Facts:*\n  *– **Most common symptom**: **Dyspnea**.*\n  *– **Most common sign**: **Tachypnea**.*\n  *– **Most common ECG finding**: **Sinus tachycardia**.*\n  *– **Classic board ECG pattern**: **S₁Q₃T₃** (prominent S wave in lead I, Q wave in lead III, inverted T wave in lead III) indicating acute right heart strain (cor pulmonale). Note: This is highly specific but relatively uncommon (seen in <20% of cases).*\n  *– **Gold standard imaging**: **CT pulmonary angiography (CTPA)**.*\n  *– **Massive PE**: Defined by **hemodynamic instability** (hypotension/shock, systolic BP < 90 mmHg), not just clot size. It is an indication for thrombolysis (e.g., tPA) or surgical/catheter embolectomy.*\n\n• Therefore, **tachypnea is the most common objective clinical sign observed in a patient with a pulmonary embolism**.",
    image: ""
},

{
    question: "A patient presents with signs and symptoms suggestive of pulmonary embolism (PE) after an 18-hour flight. There are no clinical signs or symptoms of DVT. ECG shows sinus tachycardia.\n\nWhich of the following statements is true?",
    options: [
        "PE is excluded because there is no evidence of DVT.",
        "If there are no contraindications, start anticoagulation with heparin or LMWH (e.g., enoxaparin) before investigation results when clinical suspicion is sufficiently high.",
        "Doppler ultrasound is essential for diagnosing PE.",
        "If D-dimer is normal, PE becomes less likely."
    ],
    answer: "If D-dimer is normal, PE becomes less likely.",
    explanation: "**Explanation:**\n\n• The correct answer is **If D-dimer is normal, PE becomes less likely.**\n\n• A prolonged flight increases the risk of venous thromboembolism (VTE) due to prolonged venous stasis (often referred to as \"economy class syndrome\").\n\n• Why the other options are incorrect:\n  • **PE is excluded because there is no evidence of DVT**: False. Up to 50% of patients with a confirmed pulmonary embolism have no clinical signs or symptoms of a deep vein thrombosis (DVT), and a negative lower extremity ultrasound does not rule out PE (the clot may have entirely embolized to the lungs).\n  • **Start anticoagulation with heparin or LMWH before investigation results**: False as a blanket statement. While empiric anticoagulation *is* indicated if clinical suspicion is **high** and diagnostic imaging will be delayed, it is not an automatic step for *every* suspected PE. For low or intermediate probability patients, testing (D-dimer) must precede treatment. Furthermore, it depends heavily on the patient's bleeding risk.\n  • **Doppler ultrasound is essential for diagnosing PE**: False. **CT pulmonary angiography (CTPA)** is the first-line and gold-standard imaging test for diagnosing PE. Venous Doppler ultrasound is used to diagnose DVT; while finding a DVT in a symptomatic patient can sometimes justify treating for VTE without a CTPA, it is not the essential test for diagnosing the PE itself.\n  • **If D-dimer is normal, PE becomes less likely**: True. D-dimer is a fibrin degradation product with very **high sensitivity** but low specificity. A normal (negative) D-dimer has a very high negative predictive value and effectively rules out PE in patients with a **low or intermediate pretest probability**.\n\n• **🧠 Exam pearl**: *Pulmonary Embolism Diagnostic Approach (Wells Criteria):*\n  *– **Low/Intermediate Probability (Wells score ≤ 4)**: Order a **D-dimer**. If negative → PE excluded. If positive → proceed to CTPA.*\n  *– **High Probability (Wells score > 4)**: Proceed directly to **CTPA**. Do not waste time or resources on a D-dimer, as a negative result would not safely rule out PE in a high-risk patient.*\n  *– **Empiric Anticoagulation**: Start before imaging **ONLY** if clinical suspicion is high, there is a delay in obtaining imaging, and the patient has no absolute contraindications to anticoagulation.*\n  *– **ECG Findings**: **Sinus tachycardia** (most common). The **S₁Q₃T₃** pattern (prominent S in lead I, Q in lead III, inverted T in lead III) is classic for acute right heart strain (cor pulmonale) but is actually quite rare (<20% of cases).*\n\n• Therefore, **a normal D-dimer effectively makes PE much less likely, particularly in patients with low to intermediate pretest probability**.",
    image: ""
},

{
    question: "A patient presents with shortness of breath and chest pain following a stab wound to the left side of the chest. Physical examination reveals:\n- Hyperresonance over the left hemithorax.\n- Decreased tactile vocal fremitus.\n- Hemodynamically stable vital signs.\nWhat is the most appropriate management?",
    options: [
        "Chest drain",
        "Chest tube insertion with an underwater seal",
        "Start blood transfusion",
        "Thoracotomy"
    ],
    answer: "Chest tube insertion with an underwater seal",
    explanation: "**Explanation:**\n\n• The correct answer is **Chest tube insertion with an underwater seal**.\n\n• The clinical findings strongly suggest a **left-sided pneumothorax** secondary to penetrating trauma (stab wound).\n  • **Hyperresonance to percussion**: Indicates excess air in the pleural cavity.\n  • **Decreased tactile vocal fremitus**: Air acts as an acoustic insulator, reducing the transmission of vocal vibrations to the chest wall.\n  • **Decreased breath sounds**: Also expected over the affected area.\n• In a symptomatic but hemodynamically stable patient with a traumatic pneumothorax, the standard of care is the insertion of a chest tube (tube thoracostomy) connected to an **underwater-seal drainage system** to evacuate the air, allow the lung to re-expand, and prevent air from re-entering the pleural space during inspiration.\n\n• Why the other options are incorrect:\n  • **Chest drain**: False exception. While \"chest drain\" is often used interchangeably with chest tube in casual clinical parlance, \"chest tube insertion with an underwater seal\" is the more precise, complete, and academically correct description of the standard procedure and apparatus required.\n  • **Start blood transfusion**: False. Blood transfusion is indicated for significant hemorrhage or hemorrhagic shock. This patient is hemodynamically stable, and the physical exam shows signs of air (hyperresonance), not blood (which would cause dullness to percussion, as in a hemothorax).\n  • **Thoracotomy**: False. An operative thoracotomy is reserved for specific severe indications, such as massive hemothorax (e.g., >1500 mL of blood immediately upon chest tube placement, or >200 mL/hr for 2-4 hours), cardiac tamponade, or major tracheobronchial injuries.\n\n• **🧠 Exam pearl**: *Differentiating Pleural Pathologies:*\n  *– **Pneumothorax**: **Hyperresonant** percussion, **decreased** tactile fremitus, **decreased** breath sounds. Treatment → Chest tube.*\n  *– **Hemothorax**: **Dull** percussion, **decreased** tactile fremitus, **decreased** breath sounds. Treatment → Chest tube (and possibly surgery if massive).*\n  *– **Pleural Effusion**: **Dull** percussion, **decreased** tactile fremitus, **decreased** breath sounds.*\n  *– **Consolidation (e.g., Pneumonia)**: **Dull** percussion, **INCREASED** tactile fremitus, bronchial breath sounds, crackles.*\n  *– **CRITICAL DISTINCTION**: If the patient develops a **Tension Pneumothorax** (characterized by hemodynamic instability/hypotension, severe respiratory distress, and tracheal deviation away from the affected side), do NOT wait for imaging or a formal chest tube setup. Perform **immediate needle decompression** (or finger thoracostomy) followed by a chest tube!*\n\n• Therefore, **chest tube insertion with an underwater seal is the most appropriate management for a stable patient with a traumatic pneumothorax**.",
    image: ""
},

{
    question: "A 20-year-old patient presents with sudden-onset shortness of breath. Physical examination reveals:\n- Hyperresonance to percussion on the left side.\n- Decreased tactile vocal fremitus on the left side.\n- Normal body temperature.\nChest X-ray is performed. Which finding is most consistent with the suspected diagnosis?",
    options: [
        "Consolidation indicating chest infection",
        "Cavitation indicating empyema",
        "Tracheal deviation to the left side",
        "Increased air lucency indicating pneumothorax"
    ],
    answer: "Increased air lucency indicating pneumothorax",
    explanation: "**Explanation:**\n\n• The correct answer is **Increased air lucency indicating pneumothorax**.\n\n• The clinical presentation of sudden-onset shortness of breath, hyperresonance to percussion, and decreased tactile vocal fremitus on one side is the classic triad for a **pneumothorax** (in this case, left-sided). The normal body temperature makes an infectious etiology (like pneumonia) less likely.\n\n• On a chest X-ray, a pneumothorax is characterized by:\n  • A visible **visceral pleural edge** (a thin, sharp white line).\n  • **Absence of lung markings** (vessels and bronchi) peripheral to that line.\n  • **Increased radiolucency** (the affected hemithorax appears darker/more black) due to the presence of air in the pleural space.\n\n• Why the other options are incorrect:\n  • **Consolidation indicating chest infection**: False. Consolidation (as seen in lobar pneumonia) involves the alveolar spaces filling with fluid/exudate. This would cause *dullness* to percussion, *increased* tactile fremitus, and *increased opacity* (whiter appearance) on a chest X-ray, not hyperresonance and lucency.\n  • **Cavitation indicating empyema**: False. An empyema is a collection of pus in the pleural space (a complicated parapneumonic effusion), which would present with dullness to percussion and increased opacity/fluid density on X-ray, not hyperresonance. Cavitation refers to a hole within the lung parenchyma itself (e.g., TB, abscess).\n  • **Tracheal deviation to the left side**: False. In a *simple* left-sided pneumothorax, the trachea typically remains central. If the patient were to develop a *tension* pneumothorax on the left, the increasing pressure would push the mediastinum and trachea *away* from the affected side (i.e., deviated to the **right**). Tracheal deviation to the left would occur with a right-sided tension pneumothorax or left-sided atelectasis/collapse.\n\n• **🧠 Exam pearl**: *Differentiating Pleural and Parenchymal Pathologies:*\n  *– **Pneumothorax**: **Hyperresonant** percussion, **decreased** tactile fremitus, **decreased** breath sounds. CXR: **Increased lucency** (dark), absent lung markings.*\n  *– **Pleural Effusion**: **Dull** percussion, **decreased** tactile fremitus, **decreased** breath sounds. CXR: **Increased opacity** (white), blunting of costophrenic angles, meniscus sign.*\n  *– **Consolidation (Pneumonia)**: **Dull** percussion, **INCREASED** tactile fremitus, bronchial breath sounds, crackles. CXR: Increased opacity (white) with air bronchograms.*\n  *– **Atelectasis (Collapse)**: **Dull** percussion, **decreased** tactile fremitus, decreased breath sounds. CXR: Increased opacity with volume loss (trachea deviates **toward** the affected side).*\n  *– **Tension Pneumothorax**: A clinical diagnosis, not radiological! Presents with hemodynamic instability, severe respiratory distress, and tracheal deviation **away** from the affected side. Requires **immediate needle decompression** or finger thoracostomy before getting an X-ray.*\n\n• Therefore, **increased air lucency with absent peripheral lung markings is the most consistent chest X-ray finding for a pneumothorax**.",
    image: ""
},

{
    question: "All of the following are risk factors for lung cancer EXCEPT:",
    options: [
        "Advanced age",
        "Family history",
        "Smoking",
        "Asbestosis",
        "Multiparity"
    ],
    answer: "Multiparity",
    explanation: "**Explanation:**\n\n• The correct answer is **Multiparity**.\n\n• Lung cancer is a leading cause of cancer-related mortality worldwide, and its development is strongly linked to environmental exposures, occupational hazards, and genetic susceptibility. Multiparity (having given birth multiple times) is a reproductive factor that influences the risk of hormone-sensitive cancers (like breast, ovarian, and endometrial cancers) but has no established association with the development of lung cancer.\n\n• Why the other options are incorrect (as they ARE established risk factors for lung cancer):\n  • **Advanced age**: True. The risk of lung cancer increases significantly with age, with the vast majority of cases diagnosed in individuals aged ≥ 65 years.\n  • **Family history**: True. Having a first-degree relative with lung cancer increases an individual's risk, independent of smoking status, suggesting an underlying genetic susceptibility.\n  • **Smoking**: True. Cigarette smoking is the single strongest and most important risk factor, responsible for approximately 80–90% of all lung cancer deaths.\n  • **Asbestosis**: True. Occupational exposure to asbestos significantly increases the risk of lung cancer. Notably, the risk of bronchogenic carcinoma in asbestos workers who *also* smoke is synergistically multiplied (up to 59 times greater than the general population).\n\n• **🧠 Exam pearl**: *Lung Cancer and Occupational Exposures:*\n  *– **Smoking**: The #1 risk factor overall.*\n  *– **Radon gas**: The #2 leading cause of lung cancer overall, and the **#1 cause in non-smokers**. Often found in basements and poorly ventilated lower levels of homes.*\n  *– **Asbestos Exposure**: Associated with two major malignancies:*\n    *  *1. **Bronchogenic carcinoma** (Lung cancer): This is actually the **most common** malignancy seen in patients with asbestos exposure.*\n    *  *2. **Malignant mesothelioma**: A rare cancer of the pleura. While much rarer than bronchogenic carcinoma, mesothelioma is highly **specific** to asbestos exposure (almost all cases are linked to it). Smoking does NOT increase the risk of mesothelioma, but it heavily multiplies the risk of bronchogenic carcinoma.*\n  *– **Other occupational risks**: Arsenic, chromium, nickel, beryllium, and air pollution.*\n\n• Therefore, **multiparity is the exception, as it is not a recognized risk factor for lung cancer**.",
    image: ""
},

{
    question: "A patient presents with painful shins. Physical examination is otherwise normal, except for ptosis, miosis, and anhidrosis. X-rays of the tibia and fibula are normal.\n\nWhat is the most appropriate next investigation?",
    options: [
        "Chest X-ray",
        "Rheumatoid factor (RF) and anti-CCP antibodies",
        "MRI of the tibia and fibula",
        "Serum calcium and phosphate"
    ],
    answer: "Chest X-ray",
    explanation: "**Explanation:**\n\n• The correct answer is **Chest X-ray**.\n\n• The patient presents with **Horner syndrome** (the classic triad of unilateral ptosis, miosis, and anhidrosis) combined with painful shins (suggestive of **hypertrophic pulmonary osteoarthropathy** or periostitis). This clinical combination raises a very high suspicion for underlying lung pathology, most notably a **Pancoast tumor** (superior sulcus tumor) or advanced bronchogenic carcinoma.\n\n• A Pancoast tumor is an apical lung mass that can invade adjacent structures:\n  • **Sympathetic chain/stellate ganglion**: Causes Horner syndrome.\n  • **Brachial plexus (C8-T1)**: Causes shoulder and arm pain radiating down the ulnar distribution.\n  • **Adjacent ribs/vertebrae**: Causes chest wall or back pain.\n• Furthermore, lung cancer is the most common cause of hypertrophic pulmonary osteoarthropathy (HPOA), which presents with painful, swollen long bones (especially the shins) and digital clubbing.\n• Therefore, a **chest X-ray** is the most appropriate initial investigation to look for an apical lung mass or other pulmonary lesions.\n\n• Why the other options are incorrect:\n  • **Rheumatoid factor (RF) and anti-CCP antibodies**: False. These are used to investigate rheumatoid arthritis. While RA can cause joint pain, it does not explain Horner syndrome or isolated shin pain with normal X-rays.\n  • **MRI of the tibia and fibula**: False. The patient already has normal X-rays of the lower legs, and the presence of Horner syndrome strongly points to a systemic or thoracic cause (e.g., lung malignancy) rather than a localized primary bone or soft tissue pathology in the legs. An MRI of the chest (or brachial plexus) would be more appropriate later to stage a Pancoast tumor, not an MRI of the shins.\n  • **Serum calcium and phosphate**: False. These are used to evaluate metabolic bone diseases (e.g., hyperparathyroidism, osteomalacia). They do not address the neurological red flag of Horner syndrome.\n\n• **🧠 Exam pearl**: *Pancoast Tumor & Paraneoplastic Syndromes:*\n  *– **Pancoast Tumor**: An apical lung tumor (usually non-small cell lung cancer). Classic presentation includes shoulder pain radiating down the arm (C8-T1 distribution) and **Horner syndrome** (ptosis, miosis, anhidrosis).*\n  *– **Horner Syndrome Pathway Disruption**: 1st-order (hypothalamus to spinal cord), 2nd-order (spinal cord to superior cervical ganglion - *affected by Pancoast tumor*), or 3rd-order (ganglion to pupil).*\n  *– **Hypertrophic Pulmonary Osteoarthropathy (HPOA)**: Characterized by **digital clubbing** and **periostitis** of long bones (causing painful, tender shins). It is a paraneoplastic syndrome strongly associated with lung cancer.*\n  *– **Initial Imaging**: Always start with a **Chest X-ray**. If suspicious, follow up with a CT chest for detailed evaluation and staging.*\n\n• Therefore, **a chest X-ray is the most appropriate next investigation to evaluate for a suspected apical lung tumor or other pulmonary malignancy**.",
    image: ""
},

{
    question: "A dentist asks which of the following patients requires antibiotic prophylaxis for infective endocarditis (IE) before dental surgery involving manipulation of gingival tissue or the periapical region?",
    options: [
        "A 17-year-old with a VSD repaired during childhood",
        "A 40-year-old with aortic stenosis",
        "A 25-year-old with mitral valve prolapse",
        "A 65-year-old with a prosthetic heart valve"
    ],
    answer: "A 65-year-old with a prosthetic heart valve",
    explanation: "**Explanation:**\n\n• The correct answer is **A 65-year-old with a prosthetic heart valve**.\n\n• Antibiotic prophylaxis for infective endocarditis is recommended *only* for patients who are at the highest risk of adverse outcomes from IE and who are undergoing procedures involving manipulation of gingival tissue, the periapical region of teeth, or perforation of the oral mucosa. A prosthetic cardiac valve (including transcatheter prosthetic valves or homografts) is a major established indication.\n\n• Why the other options are incorrect:\n  • **A 17-year-old with a VSD repaired during childhood**: False. Prophylaxis is generally no longer recommended for patients with completely repaired congenital heart defects (CHD). Exceptions include repaired CHD within the first 6 months of the procedure (while endothelialization occurs), or if there is a residual defect at or adjacent to the site of a prosthetic patch or device.\n  • **A 40-year-old with aortic stenosis**: False. Acquired native valve dysfunction (including bicuspid aortic valve, aortic stenosis, or mitral stenosis) is no longer an indication for endocarditis prophylaxis under current AHA/ACC and ESC guidelines.\n  • **A 25-year-old with mitral valve prolapse**: False. Mitral valve prolapse, even if associated with mitral regurgitation or thickened leaflets, is no longer considered a high-risk condition requiring prophylaxis.\n\n• **🧠 Exam pearl**: *Major Indications for Infective Endocarditis Prophylaxis (Highest Risk Category):*\n  *– **1. Prosthetic cardiac valves** or prosthetic material used for cardiac valve repair.*\n  *– **2. Previous history of infective endocarditis**.*\n  *– **3. Specific Congenital Heart Diseases (CHD)**: Unrepaired cyanotic CHD (including palliative shunts/conduits); completely repaired CHD with prosthetic material during the **first 6 months** post-procedure; or repaired CHD with residual defects at/adjacent to a prosthetic patch or device.*\n  *– **4. Cardiac transplant recipients** who develop cardiac valvulopathy.*\n  *– **Standard Regimen**: **Amoxicillin** (2 g PO 30-60 mins before the procedure). If penicillin-allergic: Clindamycin, Azithromycin, Clarithromycin, or Doxycycline.*\n  *– **Remember**: Not every patient with a heart murmur or structural heart disease needs antibiotic prophylaxis! Current guidelines restrict it strictly to the highest-risk groups.*\n\n• Therefore, **a patient with a prosthetic heart valve is the only one among the choices who requires antibiotic prophylaxis for this dental procedure**.",
    image: ""
},

{
    question: "A patient is suspected of having acute rheumatic fever. Which of the following is the most helpful test for demonstrating a recent Group A Streptococcus (GAS) infection?",
    options: [
        "CRP and ESR",
        "Anti-DNase B antibodies",
        "ASO titre",
        "Throat culture"
    ],
    answer: "ASO titre",
    explanation: "**Explanation:**\n\n• The correct answer is **ASO titre**.\n\n• Acute rheumatic fever (ARF) is a delayed, nonsuppurative sequela of Group A Streptococcus (GAS) pharyngitis, typically developing **2–4 weeks** after the initial throat infection. Because the acute infection has usually resolved by the time ARF symptoms appear, serological testing is required to prove preceding GAS exposure.\n\n• An elevated or, preferably, **rising antistreptolysin O (ASO) titre** is the most classic and commonly used first-line test to demonstrate recent streptococcal pharyngitis.\n\n• Why the other options are incorrect or less helpful:\n  • **CRP and ESR**: False. These are non-specific markers of systemic inflammation. While they are used as *minor criteria* in the Jones criteria for diagnosing ARF, they do not specifically identify a previous GAS infection.\n  • **Anti-DNase B antibodies**: False exception. While anti-DNase B *does* demonstrate recent GAS infection and is accepted under the Jones criteria, ASO is the standard initial test for pharyngitis-associated sequelae (like ARF). Anti-DNase B is particularly useful following streptococcal **skin infections** (impetigo), which can cause post-streptococcal glomerulonephritis (PSGN) but *not* ARF. (Note: Both are valid evidence, but ASO is the classic board answer for ARF).\n  • **Throat culture**: False. A throat culture or rapid antigen test detects *current* active pharyngeal GAS infection. By the time rheumatic fever develops weeks later, the throat culture is frequently negative (up to 75% of cases) because the bacteria have been cleared by the immune system or incidental antibiotics.\n\n• **🧠 Exam pearl**: *Serological Evidence of GAS Infection:*\n  *– **ASO titre**: Best for confirming recent GAS **pharyngitis**. Strongly associated with **Acute Rheumatic Fever (ARF)**.*\n  *– **Anti-DNase B**: Best for confirming recent GAS **skin infection** (impetigo). Strongly associated with **Post-Streptococcal Glomerulonephritis (PSGN)**.*\n  *– **Jones Criteria**: Diagnosis of ARF requires evidence of preceding GAS infection (positive ASO/anti-DNase B, positive throat culture, or recent scarlet fever) **PLUS** 2 major criteria **OR** 1 major + 2 minor criteria.*\n  *– **Major Criteria (JONES)**: **J**oints (migratory polyarthritis), **O** (carditis/valvulitis - think heart shape), **N**odules (subcutaneous), **E**rythema marginatum, **S**ydenham chorea.*\n\n• Therefore, **the ASO titre is the most helpful and standard test for demonstrating a recent GAS pharyngitis infection in a patient suspected of having acute rheumatic fever**.",
    image: ""
},

{
    question: "What is the first-line treatment for anaphylactic shock?",
    options: [
        "Intravenous hydrocortisone",
        "Intramuscular epinephrine (adrenaline)",
        "Intravenous diphenhydramine",
        "Nebulized salbutamol"
    ],
    answer: "Intramuscular epinephrine (adrenaline)",
    explanation: "**Explanation:**\n\n• The correct answer is **Intramuscular epinephrine (adrenaline)**.\n\n• Anaphylaxis is a severe, life-threatening systemic hypersensitivity reaction. **IM epinephrine** is the absolute first-line, life-saving treatment and must be administered immediately upon recognition.\n\n• **Dosing and Administration:**\n  • **Dose**: 0.01 mg/kg IM (maximum **0.5 mg** per dose in adults; max 0.3 mg in children).\n  • **Site**: **Mid-anterolateral thigh** (vastus lateralis muscle) for the most rapid and reliable absorption.\n  • **Concentration**: Use the **1 mg/mL (1:1,000)** solution for IM injection.\n  • **Repeat**: May be repeated every 5–15 minutes if symptoms persist or worsen.\n\n• **Why epinephrine?** It acts on multiple adrenergic receptors to rapidly reverse the pathophysiology of anaphylaxis:\n  • **α1 receptors**: Vasoconstriction → increases blood pressure and reduces mucosal edema (e.g., reverses upper airway swelling).\n  • **β1 receptors**: Increases heart rate and cardiac contractility.\n  • **β2 receptors**: Bronchodilation and stabilization of mast cells/basophils (reduces further release of inflammatory mediators).\n\n• Why the other options are incorrect:\n  • **Intravenous hydrocortisone**: False. Corticosteroids have a delayed onset of action (hours) and do not treat acute, life-threatening cardiovascular or respiratory compromise. They are sometimes used as adjuncts to prevent biphasic reactions, but never as first-line therapy.\n  • **Intravenous diphenhydramine**: False. Antihistamines (H1/H2 blockers) only relieve cutaneous symptoms (urticaria, pruritus) and do *not* reverse airway edema, bronchospasm, or shock.\n  • **Nebulized salbutamol**: False. While it provides β2-mediated bronchodilation for residual wheezing, it lacks α1 activity and cannot reverse vasodilation, shock, or upper airway edema.\n\n• **🧠 Exam pearl**: *Anaphylaxis Management Protocol:*\n  *– **First-line**: **IM epinephrine immediately**.*\n  *– **Positioning**: Lie the patient flat with legs elevated (if tolerated) to maximize venous return. **Do not allow sudden standing or sitting**, as this can cause fatal \"empty vena cava\" syndrome and sudden cardiac arrest.*\n  *– **Adjuncts**: High-flow oxygen, continuous monitoring, and rapid IV crystalloid fluid boluses (e.g., 1–2 L normal saline) for cardiovascular compromise.*\n  *– **Refractory Shock**: If unresponsive to repeated IM epinephrine and IV fluids, initiate an **IV epinephrine infusion**.*\n  *– **Golden Rule**: Antihistamines and corticosteroids are NOT substitutes for epinephrine and should **NEVER delay** its administration!*\n\n• Therefore, **intramuscular epinephrine (adrenaline) is the immediate, life-saving first-line treatment for anaphylactic shock**.",
    image: ""
},

{
    question: "Which immunoglobulin is predominantly involved in warm autoimmune hemolytic anemia (warm AIHA)?",
    options: [
        "IgA",
        "IgG",
        "IgM",
        "IgE"
    ],
    answer: "IgG",
    explanation: "**Explanation:**\n\n• The correct answer is **IgG**.\n\n• Warm autoimmune hemolytic anemia (warm AIHA) is primarily mediated by **IgG autoantibodies** (most commonly IgG1 and IgG3) that optimally bind to red blood cell surface antigens at normal body temperature (**37°C**).\n\n• Once the RBCs are coated with IgG, they circulate through the spleen, where splenic macrophages recognize the Fc portion of the IgG antibodies via Fc receptors. This leads to partial phagocytosis (creating spherocytes) or complete destruction of the RBCs, resulting in **extravascular hemolysis**.\n\n• Why the other options are incorrect:\n  • **IgA**: False. IgA is primarily involved in mucosal immunity and is not the typical autoantibody driving warm AIHA (though extremely rare IgA-mediated AIHA can occur).\n  • **IgM**: False. IgM is the characteristic antibody in **cold agglutinin disease**. IgM binds to RBCs at colder temperatures (0–4°C) in the peripheral extremities, fixes complement, and typically causes intravascular hemolysis or hepatic extravascular hemolysis (via C3b receptors).\n  • **IgE**: False. IgE is associated with Type I hypersensitivity (allergic reactions, anaphylaxis) and defense against parasitic infections, not autoimmune hemolytic anemia.\n\n• **🧠 Exam pearl**: *Warm vs. Cold Autoimmune Hemolytic Anemia:*\n  *– **Warm AIHA**: **IgG** antibody. Optimal binding at **37°C**. **Extravascular hemolysis** (spleen). Direct Coombs test positive for **IgG** (± C3). Associated with SLE, CLL, and certain drugs (e.g., methyldopa).*\n  *– **Cold Agglutinin Disease**: **IgM** antibody. Optimal binding at **0–4°C**. Fixes complement → **Intravascular hemolysis** or hepatic clearance. Direct Coombs test positive for **C3 only**. Associated with Mycoplasma pneumoniae, EBV, and lymphoproliferative disorders.*\n  *– **Mnemonic**: **W**arm = I**gG** (think \"Warm GG\"); **C**old = I**gM** (think \"Cold MAC\" or \"M for Mycoplasma\").*\n\n• Therefore, **IgG is the predominant immunoglobulin involved in warm autoimmune hemolytic anemia**.",
    image: ""
},

{
    question: "A 2-year-old child avoids eye contact, prefers playing alone rather than interacting with others, and frequently flaps his hands. What is the most likely diagnosis?",
    options: [
        "Social anxiety disorder",
        "Selective mutism",
        "Specific phobia",
        "Autism spectrum disorder"
    ],
    answer: "Autism spectrum disorder",
    explanation: "**Explanation:**\n\n• The correct answer is **Autism spectrum disorder**.\n\n• Autism spectrum disorder (ASD) is a neurodevelopmental disorder characterized by early-onset deficits in two core domains:\n  1. **Persistent deficits in social communication and social interaction**: Reduced eye contact, limited social reciprocity, difficulty sharing interests (reduced joint attention), and a preference for solitary play.\n  2. **Restricted, repetitive patterns of behavior, interests, or activities**: Stereotyped motor movements (e.g., hand flapping, rocking), insistence on sameness/routines, highly restricted fixated interests, and hyper- or hyporeactivity to sensory input.\n\n• Why the other options are incorrect:\n  • **Social anxiety disorder**: False. This involves an intense fear of social judgment, scrutiny, or embarrassment. While it can cause social withdrawal, it does not explain the restricted/repetitive behaviors (hand flapping) or the early developmental lack of social reciprocity and eye contact seen in ASD.\n  • **Selective mutism**: False. This is an anxiety disorder where a child consistently fails to speak in specific social situations (e.g., school) despite speaking normally in other, more comfortable settings (e.g., home). It does not present with repetitive motor movements or pervasive social communication deficits.\n  • **Specific phobia**: False. This is an intense, irrational fear of a particular object or situation (e.g., dogs, heights, needles). It does not account for the global social interaction deficits and repetitive behaviors seen in this patient.\n\n• **🧠 Exam pearl**: *Autism Spectrum Disorder (ASD) High-Yield Facts:*\n  *– **Core Domains**: Impaired social communication/interaction + restricted/repetitive behaviors.*\n  *– **Red Flags in Toddlers**: No babbling by 12 months, no pointing/gestures by 12 months, no single words by 16 months, no two-word phrases by 24 months, or ANY loss of previously acquired speech/social skills at any age.*\n  *– **Screening**: The AAP recommends routine ASD screening at **18 and 24 months** (e.g., using the M-CHAT-R).*\n  *– **Diagnosis**: Requires a comprehensive developmental assessment. One isolated behavior (like hand flapping) is not sufficient on its own, as it can occasionally occur in neurotypical children or other developmental disorders.*\n  *– **Comorbidities**: Often associated with intellectual disability, ADHD, epilepsy, and gastrointestinal issues.*\n\n• Therefore, **Autism spectrum disorder best explains the combination of reduced social interaction and repetitive motor behavior in this 2-year-old child**.",
    image: ""
},

{
    question: "All of the following can cause an exudative pleural effusion EXCEPT:",
    options: [
        "Pneumonia",
        "Malignancy",
        "Tuberculosis (TB)",
        "Liver cirrhosis"
    ],
    answer: "Liver cirrhosis",
    explanation: "**Explanation:**\n\n• The correct answer is **Liver cirrhosis**.\n\n• Pleural effusions are broadly classified into transudative and exudative using **Light's criteria**.\n  • **Exudative effusions** result from localized disease processes that increase capillary permeability or impair lymphatic drainage (e.g., inflammation, infection, malignancy).\n  • **Transudative effusions** result from systemic disturbances in hydrostatic or oncotic pressures.\n• Liver cirrhosis typically causes a **transudative** pleural effusion, often referred to as a **hepatic hydrothorax**. This occurs when ascitic fluid moves from the peritoneal cavity into the pleural space through small diaphragmatic fenestrations, driven by negative intrathoracic pressure.\n\n• Why the other options are incorrect (as they DO cause exudative effusions):\n  • **Pneumonia**: False. Pneumonia commonly causes a parapneumonic effusion, which is exudative due to local pleural inflammation and increased capillary permeability.\n  • **Malignancy**: False. Malignancies (e.g., lung cancer, breast cancer, mesothelioma, lymphoma) cause exudative effusions via direct pleural involvement, inflammation, or impaired lymphatic drainage.\n  • **Tuberculosis (TB)**: False. TB pleuritis classically causes a lymphocyte-predominant exudative effusion due to a delayed hypersensitivity reaction to mycobacterial antigens in the pleural space.\n\n• **🧠 Exam pearl**: *Transudative vs. Exudative Pleural Effusions:*\n  *– **Transudative Causes (Systemic factors)**: **Heart failure** (most common), **Liver cirrhosis** (hepatic hydrothorax), **Nephrotic syndrome**, severe hypoalbuminemia.*\n  *– **Exudative Causes (Local factors)**: **Pneumonia** (parapneumonic), **Malignancy**, **Tuberculosis**, **Pulmonary embolism**, autoimmune diseases (RA, SLE).*\n  *– **Light's Criteria**: An effusion is **exudative** if it meets **at least ONE** of the following:\n    1. Pleural fluid protein / serum protein ratio **> 0.5**.\n    2. Pleural fluid LDH / serum LDH ratio **> 0.6**.\n    3. Pleural fluid LDH **> ⅔** the upper limit of normal for serum LDH.\n  *– **Clinical Nuance**: While hepatic hydrothorax is classically transudative, aggressive diuretic use can concentrate the fluid, occasionally pushing it into the exudative range by Light's criteria. However, pathophysiologically, it remains a transudate.*\n\n• Therefore, **liver cirrhosis is the exception, as it classically causes a transudative pleural effusion rather than an exudative one**.",
    image: ""
},

{
    question: "When comparing benign and malignant causes of obstructive jaundice, which of the following statements is TRUE?",
    options: [
        "Most common bile duct stones are pigmented stones.",
        "Malignant jaundice is usually painful, whereas benign jaundice is usually painless.",
        "The most common cause of malignant obstructive jaundice is pancreatic cancer.",
        "Malignant jaundice can cause pale stools, but benign jaundice cannot."
    ],
    answer: "The most common cause of malignant obstructive jaundice is pancreatic cancer.",
    explanation: "**Explanation:**\n\n• The correct answer is **The most common cause of malignant obstructive jaundice is pancreatic cancer.**\n\n• Pancreatic adenocarcinoma, particularly when located in the head of the pancreas, is the most common malignant cause of extrahepatic biliary obstruction. It typically compresses or invades the distal common bile duct, leading to progressive obstructive jaundice. The classic clinical presentation is **painless, progressive jaundice**, often accompanied by weight loss, anorexia, and a palpable, non-tender gallbladder (Courvoisier sign).\n\n• Why the other options are incorrect:\n  • **Most common bile duct stones are pigmented stones**: False. While primary common bile duct (CBD) stones can be brown pigment stones (often associated with biliary stasis or infection), the vast majority of CBD stones in Western populations are **cholesterol stones** that have migrated from the gallbladder (secondary CBD stones).\n  • **Malignant jaundice is usually painful, whereas benign jaundice is usually painless**: False. This is the exact opposite of the classic clinical teaching. **Malignant** obstruction (e.g., pancreatic cancer) is classically **painless**, whereas **benign** obstruction (e.g., choledocholithiasis/gallstones) is typically **painful** (presenting as biliary colic).\n  • **Malignant jaundice can cause pale stools, but benign jaundice cannot**: False. **Any** cause of complete or near-complete biliary obstruction (whether benign like a large gallstone, or malignant like a tumor) prevents conjugated bilirubin from reaching the intestines. This lack of stercobilin results in pale, clay-colored (acholic) stools. Therefore, pale stools can occur in both benign and malignant obstructive jaundice.\n\n• **🧠 Exam pearl**: *Obstructive Jaundice High-Yield Facts:*\n  *– **Courvoisier's Sign**: A palpable, non-tender gallbladder in a jaundiced patient strongly suggests **malignant obstruction** (e.g., pancreatic head cancer, cholangiocarcinoma). It is unlikely to be caused by gallstones because chronic cholelithiasis typically causes a fibrotic, shrunken gallbladder that cannot distend.*\n  *– **Pain vs. Painless**: **Painful** jaundice = think **benign** (gallstones, ascending cholangitis). **Painless** jaundice = think **malignant** (pancreatic cancer, periampullary carcinoma).*\n  *– **Stool and Urine**: Obstructive jaundice (conjugated hyperbilirubinemia) causes **dark urine** (water-soluble conjugated bilirubin is excreted by kidneys) and **pale stools** (lack of intestinal stercobilin). This occurs in BOTH benign and malignant obstruction.*\n  *– **Tumor marker**: **CA 19-9** is often elevated in pancreatic cancer and cholangiocarcinoma, though it lacks sufficient sensitivity/specificity for screening.*\n\n• Therefore, **pancreatic cancer is the most common cause of malignant obstructive jaundice, classically presenting with painless jaundice**.",
    image: ""
},

{
    question: "An 80-year-old patient undergoes abdominal ultrasound to investigate fatty liver disease. Incidentally, gallstones are discovered in the gallbladder. The patient has no biliary symptoms. What is the most appropriate management?",
    options: [
        "Cholecystectomy",
        "Cholecystostomy",
        "No treatment is required unless symptoms develop",
        "ERCP"
    ],
    answer: "No treatment is required unless symptoms develop",
    explanation: "**Explanation:**\n\n• The correct answer is **No treatment is required unless symptoms develop**.\n\n• Incidentally discovered, **asymptomatic gallstones** (cholelithiasis) generally require expectant management (watchful waiting). The vast majority of patients with asymptomatic gallstones will never develop symptoms or complications (such as biliary colic, acute cholecystitis, cholangitis, or gallstone pancreatitis). Therefore, prophylactic surgery or intervention is not routinely recommended, regardless of the patient's age.\n\n• Why the other options are incorrect:\n  • **Cholecystectomy**: False. Elective cholecystectomy is indicated for *symptomatic* gallstones or specific high-risk situations. Routine prophylactic cholecystectomy for asymptomatic stones is not recommended.\n  • **Cholecystostomy**: False. Percutaneous cholecystostomy (gallbladder drainage) is a temporizing measure used in critically ill patients with *acute cholecystitis* who are too unstable or unfit for surgery. This patient has no signs of acute inflammation or infection.\n  • **ERCP**: False. Endoscopic retrograde cholangiopancreatography (ERCP) is used to diagnose and treat stones in the *common bile duct* (choledocholithiasis), not uncomplicated stones sitting in the gallbladder.\n\n• **🧠 Exam pearl**: *Gallstone Management High-Yield Facts:*\n  *– **Asymptomatic gallstones** → **Observation** (no treatment).*\n  *– **Symptomatic gallstones** (biliary colic) → **Elective laparoscopic cholecystectomy**.*\n  *– **Acute cholecystitis** → **Early laparoscopic cholecystectomy** (within 72 hours). If the patient is unfit for surgery → **Percutaneous cholecystostomy**.*\n  *– **Choledocholithiasis** (CBD stones) → **ERCP** for duct clearance, followed by cholecystectomy.*\n  *– **Exceptions (Prophylactic cholecystectomy in asymptomatic patients)**: Porcelain gallbladder (historically associated with gallbladder carcinoma), anomalous pancreatobiliary junction, very large stones (>3 cm), or patients with sickle cell disease/hereditary spherocytosis.*\n  *– **Clinical Nuance**: Age alone (e.g., 80 years old) does not justify prophylactic cholecystectomy. The risks of surgery in an asymptomatic elderly patient outweigh the low lifetime risk of developing complications from silent gallstones.*\n\n• Therefore, **observation (no treatment) is the most appropriate management for an asymptomatic patient with incidentally discovered gallstones**.",
    image: ""
},

{
    question: "Which of the following conditions can cause unconjugated hyperbilirubinemia?",
    options: [
        "Gilbert syndrome",
        "Autoimmune hepatitis",
        "Viral hepatitis",
        "Acute cholangitis"
    ],
    answer: "Gilbert syndrome",
    explanation: "**Explanation:**\n\n• The correct answer is **Gilbert syndrome**.\n\n• Unconjugated hyperbilirubinemia occurs when there is an overproduction of bilirubin or an impairment in its hepatic uptake or conjugation. **Gilbert syndrome** is a common, benign inherited condition caused by a mild deficiency of the hepatic enzyme **UDP-glucuronosyltransferase (UGT1A1)**, which is responsible for conjugating bilirubin in the liver. This reduced enzyme activity leads to a mild, isolated increase in unconjugated (indirect) bilirubin.\n\n• Typical features of Gilbert syndrome include:\n  • Mild, intermittent unconjugated hyperbilirubinemia.\n  • Normal liver enzymes (AST, ALT, ALP).\n  • No evidence of hemolysis.\n  • Jaundice that may become more noticeable during periods of stress, fasting, illness, dehydration, or strenuous exercise.\n\n• Why the other options are incorrect:\n  • **Autoimmune hepatitis**: False. This causes hepatocellular injury (hepatitis), which typically produces a mixed pattern of hyperbilirubinemia (both conjugated and unconjugated) or predominantly conjugated hyperbilirubinemia, along with elevated transaminases (ALT/AST).\n  • **Viral hepatitis**: False. Similar to autoimmune hepatitis, acute or chronic viral hepatitis causes hepatocellular damage. This results in a mixed hyperbilirubinemia, and patients will have markedly elevated liver enzymes.\n  • **Acute cholangitis**: False. This is an infection of the biliary tree, usually secondary to biliary obstruction (e.g., choledocholithiasis). It causes a cholestatic pattern of liver injury, leading to predominantly **conjugated** (direct) hyperbilirubinemia, elevated alkaline phosphatase (ALP), and elevated gamma-glutamyl transferase (GGT).\n\n• **🧠 Exam pearl**: *Hyperbilirubinemia Classification:*\n  *– **Unconjugated (Indirect) Hyperbilirubinemia**: **Gilbert syndrome**, **Crigler–Najjar syndrome** (Types I and II), **Hemolysis**, and **Ineffective erythropoiesis**. Liver enzymes are normal.*\n  *– **Conjugated (Direct) Hyperbilirubinemia**: **Biliary obstruction** (gallstones, pancreatic cancer), **Acute cholangitis**, **Dubin–Johnson syndrome**, **Rotor syndrome**, **Hepatitis** (mixed but predominantly conjugated), and **Cirrhosis**.*\n  *– **Clinical Pearl**: Unconjugated bilirubin is tightly bound to albumin and is NOT water-soluble. Therefore, isolated unconjugated hyperbilirubinemia does **NOT** cause bilirubinuria (bilirubin in the urine) or dark urine. Conjugated bilirubin is water-soluble and CAN be excreted in the urine, causing dark urine in cholestatic or hepatocellular diseases.*\n\n• Therefore, **Gilbert syndrome is the classic cause of isolated unconjugated hyperbilirubinemia among the choices provided**.",
    image: ""
},

{
    question: "Which of the following is the most common primary malignant liver cancer in Jordan?",
    options: [
        "Metastasis from colorectal cancer",
        "Hepatocellular carcinoma (HCC)",
        "Hepatoblastoma",
        "Metastasis from prostate cancer"
    ],
    answer: "Hepatocellular carcinoma (HCC)",
    explanation: "**Explanation:**\n\n• The correct answer is **Hepatocellular carcinoma (HCC)**.\n\n• Hepatocellular carcinoma is the most common **primary** malignant tumor of the liver in adults globally (including in Jordan). It arises directly from the hepatocytes. While specific epidemiological statistics may vary slightly by region, HCC universally dominates as the primary liver malignancy in adult populations.\n\n• Important risk factors for HCC include:\n  • Chronic hepatitis B and C infections (HBV is a major driver in many parts of the world).\n  • Liver cirrhosis (from any cause).\n  • Chronic alcohol-related liver disease.\n  • Metabolic dysfunction-associated steatotic liver disease (MASLD), formerly known as NAFLD.\n  • Aflatoxin B1 exposure (a toxin produced by *Aspergillus* species on improperly stored grains and nuts).\n\n• Why the other options are incorrect:\n  • **Metastasis from colorectal cancer**: False. While secondary (metastatic) tumors to the liver are actually much more common overall than primary liver cancers, they are by definition *not* primary liver cancers. The liver is a very common site for metastases, particularly from the GI tract (e.g., colon), breast, and lungs.\n  • **Hepatoblastoma**: False. This is a rare primary liver malignancy, but it is the most common primary liver tumor in **young children** (usually < 3 years old), not in adults.\n  • **Metastasis from prostate cancer**: False. Prostate cancer typically metastasizes to the axial skeleton (osteoblastic bone lesions) and regional lymph nodes. Liver metastases from prostate cancer are rare, and again, metastatic disease is secondary, not primary.\n\n• **🧠 Exam pearl**: *Liver Tumors High-Yield Facts:*\n  *– **Most common liver tumor overall (adults)**: **Metastases** (secondary tumors).*\n  *– **Most common PRIMARY malignant liver tumor (adults)**: **Hepatocellular carcinoma (HCC)**.*\n  *– **Most common benign liver tumor**: **Hepatic hemangioma** (do not biopsy due to bleeding risk!).*\n  *– **Most common primary malignant liver tumor (children)**: **Hepatoblastoma**.*\n  *– **Tumor Marker for HCC**: **Alpha-fetoprotein (AFP)** is frequently elevated.*\n  *– **Hepatic Adenoma**: A benign liver tumor strongly associated with **oral contraceptive pill (OCP)** use. It carries a risk of rupture/bleeding and a small risk of malignant transformation to HCC.*\n\n• Therefore, **hepatocellular carcinoma (HCC) is the most common primary malignant liver cancer in adults**.",
    image: ""
},

{
    question: "A patient develops calf pain after walking approximately 100 meters. The pain is relieved by resting and returns when walking again. What is the most likely diagnosis?",
    options: [
        "Deep vein thrombosis (DVT)",
        "PAD causing intermittent claudication",
        "Chronic venous insufficiency",
        "Lumbar spinal stenosis"
    ],
    answer: "PAD causing intermittent claudication",
    explanation: "**Explanation:**\n\n• The correct answer is **Peripheral artery disease (PAD) causing intermittent claudication**.\n\n• **Intermittent claudication** is a classic symptom of peripheral artery disease (PAD). It presents as exertional muscle pain (cramping, aching, or fatigue) caused by inadequate blood supply to the working muscles due to arterial narrowing, most commonly from atherosclerosis.\n  • Pain predictably occurs during walking or exercise at a specific, reproducible distance.\n  • It is commonly felt in the calf (indicating superficial femoral or popliteal artery disease).\n  • The pain reliably improves with rest (usually within a few minutes) without the need to change position.\n\n• Why the other options are incorrect:\n  • **Deep vein thrombosis (DVT)**: False. DVT typically causes *persistent* unilateral calf pain, swelling, warmth, and tenderness, rather than predictable, exercise-induced pain that resolves quickly with rest.\n  • **Chronic venous insufficiency**: False. This condition causes leg heaviness, aching, and edema that typically worsen after prolonged standing or at the end of the day, and improve with leg elevation. It does not cause classic exertional claudication.\n  • **Lumbar spinal stenosis**: False. This causes **neurogenic claudication** (pseudoclaudication). While it also causes leg pain with walking, the pain is often accompanied by numbness/tingling, is less predictable with distance, and classically requires a change in posture (sitting down or bending forward/lumbar flexion) for relief, rather than simply standing still.\n\n• **🧠 Exam pearl**: *Vascular vs. Neurogenic Claudication:*\n  *– **Vascular Claudication (PAD)**: Exertional calf pain. Relieved by **rest alone** (standing still). Predictable distance. Pulses are diminished/absent. **Ankle-brachial index (ABI) ≤ 0.90**.*\n  *– **Neurogenic Claudication (Spinal Stenosis)**: Exertional leg pain/weakness/numbness. Relieved by **lumbar flexion** (sitting, leaning over a shopping cart). Unpredictable distance. Pulses are normal. Normal ABI.*\n  *– **Leriche Syndrome**: Aortoiliac occlusive disease. Classic triad of bilateral buttock/thigh claudication, absent femoral pulses, and erectile dysfunction.*\n\n• Therefore, **PAD causing intermittent claudication is the most likely diagnosis for predictable exertional calf pain relieved by rest**.",
    image: ""
},

{
    question: "A patient presents with right iliac fossa (RIF) pain and anorexia. The pain worsens with coughing and running. Examination reveals mild fever, mild leukocytosis, and mild RIF tenderness. Urinalysis shows 4–6 WBCs and 1–2 RBCs. Ultrasound is normal.\n\nWhat is the most appropriate next step?",
    options: [
        "Analgesia and urinary tract CT scan",
        "Home observation",
        "Appendectomy",
        "Urine culture",
        "Admit to the hospital for active observation and serial examinations"
    ],
    answer: "Admit to the hospital for active observation and serial examinations",
    explanation: "**Explanation:**\n\n• The correct answer is **Admit to the hospital for active observation and serial examinations**.\n\n• This patient has a classic clinical presentation highly suspicious for **acute appendicitis** (RIF pain, anorexia, pain worsened by movement/coughing, mild fever, and leukocytosis). \n\n• The mild pyuria (4–6 WBCs) and microscopic hematuria (1–2 RBCs) are classic distractors. An inflamed appendix—particularly if it is in a **pelvic** or **retrocecal** position—can lie adjacent to the ureter or bladder. This localized inflammation can cause **sympathetic (sterile) pyuria** and hematuria. It does *not* necessarily indicate a urinary tract infection or nephrolithiasis.\n\n• A **normal ultrasound does not rule out appendicitis**. Ultrasound is highly operator-dependent and has a lower sensitivity than CT, especially in early appendicitis, obese patients, or when the appendix is retrocecal.\n\n• When clinical suspicion for appendicitis remains high or equivocal despite a normal or non-diagnostic ultrasound, the standard of care is either a **CT scan of the abdomen and pelvis** (in non-pregnant adults) or **active clinical observation** (admission for serial abdominal examinations and repeat WBC counts). Since a standard CT abdomen/pelvis is not an option, active observation is the most appropriate next step.\n\n• Why the other options are incorrect:\n  • **Analgesia and urinary tract CT scan**: False. A dedicated \"urinary tract CT\" (such as a CT KUB or CT urogram) is the protocol for evaluating kidney stones or urologic malignancies, not appendicitis. If a CT were to be ordered, it should be a standard **CT abdomen and pelvis with IV contrast**.\n  • **Home observation**: False. Discharging a patient with suspected acute appendicitis is unsafe due to the high risk of disease progression, appendiceal rupture, and peritonitis.\n  • **Appendectomy**: False. Proceeding directly to surgery is premature when the diagnosis is not yet definitively confirmed (normal ultrasound) and the patient is hemodynamically stable without signs of generalized peritonitis.\n  • **Urine culture**: False. The urinalysis findings are likely due to sympathetic inflammation from the adjacent appendix. A urine culture will not change immediate management and delays appropriate surgical evaluation.\n\n• **🧠 Exam pearl**: *Acute Appendicitis High-Yield Facts:*\n  *– **Sympathetic Pyuria/Hematuria**: Mild WBCs or RBCs in the urine can occur in appendicitis due to the inflamed appendix resting against the ureter or bladder. **Do not let this distract you from the primary diagnosis!***\n  *– **Imaging limitations**: A **normal ultrasound does NOT rule out appendicitis**. If suspicion remains, proceed to CT abdomen/pelvis (adults) or active observation/MRI (children/pregnant women).*\n  *– **Equivocal Presentation**: Patients with suspected but unconfirmed appendicitis should be admitted for **active observation** (serial abdominal exams every 4–6 hours and repeat CBC). If symptoms worsen or localize, surgery or further imaging is indicated.*\n  *– **Classic Signs**: McBurney point tenderness, Rovsing sign (RLQ pain with LLQ palpation), Psoas sign (pain on right hip extension = retrocecal appendix), and Obturator sign (pain on internal rotation of flexed right hip = pelvic appendix).*\n\n• Therefore, **admitting the patient for active observation and serial examinations is the safest and most appropriate next step for suspected appendicitis with equivocal initial imaging**.",
    image: ""
},

{
    question: "Which of the following should be managed simultaneously with the assessment of the airway in a trauma patient?",
    options: [
        "Cervical spine stability",
        "Maintain blood pressure",
        "Assessment of disability",
        "Assessment of exposure"
    ],
    answer: "Cervical spine stability",
    explanation: "**Explanation:**\n\n• The correct answer is **Cervical spine stability**.\n\n• In the Advanced Trauma Life Support (ATLS) protocol, the very first step of the primary survey is **\"A: Airway maintenance with cervical spine protection.\"** Whenever a trauma patient's airway is being assessed or manipulated, it is absolutely critical to simultaneously maintain manual in-line stabilization (MILS) of the cervical spine. This prevents secondary spinal cord injury, particularly in patients with an altered level of consciousness, distracting injuries, or a mechanism of injury suggestive of cervical trauma (e.g., motor vehicle collisions, falls from height).\n\n• Why the other options are incorrect:\n  • **Maintain blood pressure**: False. Hemodynamic management and hemorrhage control fall under the third step of the primary survey: **\"C: Circulation.\"**\n  • **Assessment of disability**: False. This is a brief neurological evaluation (using the GCS or AVPU scale and checking pupillary response) and represents the fourth step: **\"D: Disability.\"**\n  • **Assessment of exposure**: False. Completely undressing the patient to identify hidden injuries and preventing hypothermia represents the final step of the primary survey: **\"E: Exposure and environmental control.\"**\n\n• **🧠 Exam pearl**: *ATLS Primary Survey (ABCDE) Sequence:*\n  *– **A**: **Airway** maintenance with **Cervical spine protection** (always done simultaneously!).*\n  *– **B**: **Breathing** and ventilation (assess for tension pneumothorax, massive hemothorax, flail chest).*\n  *– **C**: **Circulation** with hemorrhage control (assess pulses, capillary refill, establish IV access, give fluids/blood).*\n  *– **D**: **Disability** (rapid neurological assessment: GCS, pupils, AVPU).*\n  *– **E**: **Exposure** / Environmental control (fully expose the patient, log-roll to examine the back, prevent hypothermia with warm blankets).*\n  *– **Golden Rule**: Do not move to the next letter until the current one is stabilized. However, if a patient is in cardiac arrest or requires immediate life-saving airway maneuvers (like intubation), C-spine precautions must still be strictly maintained by a second provider holding the head.*\n\n• Therefore, **cervical spine stability must always be assessed and protected simultaneously with airway management in trauma patients**.",
    image: ""
},

{
    question: "Which of the following statements regarding superficial thrombophlebitis is correct?",
    options: [
        "The most common cause is bacterial infection.",
        "First line treatment is to remove the cannula.",
        "All patients require prophylactic anticoagulation.",
        "Antibiotics are routinely required in all cases."
    ],
    answer: "First line treatment is to remove the cannula.",
    explanation: "**Explanation:**\n\n• The correct answer is **First line treatment is to remove the cannula.**\n\n• Superficial thrombophlebitis is inflammation and thrombosis of a superficial vein. It frequently occurs following peripheral intravenous (IV) cannulation due to mechanical irritation from the catheter, chemical irritation from infused medications, or local endothelial injury. For catheter-associated superficial thrombophlebitis, the most appropriate initial management is to immediately remove the offending peripheral IV catheter.\n\n• Why the other options are incorrect:\n  • **The most common cause is bacterial infection**: False. The vast majority of superficial thrombophlebitis cases are noninfectious (aseptic). While infection *can* occur (suppurative thrombophlebitis), it is not the most common cause, especially in the context of routine peripheral IV lines.\n  • **All patients require prophylactic anticoagulation**: False. Uncomplicated, localized superficial thrombophlebitis associated with a short peripheral IV catheter does not require anticoagulation. Catheter removal, elevation, warm compresses, and NSAIDs are usually sufficient. Anticoagulation (e.g., fondaparinux for 45 days) is reserved for extensive thrombosis (typically ≥5 cm in length) or thrombosis close to the deep venous system (e.g., saphenofemoral junction).\n  • **Antibiotics are routinely required in all cases**: False. Since most cases are noninfectious, routine antibiotics are not indicated. They are reserved for cases with suspected or confirmed infection (e.g., purulence at the site, high fever, systemic toxicity).\n\n• **🧠 Exam pearl**: *Superficial Thrombophlebitis Management High-Yield Facts:*\n  *– **Catheter-associated (localized)**: Remove the cannula, apply warm compresses, elevate the limb, and give NSAIDs for pain.*\n  *– **Extensive (>5 cm) or progressive**: Consider anticoagulation (e.g., prophylactic dose fondaparinux or LMWH for 45 days).*\n  *– **Near deep vein junction (saphenofemoral)**: High risk of DVT extension; treat with therapeutic anticoagulation.*\n  *– **Septic (suppurative) thrombophlebitis**: Suspect if there is purulence, fluctuance, or high fever. Requires IV antibiotics, and sometimes surgical excision of the vein.*\n  *– **Important distinction**: Removing the cannula is the correct initial step for peripheral IV-associated superficial thrombophlebitis. It is a localized, mostly mechanical/chemical issue, not primarily an infectious or massive thrombotic one.*\n\n• Therefore, **removing the peripheral cannula is the most appropriate first-line treatment for localized, catheter-associated superficial thrombophlebitis**.",
    image: ""
},

{
    question: "A newborn with Down syndrome presents with bilious vomiting within the first 24 hours of life. An abdominal X-ray reveals a \"double bubble\" sign. What is the most likely diagnosis?",
    options: [
        "Pyloric stenosis",
        "Duodenal atresia",
        "Hirschsprung disease",
        "Malrotation with midgut volvulus"
    ],
    answer: "Duodenal atresia",
    explanation: "**Explanation:**\n\n• The correct answer is **Duodenal atresia**.\n\n• Duodenal atresia is a congenital failure of the duodenum to recanalize during early fetal development. It classically presents in a newborn (up to 30% of whom have **Down syndrome** / Trisomy 21) with **bilious vomiting** within the first 1–2 days of life. The pathognomonic finding on a plain abdominal X-ray is the **\"double bubble\" sign**, which represents a dilated stomach (first bubble) and a dilated proximal duodenum (second bubble) separated by the pyloric valve, with a complete absence of distal bowel gas.\n\n• Why the other options are incorrect:\n  • **Pyloric stenosis**: False. Hypertrophic pyloric stenosis typically presents later, at **3 to 6 weeks of age**, with **non-bilious**, projectile vomiting. On X-ray, it would show a \"single bubble\" (a massively dilated stomach) rather than a double bubble.\n  • **Hirschsprung disease**: False. This condition involves the absence of ganglion cells in the distal colon, leading to a functional obstruction. It typically presents with failure to pass meconium in the first 48 hours, abdominal distension, and bilious emesis. X-ray shows multiple dilated loops of distal bowel, not a double bubble.\n  • **Malrotation with midgut volvulus**: False. While this is a surgical emergency that also presents with bilious vomiting in a neonate, the plain X-ray is often non-specific or shows a normal gas pattern/paucity of gas. It does not classically produce a true double bubble sign. The gold standard for diagnosis is an upper GI contrast series showing a \"corkscrew\" appearance of the duodenum.\n\n• **🧠 Exam pearl**: *Neonatal Bowel Obstructions High-Yield Facts:*\n  *– **Duodenal Atresia**: **Double bubble sign** on X-ray. **Bilious vomiting** on day 1. Strongly associated with **Down syndrome** (Trisomy 21). Pathophysiology: Failure of recanalization.*\n  *– **Jejunal/Ileal Atresia**: **Triple bubble** or multiple air-fluid levels. Associated with intrauterine vascular accidents/ischemia (e.g., maternal cocaine use, tobacco, or \"apple-peel\" atresia).*\n  *– **Hypertrophic Pyloric Stenosis**: **Single bubble** (dilated stomach). **Non-bilious**, projectile vomiting at **3–6 weeks** of age. Palpable \"olive\" mass in the epigastrium. Associated with macrolide antibiotics (e.g., erythromycin) exposure in the first weeks of life.*\n  *– **Hirschsprung Disease**: Failure to pass meconium in first 48 hours. Transition zone on contrast enema. Associated with Down syndrome and RET gene mutations.*\n  *– **Meconium Ileus**: Distal ileal obstruction by thick, inspissated meconium. \"Soap bubble\" (Neuhauser) appearance on X-ray. Highly specific for **Cystic Fibrosis**.*\n\n• Therefore, **duodenal atresia is the most likely diagnosis for a newborn with Down syndrome, bilious vomiting, and a double bubble sign on X-ray**.",
    image: ""
},

{
    question: "A 6-year-old girl presents with painless bloody stool without diarrhea. Her weight is normal, and laboratory investigations are unremarkable. Capsule endoscopy reveals mucosal ulceration in the ileum.\n\nWhat is the most likely diagnosis?",
    options: [
        "Meckel's diverticulum",
        "Crohn's disease",
        "Ulcerative colitis",
        "Juvenile colonic polyp"
    ],
    answer: "Meckel's diverticulum",
    explanation: "**Explanation:**\n\n• The correct answer is **Meckel's diverticulum**.\n\n• Meckel's diverticulum is the most common congenital anomaly of the gastrointestinal tract, resulting from the incomplete obliteration of the vitelline (omphalomesenteric) duct. It is a true diverticulum (containing all layers of the bowel wall) located in the distal ileum.\n\n• It frequently contains ectopic tissue, most commonly **gastric mucosa**. The ectopic gastric mucosa secretes hydrochloric acid, which causes ulceration and subsequent painless bleeding in the adjacent, unprotected normal ileal mucosa.\n\n• Typical presentation includes painless rectal bleeding (often brick-red or currant-jelly stools), normal growth and weight, and an absence of significant abdominal pain or diarrhea.\n\n• Why the other options are incorrect:\n  • **Crohn's disease**: False. While Crohn's disease can involve the ileum and cause ulceration, it typically presents with abdominal pain, chronic diarrhea, weight loss, and systemic inflammatory signs, rather than isolated painless lower GI bleeding with normal growth.\n  • **Ulcerative colitis**: False. UC involves the colon and rectum in a continuous fashion, causing bloody diarrhea, urgency, and tenesmus. It does not cause isolated ileal ulceration (except for rare \"backwash ileitis\" in pancolitis, which would still be accompanied by severe colonic symptoms).\n  • **Juvenile colonic polyp**: False. While juvenile polyps are a very common cause of painless rectal bleeding in young children, they are located in the colon, not the ileum. Capsule endoscopy would not show ileal ulceration.\n\n• **🧠 Exam pearl**: *Meckel's Diverticulum High-Yield Facts:*\n  *– **The Rule of 2s**: Occurs in **2%** of the population, presents before **2 years** of age (though can be later), located within **2 feet** of the ileocecal valve, typically **2 inches** in length, and contains **2 types** of ectopic tissue (gastric and pancreatic).*\n  *– **Classic Presentation**: Painless, episodic lower GI bleeding in an otherwise healthy child.*\n  *– **Diagnostic Test**: **Tc-99m pertechnetate scan (Meckel scan)**. The radiotracer has a high affinity for gastric mucosa, allowing visualization of the ectopic gastric tissue in the right lower quadrant.*\n  *– **Clinical Nuance**: While capsule endoscopy may visualize ileal ulceration or the diverticulum itself, it is not the first-line diagnostic test in children due to the risk of capsule retention and the high accuracy of the Meckel scan for bleeding presentations.*\n\n• Therefore, **Meckel's diverticulum is the most likely diagnosis for a child presenting with painless lower GI bleeding and ileal ulceration**.",
    image: ""
},

{
    question: "Which of the following tumor markers is used to monitor patients with colorectal cancer?",
    options: [
        "CA-125",
        "CA 19-9",
        "CA 15-3",
        "Carcinoembryonic antigen (CEA)"
    ],
    answer: "Carcinoembryonic antigen (CEA)",
    explanation: "**Explanation:**\n\n• The correct answer is **Carcinoembryonic antigen (CEA)**.\n\n• CEA is a glycoprotein normally produced in fetal gastrointestinal tissue. In adults, it is the primary serum tumor marker used in the management of **colorectal cancer**.\n\n• Its main clinical utility is in:\n  • **Monitoring response to treatment** (e.g., assessing if CEA levels fall to normal after surgical resection of the primary tumor).\n  • **Detecting possible recurrence** during post-treatment surveillance.\n  • **Following disease progression** in advanced or metastatic disease.\n\n• Why the other options are incorrect:\n  • **CA-125**: False. This marker is primarily used to monitor **epithelial ovarian cancer**.\n  • **CA 19-9**: False. This marker is mainly associated with **pancreatic cancer** and biliary tract cancers (cholangiocarcinoma).\n  • **CA 15-3**: False. This marker is used primarily for monitoring **breast cancer**, particularly in metastatic disease.\n\n• **🧠 Exam pearl**: *High-Yield Tumor Markers:*\n  *– **CEA**: **Colorectal cancer** (monitoring only, not for screening!), pancreatic cancer, medullary thyroid cancer.*\n  *– **CA-125**: **Ovarian cancer** (epithelial).*\n  *– **CA 19-9**: **Pancreatic cancer**, cholangiocarcinoma.*\n  *– **CA 15-3 / CA 27-29**: **Breast cancer**.*\n  *– **AFP (Alpha-fetoprotein)**: **Hepatocellular carcinoma (HCC)**, nonseminomatous germ-cell tumors (specifically yolk sac tumors).*\n  *– **β-hCG**: **Gestational trophoblastic disease** (choriocarcinoma), testicular germ-cell tumors (specifically choriocarcinoma and some seminomas).*\n  *– **PSA (Prostate-Specific Antigen)**: **Prostate cancer** (screening and monitoring).*\n  *– **Important Nuance**: CEA is **not** recommended as a primary screening test for colorectal cancer in the general population because it lacks sufficient sensitivity and specificity (it can be falsely elevated in heavy smokers, inflammatory bowel disease, and other benign/malignant conditions). Colonoscopy remains the gold standard for screening.*\n\n• Therefore, **carcinoembryonic antigen (CEA) is the correct tumor marker used to monitor treatment response and recurrence in patients with colorectal cancer**.",
    image: ""
},

{
    question: "A baby presents with scrotal swelling that becomes apparent only when crying or straining and disappears when calm. What is the most likely diagnosis?",
    options: [
        "Inguinal hernia",
        "Femoral hernia",
        "Hydrocele",
        "Varicocele"
    ],
    answer: "Inguinal hernia",
    explanation: "**Explanation:**\n\n• The correct answer is **Inguinal hernia**.\n\n• An indirect inguinal hernia in infants is caused by the failure of the **processus vaginalis** to obliterate during fetal development, leaving a patent communication between the peritoneal cavity and the inguinal canal/scrotum. \n\n• When the baby cries, coughs, or strains (Valsalva maneuver), intra-abdominal pressure increases, forcing abdominal contents (such as bowel loops or omentum) through the deep inguinal ring into the scrotum, causing a visible swelling. When the baby relaxes, the contents spontaneously reduce back into the abdomen, and the swelling disappears.\n\n• Why the other options are incorrect:\n  • **Hydrocele**: False. A simple (non-communicating) hydrocele is a collection of peritoneal fluid trapped in the tunica vaginalis. It typically presents as a constant, painless scrotal swelling that **transilluminates** brightly and does not rapidly change in size with crying. While a *communicating* hydrocele can change in size, an inguinal hernia is the classic and most clinically significant diagnosis for a reducible mass that appears with straining and disappears at rest.\n  • **Femoral hernia**: False. Femoral hernias protrude through the femoral ring (below the inguinal ligament). They are extremely rare in infants and young children and are much more common in adult females.\n  • **Varicocele**: False. A varicocele is an abnormal dilation of the pampiniform plexus veins. It classically presents in adolescent boys as a painless \"bag of worms\" in the scrotum, predominantly on the **left side**, and is not typically seen in infants.\n\n• **🧠 Exam pearl**: *Pediatric Scrotal Masses High-Yield Facts:*\n  *– **Indirect Inguinal Hernia**: Due to **patent processus vaginalis**. Swelling increases with crying/straining and reduces when calm. Does NOT transilluminate. High risk of incarceration in the first year of life → requires prompt elective surgical repair.*\n  *– **Hydrocele**: Fluid collection. **Transilluminates** brightly. Simple hydroceles usually resolve spontaneously by age 1–2 years. Communicating hydroceles change size but are essentially on the same pathophysiological spectrum as hernias.*\n  *– **Testicular Torsion**: Acute, severe pain, absent cremasteric reflex, high-riding testis. **Surgical emergency!***\n  *– **Incarcerated/Strangulated Hernia**: The swelling becomes **irreducible, firm, and painful**, often accompanied by vomiting, irritability, and overlying skin erythema. This is a **surgical emergency** requiring immediate reduction or operative intervention to prevent bowel necrosis.*\n\n• Therefore, **an indirect inguinal hernia is the most likely diagnosis for an infant with a reducible scrotal mass that appears with increased intra-abdominal pressure**.",
    image: ""
},

{
    question: "Which of the following surgical procedures is least likely to require prophylactic antibiotics?",
    options: [
        "Hernia repair with mesh",
        "Appendectomy",
        "Thyroidectomy",
        "Aortic aneurysm repair"
    ],
    answer: "Thyroidectomy",
    explanation: "**Explanation:**\n\n• The correct answer is **Thyroidectomy**.\n\n• Thyroidectomy is generally classified as a **clean surgical procedure** (Class I wound). This means it involves an uninfected operative wound where no inflammation is encountered, and the respiratory, alimentary, genital, or uninfected urinary tracts are not entered. Because the baseline risk of surgical site infection (SSI) is inherently very low, routine prophylactic antibiotics are generally **not** recommended for uncomplicated thyroid surgery in otherwise healthy patients.\n\n• Why the other options are incorrect:\n  • **Hernia repair with mesh**: False. Although an elective hernia repair is a \"clean\" procedure, the implantation of a permanent prosthetic foreign body (the synthetic mesh) drastically changes the stakes. An infection involving the mesh can be catastrophic and often requires surgical explantation. Therefore, preoperative prophylactic antibiotics are widely recommended.\n  • **Appendectomy**: False. Appendectomy involves entry into the gastrointestinal tract, which is heavily colonized with bacteria. Furthermore, acute appendicitis involves active infection and inflammation (making it \"clean-contaminated\" or \"contaminated\"). Antibiotics are absolutely required to prevent intra-abdominal abscesses and wound infections.\n  • **Aortic aneurysm repair**: False. Similar to a mesh hernia repair, open or endovascular aortic aneurysm repair involves the placement of a synthetic vascular graft. A vascular graft infection is a devastating, life-threatening complication. Therefore, preoperative antibiotic prophylaxis is the standard of care.\n\n• **🧠 Exam pearl**: *Surgical Wound Classification and Prophylaxis:*\n  *– **Clean wounds (Class I)**: Uninfected, no tracts entered (e.g., Thyroidectomy, breast surgery, elective hernia repair *without* mesh). **Routine antibiotics usually NOT indicated**.\n  *– **Clean-Contaminated wounds (Class II)**: Controlled entry into respiratory, GI, biliary, or GU tracts without unusual contamination (e.g., elective cholecystectomy, uncomplicated appendectomy). **Antibiotics indicated**.\n  *– **Contaminated wounds (Class III)**: Open, fresh, accidental wounds, major breaks in sterile technique, or gross spillage from GI tract (e.g., acute inflamed appendicitis). **Antibiotics required**.\n  *– **Dirty/Infected wounds (Class IV)**: Pre-existing infection, perforated viscus (e.g., ruptured appendicitis, necrotizing fasciitis, abscess). **Therapeutic antibiotics required**.\n  *– **Golden Rule**: Clean surgery involving the implantation of prosthetic material (**mesh, vascular grafts, orthopedic hardware, artificial heart valves**) generally **requires** prophylaxis, regardless of the wound class, due to the severe and costly consequences of hardware infection.\n\n• Therefore, **a thyroidectomy is the least likely to require prophylactic antibiotics among the choices provided**.",
    image: ""
},

{
    question: "What is the best initial imaging investigation for suspected nephrolithiasis (renal or ureteric stones)?",
    options: [
        "KUB X-ray",
        "CT scan",
        "MRI",
        "Ultrasound"
    ],
    answer: "CT scan",
    explanation: "**Explanation:**\n\n• The correct answer is **CT scan**.\n\n• A non-contrast CT of the kidneys, ureters, and bladder (CT KUB) is the most accurate and best initial imaging investigation for suspected urinary stones in nonpregnant adults.\n\n• **Advantages of CT KUB:**\n  • High sensitivity and specificity (approaching 100% for stones >2 mm).\n  • Accurately detects stone size, number, and exact anatomical location.\n  • Can identify the degree of urinary obstruction (e.g., hydroureteronephrosis).\n  • Can detect alternative causes of abdominal or flank pain (e.g., appendicitis, diverticulitis, abdominal aortic aneurysm) if a stone is not present.\n\n• Why the other options are incorrect:\n  • **KUB X-ray**: False. While a plain radiograph can detect *radiopaque* stones (like calcium oxalate or calcium phosphate), it completely misses *radiolucent* stones (like uric acid stones) and its accuracy is easily obscured by overlying bowel gas or bone. It is much less sensitive than CT.\n  • **MRI**: False. MRI is excellent for soft tissue evaluation but is poor at detecting calcified stones. It is not routinely used for diagnosing nephrolithiasis.\n  • **Ultrasound**: False exception. Ultrasound is a great radiation-free imaging modality and is the preferred *first-line* test for **pregnant women** and **children**. However, in the general nonpregnant adult population, CT KUB is superior because ultrasound has a lower sensitivity, particularly for small ureteral stones, and is less accurate for determining exact stone size.\n\n• **🧠 Exam pearl**: *Imaging for Suspected Nephrolithiasis:*\n  *– **Nonpregnant adult**: **Non-contrast CT KUB** is the gold standard.*\n  *– **Pregnant patient or child**: **Renal/bladder Ultrasound** is the first-line test to avoid ionizing radiation.*\n  *– **Contrast use**: CT KUB is performed **WITHOUT** IV contrast. Contrast is generally unnecessary for stone detection because calcium is naturally hyperdense (bright white) on CT. Furthermore, IV contrast excretes into the urinary tract and would actually obscure the radiopaque stone!*\n  *– **Stone Visibility**: Uric acid stones are radiolucent on X-ray, but visible on CT. The *only* stones that are truly radiolucent on BOTH X-ray and CT are those caused by the HIV protease inhibitor **Indinavir**.*\n\n• Therefore, **a non-contrast CT scan is the best initial imaging investigation for suspected nephrolithiasis in a nonpregnant adult**.",
    image: ""
},

{
    question: "A patient presents with painful hematuria (blood in the urine associated with pain). What is the most likely cause?",
    options: [
        "Cystitis",
        "Urinary tract stone",
        "Bladder cancer",
        "Nephritis"
    ],
    answer: "Urinary tract stone",
    explanation: "**Explanation:**\n\n• The correct answer is **Urinary tract stone**.\n\n• Urinary stones (nephrolithiasis/urolithiasis) are a classic cause of painful hematuria. As the stone passes through the urinary tract, it can irritate or injure the urothelium, leading to bleeding (which may be microscopic or grossly visible). This is typically accompanied by severe, acute, colicky flank pain that may radiate to the groin, often causing the patient to writhe in discomfort.\n\n• Why the other options are less likely or present differently:\n  • **Cystitis**: False exception. While cystitis (lower urinary tract infection) does cause hematuria associated with pain, the pain is typically characterized by dysuria, urinary frequency, urgency, and suprapubic discomfort, rather than the severe flank/abdominal colic classically associated with stones. In board-style questions, \"painful hematuria\" without specific infectious symptoms often points toward a stone.\n  • **Bladder cancer**: False. Bladder cancer (and other urologic malignancies like renal cell carcinoma) classically presents with **painless** gross hematuria. The absence of pain is a major red flag for malignancy.\n  • **Nephritis**: False. Glomerulonephritis can cause hematuria, but it is typically painless and is accompanied by other nephritic syndrome features such as proteinuria, red blood cell casts, hypertension, edema, and renal impairment.\n\n• **🧠 Exam pearl**: *Hematuria Differential Diagnosis High-Yield Facts:*\n  *– **Painless gross hematuria**: Suspect **urologic malignancy** (bladder cancer, renal cell carcinoma, prostate cancer) until proven otherwise. Requires cystoscopy and CT urography.*\n  *– **Painful hematuria + severe colicky flank/groin pain**: Suspect **urinary tract stone** (nephrolithiasis).*\n  *– **Painful hematuria + dysuria, frequency, urgency**: Suspect **urinary tract infection** (cystitis).*\n  *– **Painless hematuria + RBC casts + proteinuria + hypertension**: Suspect **glomerulonephritis** (nephritic syndrome).*\n  *– **Clinical Nuance**: If a patient presents with hematuria and suprapubic pain/dysuria, think UTI. If they present with hematuria and acute, writhing flank pain radiating to the groin, think a ureteral stone.*\n\n• Therefore, **a urinary tract stone is the most likely cause of hematuria associated with acute, severe colicky pain**.",
    image: ""
},

{
    question: "A 40-year-old multiparous woman complains of involuntary urine leakage when coughing, straining, or standing. Which diagnosis is most strongly suggested by her history?",
    options: [
        "Urge incontinence",
        "Overflow incontinence",
        "Stress incontinence",
        "Urinary tract infection (UTI)",
        "Urethral diverticulum"
    ],
    answer: "Stress incontinence",
    explanation: "**Explanation:**\n\n• The correct answer is **Stress incontinence**.\n\n• **Stress urinary incontinence (SUI)** is the involuntary leakage of urine during activities that increase intra-abdominal pressure. Common triggers include coughing, sneezing, laughing, running, jumping, or lifting heavy objects. It typically results from pelvic floor weakness, urethral hypermobility, or intrinsic sphincter deficiency.\n\n• Multiparity and vaginal childbirth are major risk factors because they can stretch and weaken the pelvic floor muscles and connective tissue support. Other risk factors include obesity, chronic cough, and menopause (loss of estrogen leading to urogenital atrophy).\n\n• Why the other options are incorrect:\n  • **Urge incontinence**: False. This is characterized by a sudden, compelling, and uncontrollable urge to urinate, followed immediately by involuntary leakage. It is caused by detrusor muscle overactivity (overactive bladder) and is not specifically triggered by increased intra-abdominal pressure.\n  • **Overflow incontinence**: False. This occurs when the bladder cannot empty properly, leading to chronic urinary retention. When the bladder becomes overly full, small amounts of urine leak out (dribbling). Causes include bladder outlet obstruction (e.g., BPH in men) or neurogenic bladder (e.g., diabetic neuropathy, spinal cord injury).\n  • **Urinary tract infection (UTI)**: False. While a UTI can cause transient incontinence, its classic presentation includes dysuria, urinary frequency, urgency, suprapubic pain, and sometimes hematuria, rather than isolated leakage with physical strain.\n  • **Urethral diverticulum**: False. This is an outpouching of the urethral mucosa into the surrounding tissues (often presenting as an anterior vaginal wall mass). The classic \"3 Ds\" are **D**ysuria, postvoid **D**ribbling, and **D**yspareunia, along with recurrent UTIs. It does not typically present as pure stress incontinence.\n\n• **🧠 Exam pearl**: *Types of Urinary Incontinence:*\n  *– **Stress**: Leakage with coughing, sneezing, exercise, or standing. (Pathophysiology: Urethral hypermobility or sphincter weakness. Treatment: Pelvic floor/Kegel exercises, midurethral sling).*\n  *– **Urge**: Sudden, overwhelming urgency followed by leakage. (Pathophysiology: Detrusor overactivity. Treatment: Bladder training, antimuscarinics like oxybutynin, or beta-3 agonists like mirabegron).*\n  *– **Overflow**: Chronic retention with continuous dribbling or incomplete emptying. (Pathophysiology: Atonic bladder or outlet obstruction. Treatment: Catheterization, treat underlying cause).*\n  *– **Functional**: Inability to reach the toilet in time due to physical (e.g., severe osteoarthritis) or cognitive (e.g., dementia) impairment.*\n  *– **Mixed**: A combination of both stress and urge symptoms.*\n  *– **Rule of thumb**: Multiparity + urine leakage with coughing or sneezing = **Stress urinary incontinence**.*\n\n• Therefore, **stress incontinence is the most likely diagnosis for a multiparous woman experiencing urine leakage specifically triggered by increased intra-abdominal pressure**.",
    image: ""
},

{
    question: "According to the Rule of Nines, what percentage of total body surface area (TBSA) is involved in a burn affecting the entire left lower limb?",
    options: [
        "9%",
        "18%",
        "27%",
        "36%"
    ],
    answer: "18%",
    explanation: "**Explanation:**\n\n• The correct answer is **18%**.\n\n• In adults, the **Rule of Nines** is a standardized method used to quickly and accurately estimate the total body surface area (TBSA) affected by burns. This percentage is crucial for guiding fluid resuscitation (e.g., Parkland formula) and determining the need for transfer to a specialized burn center.\n\n• The Rule of Nines divides the adult body into specific regions:\n  • **Entire right lower limb**: 18%\n  • **Entire left lower limb**: 18%\n  • **Anterior trunk**: 18%\n  • **Posterior trunk**: 18%\n  • **Each upper limb**: 9%\n  • **Head and neck**: 9%\n  • **Perineum**: 1%\n\n• Why the other options are incorrect:\n  • **9%**: False. This is the TBSA for one entire upper limb (arm), just the front (9%) or back (9%) of one lower limb, or the head and neck.\n  • **27%**: False. This is not a standard isolated region in the Rule of Nines.\n  • **36%**: False. This represents the entire trunk (anterior 18% + posterior 18%) or both lower limbs combined.\n\n• **🧠 Exam pearl**: *Burn TBSA Estimation High-Yield Facts:*\n  *– **Adult Rule of Nines**: Head/Neck = 9%, Each Arm = 9%, Each Leg = 18%, Anterior Trunk = 18%, Posterior Trunk = 18%, Perineum = 1%.*\n  *– **Pediatric Rule of Nines**: Children have proportionately larger heads and smaller legs. For infants: Head/Neck = 18%, Each Arm = 9%, Each Leg = 13.5% (total 27% for both), Anterior Trunk = 18%, Posterior Trunk = 18%.*\n  *– **Alternative for children**: Use the **Lund–Browder chart**, which provides age-adjusted body surface area percentages and is much more accurate for infants and children than the adult Rule of Nines.*\n  *– **Palm Method**: The patient's own palm (including fingers) represents approximately **1%** of their TBSA. This is highly useful for estimating small or scattered burns regardless of age.*\n  *– **Parkland Formula**: Total fluid requirement in the first 24 hours = **4 mL × body weight (kg) × % TBSA burned** (using Lactated Ringer's). Half is given in the first 8 hours, and the remaining half over the next 16 hours.*\n\n• Therefore, **the entire left lower limb accounts for 18% of the total body surface area in an adult**.",
    image: ""
},

{
    question: "The lymphatic drainage of the breast occurs mainly to which of the following lymph node groups?",
    options: [
        "Parasternal lymph nodes",
        "Axillary lymph nodes",
        "Supraclavicular lymph nodes",
        "Posterior mediastinal lymph nodes"
    ],
    answer: "Axillary lymph nodes",
    explanation: "**Explanation:**\n\n• The correct answer is **Axillary lymph nodes**.\n\n• Approximately **75%** of the lymphatic drainage from the breast flows into the **axillary lymph nodes**, particularly starting with the anterior (pectoral) group. This makes the axilla the most critical region for staging and evaluating the spread of breast cancer.\n\n• The remaining lymphatic drainage (about 25%) flows mainly toward the **parasternal (internal mammary) lymph nodes**, which lie along the internal thoracic vessels. A small amount may also drain to intercostal, supraclavicular, or subdiaphragmatic nodes.\n\n• Why the other options are incorrect:\n  • **Parasternal lymph nodes**: False. While these are an important secondary drainage pathway (especially for tumors located in the *medial* half of the breast), they are not the *main* or primary drainage site for the breast as a whole.\n  • **Supraclavicular lymph nodes**: False. These represent higher-level, advanced lymphatic spread (often considered N3 disease in breast cancer staging) rather than the primary, initial drainage basin.\n  • **Posterior mediastinal lymph nodes**: False. These are not a major or standard lymphatic drainage pathway for the breast.\n\n• **🧠 Exam pearl**: *Breast Lymphatic Drainage High-Yield Facts:*\n  *– **Axillary nodes (~75%)**: Primary drainage for the entire breast, especially the **lateral quadrants**. They are surgically divided into three levels relative to the **pectoralis minor muscle**: Level I (lateral), Level II (posterior), and Level III (medial/apical).*\n  *– **Parasternal/Internal Mammary nodes (~25%)**: Secondary drainage, primarily for the **medial quadrants** of the breast.*\n  *– **Midline crossing**: Lymphatics from the breast can cross the midline, meaning a tumor in one breast can potentially metastasize to the contralateral axillary or parasternal nodes.*\n  *– **Clinical relevance**: Sentinel lymph node biopsy (SLNB) is the standard of care for clinically node-negative breast cancer to stage the axilla while minimizing the risk of lymphedema associated with a full axillary lymph node dissection (ALND).*\n\n• Therefore, **the axillary lymph nodes are the main site of lymphatic drainage for the breast**.",
    image: ""
},

{
    question: "What is the best next step in diagnosing a breast mass after history, physical examination, and mammography?",
    options: [
        "Fine-needle aspiration (FNA) with cytology",
        "Incisional biopsy",
        "Excisional biopsy",
        "Core needle biopsy"
    ],
    answer: "Core needle biopsy",
    explanation: "**Explanation:**\n\n• The correct answer is **Core needle biopsy** (also called **True-cut biopsy**).\n\n• The standard approach to evaluating a suspicious breast mass is the **triple assessment**:\n  1. **Clinical assessment**: Detailed history and physical examination.\n  2. **Imaging**: Mammography and/or targeted breast ultrasound (MRI in select cases).\n  3. **Tissue diagnosis**: Pathological evaluation, preferably via **core needle biopsy**.\n\n• Core needle biopsy (CNB) is the preferred method for obtaining a tissue diagnosis because it provides an intact core of tissue. This allows the pathologist to evaluate the **tissue architecture**, which is crucial for:\n  • Distinguishing **invasive carcinoma** from **carcinoma in situ** (e.g., DCIS).\n  • Performing immunohistochemical staining for tumor biomarkers, including **Estrogen Receptor (ER)**, **Progesterone Receptor (PR)**, and **HER2/neu**, which are essential for treatment planning.\n  • Avoiding the need for a more invasive surgical (excisional) biopsy in most cases.\n\n• Why the other options are incorrect:\n  • **Fine-needle aspiration (FNA) with cytology**: False. FNA extracts individual cells or small clusters (cytology) but does not preserve tissue architecture. Therefore, it cannot reliably distinguish between invasive cancer and in-situ disease, and it often yields insufficient tissue for comprehensive receptor testing.\n  • **Incisional biopsy**: False. This involves surgically removing only a portion of the mass. It is highly invasive and generally unnecessary when a less invasive core needle biopsy can provide the same diagnostic information.\n  • **Excisional biopsy**: False. This involves surgically removing the entire lesion. While it provides a definitive diagnosis, it is reserved for cases where core needle biopsy results are discordant with clinical/imaging findings, inconclusive, or technically not feasible.\n\n• **🧠 Exam pearl**: *Breast Mass Evaluation High-Yield Facts:*\n  *– **Triple Assessment**: Clinical exam + Imaging (Mammogram/US) + Tissue sampling.*\n  *– **Preferred Tissue Diagnosis**: **Core needle biopsy** (provides histology/architecture).*\n  *– **FNA vs. Core Biopsy**: FNA provides **cytology** (cells only, cannot distinguish invasive vs. in situ). Core biopsy provides **histology** (tissue architecture, can distinguish invasive vs. in situ and allows receptor testing).*\n  *– **Imaging rule of thumb**: Women **< 30 years** (or pregnant/lactating) → **Ultrasound** first (to avoid radiation to dense breasts). Women **≥ 30 years** → **Mammogram** first (often followed by targeted ultrasound).*\n\n• Therefore, **a core needle biopsy is the best next step for tissue diagnosis of a suspicious breast mass after initial clinical and imaging evaluation**.",
    image: ""
},

{
    question: "What is the most common site of distant metastasis in breast cancer?",
    options: [
        "Brain",
        "Liver",
        "Bone",
        "Lung"
    ],
    answer: "Bone",
    explanation: "**Explanation:**\n\n• The correct answer is **Bone**.\n\n• **Bone** is the most common site of distant metastasis in breast cancer. The axial skeleton (spine, pelvis, ribs, skull) and the proximal portions of the long bones (femur, humerus) are most frequently involved. Patients often present with localized, progressive bone pain, and complications can include pathologic fractures, hypercalcemia of malignancy, and spinal cord compression.\n\n• Why the other options are incorrect:\n  • **Brain**: False. While breast cancer can metastasize to the brain, it is less common than bone metastasis overall. However, brain metastases are notably more frequent in specific aggressive subtypes, such as **HER2-positive** and **Triple-Negative Breast Cancer (TNBC)**.\n  • **Liver**: False. The liver is a common site for visceral metastasis in breast cancer, but it is not the *most* common site overall compared to the skeleton.\n  • **Lung**: False. The lungs and pleura are also frequent sites of distant spread (often presenting as multiple nodules or pleural effusions), but bone remains the single most common distant site.\n\n• **🧠 Exam pearl**: *Bone Metastases High-Yield Facts:*\n  *– **Most common primary cancers metastasizing to bone**: **Breast**, **Prostate**, **Lung**, **Thyroid**, and **Kidney** (Renal Cell Carcinoma). (Classic Mnemonic: **'BLT with a Kosher Pickle'** - Breast, Lung, Thyroid, Kidney, Prostate).*\n  *– **Radiographic Lesion Types**:\n    *  **Osteolytic** (bone destruction, radiolucent): Lung, Thyroid, Kidney, and Multiple Myeloma.\n    *  **Osteoblastic** (bone formation, radiopaque/sclerotic): **Prostate** cancer (classic), Small cell lung cancer, Hodgkin lymphoma.\n    *  **Mixed** (both lytic and blastic): **Breast** cancer (most classic for mixed), Gastrointestinal cancers.*\n  *– **Clinical Complications**: Pathologic fractures, **hypercalcemia** (especially with osteolytic lesions due to bone breakdown), and **malignant spinal cord compression** (an oncologic emergency requiring immediate IV dexamethasone and urgent MRI/surgical decompression).*\n  *– **Important Distinction**: While *distant* metastasis most commonly goes to the bone, the most common site of *regional* (lymphatic) metastasis is the **axillary lymph nodes**.*\n\n• Therefore, **bone is the most common site of distant metastasis in breast cancer**.",
    image: ""
},

{
    question: "What is the most common cause of recurrent submandibular gland pain?",
    options: [
        "Chronic sialadenitis",
        "Mumps",
        "Salivary gland tumor",
        "Salivary gland stones"
    ],
    answer: "Salivary gland stones",
    explanation: "**Explanation:**\n\n• The correct answer is **Salivary gland stones (sialolithiasis)**.\n\n• Sialolithiasis is the most common cause of obstructive salivary gland disease and overwhelmingly affects the **submandibular gland** (via Wharton's duct). \n\n• Stones obstruct salivary flow, leading to a classic clinical presentation:\n  • Recurrent pain and swelling of the affected gland.\n  • Symptoms that classically worsen during or immediately before meals (\"mealtime syndrome\") due to the stimulation of salivary secretion against an obstructed duct.\n  • Possible secondary bacterial infection (acute sialadenitis) if stasis occurs.\n\n• Why the other options are incorrect:\n  • **Chronic sialadenitis**: False. While chronic inflammation can cause recurrent pain, it is most often *secondary* to an underlying duct obstruction (like a stone or stricture) rather than being the primary inciting cause itself.\n  • **Mumps**: False. Mumps is a viral infection that causes acute, typically bilateral parotid gland swelling (parotitis) accompanied by systemic symptoms (fever, malaise). It does not cause chronic, recurrent, isolated submandibular pain.\n  • **Salivary gland tumor**: False. Tumors (like pleomorphic adenoma) typically present as a persistent, gradually enlarging, firm mass. While malignant tumors can cause pain (e.g., adenoid cystic carcinoma with perineural invasion), they do not cause episodic, meal-related swelling and pain.\n\n• **🧠 Exam pearl**: *Salivary Gland Disorders High-Yield Facts:*\n  *– **Most common gland affected by stones**: **Submandibular gland** (~80–90% of cases).*\n  *– **Why the submandibular gland?** Three main reasons: 1) Its saliva is more alkaline and has higher calcium/mucin content (more viscous). 2) Wharton's duct is long and tortuous. 3) Saliva must flow **against gravity** to reach the oral cavity.*\n  *– **Classic Presentation**: \"Mealtime syndrome\" – pain and swelling that peaks when eating or anticipating food.*\n  *– **Parotid gland**: Most common site for **salivary gland tumors** (e.g., pleomorphic adenoma, Warthin tumor) and viral infections (mumps), but less common for stones.*\n  *– **Initial Management**: Conservative measures including hydration, warm compresses, glandular massage, and **sialogogues** (e.g., sour lemon candies) to stimulate saliva flow and potentially flush out small stones.*\n\n• Therefore, **salivary gland stones (sialolithiasis) are the most common cause of recurrent, meal-related submandibular gland pain**.",
    image: ""
},

{
    question: "What is the expected weight of a healthy 1-year-old baby compared with their birth weight?",
    options: [
        "2 times the birth weight",
        "3 times the birth weight",
        "4 times the birth weight",
        "5 times the birth weight"
    ],
    answer: "3 times the birth weight",
    explanation: "**Explanation:**\n\n• The correct answer is **3 times the birth weight**.\n\n• Normal infant growth follows a highly predictable pattern during the first few years of life. A healthy, full-term infant typically **doubles** their birth weight by 4 to 5 months of age and **triples** their birth weight by 12 months (1 year) of age.\n\n• For example, if a baby is born weighing an average of 3 kg, their expected weight at 1 year would be approximately 9 kg.\n\n• Why the other options are incorrect:\n  • **2 times the birth weight**: False. This milestone is typically reached much earlier, around **4 to 5 months** of age.\n  • **4 times the birth weight**: False. Quadrupling of birth weight usually occurs by **24 months (2 years)** of age.\n  • **5 times the birth weight**: False. This is not a standard early childhood milestone and would typically not be reached until much later (around 4 to 5 years of age, depending on the initial birth weight).\n\n• **🧠 Exam pearl**: *Pediatric Growth Milestones High-Yield Facts:*\n  *– **Initial Weight Loss**: Newborns normally lose up to **10%** of their birth weight in the first few days of life (due to fluid shifts and meconium passage) but should regain their birth weight by **day 10–14**.*\n  *– **Weight Milestones**:\n    *  **4–5 months**: **Doubles** birth weight (2x).\n    *  **12 months (1 year)**: **Triples** birth weight (3x).\n    *  **24 months (2 years)**: **Quadruples** birth weight (4x).\n  *– **Length/Height Milestones**:\n    *  Increases by ~50% in the first year (e.g., average 50 cm at birth → 75 cm at 1 year).\n    *  **Doubles** birth length by **4 years** of age (e.g., 50 cm → 100 cm).\n  *– **Head Circumference**:\n    *  Grows rapidly in the first year, reflecting brain growth.\n    *  Head circumference equals chest circumference at approximately **1 to 2 years** of age (the chest is smaller than the head at birth).*\n\n• Therefore, **a healthy 1-year-old baby is expected to weigh approximately 3 times their birth weight**.",
    image: ""
},

{
    question: "All of the following vaccines are given to a 2-month-old child according to Jordan's National Immunization Program EXCEPT:",
    options: [
        "MMR",
        "DTP",
        "IPV",
        "Hepatitis B (HBV)",
        "Rotavirus vaccine"
    ],
    answer: "MMR",
    explanation: "**Explanation:**\n\n• The correct answer is **MMR**.\n\n• According to the Jordanian National Immunization Program, the vaccines routinely administered at 2 months of age (approximately 61 days) include the first doses of DTP (Diphtheria, Tetanus, Pertussis), Hib (Haemophilus influenzae type b), IPV (Inactivated Polio Vaccine), Hepatitis B (HBV), Pneumococcal conjugate vaccine (PCV), and the oral Rotavirus vaccine. These are often administered as combination injections (e.g., pentavalent or hexavalent vaccines) alongside oral drops.\n\n• The **MMR (Measles, Mumps, Rubella)** vaccine is a live-attenuated vaccine and is NOT given at 2 months of age. In Jordan, the first dose of a measles-containing vaccine is typically given at 9 months, followed by the MMR vaccine at 12 months, with a second MMR dose at 18 months.\n\n• Why the other options are incorrect (as they ARE given at 2 months):\n  • **DTP**: False. The first dose of the DTP vaccine is standardly given at 2 months.\n  • **IPV**: False. The first dose of the inactivated polio vaccine is given at 2 months.\n  • **Hepatitis B (HBV)**: False. While the first dose is given at birth, the second dose is routinely given at 2 months (often combined in a hexavalent vaccine).\n  • **Rotavirus vaccine**: False. The first dose of the oral rotavirus vaccine is given at 2 months.\n\n• **🧠 Exam pearl**: *Jordan National Immunization Schedule (High-Yield Milestones):*\n  *– **Birth**: BCG, Hepatitis B (1st dose), OPV (zero dose).*\n  *– **2, 3, and 4 months**: Pentavalent/Hexavalent (DTP, Hib, Hep B, IPV) + OPV + Rotavirus + PCV.*\n  *– **9 months**: Measles vaccine + OPV.*\n  *– **12 months**: MMR (1st dose) + PCV booster.*\n  *– **18 months**: DTP booster + MMR (2nd dose) + OPV.*\n  *– **Clinical Pearl**: Live viral vaccines like MMR and Varicella are generally not given before 9–12 months of age. This is because circulating maternal IgG antibodies can neutralize the live vaccine virus and interfere with the infant's active immune response if given too early.*\n\n• Therefore, **the MMR vaccine is the exception, as it is not administered at 2 months of age**.",
    image: ""
},

{
    question: "All of the following findings are typically present in the CSF analysis of bacterial meningitis EXCEPT:",
    options: [
        "Low glucose",
        "High protein",
        "Increased opening pressure",
        "Neutrophilic predominance",
        "Increased red blood cells (RBCs)"
    ],
    answer: "Increased red blood cells (RBCs)",
    explanation: "**Explanation:**\n\n• The correct answer is **Increased red blood cells (RBCs)**.\n\n• Typical cerebrospinal fluid (CSF) findings in acute bacterial meningitis include:\n  • **Low glucose (hypoglycorrhachia)**: Bacteria and infiltrating inflammatory cells consume glucose. Additionally, glucose transport across the blood-CSF barrier is impaired.\n  • **High protein**: Due to increased permeability of the blood-CSF barrier and the presence of inflammatory exudate.\n  • **Increased opening pressure**: Caused by severe inflammation, cerebral edema, and impaired CSF circulation and resorption.\n  • **Neutrophilic predominance**: Usually a markedly elevated white blood cell count (pleocytosis) with a strong predominance of polymorphonuclear leukocytes (neutrophils).\n\n• Increased RBCs are *not* a typical pathophysiological feature of uncomplicated bacterial meningitis.\n\n• Why the other options are incorrect (as they ARE typical findings):\n  • **Low glucose, High protein, Increased opening pressure, Neutrophilic predominance**: False. All of these are classic, expected findings in the CSF profile of a patient with bacterial meningitis.\n\n• **🧠 Exam pearl**: *Cerebrospinal Fluid (CSF) Analysis in Meningitis:*\n  *– **Bacterial Meningitis**: **Increased** opening pressure, **Increased** WBCs (**Neutrophils** predominant), **Increased** protein, **Decreased** glucose.*\n  *– **Viral Meningitis**: **Normal or mildly increased** opening pressure, **Increased** WBCs (**Lymphocytes** predominant), **Normal or mildly increased** protein, **Normal** glucose.*\n  *– **Fungal/TB Meningitis**: **Increased** opening pressure, **Increased** WBCs (**Lymphocytes** predominant), **Increased** protein, **Decreased** glucose.*\n  *– **Important Nuance**: Finding RBCs in the CSF is usually due to a **traumatic lumbar puncture** (RBC count typically decreases from tube 1 to tube 4) or a **subarachnoid hemorrhage** (RBC count remains constant, presence of xanthochromia). It is not a characteristic finding of the bacterial infection itself.*\n\n• Therefore, **increased red blood cells (RBCs) is the exception, as it is not a typical finding in the CSF analysis of bacterial meningitis**.",
    image: ""
},

{
    question: "A female patient presents with an acute-onset occipital headache associated with vomiting and photophobia. There is no neck stiffness. Vital signs and initial non-contrast head CT are normal.\n\nWhat is the most appropriate next investigation?",
    options: [
        "Repeat head CT after 24 hours",
        "CSF analysis (lumbar puncture)",
        "Brain MRI",
        "Cerebral angiography",
        "Head CT with contrast"
    ],
    answer: "CSF analysis (lumbar puncture)",
    explanation: "**Explanation:**\n\n• The correct answer is **CSF analysis (lumbar puncture)**.\n\n• This patient presents with a classic \"thunderclap\" headache (acute-onset, severe headache), which is highly suspicious for a **subarachnoid hemorrhage (SAH)**. Associated symptoms like vomiting and photophobia further increase this suspicion, even in the absence of meningeal signs like neck stiffness (which may take hours to develop or may be entirely absent).\n\n• The initial investigation of choice for suspected SAH is a **non-contrast head CT**. While modern CT scanners are highly sensitive for detecting acute blood within the first 6 hours of symptom onset, the sensitivity decreases over time as the blood degrades and is cleared. Therefore, a normal initial CT scan **does not completely exclude SAH**, especially if the scan was performed more than 6 hours after symptom onset.\n\n• If clinical suspicion remains high and the non-contrast CT is negative, the most appropriate next step is to perform a **lumbar puncture (LP) for CSF analysis**.\n  • **Key CSF findings in SAH**: Elevated red blood cells (RBCs) that do not clear from tube 1 to tube 4 (differentiating it from a traumatic tap), and **xanthochromia** (a yellowish discoloration of the CSF supernatant caused by the enzymatic breakdown of RBCs into bilirubin). Xanthochromia typically develops 6–12 hours after the hemorrhage.\n\n• Why the other options are incorrect:\n  • **Repeat head CT after 24 hours**: False. Waiting 24 hours to repeat a CT scan delays the diagnosis of a potentially life-threatening condition and is not the standard of care.\n  • **Brain MRI**: False. While MRI (specifically FLAIR sequences) can detect subarachnoid blood, it is less readily available, takes longer, and is not the standard immediate next step in the acute evaluation of a suspected SAH when CT is negative.\n  • **Cerebral angiography**: False. Digital subtraction angiography (DSA) or CT angiography (CTA) is used to identify the *source* of the bleeding (e.g., a ruptured berry aneurysm) **after** the diagnosis of SAH has been confirmed. It is not the primary test to confirm the presence of blood when the CT is negative.\n  • **Head CT with contrast**: False. Intravenous contrast can obscure the hyperdense appearance of acute blood on a CT scan. Non-contrast CT is always the initial modality of choice for evaluating acute intracranial hemorrhage.\n\n• **🧠 Exam pearl**: *Subarachnoid Hemorrhage (SAH) Diagnostic Workup:*\n  *– **Clinical Presentation**: Sudden-onset, severe \"thunderclap\" headache (often described as the \"worst headache of my life\"), vomiting, photophobia, and sometimes focal neurological deficits or decreased level of consciousness.*\n  *– **Step 1**: **Non-contrast head CT**. (Sensitivity is ~100% if performed within 6 hours of onset, but drops significantly after 24 hours).*\n  *– **Step 2 (if CT is negative)**: **Lumbar puncture (LP)**. Look for elevated RBCs (no clearing between tubes) and **xanthochromia** (yellow supernatant).*\n  *– **Step 3 (once SAH is confirmed)**: **CT angiography (CTA)** or **Digital Subtraction Angiography (DSA)** to identify the vascular lesion (e.g., aneurysm) and plan for neurosurgical clipping or endovascular coiling.*\n  *– **Important Nuance**: The absence of neck stiffness or a normal neurological examination does NOT rule out SAH. Always follow the algorithm: CT → LP → Angiography.*\n\n• Therefore, **CSF analysis via lumbar puncture is the most appropriate next investigation to rule out a subarachnoid hemorrhage when the initial non-contrast head CT is normal**.",
    image: ""
},

{
    question: "A 60-year-old patient presents with unilateral headache, ipsilateral visual loss, and pain radiating to the shoulder. ESR is 85 mm/hr. What is the most appropriate management?",
    options: [
        "Start aspirin.",
        "Carotid angioplasty.",
        "Perform temporal artery biopsy, then start glucocorticoids after the result.",
        "Start glucocorticoids immediately, then perform temporal artery biopsy.",
        "Repeat ESR after 24 hours."
    ],
    answer: "Start glucocorticoids immediately, then perform temporal artery biopsy.",
    explanation: "**Explanation:**\n\n• The correct answer is **Start glucocorticoids immediately, then perform temporal artery biopsy.**\n\n• This presentation is a classic medical emergency highly suspicious for **Giant Cell Arteritis (GCA)**, also known as temporal arteritis. Key features include:\n  • Age over 50 years.\n  • New-onset, unilateral headache (often temporal).\n  • Visual symptoms (e.g., amaurosis fugax, diplopia, or permanent visual loss) due to ischemic optic neuropathy or ophthalmic artery involvement.\n  • Markedly elevated inflammatory markers (ESR > 50 mm/hr, often > 80 mm/hr, and elevated CRP).\n  • Shoulder pain, which strongly suggests associated **Polymyalgia Rheumatica (PMR)** (present in ~50% of GCA patients).\n\n• GCA is an ophthalmologic and neurologic emergency because it can cause sudden, irreversible blindness, which can rapidly progress to involve the contralateral eye.\n\n• Why the other options are incorrect:\n  • **Start aspirin**: False. While low-dose aspirin is sometimes used as an adjunct to reduce the risk of ischemic complications (like stroke or vision loss), it is absolutely not the primary or definitive treatment for active GCA.\n  • **Carotid angioplasty**: False. This is a treatment for atherosclerotic carotid stenosis, not an inflammatory vasculitis like GCA.\n  • **Perform temporal artery biopsy, then start glucocorticoids**: False. Waiting for biopsy results before initiating treatment is dangerous and contraindicated when vision is threatened. The risk of permanent blindness far outweighs any theoretical risk that steroids might alter the biopsy results (in fact, biopsy can remain positive for weeks after starting steroids).\n  • **Repeat ESR after 24 hours**: False. This would cause an unacceptable and dangerous delay in initiating life- and sight-saving therapy.\n\n• **🧠 Exam pearl**: *Giant Cell Arteritis (GCA) High-Yield Facts:*\n  *– **Golden Rule**: Suspected GCA + visual symptoms = **start high-dose glucocorticoids immediately** (typically IV methylprednisolone for 3 days, followed by high-dose oral prednisone). **Never wait for the temporal artery biopsy result.***\n  *– **Diagnosis**: Temporal artery biopsy is the gold standard. It classically shows granulomatous inflammation with multinucleated giant cells. Because the inflammation can be segmental (\"skip lesions\"), a long segment (≥ 1–2 cm) should be biopsied.\n  *– **Associated Condition**: **Polymyalgia Rheumatica (PMR)** presents with bilateral pain and morning stiffness in the shoulder and hip girdles. It responds dramatically to low-dose steroids, whereas GCA requires high-dose steroids.\n  *– **Other Symptoms**: Jaw claudication (highest positive predictive value for GCA), scalp tenderness, and constitutional symptoms (fever, weight loss, fatigue).\n\n• Therefore, **immediate administration of glucocorticoids followed by a temporal artery biopsy is the standard of care to prevent irreversible blindness in suspected GCA**.",
    image: ""
},

{
    question: "Which of the following can cause meningitis, seizures, and temporal lobe lesions?",
    options: [
        "HSV-1",
        "HSV-2",
        "CMV",
        "Herpes zoster virus (shingles)"
    ],
    answer: "HSV-1",
    explanation: "**Explanation:**\n\n• The correct answer is **HSV-1**.\n\n• Herpes Simplex Virus type 1 (HSV-1) is the classic and most common cause of sporadic, severe viral encephalitis in adults. It has a strong and characteristic predilection for the **temporal and inferior frontal lobes**.\n\n• Typical clinical features include:\n  • Fever and headache.\n  • Altered mental status, confusion, or prominent behavioral changes (e.g., personality changes, olfactory hallucinations).\n  • Focal neurological deficits and **seizures** (often focal or complex partial).\n  • Brain MRI typically shows **temporal lobe abnormalities**, often with edema and hemorrhagic changes.\n  • CSF analysis typically shows a lymphocytic pleocytosis, elevated protein, normal glucose, and sometimes elevated RBCs (due to hemorrhagic necrosis).\n  • Diagnosis is confirmed by detecting **HSV DNA via PCR** in the CSF.\n\n• Why the other options are incorrect:\n  • **HSV-2**: False. HSV-2 is more commonly associated with aseptic meningitis (including recurrent benign lymphocytic meningitis, or Mollaret's meningitis) and neonatal encephalitis, rather than sporadic temporal lobe encephalitis in adults.\n  • **CMV**: False. Cytomegalovirus can cause encephalitis, ventriculitis, or polyradiculopathy, particularly in immunocompromised patients (e.g., advanced HIV/AIDS), but temporal lobe predilection is not the classic association.\n  • **Herpes zoster virus (shingles)**: False. Varicella-zoster virus (VZV) can cause meningitis, encephalitis, and cerebral vasculopathy (especially following a dermatomal shingles rash), but it is not the classic cause of isolated, hemorrhagic temporal lobe encephalitis.\n\n• **🧠 Exam pearl**: *Herpes Simplex Encephalitis (HSE) High-Yield Facts:*\n  *– **Classic Presentation**: Fever + altered mental status/behavioral changes + **temporal lobe signs** (seizures, aphasia, olfactory hallucinations).*\n  *– **Imaging**: MRI is the most sensitive modality, showing **hyperintensity in the temporal lobes** on T2/FLAIR, often with hemorrhagic components.*\n  *– **CSF**: Lymphocytic pleocytosis, elevated protein, **normal glucose**, and often **elevated RBCs** (without a traumatic tap) due to hemorrhagic necrosis.*\n  *– **Treatment**: **Immediate IV acyclovir** is required upon clinical suspicion. **Do not wait for CSF PCR results** to start treatment, as delays significantly increase mortality and the risk of permanent neurological deficits.*\n\n• Therefore, **HSV-1 is the classic viral pathogen responsible for encephalitis presenting with seizures and temporal lobe lesions**.",
    image: ""
},

{
    question: "A male patient presents with recurrent chest infections, diabetes mellitus, infertility, weight loss, and a chronic productive cough. Investigations reveal bronchiectasis. What is the most likely diagnosis?",
    options: [
        "Cystic fibrosis",
        "Primary ciliary dyskinesia (Kartagener syndrome)",
        "Alpha-1 antitrypsin deficiency",
        "Common variable immunodeficiency"
    ],
    answer: "Cystic fibrosis",
    explanation: "**Explanation:**\n\n• The correct answer is **Cystic fibrosis**.\n\n• **Cystic fibrosis (CF)** is an autosomal recessive disorder caused by mutations in the *CFTR* gene, resulting in defective chloride and bicarbonate transport across epithelial membranes. This leads to the production of abnormally thick, viscous secretions in various organs throughout the body.\n\n• The patient's presentation perfectly aligns with the multi-systemic complications of CF:\n  • **Pulmonary**: Thick airway secretions impair mucociliary clearance, leading to recurrent bacterial infections (commonly *Staphylococcus aureus* and *Pseudomonas aeruginosa*), chronic productive cough, and the eventual development of **bronchiectasis**.\n  • **Pancreatic (Exocrine)**: Thick secretions block pancreatic ducts, causing exocrine pancreatic insufficiency, fat malabsorption, steatorrhea, and **weight loss**.\n  • **Pancreatic (Endocrine)**: Progressive pancreatic fibrosis and destruction of the islets of Langerhans can lead to **CF-related diabetes mellitus**.\n  • **Reproductive**: More than 95% of males with CF are infertile due to **congenital bilateral absence of the vas deferens (CBAVD)**, which prevents sperm from reaching the ejaculate (though spermatogenesis itself is usually normal).\n\n• Why the other options are incorrect:\n  • **Primary ciliary dyskinesia (Kartagener syndrome)**: False. This is an autosomal recessive defect in dynein arms, leading to immotile cilia. While it causes recurrent respiratory infections, bronchiectasis, and male infertility (due to immotile sperm flagella), it does **not** cause pancreatic insufficiency, malabsorption, or diabetes.\n  • **Alpha-1 antitrypsin deficiency**: False. This condition classically presents with early-onset panacinar emphysema (especially in the lower lobes) and liver disease (cirrhosis, neonatal jaundice). It does not cause the triad of bronchiectasis, infertility, and diabetes.\n  • **Common variable immunodeficiency (CVID)**: False. CVID causes hypogammaglobulinemia, leading to recurrent sinopulmonary infections and bronchiectasis. However, it does not explain the pancreatic exocrine/endocrine failure or the specific congenital absence of the vas deferens.\n\n• **🧠 Exam pearl**: *Cystic Fibrosis High-Yield Facts:*\n  *– **Genetics**: Autosomal recessive; most common mutation is **ΔF508** (misfolded protein that fails to reach the cell surface).*\n  *– **Classic Triad in Males**: **Bronchiectasis** (recurrent chest infections) + **Pancreatic insufficiency** (weight loss, steatorrhea) + **Infertility** (CBAVD).*\n  *– **Newborn Screening**: Elevated **immunoreactive trypsinogen (IRT)** on the newborn blood spot test.\n  *– **Diagnosis**: **Sweat chloride test** (chloride > 60 mEq/L is diagnostic) or genetic testing.\n  *– **Pulmonary Pathogens**: *Staphylococcus aureus* (most common in childhood) and *Pseudomonas aeruginosa* (most common in adulthood, associated with worse prognosis).\n\n• Therefore, **cystic fibrosis is the only diagnosis that unifies bronchiectasis, pancreatic dysfunction (diabetes and weight loss), and male infertility**.",
    image: ""
},

{
    question: "A 65-year-old patient develops frequent watery diarrhea and abdominal cramping several days after completing a course of clindamycin for a chest infection. Which of the following is the most likely causative organism?",
    options: [
        "Salmonella enterica",
        "Escherichia coli",
        "Clostridioides difficile",
        "Campylobacter jejuni"
    ],
    answer: "Clostridioides difficile",
    explanation: "**Explanation:**\n\n• The correct answer is **Clostridioides difficile**.\n\n• *Clostridioides difficile* (formerly *Clostridium difficile*) is the classic cause of antibiotic-associated diarrhea and pseudomembranous colitis. Broad-spectrum antibiotics disrupt the normal, protective intestinal microbiota, allowing *C. difficile* spores to germinate, proliferate, and produce virulence factors.\n\n• The bacteria secrete two main exotoxins:\n  • **Toxin A (enterotoxin)**: Binds to the brush border of the gut, causing inflammation and fluid secretion (watery diarrhea).\n  • **Toxin B (cytotoxin)**: Disrupts the cytoskeleton via actin depolymerization, leading to cell death and the formation of characteristic yellow-white **pseudomembranes** on the colonic mucosa.\n\n• Why the other options are incorrect:\n  • **Salmonella enterica**: False. This is typically a foodborne pathogen (associated with poultry, eggs, or reptiles) causing inflammatory gastroenteritis. It is not classically triggered by recent antibiotic use.\n  • **Escherichia coli**: False. While certain strains (e.g., ETEC, EHEC) cause infectious diarrhea (traveler's diarrhea or bloody diarrhea), they are generally acquired through contaminated food or water, not as a consequence of antibiotic therapy.\n  • **Campylobacter jejuni**: False. This is a common cause of bacterial gastroenteritis, typically associated with consuming undercooked poultry or unpasteurized milk. It often presents with bloody diarrhea and is not the classic post-antibiotic pathogen.\n\n• **🧠 Exam pearl**: *Clostridioides difficile Infection (CDI) High-Yield Facts:*\n  *– **Classic Presentation**: Recent antibiotic use + new-onset watery diarrhea, abdominal cramping, and leukocytosis.*\n  *– **Highest-Risk Antibiotics**: **Clindamycin**, fluoroquinolones (e.g., ciprofloxacin), cephalosporins (e.g., ceftriaxone), and broad-spectrum penicillins (e.g., amoxicillin-clavulanate). (Mnemonic: **C**ephalosporins, **C**lindamycin, **C**iprofloxacin, **C**arbapenems).*\n  *– **Diagnosis**: Stool assay for *C. difficile* toxins (Toxin A/B EIA) and/or PCR for the toxin gene (*tcdB*).*\n  *– **Treatment**: **Oral fidaxomicin** or **oral vancomycin** are the current first-line therapies. (Intravenous vancomycin does NOT cross into the bowel lumen and is ineffective for CDI). Fecal microbiota transplantation (FMT) is highly effective for recurrent cases.*\n  *– **Infection Control**: *C. difficile* forms spores that are resistant to alcohol-based hand sanitizers. **Soap and water handwashing** and contact precautions (gown and gloves) are mandatory.*\n\n• Therefore, **Clostridioides difficile is the most likely causative organism for diarrhea developing shortly after a course of clindamycin**.",
    image: ""
},

{
    question: "At what age can a baby typically sit without support?",
    options: [
        "4 months",
        "6 months",
        "8 months",
        "10 months"
    ],
    answer: "8 months",
    explanation: "**Explanation:**\n\n• The correct answer is **8 months**.\n\n• Infant gross motor development follows a predictable, cephalocaudal (head-to-toe) progression. As infants gradually develop trunk control, core strength, and balance, they achieve sitting milestones in a stepwise fashion:\n  • **4 months**: Sits with support; head control is well-established and steady.\n  • **6 months**: May sit briefly while leaning forward and supporting themselves with their hands (often called \"tripod sitting\").\n  • **8 months**: Typically sits independently and steadily **without support**.\n  • **10 months**: Sits very steadily and can easily transition in and out of the sitting position (e.g., pulling to stand).\n\n• Why the other options are incorrect:\n  • **4 months**: False. At this age, infants require support to sit and are just mastering head control and rolling over.\n  • **6 months**: False. While a 6-month-old may sit momentarily, they typically require their hands for support (tripod position) and will fall over if they lose their balance.\n  • **10 months**: False. While a 10-month-old can certainly sit without support, this milestone is typically achieved earlier, around 8 months. By 10 months, the infant is usually mastering pulling to a stand or cruising along furniture.\n\n• **🧠 Exam pearl**: *Gross Motor Developmental Milestones (High-Yield):*\n  *– **2 months**: Lifts head/chest when prone.\n  *– **4 months**: Rolls front to back; sits with support.\n  *– **6 months**: Sits momentarily (tripod); transfers objects hand-to-hand.\n  *– **8 months**: **Sits without support**; crawls.\n  *– **12 months**: Pulls to stand; cruises along furniture; may take first independent steps.\n  *– **15 months**: Walks independently.\n  *– **18 months**: Runs; walks up stairs with one hand held.\n  *– **24 months (2 years)**: Walks up and down stairs independently; kicks a ball.\n\n• Therefore, **8 months is the typical age at which a healthy infant can sit independently without support**.",
    image: ""
},

{
    question: "What is the classic chest X-ray finding in a patient with transposition of the great arteries (TGA)?",
    options: [
        "Boot-shaped heart",
        "Egg-on-a-string appearance",
        "Snowman sign",
        "Figure-of-eight appearance"
    ],
    answer: "Egg-on-a-string appearance",
    explanation: "**Explanation:**\n\n• The correct answer is **Egg-on-a-string appearance**.\n\n• In Transposition of the Great Arteries (TGA), the aorta arises from the right ventricle and the pulmonary artery arises from the left ventricle, creating two parallel, non-communicating circulations. Survival depends on mixing of blood through a patent ductus arteriosus (PDA), atrial septal defect (ASD), or ventricular septal defect (VSD).\n\n• The classic chest X-ray finding in TGA is the **\"egg-on-a-string\"** (or \"egg-on-side\") appearance. This is caused by:\n  • An **egg-shaped cardiac silhouette**: Due to right ventricular hypertrophy and the specific anterior-posterior orientation of the great vessels, which makes the heart appear globular or oval.\n  • A **narrow superior mediastinum** (the \"string\"): Because the aorta and pulmonary artery are positioned directly in front of and behind each other (rather than side-by-side), the normal wide mediastinal shadow is absent.\n\n• Why the other options are incorrect:\n  • **Boot-shaped heart**: False. This is the classic finding in **Tetralogy of Fallot (TOF)**, caused by right ventricular hypertrophy (lifting the cardiac apex) and a concave main pulmonary artery segment.\n  • **Snowman sign**: False. This is characteristic of **supracardiac Total Anomalous Pulmonary Venous Return (TAPVR)**. The dilated vertical vein, left brachiocephalic vein, and superior vena cava form the \"head\" of the snowman, while the enlarged heart forms the \"body\".\n  • **Figure-of-eight appearance**: False. This is simply another descriptive term for the same \"snowman\" appearance seen in supracardiac TAPVR.\n\n• **🧠 Exam pearl**: *Classic Congenital Heart Disease Chest X-Ray Signs:*\n  *– **TGA** → **Egg-on-a-string** (or egg-on-side).*\n  *– **Tetralogy of Fallot (TOF)** → **Boot-shaped heart** (*Coeur en sabot*).*\n  *– **TAPVR (supracardiac)** → **Snowman sign** or **Figure-of-eight**.*\n  *– **Ebstein Anomaly** → **Wall-to-wall heart** (massive cardiomegaly due to a massively enlarged right atrium).*\n  *– **Truncus Arteriosus** → Prominent, wide mediastinum with a large heart.*\n  *– **Clinical Pearl**: **TGA** is the most common cyanotic congenital heart disease presenting in the **neonatal period** (first few days of life), whereas **TOF** is the most common cyanotic congenital heart disease presenting **beyond the neonatal period**.*\n\n• Therefore, **the egg-on-a-string appearance is the classic and highly specific chest X-ray finding for transposition of the great arteries**.",
    image: ""
},

{
    question: "Which of the following is usually the first sign of puberty in girls?",
    options: [
        "Pubarche",
        "Thelarche",
        "Menarche",
        "Growth of axillary hair"
    ],
    answer: "Thelarche",
    explanation: "**Explanation:**\n\n• The correct answer is **Thelarche**.\n\n• The first clinical sign of normal puberty in girls is typically **thelarche**, which is the development of palpable breast buds (Tanner stage B2). This is driven by the initial rise in ovarian estrogen production.\n\n• The typical sequence of pubertal events in girls is:\n  1. **Thelarche**: Breast development (usually begins between ages 8 and 13).\n  2. **Pubarche**: Development of pubic hair (driven by adrenal androgens, adrenarche), which usually follows shortly after thelarche.\n  3. **Peak height velocity**: The adolescent growth spurt, which typically occurs in early-to-mid puberty.\n  4. **Menarche**: The first menstrual period, which is a late event in puberty, typically occurring about **2 to 3 years after the onset of thelarche**.\n\n• Why the other options are incorrect:\n  • **Pubarche**: False. While pubic hair development is an early sign of puberty, it usually follows thelarche by several months. (Note: If pubarche occurs *before* thelarche, it may suggest an underlying endocrine disorder like non-classic congenital adrenal hyperplasia).\n  • **Menarche**: False. Menarche is a late event in the pubertal sequence, signaling that the growth spurt is nearing its end.\n  • **Growth of axillary hair**: False. Axillary hair development typically occurs later in puberty, often around the same time as or just after menarche.\n\n• **🧠 Exam pearl**: *Puberty Milestones High-Yield Facts:*\n  *– **Girls**: **Thelarche** (breast budding) is the first sign of puberty. Normal onset is between **8 and 13 years** of age. Onset before age 8 is considered precocious puberty.*\n  *– **Boys**: **Testicular enlargement** (testicular volume ≥ 4 mL or length ≥ 2.5 cm) is the first sign of puberty. Normal onset is between **9 and 14 years** of age.*\n  *– **Adrenarche vs. Gonadarche**: Adrenarche (pubic/axillary hair, body odor, acne) is driven by adrenal androgens. Gonadarche (breast/testicular development) is driven by the hypothalamic-pituitary-gonadal (HPG) axis.*\n  *– **Clinical Rule**: In girls, breast development *must* precede menarche. If a girl presents with vaginal bleeding but no breast development, investigate for other causes of bleeding (e.g., foreign body, trauma, precocious puberty, or malignancy), not normal menarche.*\n\n• Therefore, **thelarche is the usual first clinical sign of puberty in girls**.",
    image: ""
},

{
    question: "A child presents with a barking cough, inspiratory stridor, and a steeple sign on chest X-ray. What is the most likely diagnosis?",
    options: [
        "Epiglottitis",
        "Viral croup",
        "Bacterial tracheitis",
        "Foreign body aspiration"
    ],
    answer: "Viral croup",
    explanation: "**Explanation:**\n\n• The correct answer is **Viral croup**.\n\n• Viral croup (laryngotracheobronchitis) is the most common cause of upper airway obstruction in young children, typically affecting those between 6 months and 3 years of age. It is most frequently caused by the **parainfluenza virus**.\n\n• The infection causes inflammation and edema of the subglottic airway (the narrowest part of the pediatric airway), leading to the classic clinical triad:\n  • A harsh, **barking or \"seal-like\" cough**.\n  • **Inspiratory stridor** (a high-pitched sound heard during inhalation).\n  • Hoarseness.\n• On an anteroposterior (AP) neck or chest X-ray, this subglottic narrowing produces the classic **\"steeple sign\"** (or pencil-point sign), where the normal shouldered appearance of the subglottic trachea is lost.\n\n• Why the other options are incorrect:\n  • **Epiglottitis**: False. This is a life-threatening bacterial infection (classically *Haemophilus influenzae* type b) presenting with the \"4 Ds\": **D**rooling, **D**ysphagia, **D**ysphonia (muffled \"hot potato\" voice), and **D**istress. Patients appear toxic and prefer a tripod position. X-ray shows the **\"thumb sign\"** (enlarged epiglottis), not a steeple sign.\n  • **Bacterial tracheitis**: False. This is a rare but severe bacterial superinfection of the trachea (often *Staphylococcus aureus*). Patients appear toxic, have a high fever, and produce thick, purulent airway secretions. They typically fail to improve with standard croup therapy (e.g., nebulized epinephrine).\n  • **Foreign body aspiration**: False. This presents with a sudden onset of choking or coughing, often with asymmetric physical exam findings (e.g., unilateral wheezing or decreased breath sounds). It does not typically cause a barking cough or a steeple sign.\n\n• **🧠 Exam pearl**: *Croup Management & High-Yield Facts:*\n  *– **Classic Triad**: Barking cough + inspiratory stridor + hoarseness (often preceded by a mild viral prodrome).\n  *– **Imaging**: **Steeple sign** on AP neck X-ray (though diagnosis is primarily clinical; X-ray is not routinely needed unless the diagnosis is uncertain or to rule out foreign body/epiglottitis).\n  *– **Treatment by Severity**:\n    *  **Mild**: Single dose of oral or IM **dexamethasone**.\n    *  **Moderate to Severe** (stridor at rest): **Dexamethasone + nebulized racemic epinephrine**. Patients must be observed for 2–4 hours after epinephrine due to the risk of rebound edema.\n  *– **Crucial Clinical Rule**: Keep the child as calm as possible! Agitation and crying increase oxygen demand and can worsen airway obstruction. **Never** attempt to visualize the throat with a tongue depressor if epiglottitis is suspected, as this can trigger complete airway spasm and arrest.*\n\n• Therefore, **viral croup is the most likely diagnosis for a child presenting with a barking cough, inspiratory is stridor, and a steeple sign on X-ray**.",
    image: ""
},

{
    question: "A patient presents to the emergency department after falling on an outstretched hand (FOOSH). On examination, there is tenderness in the anatomical snuffbox. Which of the following is the most likely diagnosis?",
    options: [
        "Humerus fracture",
        "Radial fracture",
        "Metacarpal fracture",
        "Scaphoid fracture"
    ],
    answer: "Scaphoid fracture",
    explanation: "**Explanation:**\n\n• The correct answer is **Scaphoid fracture**.\n\n• A fall on an outstretched hand (FOOSH) is the classic mechanism of injury for a scaphoid fracture, which is the most commonly fractured carpal bone. \n\n• Characteristic clinical findings include:\n  • **Tenderness in the anatomical snuffbox** (the triangular depression on the radial aspect of the dorsum of the hand, bordered by the extensor pollicis longus and brevis tendons).\n  • Pain over the radial side of the wrist.\n  • Pain with axial compression of the thumb.\n  • Pain with wrist movement or gripping.\n\n• **Important complication**: The scaphoid has a unique **retrograde blood supply** (flowing from distal to proximal). Therefore, fractures, especially those through the waist or proximal pole, carry a high risk of **avascular necrosis (AVN)** and nonunion.\n\n• Why the other options are incorrect:\n  • **Humerus fracture**: False. This would present with upper-arm, elbow, or shoulder pain and deformity, not isolated wrist/snuffbox tenderness.\n  • **Radial fracture**: False. A distal radius fracture (e.g., Colles or Smith fracture) also occurs from a FOOSH injury, but it typically causes tenderness and deformity (e.g., \"dinner fork\" deformity) over the distal forearm and wrist, not specifically isolated anatomical snuffbox tenderness.\n  • **Metacarpal fracture**: False. This causes tenderness, swelling, and deformity over the dorsum of the hand (e.g., a Boxer's fracture of the 5th metacarpal neck), not the anatomical snuffbox.\n\n• **🧠 Exam pearl**: *Scaphoid Fracture High-Yield Facts:*\n  *– **Classic Presentation**: **FOOSH** + **anatomical snuffbox tenderness** = Scaphoid fracture until proven otherwise.*\n  *– **Imaging Pitfall**: Initial plain radiographs (AP, lateral, oblique, and scaphoid views) can be **normal** in up to 20% of acute scaphoid fractures.\n  *– **Management of Suspected Fracture**: If clinical suspicion is high but initial X-rays are negative, the wrist **must be immobilized in a thumb-spica splint**. Repeat X-rays should be obtained in 10–14 days, or an **MRI** can be ordered immediately for definitive early diagnosis.\n  *– **Blood Supply**: The radial artery supplies the scaphoid in a retrograde fashion (distal to proximal). Thus, **proximal pole fractures** have the highest risk of avascular necrosis and nonunion.*\n\n• Therefore, **a scaphoid fracture is the most likely diagnosis for a patient with snuffbox tenderness after a FOOSH injury**.",
    image: ""
},

{
    question: "Bilateral choanal atresia is most commonly associated with which congenital syndrome?",
    options: [
        "VACTERL association",
        "CHARGE syndrome",
        "DiGeorge syndrome",
        "Pierre Robin sequence"
    ],
    answer: "CHARGE syndrome",
    explanation: "**Explanation:**\n\n• The correct answer is **CHARGE syndrome**.\n\n• **CHARGE syndrome** is a rare, complex congenital disorder caused by mutations in the *CHD7* gene. It is classically characterized by a specific constellation of anomalies, remembered by the acronym:\n  • **C** – **C**oloboma (of the eye).\n  • **H** – **H**eart defects (e.g., Tetralogy of Fallot, ASD, VSD).\n  • **A** – **A**tresia of the choanae (choanal atresia).\n  • **R** – **R**etardation of growth and development.\n  • **G** – **G**enital abnormalities (e.g., hypogonadotropic hypogonadism, micropenis).\n  • **E** – **E**ar abnormalities and/or deafness (e.g., characteristic cup-shaped ears).\n\n• **Bilateral choanal atresia** is a hallmark feature. Because newborns are obligate nasal breathers, bilateral choanal atresia presents as severe respiratory distress and cyanosis at rest, which paradoxically **improves when the infant cries** (as crying forces the mouth open, allowing oral breathing).\n\n• Why the other options are incorrect:\n  • **VACTERL association**: False. This association includes **V**ertebral defects, **A**nal atresia, **C**ardiac defects, **T**racheo**E**sophageal fistula, **R**enal anomalies, and **L**imb abnormalities. Choanal atresia is not a classic feature.\n  • **DiGeorge syndrome (22q11.2 deletion)**: False. This is characterized by **C**ardiac defects (e.g., truncus arteriosus, Tetralogy of Fallot), **A**bnormal facies, **T**hymic hypoplasia (leading to T-cell deficiency), **C**left palate, and **H**ypocalcemia (due to parathyroid hypoplasia). (Mnemonic: **CATCH-22**).\n  • **Pierre Robin sequence**: False. This is characterized by the triad of **micrognathia** (small lower jaw), **glossoptosis** (downward displacement of the tongue), and **cleft palate**. It can cause airway obstruction, but not due to choanal atresia.\n\n• **🧠 Exam pearl**: *Choanal Atresia & CHARGE Syndrome High-Yield Facts:*\n  *– **Classic Presentation**: Neonate with cyclical cyanosis (blue at rest, pink when crying) and inability to pass a nasogastric tube through the nostril.\n  *– **Diagnosis**: Confirmed by inability to pass a soft catheter through the nose into the nasopharynx, or by **CT scan** of the head/neck showing bony or membranous obstruction.\n  *– **Initial Management**: Secure the airway! Place an **oral airway** or have the infant cry. Definitive treatment is surgical repair.\n  *– **Mnemonic**: **C**hoanal atresia strongly points to **C**HARGE syndrome.\n\n• Therefore, **CHARGE syndrome is the congenital disorder most classically associated with bilateral choanal atresia**.",
    image: ""
},

{
    question: "A patient presents with intellectual disability, tall stature, joint hyperextensibility, and loose, stretchy skin. Which of the following is the most likely diagnosis?",
    options: [
        "Marfan syndrome",
        "Fragile X syndrome",
        "Sotos syndrome",
        "Ehlers-Danlos syndrome"
    ],
    answer: "Fragile X syndrome",
    explanation: "**Explanation:**\n\n• The correct answer is **Fragile X syndrome**.\n\n• **Fragile X syndrome** is the most common inherited cause of intellectual disability. While it is primarily known for cognitive and behavioral challenges, it is also a connective tissue disorder. This is because the *FMR1* gene mutation affects the production of FMRP, a protein important for both brain development and connective tissue integrity.\n\n• Characteristic features include:\n  • **Intellectual disability** (ranging from mild to severe) and behavioral issues (e.g., ADHD, autism spectrum features).\n  • **Connective tissue findings**: Joint hypermobility, flat feet, and soft, sometimes hyperextensible or velvety skin.\n  • **Craniofacial features**: Long, narrow face, prominent forehead, and large, prominent ears.\n  • **Macroorchidism**: Enlarged testicles, which typically become apparent after puberty.\n  • **Growth**: Tall stature can occur, particularly during childhood, though adult height may normalize.\n\n• Why the other options are incorrect:\n  • **Marfan syndrome**: False. While Marfan syndrome features tall stature, long limbs (dolichostenomelia), arachnodactyly, joint hypermobility, and aortic root dilation, it is **not** associated with intellectual disability. Cognitive function is typically normal.\n  • **Sotos syndrome**: False. Also known as cerebral gigantism, this syndrome features childhood overgrowth, tall stature, macrocephaly, advanced bone age, and developmental delay. However, it does not classically present with the specific connective tissue findings (joint hyperextensibility, stretchy skin) or macroorchidism seen in Fragile X.\n  • **Ehlers-Danlos syndrome (EDS)**: False. EDS is characterized by marked skin hyperextensibility, joint hypermobility, and tissue fragility (e.g., easy bruising, poor wound healing). However, intellectual disability and tall stature are **not** typical features of EDS.\n\n• **🧠 Exam pearl**: *Differentiating Connective Tissue & Genetic Syndromes:*\n  *– **Fragile X Syndrome**: **Intellectual disability** + long narrow face + large ears + **joint hypermobility** + soft skin + **macroorchidism** (post-pubertal). Genetics: CGG trinucleotide repeat expansion in the *FMR1* gene on the X chromosome.*\n  *– **Marfan Syndrome**: Tall stature + arachnodactyly + lens dislocation (upward) + aortic root dilation. **Normal intelligence**.*\n  *– **Ehlers-Danlos Syndrome**: Marked skin hyperextensibility + joint hypermobility + tissue fragility. **Normal intelligence**.*\n  *– **Important Distinction**: If a question emphasizes markedly hyperextensible skin, joint hypermobility, and tissue fragility *without* cognitive impairment, think Ehlers-Danlos. If it emphasizes **intellectual disability** alongside joint hypermobility and soft skin, **Fragile X** is the classic exam answer.*\n\n• Therefore, **Fragile X syndrome is the most likely diagnosis for a patient presenting with intellectual disability combined with connective tissue findings like joint hyperextensibility and soft skin**.",
    image: ""
},

{
    question: "All of the following parameters increase during pregnancy EXCEPT:",
    options: [
        "Heart rate (HR)",
        "Cardiac output",
        "Respiratory rate (RR)",
        "Platelet count"
    ],
    answer: "Platelet count",
    explanation: "**Explanation:**\n\n• The correct answer is **Platelet count**.\n\n• Pregnancy induces profound cardiovascular, respiratory, and hematological adaptations to support the growing fetus and prepare for delivery. While many parameters increase, the platelet count typically **decreases slightly**.\n\n• This mild decrease is known as **gestational thrombocytopenia**. It is caused by a combination of:\n  1. **Hemodilution**: Plasma volume increases by ~40–50%, which is proportionally greater than the increase in red blood cell mass, diluting the concentration of platelets.\n  2. **Increased platelet consumption**: Enhanced platelet turnover and consumption in the uteroplacental circulation.\n\n• Why the other options are incorrect (as they DO increase or are maintained):\n  • **Heart rate (HR)**: False. HR increases by approximately 10–20 beats per minute to help meet the increased metabolic demands.\n  • **Cardiac output**: False. Cardiac output increases significantly by 30–50% (peaking in the second trimester) due to the combined effects of increased heart rate and increased stroke volume.\n  • **Respiratory rate (RR)**: False exception. While the actual respiratory rate remains largely unchanged or increases only very slightly, the **tidal volume** and **minute ventilation** increase significantly (by up to 40–50%) due to the stimulatory effect of progesterone on the respiratory center. Because the question asks what *increases*, and RR is generally considered unchanged, platelet count (which actively *decreases*) is the clearest and most definitive exception.\n\n• **🧠 Exam pearl**: *Physiological Changes in Pregnancy High-Yield Facts:*\n  *– **Cardiovascular**: ↑ Heart rate, ↑ Stroke volume, ↑ Cardiac output, **↓ Systemic vascular resistance (SVR)**, ↓ Blood pressure (nadir in 2nd trimester).\n  *– **Respiratory**: ↑ Tidal volume, ↑ Minute ventilation (causes a mild, compensated respiratory alkalosis), **↔ Respiratory rate** (largely unchanged).\n  *– **Hematological**: ↑ Plasma volume (greater than RBC mass → physiologic anemia), ↑ Coagulation factors (hypercoagulable state), **↓ Platelet count** (mild gestational thrombocytopenia).\n  *– **Renal**: ↑ GFR, ↑ Renal plasma flow, ↓ Serum creatinine and BUN.\n  *– **Important Distinction**: If a question asks which *respiratory* parameter increases during pregnancy, the correct answer is **tidal volume** or **minute ventilation**, not respiratory rate.*\n\n• Therefore, **platelet count is the exception, as it typically decreases slightly during pregnancy rather than increasing**.",
    image: ""
},

{
    question: "All of the following increase the risk of uteroplacental insufficiency EXCEPT:",
    options: [
        "Maternal hypertension",
        "Maternal diabetes mellitus",
        "Maternal smoking",
        "Maternal exercise"
    ],
    answer: "Maternal exercise",
    explanation: "**Explanation:**\n\n• The correct answer is **Maternal exercise**.\n\n• **Uteroplacental insufficiency** occurs when uteroplacental blood flow is inadequate to meet the fetal oxygen and nutritional requirements. This can lead to serious complications such as fetal growth restriction (FGR), oligohydramnios, and non-reassuring fetal heart rate patterns.\n\n• Moderate, regular exercise in an uncomplicated pregnancy is generally safe, encouraged, and does **not** cause uteroplacental insufficiency. In fact, it promotes healthy cardiovascular fitness and may reduce the risk of gestational diabetes and preeclampsia.\n\n• Why the other options are incorrect (as they DO increase the risk):\n  • **Maternal hypertension**: False. Chronic hypertension or preeclampsia causes abnormal placentation, endothelial dysfunction, and maternal vascular disease, all of which significantly reduce placental perfusion.\n  • **Maternal diabetes mellitus**: False. While well-controlled diabetes without vascular complications may lead to macrosomia, diabetes associated with maternal vascular disease (e.g., diabetic nephropathy, retinopathy, or long-standing disease) causes microvascular damage that impairs placental blood flow, increasing the risk of FGR and insufficiency.\n  • **Maternal smoking**: False. Smoking is a major, modifiable risk factor. Nicotine causes vasoconstriction of the uteroplacental vessels, and carbon monoxide reduces the oxygen-carrying capacity of maternal blood, directly leading to fetal hypoxia and growth restriction.\n\n• **🧠 Exam pearl**: *Uteroplacental Insufficiency & Fetal Growth Restriction (FGR) High-Yield Facts:*\n  *– **Classic Risk Factors**: **Maternal hypertension** (chronic or preeclampsia), **smoking**, **maternal vascular disease** (e.g., lupus, antiphospholipid syndrome, advanced diabetes), severe maternal anemia, and multiple gestations.*\n  *– **Clinical Signs**: FGR (estimated fetal weight < 10th percentile), oligohydramnios, and abnormal Doppler ultrasound findings (e.g., increased umbilical artery resistance, absent or reversed end-diastolic flow).*\n  *– **Pregnancy & Exercise**: Moderate aerobic exercise (e.g., walking, swimming, stationary cycling) for 150 minutes per week is recommended by ACOG for healthy pregnant women. Contraindications include severe cardiovascular disease, restrictive lung disease, incompetent cervix, multiple gestation at risk for premature labor, or persistent 2nd/3rd-trimester bleeding.*\n\n• Therefore, **maternal exercise is the exception, as moderate physical activity is safe and does not increase the risk of uteroplacental insufficiency**.",
    image: ""
},

{
    question: "All of the following are signs of uterine rupture EXCEPT:",
    options: [
        "Abdominal pain",
        "Vaginal bleeding",
        "Maternal fever",
        "Fetal distress"
    ],
    answer: "Maternal fever",
    explanation: "**Explanation:**\n\n• The correct answer is **Maternal fever**.\n\n• **Uterine rupture** is a life-threatening obstetric emergency, most commonly associated with a trial of labor after a previous cesarean section (TOLAC) or other uterine surgery (e.g., myomectomy). It involves a full-thickness tear of the uterine wall and overlying serosa.\n\n• Typical clinical features include:\n  • **Sudden abdominal pain**: Often severe and localized to the site of the previous scar, though it may be masked by an epidural.\n  • **Vaginal bleeding**: May be present, but can also be absent if the bleeding is concealed intra-abdominally.\n  • **Fetal distress**: Often the earliest and most common clinical sign, typically presenting as sudden, prolonged fetal bradycardia or abnormal fetal heart rate tracings.\n  • **Loss of fetal station**: The presenting fetal part may recede back into the pelvis as the fetus is extruded into the abdominal cavity.\n  • **Cessation of uterine contractions**: The uterus may lose its ability to contract effectively.\n  • **Maternal hemodynamic instability**: Tachycardia, hypotension, and signs of hemorrhagic shock.\n\n• Why the other options are incorrect (as they ARE typical signs):\n  • **Abdominal pain**: False. Sudden, tearing abdominal pain is a classic symptom of uterine rupture.\n  • **Vaginal bleeding**: False. Vaginal bleeding is a common sign, though intra-abdominal hemorrhage may predominate.\n  • **Fetal distress**: False. Fetal bradycardia is frequently the very first and most sensitive indicator of uterine rupture.\n\n• **🧠 Exam pearl**: *Uterine Rupture High-Yield Facts:*\n  *– **Classic Triad**: Previous uterine scar + sudden fetal bradycardia + loss of fetal station / abnormal contractions.*\n  *– **Maternal Fever**: This is a classic sign of **chorioamnionitis** (intra-amniotic infection), not an acute sign of uterine rupture.*\n  *– **Management**: This is an absolute obstetric emergency. **Do not wait** for all classic signs (like palpable fetal parts or maternal shock) to appear. Immediate resuscitation and emergency laparotomy (often requiring cesarean delivery and uterine repair or hysterectomy) are required to save the lives of both the mother and the fetus.*\n\n• Therefore, **maternal fever is the exception, as it is not a typical acute sign of uterine rupture**.",
    image: ""
},

{
    question: "What is the primary source of β-human chorionic gonadotropin (β-hCG) during pregnancy?",
    options: [
        "Placenta",
        "Chorion",
        "Corpus luteum",
        "Decidua"
    ],
    answer: "Placenta",
    explanation: "**Explanation:**\n\n• The correct answer is **Placenta**.\n\n• β-hCG is a glycoprotein hormone produced primarily by the **syncytiotrophoblast cells of the placenta**, specifically within the chorionic villi. It is detectable in maternal serum very early in pregnancy and is the basis of most pregnancy tests.\n\n• Key functions of hCG:\n  • **Maintains the corpus luteum** in early pregnancy → continued progesterone secretion until the placenta takes over steroid hormone production (the luteal-placental shift, around 7–10 weeks).\n  • Stimulates fetal Leydig cells to produce testosterone, supporting male sexual differentiation.\n  • Has weak TSH-like activity, which can contribute to gestational thyrotoxicosis or hyperemesis gravidarum when levels are very high.\n\n• Why the other options are incorrect:\n  • **Chorion**: Not the best answer here. The chorion contributes to the fetal portion of the placenta, and hCG is indeed made by trophoblastic cells of chorionic villi. However, the standard clinical answer for the primary source during pregnancy is the **placenta**, specifically the syncytiotrophoblast. If an option listed “syncytiotrophoblast,” that would be the most precise histologic answer.\n  • **Corpus luteum**: False. The corpus luteum is the **target** of hCG, not its source. It secretes progesterone and estrogen to support early pregnancy.\n  • **Decidua**: False. The decidua is the modified maternal endometrium during pregnancy; it contributes to the maternal part of the placenta but does not produce hCG.\n\n• **🧠 Exam pearl**: *β-hCG High-Yield Facts:*\n  *– **Source**: **Syncytiotrophoblast of the placenta**.*\n  *– **Structure**: α-subunit is shared with LH, FSH, and TSH; the **β-subunit is unique** and is what pregnancy assays detect.*\n  *– **Timing**: Detectable ~8–11 days after conception; peaks around **8–10 weeks** of gestation, then declines and plateaus.*\n  *– **Clinical use**: Pregnancy testing, monitoring early pregnancy viability, ectopic pregnancy evaluation, and follow-up of gestational trophoblastic disease.*\n\n• Therefore, **the placenta—specifically the syncytiotrophoblast of chorionic villi—is the primary source of β-hCG during pregnancy**.",
    image: ""
},

{
    question: "All of the following may indicate severe preeclampsia EXCEPT:",
    options: [
        "Blood pressure of 145/95 mmHg",
        "Headache with visual disturbances",
        "Low platelet count",
        "Elevated liver enzymes",
        "Fetal distress"
    ],
    answer: "Blood pressure of 145/95 mmHg",
    explanation: "**Explanation:**\n\n• The correct answer is **Blood pressure of 145/95 mmHg**.\n\n• Preeclampsia with severe features is diagnosed when preeclampsia is accompanied by one or more signs of significant maternal end-organ dysfunction or severe-range blood pressure. A blood pressure of 145/95 mmHg is elevated and meets the criteria for mild-to-moderate hypertension in pregnancy, but it **does not** meet the threshold for severe-range hypertension.\n\n• **Severe-range blood pressure** is defined as a systolic BP **≥160 mmHg** or a diastolic BP **≥110 mmHg** on two occasions at least 4 hours apart (or confirmed within a shorter interval and treated promptly).\n\n• Important severe features of preeclampsia include:\n  • **Severe hypertension**: Systolic BP ≥160 mmHg or diastolic BP ≥110 mmHg.\n  • **Neurological symptoms**: Persistent, severe headache or visual disturbances (e.g., scotomata, blurred vision).\n  • **Thrombocytopenia**: Platelet count < 100,000/µL.\n  • **Liver involvement**: Elevated liver enzymes (typically ≥2× the upper limit of normal) or persistent right upper quadrant/epigastric pain.\n  • **Renal impairment**: Serum creatinine > 1.1 mg/dL or a doubling of baseline without another cause.\n  • **Pulmonary edema**.\n\n• Why the other options are incorrect (as they DO indicate severe features or significant compromise):\n  • **Headache with visual disturbances**: False. These are classic cerebral/visual severe features indicating central nervous system irritability and risk of eclampsia.\n  • **Low platelet count**: False. Thrombocytopenia (<100,000/µL) is a defining hematologic severe feature.\n  • **Elevated liver enzymes**: False. Transaminitis (≥2× normal) or severe epigastric pain indicates hepatic involvement (e.g., HELLP syndrome).\n  • **Fetal distress**: False exception. While fetal distress (e.g., non-reassuring fetal heart rate tracing) is **not** a formal *maternal* diagnostic criterion for preeclampsia with severe features according to ACOG, it is a critical sign of uteroplacental insufficiency and fetal compromise that often necessitates urgent delivery. In the context of this question, a BP of 145/95 is definitively below the severe threshold, making it the clearest exception.\n\n• **🧠 Exam pearl**: *Preeclampsia with Severe Features High-Yield Facts:*\n  *– **BP Threshold**: **≥160/110 mmHg** (severe range). 140–159/90–109 mmHg is non-severe.*\n  *– **Platelets**: **< 100,000/µL**.*\n  *– **Liver**: AST/ALT **≥2× normal** or persistent RUQ/epigastric pain.*\n  *– **Kidney**: Creatinine **> 1.1 mg/dL** or doubling of baseline.*\n  *– **Lungs**: Pulmonary edema.*\n  *– **CNS**: New-onset persistent headache unresponsive to medication, or visual disturbances.*\n  *– **Important Distinction**: Fetal growth restriction (FGR) and fetal distress are no longer considered diagnostic criteria for severe features in modern ACOG guidelines, but they remain critical indicators for delivery timing. The question is slightly ambiguous regarding option E, but **A is the definitive answer** because 145/95 is unequivocally below the severe BP cutoff.*\n\n• Therefore, **a blood pressure of 145/95 mmHg is the exception, as it does not meet the criteria for severe-range hypertension in preeclampsia**.",
    image: ""
},

{
    question: "Treatment of severe preeclampsia includes all of the following EXCEPT:",
    options: [
        "Magnesium sulfate (MgSO₄)",
        "Antihypertensive medications",
        "Corticosteroids",
        "Delivery of the patient without stabilization"
    ],
    answer: "Delivery of the patient without stabilization",
    explanation: "**Explanation:**\n\n• The correct answer is **Delivery of the patient without stabilization**.\n\n• While delivery is the only definitive cure for preeclampsia, **maternal stabilization must always precede delivery** whenever possible. Rushing to delivery without first controlling severe hypertension and initiating seizure prophylaxis significantly increases the risk of catastrophic maternal complications, such as eclampsia, stroke, or hemorrhage.\n\n• Why the other options are incorrect (as they ARE essential parts of management):\n  • **Magnesium sulfate (MgSO₄)**: False. This is the first-line agent for the prevention and treatment of eclamptic seizures in patients with severe features.\n  • **Antihypertensive medications**: False. Acute treatment of severe-range blood pressure (systolic ≥160 mmHg or diastolic ≥110 mmHg) is mandatory to reduce the risk of maternal stroke. First-line agents include IV labetalol, IV hydralazine, or oral immediate-release nifedipine.\n  • **Corticosteroids**: False. If the pregnancy is preterm (typically <34 weeks, and sometimes up to 36+6 weeks depending on specific clinical scenarios), antenatal corticosteroids (e.g., betamethasone or dexamethasone) are administered to accelerate fetal lung maturation and reduce neonatal morbidity.\n\n• **🧠 Exam pearl**: *Severe Preeclampsia Management High-Yield Facts:*\n  *– **Stabilize First**: Always start **MgSO₄** for seizure prophylaxis and give **antihypertensives** for severe BP *before* proceeding to delivery.*\n  *– **Definitive Treatment**: **Delivery** is the ultimate cure, regardless of gestational age, once the mother is stabilized.*\n  *– **Corticosteroid Rule**: Administer corticosteroids for fetal lung maturity if preterm, but **do not delay an urgently indicated delivery** (e.g., for uncontrollable severe hypertension, eclampsia, pulmonary edema, or placental abruption) just to complete the 48-hour steroid course.*\n  *– **Postpartum Warning**: Preeclampsia can worsen or even present for the first time in the postpartum period (up to 6 weeks after delivery). Continue to monitor BP and symptoms closely.*\n\n• Therefore, **delivery of the patient without prior maternal stabilization is the exception and is contraindicated in the management of severe preeclampsia**.",
    image: ""
},

{
    question: "What is the first-line treatment for hypertension during pregnancy?",
    options: [
        "Methyldopa",
        "Hydralazine",
        "Beta-blockers",
        "ACE inhibitors"
    ],
    answer: "Methyldopa",
    explanation: "**Explanation:**\n\n• The correct answer is **Methyldopa**.\n\n• Methyldopa is a centrally acting α₂-adrenergic agonist that has historically been considered the classic first-line treatment for chronic hypertension in pregnancy due to its extensive, well-established long-term safety record for both the mother and the fetus.\n\n• *Clinical Nuance*: While methyldopa is the traditional \"textbook\" answer for board exams, modern clinical guidelines (such as ACOG) also strongly recommend **labetalol** and **extended-release nifedipine** as preferred first-line agents due to better efficacy, dosing convenience, and side-effect profiles. However, among the specific choices provided, methyldopa is the most appropriate and universally accepted safe oral agent for general maintenance management.\n\n• Why the other options are incorrect:\n  • **Hydralazine**: False. While safe in pregnancy, hydralazine is primarily used as an intravenous agent for the *acute* management of severe hypertensive emergencies (e.g., severe preeclampsia), not as a first-line oral maintenance therapy for chronic hypertension.\n  • **Beta-blockers**: False/Imprecise. While **labetalol** (a combined α/β-blocker) is a first-line agent, the broad class of \"beta-blockers\" is not uniformly recommended. For example, atenolol is generally avoided in pregnancy due to its association with fetal growth restriction. Because the option does not specify labetalol, methyldopa is the safer, more precise choice.\n  • **ACE inhibitors**: False. ACE inhibitors (e.g., lisinopril) and ARBs are strictly **contraindicated** in pregnancy due to severe fetotoxicity, including fetal renal agenesis, oligohydramnios, pulmonary hypoplasia, and skull hypoplasia.\n\n• **🧠 Exam pearl**: *Hypertension in Pregnancy Management:*\n  *– **Traditional Exam Answer**: **Methyldopa** (centrally acting α₂-agonist).*\n  *– **Modern First-Line Oral Agents**: **Labetalol**, **Nifedipine (extended-release)**, and Methyldopa.*\n  *– **Acute Severe Hypertension (BP ≥160/110 mmHg)**: **IV Labetalol**, **IV Hydralazine**, or **Oral immediate-release Nifedipine**.*\n  *– **Contraindicated**: **ACE inhibitors** and **ARBs** (cause fetal renal malformations and oligohydramnios).*\n  *– **Diuretics**: Generally avoided as first-line because they prevent the normal physiologic plasma volume expansion of pregnancy, though they may be continued in women with heart failure or specific renal conditions.*\n\n• Therefore, **methyldopa is the best answer among the choices provided for the first-line treatment of hypertension during pregnancy**.",
    image: ""
},

{
    question: "All of the following are true about polycystic ovary syndrome (PCOS) EXCEPT:",
    options: [
        "It may be associated with hirsutism.",
        "It increases the risk of endometrial cancer.",
        "It can cause insulin resistance.",
        "It is diagnosed by the FSH/LH ratio.",
        "It can cause irregular menstruation."
    ],
    answer: "It is diagnosed by the FSH/LH ratio.",
    explanation: "**Explanation:**\n\n• The correct answer is **It is diagnosed by the FSH/LH ratio.**\n\n• Polycystic ovary syndrome (PCOS) is diagnosed using the **Rotterdam criteria**. A diagnosis requires the presence of at least **2 out of 3** of the following features, after excluding other etiologies (e.g., congenital adrenal hyperplasia, androgen-secreting tumors, thyroid dysfunction):\n  1. **Oligo-ovulation or anovulation** (typically presenting as irregular or absent menstruation).\n  2. **Clinical or biochemical hyperandrogenism** (e.g., hirsutism, severe acne, or elevated serum testosterone).\n  3. **Polycystic ovarian morphology** on ultrasound (≥20 follicles per ovary or increased ovarian volume).\n\n• While an elevated LH/FSH ratio (often > 2:1 or 3:1) is a common biochemical finding in PCOS due to increased GnRH pulse frequency, it is **not** a required diagnostic criterion and is not sufficiently sensitive or specific to be used for diagnosis.\n\n• Why the other options are incorrect (as they ARE true statements about PCOS):\n  • **It may be associated with hirsutism**: True. Hyperandrogenism is a core feature of PCOS, leading to clinical signs like hirsutism (male-pattern hair growth), acne, and androgenic alopecia.\n  • **It increases the risk of endometrial cancer**: True. Chronic anovulation leads to prolonged, unopposed estrogen exposure without the protective, shedding effect of progesterone. This can result in endometrial hyperplasia and significantly increases the long-term risk of endometrial carcinoma.\n  • **It can cause insulin resistance**: True. Insulin resistance and compensatory hyperinsulinemia are central pathophysiological features of PCOS (present in up to 70% of patients), which further drive ovarian androgen production and increase the risk of type 2 diabetes and metabolic syndrome.\n  • **It can cause irregular menstruation**: True. Oligomenorrhea (cycles >35 days) or amenorrhea are hallmark presentations due to chronic anovulation.\n\n• **🧠 Exam pearl**: *PCOS High-Yield Facts:*\n  *– **Diagnosis**: **Rotterdam criteria** (2 out of 3: oligo/anovulation, hyperandrogenism, polycystic ovaries on US). **Do not** diagnose PCOS based on the LH/FSH ratio alone.*\n  *– **Metabolic Risks**: High risk of insulin resistance, metabolic syndrome, type 2 diabetes, and obstructive sleep apnea.*\n  *– **Cancer Risk**: Increased risk of **endometrial cancer** due to unopposed estrogen. (Note: Ovarian and breast cancer risks are not definitively increased by PCOS itself).*\n  *– **First-line Treatment**: \n    *  **For menstrual regulation/hyperandrogenism**: Combined oral contraceptive pills (OCPs).\n    *  **For insulin resistance/metabolic features**: Lifestyle modification (weight loss) and **Metformin**.\n    *  **For infertility**: Weight loss, **Letrozole** (first-line ovulation induction), or Clomiphene citrate.\n\n• Therefore, **diagnosing PCOS based on the FSH/LH ratio is the exception, as it is not a formal diagnostic criterion**.",
    image: ""
},

{
    question: "Which of the following conditions classically causes painless vaginal bleeding during pregnancy?",
    options: [
        "Abruptio placentae",
        "Placenta previa",
        "Placenta accreta",
        "Uterine rupture"
    ],
    answer: "Placenta previa",
    explanation: "**Explanation:**\n\n• The correct answer is **Placenta previa**.\n\n• **Placenta previa** occurs when the placenta implants over or very close to the internal cervical os. It classically presents with **painless, bright-red vaginal bleeding**, typically in the second half of pregnancy (second or third trimester). The bleeding often occurs without any provoking factor, though it may be triggered by labor, intercourse, or cervical changes.\n\n• Why the other options are incorrect:\n  • **Abruptio placentae**: False. Placental abruption (premature separation of the placenta) classically presents with **painful** vaginal bleeding (though bleeding can sometimes be concealed), uterine tenderness, and increased uterine tone/hypertonus.\n  • **Placenta accreta**: False. This refers to an abnormally adherent placenta (due to a defect in the decidua basalis). It typically presents as a failure of the placenta to separate after delivery, leading to severe, life-threatening **postpartum hemorrhage**, rather than classic antepartum painless bleeding.\n  • **Uterine rupture**: False. This is an obstetric emergency (often in women with a prior uterine scar) that presents with sudden, tearing **abdominal pain**, fetal distress (bradycardia), loss of fetal station, and maternal hemodynamic instability.\n\n• **🧠 Exam pearl**: *Antepartum Hemorrhage High-Yield Facts:*\n  *– **Painless vaginal bleeding** → Think **Placenta previa**.*\n  *– **Painful vaginal bleeding** → Think **Abruptio placentae**.*\n  *– **Golden Rule**: **NEVER perform a digital vaginal examination** in a pregnant patient with antepartum bleeding until placenta previa has been definitively excluded by ultrasound. A digital exam can puncture the placenta and cause catastrophic, fatal hemorrhage.*\n  *– **Diagnosis**: Transabdominal followed by transvaginal ultrasound (safely performed by an experienced operator) is the gold standard for diagnosing placenta previa.*\n  *– **Management**: Expectant management (pelvic rest, monitoring, corticosteroids if preterm) if stable. Cesarean delivery is required for complete placenta previa.*\n\n• Therefore, **placenta previa is the classic cause of painless vaginal bleeding during pregnancy**.",
    image: ""
},

{
    question: "All of the following can cause or predispose to a transverse lie EXCEPT:",
    options: [
        "Polyhydramnios",
        "Uterine fibroids",
        "Preeclampsia",
        "Prematurity",
        "Placenta previa"
    ],
    answer: "Preeclampsia",
    explanation: "**Explanation:**\n\n• The correct answer is **Preeclampsia**.\n\n• A **transverse lie** occurs when the fetus's long axis is perpendicular to the mother's long axis (lying horizontally across the uterus). It is strongly associated with conditions that increase fetal mobility, distort the uterine cavity, or physically prevent the presenting part from engaging in the maternal pelvis.\n\n• **Preeclampsia** is a hypertensive disorder of pregnancy characterized by maternal endothelial dysfunction and vasospasm. While it can lead to complications like fetal growth restriction (FGR) or necessitate indicated preterm delivery, it does not alter the physical space or mechanics of the uterus, and is therefore **not** a recognized direct risk factor for abnormal fetal lie or malpresentation.\n\n• Why the other options are incorrect (as they DO predispose to transverse lie):\n  • **Polyhydramnios**: False. Excess amniotic fluid creates a larger, more spacious uterine environment, allowing for increased and excessive fetal mobility. This prevents the fetus from settling into a stable longitudinal lie.\n  • **Uterine fibroids**: False. Large or strategically located fibroids (especially those in the lower uterine segment) can physically distort the uterine cavity and block the pelvic inlet, preventing normal fetal engagement and forcing a transverse or oblique lie.\n  • **Prematurity**: False. Before term (especially before 32–34 weeks), the fetus is relatively small compared to the volume of amniotic fluid, making abnormal lies (including transverse and breech) much more common. The fetus typically settles into a cephalic longitudinal lie as it grows and space becomes more restricted near term.\n  • **Placenta previa**: False. When the placenta implants over or near the internal cervical os, it physically occupies the lower uterine segment. This blocks the pelvic inlet and prevents the fetal head from engaging, frequently resulting in a transverse, oblique, or breech presentation.\n\n• **🧠 Exam pearl**: *Transverse Lie & Malpresentation High-Yield Facts:*\n  *– **Definition**: The fetal spine is perpendicular to the maternal spine. The presenting part is usually the shoulder, and the fetal head is palpable in one of the maternal flanks.*\n  *– **Major Risk Factors**: **Prematurity**, **Polyhydramnios**, **Placenta previa**, **Uterine abnormalities** (fibroids, bicornuate/septate uterus), **Pelvic masses/contractions**, and **Grand multiparity** (lax abdominal and uterine muscles fail to maintain the fetus in a longitudinal axis).*\n  *– **Clinical Presentation**: The uterus may appear wider than expected for gestational age. The fetal head is not palpable in the pelvis or the fundus.*\n  *– **Management**: A true transverse lie at term cannot be delivered vaginally and is an absolute indication for **Cesarean delivery**. Attempting vaginal delivery or allowing labor to progress can lead to catastrophic complications, such as umbilical cord prolapse or a neglected shoulder presentation leading to uterine rupture.*\n\n• Therefore, **preeclampsia is the exception, as it does not directly cause or predispose to a transverse lie**.",
    image: ""
},

{
    question: "Which of the following is NOT an absolute indication for cesarean section (CS)?",
    options: [
        "Placenta previa",
        "Oligohydramnios",
        "Umbilical cord prolapse",
        "Placenta accreta",
        "Transverse lie"
    ],
    answer: "Oligohydramnios",
    explanation: "**Explanation:**\n\n• The correct answer is **Oligohydramnios**.\n\n• **Oligohydramnios** (low amniotic fluid volume) alone is not an absolute indication for cesarean delivery. While severe oligohydramnios may be an indication for *delivery* (i.e., terminating the pregnancy), the route of delivery depends on multiple factors including gestational age, fetal status (e.g., reassuring fetal heart rate tracing), cervical favorability, and other obstetric variables. If there are no other contraindications, induction of labor and vaginal delivery are often appropriate and safe.\n\n• Why the other options are incorrect (as they ARE absolute or near-absolute indications for CS):\n  • **Placenta previa**: False. A complete or major placenta previa (where the placenta covers the internal cervical os) is an absolute contraindication to vaginal delivery due to the risk of catastrophic, life-threatening hemorrhage. Cesarean section is required.\n  • **Umbilical cord prolapse**: False. This is an obstetric emergency. If the cervix is not fully dilated and vaginal birth is not imminent, an emergency cesarean section is required to prevent fetal asphyxia and death due to cord compression.\n  • **Placenta accreta**: False. The placenta accreta spectrum (abnormally adherent or invasive placenta) requires a planned, highly coordinated cesarean delivery, often followed immediately by a cesarean hysterectomy, in an appropriately equipped center with massive transfusion capabilities.\n  • **Transverse lie**: False. A persistent transverse lie at term cannot be delivered vaginally. Attempting labor would lead to cord prolapse or uterine rupture. Cesarean delivery is absolutely indicated.\n\n• **🧠 Exam pearl**: *Cesarean Section Indications High-Yield Facts:*\n  *– **Golden Rule**: An indication for *delivery* is not necessarily an indication for *cesarean delivery*. Always distinguish between the need to end the pregnancy and the required route of delivery.*\n  *– **Vaginal Delivery Possible**: Oligohydramnios, fetal growth restriction (with reassuring status), mild preeclampsia, well-controlled gestational diabetes.*\n  *– **Absolute Indications for CS**: Complete **placenta previa**, **active genital herpes** infection (HSV lesions), **prior classical (vertical) uterine incision**, **persistent transverse lie**, and **vasa previa**.*\n  *– **Emergency Indications for CS**: **Umbilical cord prolapse**, **placental abruption** with fetal distress or maternal instability, **uterine rupture**, and **prolonged fetal bradycardia**.*\n\n• Therefore, **oligohydramnios is the exception, as it may necessitate delivery but does not strictly mandate a cesarean section**.",
    image: ""
},

{
    question: "Which of the following can cause postpartum hemorrhage (PPH) 10 days after delivery?",
    options: [
        "Uterine atony",
        "Retained placental tissue",
        "Uterine inversion",
        "Genital tract trauma"
    ],
    answer: "Retained placental tissue",
    explanation: "**Explanation:**\n\n• The correct answer is **Retained placental tissue**.\n\n• Postpartum hemorrhage (PPH) is classified based on its timing:\n  • **Primary (early) PPH**: Occurs within the first 24 hours after delivery.\n  • **Secondary (late or delayed) PPH**: Occurs from 24 hours up to 12 weeks postpartum (most commonly defined as occurring between 24 hours and 6 weeks).\n\n• Bleeding that occurs 10 days after delivery is classified as secondary PPH. The most common causes of secondary PPH are **retained products of conception (RPOC)** and **postpartum endometritis** (infection). Retained placental tissue prevents the uterus from contracting properly and interferes with normal uterine involution, leading to delayed, persistent, or sudden heavy bleeding.\n\n• Why the other options are incorrect:\n  • **Uterine atony**: False. This is the single most common cause of *primary* PPH, typically presenting immediately or within the first few hours after delivery. It is characterized by a soft, \"boggy\" uterus that fails to contract.\n  • **Uterine inversion**: False. This is a rare but life-threatening obstetric emergency that occurs *immediately* after delivery (usually during the third stage of labor when traction is applied to the umbilical cord before placental separation). It presents with severe primary hemorrhage and shock.\n  • **Genital tract trauma**: False. Lacerations of the cervix, vagina, or perineum, as well as hematomas, are important causes of *primary* PPH. They should be suspected if a patient has persistent bright red bleeding immediately after delivery despite a firm, well-contracted uterus.\n\n• **🧠 Exam pearl**: *Postpartum Hemorrhage (PPH) High-Yield Facts:*\n  *– **Primary PPH (within 24 hours)**: Think the **4 Ts**:\n    *  **Tone** (Uterine atony - most common, ~70%)\n    *  **Trauma** (Lacerations, hematomas, uterine rupture, uterine inversion)\n    *  **Tissue** (Retained placenta - usually presents within hours)\n    *  **Thrombin** (Coagulopathies, e.g., DIC, von Willebrand disease)\n  *– **Secondary PPH (24 hours to 12 weeks)**: Think **Retained products of conception (RPOC)** and **Endometritis** (infection/subinvolution).\n  *– **Clinical Pearl**: If a patient presents with delayed postpartum bleeding, a pelvic ultrasound is the best initial imaging test to evaluate for retained placental tissue. Management may include uterotonics, antibiotics (if infection is suspected), and potentially surgical evacuation (suction curettage) if medical management fails or bleeding is severe.*\n\n• Therefore, **retained placental tissue is the classic cause of secondary (delayed) postpartum hemorrhage occurring days to weeks after delivery**.",
    image: ""
},

{
    question: "Hysterosalpingography (HSG) is used to diagnose which of the following?",
    options: [
        "Uterine fibroids",
        "Vaginal bleeding",
        "Hydrosalpinx",
        "Endometriosis",
        "Ectopic pregnancy"
    ],
    answer: "Hydrosalpinx",
    explanation: "**Explanation:**\n\n• The correct answer is **Hydrosalpinx**.\n\n• **Hysterosalpingography (HSG)** is a specialized fluoroscopic X-ray procedure in which radiopaque contrast dye is injected through the cervix into the uterine cavity and fallopian tubes. It is primarily used in the investigation of female infertility to assess:\n  • **Tubal patency**: Whether the fallopian tubes are open or blocked.\n  • **Uterine cavity architecture**: Identifying congenital Müllerian anomalies (e.g., septate or bicornuate uterus), intrauterine adhesions (synechiae), or filling defects (e.g., submucosal fibroids or polyps).\n\n• A **hydrosalpinx** occurs when the distal (fimbrial) end of the fallopian tube becomes occluded and the tube fills with fluid. On an HSG, this classically appears as a dilated, tortuous tube with a complete lack of contrast spill into the peritoneal cavity.\n\n• Why the other options are incorrect:\n  • **Uterine fibroids**: False. While HSG can show a filling defect if a fibroid is submucosal and projecting into the cavity, **pelvic ultrasound** is the first-line imaging modality for evaluating uterine fibroids. Hysteroscopy or pelvic MRI may be used for further characterization.\n  • **Vaginal bleeding**: False. HSG is not an investigation for abnormal uterine bleeding. Workup typically involves pelvic ultrasound, endometrial biopsy, and/or hysteroscopy.\n  • **Endometriosis**: False. Endometriosis is diagnosed based on clinical assessment, imaging (ultrasound/MRI), and definitively by **laparoscopy** with histologic confirmation. HSG cannot visualize endometriotic implants or adhesions outside the uterine cavity.\n  • **Ectopic pregnancy**: False. Ectopic pregnancy is diagnosed using **transvaginal ultrasound** and serial quantitative **β-hCG** measurements. Furthermore, HSG is absolutely **contraindicated** if the patient is pregnant or suspected to be pregnant.\n\n• **🧠 Exam pearl**: *Hysterosalpingography (HSG) High-Yield Facts:*\n  *– **Primary Indication**: Infertility workup to evaluate **tubal patency** and **uterine cavity contour**.*\n  *– **Interpretation**: **Free spill** of contrast into the peritoneal cavity indicates patent tubes. **No spill** indicates tubal obstruction. A **dilated tube with distal obstruction** suggests a hydrosalpinx.*\n  *– **Contraindications**: Active pelvic inflammatory disease (PID) or cervicitis, known pregnancy, and heavy undiagnosed vaginal bleeding.*\n  *– **Therapeutic Effect**: Interestingly, the flushing action of the contrast medium (especially oil-based contrast) during HSG can sometimes increase short-term pregnancy rates by dislodging minor mucus plugs or debris from the tubes.*\n\n• Therefore, **hydrosalpinx is the correct answer, as it is a classic tubal pathology that can be directly visualized and diagnosed using HSG**.",
    image: ""
},

{
    question: "The classic triad of dysmenorrhea, dyspareunia, and dyschezia is associated with which condition?",
    options: [
        "Adenomyosis",
        "Endometriosis",
        "Ovarian cyst",
        "Uterine fibroid",
        "Bacterial vaginosis"
    ],
    answer: "Endometriosis",
    explanation: "**Explanation:**\n\n• The correct answer is **Endometriosis**.\n\n• Endometriosis is defined as the presence of endometrial-like glands and stroma outside the uterine cavity. It commonly affects the ovaries, uterosacral ligaments, pelvic peritoneum, and rectovaginal region. Because these ectopic implants respond to hormonal fluctuations during the menstrual cycle, they bleed and cause localized inflammation, scarring, and adhesion formation.\n\n• The classic triad of symptoms associated with endometriosis includes:\n  • **Dysmenorrhea**: Severe, cramping pelvic pain during menstruation, which often precedes the period and worsens over time.\n  • **Dyspareunia**: Pain during sexual intercourse, particularly **deep dyspareunia**, due to implants or adhesions in the cul-de-sac (pouch of Douglas) or uterosacral ligaments.\n  • **Dyschezia**: Painful defecation, particularly during menstruation, strongly suggesting involvement of the rectovaginal septum or bowel.\n\n• Why the other options are incorrect:\n  • **Adenomyosis**: False. Adenomyosis involves endometrial tissue growing *into* the myometrium (uterine muscle wall). It classically presents with heavy menstrual bleeding (menorrhagia), severe dysmenorrhea, and a globally enlarged, \"boggy,\" and tender uterus. While it shares dysmenorrhea with endometriosis, it does not classically cause the full triad of dyschezia and deep dyspareunia.\n  • **Ovarian cyst**: False. Simple ovarian cysts are often asymptomatic. If they become large or rupture, they can cause acute or chronic pelvic pain and pressure, but they do not cause the classic cyclic triad of endometriosis. (Note: An \"endometrioma\" is a specific type of ovarian cyst caused by endometriosis, but \"ovarian cyst\" as a general term is incorrect here).\n  • **Uterine fibroid**: False. Fibroids (leiomyomas) are benign smooth muscle tumors. They typically present with heavy, prolonged menstrual bleeding (menorrhagia), pelvic pressure, urinary frequency (due to mass effect), and sometimes infertility or recurrent pregnancy loss. They are generally not associated with severe dyspareunia or dyschezia unless they are located in specific areas causing mass effect.\n  • **Bacterial vaginosis**: False. BV is a vaginal infection caused by an imbalance in normal vaginal flora (loss of lactobacilli, overgrowth of anaerobes like *Gardnerella vaginalis*). It typically presents with a thin, grayish-white vaginal discharge and a characteristic \"fishy\" odor. It does not cause severe cyclic pelvic pain or dyschezia.\n\n• **🧠 Exam pearl**: *Endometriosis High-Yield Facts:*\n  *– **Classic Triad**: **Dysmenorrhea** + **deep dyspareunia** + **dyschezia**. A highly suggestive clue is cyclic dyschezia (painful defecation that strictly worsens during menstruation).*\n  *– **Pathophysiology**: Endometrial glands and stroma outside the uterus → cyclic bleeding → inflammation → fibrosis and adhesion formation.*\n  *– **Common Sites**: Ovaries (most common, forms \"chocolate cysts\" or endometriomas), pelvic peritoneum, uterosacral ligaments, cul-de-sac, and rectovaginal septum.*\n  *– **Diagnosis**: Definitive diagnosis requires **laparoscopy** with histologic confirmation. Transvaginal ultrasound is used to detect endometriomas (ground-glass appearance) or deep infiltrating disease, but often misses superficial peritoneal implants.*\n  *– **Treatment**: Medical management includes NSAIDs, combined oral contraceptives (COCs), progestins (e.g., dienogest, medroxyprogesterone acetate), or GnRH agonists/antagonists. Surgical management involves laparoscopic excision or ablation of lesions.*\n\n• Therefore, **endometriosis is the condition classically characterized by the triad of dysmenorrhea, dyspareunia, and dyschezia**.",
    image: ""
},

{
    question: "All of the following are sexually transmitted infections (STIs) EXCEPT:",
    options: [
        "HIV",
        "HPV",
        "Gonorrhea",
        "Candida",
        "Syphilis"
    ],
    answer: "Candida",
    explanation: "**Explanation:**\n\n• The correct answer is **Candida**.\n\n• **Candida** species (most commonly *Candida albicans*) are part of the normal vaginal flora in many women. Vulvovaginal candidiasis (yeast infection) typically occurs due to an overgrowth of this endogenous fungus when the local microenvironment is altered (e.g., after broad-spectrum antibiotic use, during pregnancy, with uncontrolled diabetes, or immunosuppression). While it can occasionally be passed during sexual intercourse, it is **not** classified as a classic sexually transmitted infection (STI) because sexual transmission is not the primary mode of acquisition, and routine treatment of sexual partners is not recommended.\n\n• Why the other options are incorrect (as they ARE true STIs):\n  • **HIV (Human Immunodeficiency Virus)**: False. HIV is a viral infection primarily transmitted through sexual contact, blood exposure, and vertically from mother to child.\n  • **HPV (Human Papillomavirus)**: False. HPV is the most common viral STI, transmitted through intimate skin-to-skin contact. Certain high-risk strains cause cervical and other anogenital cancers, while low-risk strains cause genital warts (condylomata acuminata).\n  • **Gonorrhea**: False. This is a classic bacterial STI caused by *Neisseria gonorrhoeae*, typically presenting with purulent discharge, dysuria, or pelvic inflammatory disease (PID).\n  • **Syphilis**: False. This is a bacterial STI caused by the spirochete *Treponema pallidum*, characterized by distinct clinical stages (primary painless chancre, secondary maculopapular rash including palms/soles, latent, and tertiary complications).\n\n• **🧠 Exam pearl**: *Vaginitis & STI High-Yield Facts:*\n  *– **Candida (Yeast Infection)**: Thick, white, \"cottage cheese\" discharge; intense pruritus; normal vaginal pH (4.0–4.5); pseudohyphae on KOH prep. **Not an STI**.*\n  *– **Bacterial Vaginosis (BV)**: Thin, gray-white discharge; \"fishy\" odor; elevated pH (>4.5); clue cells on wet mount. Caused by dysbiosis (loss of lactobacilli, overgrowth of *Gardnerella*). **Not an STI**.*\n  *– **Trichomonas vaginalis**: Frothy, yellow-green discharge; strawberry cervix; elevated pH; motile flagellated protozoa on wet mount. **Is an STI** (requires partner treatment!).*\n  *– **Classic STIs**: Chlamydia, Gonorrhea, Syphilis, HIV, HPV, HSV, Trichomonas.*\n\n• Therefore, **Candida is the exception, as it represents an overgrowth of endogenous flora rather than a classic sexually transmitted infection**.",
    image: ""
},

{
    question: "What is the most common cause of postmenopausal vaginal bleeding?",
    options: [
        "Endometrial cancer",
        "Vulvar cancer",
        "Uterine (endometrial) polyps",
        "Atrophic vaginitis"
    ],
    answer: "Atrophic vaginitis",
    explanation: "**Explanation:**\n\n• The correct answer is **Atrophic vaginitis** (also known as genitourinary syndrome of menopause).\n\n• After menopause, the significant decline in circulating estrogen levels leads to the thinning, drying, and increased fragility of the vaginal and endometrial tissues. This generalized genital tract atrophy is the single most common cause of postmenopausal bleeding, accounting for the majority of cases.\n\n• Why the other options are incorrect:\n  • **Endometrial cancer**: False. While endometrial cancer is the most *important* and dangerous cause of postmenopausal bleeding (and the primary diagnosis that must be ruled out), it is not the most *common* overall cause. It accounts for approximately 10% of cases of postmenopausal bleeding.\n  • **Vulvar cancer**: False. Vulvar cancer is relatively rare and typically presents with vulvar pruritus, a visible lesion, or pain, rather than isolated vaginal bleeding.\n  • **Uterine (endometrial) polyps**: False. Endometrial or cervical polyps are benign overgrowths that can cause postmenopausal bleeding, but they are less common than generalized genital tract atrophy.\n\n• **🧠 Exam pearl**: *Postmenopausal Bleeding (PMB) High-Yield Facts:*\n  *– **Most Common Cause**: **Genital tract atrophy** (atrophic vaginitis/endometrial atrophy).*\n  *– **Most Dangerous Cause**: **Endometrial cancer** (must be excluded in EVERY patient with PMB).*\n  *– **Other Causes**: Hormone replacement therapy (HRT), endometrial/cervical polyps, cervical cancer, and bleeding from the urinary or gastrointestinal tract.*\n  *– **Clinical Rule**: **ANY** episode of postmenopausal bleeding requires prompt medical evaluation (typically starting with a transvaginal ultrasound to measure endometrial thickness, followed by an endometrial biopsy if the lining is thickened >4 mm or if bleeding persists) to definitively exclude endometrial malignancy, even when atrophy seems like the most likely clinical diagnosis.*\n\n• Therefore, **atrophic vaginitis (genital atrophy) is the most common cause of postmenopausal vaginal bleeding**.",
    image: ""
},

{
    question: "Which of the following medications increases the risk of endometrial cancer with long-term use?",
    options: [
        "Clomiphene",
        "Tamoxifen",
        "Combined oral contraceptive pills",
        "Progesterone"
    ],
    answer: "Tamoxifen",
    explanation: "**Explanation:**\n\n• The correct answer is **Tamoxifen**.\n\n• **Tamoxifen** is a selective estrogen receptor modulator (SERM) widely used in the treatment and prevention of estrogen receptor-positive (ER+) breast cancer. Its unique mechanism of action involves acting as a competitive estrogen antagonist in some tissues while acting as a partial estrogen agonist in others.\n\n• In breast tissue, tamoxifen blocks estrogen receptors, inhibiting tumor growth. However, in the **endometrium**, it exerts a weak **estrogenic (agonist) effect**. This unopposed estrogen-like stimulation promotes endometrial proliferation, significantly increasing the risk of endometrial hyperplasia, endometrial polyps, and **endometrial cancer** with long-term use.\n\n• Why the other options are incorrect:\n  • **Clomiphene**: False. Clomiphene is another SERM primarily used for ovulation induction in infertility. While it has some anti-estrogenic effects on the hypothalamus and pituitary, it is not classically associated with an increased long-term risk of endometrial cancer.\n  • **Combined oral contraceptive pills (COCs)**: False. COCs contain both estrogen and progestin. The progestin component counteracts estrogen-induced endometrial proliferation. Long-term use of COCs actually **significantly reduces** the risk of endometrial cancer, and this protective effect persists for years after discontinuation.\n  • **Progesterone**: False. Progesterone (and synthetic progestins) opposes the proliferative effects of estrogen on the endometrium, inducing secretory changes and shedding. It is used therapeutically to **protect** the endometrium (e.g., in hormone replacement therapy) and to **treat** early-stage endometrial hyperplasia or cancer.\n\n• **🧠 Exam pearl**: *Selective Estrogen Receptor Modulators (SERMs) High-Yield Facts:*\n  *– **Tamoxifen**: Antagonist in breast; **Agonist in endometrium** (increases risk of endometrial cancer and thromboembolism) and bone (prevents osteoporosis).*\n  *– **Raloxifene**: Antagonist in breast and **endometrium** (no increased risk of endometrial cancer); Agonist in bone (used for osteoporosis).*\n  *– **Clinical Rule**: Any postmenopausal woman taking tamoxifen who presents with vaginal bleeding must be evaluated promptly (e.g., transvaginal ultrasound, endometrial biopsy) to rule out endometrial cancer.*\n\n• Therefore, **tamoxifen is the medication that increases the risk of endometrial cancer due to its partial estrogen agonist effects on the uterine lining**.",
    image: ""
},

{
    question: "Which is the most abundant electrolyte in pancreatic juice?",
    options: [
        "Sodium",
        "Potassium",
        "Phosphorus",
        "Bicarbonate"
    ],
    answer: "Bicarbonate",
    explanation: "**Explanation:**\n\n• The correct answer is **Bicarbonate**.\n\n• Pancreatic juice is an alkaline fluid consisting of water, electrolytes, and digestive enzymes. The primary electrolytes are sodium, potassium, chloride, and bicarbonate. While sodium is present in high concentrations (roughly equal to plasma), **bicarbonate** is the most functionally significant and characteristic anion, particularly during stimulated pancreatic secretion.\n\n• Bicarbonate is secreted primarily by the **centroacinar and intercalated duct cells** of the pancreas. Its main physiological role is to **neutralize the highly acidic gastric chyme** as it empties from the stomach into the duodenum. This raises the intraluminal pH to an optimal level (around 7.0–8.0), which is absolutely necessary for the activation and proper functioning of pancreatic digestive enzymes (such as pancreatic lipase and amylase) and to protect the duodenal mucosa from acid injury.\n\n• Why the other options are incorrect:\n  • **Sodium**: False. Sodium is the most abundant *cation* in pancreatic juice, and its concentration remains relatively constant and similar to plasma (~140 mEq/L) regardless of the secretion flow rate. However, in the context of board exams, bicarbonate is the hallmark electrolyte that defines the unique alkaline nature and primary neutralizing function of pancreatic juice.\n  • **Potassium**: False. Potassium is present in pancreatic juice, but its concentration is low and roughly equal to that of plasma (~4–5 mEq/L).\n  • **Phosphorus**: False. Phosphorus is not a major or characteristic electrolyte component of pancreatic exocrine secretions.\n\n• **🧠 Exam pearl**: *Pancreatic Secretion High-Yield Facts:*\n  *– **Two Main Components**: \n    *  **Aqueous/Bicarbonate-rich component**: Secreted by **ductal cells**, stimulated primarily by **Secretin** (released from S cells in the duodenum in response to low pH/acid).*\n    *  **Enzyme-rich component**: Secreted by **acinar cells**, stimulated primarily by **Cholecystokinin (CCK)** (released from I cells in response to fatty acids and amino acids).*\n  *– **Flow Rate Dependency**: The concentration of bicarbonate and chloride in pancreatic juice varies inversely with the flow rate. \n    *  **High flow rate** (e.g., after a meal): High **bicarbonate**, low chloride.\n    *  **Low flow rate** (basal state): Low bicarbonate, high **chloride**.\n  *– **Mechanism**: Ductal cells use a Cl⁻/HCO₃⁻ exchanger on the apical membrane. As flow increases, there is less time for the reabsorption of bicarbonate and secretion of chloride in the downstream ducts, resulting in a bicarbonate-rich fluid.*\n\n• Therefore, **bicarbonate is the most functionally important and characteristic electrolyte in pancreatic juice, essential for neutralizing gastric acid**.",
    image: ""
},

{
    question: "The gastroduodenal artery is a branch of which of the following?",
    options: [
        "Celiac trunk",
        "Abdominal aorta",
        "Left gastric artery",
        "Common hepatic artery",
        "Superior mesenteric artery"
    ],
    answer: "Common hepatic artery",
    explanation: "**Explanation:**\n\n• The correct answer is **Common hepatic artery**.\n\n• The **gastroduodenal artery** is a direct branch of the **common hepatic artery**, which itself is one of the three main branches of the celiac trunk. After giving off the gastroduodenal artery, the common hepatic artery continues as the proper hepatic artery, which ascends to supply the liver.\n\n• The gastroduodenal artery descends posterior to the first part of the duodenum and subsequently bifurcates into the **right gastroepiploic (gastro-omental) artery** and the **superior pancreaticoduodenal arteries** (anterior and posterior).\n\n• Why the other options are incorrect:\n  • **Celiac trunk**: False. The celiac trunk gives rise to three main branches: the left gastric artery, the splenic artery, and the common hepatic artery. It does not directly give rise to the gastroduodenal artery.\n  • **Abdominal aorta**: False. The abdominal aorta gives rise to the celiac trunk, superior mesenteric artery, and inferior mesenteric artery (among others), but not directly to the gastroduodenal artery.\n  • **Left gastric artery**: False. The left gastric artery is a direct branch of the celiac trunk and supplies the lesser curvature of the stomach and the lower esophagus.\n  • **Superior mesenteric artery (SMA)**: False. The SMA supplies the midgut (from the distal duodenum to the proximal two-thirds of the transverse colon). It gives rise to the *inferior* pancreaticoduodenal artery, which anastomoses with the superior pancreaticoduodenal artery (from the gastroduodenal artery) to supply the head of the pancreas and the duodenum.\n\n• **🧠 Exam pearl**: *Splanchnic Circulation & Duodenal Ulcers High-Yield Facts:*\n  *– **Celiac Trunk Branches**: Left gastric, Splenic, Common hepatic.*\n  *– **Common Hepatic Artery Branches**: Proper hepatic and **Gastroduodenal**.*\n  *– **Gastroduodenal Artery Branches**: Right gastroepiploic and Superior pancreaticoduodenal.*\n  *– **Clinical Association**: The gastroduodenal artery lies directly **posterior to the first part of the duodenum** (the duodenal bulb). A penetrating **posterior duodenal ulcer** can erode into this artery, causing massive, life-threatening upper gastrointestinal hemorrhage. (In contrast, an *anterior* duodenal ulcer is more likely to perforate into the peritoneal cavity, causing pneumoperitoneum and peritonitis).*\n\n• Therefore, **the common hepatic artery is the direct origin of the gastroduodenal artery**.",
    image: "images/gastrodoudenal.png"
},

{
    question: "All of the following are prerequisites for vacuum-assisted vaginal delivery EXCEPT:",
    options: [
        "Patient consent",
        "Empty bladder",
        "Full cervical dilatation",
        "Known fetal head position",
        "Fetal head at station −1"
    ],
    answer: "Fetal head at station −1",
    explanation: "**Explanation:**\n\n• The correct answer is **Fetal head at station −1**.\n\n• Vacuum-assisted delivery is a type of operative vaginal delivery used to expedite birth in the second stage of labor. To ensure maternal and fetal safety, strict prerequisites must be met before applying the vacuum cup.\n\n• A critical requirement is that the **fetal head must be engaged** in the maternal pelvis. Engagement is clinically defined as the widest diameter of the presenting part having passed through the pelvic inlet, which corresponds to the leading edge of the fetal skull being at the level of the ischial spines (**station 0**) or lower (e.g., +1, +2, +3). \n\n• A fetal head at **station −1** means the presenting part is still 1 cm *above* the ischial spines and is therefore **unengaged**. Attempting an operative vaginal delivery on an unengaged head is absolutely contraindicated due to the high risk of severe complications, including cephalopelvic disproportion (CPD), failure of the procedure, and severe fetal or maternal trauma.\n\n• Why the other options are incorrect (as they ARE true prerequisites):\n  • **Patient consent**: False. Informed consent must be obtained whenever possible, explaining the risks, benefits, and alternatives to the procedure.\n  • **Empty bladder**: False. The maternal bladder must be emptied (usually via catheterization) to reduce the risk of bladder injury, create more space in the pelvis, and facilitate the descent of the fetal head.\n  • **Full cervical dilatation**: False. The cervix must be completely dilated (10 cm) to allow the fetal head to pass through without causing severe cervical lacerations.\n  • **Known fetal head position**: False. The exact position and attitude of the fetal head must be known to correctly place the vacuum cup over the flexion point (typically 3 cm anterior to the posterior fontanelle). Incorrect placement increases the risk of fetal scalp trauma and procedure failure.\n\n• **🧠 Exam pearl**: *Operative Vaginal Delivery (Vacuum/Forceps) High-Yield Facts:*\n  *– **Mandatory Prerequisites**: **Fully dilated cervix** (10 cm), **ruptured membranes**, **engaged fetal head** (station 0 or lower), **known fetal head position**, empty maternal bladder, adequate anesthesia/analgesia, and no suspected cephalopelvic disproportion (CPD).*\n  *– **Absolute Contraindications for Vacuum**: **Unengaged fetal head** (e.g., station -1 or higher), suspected fetal bleeding disorders (e.g., hemophilia, alloimmune thrombocytopenia), and **preterm gestation < 34 weeks** (due to the high risk of intraventricular hemorrhage and scalp trauma in premature infants).*\n  *– **Maternal/Fetal Risks**: Maternal risks include perineal/vaginal lacerations and postpartum hemorrhage. Fetal risks include cephalohematoma, subgaleal hemorrhage (a life-threatening emergency), intracranial hemorrhage, and facial nerve palsy (more common with forceps).*\n\n• Therefore, **a fetal head at station −1 is the exception, as an engaged head (station 0 or lower) is an absolute prerequisite for vacuum-assisted delivery**.",
    image: ""
},

{
    question: "What is the most common cause of polyhydramnios?",
    options: [
        "Maternal diabetes mellitus",
        "Idiopathic",
        "Fetal gastrointestinal obstruction",
        "Fetal chromosomal abnormalities"
    ],
    answer: "Idiopathic",
    explanation: "**Explanation:**\n\n• The correct answer is **Idiopathic**.\n\n• Polyhydramnios is defined as an excessive accumulation of amniotic fluid, typically diagnosed by ultrasound when the amniotic fluid index (AFI) is ≥ 24 cm or the maximum vertical pocket (MVP) is ≥ 8 cm. \n\n• In approximately 50–60% of cases, a thorough evaluation reveals no underlying maternal, fetal, or placental cause. Therefore, **idiopathic polyhydramnios** is the single most common category. These cases are typically mild and carry a favorable prognosis.\n\n• Why the other options are incorrect:\n  • **Maternal diabetes mellitus**: False. Poorly controlled maternal diabetes is the most common *identifiable pathological* cause. Maternal hyperglycemia leads to fetal hyperglycemia, which causes fetal osmotic diuresis (polyuria) and subsequent polyhydramnios. However, it is still less common overall than idiopathic cases.\n  • **Fetal gastrointestinal obstruction**: False. Anomalies such as esophageal atresia, duodenal atresia, or tracheoesophageal fistula prevent the fetus from swallowing and absorbing amniotic fluid, leading to fluid accumulation. These are important but less frequent causes.\n  • **Fetal chromosomal abnormalities**: False. Aneuploidies (e.g., Trisomy 18, Trisomy 13) and other genetic syndromes can be associated with polyhydramnios due to impaired fetal swallowing, neurological deficits, or associated structural anomalies, but they account for a small minority of cases.\n\n• **🧠 Exam pearl**: *Amniotic Fluid & Polyhydramnios High-Yield Facts:*\n  *– **Fluid Dynamics**: Amniotic fluid volume in the second and third trimesters is primarily maintained by **fetal urination** (production) and **fetal swallowing** (clearance).*\n  *– **Polyhydramnios Causes**:\n    *  **Idiopathic**: Most common overall (~50–60%).\n    *  **Maternal**: **Diabetes mellitus** (most common pathological cause).\n    *  **Fetal**: **GI obstructions** (e.g., esophageal/duodenal atresia), neurological disorders impairing swallowing, fetal anemia/hydrops, and twin-twin transfusion syndrome (recipient twin).*\n  *– **Oligohydramnios Causes**: Placental insufficiency, premature rupture of membranes (PROM), fetal renal anomalies (e.g., bilateral renal agenesis, posterior urethral valves), and post-term pregnancy.*\n  *– **Clinical Pearl**: When polyhydramnios is diagnosed, the workup should include a detailed fetal anatomy ultrasound (looking for GI/structural anomalies), maternal glucose testing (to rule out gestational diabetes), and potentially fetal karyotype/microarray if structural anomalies are present.*\n\n• Therefore, **idiopathic etiology is the most common cause of polyhydramnios, accounting for the majority of cases**.",
    image: ""
},

{
    question: "All of the following statements about medications during pregnancy are true EXCEPT:",
    options: [
        "ACE inhibitors are contraindicated during pregnancy.",
        "Methotrexate is safe during pregnancy.",
        "Metformin can be used during pregnancy.",
        "Warfarin is generally contraindicated during pregnancy."
    ],
    answer: "Methotrexate is safe during pregnancy.",
    explanation: "**Explanation:**\n\n• The correct answer is **Methotrexate is safe during pregnancy.**\n\n• **Methotrexate** is a folic acid antagonist that inhibits DNA synthesis and cellular reproduction. It is a potent **teratogen** and an abortifacient. Exposure during pregnancy can cause severe fetal malformations (methotrexate embryopathy, including skeletal and craniofacial anomalies), neural tube defects, pregnancy loss, and impaired fetal development. It is strictly **contraindicated** during pregnancy and in women planning to conceive (patients are advised to use reliable contraception and wait at least 1–3 months after stopping the drug before attempting conception).\n\n• Why the other options are incorrect (as they ARE true statements):\n  • **ACE inhibitors are contraindicated during pregnancy**: True. ACE inhibitors (and ARBs) are teratogenic, particularly in the second and third trimesters. They can cause fetal renal dysgenesis, oligohydramnios, pulmonary hypoplasia, limb contractures, and skull hypoplasia (due to fetal renin-angiotensin system blockade).\n  • **Metformin can be used during pregnancy**: True. While insulin is traditionally the preferred and first-line pharmacological treatment for gestational and pregestational diabetes, metformin is increasingly used in selected circumstances (e.g., for PCOS patients, or when insulin is not feasible/acceptable). It is not absolutely contraindicated.\n  • **Warfarin is generally contraindicated during pregnancy**: True. Warfarin crosses the placenta and is a known teratogen, causing **fetal warfarin syndrome** (bone stippling, nasal hypoplasia) especially in the first trimester, as well as fetal hemorrhage and pregnancy loss later in gestation. It is generally avoided, with low-molecular-weight heparin (LMWH) being the preferred anticoagulant. (Note: There are rare, highly specialized exceptions for women with mechanical heart valves where the risk of valve thrombosis may outweigh the teratogenic risk, requiring individualized specialist management).\n\n• **🧠 Exam pearl**: *Medications in Pregnancy High-Yield Facts:*\n  *– **Strictly Contraindicated (Teratogens)**: **Methotrexate**, **Isotretinoin** (Vitamin A derivative), **Thalidomide**, **Valproic acid** (neural tube defects), **Warfarin** (fetal warfarin syndrome), **ACE inhibitors/ARBs** (fetal renal failure), **Tetracyclines** (tooth discoloration/bone growth inhibition), and **Fluoroquinolones** (cartilage damage).*\n  *– **Safe/Preferred Alternatives**:\n    *  **Hypertension**: Labetalol, Nifedipine, Methyldopa (Mnemonic: **H**ypertensive **M**others **L**ove **N**ifedipine).*\n    *  **Anticoagulation**: **Heparin** (unfractionated or LMWH) because it does **not** cross the placenta (it is a large, negatively charged molecule).*\n    *  **Diabetes**: **Insulin** (does not cross the placenta) is the gold standard.*\n  *– **Clinical Rule**: Always review a patient's medication list immediately upon confirming pregnancy to discontinue any potentially teratogenic drugs.*\n\n• Therefore, **the statement that methotrexate is safe during pregnancy is false, as it is a potent teratogen and is strictly contraindicated**.",
    image: ""
},

{
    question: "Which of the following findings goes AGAINST biliary atresia?",
    options: [
        "Consistently pigmented stools",
        "Hepatomegaly",
        "Firm liver consistency",
        "Persistent conjugated hyperbilirubinemia"
    ],
    answer: "Consistently pigmented stools",
    explanation: "**Explanation:**\n\n• The correct answer is **Consistently pigmented stools**.\n\n• **Biliary atresia** is a progressive, idiopathic fibro-obliterative disease of the extrahepatic biliary tree that presents in early infancy. It leads to complete obstruction of bile flow (obstructive cholestasis). \n\n• Because bile (which gives stool its normal color) cannot reach the intestines, affected infants classically develop **acholic (pale, white, or clay-colored) stools**. Therefore, the presence of consistently pigmented (normal yellow, brown, or green) stools strongly suggests that bile is successfully reaching the gastrointestinal tract, making a complete extrahepatic obstruction like biliary atresia much less likely.\n\n• Why the other options are incorrect (as they ARE typical findings of biliary atresia):\n  • **Hepatomegaly**: False. Hepatomegaly is a very common early physical finding in biliary atresia due to hepatic inflammation, bile stasis, and early fibrosis.\n  • **Firm liver consistency**: False. As the disease progresses, it rapidly leads to biliary cirrhosis. The liver becomes firm or hard to palpation due to progressive hepatic fibrosis.\n  • **Persistent conjugated hyperbilirubinemia**: False. This is the hallmark laboratory finding of neonatal cholestasis, including biliary atresia. Any infant with jaundice persisting beyond 2 weeks of life must be evaluated with a fractionated bilirubin level to check for elevated conjugated (direct) bilirubin.\n\n• **🧠 Exam pearl**: *Neonatal Cholestasis & Biliary Atresia High-Yield Facts:*\n  *– **Classic Clinical Triad**: Prolonged neonatal jaundice (conjugated hyperbilirubinemia) + **acholic (pale) stools** + **dark urine** (bilirubinuria, as conjugated bilirubin is water-soluble and excreted in urine).*\n  *– **Diagnosis**: Initial workup includes fractionated bilirubin, liver ultrasound (looking for the \"triangular cord sign\" or an absent/abnormal gallbladder), and a hepatobiliary iminodiacetic acid (HIDA) scan (which will show hepatic uptake but failure of the tracer to excrete into the bowel). The gold standard for definitive diagnosis is an **intraoperative cholangiogram**.*\n  *– **Treatment**: The **Kasai procedure** (hepatoportoenterostomy) is performed to restore bile flow by attaching a loop of bowel directly to the porta hepatis. It is most successful if performed early, ideally **before 45–60 days of life**. If unsuccessful or if cirrhosis progresses, liver transplantation is ultimately required.*\n  *– **Crucial Clinical Rule**: Neonatal jaundice persisting beyond 14 days of life requires a fractionated bilirubin test. **Never** dismiss prolonged jaundice as \"just breast milk jaundice\" without first ruling out conjugated hyperbilirubinemia, as a delayed diagnosis of biliary atresia leads to irreversible cirrhosis and liver failure.*\n\n• Therefore, **consistently pigmented stools is the finding that strongly argues against the diagnosis of biliary atresia**.",
    image: ""
},

{
    question: "Which of the following tumors is most likely to present with iron-deficiency anemia (IDA)?",
    options: [
        "Rectal cancer",
        "Pancreatic cancer",
        "Right-sided colon cancer",
        "Cholangiocarcinoma"
    ],
    answer: "Right-sided colon cancer",
    explanation: "**Explanation:**\n\n• The correct answer is **Right-sided colon cancer**.\n\n• Right-sided (ascending) colon cancers commonly grow as exophytic, polypoid masses. Because the right colon has a relatively wide lumen and the stool is liquid at this stage of digestion, these tumors rarely cause bowel obstruction. Instead, they tend to ulcerate and bleed chronically. This occult (hidden) gastrointestinal blood loss frequently leads to **iron-deficiency anemia (IDA)** as the initial and sometimes only clinical manifestation. Patients may present with fatigue, weakness, pallor, or be entirely asymptomatic until routine labs reveal microcytic anemia.\n\n• Why the other options are incorrect:\n  • **Rectal cancer**: False. Rectal cancers are located distally and typically present with visible rectal bleeding (hematochezia), changes in bowel habits, tenesmus (a feeling of incomplete evacuation), or narrowed stool caliber, rather than isolated occult bleeding leading to IDA.\n  • **Pancreatic cancer**: False. Pancreatic cancer (especially in the head of the pancreas) classically presents with painless obstructive jaundice, weight loss, abdominal or back pain, and migratory thrombophlebitis (Trousseau syndrome). It does not typically cause chronic gastrointestinal blood loss.\n  • **Cholangiocarcinoma**: False. This is a malignancy of the biliary tree. It classically presents with signs of biliary obstruction, including painless jaundice, pruritus, dark urine, pale stools, and elevated cholestatic liver enzymes (alkaline phosphatase, GGT).\n\n• **🧠 Exam pearl**: *Colorectal Cancer Presentation High-Yield Facts:*\n  *– **Right-sided (ascending) colon cancer**: Exophytic mass. Presents with **occult bleeding → iron-deficiency anemia**, fatigue, weight loss. Rarely causes obstruction.*\n  *– **Left-sided (descending) colon cancer**: Annular, \"napkin-ring\" constricting lesion. Presents with **changes in bowel habits**, altered stool caliber (\"pencil-thin\" stools), colicky abdominal pain, and **bowel obstruction**.*\n  *– **Rectal cancer**: Presents with **hematochezia** (bright red blood per rectum), tenesmus, and changes in bowel habits.*\n  *– **Clinical Rule**: Any older adult (or postmenopausal woman) presenting with unexplained iron-deficiency anemia must undergo a full gastrointestinal workup (typically starting with bidirectional endoscopy: colonoscopy and EGD) to rule out occult GI malignancy, particularly right-sided colon cancer.*\n\n• Therefore, **right-sided colon cancer is the tumor most classically associated with presenting as unexplained iron-deficiency anemia due to chronic occult blood loss**.",
    image: ""
},

{
    question: "Which of the following is the most common primary brain tumor in children?",
    options: [
        "Pilocytic astrocytoma",
        "Medulloblastoma",
        "Meningioma",
        "Ependymoma"
    ],
    answer: "Pilocytic astrocytoma",
    explanation: "**Explanation:**\n\n• The correct answer is **Pilocytic astrocytoma**.\n\n• **Pilocytic astrocytoma** is a benign, slow-growing glial tumor (WHO Grade I) and is the **most common primary brain tumor in children overall**. It most frequently arises in the cerebellum (cerebellar hemispheres) but can also occur in the optic nerve, chiasm, or brainstem.\n\n• Typical clinical and pathological features include:\n  • **Presentation**: Signs of increased intracranial pressure (headache, morning vomiting, papilledema) and cerebellar signs (ataxia, dysmetria) due to obstructive hydrocephalus or mass effect.\n  • **Imaging**: Classically appears as a well-circumscribed **cystic lesion with an enhancing mural nodule** on MRI.\n  • **Histology**: Characterized by bipolar astrocytes with long, hair-like processes and eosinophilic corkscrew structures known as **Rosenthal fibers**.\n\n• Why the other options are incorrect:\n  • **Medulloblastoma**: False. While medulloblastoma is the most common **malignant** pediatric brain tumor (WHO Grade IV), it is the second most common pediatric brain tumor *overall*, behind pilocytic astrocytoma. It typically arises in the cerebellar vermis and histology shows small, round, blue cells with Homer-Wright rosettes.\n  • **Meningioma**: False. Meningioma is the most common primary brain tumor in **adults**, but it is very rare in children. When seen in a child or young adult, it should raise high suspicion for **Neurofibromatosis type 2 (NF2)**.\n  • **Ependymoma**: False. Ependymomas arise from the ependymal cell lining of the ventricles (most commonly the 4th ventricle in children). While they are an important pediatric tumor causing hydrocephalus, they are less common than pilocytic astrocytomas. Histology classically shows perivascular pseudorosettes.\n\n• **🧠 Exam pearl**: *Brain Tumors High-Yield Facts:*\n  *– **Most common pediatric brain tumor (overall)**: **Pilocytic astrocytoma** (benign, cystic with mural nodule, Rosenthal fibers).*\n  *– **Most common MALIGNANT pediatric brain tumor**: **Medulloblastoma** (highly aggressive, cerebellar vermis, Homer-Wright rosettes, prone to CSF \"drop metastases\").*\n  *– **Most common adult brain tumor (overall)**: **Meningioma** (benign, extra-axial, dural tail, psammoma bodies).*\n  *– **Most common MALIGNANT adult brain tumor**: **Glioblastoma** (GBM, highly aggressive, crosses midline via corpus callosum \"butterfly glioma\", pseudopalisading necrosis).*\n  *– **Board Trap**: Always read carefully whether the question asks for the most common tumor *overall* (Pilocytic astrocytoma) or the most common *malignant* tumor (Medulloblastoma) in children.*\n\n• Therefore, **pilocytic astrocytoma is the most common primary brain tumor in the pediatric population overall**.",
    image: ""
},

{
    question: "Which of the following chronic kidney diseases can cause bilateral kidney enlargement (renomegaly)?",
    options: [
        "Chronic glomerulonephritis",
        "Chronic pyelonephritis",
        "Renal amyloidosis",
        "Reflux nephropathy"
    ],
    answer: "Renal amyloidosis",
    explanation: "**Explanation:**\n\n• The correct answer is **Renal amyloidosis**.\n\n• **Renal amyloidosis** is characterized by the extracellular deposition of insoluble amyloid fibrils (e.g., AL or AA amyloid) within the glomeruli, blood vessels, and interstitium. This massive infiltration and accumulation of proteinaceous material can lead to **bilaterally enlarged kidneys (renomegaly)**, despite being a chronic progressive disease. It frequently presents with heavy proteinuria or full-blown nephrotic syndrome.\n\n• In contrast, the vast majority of chronic kidney diseases (CKD) cause progressive fibrosis, scarring, and loss of renal parenchyma, resulting in bilaterally **small, shrunken kidneys**.\n\n• Why the other options are incorrect:\n  • **Chronic glomerulonephritis**: False. Chronic immune-mediated inflammation leads to progressive glomerulosclerosis and tubulointerstitial fibrosis, ultimately producing small, echogenic, and contracted kidneys.\n  • **Chronic pyelonephritis**: False. Chronic or recurrent bacterial infection causes irregular cortical scarring (typically overlying blunted, deformed calyces) and overall renal atrophy, resulting in small kidneys. It may be asymmetric if the underlying cause (e.g., stones, obstruction) is unilateral.\n  • **Reflux nephropathy**: False. Vesicoureteral reflux leads to recurrent pyelonephritis and focal renal scarring (classically at the upper and lower poles), ultimately causing cortical thinning and small, contracted kidneys.\n\n• **🧠 Exam pearl**: *Kidney Size in Renal Disease High-Yield Facts:*\n  *– **Causes of ENLARGED kidneys in CKD** (Remember the exceptions to the rule):\n    *  **Amyloidosis**\n    *  **Diabetic nephropathy** (especially in early/moderate stages due to hyperfiltration and cellular hypertrophy)\n    *  **HIV-associated nephropathy (HIVAN)**\n    *  **Polycystic kidney disease** (ADPKD - massive enlargement due to innumerable cysts)\n  *– **Causes of SMALL kidneys**: Almost all other causes of end-stage chronic kidney disease, including chronic glomerulonephritis, hypertensive nephrosclerosis, chronic pyelonephritis, reflux nephropathy, and ischemic nephropathy.\n  *– **Acute Causes of Enlarged Kidneys**: Acute pyelonephritis, acute glomerulonephritis, acute tubular necrosis (ATN), renal vein thrombosis, and lymphoma infiltration.\n  *– **Clinical Pearl**: If a patient has established chronic renal failure but an ultrasound shows normal or enlarged kidneys, immediately think of diabetes, amyloidosis, HIVAN, or polycystic kidney disease!\n\n• Therefore, **renal amyloidosis is a classic exception that causes enlarged kidneys despite being a chronic kidney disease**.",
    image: ""
},

{
    question: "A patient presents to the emergency department 4 hours after ingesting a toxic dose of paracetamol (acetaminophen). Which of the following is the most appropriate treatment to prevent liver injury?",
    options: [
        "Activated charcoal",
        "Gastric lavage",
        "N-acetylcysteine (NAC)",
        "Intravenous vitamin K"
    ],
    answer: "N-acetylcysteine (NAC)",
    explanation: "**Explanation:**\n\n• The correct answer is **N-acetylcysteine (NAC)**.\n\n• **N-acetylcysteine (NAC)** is the specific, life-saving antidote for paracetamol (acetaminophen) toxicity. \n\n• **Pathophysiology**: In therapeutic doses, paracetamol is safely metabolized via glucuronidation and sulfation. In an overdose, these primary pathways become saturated, and the excess drug is shunted to the cytochrome P450 system (specifically CYP2E1). This produces **NAPQI** (N-acetyl-p-benzoquinone imine), a highly reactive and toxic metabolite. NAPQI rapidly depletes hepatic glutathione stores and causes severe oxidative stress, leading to **centrilobular (Zone 3) hepatic necrosis**.\n\n• **Mechanism of NAC**: NAC acts as a glutathione precursor and substitute, allowing the liver to safely detoxify NAPQI. It is nearly 100% effective at preventing severe liver injury if administered within **8 hours** of an acute ingestion.\n\n• **The 4-Hour Mark**: At exactly 4 hours post-ingestion, a serum acetaminophen concentration should be drawn and plotted on the **Rumack-Matthew nomogram**. If the level falls at or above the treatment line, a full course of NAC is indicated. (Levels drawn before 4 hours are not reliable for nomogram interpretation).\n\n• Why the other options are incorrect:\n  • **Activated charcoal**: False. While it can reduce gastrointestinal absorption if given very early (typically within 1–2 hours of ingestion), it is only an adjunctive measure. It does *not* replace NAC, which is the definitive treatment to prevent hepatic necrosis once the drug is absorbed.\n  • **Gastric lavage**: False. Gastric lavage (stomach pumping) is rarely indicated in modern toxicology due to limited efficacy and the risk of severe complications (e.g., aspiration, esophageal perforation).\n  • **Intravenous vitamin K**: False. Vitamin K is the antidote for warfarin toxicity. While a patient with established, severe paracetamol-induced liver failure may eventually develop coagulopathy and require vitamin K or fresh frozen plasma (FFP), it is not the primary antidote to *prevent* the initial liver injury.\n\n• **🧠 Exam pearl**: *Paracetamol (Acetaminophen) Toxicity High-Yield Facts:*\n  *– **Toxic Metabolite**: **NAPQI** (detoxified by glutathione).*\n  *– **Antidote**: **N-acetylcysteine (NAC)** (replenishes glutathione).*\n  *– **Assessment Tool**: **Rumack-Matthew nomogram** (only valid for single, acute ingestions; plotting begins at **4 hours** post-ingestion).*\n  *– **Histology**: Causes **centrilobular (Zone 3) necrosis**, because the centrilobular region has the highest concentration of CYP450 enzymes (which generate NAPQI) and the lowest oxygen tension.*\n  *– **Clinical Pearl**: Always consider checking an acetaminophen level in any patient presenting with an intentional overdose or altered mental status of unknown origin, as early paracetamol toxicity is often completely asymptomatic.*\n\n• Therefore, **N-acetylcysteine is the most appropriate and definitive treatment to prevent liver injury in paracetamol toxicity**.",
    image: ""
}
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