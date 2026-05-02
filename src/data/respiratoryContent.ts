export interface StudySection {
  id: string;
  title: string;
  category: 'Anatomy' | 'Physiology' | 'Assessment' | 'Diagnostics' | 'Disorders' | 'Pharmacology' | 'NCLEX Tips';
  content: string;
  tips: string[];
}

export const respiratoryContent: StudySection[] = [
  {
    id: 'upper-anatomy',
    title: 'Upper Respiratory Anatomy',
    category: 'Anatomy',
    content: `The upper respiratory system is the first line of defense. 
    1. Nose & Sinuses: Filters, warms, and humidifies air. 
    2. Pharynx: Shared pathway for air and food (Nasopharynx, Oropharynx, Laryngopharynx).
    3. Larynx: The 'Voice Box'. Critical for protecting the airway during swallowing via the Epiglottis.
    4. Trachea: The windpipe. C-shaped cartilaginous rings prevent collapse. Lined with ciliated mucosa (the mucociliary escalator).`,
    tips: [
      'NCLEX Priority: The Right Mainstem Bronchus is shorter, wider, and straighter than the left. Aspiration and ET tube misplacement are most common on the RIGHT side.',
      'Always assess for gag reflex in patients who have had local anesthesia to the throat (Post-bronchoscopy).',
      'The Carina is highly sensitive; touching it during suctioning triggers vigorous coughing.'
    ]
  },
  {
    id: 'abg-mastery',
    title: 'Advanced ABG Interpretation',
    category: 'Diagnostics',
    content: `ABGs are the definitive measurement of gas exchange. 
    Normal Values: 
    - pH: 7.35 - 7.45
    - PaCO2: 35 - 45 mmHg (The 'Respiratory' component)
    - HCO3: 22 - 26 mEq/L (The 'Metabolic' component)
    - PaO2: 80 - 100 mmHg
    - SaO2: 95% - 100%

    Compensation States:
    - Uncompensated: pH is abnormal, and ONLY one other value is abnormal.
    - Partially Compensated: pH is abnormal, and BOTH PaCO2 and HCO3 are abnormal.
    - Fully Compensated: pH is within normal range, but both PaCO2 and HCO3 are abnormal.`,
    tips: [
      'ROME: Respiratory Opposite (pH ↓ / CO2 ↑ = Acidosis), Metabolic Equal (pH ↓ / HCO3 ↓ = Acidosis).',
      'Respiratory Acidosis: Caused by HYPOventilation (COPD, Narcotics, Sleep Apnea). Treatment: Improve ventilation/respirations.',
      'Respiratory Alkalosis: Caused by HYPERventilation (Anxiety, Pain, PE). Treatment: Breathe into paper bag / slow down breathing.',
      'Metabolic Acidosis: Caused by DKA, Renal Failure, Diarrhea. Treatment: Treat the underlying cause (Insulin for DKA).',
      'Metabolic Alkalosis: Caused by Vomiting, NG Suction, Antacids/Bicarb excess.'
    ]
  },
  {
    id: 'copd-deep-dive',
    title: 'COPD: Emphysema & Chronic Bronchitis',
    category: 'Disorders',
    content: `COPD is a progressive, irreversible airflow limitation.
    1. Emphysema ('Pink Puffer'): Damage to distal alveoli. Hyperinflation leading to 'Barrel Chest'. Increased CO2 retention, but pink skin due to compensatory tachypnea.
    2. Chronic Bronchitis ('Blue Bloater'): Inflammation and mucus hypersecretion. Chronic productive cough. Cyanosis and right-sided heart failure (Cor Pulmonale).

    Nursing Care Focus:
    - Nutrition: High calorie, low carb (CO2 is a byproduct of carb metabolism), small frequent meals.
    - Breathing: Pursed-lip breathing (prevents airway collapse), Diaphragmatic breathing.
    - Fluids: 2-3L per day (unless contraindicated by HF) to thin secretions.`,
    tips: [
      'Hypoxic Drive: In late-stage COPD, high levels of CO2 no longer trigger breathing. The drive comes from LOW oxygen. Do not over-oxygenate; maintain SpO2 88-92% typically.',
      'Assessment: Observe for clubbing of fingers (sign of chronic hypoxia).',
      'Vaccination: Encourage annual Flu vaccine and Pneumococcal vaccine.'
    ]
  },
  {
    id: 'asthma-emergency',
    title: 'Asthma & Status Asthmaticus',
    category: 'Disorders',
    content: `Asthma is a reversible airway obstruction caused by inflammation and hyperresponsiveness.
    Key Triggers: Allergens, Exercise, Cold Air, NSAIDs/Beta-Blockers (huge NCLEX trap).

    Status Asthmaticus: A severe, life-threatening attack that does not respond to conventional treatment.
    Clinical Manifestation: Use of accessory muscles, extreme wheezing, labored breathing.
    ! DANGER: The 'Silent Chest' - When a patient who was wheezing suddenly stops, but is still in distress, it means NO air is moving. This is a medical emergency.`,
    tips: [
      'Peak Flow Meter: Used at home. Green (80-100%), Yellow (50-80% - use rescue), Red (<50% - emergency).',
      'Education: Inhaled corticosteroids (Fluticasone) are NOT for rescue. Albuterol is for rescue.',
      'Always use a spacer with MDIs to ensure medication reaches the lower airways.'
    ]
  },
  {
    id: 'pneumothorax-management',
    title: 'Pneumothorax & Chest Tube Nursing',
    category: 'Disorders',
    content: `Pneumothorax is air in the pleural space. Tension Pneumothorax is a medical emergency where pressure shifts the heart (Mediastinal shift) and compresses the great vessels.

    Chest Tube Management:
    - Drainage System: Keep below the level of the chest. Ensure no kinks.
    - Water Seal Chamber: Check for 'Tidaling' (fluid rises with inspiration, falls with expiration).
    - Suction Control Chamber: Gentle bubbling is normal.
    - Air Leak Check: Continuous bubbling in the water seal chamber = LEAK.`,
    tips: [
      'If the chest tube is disconnected from the system: Submerge the end in 2cm of sterile water to create a temporary water seal.',
      'If the chest tube is pulled out of the chest: Cover the site with an OCCLUSIVE dressing (Vaseline gauze) taped on 3 sides.',
      'Never clamp a chest tube without a specific order; it can cause a tension pneumothorax.'
    ]
  },
  {
    id: 'pharmacology-advanced',
    title: 'Respiratory Pharmacology Matrix',
    category: 'Pharmacology',
    content: `1. Bronchodilators:
       - Beta-2 Agonists: Albuterol (Rescue), Salmeterol (Long-acting). Side effects: Tachycardia, tremors.
       - Anticholinergics: Ipratropium. Dries up secretions.
       - Methylxanthines: Theophylline (Therapeutic range 10-20 mcg/mL). Toxicity: Seizures, Tachycardia.

    2. Anti-inflammatories:
       - Corticosteroids: Fluticasone (Inhaled), Methylprednisolone (IV).
       - Leukotriene Modifiers: Montelukast. Take in the evening.

    3. Other:
       - Expectorants: Guaifenesin. Thin secretions. Use with lots of water.
       - Mucolytics: Acetylcysteine. Used for CF and Tylenol overdose. Smells like rotten eggs.`,
    tips: [
      'Inhaler order: Use the Bronchodilator FIRST to open the door, then follow with the Steroid.',
      'Oral Hygiene: ALWAYS rinse the mouth after using a steroid inhaler to prevent oral candidiasis (Thirush).',
      'Avoid Cough Suppressants for patients with wet, productive coughs (Pneumonia).'
    ]
  },
  {
    id: 'oxygen-systems',
    title: 'Oxygen Delivery & Nursing Care',
    category: 'Assessment',
    content: `Oxygen was a medication and requires a prescription. However, in an emergency, the nurse provides oxygen first and gets the order later.
    
    1. Nasal Cannula: 1-6 L/min (24-44% FiO2). Humidify if >4L/min.
    2. Simple Face Mask: 5-8 L/min (40-60% FiO2).
    3. Venturi Mask: 2-10 L/min (24-50% FiO2). PROVIDES PRECISE CONCENTRATIONS. Best for COPD.
    4. Non-rebreather: 10-15 L/min (60-90% FiO2). Reservoir bag must be inflated before use.
    5. High-Flow Nasal Cannula: Up to 60 L/min. Optimized for severe failure.`,
    tips: [
      'NCLEX: The non-rebreather provides the highest FiO2 concentration for the spontaneously breathing patient.',
      'Monitor skin integrity behind ears and under the nose for pressure injuries from tubing.',
      'Ensure "No Smoking" signs are present and no oil-based lubricants (Vaseline) are used on the patient\'s face.'
    ]
  },
  {
    id: 'ards-critical',
    title: 'ARDS: The Critical Care Challenge',
    category: 'Disorders',
    content: `Acute Respiratory Distress Syndrome (ARDS) is a form of sudden, progressive respiratory failure.
    - Pathophysiology: Alveolar-capillary membrane damage leads to fluid leaking into alveoli.
    - Hallmark: Refractory Hypoxemia (low SpO2 despite 100% O2).
    - CXR: "White-out" or "Ground glass" appearance.
    
    Nursing Priority: 
    - Prone Positioning (lying on stomach) to recruit posterior alveoli and improve oxygenation.
    - PEEP (Positive End Expiratory Pressure) to prevent alveolar collapse.`,
    tips: [
      'ARDS is NOT a primary disease; it is always secondary to an insult (Sepsis, Trauma, Aspiration, Pancreatitis).',
      'Monitor for Barotrauma (lung rupture) caused by high PEEP settings on the ventilator.',
      'Frequently assess plateau pressure on the ventilator.'
    ]
  },
  {
    id: 'nclex-gold-tips',
    title: 'NCLEX Respiratory Board Review Tips',
    category: 'Assessment',
    content: `Final high-yield points for your exam:
    1. AR airway: If a patient is in distress, ALWAYS sit them up FIRST (High-Fowler's).
    2. Suctioning: Never suction for >15 seconds. Pre-oxygenate with 100% O2 for at least 30 seconds.
    3. Tracheostomy Care: Keep an extra trach of the SAME size and one size SMALLER at the bedside.
    4. Pulmonary Embolism: Look for "Impending Doom" or sudden sharp chest pain.
    5. Pneumothorax: Tracheal deviation is a LATE, life-threatening sign (emergency).
    6. COPD: Maintain O2 at 88-92% (don't knock out their drive to breathe).`,
    tips: [
      'Priorities: Airway > Breathing > Circulation (ABC).',
      'If you see "Sudden" or "New Onset," it\'s usually the priority patient.',
      'Restlessness is the VERY FIRST sign of hypoxia. Don\'t wait for cyanosis!'
    ]
  }
];
