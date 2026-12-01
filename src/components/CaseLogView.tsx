import React from 'react';
import { Printer, ClipboardList } from 'lucide-react';
import { CLINIC_INFO, PATIENT_PROFILE } from '../data/caseData';
import { FinalAssessmentData, RequestedLabRecord } from '../types/portal';

interface CaseLogViewProps {
  studentName: string;
  requestedLabs: RequestedLabRecord[];
  assessment: FinalAssessmentData;
}

export const CaseLogView: React.FC<CaseLogViewProps> = ({
  studentName,
  requestedLabs,
  assessment,
}) => {
  const statusLabel = assessment.submitted ? 'Final assessment submitted' : 'In progress';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 print-container">
      {/* Header Bar */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Case Log</h2>
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${
                assessment.submitted
                  ? 'bg-teal-50 text-[#0F5E59] border-teal-200'
                  : 'bg-slate-100 text-slate-700 border-slate-300'
              }`}
            >
              {statusLabel}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            {CLINIC_INFO.name} ({CLINIC_INFO.location}) · Patient: {PATIENT_PROFILE.demographics.fullName} (
            {PATIENT_PROFILE.demographics.ageYears} yo {PATIENT_PROFILE.demographics.sex})
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="no-print inline-flex items-center gap-2 rounded-lg bg-[#0F5E59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4945] transition-colors whitespace-nowrap shrink-0"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Save as PDF</span>
        </button>
      </div>

      {/* Student & Case Summary */}
      <section
        aria-label="Case log header details"
        className="bg-white border border-slate-200 rounded-xl p-6 print-avoid-break"
      >
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div>
            <dt className="text-xs font-medium text-slate-500">Student Name</dt>
            <dd className="mt-1 font-semibold text-slate-900">{studentName}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Case Status</dt>
            <dd className="mt-1 font-semibold text-slate-900">{statusLabel}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Total Diagnostic Requests</dt>
            <dd className="mt-1 font-mono font-semibold text-slate-900 tabular-nums">
              {requestedLabs.length}
            </dd>
          </div>
        </dl>
      </section>

      {/* Requested Labs in Chronological Order */}
      <section aria-labelledby="caselog-labs-heading" className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
          <ClipboardList className="w-5 h-5 text-[#0F5E59] no-print" aria-hidden="true" />
          <h3 id="caselog-labs-heading" className="text-lg font-semibold text-slate-900">
            Requested Laboratory &amp; Diagnostic Studies
          </h3>
        </div>

        {requestedLabs.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-600">
            No laboratory or imaging studies have been requested yet.
          </div>
        ) : (
          <div className="space-y-5">
            {requestedLabs.map((req, index) => (
              <article
                key={req.requestId}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 print-avoid-break"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h4 className="text-base font-semibold text-slate-900">
                      {index + 1}. {req.testName}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">{req.category}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-600">
                    {req.status === 'pending' ? 'Pending' : 'Result Recorded'}
                  </span>
                </div>

                <div>
                  <h5 className="text-xs font-semibold text-slate-500">Student Justification</h5>
                  <p className="mt-1 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                    {req.justification}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <h5 className="text-xs font-semibold text-slate-500 mb-2">Result Received</h5>

                  {req.status === 'pending' ? (
                    <p className="text-sm text-slate-500 italic">Result pending in laboratory.</p>
                  ) : req.resultType === 'report' && req.report ? (
                    <div className="space-y-2 text-sm text-slate-800">
                      <p className="font-semibold text-slate-900">{req.report.title}</p>
                      {req.report.technique && (
                        <p className="text-xs text-slate-600">
                          <span className="font-medium">Technique:</span> {req.report.technique}
                        </p>
                      )}
                      <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                        {req.report.findings.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                      <p className="font-medium text-slate-900 pt-1">
                        Summary: {req.report.summary}
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                            <th scope="col" className="py-2 pr-3">Test</th>
                            <th scope="col" className="py-2 px-3 text-right">Value</th>
                            <th scope="col" className="py-2 px-2 text-center">Flag</th>
                            <th scope="col" className="py-2 px-3">Units</th>
                            <th scope="col" className="py-2 pl-3">Reference Range</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {(req.results ?? []).map((r) => (
                            <tr key={r.testCode}>
                              <td className="py-2 pr-3 font-medium text-slate-900">{r.name}</td>
                              <td className="py-2 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">
                                {r.value}
                              </td>
                              <td className="py-2 px-2 text-center font-bold">
                                {r.flag === 'H' ? (
                                  <span className="text-red-800">H</span>
                                ) : r.flag === 'L' ? (
                                  <span className="text-blue-800">L</span>
                                ) : (
                                  <span className="text-slate-400">—</span>
                                )}
                              </td>
                              <td className="py-2 px-3 text-xs text-slate-600">{r.units || '—'}</td>
                              <td className="py-2 pl-3 font-mono text-xs text-slate-600">
                                {r.referenceRange}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Final Assessment Section */}
      <section aria-labelledby="caselog-assessment-heading" className="space-y-4 print-avoid-break">
        <h3
          id="caselog-assessment-heading"
          className="text-lg font-semibold text-slate-900 pb-2 border-b border-slate-200"
        >
          Final Assessment
        </h3>

        {assessment.submitted ? (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <h4 className="text-xs font-semibold text-slate-500">Diagnosis</h4>
              <p className="mt-1.5 text-sm font-semibold text-slate-900 whitespace-pre-wrap">
                {assessment.diagnosis}
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-semibold text-slate-500">
                Explanation of the Underlying Physiology
              </h4>
              <p className="mt-1.5 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                {assessment.physiologyExplanation}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-600">
            Final assessment has not yet been submitted.
          </div>
        )}
      </section>
    </div>
  );
};
