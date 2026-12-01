export type LabFlag = 'H' | 'L' | '';

export interface RelativeDateSpec {
  /** Negative values = past, 0 = today, positive = future */
  monthsOffset?: number;
  weeksOffset?: number;
  daysOffset?: number;
  label: string;
}

export interface PatientDemographics {
  fullName: string;
  ageYears: number;
  sex: string;
  pronouns: string;
  ethnicity: string;
  preferredLanguage: string;
  occupation: string;
  maritalStatus: string;
  householdSummary: string;
  heightDisplay: string;
  heightInches: number;
  mrn: string;
}

export interface PatientContact {
  addressLine1: string;
  cityStateZip: string;
  phone: string;
  email: string;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactPhone: string;
}

export interface InsuranceInfo {
  planName: string;
  groupNumber: string;
  memberId: string;
  primaryClinic: string;
  primaryProvider: string;
}

export interface MedicationItem {
  name: string;
  dosage: string;
  frequency: string;
  indication: string;
}

export interface AllergyItem {
  substance: string;
  reaction: string;
  severity: string;
}

export interface FamilyHistoryItem {
  relation: string;
  notes: string;
}

export interface AppointmentRecord {
  id: string;
  dateSpec: RelativeDateSpec;
  visitType: string;
  provider: string;
  reasonOrContext: string;
  performed: string[];
  upcoming?: boolean;
}

export interface VitalRecord {
  id: string;
  dateSpec: RelativeDateSpec;
  weightLb: number;
  bmi: number;
  heartRateBpm: number;
  heartRateFlag?: LabFlag;
  systolicMmHg: number;
  diastolicMmHg: number;
  temperatureF: number;
  respiratoryRate: number;
  spo2Percent: number;
}

export interface LabAnalyteResult {
  testCode: string;
  name: string;
  value: string;
  numericValue?: number;
  units: string;
  referenceRange: string;
  flag: LabFlag;
}

export interface RoutineLabPanel {
  id: string;
  dateSpec: RelativeDateSpec;
  panelName: string;
  orderedBy: string;
  results: LabAnalyteResult[];
}

export interface ClinicalMessageEntry {
  id: string;
  senderRole: 'patient' | 'provider';
  senderName: string;
  dateSpec: RelativeDateSpec;
  body: string;
}

export interface MessageThread {
  id: string;
  subject: string;
  category: string;
  dateSpec: RelativeDateSpec;
  messages: ClinicalMessageEntry[];
}

export interface TestReport {
  id: string;
  title: string;
  modality: string;
  dateSpec: RelativeDateSpec;
  orderedBy: string;
  technique?: string;
  findings: string[];
  summary: string;
  sourceLabel?: 'Routine' | 'Requested';
}

export type CatalogCategory =
  | 'Common Panels'
  | 'Endocrine'
  | 'Cardiac'
  | 'Hematology & Coagulation'
  | 'Inflammatory & Autoimmune'
  | 'Metabolic & Nutritional'
  | 'Toxicology & Screening'
  | 'Imaging & Special Studies';

export interface CatalogTestItem {
  id: string;
  name: string;
  category: CatalogCategory;
  resultType: 'single' | 'panel' | 'report';
  synonyms?: string[];
  results?: LabAnalyteResult[];
  report?: Omit<TestReport, 'id' | 'dateSpec' | 'sourceLabel'>;
}

export interface RequestedLabRecord {
  requestId: string;
  testId: string;
  testName: string;
  category: CatalogCategory;
  justification: string;
  status: 'pending' | 'completed';
  readyAtMs: number;
  requestedDateFormatted: string;
  resultType: 'single' | 'panel' | 'report';
  results?: LabAnalyteResult[];
  report?: Omit<TestReport, 'id' | 'dateSpec' | 'sourceLabel'>;
}

export interface FinalAssessmentData {
  diagnosis: string;
  physiologyExplanation: string;
  submitted: boolean;
}

export interface PortalState {
  studentName: string;
  enteredPortal: boolean;
  requestedLabs: RequestedLabRecord[];
  finalAssessment: FinalAssessmentData;
}
