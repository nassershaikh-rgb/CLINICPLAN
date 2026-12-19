import { useState } from 'react';
import { formatCompactINR, type YearProjection } from '@/src/lib/financialEngine';

export function FiveYearChart({ years }: { years: YearProjection[] }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const maxVal = Math.max(...years.map((y) => Math.max(y.revenueAnnualINR, Math.abs(y.ebitdaAnnualINR))), 1);
  const chartH = 220;
  const chartW = 680;
  const padL = 62;
  const padB = 34;
  const padT = 18;
  const plotW = chartW - padL - 20;
  const plotH = chartH - padT - padB;

  const groupW = plotW / years.length;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full min-w-[460px] h-auto" role="img" aria-label="Five-year annual revenue and EBITDA bar chart">
        {/* Horizontal gridlines */}
        {ticks.map((t) => {
          const y = padT + plotH * (1 - t);
          return (
            <g key={t}>
              <line x1={padL} x2={chartW - 20} y1={y} y2={y} stroke="#E5E7EB" strokeWidth="1" />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#6B7280"
                fontFamily="IBM Plex Mono, monospace"
              >
                {formatCompactINR(maxVal * t)}
              </text>
            </g>
          );
        })}

        {years.map((yr, i) => {
          const gx = padL + i * groupW + groupW * 0.2;
          const barW = Math.min(28, groupW * 0.26);
          const revH = Math.max(2, (yr.revenueAnnualINR / maxVal) * plotH);
          const ebitdaPos = yr.ebitdaAnnualINR >= 0;
          const ebitdaH = Math.max(2, (Math.abs(yr.ebitdaAnnualINR) / maxVal) * plotH);
          const active = hoverIdx === i;

          return (
            <g
              key={yr.year}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              className="cursor-pointer"
            >
              {active && (
                <rect
                  x={padL + i * groupW + 4}
                  y={padT}
                  width={groupW - 8}
                  height={plotH}
                  fill="#F3F4F6"
                  rx="4"
                />
              )}
              <rect
                x={gx}
                y={padT + plotH - revH}
                width={barW}
                height={revH}
                fill="#0F5132"
                rx="2"
              />
              <rect
                x={gx + barW + 6}
                y={padT + plotH - ebitdaH}
                width={barW}
                height={ebitdaH}
                fill={ebitdaPos ? '#4B7F66' : '#B45309'}
                rx="2"
              />
              <text
                x={padL + i * groupW + groupW / 2}
                y={chartH - 12}
                textAnchor="middle"
                fontSize="11"
                fontWeight="500"
                fill="#374151"
                fontFamily="DM Sans, sans-serif"
              >
                {yr.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-2.5 text-xs text-[#4B5563]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#0F5132]" />
            Annual Revenue
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#4B7F66]" />
            EBITDA (positive)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#B45309]" />
            EBITDA (loss)
          </span>
        </div>
        {hoverIdx !== null ? (
          <div className="font-mono text-[#111827] tabular-nums">
            {years[hoverIdx].label}: Rev {formatCompactINR(years[hoverIdx].revenueAnnualINR)} · EBITDA{' '}
            {formatCompactINR(years[hoverIdx].ebitdaAnnualINR)} ({years[hoverIdx].ebitdaMarginPct.toFixed(1)}%)
          </div>
        ) : (
          <div className="text-[#6B7280]">Hover a year to inspect exact figures</div>
        )}
      </div>
    </div>
  );
}

export function BreakEvenChart({
  monthlyFixedINR,
  avgTicketINR,
  variableCostPct,
  currentPatients,
  breakEvenPatients,
}: {
  monthlyFixedINR: number;
  avgTicketINR: number;
  variableCostPct: number;
  currentPatients: number;
  breakEvenPatients: number;
}) {
  const maxPatients = Math.max(currentPatients * 1.45, breakEvenPatients * 1.45, 400);
  const maxRev = maxPatients * avgTicketINR;
  const w = 680;
  const h = 220;
  const padL = 62;
  const padB = 34;
  const padT = 18;
  const plotW = w - padL - 24;
  const plotH = h - padT - padB;

  const x = (p: number) => padL + (Math.min(p, maxPatients) / maxPatients) * plotW;
  const y = (val: number) => padT + plotH - (Math.min(val, maxRev) / maxRev) * plotH;

  const costAtMax = monthlyFixedINR + maxPatients * avgTicketINR * (variableCostPct / 100);
  const revPath = `M ${x(0)} ${y(0)} L ${x(maxPatients)} ${y(maxRev)}`;
  const costPath = `M ${x(0)} ${y(monthlyFixedINR)} L ${x(maxPatients)} ${y(costAtMax)}`;
  const beVal = breakEvenPatients * avgTicketINR;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[460px] h-auto" role="img" aria-label="Monthly break-even crossover chart">
        {[0, 0.33, 0.66, 1].map((t) => {
          const yy = padT + plotH * (1 - t);
          return (
            <g key={t}>
              <line x1={padL} x2={w - 24} y1={yy} y2={yy} stroke="#E5E7EB" strokeWidth="1" />
              <text x={padL - 8} y={yy + 4} textAnchor="end" fontSize="10" fill="#6B7280" fontFamily="IBM Plex Mono, monospace">
                {formatCompactINR(maxRev * t)}
              </text>
            </g>
          );
        })}

        {/* Current projected volume marker line */}
        <line
          x1={x(currentPatients)}
          x2={x(currentPatients)}
          y1={padT}
          y2={padT + plotH}
          stroke="#9CA3AF"
          strokeDasharray="4 4"
          strokeWidth="1.2"
        />
        <text x={x(currentPatients)} y={padT + 12} textAnchor="middle" fontSize="10" fill="#4B5563" fontFamily="DM Sans, sans-serif">
          Base {currentPatients}/mo
        </text>

        <path d={costPath} stroke="#B45309" strokeWidth="2.2" fill="none" />
        <path d={revPath} stroke="#0F5132" strokeWidth="2.5" fill="none" />

        {/* Break-even intersection */}
        {breakEvenPatients <= maxPatients && (
          <g>
            <circle cx={x(breakEvenPatients)} cy={y(beVal)} r="5" fill="#111827" stroke="#FFFFFF" strokeWidth="2" />
            <text
              x={x(breakEvenPatients)}
              y={Math.max(padT + 26, y(beVal) - 10)}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="#111827"
              fontFamily="IBM Plex Mono, monospace"
            >
              BEP: {breakEvenPatients} pts/mo
            </text>
          </g>
        )}

        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const p = Math.round(maxPatients * t);
          return (
            <text key={t} x={x(p)} y={h - 12} textAnchor="middle" fontSize="10" fill="#6B7280" fontFamily="IBM Plex Mono, monospace">
              {p}
            </text>
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-2.5 text-xs text-[#4B5563]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 bg-[#0F5132]" />
            Monthly Revenue
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 bg-[#B45309]" />
            Total Cost (Fixed + Variable)
          </span>
        </div>
        <div className="text-[#6B7280]">Monthly patient visits (x-axis) vs INR (y-axis)</div>
      </div>
    </div>
  );
}
