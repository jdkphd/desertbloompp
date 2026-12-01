import React, { useState } from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import { MESSAGE_THREADS } from '../data/caseData';
import { formatClinicalDate } from '../utils/storage';

export const MessagesView: React.FC = () => {
  const [selectedThreadId, setSelectedThreadId] = useState<string>(MESSAGE_THREADS[0]?.id ?? '');

  const activeThread =
    MESSAGE_THREADS.find((t) => t.id === selectedThreadId) ?? MESSAGE_THREADS[0];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-200">
        <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">
          Patient–Provider Messages
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Historical portal correspondence between the patient and clinic care team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Thread List */}
        <div
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden"
          role="region"
          aria-label="Message threads"
        >
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">Inbox Threads</span>
            <span className="text-xs text-slate-500 tabular-nums">
              {MESSAGE_THREADS.length} threads
            </span>
          </div>

          <ul className="divide-y divide-slate-100">
            {MESSAGE_THREADS.map((thread) => {
              const isSelected = thread.id === activeThread?.id;
              const dateLabel = formatClinicalDate(thread.dateSpec);
              return (
                <li key={thread.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedThreadId(thread.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`w-full text-left px-4 py-3.5 transition-colors ${
                      isSelected
                        ? 'bg-teal-50/70'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-sm font-semibold truncate ${
                          isSelected ? 'text-[#0F5E59]' : 'text-slate-900'
                        }`}
                      >
                        {thread.subject}
                      </span>
                      <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                        {dateLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {thread.category} · {thread.dateSpec.label}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {thread.messages[0]?.body}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Thread Reader */}
        <div
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6"
          role="region"
          aria-label="Selected message thread"
        >
          {activeThread ? (
            <div>
              <div className="pb-4 border-b border-slate-200">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{activeThread.subject}</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {activeThread.category} · Initiated {formatClinicalDate(activeThread.dateSpec)} (
                      {activeThread.dateSpec.label})
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-5">
                {activeThread.messages.map((msg) => {
                  const isPatient = msg.senderRole === 'patient';
                  return (
                    <div
                      key={msg.id}
                      className={`rounded-xl border p-4 ${
                        isPatient
                          ? 'bg-slate-50/70 border-slate-200'
                          : 'bg-teal-50/35 border-teal-200/80'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200/70">
                        <span className="text-sm font-semibold text-slate-900">
                          {msg.senderName}
                          <span className="ml-2 text-xs font-normal text-slate-500">
                            {isPatient ? 'Patient' : 'Clinic Response'}
                          </span>
                        </span>
                        <span className="text-xs font-mono tabular-nums text-slate-500">
                          {formatClinicalDate(msg.dateSpec)}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                        {msg.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-slate-500 text-sm flex flex-col items-center gap-2">
              <MessageSquare className="w-6 h-6 text-slate-400" aria-hidden="true" />
              <p>Select a message thread to view the conversation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
