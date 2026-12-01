import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Search, X } from 'lucide-react';
import { CATALOG_CATEGORIES, ORDERABLE_LAB_CATALOG } from '../data/caseData';
import { CatalogCategory, CatalogTestItem, RequestedLabRecord } from '../types/portal';
import { countWords } from '../utils/storage';

interface RequestLabModalProps {
  open: boolean;
  requestedLabs: RequestedLabRecord[];
  isLocked: boolean;
  onClose: () => void;
  onSubmitRequest: (test: CatalogTestItem, justification: string) => void;
}

export const RequestLabModal: React.FC<RequestLabModalProps> = ({
  open,
  requestedLabs,
  isLocked,
  onClose,
  onSubmitRequest,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CatalogCategory | 'All'>('All');
  const [selectedTest, setSelectedTest] = useState<CatalogTestItem | null>(null);
  const [justification, setJustification] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedTest(null);
    setJustification('');
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const filteredTests = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return ORDERABLE_LAB_CATALOG.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!q) return true;
      const inName = item.name.toLowerCase().includes(q);
      const inCategory = item.category.toLowerCase().includes(q);
      const inSynonyms = item.synonyms?.some((s) => s.toLowerCase().includes(q)) ?? false;
      return inName || inCategory || inSynonyms;
    });
  }, [searchTerm, selectedCategory]);

  const groupedTests = useMemo(() => {
    const map = new Map<CatalogCategory, CatalogTestItem[]>();
    for (const cat of CATALOG_CATEGORIES) {
      map.set(cat, []);
    }
    for (const item of filteredTests) {
      map.get(item.category)?.push(item);
    }
    return Array.from(map.entries()).filter(([, items]) => items.length > 0);
  }, [filteredTests]);

  if (!open) return null;

  const existingRequest = selectedTest
    ? requestedLabs.find((req) => req.testId === selectedTest.id)
    : undefined;

  const wordCount = countWords(justification);
  const minWords = 15;
  const canSubmit = Boolean(selectedTest && !existingRequest && !isLocked && wordCount >= minWords);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !selectedTest) return;
    onSubmitRequest(selectedTest, justification.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-lab-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-white">
          <div>
            <h2 id="request-lab-modal-title" className="text-lg font-semibold text-slate-900">
              Request a Laboratory or Diagnostic Study
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Search the clinical catalog by test name or category and provide a written justification.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lab request modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {/* Left Column: Searchable Catalog */}
          <div className="md:col-span-6 p-5 flex flex-col min-h-[340px] max-h-[560px]">
            <div className="space-y-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="catalog-search-input" className="sr-only">
                  Search laboratory tests
                </label>
                <input
                  ref={searchInputRef}
                  id="catalog-search-input"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Type test name (e.g., Ferritin, TSH, CMP)..."
                  className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="catalog-category-select" className="sr-only">
                  Filter by category
                </label>
                <select
                  id="catalog-category-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as CatalogCategory | 'All')}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 focus:outline-none"
                >
                  <option value="All">All Categories ({ORDERABLE_LAB_CATALOG.length} tests)</option>
                  {CATALOG_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div
              className="mt-3 flex-1 overflow-y-auto border border-slate-200 rounded-lg divide-y divide-slate-100"
              role="listbox"
              aria-label="Orderable laboratory tests"
            >
              {groupedTests.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  No matching tests found in the catalog.
                </div>
              ) : (
                groupedTests.map(([category, items]) => (
                  <div key={category}>
                    <div className="sticky top-0 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 border-b border-slate-200">
                      {category}
                    </div>
                    <ul className="divide-y divide-slate-100">
                      {items.map((item) => {
                        const isSelected = selectedTest?.id === item.id;
                        const alreadyRequested = requestedLabs.some((r) => r.testId === item.id);
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => setSelectedTest(item)}
                              className={`w-full text-left px-3 py-2.5 text-sm flex items-center justify-between gap-2 transition-colors ${
                                isSelected
                                  ? 'bg-teal-50 text-[#0F5E59] font-semibold'
                                  : 'text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              <span className="truncate">{item.name}</span>
                              {alreadyRequested && (
                                <span className="text-[11px] font-medium text-slate-500 shrink-0">
                                  Ordered
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Column: Order Form or Existing Result */}
          <div className="md:col-span-6 p-5 flex flex-col justify-between bg-slate-50/40">
            {!selectedTest ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                <p className="text-sm font-medium text-slate-700">No test selected</p>
                <p className="mt-1 text-xs text-slate-500 max-w-xs leading-relaxed">
                  Select any test or study from the catalog on the left to review its order status or
                  submit a clinical justification.
                </p>
              </div>
            ) : existingRequest ? (
              <div className="space-y-4">
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <div className="flex items-start gap-2.5">
                    {existingRequest.status === 'pending' ? (
                      <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        Already Requested: {existingRequest.testName}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {existingRequest.status === 'pending'
                          ? 'This test has already been ordered and is currently pending in the laboratory.'
                          : 'This test has already been requested. Duplicate orders are not permitted; the existing result is shown below.'}
                      </p>
                    </div>
                  </div>
                </div>

                {existingRequest.status === 'completed' && existingRequest.results && (
                  <div className="rounded-lg border border-slate-200 bg-white p-4 overflow-x-auto">
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      Existing Result ({existingRequest.requestedDateFormatted})
                    </p>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th scope="col" className="py-1.5 pr-2">Analyte</th>
                          <th scope="col" className="py-1.5 px-2 text-right">Value</th>
                          <th scope="col" className="py-1.5 px-2 text-center">Flag</th>
                          <th scope="col" className="py-1.5 pl-2">Ref Range</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {existingRequest.results.map((r) => (
                          <tr key={r.testCode}>
                            <td className="py-1.5 pr-2 font-medium text-slate-900">{r.name}</td>
                            <td className="py-1.5 px-2 text-right font-mono tabular-nums">
                              {r.value} {r.units}
                            </td>
                            <td className="py-1.5 px-2 text-center font-bold">
                              {r.flag === 'H' ? (
                                <span className="text-red-700">H</span>
                              ) : r.flag === 'L' ? (
                                <span className="text-blue-700">L</span>
                              ) : (
                                '—'
                              )}
                            </td>
                            <td className="py-1.5 pl-2 font-mono text-slate-600">{r.referenceRange}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {existingRequest.status === 'completed' && existingRequest.report && (
                  <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2 text-xs">
                    <p className="font-semibold text-slate-900">{existingRequest.report.title}</p>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700">
                      {existingRequest.report.findings.map((f, idx) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                    <p className="font-medium text-slate-900 pt-1 border-t border-slate-100">
                      {existingRequest.report.summary}
                    </p>
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="rounded-lg border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">{selectedTest.category}</p>
                    <h3 className="text-base font-semibold text-slate-900 mt-0.5">
                      {selectedTest.name}
                    </h3>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="lab-justification-input"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Clinical Justification (required)
                      </label>
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          wordCount >= minWords ? 'text-[#0F5E59] font-semibold' : 'text-slate-500'
                        }`}
                        aria-live="polite"
                      >
                        {wordCount} / {minWords} words min
                      </span>
                    </div>
                    <textarea
                      id="lab-justification-input"
                      rows={6}
                      value={justification}
                      onChange={(e) => setJustification(e.target.value)}
                      placeholder="Explain why you are requesting this test based on the patient's history, vital signs, or existing laboratory findings..."
                      className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 focus:outline-none"
                    />
                    {wordCount > 0 && wordCount < minWords && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
                        <span>
                          Please enter at least {minWords - wordCount} more{' '}
                          {minWords - wordCount === 1 ? 'word' : 'words'} to submit your request.
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="px-4 py-2 rounded-lg bg-[#0F5E59] text-sm font-semibold text-white hover:bg-[#0B4945] disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    Submit Lab Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
