import React, { useState } from 'react';
import { Activity, Table2 } from 'lucide-react';
import { VITAL_SIGNS } from '../data/caseData';
import { formatClinicalDate } from '../utils/storage';

interface ChartSeriesPoint {
  label: string;
  fullDate: string;
  value: number;
  secondaryValue?: number;
  flag?: string;
}

interface VitalTrendChartProps {
  title: string;
  unit: string;
  points: ChartSeriesPoint[];
  minY: number;
  maxY: number;
  primaryLabel: string;
  secondaryLabel?: string;
  referenceLine?: { value: number; label: string };
  ariaSummary: string;
}

const VitalTrendChart: React.FC<VitalTrendChartProps> = ({
  title,
  unit,
  points,
  minY,
  maxY,
  primaryLabel,
  secondaryLabel,
  referenceLine,
  ariaSummary,
}) => {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const width = 520;
  const height = 210;
  const padLeft = 46;
  const padRight = 22;
  const padTop = 22;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (idx: number) =>
    points.length <= 1 ? padLeft + plotW / 2 : padLeft + (idx / (points.length - 1)) * plotW;

  const getY = (val: number) => {
    const ratio = (val - minY) / (maxY - minY || 1);
    return padTop + plotH - ratio * plotH;
  };

  const primaryPath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.value).toFixed(1)}`)
    .join(' ');

  const secondaryPath = secondaryLabel
    ? points
        .map(
          (pt, i) =>
            `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.secondaryValue ?? pt.value).toFixed(1)}`
        )
        .join(' ')
    : null;

  const yTicks = 4;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, idx) => {
    const val = minY + ((maxY - minY) * idx) / yTicks;
    return Number.isInteger(maxY - minY) && (maxY - minY) >= 8 ? Math.round(val) : Number(val.toFixed(1));
  });

  const activePoint = focusedIndex !== null ? points[focusedIndex] : null;

  return (
    <figure className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col">
      <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {primaryLabel}
            {secondaryLabel ? ` · ${secondaryLabel}` : ''} ({unit})
          </p>
        </div>
        {activePoint ? (
          <div className="text-xs font-mono tabular-nums text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md">
            {activePoint.fullDate}: {activePoint.value}
            {activePoint.secondaryValue !== undefined ? `/${activePoint.secondaryValue}` : ''} {unit}
            {activePoint.flag ? ` (${activePoint.flag})` : ''}
          </div>
        ) : (
          <div className="text-xs text-slate-400">Select a point for details</div>
        )}
      </div>

      <div className="mt-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={ariaSummary}
        >
          {/* Horizontal grid lines & Y axis labels */}
          {tickValues.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 text-[10px] font-mono"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Reference threshold line */}
          {referenceLine && (
            <g>
              <line
                x1={padLeft}
                y1={getY(referenceLine.value)}
                x2={width - padRight}
                y2={getY(referenceLine.value)}
                stroke="#94A3B8"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <text
                x={width - padRight}
                y={getY(referenceLine.value) - 5}
                textAnchor="end"
                className="fill-slate-500 text-[10px]"
              >
                {referenceLine.label}
              </text>
            </g>
          )}

          {/* Secondary series line (e.g., Diastolic BP) */}
          {secondaryPath && (
            <path
              d={secondaryPath}
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
          )}

          {/* Primary series line */}
          <path d={primaryPath} fill="none" stroke="#0F5E59" strokeWidth="2.5" />

          {/* Data points */}
          {points.map((pt, idx) => {
            const cx = getX(idx);
            const cy = getY(pt.value);
            const isSelected = focusedIndex === idx;
            return (
              <g key={pt.label}>
                {pt.secondaryValue !== undefined && (
                  <>
                    <circle
                      cx={cx}
                      cy={getY(pt.secondaryValue)}
                      r={isSelected ? 5 : 4}
                      fill="#475569"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y={getY(pt.secondaryValue) + 15}
                      textAnchor="middle"
                      className="fill-slate-700 text-[10px] font-mono font-medium"
                    >
                      {pt.secondaryValue}
                    </text>
                  </>
                )}

                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 6 : 4.5}
                  fill={pt.flag ? '#1D4ED8' : '#0F5E59'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />

                {/* Value label above point */}
                <text
                  x={cx}
                  y={cy - 9}
                  textAnchor="middle"
                  className={`text-[10.5px] font-mono font-semibold ${
                    pt.flag ? 'fill-blue-700' : 'fill-slate-800'
                  }`}
                >
                  {pt.value}
                  {pt.flag ? ` ${pt.flag}` : ''}
                </text>

                {/* X-axis visit label */}
                <text
                  x={cx}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10px]"
                >
                  {pt.label}
                </text>

                {/* Accessible interactive hit target */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={16}
                  fill="transparent"
                  tabIndex={0}
                  role="button"
                  aria-label={`${pt.fullDate}: ${pt.value}${
                    pt.secondaryValue !== undefined ? ` over ${pt.secondaryValue}` : ''
                  } ${unit}${pt.flag ? `, flagged ${pt.flag}` : ''}`}
                  onMouseEnter={() => setFocusedIndex(idx)}
                  onMouseLeave={() => setFocusedIndex(null)}
                  onFocus={() => setFocusedIndex(idx)}
                  onBlur={() => setFocusedIndex(null)}
                  onClick={() => setFocusedIndex(idx)}
                  className="cursor-pointer focus:outline-none"
                />
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="sr-only">{ariaSummary}</figcaption>
    </figure>
  );
};

export const VitalsView: React.FC = () => {
  const [showDataTextAlt, setShowDataTextAlt] = useState(false);

  const weightPoints: ChartSeriesPoint[] = VITAL_SIGNS.map((v) => ({
    label: v.dateSpec.label.replace('~', '').replace(' ago', ''),
    fullDate: formatClinicalDate(v.dateSpec),
    value: v.weightLb,
  }));

  const hrPoints: ChartSeriesPoint[] = VITAL_SIGNS.map((v) => ({
    label: v.dateSpec.label.replace('~', '').replace(' ago', ''),
    fullDate: formatClinicalDate(v.dateSpec),
    value: v.heartRateBpm,
    flag: v.heartRateFlag,
  }));

  const bpPoints: ChartSeriesPoint[] = VITAL_SIGNS.map((v) => ({
    label: v.dateSpec.label.replace('~', '').replace(' ago', ''),
    fullDate: formatClinicalDate(v.dateSpec),
    value: v.systolicMmHg,
    secondaryValue: v.diastolicMmHg,
  }));

  const tempPoints: ChartSeriesPoint[] = VITAL_SIGNS.map((v) => ({
    label: v.dateSpec.label.replace('~', '').replace(' ago', ''),
    fullDate: formatClinicalDate(v.dateSpec),
    value: v.temperatureF,
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Vital Signs</h2>
          <p className="mt-1 text-sm text-slate-600">
            Recorded measurements from oldest to most recent clinic visit.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowDataTextAlt((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
        >
          <Table2 className="w-4 h-4 text-slate-500" aria-hidden="true" />
          <span>{showDataTextAlt ? 'Hide Text Summary' : 'Show Text Summary of Trends'}</span>
        </button>
      </div>

      {/* Vital Signs Table */}
      <section aria-labelledby="vitals-table-heading" className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200">
          <Activity className="w-5 h-5 text-[#0F5E59]" aria-hidden="true" />
          <h3 id="vitals-table-heading" className="text-lg font-semibold text-slate-900">
            Vital Signs Flowsheet
          </h3>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th scope="col" className="py-3 pr-4 whitespace-nowrap">Visit Date</th>
                <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">Weight (lb)</th>
                <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">BMI (kg/m²)</th>
                <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">Heart Rate (bpm)</th>
                <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">BP (mmHg)</th>
                <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">Temp (°F)</th>
                <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">Resp Rate</th>
                <th scope="col" className="py-3 pl-3 text-right whitespace-nowrap">SpO2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {VITAL_SIGNS.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <span className="font-mono font-medium text-slate-900 tabular-nums">
                      {formatClinicalDate(v.dateSpec)}
                    </span>
                    <span className="block text-xs text-slate-500">{v.dateSpec.label}</span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-900">
                    {v.weightLb}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                    {v.bmi.toFixed(1)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums">
                    <span className={v.heartRateFlag === 'L' ? 'font-semibold text-blue-700' : 'text-slate-900'}>
                      {v.heartRateBpm}
                    </span>
                    {v.heartRateFlag && (
                      <span
                        className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold bg-blue-50 text-blue-800 border border-blue-200"
                        aria-label="Low"
                      >
                        {v.heartRateFlag}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-900">
                    {v.systolicMmHg}/{v.diastolicMmHg}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-900">
                    {v.temperatureF.toFixed(1)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                    {v.respiratoryRate} /min
                  </td>
                  <td className="py-3 pl-3 text-right font-mono tabular-nums text-slate-700">
                    {v.spo2Percent}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showDataTextAlt && (
        <section
          aria-label="Text summary of vital sign trends"
          className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-700 space-y-2"
        >
          <h3 className="text-base font-semibold text-slate-900">Accessible Text Summary</h3>
          <p>
            <strong>Weight:</strong> 152 lb (BMI 26.1) at 24 months ago → 157 lb at 16 months ago → 161 lb at 12 months ago → 164 lb at 5 months ago → 168 lb (BMI 28.8) at 2 weeks ago.
          </p>
          <p>
            <strong>Heart Rate:</strong> 76 bpm at 24 months ago → 72 bpm at 16 months ago → 68 bpm at 12 months ago → 63 bpm at 5 months ago → 58 bpm (Low) at 2 weeks ago.
          </p>
          <p>
            <strong>Blood Pressure:</strong> 116/74 mmHg at 24 months ago → 118/78 mmHg at 16 months ago → 122/82 mmHg at 12 months ago → 124/84 mmHg at 5 months ago → 128/88 mmHg at 2 weeks ago.
          </p>
          <p>
            <strong>Temperature:</strong> 98.4 °F at 24 months ago → 98.2 °F at 16 months ago → 97.9 °F at 12 months ago → 97.7 °F at 5 months ago → 97.5 °F at 2 weeks ago.
          </p>
        </section>
      )}

      {/* Trend Graphs */}
      <section aria-labelledby="vitals-graphs-heading">
        <h3 id="vitals-graphs-heading" className="text-lg font-semibold text-slate-900 mb-4">
          Vital Sign Trends
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <VitalTrendChart
            title="Weight"
            unit="lb"
            primaryLabel="Body Weight (Height 5 ft 4 in)"
            points={weightPoints}
            minY={140}
            maxY={180}
            ariaSummary="Weight trend from 24 months ago to 2 weeks ago: 152, 157, 161, 164, 168 pounds."
          />

          <VitalTrendChart
            title="Heart Rate"
            unit="bpm"
            primaryLabel="Resting Pulse"
            points={hrPoints}
            minY={50}
            maxY={85}
            referenceLine={{ value: 60, label: '60 bpm lower ref' }}
            ariaSummary="Heart rate trend from 24 months ago to 2 weeks ago: 76, 72, 68, 63, 58 (Low) beats per minute."
          />

          <VitalTrendChart
            title="Blood Pressure"
            unit="mmHg"
            primaryLabel="Systolic (solid)"
            secondaryLabel="Diastolic (dashed)"
            points={bpPoints}
            minY={60}
            maxY={145}
            ariaSummary="Blood pressure trend from 24 months ago to 2 weeks ago: 116/74, 118/78, 122/82, 124/84, 128/88 mmHg."
          />

          <VitalTrendChart
            title="Oral Temperature"
            unit="°F"
            primaryLabel="Body Temperature"
            points={tempPoints}
            minY={97.0}
            maxY={99.0}
            ariaSummary="Oral temperature trend from 24 months ago to 2 weeks ago: 98.4, 98.2, 97.9, 97.7, 97.5 degrees Fahrenheit."
          />
        </div>
      </section>
    </div>
  );
};
