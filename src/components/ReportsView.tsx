import React from 'react';
import { FileText, FlaskConical, Loader2, Lock } from 'lucide-react';
import { INITIAL_TEST_REPORTS } from '../data/caseData';
import { RequestedLabRecord } from '../types/portal';
import { formatClinicalDate } from '../utils/storage';

interface ReportsViewProps {
  requestedLabs: RequestedLabRecord[];
  isLocked: boolean;
  onOpenRequestModal: () => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  requestedLabs,
  isLocked,
  onOpenRequestModal,
}) => {
  const requestedReports = requestedLabs.filter((r) => r.resultType === 'report');

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">
            Diagnostic &amp; Imaging Reports
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Electrocardiography, imaging, and specialized diagnostic study reports.
          </p>
        </div>

        {!isLocked ? (
          <button
            type="button"
            onClick={onOpenRequestModal}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F5E59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4945] transition-colors whitespace-nowrap shrink-0"
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            <span>Request a Lab</span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Requests locked</span>
          </div>
        )}
      </div>

      {/* Requested Imaging / Study Reports */}
      {requestedReports.length > 0 && (
        <section aria-labelledby="requested-reports-heading" className="space-y-4">
          <h3 id="requested-reports-heading" className="text-lg font-semibold text-slate-900">
            Requested Studies
          </h3>

          {[...requestedReports].reverse().map((req) => (
            <article
              key={req.requestId}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h4 className="text-lg font-semibold text-slate-900">
                    {req.report?.title ?? req.testName}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {req.report?.modality ?? req.category} · {req.requestedDateFormatted} ·{' '}
                    <span className="font-semibold text-[#0F5E59]">Requested</span>
                  </p>
                </div>

                {req.status === 'pending' && (
                  <div
                    className="inline-flex items-center gap-2 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md"
                    aria-live="polite"
                  >
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>Pending</span>
                  </div>
                )}
              </div>

              {req.status === 'pending' ? (
                <p className="py-4 text-sm text-slate-500">
                  Study in progress. Formal report will appear shortly...
                </p>
              ) : req.report ? (
                <div className="space-y-4 text-sm">
                  {req.report.technique && (
                    <div>
                      <h5 className="text-xs font-semibold text-slate-500">Technique</h5>
                      <p className="mt-1 text-slate-700 leading-relaxed">{req.report.technique}</p>
                    </div>
                  )}
                  <div>
                    <h5 className="text-xs font-semibold text-slate-500">Findings</h5>
                    <ul className="mt-1.5 space-y-1.5 text-slate-800 list-disc pl-5 leading-relaxed">
                      {req.report.findings.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <h5 className="text-xs font-semibold text-slate-500">Summary</h5>
                    <p className="mt-1 font-medium text-slate-900 leading-relaxed">
                      {req.report.summary}
                    </p>
                  </div>
                </div>
              ) : null}
            </article>
          ))}
        </section>
      )}

      {/* Initial Routine Reports (12-lead ECG) */}
      <section aria-labelledby="routine-reports-heading" className="space-y-4">
        <h3 id="routine-reports-heading" className="text-lg font-semibold text-slate-900">
          Clinic Diagnostic Studies
        </h3>

        {INITIAL_TEST_REPORTS.map((report) => {
          const dateLabel = formatClinicalDate(report.dateSpec);
          return (
            <article
              key={report.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">{report.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {report.modality} · {dateLabel} ({report.dateSpec.label}) · Ordered by{' '}
                      {report.orderedBy}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                {report.technique && (
                  <div>
                    <h5 className="text-xs font-semibold text-slate-500">Technique</h5>
                    <p className="mt-1 text-slate-700 leading-relaxed">{report.technique}</p>
                  </div>
                )}

                <div>
                  <h5 className="text-xs font-semibold text-slate-500">Findings</h5>
                  <ul className="mt-1.5 space-y-1.5 text-slate-800 list-disc pl-5 leading-relaxed">
                    {report.findings.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <h5 className="text-xs font-semibold text-slate-500">Summary</h5>
                  <p className="mt-1 font-medium text-slate-900 leading-relaxed">
                    {report.summary}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
