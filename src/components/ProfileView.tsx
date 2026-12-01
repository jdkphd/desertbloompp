import React from 'react';
import { Calendar, Phone, Mail, MapPin } from 'lucide-react';
import { APPOINTMENT_TIMELINE, PATIENT_PROFILE } from '../data/caseData';
import { calculateRelativeDob, formatClinicalDate } from '../utils/storage';

export const ProfileView: React.FC = () => {
  const { demographics, contact, insurance, medicalHistory, socialHistory, medications, allergies, familyHistory } =
    PATIENT_PROFILE;
  const dobFormatted = calculateRelativeDob(demographics.ageYears);

  return (
    <div className="space-y-8">
      <section aria-labelledby="profile-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 id="profile-heading" className="text-2xl font-semibold text-slate-900 tracking-tight">
              Patient Profile &amp; Visit History
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Demographics, clinical background, active medications, and chronological appointment log.
            </p>
          </div>
          <p className="text-xs font-mono tabular-nums text-slate-500">
            MRN {demographics.mrn} · DOB {dobFormatted}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Demographics */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-100">
              Demographics
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Full Name</dt>
                <dd className="font-medium text-slate-900 text-right">{demographics.fullName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Age / Sex</dt>
                <dd className="font-medium text-slate-900 text-right tabular-nums">
                  {demographics.ageYears} yrs · {demographics.sex}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Date of Birth</dt>
                <dd className="font-mono text-slate-900 text-right tabular-nums">{dobFormatted}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Height</dt>
                <dd className="font-medium text-slate-900 text-right tabular-nums">
                  {demographics.heightDisplay}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Ethnicity</dt>
                <dd className="font-medium text-slate-900 text-right">{demographics.ethnicity}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Occupation</dt>
                <dd className="font-medium text-slate-900 text-right">{demographics.occupation}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Household</dt>
                <dd className="font-medium text-slate-900 text-right">
                  {demographics.maritalStatus} · {demographics.householdSummary}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Language</dt>
                <dd className="font-medium text-slate-900 text-right">{demographics.preferredLanguage}</dd>
              </div>
            </dl>
          </div>

          {/* Contact Information */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-100">
              Contact Information
            </h3>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Home Address</dt>
                  <dd className="text-slate-900">{contact.addressLine1}</dd>
                  <dd className="text-slate-600">{contact.cityStateZip}</dd>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Phone</dt>
                  <dd className="font-mono text-slate-900 tabular-nums">{contact.phone}</dd>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="sr-only">Email</dt>
                  <dd className="text-slate-900 break-all">{contact.email}</dd>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <dt className="text-xs font-medium text-slate-500">Emergency Contact</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {contact.emergencyContactName} ({contact.emergencyContactRelation})
                </dd>
                <dd className="font-mono text-xs text-slate-600 tabular-nums mt-0.5">
                  {contact.emergencyContactPhone}
                </dd>
              </div>
            </dl>
          </div>

          {/* Coverage & Care Team */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-100">
              Coverage &amp; Primary Care
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Insurance Plan</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{insurance.planName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Member ID</dt>
                <dd className="font-mono text-slate-900 tabular-nums">{insurance.memberId}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Group Number</dt>
                <dd className="font-mono text-slate-900 tabular-nums">{insurance.groupNumber}</dd>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <dt className="text-xs text-slate-500">Primary Care Provider</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{insurance.primaryProvider}</dd>
                <dd className="text-xs text-slate-600 mt-0.5">{insurance.primaryClinic}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Clinical Background */}
      <section aria-labelledby="background-heading" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <h3 id="background-heading" className="sr-only">
          Medical, Social, and Family History
        </h3>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 pb-2.5 border-b border-slate-100">
              Medical History
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
              {medicalHistory.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 pb-2.5 border-b border-slate-100">
              Social &amp; Lifestyle History
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
              {socialHistory.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 pb-2.5 border-b border-slate-100">
              Family History
            </h4>
            <dl className="mt-3 space-y-2.5 text-sm">
              {familyHistory.map((fh) => (
                <div key={fh.relation} className="grid grid-cols-[130px_1fr] gap-3">
                  <dt className="font-medium text-slate-800">{fh.relation}</dt>
                  <dd className="text-slate-700">{fh.notes}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 pb-2.5 border-b border-slate-100">
              Active Medications
            </h4>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th scope="col" className="py-2 pr-3">Medication</th>
                    <th scope="col" className="py-2 px-3">Regimen</th>
                    <th scope="col" className="py-2 pl-3">Indication</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {medications.map((med) => (
                    <tr key={med.name}>
                      <td className="py-2.5 pr-3 font-medium text-slate-900 align-top">
                        {med.name}
                        <span className="block text-xs font-normal text-slate-500">{med.dosage}</span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 align-top">{med.frequency}</td>
                      <td className="py-2.5 pl-3 text-slate-600 align-top">{med.indication}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 pb-2.5 border-b border-slate-100">
              Allergies
            </h4>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th scope="col" className="py-2 pr-3">Substance</th>
                    <th scope="col" className="py-2 px-3">Reaction</th>
                    <th scope="col" className="py-2 pl-3">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {allergies.map((allergy) => (
                    <tr key={allergy.substance}>
                      <td className="py-2.5 pr-3 font-medium text-red-800">{allergy.substance}</td>
                      <td className="py-2.5 px-3 text-slate-700">{allergy.reaction}</td>
                      <td className="py-2.5 pl-3 text-slate-700">{allergy.severity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Timeline (No visit notes or summaries) */}
      <section aria-labelledby="appointments-heading" className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-[#0F5E59]" aria-hidden="true" />
            <h3 id="appointments-heading" className="text-lg font-semibold text-slate-900">
              Appointment Timeline
            </h3>
          </div>
          <span className="text-xs text-slate-500">Visits and procedures recorded</span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th scope="col" className="py-3 pr-4 whitespace-nowrap">Date</th>
                <th scope="col" className="py-3 px-4 whitespace-nowrap">Visit Type</th>
                <th scope="col" className="py-3 px-4 whitespace-nowrap">Provider</th>
                <th scope="col" className="py-3 pl-4">What Was Done</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {APPOINTMENT_TIMELINE.map((appt) => {
                const dateText = formatClinicalDate(appt.dateSpec);
                return (
                  <tr
                    key={appt.id}
                    className={appt.upcoming ? 'bg-teal-50/40' : 'hover:bg-slate-50/70'}
                  >
                    <td className="py-3.5 pr-4 align-top whitespace-nowrap">
                      <span className="font-mono text-slate-900 tabular-nums font-medium">
                        {dateText}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {appt.upcoming ? `Upcoming · ${appt.dateSpec.label}` : appt.dateSpec.label}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <span className="font-medium text-slate-900">{appt.visitType}</span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {appt.reasonOrContext}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 align-top text-slate-700 whitespace-nowrap">
                      {appt.provider}
                    </td>
                    <td className="py-3.5 pl-4 align-top text-slate-700">
                      {appt.performed.join(' · ')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
