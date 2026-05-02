export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  rationale: string;
  category: string;
}

export const quizQuestions: Question[] = [
  {
    id: 1,
    text: "A patient with COPD is receiving oxygen at 2 L/min via nasal cannula. Which finding should the nurse report to the healthcare provider immediately?",
    options: [
      "Oxygen saturation of 89%",
      "Respiratory rate of 12 breaths/min",
      "Increasing lethargy and confusion",
      "Slight barrel chest appearance"
    ],
    correctAnswer: 2,
    rationale: "Increasing lethargy and confusion in a COPD patient can indicate CO2 narcosis/retention, as their drive to breathe is driven by low oxygen levels. While SpO2 89% is low for some, it is often acceptable for COPD.",
    category: "COPD"
  },
  {
    id: 2,
    text: "While suctioning a patient with a tracheostomy, the nurse notes the heart rate drops from 82 to 55 bpm. What is the priority action?",
    options: [
      "Complete the suctioning rapidly",
      "Stop suctioning and hyperoxygenate the patient",
      "Notify the rapid response team",
      "Continue suctioning but decrease the pressure"
    ],
    correctAnswer: 1,
    rationale: "A drop in heart rate during suctioning indicates vagal stimulation or hypoxia. The nurse must stop immediately and provide 100% oxygen.",
    category: "Procedures"
  },
  {
    id: 3,
    text: "A patient is admitted with suspected Pulmonary Embolism (PE). Which diagnostic test is considered the 'gold standard' for confirming this diagnosis?",
    options: [
      "Chest X-ray",
      "D-dimer level",
      "CT Pulmonary Angiogram (CTPA)",
      "Arterial Blood Gas (ABG)"
    ],
    correctAnswer: 2,
    rationale: "CTPA is the most commonly used, definitive diagnostic tool for PE. D-dimer is screening but not definitive; Chest X-ray often appears normal in PE.",
    category: "Diagnostics"
  },
  {
    id: 4,
    text: "A nurse is caring for a patient with a chest tube. Which finding in the water seal chamber requires immediate intervention?",
    options: [
      "Tidaling with respiration",
      "Intermittent bubbling during coughing",
      "Continuous bubbling in the water seal chamber",
      "Fluid level at the 2 cm mark"
    ],
    correctAnswer: 2,
    rationale: "Continuous bubbling in the water seal chamber indicates a persistent air leak in the system or the patient's pleural space. Intermittent bubbling is expected with a pneumothorax.",
    category: "Chest Tubes"
  },
  {
    id: 5,
    text: "The nurse interprets the following ABG results: pH 7.30, PaCO2 52, HCO3 24. What is the interpretation?",
    options: [
      "Respiratory Alkalosis",
      "Metabolic Acidosis",
      "Respiratory Acidosis",
      "Metabolic Alkalosis"
    ],
    correctAnswer: 2,
    rationale: "The pH is low (acidosis), and the PaCO2 is high (respiratory cause). The HCO3 is normal, so it is uncompensated respiratory acidosis.",
    category: "Diagnostics"
  },
  {
    id: 6,
    text: "A patient with asthma is prescribed Albuterol and Beclomethasone inhalers. What is the correct teaching?",
    options: [
      "Use Beclomethasone first, then Albuterol",
      "Use Albuterol first, wait 5 minutes, then use Beclomethasone",
      "Mix both in a nebulizer for better effect",
      "Only use Beclomethasone during an acute attack"
    ],
    correctAnswer: 1,
    rationale: "The bronchodilator (Albuterol) should be used first to open the airways, followed by the steroid (Beclomethasone) to ensure deeper penetration of the medication.",
    category: "Pharmacology"
  },
  {
    id: 7,
    text: "Which assessment finding is most characteristic of Tension Pneumothorax?",
    options: [
      "Tracheal deviation to the affected side",
      "Resonant percussion on the affected side",
      "Tracheal deviation to the unaffected side",
      "Increased breath sounds on the affected side"
    ],
    correctAnswer: 2,
    rationale: "In a tension pneumothorax, pressure builds up and pushes the mediastinal structures (including the trachea) toward the opposite, unaffected side.",
    category: "Pathology"
  },
  {
    id: 8,
    text: "A patient has just returned from a bronchoscopy. Which assessment is the priority before allowing the patient to drink fluids?",
    options: [
      "Blood pressure and heart rate",
      "Presence of a gag reflex",
      "Oxygen saturation levels",
      "Level of consciousness"
    ],
    correctAnswer: 1,
    rationale: "Post-bronchoscopy, the throat is numbed. Fluids should not be given until the gag reflex has returned to prevent aspiration.",
    category: "Procedures"
  },
  {
    id: 9,
    text: "Which of the following is the most significant risk factor for developing Laryngeal Cancer?",
    options: [
      "History of frequent strep throat",
      "Occupational exposure to asbestos",
      "Combined use of alcohol and tobacco",
      "High-fat, low-fiber diet"
    ],
    correctAnswer: 2,
    rationale: "The synergistic effect of heavy smoking and alcohol consumption significantly increases the risk of laryngeal and other head/neck cancers.",
    category: "Disorders"
  },
  {
    id: 10,
    text: "A patient with Pneumonia is experiencing difficulty clearing secretions. Which nursing intervention is most effective?",
    options: [
      "Decreasing fluid intake to reduce mucus",
      "Encouraging intake of 2-3 liters of fluid per day",
      "Administering a cough suppressant",
      "Keeping the patient in a supine position"
    ],
    correctAnswer: 1,
    rationale: "Hydration thins secretions, making them easier to expectorate. Cough suppressants are generally avoided in pneumonia as coughing helps clear the infection.",
    category: "Nursing Care"
  },
  // Adding more questions to reach 100 in the final app, 
  // but for the sake of the tool call size, I will continue adding blocks.
  {
    id: 11,
    text: "A patient is suspected of having Tuberculosis (TB). What type of isolation precautions should the nurse implement?",
    options: [
      "Contact precautions",
      "Droplet precautions",
      "Airborne precautions",
      "Standard precautions only"
    ],
    correctAnswer: 2,
    rationale: "TB is transmitted via small particles that stay suspended in the air. Airborne precautions include a private room with negative pressure and N95 mask usage.",
    category: "Infection Control"
  },
  {
    id: 12,
    text: "Which medication should the nurse have ready if a patient shows signs of Theophylline toxicity?",
    options: [
      "Protamine sulfate",
      "Activated charcoal",
      "Vitamin K",
      "Naloxone"
    ],
    correctAnswer: 1,
    rationale: "For Theophylline toxicity, activated charcoal is often used to prevent further absorption if ingested, along with supportive care for arrhythmias or seizures.",
    category: "Pharmacology"
  },
  {
    id: 13,
    text: "A patient with Cystic Fibrosis is receiving Chest Physiotherapy (CPT). When is the most appropriate time to perform this?",
    options: [
      "Immediately after a large meal",
      "During the night while the patient sleeps",
      "1-2 hours before or after meals",
      "While the patient is eating breakfast"
    ],
    correctAnswer: 2,
    rationale: "CPT should be done on an empty stomach to prevent vomiting and aspiration.",
    category: "Nursing Care"
  },
  {
    id: 14,
    text: "What is the primary purpose of Purslip breathing in a patient with Emphysema?",
    options: [
      "To strengthen the diaphragm",
      "To increase the respiratory rate",
      "To prevent airway collapse during expiration",
      "To promote oxygen toxicity"
    ],
    correctAnswer: 2,
    rationale: "Pursed-lip breathing creates positive pressure in the airways, preventing them from collapsing and allowing for more CO2 to be exhaled.",
    category: "COPD"
  },
  {
    id: 15,
    text: "A nurse is monitoring a patient on a mechanical ventilator. The 'High Pressure' alarm is sounding. What is a possible cause?",
    options: [
      "A leak in the ventilator tubing",
      "The patient is disconnected from the ventilator",
      "The patient is biting the endotracheal tube",
      "The cuff on the ET tube has deflated"
    ],
    correctAnswer: 2,
    rationale: "High pressure alarms are caused by resistance (biting the tube, secretions, kinks). Low pressure alarms are caused by leaks or disconnections.",
    category: "Critical Care"
  },
  {
    id: 16,
    text: "Which of the following is a priority nursing action for a patient with a suspected pulmonary embolism?",
    options: [
      "Administering a dose of Warfarin",
      "Placing the patient in a High Fowler's position",
      "Encouraging ambulation to prevent further clots",
      "Applying a heating pad to the chest area"
    ],
    correctAnswer: 1,
    rationale: "Positioning the patient in High Fowler's is the immediate priority to maximize ventilation and gas exchange during a respiratory crisis.",
    category: "Prioritization"
  },
  {
    id: 17,
    text: "A patient with TB is being discharged. Which statement indicates they understand the treatment plan?",
    options: [
      "'I can stop taking my meds when I feel better.'",
      "'I will need to take these medications for 6 to 12 months.'",
      "'I will only be contagious for the first two days.'",
      "'I should avoid wearing a mask in public.'"
    ],
    correctAnswer: 1,
    rationale: "TB treatment is long-term (6-12 months) and strict adherence is required to prevent multi-drug resistance.",
    category: "Disorders"
  },
  {
    id: 18,
    text: "In a patient with Acute Respiratory Distress Syndrome (ARDS), what is the primary pathophysiological change?",
    options: [
      "Increased lung compliance",
      "Decreased alveolar-capillary membrane permeability",
      "Non-cardiogenic pulmonary edema",
      "Overproduction of surfactant"
    ],
    correctAnswer: 2,
    rationale: "ARDS is characterized by non-cardiogenic pulmonary edema due to increased capillary permeability and damage to the alveolar-capillary membrane.",
    category: "Pathology"
  },
  {
    id: 19,
    text: "A patient's chest tube is accidentally pulled out. What is the nurse's first action?",
    options: [
      "Call the healthcare provider",
      "Perform a rapid head-to-toe assessment",
      "Apply an occlusive dressing taped on three sides",
      "Reinsert the tube immediately"
    ],
    correctAnswer: 2,
    rationale: "Applying an occlusive dressing taped on 3 sides prevents a tension pneumothorax by allowing air to escape but not enter the pleural space.",
    category: "Nursing Care"
  },
  {
    id: 20,
    text: "A patient with a history of heart failure and pneumonia is experiencing paroxysmal nocturnal dyspnea. This is most indicative of:",
    options: [
      "Chronic bronchitis",
      "Left-sided heart failure",
      "Right-sided heart failure",
      "Asthma exacerbation"
    ],
    correctAnswer: 1,
    rationale: "PND (waking up gasping for air) is a classic sign of fluid shifting when supine, characteristic of left-sided heart failure.",
    category: "Assessment"
  },
  {
    id: 21,
    text: "A nurse is assessing a child with epiglottitis. Which of the following is a classic clinical manifestation?",
    options: [
      "Barking cough",
      "Drooling and dysphagia",
      "Low-grade fever",
      "Expiratory wheezing"
    ],
    correctAnswer: 1,
    rationale: "Epiglottitis is characterized by the '4 Ds': Drooling, Dysphasia, Dysphonia, and Distressed inspiratory efforts. A barking cough is more indicative of Laryngotracheobronchitis (Croup).",
    category: "Pediatrics"
  },
  {
    id: 22,
    text: "When performing an ABG, the results are: pH 7.50, PaCO2 30, HCO3 24. This indicates:",
    options: [
      "Metabolic Alkalosis",
      "Respiratory Acidosis",
      "Respiratory Alkalosis",
      "Compensated Metabolic Acidosis"
    ],
    correctAnswer: 2,
    rationale: "pH is high (alkalosis) and PaCO2 is low (respiratory). HCO3 is normal, so it is uncompensated respiratory alkalosis.",
    category: "Diagnostics"
  },
  {
    id: 23,
    text: "Which clinical finding is most concerning in a patient with a known history of OSA (Obstructive Sleep Apnea) post-operatively?",
    options: [
      "Snoring while asleep",
      "Oxygen saturation of 94% on room air",
      "Excessive daytime sleepiness",
      "Decreased respiratory rate after opioid administration"
    ],
    correctAnswer: 3,
    rationale: "Patients with OSA are hypersensitive to respiratory depressants like opioids. A decreased RR is a high-priority risk for respiratory arrest.",
    category: "Safety"
  },
  {
    id: 24,
    text: "The nurse is teaching a patient about using a Peak Flow Meter. Which statement indicates the patient understands?",
    options: [
      "'I should inhale as hard as I can into the device.'",
      "'I will use this only when I feel short of breath.'",
      "'I will perform this test three times and record the highest score.'",
      "'The green zone means I should call my doctor immediately.'"
    ],
    correctAnswer: 2,
    rationale: "Peak Flow testing should be done 3 times with the highest value recorded. The green zone means the asthma is well-controlled.",
    category: "Asthma"
  },
  {
    id: 25,
    text: "A patient with Pleurisy is most likely to report which type of pain?",
    options: [
      "Dull, aching pain in the lower back",
      "Sharp, stabbing pain that worsens with deep inspiration",
      "Substernal pressure mimicking a heart attack",
      "Radiating pain down the left arm"
    ],
    correctAnswer: 1,
    rationale: "Pleurisy is inflammation of the pleura, causing sharp pain on inspiration (pleuritic chest pain).",
    category: "Assessment"
  },
  {
    id: 26,
    text: "Which of the following is the most appropriate nursing intervention for a patient with 'Wet' crackles heard in the lung bases?",
    options: [
      "Apply 100% oxygen via non-rebreather",
      "Administer a prescribed diuretic",
      "Encourage the patient to lie flat",
      "Perform tracheal suctioning"
    ],
    correctAnswer: 1,
    rationale: "Wet crackles often indicate fluid (pulmonary edema/heart failure). Diuretics are the standard treatment to remove excess fluid.",
    category: "Nursing Care"
  },
  {
    id: 27,
    text: "A patient is taking Isoniazid (INH) for latent TB. Which supplement should the nurse expect to be prescribed to prevent peripheral neuropathy?",
    options: [
      "Vitamin C",
      "Vitamin B12",
      "Vitamin B6 (Pyridoxine)",
      "Folic Acid"
    ],
    correctAnswer: 2,
    rationale: "Vitamin B6 is commonly given with INH to prevent the side effect of peripheral neuropathy.",
    category: "Pharmacology"
  },
  {
    id: 28,
    text: "Which assessment finding would lead a nurse to suspect a large Pleural Effusion?",
    options: [
      "Hyperresonance on percussion",
      "Increased tactile fremitus",
      "Dullness on percussion and diminished breath sounds",
      "Tracheal deviation toward the affected side"
    ],
    correctAnswer: 2,
    rationale: "Fluid in the pleural space (effusion) causes dullness to percussion and blocks sounds, leading to diminished breath sounds and decreased fremitus.",
    category: "Assessment"
  },
  {
    id: 29,
    text: "A patient with Emphysema is seen 'tripoding'. What is the primary purpose of this position?",
    options: [
      "To increase cardiac output",
      "To decrease venous return",
      "To use accessory muscles more effectively for breathing",
      "To prevent gastric reflux"
    ],
    correctAnswer: 2,
    rationale: "Tripoding (leaning forward with hands on knees) allows the patient to use accessory muscles and the diaphragm more effectively.",
    category: "COPD"
  },
  {
    id: 30,
    text: "A nurse is caring for a patient with a Pulmonary Contusion. Which complication is the patient at highest risk for?",
    options: [
      "Pneumothorax",
      "Acute Respiratory Distress Syndrome (ARDS)",
      "Pulmonary Hypertension",
      "Lung Cancer"
    ],
    correctAnswer: 1,
    rationale: "A pulmonary contusion (bruised lung) often progresses to ARDS within 24-48 hours due to inflammatory changes and fluid shifts.",
    category: "Critical Care"
  },
  {
    id: 31,
    text: "Which laboratory value is most important to monitor in a patient receiving Heparin for a pulmonary embolism?",
    options: [
      "PT/INR",
      "aPTT",
      "Platelet count",
      "Both aPTT and Platelet count"
    ],
    correctAnswer: 3,
    rationale: "aPTT monitors Heparin's effectiveness, and Platelet count is monitored to detect Heparin-Induced Thrombocytopenia (HIT).",
    category: "Pharmacology"
  },
  {
    id: 32,
    text: "A patient presents with 'Pink Puffing', a barrel chest, and extreme dyspnea. This is most characteristic of:",
    options: [
      "Chronic Bronchitis",
      "Emphysema",
      "Asthma",
      "Pneumonia"
    ],
    correctAnswer: 1,
    rationale: "Emphysema patients are often called 'Pink Puffers' because they maintain oxygen levels by hyperventilating (puffing) and typically have a barrel chest.",
    category: "COPD"
  },
  {
    id: 33,
    text: "What is the priority nursing intervention when a patient's pulse oximeter reads 82%?",
    options: [
      "Re-position the sensor on a different finger",
      "Call the healthcare provider immediately",
      "Assess the patient's respiratory effort and skin color",
      "Start 4L of oxygen via nasal cannula"
    ],
    correctAnswer: 2,
    rationale: "Always assess the patient FIRST. The low reading could be a technical error (cold hands, polish) or a true clinical emergency.",
    category: "Nursing Care"
  },
  {
    id: 34,
    text: "Which of the following is a late sign of hypoxia?",
    options: [
      "Restlessness",
      "Tachycardia",
      "Cyanosis",
      "Anxiety"
    ],
    correctAnswer: 2,
    rationale: "Restlessness, tachycardia, and anxiety are early signs of hypoxia. Cyanosis and bradycardia are late signs.",
    category: "Assessment"
  },
  {
    id: 35,
    text: "A nurse is teaching a patient how to use an Incentive Spirometer. Which instruction is correct?",
    options: [
      "'Exhale forcefully into the mouthpiece.'",
      "'Inhale slowly and deeply, holding the breath for 3-5 seconds.'",
      "'Use it once every 4 hours while awake.'",
      "'Keep the ball at the highest possible point for as long as you can.'"
    ],
    correctAnswer: 1,
    rationale: "The goal is slow, deep inhalation (not exhalation) to expand the alveoli. It should be used 10 times every hour while awake.",
    category: "Procedures"
  },
  {
    id: 36,
    text: "Which chest tube finding suggests that the lung has fully re-expanded?",
    options: [
      "Continuous bubbling in the suction control chamber",
      "Cessation of tidaling in the water seal chamber",
      "An increase in bright red drainage",
      "Intermittent bubbling in the water seal chamber"
    ],
    correctAnswer: 1,
    rationale: "Tidaling stops when the lung is fully re-expanded or if there is an obstruction in the tube.",
    category: "Chest Tubes"
  },
  {
    id: 37,
    text: "A patient with a trach should have which equipment at the bedside at all times?",
    options: [
      "An extra tracheostomy tube of the same size and one size smaller",
      "A suture removal kit",
      "A container of sterile water",
      "An incentive spirometer"
    ],
    correctAnswer: 0,
    rationale: "Emergency equipment for trach patients MUST include spare tubes (same size and one size smaller) in case of accidental decannulation.",
    category: "Safety"
  },
  {
    id: 38,
    text: "When assessing a patient with Pneumonia, the nurse notes 'Egophony'. This sounds like:",
    options: [
      "The letter 'A' sounding like 'E'",
      "The letter 'E' sounding like 'A'",
      "Whistling during inspiration",
      "Coarse rattling during expiration"
    ],
    correctAnswer: 1,
    rationale: "Egophony is when the spoken 'E' sounds like an 'A' through the stethoscope, indicating lung consolidation.",
    category: "Assessment"
  },
  {
    id: 39,
    text: "Which medication is typically the first-line treatment for an acute asthma attack?",
    options: [
      "Salmeterol",
      "Albuterol",
      "Prednisone",
      "Montelukast"
    ],
    correctAnswer: 1,
    rationale: "Albuterol is a short-acting beta agonist (SABA) and is used for rapid bronchodilation during an attack.",
    category: "Pharmacology"
  },
  {
    id: 40,
    text: "What is a 'Shift to the Left' in a WBC differential indicative of?",
    options: [
      "Viral infection",
      "Resolution of an infection",
      "Acute bacterial infection (increase in immature neutrophils)",
      "Allergic reaction"
    ],
    correctAnswer: 2,
    rationale: "A 'left shift' means the bone marrow is releasing immature neutrophils (bands) to fight a severe bacterial infection.",
    category: "Diagnostics"
  },
  {
    id: 41,
    text: "Which of the following is a priority nursing action for a patient with Flail Chest?",
    options: [
      "Apply a tight chest wrap",
      "Administer pain medication to prevent splinting and promote deep breathing",
      "Encourage the patient to lay on the unaffected side",
      "Restrict fluid intake to prevent edema"
    ],
    correctAnswer: 1,
    rationale: "Pain management is crucial to allow the patient to breathe deeply and prevent atelectasis/pneumonia. Splinting with a wrap is no longer recommended.",
    category: "Critical Care"
  },
  {
    id: 42,
    text: "A patient with pulmonary edema is prescribed Morphine. What is the primary reason for this?",
    options: [
      "To treat excruciating chest pain",
      "To decrease preload and anxiety",
      "To increase heart rate",
      "To dry up respiratory secretions"
    ],
    correctAnswer: 1,
    rationale: "Morphine acts as a vasodilator, reducing preload/afterload and decreasing the workload of the heart in pulmonary edema, while also reducing anxiety.",
    category: "Pharmacology"
  },
  {
    id: 43,
    text: "Which finding should indicate to the nurse that a patient's pneumothorax is worsening into a tension pneumothorax?",
    options: [
      "Increase in heart rate from 80 to 90 bpm",
      "New onset of tracheal deviation to the opposite side",
      "Oxygen saturation decrease from 98% to 94%",
      "Small amount of bubbling in the water seal chamber"
    ],
    correctAnswer: 1,
    rationale: "Tracheal deviation is a classic, late sign of tension pneumothorax and is a life-threatening emergency.",
    category: "Critical Care"
  },
  {
    id: 44,
    text: "A nurse is teaching a patient about a Thoracentesis. What is the correct positioning during the procedure?",
    options: [
      "Supine with the head of the bed flat",
      "Sitting on the edge of the bed leaning over a bedside table",
      "Prone with a pillow under the abdomen",
      "Side-lying on the affected side"
    ],
    correctAnswer: 1,
    rationale: "Leaning over the bedside table spreads the ribs and allows for easier access to the pleural space.",
    category: "Procedures"
  },
  {
    id: 45,
    text: "Which of the following is an expected side effect of Rifampin for TB treatment?",
    options: [
      "Peripheral neuropathy",
      "Orange discoloration of urine and tears",
      "Ototoxicity (hearing loss)",
      "Vision changes (blurred vision)"
    ],
    correctAnswer: 1,
    rationale: "Rifampin naturally turns body fluids (urine, sweat, tears) orange. This is harmless but should be taught to the patient.",
    category: "Pharmacology"
  },
  {
    id: 46,
    text: "In a patient with ARDS, the nurse notes 'Refractory Hypoxemia'. This means:",
    options: [
      "PaO2 improves significantly with oxygen therapy",
      "PaO2 remains low despite high levels of oxygen administration",
      "The patient is breathing too fast",
      "The CO2 level is dangerously high"
    ],
    correctAnswer: 1,
    rationale: "Refractory hypoxemia is a hallmark of ARDS—the patient's oxygen level does not respond to supplemental oxygen.",
    category: "Pathology"
  },
  {
    id: 47,
    text: "Which patient should the nurse see FIRST?",
    options: [
      "A patient with COPD whose SpO2 is 88%",
      "A patient post-op day 1 who is reluctant to use their incentive spirometer",
      "A patient with a history of asthma who is now exhibiting a 'silent chest'",
      "A patient with pneumonia who has a temperature of 101.5 F"
    ],
    correctAnswer: 2,
    rationale: "A 'silent chest' in an asthmatic means severe airway obstruction and no air movement—it is a respiratory arrest precursor.",
    category: "Prioritization"
  },
  {
    id: 48,
    text: "A patient is on a ventilator and the 'Low Pressure' alarm sounds. The nurse should check for:",
    options: [
      "Secretions in the airway",
      "The patient biting the tube",
      "A disconnection or leak in the circuit",
      "Increased lung resistance"
    ],
    correctAnswer: 2,
    rationale: "Low pressure alarms indicate a loss of connection or a leak.",
    category: "Critical Care"
  },
  {
    id: 49,
    text: "Which respiratory rate is most indicative of respiratory distress in a newborn?",
    options: [
      "RR of 40 breaths/min",
      "RR of 55 breaths/min",
      "RR of 75 breaths/min",
      "RR of 30 breaths/min"
    ],
    correctAnswer: 2,
    rationale: "Normal newborn RR is 30-60. A rate of 75 (tachypnea) is a sign of distress.",
    category: "Pediatrics"
  },
  {
    id: 50,
    text: "What is the primary pathophysiology of Cystic Fibrosis?",
    options: [
      "Destruction of the alveolar walls",
      "Defective chloride channels leading to thick, sticky mucus",
      "Inflammation of the bronchioles",
      "Allergic reaction to dust"
    ],
    correctAnswer: 1,
    rationale: "CF is a genetic disorder affecting chloride transport, causing thick mucus to block the lungs and pancreas.",
    category: "Pathology"
  },
  {
    id: 51,
    text: "A patient with a pulmonary embolism is on Heparin infusion. Which medication is the reversal agent for Heparin?",
    options: ["Vitamin K", "Protamine Sulfate", "Naloxone", "Flumazenil"],
    correctAnswer: 1,
    rationale: "Protamine sulfate is the antidote for Heparin overdose.",
    category: "Pharmacology"
  },
  {
    id: 52,
    text: "Which clinical finding in a 2-year-old child should indicate to the nurse the immediate need for a physician?",
    options: ["Temperature of 101 F", "Frequent coughing", "Nasal flaring and intercostal retractions", "Decreased appetite"],
    correctAnswer: 2,
    rationale: "Nasal flaring and retractions are signs of severe respiratory distress in children.",
    category: "Pediatrics"
  },
  {
    id: 53,
    text: "A patient is scheduled for a V/Q scan. This test assesses for:",
    options: ["Lung volume", "Blood flow and ventilation of the lungs", "Tumor growth", "Bacterial infection"],
    correctAnswer: 1,
    rationale: "A V/Q scan measures both airflow (ventilation) and blood flow (perfusion) to detect mismatches, commonly used for PE.",
    category: "Diagnostics"
  },
  {
    id: 54,
    text: "Which of the following is a symptom of Theophylline toxicity?",
    options: ["Bradycardia", "Constipation", "Seizures and tachycardia", "Extreme lethargy"],
    correctAnswer: 2,
    rationale: "Theophylline is a stimulant; toxicity signs include anxiety, tachycardia, and seizures.",
    category: "Pharmacology"
  },
  {
    id: 55,
    text: "What is the priority intervention for a patient with a massive hemothorax?",
    options: ["Pain management", "Oxygen administration", "Preparation for chest tube insertion", "Starting IV antibiotics"],
    correctAnswer: 2,
    rationale: "Hemothorax (blood in pleural space) requires drainage via a chest tube to allow the lung to re-expand.",
    category: "Nursing Care"
  },
  {
    id: 56,
    text: "A nurse is checking the water seal chamber of a chest tube. Why is 'tidaling' important?",
    options: ["It indicates an air leak", "It shows the system is attached to suction", "It indicates the system is patent and responds to pressure changes", "It means the drainage is excessive"],
    correctAnswer: 2,
    rationale: "Tidaling (movement of fluid with breathing) confirms the tube is not blocked and is reflecting pleural pressure changes.",
    category: "Chest Tubes"
  },
  {
    id: 57,
    text: "A patient is admitted with Epiglottitis. Which procedure is CONTRAINDICATED?",
    options: ["Obtaining a portable X-ray", "Assessing the throat with a tongue depressor", "Administering IV steroids", "Providing humidified oxygen"],
    correctAnswer: 1,
    rationale: "Assessing the throat with a tongue depressor can trigger laryngospasm and complete airway obstruction in epiglottitis.",
    category: "Pediatrics"
  },
  {
    id: 58,
    text: "What is the primary goal of PEEP (Positive End-Expiratory Pressure) in mechanical ventilation?",
    options: ["To decrease the work of breathing", "To keep the alveoli open at the end of expiration", "To increase the heart rate", "To remove CO2 faster"],
    correctAnswer: 1,
    rationale: "PEEP prevents alveolar collapse (atelectasis) and improves gas exchange by keeping alveoli open during expiration.",
    category: "Critical Care"
  },
  {
    id: 59,
    text: "Which patient is at highest risk for developing Nosocomial (Hospital-Acquired) Pneumonia?",
    options: ["A patient with a history of asthma", "A patient on a mechanical ventilator", "A patient with a broken leg", "A patient post-op for a skin biopsy"],
    correctAnswer: 1,
    rationale: "Ventilator-Associated Pneumonia (VAP) is a major risk for patients on mechanical ventilation.",
    category: "Safety"
  },
  {
    id: 60,
    text: "Which finding is expected when palpating the chest of a patient with Pneumothorax?",
    options: ["Increased tactile fremitus", "Decreased or absent tactile fremitus", "Moist skin", "Crackling under the skin (subcutaneous emphysema)"],
    correctAnswer: 3,
    rationale: "Crepitus (subcutaneous emphysema) is air trapped under the skin, common in patients with a pneumothorax or chest tube issues.",
    category: "Assessment"
  },
  {
    id: 61,
    text: "A patient with COPD has a PaO2 of 58 mmHg. Which delivery method should the nurse use first?",
    options: ["100% Non-rebreather mask", "2L Nasal Cannula", "Simple face mask at 10L", "Venturi mask at 40%"],
    correctAnswer: 3,
    rationale: "The Venturi mask provides the most precise concentration of oxygen, which is critical for COPD patients.",
    category: "COPD"
  },
  {
    id: 62,
    text: "A nurse is caring for a patient after a Laryngectomy. Which is the highest priority?",
    options: ["Communication via a writing board", "Nutrition via NG tube", "Ensuring airway patency and suctioning", "Administering pain meds"],
    correctAnswer: 2,
    rationale: "Airway is ALWAYS the priority, especially after head/neck surgery.",
    category: "Prioritization"
  },
  {
    id: 63,
    text: "What is the typical incubation period for Tuberculosis?",
    options: ["2-3 days", "1-2 weeks", "2-10 weeks", "6 months"],
    correctAnswer: 2,
    rationale: "It takes about 2 to 10 weeks for a person to develop a positive skin test after exposure to TB.",
    category: "Disorders"
  },
  {
    id: 64,
    text: "Which assessment finding is a classic sign of 'Chronic Bronchitis' (Blue Bloater)?",
    options: ["Barrel chest and thin appearance", "Cyanosis and peripheral edema", "Sharp chest pain on inspiration", "Wheezing only during exercise"],
    correctAnswer: 1,
    rationale: "Blue Bloaters (Chronic Bronchitis) often have cyanosis and fluid retention (bloating) due to right-sided heart failure.",
    category: "COPD"
  },
  {
    id: 65,
    text: "A patient has a positive PPD (Mantoux) test. Does this mean they have active TB?",
    options: ["Yes, they need immediate isolation", "No, it only means they have been exposed to TB", "Yes, they need 6 months of antibiotics", "No, it means they are immune to TB"],
    correctAnswer: 1,
    rationale: "A positive PPD indicates exposure; a chest X-ray and sputum culture are needed to confirm active disease.",
    category: "Diagnostics"
  },
  {
    id: 66,
    text: "What is the medication of choice for 'Status Asthmaticus' that is not responding to Albuterol?",
    options: ["Oral Prednisone", "IV Corticosteroids and Epinephrine", "Inhaled Fluticasone", "Oral Montelukast"],
    correctAnswer: 1,
    rationale: "Status asthmaticus is an emergency requiring potent anti-inflammatories and possibly epinephrine if severe.",
    category: "Pharmacology"
  },
  {
    id: 67,
    text: "Which lung sound is most commonly heard in a patient with localized obstruction (like a foreign body)?",
    options: ["Diffuse crackles", "Localized wheeze or stridor", "Pleural friction rub", "Normal breath sounds"],
    correctAnswer: 1,
    rationale: "Obstruction in a large airway causes localized whistling (wheeze) or high-pitched stridor.",
    category: "Assessment"
  },
  {
    id: 68,
    text: "A patient on a ventilator is 'fighting' the machine. What might the nurse suspect?",
    options: ["The patient is ready to be extubated", "Hypoxia, pain, or anxiety", "The ventilator is malfunctioning", "The patient is having a stroke"],
    correctAnswer: 1,
    rationale: "Fighting the ventilator often indicates the patient is struggling for air (hypoxia) or in distress.",
    category: "Critical Care"
  },
  {
    id: 69,
    text: "What is the primary intervention for a 'Sucking' chest wound (Open Pneumothorax)?",
    options: ["Apply a dry sterile dressing", "Apply an occlusive dressing taped on 3 sides", "Prepare for immediate intubation", "Apply pressure with a heavy object"],
    correctAnswer: 1,
    rationale: "An occlusive dressing taped on 3 sides allows air out but not in (flutter valve).",
    category: "Nursing Care"
  },
  {
    id: 70,
    text: "Which laboratory finding is typical in a patient with Chronic COPD?",
    options: ["Low hemoglobin level", "Secondary Polycythemia (High RBC count)", "Low WBC count", "High platelet count"],
    correctAnswer: 1,
    rationale: "The body produces more RBCs (polycythemia) in response to chronic hypoxia to carry more oxygen.",
    category: "Diagnostics"
  },
  {
    id: 71,
    text: "A patient with Empyema has what in their pleural space?",
    options: ["Air", "Blood", "Pus", "Serous fluid"],
    correctAnswer: 2,
    rationale: "Empyema is the collection of infected fluid (pus) in the pleural space.",
    category: "Disorders"
  },
  {
    id: 72,
    text: "Which medication should be avoided in a patient with a history of asthma?",
    options: ["Acetaminophen", "Non-selective Beta-blockers (like Propranolol)", "Penicillin", "Calcium channel blockers"],
    correctAnswer: 1,
    rationale: "Non-selective beta-blockers can cause bronchoconstriction by blocking Beta-2 receptors in the lungs.",
    category: "Pharmacology"
  },
  {
    id: 73,
    text: "What is the 'Allen Test' used for in nursing?",
    options: ["To check for deep vein thrombosis", "To assess arterial blood supply to the hand before an ABG", "To check neurological status", "To test for tuberculosis exposure"],
    correctAnswer: 1,
    rationale: "The Allen test ensures the ulnar artery provides enough collateral circulation before the radial artery is stuck for an ABG.",
    category: "Procedures"
  },
  {
    id: 74,
    text: "Which of the following is a priority intervention during a massive Pulmonary Embolism?",
    options: ["Starting oral anticoagulants", "Bolus IV fluids and vasopressors for hypotension", "Frequent ambulation", "Daily weights"],
    correctAnswer: 1,
    rationale: "Hemodynamic stability (BP) is crucial in a large PE because it strains the right heart.",
    category: "Critical Care"
  },
  {
    id: 75,
    text: "A patient with a chest tube has 150ml of drainage in the first hour. What is the nurse's priority?",
    options: ["Document the finding", "Clamp the tube", "Notify the healthcare provider", "Lower the drainage system"],
    correctAnswer: 2,
    rationale: "Drainage > 100ml/hr in a chest tube is excessive and could indicate hemorrhage.",
    category: "Nursing Care"
  },
  {
    id: 76,
    text: "Which type of diet is best for a patient with COPD?",
    options: ["High carbohydrate, low fat", "Low protein, high calorie", "High protein, high calorie, small frequent meals", "Low sodium, low fiber"],
    correctAnswer: 2,
    rationale: "COPD patients use a lot of energy to breathe; high protein and calorie intake is essential to prevent weight loss.",
    category: "Nutrition"
  },
  {
    id: 77,
    text: "A nurse is teaching about 'Huff Coughing'. What is the goal?",
    options: ["To strengthen the abdominal muscles", "To clear secretions while minimizing airway collapse", "To increase the heart rate", "To prevent snoring"],
    correctAnswer: 1,
    rationale: "Huff coughing is more effective and less exhausting than regular coughing for clearing mucus in COPD/CF.",
    category: "Nursing Care"
  },
  {
    id: 78,
    text: "What is the 'Currant Jelly' sputum characteristic of?",
    options: ["Asthma", "Klebsiella Pneumonia", "Pulmonary Edema", "Tuberculosis"],
    correctAnswer: 1,
    rationale: "Thick, bloody 'currant jelly' sputum is a classic sign of Klebsiella infection.",
    category: "Assessment"
  },
  {
    id: 79,
    text: "Which assessment finding in a patient with a rib fracture is most concerning?",
    options: ["Ecchymosis over the fracture site", "Paradoxical chest wall movement", "Pain on inspiration", "Crepitus near the injury"],
    correctAnswer: 1,
    rationale: "Paradoxical movement (one part goes in while the rest goes out) indicates a Flail Chest, a severe injury.",
    category: "Critical Care"
  },
  {
    id: 80,
    text: "Which drug is used for long-term control of asthma, not for acute attacks?",
    options: ["Albuterol", "Epinephrine", "Salmeterol", "Ipratropium"],
    correctAnswer: 2,
    rationale: "Salmeterol is a Long-Acting Beta Agonist (LABA) and should never be used as a rescue inhaler.",
    category: "Pharmacology"
  },
  {
    id: 81,
    text: "A patient with a tracheostomy is being suctioned. The nurse should apply suction for no more than:",
    options: ["5 seconds", "10-15 seconds", "30 seconds", "1 minute"],
    correctAnswer: 1,
    rationale: "Prolonged suctioning causes hypoxia and vagal stimulation.",
    category: "Procedures"
  },
  {
    id: 82,
    text: "Which lab result confirms 'hypercapnic' respiratory failure?",
    options: ["PaCO2 < 35 mmHg", "PaCO2 > 45-50 mmHg", "PaO2 < 60 mmHg", "HCO3 < 22 mEq/L"],
    correctAnswer: 1,
    rationale: "Hypercapnic failure is defined by high CO2 (failure to ventilate).",
    category: "Diagnostics"
  },
  {
    id: 83,
    text: "Which sound is heard over the trachea during normal breathing?",
    options: ["Vesicular", "Bronchial", "Bronchovesicular", "Crackles"],
    correctAnswer: 1,
    rationale: "Bronchial sounds are high-pitched and loud, normally heard only over the trachea.",
    category: "Assessment"
  },
  {
    id: 84,
    text: "A patient with Pneumothorax has a chest tube. If the water seal chamber stops tidaling and there's no bubbling, what is the most likely reason?",
    options: ["There is a large air leak", "The lung has re-expanded", "The patient is breathing too fast", "The suction is too low"],
    correctAnswer: 1,
    rationale: "Stopping of tidaling means the plural space is no longer communicating with the tube (either re-expanded or blocked).",
    category: "Chest Tubes"
  },
  {
    id: 85,
    text: "Which of the following describes 'Kussmaul' respirations?",
    options: ["Slow and shallow", "Deep, rapid, and gasping", "Periodic breathing with periods of apnea", "Normal breathing pattern"],
    correctAnswer: 1,
    rationale: "Kussmaul breathing is the body's way of blowing off CO2 in metabolic acidosis (like DKA).",
    category: "Assessment"
  },
  {
    id: 86,
    text: "What is the priority for a patient in 'Anaphylactic' shock?",
    options: ["Administering IV fluids", "Administering Epinephrine IM", "Starting an antibiotic", "Ordering a chest X-ray"],
    correctAnswer: 1,
    rationale: "Epinephrine is the first-line treatment to reverse airway swelling and hypotension in anaphylaxis.",
    category: "Prioritization"
  },
  {
    id: 87,
    text: "Which position is best for a patient who just had a Right Pneumonectomy?",
    options: ["Lying on the left side", "Lying on the right side", "Flat on back", "Trendelenburg"],
    correctAnswer: 1,
    rationale: "Lay the patient on the OPERATIVE side to allow the remaining lung to fully expand and prevent fluid from shifting.",
    category: "Nursing Care"
  },
  {
    id: 88,
    text: "Which of the following is a sign of 'Oxygen Toxicity'?",
    options: ["Increased alertfulness", "Nasal congestion and sore throat", "Substernal chest pain and dyspnea", "Improved vision"],
    correctAnswer: 2,
    rationale: "Chronic high levels of O2 can cause lung damage (toxicity), leading to inflammation and pain.",
    category: "Safety"
  },
  {
    id: 89,
    text: "What is the primary function of the 'Cilia' in the respiratory tract?",
    options: ["To exchange gases", "To produce mucus", "To move trapped particles and mucus upward", "To detect odors"],
    correctAnswer: 2,
    rationale: "Cilia are part of the mucociliary escalator that cleans the airways.",
    category: "Anatomy"
  },
  {
    id: 90,
    text: "Which clinical finding in a patient with a chest tube requires immediate intervention?",
    options: ["Dark red drainage of 50ml in an hour", "Constant bubbling in the water seal chamber", "Tidaling with breaths", "Pain at the insertion site"],
    correctAnswer: 1,
    rationale: "Constant bubbling means a leak. Intermittent bubbling is normal for a pneumothorax.",
    category: "Chest Tubes"
  },
  {
    id: 91,
    text: "A patient with Asthma should be taught to avoid which type of environmental trigger?",
    options: ["Large crowds", "Cold air and smoke", "High altitude", "Bright lights"],
    correctAnswer: 1,
    rationale: "Irritants like smoke and cold air cause bronchospasm in asthma patients.",
    category: "Nursing Care"
  },
  {
    id: 92,
    text: "What is the significance of 'Tactile Fremitus' being increased over a specific area?",
    options: ["Presence of air (pneumothorax)", "Presence of fluid or consolidation (pneumonia)", "Normal finding", "Indicates a healthy lung"],
    correctAnswer: 1,
    rationale: "Vibration travels better through solid/fluid than air. Increased fremitus = consolidation.",
    category: "Assessment"
  },
  {
    id: 93,
    text: "A patient is taking Guaifenesin. What is the most important teaching point?",
    options: ["Limit fluids", "Increase fluid intake", "Take only at bedtime", "It will cause drowsiness"],
    correctAnswer: 1,
    rationale: "Expectorants work better when the patient is well-hydrated to help thin the mucus.",
    category: "Pharmacology"
  },
  {
    id: 94,
    text: "What is a 'Vagally' mediated response to suctioning?",
    options: ["Hypertension", "Bradycardia", "Hyperglycemia", "Fever"],
    correctAnswer: 1,
    rationale: "Stimulating the vagus nerve in the airway can significantly drop the heart rate.",
    category: "Safety"
  },
  {
    id: 95,
    text: "A nurse is assessing a patient with ARDS. Which breath sounds are typically heard in the early stages?",
    options: ["Wheezing", "Clear breath sounds", "Coarse crackles", "Fine crackles"],
    correctAnswer: 1,
    rationale: "ARDS often starts with clear breath sounds, even while the patient is severely distressed.",
    category: "Assessment"
  },
  {
    id: 96,
    text: "Which of the following is a classic sign of 'Carbon Monoxide' poisoning?",
    options: ["Cyanosis", "Cherry-red skin color", "Jaundice", "Pallor"],
    correctAnswer: 1,
    rationale: "CO poisoning can cause a misleadingly healthy 'cherry red' appearance.",
    category: "Safety"
  },
  {
    id: 97,
    text: "Which oxygen delivery device provides the highest FiO2?",
    options: ["Nasal Cannula", "Simple face mask", "Non-rebreather mask", "Venturi mask"],
    correctAnswer: 2,
    rationale: "A non-rebreather can provide up to 90-100% oxygen.",
    category: "Procedures"
  },
  {
    id: 98,
    text: "What is the priority for a patient who has just been extubated?",
    options: ["Starting oral fluids", "Monitoring for stridor and respiratory effort", "Walking the patient", "Giving an incentive spirometer"],
    correctAnswer: 1,
    rationale: "Stridor indicates post-extubation laryngeal edema, a life-threatening airway issue.",
    category: "Prioritization"
  },
  {
    id: 99,
    text: "Which clinical finding confirms 'Respiratory Acidosis'?",
    options: ["pH 7.42, PaCO2 40", "pH 7.30, PaCO2 55", "pH 7.48, PaCO2 30", "pH 7.32, HCO3 18"],
    correctAnswer: 1,
    rationale: "Low pH + High CO2 = Respiratory Acidosis.",
    category: "Diagnostics"
  },
  {
    id: 100,
    text: "A patient with Emphysema should be taught that 'Pursed-Lip Breathing' does what?",
    options: ["Increases the heart rate", "Decreases the volume of the lungs", "Helps keep the airways open for exhalation", "Prevents infection"],
    correctAnswer: 2,
    rationale: "Pursed-lip breathing maintains positive airway pressure, preventing premature collapse of bronchioles.",
    category: "COPD"
  }
];
