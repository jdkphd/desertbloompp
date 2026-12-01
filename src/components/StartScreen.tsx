import React, { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/caseData';
import { ClinicLogo } from './ClinicLogo';

interface StartScreenProps {
  initialName?: string;
  onEnterPortal: (fullName: string) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ initialName = '', onEnterPortal }) => {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your full name before accessing the patient portal.');
      return;
    }
    setError('');
    onEnterPortal(trimmed);
  };

  return (
    <div className="min-h-[calc(100vh-32px)] flex flex-col justify-between bg-slate-50">
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-3.5 pb-6 border-b border-slate-200">
            <ClinicLogo className="w-11 h-11 shrink-0" />
            <div>
              <h1 className="text-xl font-semibold text-slate-900 tracking-tight">
                {CLINIC_INFO.name}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">{CLINIC_INFO.location} · Patient Portal</p>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold text-slate-900">Portal Access</h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Sign in with your name to review the patient chart, request diagnostic laboratory
              studies, and record your clinical assessment.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label htmlFor="student-full-name" className="block text-sm font-medium text-slate-800">
                Enter your full name for your case log.
              </label>
              <input
                id="student-full-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g., Jordan Alvarez"
                autoComplete="name"
                required
                aria-required="true"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'name-error' : undefined}
                className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 focus:outline-none transition-colors"
              />
              {error && (
                <p id="name-error" role="alert" className="mt-2 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F5E59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4945] transition-colors whitespace-nowrap"
            >
              <span>Enter Patient Portal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#0F5E59] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              Your case progress, requested tests, justifications, and final assessment are saved
              automatically in this browser.
            </p>
          </div>
        </div>
      </main>

      <footer className="py-5 px-4 text-center text-xs text-slate-500 border-t border-slate-200 bg-white">
        {CLINIC_INFO.name} · {CLINIC_INFO.address} · {CLINIC_INFO.phone}
      </footer>
    </div>
  );
};
