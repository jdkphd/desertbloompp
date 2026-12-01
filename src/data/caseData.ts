/**
 * ============================================================================
 * CLINICAL CASE DATA CONFIGURATION
 * ============================================================================
 * Instructor Guide:
 * All patient records, vital signs, historical laboratory results, message
 * threads, imaging/diagnostic reports, and the orderable test catalog live in
 * this single file. To adapt or replace the case, edit the exported objects
 * below without modifying any application components.
 *
 * All record dates use RelativeDateSpec offsets (monthsOffset, weeksOffset,
 * daysOffset) relative to the current date so timelines remain recent.
 * ============================================================================
 */

import {
  AllergyItem,
  AppointmentRecord,
  CatalogCategory,
  CatalogTestItem,
  FamilyHistoryItem,
  InsuranceInfo,
  LabAnalyteResult,
  MedicationItem,
  MessageThread,
  PatientContact,
  PatientDemographics,
  RoutineLabPanel,
  TestReport,
  VitalRecord,
} from '../types/portal';

export const CLINIC_INFO = {
  name: 'Desert Bloom Family Health',
  location: 'Tucson, Arizona',
  address: '2640 N Campbell Ave, Suite 210, Tucson, AZ 85719',
  phone: '(520) 555-0180',
  disclaimerText: 'Fictional patient. For educational use only. Not real medical data.',
};

export const PATIENT_PROFILE: {
  demographics: PatientDemographics;
  contact: PatientContact;
  insurance: InsuranceInfo;
  medicalHistory: string[];
  socialHistory: string[];
  medications: MedicationItem[];
  allergies: AllergyItem[];
  familyHistory: FamilyHistoryItem[];
} = {
  demographics: {
    fullName: 'Elena Morales',
    ageYears: 46,
    sex: 'Female',
    pronouns: 'She / Her',
    ethnicity: 'Mexican American',
    preferredLanguage: 'English',
    occupation: 'Middle school science teacher',
    maritalStatus: 'Married',
    householdSummary: 'Lives with spouse and two teenage children',
    heightDisplay: '5 ft 4 in (162.6 cm)',
    heightInches: 64,
    mrn: 'DBFH-408291',
  },
  contact: {
    addressLine1: '4812 E Arroyo Seco Rd',
    cityStateZip: 'Tucson, AZ 85712',
    phone: '(520) 555-0148',
    email: 'elena.morales@example.com',
    emergencyContactName: 'Carlos Morales',
    emergencyContactRelation: 'Spouse',
    emergencyContactPhone: '(520) 555-0193',
  },
  insurance: {
    planName: 'Sonoran Care PPO (Placeholder)',
    groupNumber: 'GRP-40821',
    memberId: 'AZ-99421803',
    primaryClinic: 'Desert Bloom Family Health — Tucson, AZ',
    primaryProvider: 'Dr. Maya Chen, MD',
  },
  medicalHistory: [
    'Seasonal allergic rhinitis',
    'Obstetric history: G2P2 (two full-term uncomplicated deliveries)',
    'No major chronic illnesses or prior hospitalizations',
  ],
  socialHistory: [
    'Tobacco: Never smoker',
    'Alcohol: Occasional social use (1–2 drinks per month)',
    'Physical activity: Walks outdoors a few times per week (notes walking less often lately due to fatigue)',
    'Diet: Typical home-cooked family meals; no recent dietary changes reported',
  ],
  medications: [
    {
      name: 'Loratadine',
      dosage: '10 mg tablet',
      frequency: 'Oral, once daily as needed',
      indication: 'Seasonal allergies',
    },
    {
      name: 'Ibuprofen',
      dosage: '200–400 mg tablet',
      frequency: 'Oral, every 6–8 hours as needed',
      indication: 'Occasional headaches and menstrual cramps',
    },
    {
      name: 'Adult Daily Multivitamin',
      dosage: '1 tablet',
      frequency: 'Oral, once daily',
      indication: 'General nutritional supplement',
    },
  ],
  allergies: [
    {
      substance: 'Penicillin',
      reaction: 'Cutaneous rash',
      severity: 'Moderate',
    },
  ],
  familyHistory: [
    {
      relation: 'Father',
      notes: 'High cholesterol, hypertension (living)',
    },
    {
      relation: 'Mother',
      notes: 'Type 2 diabetes; "had a thyroid problem, took a pill for it" (patient unsure of details)',
    },
    {
      relation: 'Maternal Grandmother',
      notes: 'Rheumatoid arthritis',
    },
  ],
};

/**
 * Appointment timeline (strictly date, visit type, provider, and procedures/labs ordered;
 * no provider visit notes or clinical summaries).
 */
export const APPOINTMENT_TIMELINE: AppointmentRecord[] = [
  {
    id: 'appt-upcoming',
    dateSpec: { weeksOffset: 2, label: 'In ~2 weeks' },
    visitType: 'Follow-up appointment',
    provider: 'Dr. Maya Chen, MD',
    reasonOrContext: 'Scheduled follow-up',
    performed: ['Scheduled — Review recent results and ongoing symptoms'],
    upcoming: true,
  },
  {
    id: 'appt-2wk',
    dateSpec: { weeksOffset: -2, label: '~2 weeks ago' },
    visitType: 'Annual physical',
    provider: 'Dr. Maya Chen, MD',
    reasonOrContext: 'Routine preventive examination',
    performed: ['Vitals', 'CBC', 'CMP', 'Lipid panel', 'Resting 12-lead ECG'],
  },
  {
    id: 'appt-5mo',
    dateSpec: { monthsOffset: -5, label: '~5 months ago' },
    visitType: 'Office visit',
    provider: 'Dr. Maya Chen, MD',
    reasonOrContext: 'Fatigue and heavy menstrual periods',
    performed: ['Vitals', 'CBC'],
  },
  {
    id: 'appt-12mo',
    dateSpec: { monthsOffset: -12, label: '~12 months ago' },
    visitType: 'Annual physical',
    provider: 'Dr. Maya Chen, MD',
    reasonOrContext: 'Routine preventive examination',
    performed: ['Vitals', 'CBC', 'CMP', 'Lipid panel'],
  },
  {
    id: 'appt-16mo',
    dateSpec: { monthsOffset: -16, label: '~16 months ago' },
    visitType: 'Sick visit',
    provider: 'Jordan Reyes, PA-C',
    reasonOrContext: 'Upper respiratory symptoms',
    performed: ['Vitals only'],
  },
  {
    id: 'appt-24mo',
    dateSpec: { monthsOffset: -24, label: '~24 months ago' },
    visitType: 'Annual physical',
    provider: 'Dr. Maya Chen, MD',
    reasonOrContext: 'Routine preventive examination',
    performed: ['Vitals', 'CBC', 'CMP', 'Lipid panel'],
  },
];

/**
 * Vital signs ordered chronologically from oldest (24 mo ago) to newest (2 wk ago).
 * BMI calculated from height of 64 inches: (weightLb / (64 * 64)) * 703.
 */
export const VITAL_SIGNS: VitalRecord[] = [
  {
    id: 'vital-24mo',
    dateSpec: { monthsOffset: -24, label: '~24 months ago' },
    weightLb: 152,
    bmi: 26.1,
    heartRateBpm: 76,
    heartRateFlag: '',
    systolicMmHg: 116,
    diastolicMmHg: 74,
    temperatureF: 98.4,
    respiratoryRate: 14,
    spo2Percent: 98,
  },
  {
    id: 'vital-16mo',
    dateSpec: { monthsOffset: -16, label: '~16 months ago' },
    weightLb: 157,
    bmi: 26.9,
    heartRateBpm: 72,
    heartRateFlag: '',
    systolicMmHg: 118,
    diastolicMmHg: 78,
    temperatureF: 98.2,
    respiratoryRate: 14,
    spo2Percent: 98,
  },
  {
    id: 'vital-12mo',
    dateSpec: { monthsOffset: -12, label: '~12 months ago' },
    weightLb: 161,
    bmi: 27.6,
    heartRateBpm: 68,
    heartRateFlag: '',
    systolicMmHg: 122,
    diastolicMmHg: 82,
    temperatureF: 97.9,
    respiratoryRate: 14,
    spo2Percent: 98,
  },
  {
    id: 'vital-5mo',
    dateSpec: { monthsOffset: -5, label: '~5 months ago' },
    weightLb: 164,
    bmi: 28.1,
    heartRateBpm: 63,
    heartRateFlag: '',
    systolicMmHg: 124,
    diastolicMmHg: 84,
    temperatureF: 97.7,
    respiratoryRate: 14,
    spo2Percent: 98,
  },
  {
    id: 'vital-2wk',
    dateSpec: { weeksOffset: -2, label: '~2 weeks ago' },
    weightLb: 168,
    bmi: 28.8,
    heartRateBpm: 58,
    heartRateFlag: 'L',
    systolicMmHg: 128,
    diastolicMmHg: 88,
    temperatureF: 97.5,
    respiratoryRate: 14,
    spo2Percent: 98,
  },
];

/**
 * Shared baseline routine lab analytes for the most recent routine draw (~2 weeks ago),
 * also referenced when a student repeats CBC, BMP, CMP, Lipid Panel, or Hepatic Panel.
 */
const LATEST_CBC_RESULTS: LabAnalyteResult[] = [
  { testCode: 'WBC', name: 'White Blood Cell Count (WBC)', value: '5.9', numericValue: 5.9, units: 'x10^3/uL', referenceRange: '4.5–11.0', flag: '' },
  { testCode: 'RBC', name: 'Red Blood Cell Count (RBC)', value: '3.92', numericValue: 3.92, units: 'x10^6/uL', referenceRange: '4.00–5.20', flag: 'L' },
  { testCode: 'HGB', name: 'Hemoglobin', value: '11.5', numericValue: 11.5, units: 'g/dL', referenceRange: '12.0–15.5', flag: 'L' },
  { testCode: 'HCT', name: 'Hematocrit', value: '34.8', numericValue: 34.8, units: '%', referenceRange: '36.0–46.0', flag: 'L' },
  { testCode: 'MCV', name: 'MCV', value: '91', numericValue: 91, units: 'fL', referenceRange: '80–100', flag: '' },
  { testCode: 'MCH', name: 'MCH', value: '29.3', numericValue: 29.3, units: 'pg', referenceRange: '27.0–33.0', flag: '' },
  { testCode: 'MCHC', name: 'MCHC', value: '33.0', numericValue: 33.0, units: 'g/dL', referenceRange: '32.0–36.0', flag: '' },
  { testCode: 'RDW', name: 'RDW', value: '13.2', numericValue: 13.2, units: '%', referenceRange: '11.5–14.5', flag: '' },
  { testCode: 'PLT', name: 'Platelet Count', value: '232', numericValue: 232, units: 'x10^3/uL', referenceRange: '150–400', flag: '' },
];

const LATEST_CMP_RESULTS: LabAnalyteResult[] = [
  { testCode: 'GLU', name: 'Glucose, Fasting', value: '93', numericValue: 93, units: 'mg/dL', referenceRange: '70–99', flag: '' },
  { testCode: 'BUN', name: 'Blood Urea Nitrogen (BUN)', value: '16', numericValue: 16, units: 'mg/dL', referenceRange: '7–20', flag: '' },
  { testCode: 'CREAT', name: 'Creatinine', value: '1.02', numericValue: 1.02, units: 'mg/dL', referenceRange: '0.57–1.00', flag: 'H' },
  { testCode: 'EGFR', name: 'eGFR (CKD-EPI 2021)', value: '69', numericValue: 69, units: 'mL/min/1.73m²', referenceRange: '>=60', flag: '' },
  { testCode: 'NA', name: 'Sodium', value: '134', numericValue: 134, units: 'mmol/L', referenceRange: '135–145', flag: 'L' },
  { testCode: 'K', name: 'Potassium', value: '4.3', numericValue: 4.3, units: 'mmol/L', referenceRange: '3.5–5.1', flag: '' },
  { testCode: 'CL', name: 'Chloride', value: '99', numericValue: 99, units: 'mmol/L', referenceRange: '98–107', flag: '' },
  { testCode: 'CO2', name: 'Carbon Dioxide (CO2)', value: '24', numericValue: 24, units: 'mmol/L', referenceRange: '22–29', flag: '' },
  { testCode: 'CA', name: 'Calcium', value: '9.2', numericValue: 9.2, units: 'mg/dL', referenceRange: '8.6–10.2', flag: '' },
  { testCode: 'TP', name: 'Total Protein', value: '7.1', numericValue: 7.1, units: 'g/dL', referenceRange: '6.0–8.3', flag: '' },
  { testCode: 'ALB', name: 'Albumin', value: '4.1', numericValue: 4.1, units: 'g/dL', referenceRange: '3.5–5.0', flag: '' },
  { testCode: 'TBIL', name: 'Total Bilirubin', value: '0.7', numericValue: 0.7, units: 'mg/dL', referenceRange: '0.2–1.2', flag: '' },
  { testCode: 'ALP', name: 'Alkaline Phosphatase (ALP)', value: '62', numericValue: 62, units: 'U/L', referenceRange: '35–115', flag: '' },
  { testCode: 'AST', name: 'AST (SGOT)', value: '28', numericValue: 28, units: 'U/L', referenceRange: '10–35', flag: '' },
  { testCode: 'ALT', name: 'ALT (SGPT)', value: '25', numericValue: 25, units: 'U/L', referenceRange: '7–35', flag: '' },
];

const LATEST_LIPID_RESULTS: LabAnalyteResult[] = [
  { testCode: 'CHOL', name: 'Total Cholesterol', value: '251', numericValue: 251, units: 'mg/dL', referenceRange: '<200', flag: 'H' },
  { testCode: 'LDL', name: 'LDL Cholesterol (Calculated)', value: '165', numericValue: 165, units: 'mg/dL', referenceRange: '<100', flag: 'H' },
  { testCode: 'HDL', name: 'HDL Cholesterol', value: '52', numericValue: 52, units: 'mg/dL', referenceRange: '>45', flag: '' },
  { testCode: 'TRIG', name: 'Triglycerides', value: '168', numericValue: 168, units: 'mg/dL', referenceRange: '<150', flag: 'H' },
];

/**
 * Routine historical laboratory panels visible upon entering the portal.
 */
export const ROUTINE_LAB_PANELS: RoutineLabPanel[] = [
  // ~2 weeks ago
  {
    id: 'panel-2wk-cbc',
    dateSpec: { weeksOffset: -2, label: '~2 weeks ago' },
    panelName: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Maya Chen, MD',
    results: LATEST_CBC_RESULTS,
  },
  {
    id: 'panel-2wk-cmp',
    dateSpec: { weeksOffset: -2, label: '~2 weeks ago' },
    panelName: 'Comprehensive Metabolic Panel (CMP)',
    orderedBy: 'Dr. Maya Chen, MD',
    results: LATEST_CMP_RESULTS,
  },
  {
    id: 'panel-2wk-lipid',
    dateSpec: { weeksOffset: -2, label: '~2 weeks ago' },
    panelName: 'Lipid Panel',
    orderedBy: 'Dr. Maya Chen, MD',
    results: LATEST_LIPID_RESULTS,
  },

  // ~5 months ago (CBC only)
  {
    id: 'panel-5mo-cbc',
    dateSpec: { monthsOffset: -5, label: '~5 months ago' },
    panelName: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Maya Chen, MD',
    results: [
      { testCode: 'WBC', name: 'White Blood Cell Count (WBC)', value: '6.3', numericValue: 6.3, units: 'x10^3/uL', referenceRange: '4.5–11.0', flag: '' },
      { testCode: 'RBC', name: 'Red Blood Cell Count (RBC)', value: '4.10', numericValue: 4.10, units: 'x10^6/uL', referenceRange: '4.00–5.20', flag: '' },
      { testCode: 'HGB', name: 'Hemoglobin', value: '12.1', numericValue: 12.1, units: 'g/dL', referenceRange: '12.0–15.5', flag: '' },
      { testCode: 'HCT', name: 'Hematocrit', value: '36.4', numericValue: 36.4, units: '%', referenceRange: '36.0–46.0', flag: '' },
      { testCode: 'MCV', name: 'MCV', value: '90', numericValue: 90, units: 'fL', referenceRange: '80–100', flag: '' },
      { testCode: 'MCH', name: 'MCH', value: '29.5', numericValue: 29.5, units: 'pg', referenceRange: '27.0–33.0', flag: '' },
      { testCode: 'MCHC', name: 'MCHC', value: '33.2', numericValue: 33.2, units: 'g/dL', referenceRange: '32.0–36.0', flag: '' },
      { testCode: 'RDW', name: 'RDW', value: '13.1', numericValue: 13.1, units: '%', referenceRange: '11.5–14.5', flag: '' },
      { testCode: 'PLT', name: 'Platelet Count', value: '241', numericValue: 241, units: 'x10^3/uL', referenceRange: '150–400', flag: '' },
    ],
  },

  // ~12 months ago
  {
    id: 'panel-12mo-cbc',
    dateSpec: { monthsOffset: -12, label: '~12 months ago' },
    panelName: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Maya Chen, MD',
    results: [
      { testCode: 'WBC', name: 'White Blood Cell Count (WBC)', value: '6.1', numericValue: 6.1, units: 'x10^3/uL', referenceRange: '4.5–11.0', flag: '' },
      { testCode: 'RBC', name: 'Red Blood Cell Count (RBC)', value: '4.28', numericValue: 4.28, units: 'x10^6/uL', referenceRange: '4.00–5.20', flag: '' },
      { testCode: 'HGB', name: 'Hemoglobin', value: '12.6', numericValue: 12.6, units: 'g/dL', referenceRange: '12.0–15.5', flag: '' },
      { testCode: 'HCT', name: 'Hematocrit', value: '37.9', numericValue: 37.9, units: '%', referenceRange: '36.0–46.0', flag: '' },
      { testCode: 'MCV', name: 'MCV', value: '90', numericValue: 90, units: 'fL', referenceRange: '80–100', flag: '' },
      { testCode: 'MCH', name: 'MCH', value: '29.4', numericValue: 29.4, units: 'pg', referenceRange: '27.0–33.0', flag: '' },
      { testCode: 'MCHC', name: 'MCHC', value: '33.2', numericValue: 33.2, units: 'g/dL', referenceRange: '32.0–36.0', flag: '' },
      { testCode: 'RDW', name: 'RDW', value: '12.9', numericValue: 12.9, units: '%', referenceRange: '11.5–14.5', flag: '' },
      { testCode: 'PLT', name: 'Platelet Count', value: '236', numericValue: 236, units: 'x10^3/uL', referenceRange: '150–400', flag: '' },
    ],
  },
  {
    id: 'panel-12mo-cmp',
    dateSpec: { monthsOffset: -12, label: '~12 months ago' },
    panelName: 'Comprehensive Metabolic Panel (CMP)',
    orderedBy: 'Dr. Maya Chen, MD',
    results: [
      { testCode: 'GLU', name: 'Glucose, Fasting', value: '91', numericValue: 91, units: 'mg/dL', referenceRange: '70–99', flag: '' },
      { testCode: 'BUN', name: 'Blood Urea Nitrogen (BUN)', value: '15', numericValue: 15, units: 'mg/dL', referenceRange: '7–20', flag: '' },
      { testCode: 'CREAT', name: 'Creatinine', value: '0.86', numericValue: 0.86, units: 'mg/dL', referenceRange: '0.57–1.00', flag: '' },
      { testCode: 'EGFR', name: 'eGFR (CKD-EPI 2021)', value: '85', numericValue: 85, units: 'mL/min/1.73m²', referenceRange: '>=60', flag: '' },
      { testCode: 'NA', name: 'Sodium', value: '137', numericValue: 137, units: 'mmol/L', referenceRange: '135–145', flag: '' },
      { testCode: 'K', name: 'Potassium', value: '4.2', numericValue: 4.2, units: 'mmol/L', referenceRange: '3.5–5.1', flag: '' },
      { testCode: 'CL', name: 'Chloride', value: '101', numericValue: 101, units: 'mmol/L', referenceRange: '98–107', flag: '' },
      { testCode: 'CO2', name: 'Carbon Dioxide (CO2)', value: '24', numericValue: 24, units: 'mmol/L', referenceRange: '22–29', flag: '' },
      { testCode: 'CA', name: 'Calcium', value: '9.3', numericValue: 9.3, units: 'mg/dL', referenceRange: '8.6–10.2', flag: '' },
      { testCode: 'TP', name: 'Total Protein', value: '7.0', numericValue: 7.0, units: 'g/dL', referenceRange: '6.0–8.3', flag: '' },
      { testCode: 'ALB', name: 'Albumin', value: '4.2', numericValue: 4.2, units: 'g/dL', referenceRange: '3.5–5.0', flag: '' },
      { testCode: 'TBIL', name: 'Total Bilirubin', value: '0.6', numericValue: 0.6, units: 'mg/dL', referenceRange: '0.2–1.2', flag: '' },
      { testCode: 'ALP', name: 'Alkaline Phosphatase (ALP)', value: '66', numericValue: 66, units: 'U/L', referenceRange: '35–115', flag: '' },
      { testCode: 'AST', name: 'AST (SGOT)', value: '24', numericValue: 24, units: 'U/L', referenceRange: '10–35', flag: '' },
      { testCode: 'ALT', name: 'ALT (SGPT)', value: '22', numericValue: 22, units: 'U/L', referenceRange: '7–35', flag: '' },
    ],
  },
  {
    id: 'panel-12mo-lipid',
    dateSpec: { monthsOffset: -12, label: '~12 months ago' },
    panelName: 'Lipid Panel',
    orderedBy: 'Dr. Maya Chen, MD',
    results: [
      { testCode: 'CHOL', name: 'Total Cholesterol', value: '224', numericValue: 224, units: 'mg/dL', referenceRange: '<200', flag: 'H' },
      { testCode: 'LDL', name: 'LDL Cholesterol (Calculated)', value: '140', numericValue: 140, units: 'mg/dL', referenceRange: '<100', flag: 'H' },
      { testCode: 'HDL', name: 'HDL Cholesterol', value: '54', numericValue: 54, units: 'mg/dL', referenceRange: '>45', flag: '' },
      { testCode: 'TRIG', name: 'Triglycerides', value: '148', numericValue: 148, units: 'mg/dL', referenceRange: '<150', flag: '' },
    ],
  },

  // ~24 months ago
  {
    id: 'panel-24mo-cbc',
    dateSpec: { monthsOffset: -24, label: '~24 months ago' },
    panelName: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Maya Chen, MD',
    results: [
      { testCode: 'WBC', name: 'White Blood Cell Count (WBC)', value: '6.4', numericValue: 6.4, units: 'x10^3/uL', referenceRange: '4.5–11.0', flag: '' },
      { testCode: 'RBC', name: 'Red Blood Cell Count (RBC)', value: '4.52', numericValue: 4.52, units: 'x10^6/uL', referenceRange: '4.00–5.20', flag: '' },
      { testCode: 'HGB', name: 'Hemoglobin', value: '13.4', numericValue: 13.4, units: 'g/dL', referenceRange: '12.0–15.5', flag: '' },
      { testCode: 'HCT', name: 'Hematocrit', value: '40.1', numericValue: 40.1, units: '%', referenceRange: '36.0–46.0', flag: '' },
      { testCode: 'MCV', name: 'MCV', value: '89', numericValue: 89, units: 'fL', referenceRange: '80–100', flag: '' },
      { testCode: 'MCH', name: 'MCH', value: '29.6', numericValue: 29.6, units: 'pg', referenceRange: '27.0–33.0', flag: '' },
      { testCode: 'MCHC', name: 'MCHC', value: '33.4', numericValue: 33.4, units: 'g/dL', referenceRange: '32.0–36.0', flag: '' },
      { testCode: 'RDW', name: 'RDW', value: '12.8', numericValue: 12.8, units: '%', referenceRange: '11.5–14.5', flag: '' },
      { testCode: 'PLT', name: 'Platelet Count', value: '248', numericValue: 248, units: 'x10^3/uL', referenceRange: '150–400', flag: '' },
    ],
  },
  {
    id: 'panel-24mo-cmp',
    dateSpec: { monthsOffset: -24, label: '~24 months ago' },
    panelName: 'Comprehensive Metabolic Panel (CMP)',
    orderedBy: 'Dr. Maya Chen, MD',
    results: [
      { testCode: 'GLU', name: 'Glucose, Fasting', value: '88', numericValue: 88, units: 'mg/dL', referenceRange: '70–99', flag: '' },
      { testCode: 'BUN', name: 'Blood Urea Nitrogen (BUN)', value: '14', numericValue: 14, units: 'mg/dL', referenceRange: '7–20', flag: '' },
      { testCode: 'CREAT', name: 'Creatinine', value: '0.78', numericValue: 0.78, units: 'mg/dL', referenceRange: '0.57–1.00', flag: '' },
      { testCode: 'EGFR', name: 'eGFR (CKD-EPI 2021)', value: '96', numericValue: 96, units: 'mL/min/1.73m²', referenceRange: '>=60', flag: '' },
      { testCode: 'NA', name: 'Sodium', value: '139', numericValue: 139, units: 'mmol/L', referenceRange: '135–145', flag: '' },
      { testCode: 'K', name: 'Potassium', value: '4.1', numericValue: 4.1, units: 'mmol/L', referenceRange: '3.5–5.1', flag: '' },
      { testCode: 'CL', name: 'Chloride', value: '102', numericValue: 102, units: 'mmol/L', referenceRange: '98–107', flag: '' },
      { testCode: 'CO2', name: 'Carbon Dioxide (CO2)', value: '25', numericValue: 25, units: 'mmol/L', referenceRange: '22–29', flag: '' },
      { testCode: 'CA', name: 'Calcium', value: '9.4', numericValue: 9.4, units: 'mg/dL', referenceRange: '8.6–10.2', flag: '' },
      { testCode: 'TP', name: 'Total Protein', value: '7.1', numericValue: 7.1, units: 'g/dL', referenceRange: '6.0–8.3', flag: '' },
      { testCode: 'ALB', name: 'Albumin', value: '4.3', numericValue: 4.3, units: 'g/dL', referenceRange: '3.5–5.0', flag: '' },
      { testCode: 'TBIL', name: 'Total Bilirubin', value: '0.6', numericValue: 0.6, units: 'mg/dL', referenceRange: '0.2–1.2', flag: '' },
      { testCode: 'ALP', name: 'Alkaline Phosphatase (ALP)', value: '68', numericValue: 68, units: 'U/L', referenceRange: '35–115', flag: '' },
      { testCode: 'AST', name: 'AST (SGOT)', value: '21', numericValue: 21, units: 'U/L', referenceRange: '10–35', flag: '' },
      { testCode: 'ALT', name: 'ALT (SGPT)', value: '19', numericValue: 19, units: 'U/L', referenceRange: '7–35', flag: '' },
    ],
  },
  {
    id: 'panel-24mo-lipid',
    dateSpec: { monthsOffset: -24, label: '~24 months ago' },
    panelName: 'Lipid Panel',
    orderedBy: 'Dr. Maya Chen, MD',
    results: [
      { testCode: 'CHOL', name: 'Total Cholesterol', value: '198', numericValue: 198, units: 'mg/dL', referenceRange: '<200', flag: '' },
      { testCode: 'LDL', name: 'LDL Cholesterol (Calculated)', value: '118', numericValue: 118, units: 'mg/dL', referenceRange: '<100', flag: 'H' },
      { testCode: 'HDL', name: 'HDL Cholesterol', value: '56', numericValue: 56, units: 'mg/dL', referenceRange: '>45', flag: '' },
      { testCode: 'TRIG', name: 'Triglycerides', value: '120', numericValue: 120, units: 'mg/dL', referenceRange: '<150', flag: '' },
    ],
  },
];

/**
 * Other diagnostic reports visible initially.
 */
export const INITIAL_TEST_REPORTS: TestReport[] = [
  {
    id: 'report-ecg-2wk',
    title: 'Resting 12-Lead Electrocardiogram (ECG)',
    modality: 'Cardiology Diagnostic',
    dateSpec: { weeksOffset: -2, label: '~2 weeks ago' },
    orderedBy: 'Dr. Maya Chen, MD',
    technique: 'Standard 12-lead surface ECG recorded at 25 mm/sec, 10 mm/mV calibration in the supine resting position.',
    findings: [
      'Rhythm: Sinus bradycardia at a ventricular rate of 56 bpm.',
      'Intervals: PR interval 168 ms (normal), QRS duration 86 ms (normal), QTc 418 ms (normal).',
      'Axis: Normal frontal plane QRS axis (+38 degrees).',
      'Morphology: Low-voltage QRS complexes across both limb leads (<5 mm) and precordial leads (<10 mm).',
      'ST-T Waveforms: Nonspecific diffuse flattening of T waves across lateral and inferior leads. No ST-segment elevation or depression.',
    ],
    summary: 'Sinus bradycardia at 56 bpm with low-voltage QRS complexes and diffuse flattened T waves; normal intervals.',
    sourceLabel: 'Routine',
  },
];

/**
 * Patient-Provider message threads (ordered newest first for inbox display).
 * Provider replies remain brief, courteous, and strictly non-leading.
 */
export const MESSAGE_THREADS: MessageThread[] = [
  {
    id: 'msg-8',
    subject: 'Question before my follow-up visit',
    category: 'Symptom Update',
    dateSpec: { daysOffset: -6, label: '~1 week ago' },
    messages: [
      {
        id: 'm8-1',
        senderRole: 'patient',
        senderName: 'Elena Morales',
        dateSpec: { daysOffset: -6, label: '~1 week ago' },
        body: "Hi Dr. Chen's team, sorry to send another message right before my follow-up! Over the last few weeks I've also noticed tingling and a pins-and-needles feeling in both hands at night—sometimes it wakes me up and I have to shake my hands out. Maybe it's from grading on my laptop so much? Just wanted to add it to my list so I don't forget to mention it when I come in.",
      },
      {
        id: 'm8-2',
        senderRole: 'provider',
        senderName: 'Desert Bloom Care Team',
        dateSpec: { daysOffset: -5, label: '~5 days ago' },
        body: "Thank you for letting us know, Elena. We've noted this for your upcoming follow-up with Dr. Chen so you can discuss everything together at that visit.",
      },
    ],
  },
  {
    id: 'msg-7',
    subject: 'Upcoming physical & quick question',
    category: 'Scheduling',
    dateSpec: { weeksOffset: -4, label: '~4 weeks ago' },
    messages: [
      {
        id: 'm7-1',
        senderRole: 'patient',
        senderName: 'Elena Morales',
        dateSpec: { weeksOffset: -4, label: '~4 weeks ago' },
        body: "Hello! I'm confirming my annual physical appointment in two weeks. Also, random question—my voice has sounded slightly raspy or hoarse for the past month even though I don't have a cold or sore throat. Probably just talking over 8th graders all day, right? Looking forward to getting checked out.",
      },
      {
        id: 'm7-2',
        senderRole: 'provider',
        senderName: 'Desert Bloom Care Team',
        dateSpec: { weeksOffset: -4, daysOffset: 1, label: '~4 weeks ago' },
        body: 'Your appointment is confirmed, Elena. Thanks for sharing that update—please be sure to mention it to Dr. Chen during your physical.',
      },
    ],
  },
  {
    id: 'msg-6',
    subject: 'Muscle soreness and feeling really foggy lately',
    category: 'Symptom Update',
    dateSpec: { monthsOffset: -3, label: '~3 months ago' },
    messages: [
      {
        id: 'm6-1',
        senderRole: 'patient',
        senderName: 'Elena Morales',
        dateSpec: { monthsOffset: -3, label: '~3 months ago' },
        body: "Hi there, I hate to bother you guys again. Lately my legs and shoulders ache and cramp up even after a short walk or standing for lab periods at school. I've also been feeling unusually down and having terrible brain fog—yesterday I completely blanked on a simple lab demonstration I've taught for ten years. I know work and family life are busy, and maybe it's just perimenopause or burnout, but I wanted to check in.",
      },
      {
        id: 'm6-2',
        senderRole: 'provider',
        senderName: 'Dr. Maya Chen, MD',
        dateSpec: { monthsOffset: -3, daysOffset: 2, label: '~3 months ago' },
        body: "Hi Elena, thank you for reaching out and sharing how you've been feeling. Please keep track of these symptoms so we can review them carefully together at your next appointment, or call the clinic if you'd like to come in sooner.",
      },
    ],
  },
  {
    id: 'msg-5',
    subject: 'Heavy periods and puffiness around eyes',
    category: 'Symptom Update',
    dateSpec: { monthsOffset: -6, label: '~6 months ago' },
    messages: [
      {
        id: 'm5-1',
        senderRole: 'patient',
        senderName: 'Elena Morales',
        dateSpec: { monthsOffset: -6, label: '~6 months ago' },
        body: "Hi Dr. Chen, I'm getting a little worried. My periods have gotten noticeably heavier and last a day or two longer than they used to, and I'm still so exhausted all the time. Also, every morning my eyelids and the area around my eyes look puffy—even when I get 8 hours of sleep. Could I come in before my next annual physical?",
      },
      {
        id: 'm5-2',
        senderRole: 'provider',
        senderName: 'Desert Bloom Care Team',
        dateSpec: { monthsOffset: -6, daysOffset: 1, label: '~6 months ago' },
        body: "Thanks for letting us know, Elena. Yes, let's get you scheduled for an office visit next month so Dr. Chen can evaluate how you're doing.",
      },
    ],
  },
  {
    id: 'msg-4',
    subject: 'Question about weight despite no diet changes',
    category: 'General Question',
    dateSpec: { monthsOffset: -9, label: '~9 months ago' },
    messages: [
      {
        id: 'm4-1',
        senderRole: 'patient',
        senderName: 'Elena Morales',
        dateSpec: { monthsOffset: -9, label: '~9 months ago' },
        body: "Hi team, I feel silly asking about this, but I stepped on the scale at home and I'm up almost 10 pounds over the past year even though my diet hasn't changed at all. I'm trying to keep up my evening walks, though I've been too worn out to go as often. Is this just normal mid-40s metabolism slowing down?",
      },
      {
        id: 'm4-2',
        senderRole: 'provider',
        senderName: 'Desert Bloom Care Team',
        dateSpec: { monthsOffset: -9, daysOffset: 1, label: '~9 months ago' },
        body: "Thank you for messaging us, Elena. We've added your note to your chart—let's discuss your weight and energy levels at your next visit.",
      },
    ],
  },
  {
    id: 'msg-3',
    subject: 'Scheduling annual physical + dry skin question',
    category: 'Scheduling',
    dateSpec: { monthsOffset: -13, label: '~13 months ago' },
    messages: [
      {
        id: 'm3-1',
        senderRole: 'patient',
        senderName: 'Elena Morales',
        dateSpec: { monthsOffset: -13, label: '~13 months ago' },
        body: "Good morning! Hoping to schedule my annual physical for next month. Quick side note—I know Tucson air is dry, but my shins and elbows have gotten super flaky and rough, my fingernails keep splitting, and I'm noticing extra hair in the shower drain lately. Probably just Tucson winter weather and age, right?",
      },
      {
        id: 'm3-2',
        senderRole: 'provider',
        senderName: 'Desert Bloom Care Team',
        dateSpec: { monthsOffset: -13, daysOffset: 1, label: '~13 months ago' },
        body: "Hi Elena, we've booked your annual physical for next month and noted your questions for Dr. Chen to go over with you during the visit.",
      },
    ],
  },
  {
    id: 'msg-2',
    subject: "Kids' sports physicals & quick personal question",
    category: 'Scheduling',
    dateSpec: { monthsOffset: -17, label: '~17 months ago' },
    messages: [
      {
        id: 'm2-1',
        senderRole: 'patient',
        senderName: 'Elena Morales',
        dateSpec: { monthsOffset: -17, label: '~17 months ago' },
        body: "Hi! Could we schedule sports physicals for my two teens before soccer tryouts? Also, unrelated—is there a simple fiber supplement you recommend? I've been pretty constipated lately, probably not drinking enough water at school. Plus I've had to keep a heavy cardigan in my classroom because I'm freezing even when all the kids are in T-shirts!",
      },
      {
        id: 'm2-2',
        senderRole: 'provider',
        senderName: 'Desert Bloom Care Team',
        dateSpec: { monthsOffset: -17, daysOffset: 1, label: '~17 months ago' },
        body: "Hi Elena, our front desk will reach out with sports physical openings for your teens. Staying hydrated and adding dietary fiber can help, and if these symptoms keep up, let's talk about them at your next appointment.",
      },
    ],
  },
  {
    id: 'msg-1',
    subject: 'Loratadine refill request',
    category: 'Prescription Refill',
    dateSpec: { monthsOffset: -22, label: '~22 months ago' },
    messages: [
      {
        id: 'm1-1',
        senderRole: 'patient',
        senderName: 'Elena Morales',
        dateSpec: { monthsOffset: -22, label: '~22 months ago' },
        body: "Hi Desert Bloom team, could I get a refill on my loratadine before desert bloom season picks up? Sorry to bug you—also, I've been dragging a little more than usual since the new semester started, though I'm sure it's just late nights grading lab reports.",
      },
      {
        id: 'm1-2',
        senderRole: 'provider',
        senderName: 'Desert Bloom Care Team',
        dateSpec: { monthsOffset: -22, daysOffset: 1, label: '~22 months ago' },
        body: 'Hi Elena, your loratadine refill has been sent to your pharmacy. Hope the semester settles down soon—let us know if your fatigue persists.',
      },
    ],
  },
];

/**
 * ============================================================================
 * ORDERABLE LAB & IMAGING CATALOG (80 REAL DIAGNOSTIC TESTS)
 * ============================================================================
 * Tests are organized strictly by category in neutral alphabetical order.
 * No test is highlighted, suggested, or ranked.
 * ============================================================================
 */
export const CATALOG_CATEGORIES: CatalogCategory[] = [
  'Common Panels',
  'Endocrine',
  'Cardiac',
  'Hematology & Coagulation',
  'Inflammatory & Autoimmune',
  'Metabolic & Nutritional',
  'Toxicology & Screening',
  'Imaging & Special Studies',
];

export const ORDERABLE_LAB_CATALOG: CatalogTestItem[] = [
  // 1. COMMON PANELS
  {
    id: 'panel-bmp',
    name: 'Basic Metabolic Panel (BMP)',
    category: 'Common Panels',
    resultType: 'panel',
    synonyms: ['chem 7', 'electrolytes', 'renal'],
    results: LATEST_CMP_RESULTS.filter((r) =>
      ['GLU', 'BUN', 'CREAT', 'EGFR', 'NA', 'K', 'CL', 'CO2', 'CA'].includes(r.testCode)
    ),
  },
  {
    id: 'panel-cbc',
    name: 'Complete Blood Count (CBC)',
    category: 'Common Panels',
    resultType: 'panel',
    synonyms: ['hemogram', 'hemoglobin', 'wbc', 'platelets'],
    results: LATEST_CBC_RESULTS,
  },
  {
    id: 'panel-cmp',
    name: 'Comprehensive Metabolic Panel (CMP)',
    category: 'Common Panels',
    resultType: 'panel',
    synonyms: ['chem 14', 'metabolic panel'],
    results: LATEST_CMP_RESULTS,
  },
  {
    id: 'panel-hepatic',
    name: 'Hepatic Function Panel',
    category: 'Common Panels',
    resultType: 'panel',
    synonyms: ['liver function', 'lft', 'ast', 'alt'],
    results: LATEST_CMP_RESULTS.filter((r) =>
      ['TP', 'ALB', 'TBIL', 'ALP', 'AST', 'ALT'].includes(r.testCode)
    ),
  },
  {
    id: 'panel-iron',
    name: 'Iron Panel (Ferritin, Iron, TIBC, Transferrin Sat)',
    category: 'Common Panels',
    resultType: 'panel',
    synonyms: ['iron studies', 'anemia panel'],
    results: [
      { testCode: 'FERR', name: 'Ferritin', value: '34', numericValue: 34, units: 'ng/mL', referenceRange: '15–150', flag: '' },
      { testCode: 'FE', name: 'Serum Iron', value: '62', numericValue: 62, units: 'ug/dL', referenceRange: '50–170', flag: '' },
      { testCode: 'TIBC', name: 'Total Iron-Binding Capacity (TIBC)', value: '378', numericValue: 378, units: 'ug/dL', referenceRange: '250–450', flag: '' },
      { testCode: 'TSAT', name: 'Transferrin Saturation', value: '16.4', numericValue: 16.4, units: '%', referenceRange: '15.0–50.0', flag: '' },
    ],
  },
  {
    id: 'panel-lipid',
    name: 'Lipid Panel',
    category: 'Common Panels',
    resultType: 'panel',
    synonyms: ['cholesterol', 'ldl', 'hdl', 'triglycerides'],
    results: LATEST_LIPID_RESULTS,
  },
  {
    id: 'panel-ua',
    name: 'Urinalysis (Complete with Microscopy)',
    category: 'Common Panels',
    resultType: 'panel',
    synonyms: ['ua', 'urine test'],
    results: [
      { testCode: 'UA-COL', name: 'Color / Appearance', value: 'Yellow / Clear', units: '', referenceRange: 'Yellow / Clear', flag: '' },
      { testCode: 'UA-SG', name: 'Specific Gravity', value: '1.018', numericValue: 1.018, units: '', referenceRange: '1.005–1.030', flag: '' },
      { testCode: 'UA-PH', name: 'Urine pH', value: '6.0', numericValue: 6.0, units: '', referenceRange: '5.0–8.0', flag: '' },
      { testCode: 'UA-PRO', name: 'Urine Protein', value: 'Negative', units: '', referenceRange: 'Negative', flag: '' },
      { testCode: 'UA-GLU', name: 'Urine Glucose', value: 'Negative', units: '', referenceRange: 'Negative', flag: '' },
      { testCode: 'UA-KET', name: 'Urine Ketones', value: 'Negative', units: '', referenceRange: 'Negative', flag: '' },
      { testCode: 'UA-BLD', name: 'Occult Blood', value: 'Negative', units: '', referenceRange: 'Negative', flag: '' },
      { testCode: 'UA-LE', name: 'Leukocyte Esterase / Nitrite', value: 'Negative / Negative', units: '', referenceRange: 'Negative', flag: '' },
    ],
  },

  // 2. ENDOCRINE (individual tests only)
  {
    id: 'endo-acth',
    name: 'Adrenocorticotropic Hormone (ACTH)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['corticotropin'],
    results: [
      { testCode: 'ACTH', name: 'ACTH, Plasma (AM)', value: '22', numericValue: 22, units: 'pg/mL', referenceRange: '7.2–63.3', flag: '' },
    ],
  },
  {
    id: 'endo-tgab',
    name: 'Anti-Thyroglobulin Antibodies',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['tgab', 'thyroglobulin antibody'],
    results: [
      { testCode: 'TGAB', name: 'Anti-Thyroglobulin Antibodies', value: '212', numericValue: 212, units: 'IU/mL', referenceRange: '<20', flag: 'H' },
    ],
  },
  {
    id: 'endo-tpo',
    name: 'Anti-TPO Antibodies',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['thyroid peroxidase', 'tpo ab'],
    results: [
      { testCode: 'TPOAB', name: 'Anti-Thyroid Peroxidase (TPO) Antibodies', value: '486', numericValue: 486, units: 'IU/mL', referenceRange: '<35', flag: 'H' },
    ],
  },
  {
    id: 'endo-calcitonin',
    name: 'Calcitonin',
    category: 'Endocrine',
    resultType: 'single',
    results: [
      { testCode: 'CALC', name: 'Calcitonin, Serum', value: '3.2', numericValue: 3.2, units: 'pg/mL', referenceRange: '<5.0', flag: '' },
    ],
  },
  {
    id: 'endo-cortisol',
    name: 'Cortisol (AM Serum)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['morning cortisol', 'adrenal'],
    results: [
      { testCode: 'CORT', name: 'Cortisol, AM Serum', value: '13.8', numericValue: 13.8, units: 'ug/dL', referenceRange: '6.2–19.4', flag: '' },
    ],
  },
  {
    id: 'endo-dheas',
    name: 'DHEA-Sulfate',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['dhea-s'],
    results: [
      { testCode: 'DHEAS', name: 'DHEA-Sulfate', value: '112', numericValue: 112, units: 'ug/dL', referenceRange: '35–256', flag: '' },
    ],
  },
  {
    id: 'endo-estradiol',
    name: 'Estradiol',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['e2', 'estrogen'],
    results: [
      { testCode: 'E2', name: 'Estradiol, Serum', value: '74', numericValue: 74, units: 'pg/mL', referenceRange: '27–160 (Follicular/Midcycle)', flag: '' },
    ],
  },
  {
    id: 'endo-fsh',
    name: 'Follicle-Stimulating Hormone (FSH)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['fsh'],
    results: [
      { testCode: 'FSH', name: 'Follicle-Stimulating Hormone (FSH)', value: '9.4', numericValue: 9.4, units: 'mIU/mL', referenceRange: '3.5–21.5', flag: '' },
    ],
  },
  {
    id: 'endo-ft3',
    name: 'Free T3 (Triiodothyronine)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['ft3', 'free triiodothyronine'],
    results: [
      { testCode: 'FT3', name: 'Free T3 (Triiodothyronine)', value: '2.1', numericValue: 2.1, units: 'pg/mL', referenceRange: '2.3–4.2', flag: 'L' },
    ],
  },
  {
    id: 'endo-ft4',
    name: 'Free T4 (Thyroxine)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['ft4', 'free thyroxine'],
    results: [
      { testCode: 'FT4', name: 'Free T4 (Thyroxine)', value: '0.5', numericValue: 0.5, units: 'ng/dL', referenceRange: '0.8–1.8', flag: 'L' },
    ],
  },
  {
    id: 'endo-a1c',
    name: 'Hemoglobin A1c',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['hba1c', 'glycated hemoglobin'],
    results: [
      { testCode: 'A1C', name: 'Hemoglobin A1c', value: '5.4', numericValue: 5.4, units: '%', referenceRange: '4.0–5.6', flag: '' },
    ],
  },
  {
    id: 'endo-insulin',
    name: 'Insulin (Fasting)',
    category: 'Endocrine',
    resultType: 'single',
    results: [
      { testCode: 'INS', name: 'Insulin, Fasting', value: '8.6', numericValue: 8.6, units: 'uIU/mL', referenceRange: '2.6–24.9', flag: '' },
    ],
  },
  {
    id: 'endo-igf1',
    name: 'Insulin-Like Growth Factor 1 (IGF-1)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['somatomedin c'],
    results: [
      { testCode: 'IGF1', name: 'IGF-1', value: '142', numericValue: 142, units: 'ng/mL', referenceRange: '72–230', flag: '' },
    ],
  },
  {
    id: 'endo-lh',
    name: 'Luteinizing Hormone (LH)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['lh'],
    results: [
      { testCode: 'LH', name: 'Luteinizing Hormone (LH)', value: '6.8', numericValue: 6.8, units: 'mIU/mL', referenceRange: '2.4–12.6', flag: '' },
    ],
  },
  {
    id: 'endo-pth',
    name: 'Parathyroid Hormone (PTH, Intact)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['pth'],
    results: [
      { testCode: 'PTH', name: 'PTH, Intact', value: '41', numericValue: 41, units: 'pg/mL', referenceRange: '15–65', flag: '' },
    ],
  },
  {
    id: 'endo-prolactin',
    name: 'Prolactin',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['prl'],
    results: [
      { testCode: 'PRL', name: 'Prolactin, Serum', value: '29.0', numericValue: 29.0, units: 'ng/mL', referenceRange: '4.8–23.3', flag: 'H' },
    ],
  },
  {
    id: 'endo-hcg',
    name: 'Quantitative hCG (Serum)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['beta hcg', 'pregnancy test'],
    results: [
      { testCode: 'BHCG', name: 'hCG, Quantitative Serum', value: '<1', numericValue: 0, units: 'mIU/mL', referenceRange: '<5 (Negative)', flag: '' },
    ],
  },
  {
    id: 'endo-rt3',
    name: 'Reverse T3',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['rt3'],
    results: [
      { testCode: 'RT3', name: 'Reverse T3, Serum', value: '10', numericValue: 10, units: 'ng/dL', referenceRange: '8–25', flag: '' },
    ],
  },
  {
    id: 'endo-testo',
    name: 'Testosterone (Total & Free)',
    category: 'Endocrine',
    resultType: 'panel',
    results: [
      { testCode: 'TEST-T', name: 'Testosterone, Total', value: '24', numericValue: 24, units: 'ng/dL', referenceRange: '8–48', flag: '' },
      { testCode: 'TEST-F', name: 'Testosterone, Free', value: '2.1', numericValue: 2.1, units: 'pg/mL', referenceRange: '0.6–3.8', flag: '' },
    ],
  },
  {
    id: 'endo-thyroglobulin',
    name: 'Thyroglobulin',
    category: 'Endocrine',
    resultType: 'single',
    results: [
      { testCode: 'TG', name: 'Thyroglobulin, Serum', value: '18.4', numericValue: 18.4, units: 'ng/mL', referenceRange: '1.5–38.5', flag: '' },
    ],
  },
  {
    id: 'endo-tsh',
    name: 'Thyroid-Stimulating Hormone (TSH)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['tsh', 'thyrotropin'],
    results: [
      { testCode: 'TSH', name: 'TSH', value: '42.6', numericValue: 42.6, units: 'mIU/L', referenceRange: '0.45–4.50', flag: 'H' },
    ],
  },
  {
    id: 'endo-tsi',
    name: 'Thyroid-Stimulating Immunoglobulin (TSI)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['tsi'],
    results: [
      { testCode: 'TSI', name: 'Thyroid-Stimulating Immunoglobulin (TSI)', value: '<0.10', numericValue: 0.05, units: 'IU/L', referenceRange: '<0.55', flag: '' },
    ],
  },
  {
    id: 'endo-tt3',
    name: 'Total T3 (Triiodothyronine)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['t3 total'],
    results: [
      { testCode: 'TT3', name: 'Total T3 (Triiodothyronine)', value: '78', numericValue: 78, units: 'ng/dL', referenceRange: '80–200', flag: 'L' },
    ],
  },
  {
    id: 'endo-tt4',
    name: 'Total T4 (Thyroxine)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['t4 total'],
    results: [
      { testCode: 'TT4', name: 'Total T4 (Thyroxine)', value: '3.9', numericValue: 3.9, units: 'ug/dL', referenceRange: '5.0–12.0', flag: 'L' },
    ],
  },
  {
    id: 'endo-trab',
    name: 'TSH Receptor Antibodies (TRAb)',
    category: 'Endocrine',
    resultType: 'single',
    synonyms: ['trab', 'thyrotropin receptor antibody'],
    results: [
      { testCode: 'TRAB', name: 'TSH Receptor Antibodies (TRAb)', value: '0.42', numericValue: 0.42, units: 'IU/L', referenceRange: '<1.75', flag: '' },
    ],
  },

  // 3. CARDIAC
  {
    id: 'card-apob',
    name: 'Apolipoprotein B (ApoB)',
    category: 'Cardiac',
    resultType: 'single',
    synonyms: ['apob'],
    results: [
      { testCode: 'APOB', name: 'Apolipoprotein B (ApoB)', value: '124', numericValue: 124, units: 'mg/dL', referenceRange: '<90', flag: 'H' },
    ],
  },
  {
    id: 'card-bnp',
    name: 'B-Type Natriuretic Peptide (BNP)',
    category: 'Cardiac',
    resultType: 'single',
    synonyms: ['bnp'],
    results: [
      { testCode: 'BNP', name: 'B-Type Natriuretic Peptide (BNP)', value: '38', numericValue: 38, units: 'pg/mL', referenceRange: '<100', flag: '' },
    ],
  },
  {
    id: 'card-ck',
    name: 'Creatine Kinase (CK, Total)',
    category: 'Cardiac',
    resultType: 'single',
    synonyms: ['cpk', 'creatine phosphokinase', 'muscle enzyme'],
    results: [
      { testCode: 'CK', name: 'Creatine Kinase (CK), Total', value: '412', numericValue: 412, units: 'U/L', referenceRange: '26–192', flag: 'H' },
    ],
  },
  {
    id: 'card-ckmb',
    name: 'CK-MB',
    category: 'Cardiac',
    resultType: 'single',
    results: [
      { testCode: 'CKMB', name: 'CK-MB', value: '2.1', numericValue: 2.1, units: 'ng/mL', referenceRange: '<5.0', flag: '' },
    ],
  },
  {
    id: 'card-lpa',
    name: 'Lipoprotein(a)',
    category: 'Cardiac',
    resultType: 'single',
    synonyms: ['lp(a)'],
    results: [
      { testCode: 'LPA', name: 'Lipoprotein(a)', value: '18', numericValue: 18, units: 'mg/dL', referenceRange: '<30', flag: '' },
    ],
  },
  {
    id: 'card-ntprobnp',
    name: 'NT-proBNP',
    category: 'Cardiac',
    resultType: 'single',
    results: [
      { testCode: 'NTPROBNP', name: 'NT-proBNP', value: '72', numericValue: 72, units: 'pg/mL', referenceRange: '<125', flag: '' },
    ],
  },
  {
    id: 'card-trop',
    name: 'Troponin I (High-Sensitivity)',
    category: 'Cardiac',
    resultType: 'single',
    synonyms: ['hs-tni', 'troponin'],
    results: [
      { testCode: 'TROP', name: 'Troponin I, High-Sensitivity', value: '<0.01', numericValue: 0.005, units: 'ng/mL', referenceRange: '<0.04', flag: '' },
    ],
  },

  // 4. HEMATOLOGY & COAGULATION
  {
    id: 'hem-aptt',
    name: 'Activated Partial Thromboplastin Time (aPTT)',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    synonyms: ['ptt'],
    results: [
      { testCode: 'APTT', name: 'aPTT', value: '29.4', numericValue: 29.4, units: 'sec', referenceRange: '25.0–35.0', flag: '' },
    ],
  },
  {
    id: 'hem-ddimer',
    name: 'D-Dimer (Quantitative)',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    results: [
      { testCode: 'DDIM', name: 'D-Dimer, Quantitative', value: '0.28', numericValue: 0.28, units: 'ug/mL FEU', referenceRange: '<0.50', flag: '' },
    ],
  },
  {
    id: 'hem-ferritin',
    name: 'Ferritin',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    results: [
      { testCode: 'FERR', name: 'Ferritin', value: '34', numericValue: 34, units: 'ng/mL', referenceRange: '15–150', flag: '' },
    ],
  },
  {
    id: 'hem-folate',
    name: 'Folate (Serum)',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    synonyms: ['folic acid'],
    results: [
      { testCode: 'FOL', name: 'Folate, Serum', value: '14.2', numericValue: 14.2, units: 'ng/mL', referenceRange: '>4.0', flag: '' },
    ],
  },
  {
    id: 'hem-haptoglobin',
    name: 'Haptoglobin',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    results: [
      { testCode: 'HAPT', name: 'Haptoglobin', value: '118', numericValue: 118, units: 'mg/dL', referenceRange: '30–200', flag: '' },
    ],
  },
  {
    id: 'hem-ldh',
    name: 'Lactate Dehydrogenase (LDH)',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    results: [
      { testCode: 'LDH', name: 'Lactate Dehydrogenase (LDH)', value: '188', numericValue: 188, units: 'U/L', referenceRange: '120–246', flag: '' },
    ],
  },
  {
    id: 'hem-smear',
    name: 'Peripheral Blood Smear',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    results: [
      {
        testCode: 'SMEAR',
        name: 'Peripheral Blood Smear',
        value: 'Normocytic, normochromic RBCs; normal WBC and platelet morphology',
        units: '',
        referenceRange: 'Normal morphology',
        flag: '',
      },
    ],
  },
  {
    id: 'hem-pt',
    name: 'Prothrombin Time (PT / INR)',
    category: 'Hematology & Coagulation',
    resultType: 'panel',
    synonyms: ['pt', 'inr'],
    results: [
      { testCode: 'PT', name: 'Prothrombin Time (PT)', value: '11.4', numericValue: 11.4, units: 'sec', referenceRange: '9.5–13.5', flag: '' },
      { testCode: 'INR', name: 'INR', value: '1.0', numericValue: 1.0, units: '', referenceRange: '0.8–1.2', flag: '' },
    ],
  },
  {
    id: 'hem-retic',
    name: 'Reticulocyte Count',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    results: [
      { testCode: 'RETIC', name: 'Reticulocyte Count', value: '1.1', numericValue: 1.1, units: '%', referenceRange: '0.5–2.0', flag: '' },
    ],
  },
  {
    id: 'hem-iron',
    name: 'Serum Iron',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    results: [
      { testCode: 'FE', name: 'Serum Iron', value: '62', numericValue: 62, units: 'ug/dL', referenceRange: '50–170', flag: '' },
    ],
  },
  {
    id: 'hem-tibc',
    name: 'TIBC & Transferrin Saturation',
    category: 'Hematology & Coagulation',
    resultType: 'panel',
    results: [
      { testCode: 'TIBC', name: 'Total Iron-Binding Capacity (TIBC)', value: '378', numericValue: 378, units: 'ug/dL', referenceRange: '250–450', flag: '' },
      { testCode: 'TSAT', name: 'Transferrin Saturation', value: '16.4', numericValue: 16.4, units: '%', referenceRange: '15.0–50.0', flag: '' },
    ],
  },
  {
    id: 'hem-b12',
    name: 'Vitamin B12',
    category: 'Hematology & Coagulation',
    resultType: 'single',
    synonyms: ['cobalamin'],
    results: [
      { testCode: 'B12', name: 'Vitamin B12', value: '465', numericValue: 465, units: 'pg/mL', referenceRange: '232–1245', flag: '' },
    ],
  },

  // 5. INFLAMMATORY & AUTOIMMUNE
  {
    id: 'imm-anticcp',
    name: 'Anti-CCP Antibodies',
    category: 'Inflammatory & Autoimmune',
    resultType: 'single',
    results: [
      { testCode: 'CCP', name: 'Anti-CCP IgG', value: '<16', numericValue: 8, units: 'U/mL', referenceRange: '<20 (Negative)', flag: '' },
    ],
  },
  {
    id: 'imm-ana',
    name: 'Antinuclear Antibody (ANA)',
    category: 'Inflammatory & Autoimmune',
    resultType: 'single',
    synonyms: ['ana screen'],
    results: [
      { testCode: 'ANA', name: 'Antinuclear Antibody (ANA) Screen', value: 'Negative', units: '', referenceRange: 'Negative', flag: '' },
    ],
  },
  {
    id: 'imm-celiac',
    name: 'Celiac Tissue Transglutaminase IgA (tTG-IgA)',
    category: 'Inflammatory & Autoimmune',
    resultType: 'single',
    synonyms: ['celiac', 'ttg'],
    results: [
      { testCode: 'TTG', name: 'Tissue Transglutaminase IgA (tTG-IgA)', value: '<2', numericValue: 1, units: 'U/mL', referenceRange: '<15 (Negative)', flag: '' },
    ],
  },
  {
    id: 'imm-c3c4',
    name: 'Complement C3 & C4',
    category: 'Inflammatory & Autoimmune',
    resultType: 'panel',
    results: [
      { testCode: 'C3', name: 'Complement C3', value: '114', numericValue: 114, units: 'mg/dL', referenceRange: '82–185', flag: '' },
      { testCode: 'C4', name: 'Complement C4', value: '24', numericValue: 24, units: 'mg/dL', referenceRange: '15–53', flag: '' },
    ],
  },
  {
    id: 'imm-crp',
    name: 'C-Reactive Protein (CRP)',
    category: 'Inflammatory & Autoimmune',
    resultType: 'single',
    synonyms: ['crp'],
    results: [
      { testCode: 'CRP', name: 'C-Reactive Protein (CRP)', value: '1.8', numericValue: 1.8, units: 'mg/L', referenceRange: '<5.0', flag: '' },
    ],
  },
  {
    id: 'imm-esr',
    name: 'Erythrocyte Sedimentation Rate (ESR)',
    category: 'Inflammatory & Autoimmune',
    resultType: 'single',
    synonyms: ['sed rate'],
    results: [
      { testCode: 'ESR', name: 'Erythrocyte Sedimentation Rate (ESR)', value: '16', numericValue: 16, units: 'mm/hr', referenceRange: '0–20', flag: '' },
    ],
  },
  {
    id: 'imm-rf',
    name: 'Rheumatoid Factor (RF)',
    category: 'Inflammatory & Autoimmune',
    resultType: 'single',
    results: [
      { testCode: 'RF', name: 'Rheumatoid Factor', value: '<10', numericValue: 5, units: 'IU/mL', referenceRange: '<14', flag: '' },
    ],
  },
  {
    id: 'imm-iga',
    name: 'Total Serum IgA',
    category: 'Inflammatory & Autoimmune',
    resultType: 'single',
    results: [
      { testCode: 'IGA', name: 'Immunoglobulin A (IgA)', value: '194', numericValue: 194, units: 'mg/dL', referenceRange: '70–400', flag: '' },
    ],
  },

  // 6. METABOLIC & NUTRITIONAL
  {
    id: 'met-ammonia',
    name: 'Ammonia (Plasma)',
    category: 'Metabolic & Nutritional',
    resultType: 'single',
    results: [
      { testCode: 'NH3', name: 'Ammonia, Plasma', value: '24', numericValue: 24, units: 'umol/L', referenceRange: '11–32', flag: '' },
    ],
  },
  {
    id: 'met-mg',
    name: 'Magnesium (Serum)',
    category: 'Metabolic & Nutritional',
    resultType: 'single',
    results: [
      { testCode: 'MG', name: 'Magnesium, Serum', value: '2.0', numericValue: 2.0, units: 'mg/dL', referenceRange: '1.6–2.6', flag: '' },
    ],
  },
  {
    id: 'met-phos',
    name: 'Phosphorus (Serum)',
    category: 'Metabolic & Nutritional',
    resultType: 'single',
    results: [
      { testCode: 'PHOS', name: 'Phosphorus, Serum', value: '3.4', numericValue: 3.4, units: 'mg/dL', referenceRange: '2.5–4.5', flag: '' },
    ],
  },
  {
    id: 'met-prealbumin',
    name: 'Prealbumin',
    category: 'Metabolic & Nutritional',
    resultType: 'single',
    results: [
      { testCode: 'PALB', name: 'Prealbumin', value: '25', numericValue: 25, units: 'mg/dL', referenceRange: '18–38', flag: '' },
    ],
  },
  {
    id: 'met-osmo',
    name: 'Serum Osmolality',
    category: 'Metabolic & Nutritional',
    resultType: 'single',
    results: [
      { testCode: 'OSMO', name: 'Osmolality, Serum', value: '278', numericValue: 278, units: 'mOsm/kg', referenceRange: '275–295', flag: '' },
    ],
  },
  {
    id: 'met-uric',
    name: 'Uric Acid',
    category: 'Metabolic & Nutritional',
    resultType: 'single',
    results: [
      { testCode: 'URIC', name: 'Uric Acid, Serum', value: '5.1', numericValue: 5.1, units: 'mg/dL', referenceRange: '2.6–6.0', flag: '' },
    ],
  },
  {
    id: 'met-vitd',
    name: 'Vitamin D (25-Hydroxy)',
    category: 'Metabolic & Nutritional',
    resultType: 'single',
    synonyms: ['25-oh vitamin d', 'cholecalciferol'],
    results: [
      { testCode: 'VITD', name: 'Vitamin D, 25-Hydroxy', value: '24', numericValue: 24, units: 'ng/mL', referenceRange: '30–100', flag: 'L' },
    ],
  },

  // 7. TOXICOLOGY & SCREENING
  {
    id: 'tox-apap',
    name: 'Acetaminophen Level',
    category: 'Toxicology & Screening',
    resultType: 'single',
    results: [
      { testCode: 'APAP', name: 'Acetaminophen, Serum', value: '<5.0', numericValue: 0, units: 'ug/mL', referenceRange: 'Negative (<10.0)', flag: '' },
    ],
  },
  {
    id: 'tox-lead',
    name: 'Blood Lead Level',
    category: 'Toxicology & Screening',
    resultType: 'single',
    results: [
      { testCode: 'PB', name: 'Lead, Whole Blood', value: '<1.0', numericValue: 0.5, units: 'ug/dL', referenceRange: '<5.0', flag: '' },
    ],
  },
  {
    id: 'tox-metals',
    name: 'Heavy Metals Panel (Blood)',
    category: 'Toxicology & Screening',
    resultType: 'panel',
    results: [
      { testCode: 'PB', name: 'Lead, Blood', value: '<1.0', numericValue: 0.5, units: 'ug/dL', referenceRange: '<5.0', flag: '' },
      { testCode: 'HG', name: 'Mercury, Blood', value: '1.8', numericValue: 1.8, units: 'ug/L', referenceRange: '<10.0', flag: '' },
      { testCode: 'AS', name: 'Arsenic, Blood', value: '2.2', numericValue: 2.2, units: 'ug/L', referenceRange: '<12.0', flag: '' },
    ],
  },
  {
    id: 'tox-sal',
    name: 'Salicylate Level',
    category: 'Toxicology & Screening',
    resultType: 'single',
    results: [
      { testCode: 'SAL', name: 'Salicylate, Serum', value: '<2.0', numericValue: 0, units: 'mg/dL', referenceRange: 'Negative (<3.0)', flag: '' },
    ],
  },
  {
    id: 'tox-etoh',
    name: 'Serum Ethanol',
    category: 'Toxicology & Screening',
    resultType: 'single',
    results: [
      { testCode: 'ETOH', name: 'Ethanol, Serum', value: '<10', numericValue: 0, units: 'mg/dL', referenceRange: 'Negative (<10)', flag: '' },
    ],
  },
  {
    id: 'tox-uds',
    name: 'Urine Drug Screen',
    category: 'Toxicology & Screening',
    resultType: 'single',
    synonyms: ['uds', 'toxicology screen'],
    results: [
      {
        testCode: 'UDS',
        name: 'Urine Drug Screen (Amphetamines, Barbiturates, Benzodiazepines, Cannabinoids, Cocaine, Opiates, PCP, Methadone)',
        value: 'Negative (all panels)',
        units: '',
        referenceRange: 'Negative',
        flag: '',
      },
    ],
  },

  // 8. IMAGING & SPECIAL STUDIES
  {
    id: 'img-brain-mri',
    name: 'Brain MRI (without contrast)',
    category: 'Imaging & Special Studies',
    resultType: 'report',
    report: {
      title: 'MRI Brain Without Contrast',
      modality: 'Neuroradiology',
      orderedBy: 'Student Request',
      technique: 'Multiplanar T1, T2, FLAIR, and diffusion-weighted imaging of the brain without intravenous contrast.',
      findings: [
        'Cerebral parenchyma demonstrates normal gray-white matter differentiation with no acute infarction, mass, or abnormal signal.',
        'Ventricular system and sulci are normal in size and configuration for age. No midline shift or herniation.',
        'Pituitary gland, sella turcica, and optic chiasm appear normal in size and contour.',
        'Paranasal sinuses and mastoid air cells are clear.',
      ],
      summary: 'Normal non-contrast MRI of the brain.',
    },
  },
  {
    id: 'img-carotid',
    name: 'Carotid Duplex Ultrasound',
    category: 'Imaging & Special Studies',
    resultType: 'report',
    report: {
      title: 'Carotid Duplex Ultrasound',
      modality: 'Vascular Ultrasound',
      orderedBy: 'Student Request',
      technique: 'Grayscale, color, and spectral Doppler evaluation of the bilateral common, internal, and external carotid arteries.',
      findings: [
        'Bilateral common and internal carotid arteries demonstrate normal intima-media thickness without hemodynamically significant plaque or stenosis.',
        'Peak systolic velocities are within normal limits bilaterally (<125 cm/s).',
        'Antegrade flow is present in both vertebral arteries.',
      ],
      summary: 'No hemodynamically significant carotid artery stenosis bilaterally.',
    },
  },
  {
    id: 'img-cxr',
    name: 'Chest X-Ray (PA & Lateral)',
    category: 'Imaging & Special Studies',
    resultType: 'report',
    synonyms: ['cxr', 'chest radiograph'],
    report: {
      title: 'Chest Radiograph (2 Views: PA & Lateral)',
      modality: 'Radiography',
      orderedBy: 'Student Request',
      technique: 'Posteroanterior and lateral upright chest radiographs.',
      findings: [
        'Lungs are clear bilaterally without focal consolidation, pulmonary edema, or pleural effusion.',
        'Cardiomediastinal silhouette is normal in size and contour.',
        'No pneumothorax. Visualized osseous structures are unremarkable.',
      ],
      summary: 'Normal chest radiograph with clear lungs and normal cardiomediastinal silhouette.',
    },
  },
  {
    id: 'img-dexa',
    name: 'DEXA Bone Density Scan',
    category: 'Imaging & Special Studies',
    resultType: 'report',
    report: {
      title: 'Dual-Energy X-Ray Absorptiometry (DEXA)',
      modality: 'Bone Densitometry',
      orderedBy: 'Student Request',
      technique: 'Bone mineral density assessment of the lumbar spine (L1–L4) and bilateral proximal femora.',
      findings: [
        'Lumbar spine (L1–L4) T-score: -0.3 (Z-score +0.1).',
        'Left femoral neck T-score: -0.5 (Z-score -0.1).',
        'Left total hip T-score: -0.4 (Z-score 0.0).',
      ],
      summary: 'Normal bone mineral density at lumbar spine and proximal femur.',
    },
  },
  {
    id: 'img-echo',
    name: 'Echocardiogram (Transthoracic)',
    category: 'Imaging & Special Studies',
    resultType: 'report',
    synonyms: ['tte', 'cardiac ultrasound'],
    report: {
      title: 'Transthoracic Echocardiogram (TTE)',
      modality: 'Echocardiography',
      orderedBy: 'Student Request',
      technique: '2D, M-mode, and color/spectral Doppler transthoracic echocardiography.',
      findings: [
        'Left ventricle is normal in size and wall thickness with preserved systolic function; estimated LVEF 62%.',
        'Right ventricle is normal in size and systolic function.',
        'No significant valvular regurgitation or stenosis across mitral, aortic, tricuspid, or pulmonic valves.',
        'Pericardium appears normal with no pericardial effusion. Resting heart rate during study: 57 bpm.',
      ],
      summary: 'Normal biventricular size and systolic function (LVEF 62%), normal valves, no pericardial effusion.',
    },
  },
  {
    id: 'img-ncs',
    name: 'Nerve Conduction Study / EMG (Upper Extremities)',
    category: 'Imaging & Special Studies',
    resultType: 'report',
    synonyms: ['emg', 'ncs', 'carpal tunnel'],
    report: {
      title: 'Electrodiagnostic Study (NCS / EMG) — Bilateral Upper Extremities',
      modality: 'Neurophysiology',
      orderedBy: 'Student Request',
      technique: 'Median and ulnar motor and sensory nerve conduction studies bilaterally with needle EMG screen.',
      findings: [
        'Bilateral median and ulnar motor distal latencies, compound muscle action potential amplitudes, and conduction velocities are within normal reference limits.',
        'Median and ulnar sensory peak latencies and amplitudes are symmetric and within normal limits.',
        'Needle EMG of sampled upper extremity muscles demonstrates normal insertional activity and no spontaneous denervation potentials.',
      ],
      summary: 'Normal bilateral upper extremity nerve conduction studies and needle EMG without electrodiagnostic evidence of entrapment neuropathy or myopathy.',
    },
  },
  {
    id: 'img-pelvic-us',
    name: 'Pelvic Ultrasound (Transabdominal/Transvaginal)',
    category: 'Imaging & Special Studies',
    resultType: 'report',
    synonyms: ['uterine ultrasound'],
    report: {
      title: 'Pelvic Ultrasound',
      modality: 'Ultrasound',
      orderedBy: 'Student Request',
      technique: 'Transabdominal and transvaginal grayscale and color Doppler ultrasound of the pelvis.',
      findings: [
        'Uterus measures 7.8 x 4.6 x 3.9 cm with homogeneous myometrial echotexture and no discrete leiomyomas or focal lesions.',
        'Endometrial stripe measures 8 mm, homogeneous and smooth.',
        'Right and left ovaries are normal in size and appearance with physiologic follicles; no adnexal masses or free pelvic fluid.',
      ],
      summary: 'Normal uterus, endometrium, and ovaries without structural uterine pathology.',
    },
  },
  {
    id: 'img-neck-us',
    name: 'Thyroid Ultrasound',
    category: 'Imaging & Special Studies',
    resultType: 'report',
    synonyms: ['neck ultrasound', 'gland ultrasound'],
    report: {
      title: 'Ultrasound of the Thyroid Gland',
      modality: 'Ultrasound',
      orderedBy: 'Student Request',
      technique: 'High-resolution linear-array grayscale and color Doppler sonography of the anterior neck.',
      findings: [
        'Gland dimensions: Right lobe measures 5.4 x 2.1 x 1.9 cm; left lobe measures 5.2 x 2.0 x 1.8 cm; isthmus measures 0.6 cm in anteroposterior thickness (mildly and diffusely enlarged).',
        'Parenchymal echotexture: Diffusely heterogeneous and hypoechoic throughout both lobes and the isthmus.',
        'Vascularity: Color Doppler demonstrates diffusely increased parenchymal vascularity.',
        'Focal lesions: No discrete solid or cystic nodules are identified.',
        'Lymph nodes: Survey of bilateral cervical lymph node chains reveals no suspicious lymphadenopathy.',
      ],
      summary:
        'Mildly and diffusely enlarged gland with heterogeneous, hypoechoic texture and increased vascularity; no discrete nodules and no suspicious lymph nodes.',
    },
  },
];
