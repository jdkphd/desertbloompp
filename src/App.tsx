import React, { useEffect, useState } from 'react';
import {
  Activity,
  ClipboardCheck,
  ClipboardList,
  FileText,
  FlaskConical,
  Lock,
  Menu,
  MessageSquare,
  RotateCcw,
  User,
  X,
} from 'lucide-react';
import { CLINIC_INFO, PATIENT_PROFILE } from './data/caseData';
import { CatalogTestItem, PortalState, RequestedLabRecord } from './types/portal';
import {
  clearPortalState,
  DEFAULT_PORTAL_STATE,
  getTodayFormatted,
  loadPortalState,
  savePortalState,
} from './utils/storage';
import { ClinicLogo, DisclaimerBanner } from './components/ClinicLogo';
import { StartScreen } from './components/StartScreen';
import { ProfileView } from './components/ProfileView';
import { VitalsView } from './components/VitalsView';
import { LabsView } from './components/LabsView';
import { ReportsView } from './components/ReportsView';
import { MessagesView } from './components/MessagesView';
import { AssessmentView } from './components/AssessmentView';
import { CaseLogView } from './components/CaseLogView';
import { RequestLabModal } from './components/RequestLabModal';
import { ConfirmDialog } from './components/ConfirmDialog';

type PortalTab =
  | 'profile'
  | 'vitals'
  | 'labs'
  | 'reports'
  | 'messages'
  | 'assessment'
  | 'caselog';

const NAV_ITEMS: { id: PortalTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'profile', label: 'Profile & Visits', icon: User },
  { id: 'vitals', label: 'Vital Signs', icon: Activity },
  { id: 'labs', label: 'Lab Results', icon: FlaskConical },
  { id: 'reports', label: 'Test Reports', icon: FileText },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'assessment', label: 'Final Assessment', icon: ClipboardCheck },
  { id: 'caselog', label: 'Case Log', icon: ClipboardList },
];

export default function App() {
  const [portalState, setPortalState] = useState<PortalState>(() => loadPortalState());
  const [activeTab, setActiveTab] = useState<PortalTab>('profile');
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  // Persist all state changes to localStorage
  useEffect(() => {
    savePortalState(portalState);
  }, [portalState]);

  // Resolve pending lab requests when their 5-10s timer completes (resilient across page reloads)
  useEffect(() => {
    const pendingLabs = portalState.requestedLabs.filter((r) => r.status === 'pending');
    if (pendingLabs.length === 0) return;

    const now = Date.now();
    const expired = pendingLabs.some((r) => r.readyAtMs <= now);
    if (expired) {
      setPortalState((prev) => ({
        ...prev,
        requestedLabs: prev.requestedLabs.map((r) =>
          r.status === 'pending' && r.readyAtMs <= Date.now() ? { ...r, status: 'completed' } : r
        ),
      }));
      return;
    }

    const nextReadyMs = Math.min(...pendingLabs.map((r) => r.readyAtMs));
    const delay = Math.max(50, nextReadyMs - now);

    const timer = window.setTimeout(() => {
      setPortalState((prev) => ({
        ...prev,
        requestedLabs: prev.requestedLabs.map((r) =>
          r.status === 'pending' && r.readyAtMs <= Date.now() ? { ...r, status: 'completed' } : r
        ),
      }));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [portalState.requestedLabs]);

  const handleEnterPortal = (fullName: string) => {
    setPortalState((prev) => ({
      ...prev,
      studentName: fullName,
      enteredPortal: true,
    }));
  };

  const handleRequestLab = (test: CatalogTestItem, justification: string) => {
    // Random 5-10 second delay
    const delayMs = 5000 + Math.floor(Math.random() * 5000);
    const newRequest: RequestedLabRecord = {
      requestId: `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      testId: test.id,
      testName: test.name,
      category: test.category,
      justification,
      status: 'pending',
      readyAtMs: Date.now() + delayMs,
      requestedDateFormatted: getTodayFormatted(),
      resultType: test.resultType,
      results: test.results,
      report: test.report,
    };

    setPortalState((prev) => ({
      ...prev,
      requestedLabs: [...prev.requestedLabs, newRequest],
    }));

    setActiveTab('labs');
  };

  const handleUpdateAssessmentDraft = (diagnosis: string, physiologyExplanation: string) => {
    setPortalState((prev) => ({
      ...prev,
      finalAssessment: {
        ...prev.finalAssessment,
        diagnosis,
        physiologyExplanation,
      },
    }));
  };

  const handleSubmitAssessment = () => {
    setPortalState((prev) => ({
      ...prev,
      finalAssessment: {
        ...prev.finalAssessment,
        submitted: true,
      },
    }));
  };

  const handleResetCase = () => {
    clearPortalState();
    setPortalState(DEFAULT_PORTAL_STATE);
    setActiveTab('profile');
    setResetDialogOpen(false);
    setMobileMenuOpen(false);
  };

  const isLocked = portalState.finalAssessment.submitted;
  const pendingCount = portalState.requestedLabs.filter((r) => r.status === 'pending').length;

  if (!portalState.enteredPortal) {
    return (
      <>
        <DisclaimerBanner />
        <StartScreen initialName={portalState.studentName} onEnterPortal={handleEnterPortal} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <DisclaimerBanner />

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Desktop Sidebar */}
        <aside
          className="no-print hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200 lg:sticky lg:top-[30px] lg:h-[calc(100vh-30px)]"
          aria-label="Primary portal navigation"
        >
          <div className="p-5 border-b border-slate-200 flex items-center gap-3">
            <ClinicLogo className="w-9 h-9 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 leading-tight truncate">
                {CLINIC_INFO.name}
              </p>
              <p className="text-xs text-slate-500 mt-0.5 truncate">{CLINIC_INFO.location}</p>
            </div>
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Portal sections">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-teal-50 text-[#0F5E59] font-semibold'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#0F5E59]' : 'text-slate-500'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.id === 'labs' && pendingCount > 0 && (
                    <span className="text-xs font-mono tabular-nums text-amber-800">
                      {pendingCount} pending
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-200 space-y-3 bg-slate-50/50">
            <div className="text-xs">
              <span className="text-slate-500 block">Signed in for case log</span>
              <span className="font-semibold text-slate-900 block truncate mt-0.5">
                {portalState.studentName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setResetDialogOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Case</span>
            </button>
          </div>
        </aside>

        {/* Mobile Header (non-sticky to stay within mobile sticky height budget) */}
        <header className="no-print lg:hidden bg-white border-b border-slate-200 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <ClinicLogo className="w-8 h-8 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{CLINIC_INFO.name}</p>
                <p className="text-xs text-slate-500 truncate">
                  {PATIENT_PROFILE.demographics.fullName} · {PATIENT_PROFILE.demographics.ageYears} yo{' '}
                  {PATIENT_PROFILE.demographics.sex}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {!isLocked && (
                <button
                  type="button"
                  onClick={() => setRequestModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5E59] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B4945] whitespace-nowrap"
                >
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Request a Lab</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="rounded-lg border border-slate-300 p-2 text-slate-700 hover:bg-slate-100"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav className="mt-3 pt-3 border-t border-slate-200 space-y-1" aria-label="Mobile sections">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-teal-50 text-[#0F5E59] font-semibold' : 'text-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {item.id === 'labs' && pendingCount > 0 && (
                      <span className="text-xs font-mono text-amber-800">{pendingCount} pending</span>
                    )}
                  </button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-200 flex items-center justify-between gap-3 px-2">
                <span className="text-xs text-slate-600 truncate">
                  Log: <strong>{portalState.studentName}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setResetDialogOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Case</span>
                </button>
              </div>
            </nav>
          )}
        </header>

        {/* Main Content Column */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Desktop Patient Context Bar */}
          <div className="no-print hidden lg:flex items-center justify-between gap-6 bg-white border-b border-slate-200 px-8 py-3.5">
            <div className="flex items-center gap-3 text-sm min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap">
                {PATIENT_PROFILE.demographics.fullName}
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-600 whitespace-nowrap">
                {PATIENT_PROFILE.demographics.ageYears} yo {PATIENT_PROFILE.demographics.sex}
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-600 whitespace-nowrap">
                {PATIENT_PROFILE.demographics.heightDisplay}
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="font-mono text-xs text-slate-500 whitespace-nowrap">
                MRN {PATIENT_PROFILE.demographics.mrn}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {isLocked ? (
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200 px-3 py-2 rounded-lg whitespace-nowrap">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lab Requests Locked</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRequestModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F5E59] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B4945] transition-colors whitespace-nowrap shrink-0"
                >
                  <FlaskConical className="w-4 h-4" aria-hidden="true" />
                  <span>Request a Lab</span>
                </button>
              )}
            </div>
          </div>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 max-w-6xl w-full mx-auto">
            {activeTab === 'profile' && <ProfileView />}
            {activeTab === 'vitals' && <VitalsView />}
            {activeTab === 'labs' && (
              <LabsView
                requestedLabs={portalState.requestedLabs}
                isLocked={isLocked}
                onOpenRequestModal={() => setRequestModalOpen(true)}
                onNavigateToReports={() => setActiveTab('reports')}
              />
            )}
            {activeTab === 'reports' && (
              <ReportsView
                requestedLabs={portalState.requestedLabs}
                isLocked={isLocked}
                onOpenRequestModal={() => setRequestModalOpen(true)}
              />
            )}
            {activeTab === 'messages' && <MessagesView />}
            {activeTab === 'assessment' && (
              <AssessmentView
                assessment={portalState.finalAssessment}
                onUpdateDraft={handleUpdateAssessmentDraft}
                onSubmitAssessment={handleSubmitAssessment}
                onNavigateToCaseLog={() => setActiveTab('caselog')}
              />
            )}
            {activeTab === 'caselog' && (
              <CaseLogView
                studentName={portalState.studentName}
                requestedLabs={portalState.requestedLabs}
                assessment={portalState.finalAssessment}
              />
            )}
          </main>

          <footer className="no-print border-t border-slate-200 bg-white px-4 py-4 sm:px-8 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-4">
            <span>
              {CLINIC_INFO.name} · {CLINIC_INFO.address} · {CLINIC_INFO.phone}
            </span>
            <button
              type="button"
              onClick={() => setResetDialogOpen(true)}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium underline-offset-2 hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset case</span>
            </button>
          </footer>
        </div>
      </div>

      {/* Request a Lab Modal */}
      <RequestLabModal
        open={requestModalOpen}
        requestedLabs={portalState.requestedLabs}
        isLocked={isLocked}
        onClose={() => setRequestModalOpen(false)}
        onSubmitRequest={handleRequestLab}
      />

      {/* Reset Case Confirmation Dialog */}
      <ConfirmDialog
        open={resetDialogOpen}
        title="Reset Case"
        message="Are you sure you want to reset this case? All saved progress, requested labs, justifications, and assessment entries will be cleared and you will return to the start screen."
        confirmLabel="Reset Case"
        variant="danger"
        onConfirm={handleResetCase}
        onCancel={() => setResetDialogOpen(false)}
      />
    </div>
  );
}
