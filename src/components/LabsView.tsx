import React, { useMemo, useState } from 'react';
import { FlaskConical, Lock, Search, TrendingUp, X, Loader2 } from 'lucide-react';
import { ROUTINE_LAB_PANELS } from '../data/caseData';
import { LabAnalyteResult, RequestedLabRecord } from '../types/portal';
import { formatClinicalDate } from '../utils/storage';

interface LabsViewProps {
  requestedLabs: RequestedLabRecord[];
  isLocked: boolean;
  onOpenRequestModal: () => void;
  onNavigateToReports: () => void;
}

interface TrendPoint {
  dateLabel: string;
  relativeLabel: string;
  value: string;
  numericValue: number;
  units: string;
  referenceRange: string;
  flag: string;
}

export const LabsView: React.FC<LabsViewProps> = ({
  requestedLabs,
  isLocked,
  onOpenRequestModal,
  onNavigateToReports,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'abnormal' | 'requested'>('all');
  const [selectedTrendCode, setSelectedTrendCode] = useState<string | null>(null);

  // Build trend history across all routine panels + completed requested labs (oldest -> newest)
  const trendMap = useMemo(() => {
    const map = new Map<string, { name: string; points: TrendPoint[] }>();

    const chronologicalRoutine = [...ROUTINE_LAB_PANELS].reverse();
    for (const panel of chronologicalRoutine) {
      const dateStr = formatClinicalDate(panel.dateSpec);
      for (const r of panel.results) {
        if (r.numericValue === undefined) continue;
        const existing = map.get(r.testCode) ?? { name: r.name, points: [] };
        existing.points.push({
          dateLabel: dateStr,
          relativeLabel: panel.dateSpec.label,
          value: r.value,
          numericValue: r.numericValue,
          units: r.units,
          referenceRange: r.referenceRange,
          flag: r.flag,
        });
        map.set(r.testCode, existing);
      }
    }

    for (const req of requestedLabs) {
      if (req.status !== 'completed' || !req.results) continue;
      for (const r of req.results) {
        if (r.numericValue === undefined) continue;
        const existing = map.get(r.testCode) ?? { name: r.name, points: [] };
        existing.points.push({
          dateLabel: req.requestedDateFormatted,
          relativeLabel: 'Requested',
          value: r.value,
          numericValue: r.numericValue,
          units: r.units,
          referenceRange: r.referenceRange,
          flag: r.flag,
        });
        map.set(r.testCode, existing);
      }
    }

    return map;
  }, [requestedLabs]);

  // Group routine panels by date
  const routineDateGroups = useMemo(() => {
    const groups: {
      key: string;
      dateLabel: string;
      relativeLabel: string;
      panels: typeof ROUTINE_LAB_PANELS;
    }[] = [];

    for (const panel of ROUTINE_LAB_PANELS) {
      const dateLabel = formatClinicalDate(panel.dateSpec);
      const key = `${dateLabel}-${panel.dateSpec.label}`;
      let group = groups.find((g) => g.key === key);
      if (!group) {
        group = { key, dateLabel, relativeLabel: panel.dateSpec.label, panels: [] };
        groups.push(group);
      }
      group.panels.push(panel);
    }

    return groups;
  }, []);

  const matchesFilter = (item: LabAnalyteResult) => {
    if (filterMode === 'abnormal' && !item.flag) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.testCode.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q)
      );
    }
    return true;
  };

  const filteredRequested = useMemo(() => {
    return [...requestedLabs].reverse().filter((req) => {
      if (!searchQuery.trim() && filterMode !== 'abnormal') return true;
      const q = searchQuery.toLowerCase();
      const nameMatch = !q || req.testName.toLowerCase().includes(q) || req.category.toLowerCase().includes(q);

      if (req.status === 'pending') {
        return filterMode !== 'abnormal' && nameMatch;
      }
      if (req.resultType === 'report') {
        return filterMode !== 'abnormal' && nameMatch;
      }
      const matchingResults = (req.results ?? []).filter(matchesFilter);
      if (filterMode === 'abnormal') {
        return matchingResults.length > 0;
      }
      return nameMatch || matchingResults.length > 0;
    });
  }, [requestedLabs, searchQuery, filterMode]);

  const activeTrend = selectedTrendCode ? trendMap.get(selectedTrendCode) : null;

  const renderFlagBadge = (flag: string) => {
    if (!flag) return <span className="text-slate-400 text-xs">—</span>;
    if (flag === 'H') {
      return (
        <span
          className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-red-50 text-red-800 border border-red-200"
          aria-label="High"
        >
          H
        </span>
      );
    }
    return (
      <span
        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200"
        aria-label="Low"
      >
        L
      </span>
    );
  };

  const renderResultRow = (r: LabAnalyteResult, keyPrefix: string) => {
    const trendData = trendMap.get(r.testCode);
    const hasTrend = Boolean(trendData && trendData.points.length > 1);
    const rowHighlight =
      r.flag === 'H'
        ? 'bg-red-50/40'
        : r.flag === 'L'
        ? 'bg-blue-50/40'
        : 'hover:bg-slate-50/70';

    return (
      <tr key={`${keyPrefix}-${r.testCode}`} className={rowHighlight}>
        <td className="py-2.5 pr-3 font-medium text-slate-900">{r.name}</td>
        <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold">
          <span
            className={
              r.flag === 'H' ? 'text-red-800' : r.flag === 'L' ? 'text-blue-800' : 'text-slate-900'
            }
          >
            {r.value}
          </span>
        </td>
        <td className="py-2.5 px-2 text-center">{renderFlagBadge(r.flag)}</td>
        <td className="py-2.5 px-3 text-slate-600 text-xs whitespace-nowrap">{r.units || '—'}</td>
        <td className="py-2.5 px-3 font-mono tabular-nums text-xs text-slate-600 whitespace-nowrap">
          {r.referenceRange}
        </td>
        <td className="py-2.5 pl-3 text-right whitespace-nowrap">
          {hasTrend ? (
            <button
              type="button"
              onClick={() => setSelectedTrendCode(r.testCode)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0F5E59] hover:text-[#0B4945] underline-offset-2 hover:underline"
              aria-label={`View trend for ${r.name}`}
            >
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Trend</span>
            </button>
          ) : (
            <span className="text-xs text-slate-300">—</span>
          )}
        </td>
      </tr>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header & Request CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Laboratory Results</h2>
          <p className="mt-1 text-sm text-slate-600">
            Routine panels and student-requested diagnostic tests, grouped by collection date.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isLocked ? (
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Lab requests locked after final submission</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenRequestModal}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F5E59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4945] transition-colors whitespace-nowrap shrink-0"
            >
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              <span>Request a Lab</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="lab-results-search" className="sr-only">
            Filter lab results by test name
          </label>
          <input
            id="lab-results-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter displayed lab results by test name..."
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto" role="group" aria-label="Filter lab results">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              filterMode === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Results
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('abnormal')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              filterMode === 'abnormal'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Abnormal (H / L)
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('requested')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              filterMode === 'requested'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Requested ({requestedLabs.length})
          </button>
        </div>
      </div>

      {/* Requested Labs Section */}
      {(requestedLabs.length > 0 || filterMode === 'requested') && (
        <section aria-labelledby="requested-labs-heading" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="requested-labs-heading" className="text-lg font-semibold text-slate-900">
              Requested Diagnostic Orders
            </h3>
            <span className="text-xs text-slate-500">
              {requestedLabs.length} {requestedLabs.length === 1 ? 'order' : 'orders'} placed
            </span>
          </div>

          {filteredRequested.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <p className="text-sm text-slate-600">
                {requestedLabs.length === 0
                  ? 'No additional labs or imaging studies have been requested yet.'
                  : 'No requested labs match your current filter.'}
              </p>
              {requestedLabs.length === 0 && !isLocked && (
                <button
                  type="button"
                  onClick={onOpenRequestModal}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0F5E59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4945] transition-colors"
                >
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Request a Lab</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRequested.map((req) => (
                <div
                  key={req.requestId}
                  className="bg-white border border-slate-200 rounded-xl p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-slate-100">
                    <div>
                      <h4 className="text-base font-semibold text-slate-900">{req.testName}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {req.category} · {req.requestedDateFormatted} ·{' '}
                        <span className="font-semibold text-[#0F5E59]">Requested</span>
                      </p>
                    </div>

                    {req.status === 'pending' ? (
                      <div
                        className="inline-flex items-center gap-2 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md"
                        aria-live="polite"
                      >
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>Pending</span>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-slate-600">Result Final</span>
                    )}
                  </div>

                  {req.status === 'pending' ? (
                    <div className="py-6 text-center text-sm text-slate-500" aria-live="polite">
                      Specimen processing in laboratory. Results will appear shortly...
                    </div>
                  ) : req.resultType === 'report' && req.report ? (
                    <div className="mt-4 space-y-2 text-sm text-slate-700">
                      <p className="font-medium text-slate-900">{req.report.title}</p>
                      <p className="text-slate-700">{req.report.summary}</p>
                      <button
                        type="button"
                        onClick={onNavigateToReports}
                        className="text-xs font-semibold text-[#0F5E59] hover:underline"
                      >
                        View full study report in Reports
                      </button>
                    </div>
                  ) : (
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                            <th scope="col" className="py-2 pr-3">Test</th>
                            <th scope="col" className="py-2 px-3 text-right">Result</th>
                            <th scope="col" className="py-2 px-2 text-center">Flag</th>
                            <th scope="col" className="py-2 px-3">Units</th>
                            <th scope="col" className="py-2 px-3">Reference Range</th>
                            <th scope="col" className="py-2 pl-3 text-right">History</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {(req.results ?? [])
                            .filter(matchesFilter)
                            .map((r) => renderResultRow(r, req.requestId))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Historical Routine Lab Results */}
      {filterMode !== 'requested' && (
        <section aria-labelledby="routine-labs-heading" className="space-y-6">
          <h3 id="routine-labs-heading" className="text-lg font-semibold text-slate-900">
            Routine Laboratory History
          </h3>

          {routineDateGroups.map((group) => {
            const visiblePanels = group.panels
              .map((panel) => ({
                ...panel,
                filteredResults: panel.results.filter(matchesFilter),
              }))
              .filter((p) => p.filteredResults.length > 0);

            if (visiblePanels.length === 0) return null;

            return (
              <div key={group.key} className="space-y-4">
                <div className="flex items-baseline gap-2 border-b border-slate-200 pb-2">
                  <h4 className="text-base font-semibold text-slate-900 font-mono tabular-nums">
                    {group.dateLabel}
                  </h4>
                  <span className="text-xs text-slate-500">· {group.relativeLabel}</span>
                </div>

                <div className="space-y-4">
                  {visiblePanels.map((panel) => (
                    <div
                      key={panel.id}
                      className="bg-white border border-slate-200 rounded-xl p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                        <h5 className="text-sm font-semibold text-slate-900">{panel.panelName}</h5>
                        <span className="text-xs text-slate-500">Ordered by {panel.orderedBy}</span>
                      </div>

                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                              <th scope="col" className="py-2 pr-3">Analyte</th>
                              <th scope="col" className="py-2 px-3 text-right">Value</th>
                              <th scope="col" className="py-2 px-2 text-center">Flag</th>
                              <th scope="col" className="py-2 px-3">Units</th>
                              <th scope="col" className="py-2 px-3">Reference Range</th>
                              <th scope="col" className="py-2 pl-3 text-right">History</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {panel.filteredResults.map((r) => renderResultRow(r, panel.id))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Trend Modal */}
      {activeTrend && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trend-modal-title"
        >
          <div className="w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-lg p-6">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200">
              <div>
                <h3 id="trend-modal-title" className="text-lg font-semibold text-slate-900">
                  {activeTrend.name} — Longitudinal Trend
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Reference range: {activeTrend.points[0]?.referenceRange}{' '}
                  {activeTrend.points[0]?.units}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTrendCode(null)}
                aria-label="Close trend dialog"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Inline SVG Trend Chart */}
            <div className="mt-4">
              {(() => {
                const pts = activeTrend.points;
                const values = pts.map((p) => p.numericValue);
                const rawMin = Math.min(...values);
                const rawMax = Math.max(...values);
                const span = rawMax - rawMin || Math.max(1, rawMax * 0.2);
                const minY = Math.max(0, rawMin - span * 0.3);
                const maxY = rawMax + span * 0.3;

                const w = 480;
                const h = 175;
                const pl = 48;
                const pr = 24;
                const pt = 20;
                const pb = 32;
                const pw = w - pl - pr;
                const ph = h - pt - pb;

                const gx = (i: number) => (pts.length <= 1 ? pl + pw / 2 : pl + (i / (pts.length - 1)) * pw);
                const gy = (val: number) => pt + ph - ((val - minY) / (maxY - minY || 1)) * ph;

                const pathD = pts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${gx(i).toFixed(1)} ${gy(p.numericValue).toFixed(1)}`)
                  .join(' ');

                return (
                  <svg
                    viewBox={`0 0 ${w} ${h}`}
                    className="w-full h-auto"
                    role="img"
                    aria-label={`${activeTrend.name} trend: ${pts
                      .map((p) => `${p.dateLabel}: ${p.value} ${p.units}`)
                      .join(', ')}`}
                  >
                    <line x1={pl} y1={pt} x2={w - pr} y2={pt} stroke="#E2E8F0" />
                    <line x1={pl} y1={pt + ph / 2} x2={w - pr} y2={pt + ph / 2} stroke="#E2E8F0" />
                    <line x1={pl} y1={pt + ph} x2={w - pr} y2={pt + ph} stroke="#CBD5E1" />

                    <path d={pathD} fill="none" stroke="#0F5E59" strokeWidth="2.5" />
                    {pts.map((p, i) => (
                      <g key={`${p.dateLabel}-${i}`}>
                        <circle
                          cx={gx(i)}
                          cy={gy(p.numericValue)}
                          r={4.5}
                          fill={p.flag === 'H' ? '#B91C1C' : p.flag === 'L' ? '#1D4ED8' : '#0F5E59'}
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <text
                          x={gx(i)}
                          y={gy(p.numericValue) - 8}
                          textAnchor="middle"
                          className="fill-slate-800 text-[10px] font-mono font-semibold"
                        >
                          {p.value}
                          {p.flag ? ` ${p.flag}` : ''}
                        </text>
                        <text
                          x={gx(i)}
                          y={h - 10}
                          textAnchor="middle"
                          className="fill-slate-500 text-[10px]"
                        >
                          {p.dateLabel}
                        </text>
                      </g>
                    ))}
                  </svg>
                );
              })()}
            </div>

            {/* Table Data Alternative */}
            <div className="mt-4 overflow-x-auto border-t border-slate-200 pt-3">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th scope="col" className="py-2 pr-3">Date</th>
                    <th scope="col" className="py-2 px-3 text-right">Value</th>
                    <th scope="col" className="py-2 px-2 text-center">Flag</th>
                    <th scope="col" className="py-2 pl-3">Reference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeTrend.points.map((pt, i) => (
                    <tr key={`${pt.dateLabel}-${i}`}>
                      <td className="py-2 pr-3 text-slate-900">
                        <span className="font-mono tabular-nums">{pt.dateLabel}</span>
                        <span className="text-xs text-slate-500 ml-2">({pt.relativeLabel})</span>
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums font-medium">
                        {pt.value} {pt.units}
                      </td>
                      <td className="py-2 px-2 text-center">{renderFlagBadge(pt.flag)}</td>
                      <td className="py-2 pl-3 font-mono text-xs text-slate-600">{pt.referenceRange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
