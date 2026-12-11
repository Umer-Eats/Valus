// HOSA Bowl Practice Test 7. Original questions written for Valus from the HOSA 2026–27 test plan,
// set at international (ILC) difficulty: niche names, dates, places, rules and procedures within the official references.
import {q, mix} from './q.js';
const DHO='Simmers, DHO: Health Science', BSF='Scott & Bell, Body Structures and Functions', TAB='Taber’s Cyclopedic Medical Dictionary', MLP='NIH MedlinePlus', BRIEF='Robert’s Rules of Order Newly Revised In Brief', HB='HOSA Handbook and website', GL='HOSA Bowl Guidelines 2026–27', VP='HOSA, Understanding the Value of Partnerships (2026)', NBC='NBC News Health';
const HOSA='HOSA Related Knowledge', PP='Parliamentary Procedure', AP='Anatomy and Physiology', MT='Medical Terminology', CUR='Current Health Topics', OTH='Remaining Categories';
const HM='History of Medicine', HS='Healthcare Systems', HC='Health Careers', LE='Legal and Ethical Practices', NUT='Nutrition', SAF='Safety', INF='Infection Control', MATH='Math Conversions';

// q(topic, prompt, CORRECT ANSWER, [three wrong answers], letter the correct answer is shown at, explanation, reference)
export default {
 id:'hosa-bowl-7',
 event:'HOSA Bowl',
 title:'Practice Test 7 (Harder)',
 subtitle:'Harder than normal: international-level Round One simulation',
 minutes:60,
 sources:'DHO: Health Science, Body Structures and Functions, Taber’s, NIH MedlinePlus, RONR In Brief, HOSA publications and current health news',
 plan:[{area:HOSA,weight:12},{area:PP,weight:12},{area:AP,weight:12},{area:MT,weight:12},{area:CUR,weight:12},{area:OTH,weight:40,topics:[HM,HS,HC,LE,NUT,SAF,INF,MATH]}],
 questions:mix([
  // HOSA Related Knowledge (6)
  q(HOSA,'Which reference was removed from the HOSA Bowl resource list for 2026–27?','Ehrlich & Schroeder, Medical Terminology for Health Professions',['Taber’s Cyclopedic Medical Dictionary','Robert’s Rules of Order Newly Revised In Brief','Stanhope & Turnbull, Introduction to Medical Terminology'],'A','For 2026–27, The First Fifty Years and Scott & Bell’s Body Structures and Functions were added, and Ehrlich & Schroeder was removed.',GL),
  q(HOSA,'In HOSA’s 2025 partnership evaluation, how many partner organizations answered the survey, out of how many invited?','54 of 100',['15 of 54','85 of 100','60 of 120'],'B','The mixed-methods study surveyed 54 organizations and then held 15 in-depth interviews.',VP),
  q(HOSA,'According to the same evaluation, what share of HOSA’s partner organizations joined after 2020?','60%',['15%','85%','35%'],'C','The report cites this as evidence that partner engagement is growing quickly; 85% reported strong mission alignment.',VP),
  q(HOSA,'What is the name of the council of organizations that champions HOSA’s mission and guides its growth?','The HOSA-100 International Advisory Council',['The HOSA Board of Directors','The Executive Council','The House of Delegates'],'D','The HOSA-100 council brings partner organizations’ professional expertise to HOSA’s growth.',VP),
  q(HOSA,'If HOSA Bowl uses a 32-team Round Two bracket, which teams are the alternates?','The 33rd- and 34th-ranked teams',['The 31st- and 32nd-ranked teams','The 9th- and 10th-ranked teams','The 17th- and 18th-ranked teams'],'A','Alternates are the next two teams after the bracket fills: 9–10 for 8 teams, 17–18 for 16 teams and 33–34 for 32 teams.',GL),
  q(HOSA,'What are HOSA’s official colors?','Maroon, medical white and navy blue',['Navy blue, gold and white','Red, white and royal blue','Maroon, silver and black'],'B','The colors also appear in the HOSA emblem and on the official uniform.',HB),

  // Parliamentary Procedure (6)
  q(PP,'Which motion ranks highest in the order of precedence?','Fix the Time to Which to Adjourn',['Adjourn','Recess','Raise a Question of Privilege'],'C','The privileged motions, from highest: fix the time to which to adjourn, adjourn, recess, question of privilege and call for the orders of the day.',BRIEF),
  q(PP,'Which subsidiary motion has the lowest rank?','Postpone Indefinitely',['Lay on the Table','Previous Question','Commit or Refer'],'D','Postpone Indefinitely ranks just above the main motion and, if adopted, kills the motion for the session.',BRIEF),
  q(PP,'Who may make the motion to Reconsider?','Only a member who voted on the prevailing side',['Any member, at any time','Only the chair','Only a member who voted on the losing side'],'A','Reconsider must be moved by someone from the prevailing side, on the same day the vote was taken (or the next meeting day in a multi-day session).',BRIEF),
  q(PP,'A member appeals the chair’s ruling, and the vote on the appeal is a tie. What happens?','The chair’s ruling is sustained',['The chair’s ruling is reversed','The vote is retaken by ballot','The chair votes to break the tie, then the ruling is reversed'],'B','A majority in the negative is needed to reverse the chair; on a tie, the ruling stands, and the chair may vote to create or break a tie.',BRIEF),
  q(PP,'A member tries to amend a secondary amendment. Why is this out of order?','Amendments of the third degree are not allowed',['Secondary amendments cannot be debated','Only the chair may amend an amendment','Amendments require a two-thirds vote'],'C','A main motion may have a primary amendment, and that may have a secondary amendment, but no further.',BRIEF),
  q(PP,'Without previous notice, what vote is needed to rescind an action adopted earlier?','A two-thirds vote or a majority of the entire membership',['A simple majority of those voting','A unanimous vote','A plurality vote'],'D','With previous notice, a majority vote is enough; the higher thresholds protect members who were not told in advance.',BRIEF),

  // Anatomy and Physiology (6)
  q(AP,'What is the intrinsic firing rate of the atrioventricular (AV) node?','40–60 beats per minute',['60–100 beats per minute','20–40 beats per minute','100–150 beats per minute'],'A','The SA node fires at 60–100, the AV node at 40–60 and the Purkinje fibers at about 20–40 beats per minute.',BSF),
  q(AP,'Antidiuretic hormone (ADH) increases water reabsorption mainly in which part of the nephron?','The collecting ducts',['The glomerulus','The proximal convoluted tubule','Bowman’s capsule'],'B','ADH from the posterior pituitary makes the collecting ducts more permeable to water, concentrating the urine.',BSF),
  q(AP,'Which cranial nerve controls the lateral rectus muscle that turns the eye outward?','Abducens (CN VI)',['Oculomotor (CN III)','Trochlear (CN IV)','Facial (CN VII)'],'C','The trochlear nerve controls the superior oblique, and the oculomotor nerve controls the other eye muscles.',BSF),
  q(AP,'Which pancreatic islet cells secrete somatostatin?','Delta cells',['Alpha cells','Beta cells','Acinar cells'],'D','Alpha cells secrete glucagon and beta cells secrete insulin; acinar cells make digestive enzymes.',BSF),
  q(AP,'In compact bone, which channels connect the central (Haversian) canals to one another and to the bone surface?','Perforating (Volkmann’s) canals',['Canaliculi','Lacunae','Lamellae'],'A','Volkmann’s canals run at right angles to the central canals and carry blood vessels and nerves.',BSF),
  q(AP,'Which cells of the alveoli produce surfactant?','Type II alveolar cells',['Type I alveolar cells','Alveolar macrophages','Goblet cells'],'B','Surfactant lowers surface tension so alveoli do not collapse; premature infants may lack it.',BSF),

  // Medical Terminology (6)
  q(MT,'What does dysdiadochokinesia mean?','Inability to perform rapid alternating movements',['Painful or difficult swallowing of food or liquids','Difficulty forming and pronouncing words clearly','Slow, writhing, involuntary movements of the hands'],'C','It is a sign of cerebellar disease; the other options describe dysphagia, dysarthria and athetosis.',TAB),
  q(MT,'What is borborygmus?','Rumbling or gurgling sounds of gas moving through the intestines',['Vomiting of bright red blood from the stomach','A ringing or buzzing sound heard in the ears','Repeated, excessive belching of swallowed air'],'D','The plural is borborygmi; they are normal bowel sounds that may be louder in some conditions.',TAB),
  q(MT,'The suffix -desis, as in arthrodesis, means:','Surgical fixation or binding',['Surgical repair','Surgical crushing','Surgical puncture'],'A','Arthrodesis fuses a joint; -plasty means repair, -tripsy means crushing and -centesis means puncture.',TAB),
  q(MT,'In ERCP, which structures are imaged by cholangiopancreatography?','The bile ducts and the pancreatic duct',['The gallbladder wall and liver lobes','The stomach and duodenum only','The hepatic artery and portal vein'],'B','Endoscopic retrograde cholangiopancreatography injects dye into the ducts through an endoscope.',TAB),
  q(MT,'What is the term for coughing up blood from the respiratory tract?','Hemoptysis',['Hematemesis','Hematochezia','Epistaxis'],'C','Hematemesis is vomiting blood, hematochezia is bright red blood in the stool and epistaxis is a nosebleed.',TAB),
  q(MT,'What does steatorrhea mean?','Fatty, foul-smelling stools',['Excessive sweating','Discharge of pus','Bloody discharge from the uterus'],'D','Steat/o means fat and -rrhea means flow or discharge; it often signals poor fat absorption.',TAB),

  // Current Health Topics (6)
  q(CUR,'In December 2026, the American Academy of Pediatrics said parents should consider an early measles vaccine dose before U.S. travel for babies of what age?','6 to 11 months',['2 to 5 months','12 to 15 months','4 to 6 years'],'A','The early “zero” dose should ideally be given at least two weeks before travel and does not replace the standard two-dose MMR series.',NBC),
  q(CUR,'The CDC recorded nearly 7,000 U.S. measles cases in 2026. This was the highest yearly count since what year?','1991',['1963','2000','2019'],'B','The total was roughly triple the previous year’s count, and states reported at least 17 measles-associated deaths.',NBC),
  q(CUR,'Which organization was scheduled to vote on December 7, 2026, on a national definition of a measles death?','The Council of State and Territorial Epidemiologists',['The American Academy of Pediatrics','The World Health Organization','The Advisory Committee on Immunization Practices'],'C','States and the CDC disagreed on the 2026 measles death toll because there was no single national standard for counting these deaths.',NBC),
  q(CUR,'As flu rose quickly in late 2026, which two antiviral drugs did news reports name as FDA-approved for influenza A and B?','Oseltamivir (Tamiflu) and baloxavir marboxil (Xofluza)',['Acyclovir and valacyclovir','Remdesivir and nirmatrelvir','Zidovudine and lamivudine'],'D','The CDC reported high or very high flu activity in 16 states, with about 32% of children vaccinated by the end of October.',NBC),
  q(CUR,'Which federal agency announced the December 2026 recall of 31.5 million Nutribullet blenders after burn and laceration reports?','The Consumer Product Safety Commission',['The Food and Drug Administration','The Occupational Safety and Health Administration','The Federal Trade Commission'],'A','The CPSC said the blenders can over-pressurize and separate when the cup rim is damaged; it received 1,350 incident reports.',NBC),
  q(CUR,'A December 2026 Virginia Tech study linked which three types of ultraprocessed food to faster biological aging?','Processed animal products, sugary beverages and savory snacks',['Dairy yogurt, whole-grain bread and canned beans','Frozen vegetables, nuts and plain oatmeal','Fresh fruit, eggs and brown rice'],'B','The study of 1,769 middle-aged and older adults appeared in the Journal of the Academy of Nutrition and Dietetics; yogurt was linked to slower aging.',NBC),

  // History of Medicine (3)
  q(HM,'In the 1840s, Ignaz Semmelweis cut hospital deaths in Vienna by requiring doctors to wash their hands. Which condition was he trying to prevent?','Puerperal (childbed) fever',['Cholera','Smallpox','Tuberculosis'],'C','Doctors were carrying infection from autopsies to women giving birth; handwashing sharply lowered maternal deaths.',DHO),
  q(HM,'Who invented the stethoscope, and in what year?','René Laennec, 1816',['Wilhelm Röntgen, 1895','William Harvey, 1628','Antonie van Leeuwenhoek, 1674'],'D','Laennec first used a rolled paper tube to listen to the heart; Röntgen discovered X-rays and Harvey described circulation.',DHO),
  q(HM,'In 1796, Edward Jenner protected a boy against smallpox using material from which disease?','Cowpox',['Chickenpox','Measles','Rabies'],'A','The word vaccine comes from vacca, Latin for cow; Louis Pasteur later developed the rabies vaccine.',DHO),

  // Healthcare Systems (3)
  q(HS,'Which president signed Medicare and Medicaid into law on July 30, 1965?','Lyndon B. Johnson',['John F. Kennedy','Harry S. Truman','Richard Nixon'],'B','Johnson signed the bill in Independence, Missouri, and gave the first Medicare card to former President Truman.',DHO),
  q(HS,'Which law created Medicare Part D prescription drug coverage?','The Medicare Modernization Act of 2003',['The Affordable Care Act of 2010','The Social Security Amendments of 1965','The Balanced Budget Act of 1997'],'C','The Medicare Prescription Drug, Improvement, and Modernization Act was passed in 2003, and Part D coverage began in 2006.',DHO),
  q(HS,'Which type of managed care plan lets members see providers outside its network without a referral, but at a higher cost?','A preferred provider organization (PPO)',['A health maintenance organization (HMO)','Medicaid','Workers’ compensation'],'D','HMOs usually require care inside the network and a referral from a primary care provider, who acts as a gatekeeper.',DHO),

  // Health Careers (3)
  q(HC,'Which organization grants the RHIT (Registered Health Information Technician) credential?','AHIMA',['AAMA','NHA','ASCP'],'A','The American Health Information Management Association also grants the RHIA; AAMA certifies medical assistants and ASCP certifies lab professionals.',DHO),
  q(HC,'Which health professional operates the heart-lung machine during open-heart surgery?','A perfusionist',['A surgical technologist','A respiratory therapist','A cardiovascular technologist'],'B','Perfusionists manage cardiopulmonary bypass, keeping blood oxygenated and circulating while the heart is stopped.',DHO),
  q(HC,'Which professional designs and fits braces and splints that support a weak body part?','An orthotist',['A prosthetist','A podiatrist','An occupational therapy aide'],'C','Orthotists make orthoses (braces); prosthetists make artificial limbs.',DHO),

  // Legal and Ethical Practices (3)
  q(LE,'In 2003, the American Hospital Association replaced its Patient’s Bill of Rights with which brochure?','The Patient Care Partnership',['The Patient Self-Determination Act','The Health Insurance Portability and Accountability Act','The Code of Medical Ethics'],'D','The brochure explains what patients can expect during a hospital stay, such as high-quality care, a clean and safe environment and protection of privacy.',DHO),
  q(LE,'In what year was HIPAA enacted?','1996',['1990','2003','2009'],'A','HIPAA became law in 1996; its Privacy Rule took effect in 2003 and the HITECH Act followed in 2009.',DHO),
  q(LE,'Which 1990 federal law requires facilities to tell adult patients of their right to make advance directives?','The Patient Self-Determination Act',['The Americans with Disabilities Act','The Emergency Medical Treatment and Labor Act','The Health Care Quality Improvement Act'],'B','It applies to hospitals, nursing homes and other facilities that receive Medicare and Medicaid funds.',DHO),

  // Nutrition (2)
  q(NUT,'Pellagra, marked by the “4 Ds” (dermatitis, diarrhea, dementia and death), is caused by a lack of which vitamin?','Niacin (B3)',['Thiamine (B1)','Vitamin C','Vitamin D'],'C','Thiamine deficiency causes beriberi, vitamin C deficiency causes scurvy and vitamin D deficiency causes rickets.',DHO),
  q(NUT,'How many kilocalories does 1 gram of alcohol provide?','7',['4','5','9'],'D','Carbohydrates and proteins give 4 kcal per gram and fats give 9.',DHO),

  // Safety (2)
  q(SAF,'Which class of fire involves energized electrical equipment?','Class C',['Class A','Class B','Class K'],'A','Class A is ordinary combustibles, B is flammable liquids, D is combustible metals and K is cooking oils and fats.',DHO),
  q(SAF,'How many sections does a GHS-format Safety Data Sheet (SDS) have?','16',['8','12','20'],'B','Section 2 lists hazards, section 4 first aid measures and section 8 exposure controls and PPE.',DHO),

  // Infection Control (2)
  q(INF,'At what standard temperature and pressure does a steam autoclave usually sterilize?','121 °C (250 °F) at about 15 psi',['100 °C (212 °F) at normal air pressure','60 °C (140 °F) at about 5 psi','200 °C (392 °F) at about 50 psi'],'C','Pressurized steam reaches higher temperatures than boiling water and kills spores in about 15–30 minutes.',DHO),
  q(INF,'Why should hands be washed with soap and water, not alcohol rub, after caring for a patient with C. difficile?','Alcohol does not kill C. diff spores',['Alcohol makes C. diff more contagious','Soap kills C. diff spores on contact','C. diff spreads only through the air'],'D','Rubbing with soap and water physically removes the spores; alcohol-based rubs do not destroy them.',DHO),

  // Math Conversions (2)
  q(MATH,'A patient’s temperature is 39.5 °C. What is it in degrees Fahrenheit?','103.1 °F',['101.3 °F','102.5 °F','104.0 °F'],'A','°F = °C × 1.8 + 32, so 39.5 × 1.8 = 71.1, plus 32 = 103.1 °F.',DHO),
  q(MATH,'A newborn weighs 7 lb 8 oz. About how much is this in kilograms?','3.4 kg',['3.2 kg','3.8 kg','16.5 kg'],'B','8 oz is 0.5 lb, so the baby weighs 7.5 lb; 7.5 ÷ 2.2 ≈ 3.4 kg.',DHO)
 ],9703)
};
