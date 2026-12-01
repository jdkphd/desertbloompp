import { PortalState } from '../types/portal';
import { RelativeDateSpec } from '../types/portal';

const STORAGE_KEY = 'dbfh_patient_portal_case_v1';

export const DEFAULT_PORTAL_STATE: PortalState = {
  studentName: '',
  enteredPortal: false,
  requestedLabs: [],
  finalAssessment: {
    diagnosis: '',
    physiologyExplanation: '',
    submitted: false,
  },
};

export function loadPortalState(): PortalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PortalState>;
    return {
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      enteredPortal: Boolean(parsed.enteredPortal && parsed.studentName?.trim()),
      requestedLabs: Array.isArray(parsed.requestedLabs) ? parsed.requestedLabs : [],
      finalAssessment: {
        diagnosis: parsed.finalAssessment?.diagnosis ?? '',
        physiologyExplanation: parsed.finalAssessment?.physiologyExplanation ?? '',
        submitted: Boolean(parsed.finalAssessment?.submitted),
      },
    };
  } catch {
    return DEFAULT_PORTAL_STATE;
  }
}

export function savePortalState(state: PortalState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearPortalState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

/**
 * Resolves a RelativeDateSpec against the current local date so all chart
 * records remain current whenever the portal is opened.
 */
export function resolveRelativeDate(spec: RelativeDateSpec, referenceDate: Date = new Date()): Date {
  const date = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  if (spec.monthsOffset) {
    const targetMonth = date.getMonth() + spec.monthsOffset;
    const originalDay = date.getDate();
    date.setDate(1);
    date.setMonth(targetMonth);
    const maxDayInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    date.setDate(Math.min(originalDay, maxDayInMonth));
  }
  if (spec.weeksOffset) {
    date.setDate(date.getDate() + spec.weeksOffset * 7);
  }
  if (spec.daysOffset) {
    date.setDate(date.getDate() + spec.daysOffset);
  }
  return date;
}

export function formatClinicalDate(spec: RelativeDateSpec, referenceDate: Date = new Date()): string {
  const resolved = resolveRelativeDate(spec, referenceDate);
  return resolved.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateWithRelative(spec: RelativeDateSpec, referenceDate: Date = new Date()): string {
  const formatted = formatClinicalDate(spec, referenceDate);
  return `${formatted} (${spec.label})`;
}

export function getTodayFormatted(referenceDate: Date = new Date()): string {
  return referenceDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function calculateRelativeDob(ageYears: number, referenceDate: Date = new Date()): string {
  const dob = new Date(referenceDate.getFullYear() - ageYears, referenceDate.getMonth() - 3, 14);
  return dob.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
