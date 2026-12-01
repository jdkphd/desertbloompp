import React, { useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { FinalAssessmentData } from '../types/portal';
import { ConfirmDialog } from './ConfirmDialog';

interface AssessmentViewProps {
  assessment: FinalAssessmentData;
  onUpdateDraft: (diagnosis: string, physiologyExplanation: string) => void;
  onSubmitAssessment: () => void;
  onNavigateToCaseLog: () => void;
}

export const AssessmentView: React.FC<AssessmentViewProps> = ({
  assessment,
  onUpdateDraft,
  onSubmitAssessment,
  onNavigateToCaseLog,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assessment.diagnosis.trim() || !assessment.physiologyExplanation.trim()) {
      setValidationError(
        'Both "Diagnosis" and "Explanation of the underlying physiology" are required before submitting.'
      );
      return;
    }
    setValidationError('');
    setConfirmOpen(true);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div className="pb-4 border-b border-slate-200">
        <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">
          Submit Final Assessment
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Synthesize the patient&apos;s presentation, clinical trends, and diagnostic results into a
          final diagnosis and physiological explanation.
        </p>
      </div>

      {assessment.submitted ? (
        <section
          aria-labelledby="submitted-assessment-heading"
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5 text-[#0F5E59]">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3 id="submitted-assessment-heading" className="text-lg font-semibold text-slate-900">
                Final Assessment Submitted
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Read-Only</span>
            </span>
          </div>

          <p className="text-sm text-slate-600">
            Your final assessment has been recorded in your case log, and laboratory ordering is now
            locked.
          </p>

          <div className="space-y-5">
            <div>
              <h4 className="text-xs font-semibold text-slate-500">Diagnosis</h4>
              <div className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-900 whitespace-pre-wrap">
                {assessment.diagnosis}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500">
                Explanation of the Underlying Physiology
              </h4>
              <div className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                {assessment.physiologyExplanation}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onNavigateToCaseLog}
              className="inline-flex items-center justify-center rounded-lg bg-[#0F5E59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4945] transition-colors"
            >
              Open Case Log &amp; Save as PDF
            </button>
          </div>
        </section>
      ) : (
        <form
          onSubmit={handleRequestSubmit}
          noValidate
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-6"
        >
          <div>
            <label htmlFor="final-diagnosis-input" className="block text-sm font-semibold text-slate-900">
              Diagnosis <span className="text-red-700">*</span>
            </label>
            <input
              id="final-diagnosis-input"
              type="text"
              required
              value={assessment.diagnosis}
              onChange={(e) => {
                onUpdateDraft(e.target.value, assessment.physiologyExplanation);
                if (validationError) setValidationError('');
              }}
              placeholder="Enter your primary diagnosis"
              className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="final-physiology-input"
              className="block text-sm font-semibold text-slate-900"
            >
              Explanation of the underlying physiology <span className="text-red-700">*</span>
            </label>
            <textarea
              id="final-physiology-input"
              rows={9}
              required
              value={assessment.physiologyExplanation}
              onChange={(e) => {
                onUpdateDraft(assessment.diagnosis, e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="Explain the physiological mechanisms linking the patient's symptoms, vital sign trends, routine laboratory changes, and any additional diagnostic findings..."
              className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 focus:outline-none leading-relaxed"
            />
          </div>

          {validationError && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {validationError}
            </p>
          )}

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Draft entries are saved automatically in your browser.
            </p>
            <button
              type="submit"
              className="rounded-lg bg-[#0F5E59] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4945] transition-colors whitespace-nowrap"
            >
              Submit Final Assessment
            </button>
          </div>
        </form>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Confirm Final Submission"
        message="Are you sure? Once you submit, you won't be able to request more labs."
        confirmLabel="Submit Final Assessment"
        onConfirm={() => {
          setConfirmOpen(false);
          onSubmitAssessment();
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
