import React from 'react';
import { CLINIC_INFO } from '../data/caseData';

interface ClinicLogoProps {
  className?: string;
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({ className = 'w-9 h-9' }) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="36" height="36" rx="9" fill="#0F5E59" />
      <path
        d="M20 9C17.2 13.4 16 17.3 16 21.2C16 24.5 17.8 27.2 20 28.5C22.2 27.2 24 24.5 24 21.2C24 17.3 22.8 13.4 20 9Z"
        fill="#E6F4F1"
      />
      <path
        d="M11.5 16.2C12.2 20.4 14.3 24.2 18.2 26.8C16.2 27.4 13.5 26.7 11.7 24.6C9.9 22.5 9.8 19.1 11.5 16.2Z"
        fill="#99D5CB"
      />
      <path
        d="M28.5 16.2C27.8 20.4 25.7 24.2 21.8 26.8C23.8 27.4 26.5 26.7 28.3 24.6C30.1 22.5 30.2 19.1 28.5 16.2Z"
        fill="#99D5CB"
      />
      <path d="M13 30.5H27" stroke="#E6F4F1" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
};

export const DisclaimerBanner: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Educational Disclaimer"
      className="print-disclaimer sticky top-0 z-50 w-full bg-slate-900 text-slate-50 border-b border-slate-700 px-4 py-1.5 text-center text-xs font-medium tracking-wide"
    >
      {CLINIC_INFO.disclaimerText}
    </div>
  );
};
