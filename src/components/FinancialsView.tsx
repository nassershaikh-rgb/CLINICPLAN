import { Download, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { ClinicConfig } from '@/src/data/clinicData';
import {
  calculateCapEx,
  calculateFiveYearModel,
  calculateMonthlyOpEx,
  calculateRevenueScenarios,
  formatCompactINR,
  formatINR,
  getCity,
  getModel,
  type SensitivityInputs,
} from '@/src/lib/financialEngine';
import { BreakEvenChart, FiveYearChart } from './Charts';

type FinTab = 'capex' | 'revenue' | 'projection' | 'breakeven';

export default function FinancialsView({ config }: { config: ClinicConfig }) {
  const [tab, setTab] = useState<FinTab>('capex');
  const [sensitivity, setSensitivity] = useState<SensitivityInputs>({
    volumePct: 0,
    feePct: 0,
    opexPct: 0,
  });

  const city = getCity(config);
  const model = getModel(config);
  const capex = calculateCapEx(config);
  const rev = calculateRevenueScenarios(config);
  const opex = calculateMonthlyOpEx(config);
  const proj = calculateFiveYearModel(config, sensitivity);

  const exportCSV = () => {
    const lines: string[] = [
      `ClinicPlan India Financial Export — ${config.clinicName || model.name} (${city.city})`,
      '',
      'CAPEX SCENARIOS (INR)',
      'Category,Low-Cost,Mid-Range,Premium,Your Budget Plan,Assumption',
      ...capex.rows.map(
        (r) =>
          `"${r.category}",${r.lowINR},${r.midINR},${r.highINR},${r.selectedINR},"${r.assumption}"`
      ),
      `TOTAL,${capex.totalLowINR},${capex.totalMidINR},${capex.totalHighINR},${capex.totalSelectedINR},`,
      '',
      'FIVE-YEAR PROJECTION (INR)',
      'Year,Monthly Patients,Avg Ticket,Annual Revenue,Variable Costs,Doctor Comp,Fixed OpEx,EBITDA,EBITDA Margin %,Net Cash Flow,Cumulative Cash',
      ...proj.years.map(
        (y) =>
          `${y.label},${y.monthlyPatients},${y.avgTicketINR},${y.revenueAnnualINR},${y.variableCostsAnnualINR},${y.doctorCompAnnualINR},${y.fixedOpExAnnualINR},${y.ebitdaAnnualINR},${y.ebitdaMarginPct.toFixed(1)}%,${y.netCashFlowAnnualINR},${y.cumulativeCashINR}`
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clinicplan-${city.id}-${model.id}-financials.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#0F5132]">Financial Planning & Feasibility Engine</p>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#111827] sm:text-4xl">
            CapEx, Revenue & 5-Year Profitability
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4B5563]">
            Modeled for {model.name} ({config.areaSqFt.toLocaleString('en-IN')} sq ft) in {city.city}, {city.state}.
            All INR figures are planning estimates—collect written vendor quotes and CA review before investing.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCSV}
          className="inline-flex items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-medium text-[#111827] hover:bg-[#F3F4F6] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download CSV
        </button>
      </div>

      {/* Sub-navigation segmented tabs */}
      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EBEEF0] p-1 w-fit">
        {(
          [
            ['capex', 'CapEx Scenarios'],
            ['revenue', 'Revenue & OpEx'],
            ['projection', '5-Year Projection'],
            ['breakeven', 'Break-Even & Sensitivity'],
          ] as [FinTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              tab === id
                ? 'bg-white text-[#111827] shadow-sm'
                : 'text-[#4B5563] hover:text-[#111827]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* CAPEX SCENARIOS */}
      {tab === 'capex' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#6B7280]">Low-Cost Scenario</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                {formatCompactINR(capex.totalLowINR)}
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">Essential fit-out & lean buffer</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#6B7280]">Mid-Range Benchmark</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                {formatCompactINR(capex.totalMidINR)}
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">Balanced urban clinic finish</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#6B7280]">Premium Scenario</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                {formatCompactINR(capex.totalHighINR)}
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">Hospital-grade ambience & extra capex</p>
            </div>
            <div className="bg-[#EDF5F0] p-5">
              <p className="text-xs font-medium text-[#0F5132]">Your Target Budget Plan</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#0F5132] tabular-nums">
                {formatCompactINR(capex.totalSelectedINR)}
              </p>
              <p className="mt-1 text-xs text-[#374151] tabular-nums">
                Target: ₹{config.budgetLakhs} L ({capex.budgetGapINR >= 0 ? 'surplus' : 'shortfall'}{' '}
                {formatCompactINR(Math.abs(capex.budgetGapINR))})
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB] bg-white">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#4B5563]">
                  <th className="px-4 py-3">CapEx Line Item</th>
                  <th className="px-4 py-3 text-right">Low-Cost</th>
                  <th className="px-4 py-3 text-right">Mid-Range</th>
                  <th className="px-4 py-3 text-right">Premium</th>
                  <th className="px-4 py-3 text-right text-[#0F5132]">Your Plan</th>
                  <th className="px-4 py-3">Basis & Assumption</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {capex.rows.map((r) => (
                  <tr key={r.category} className="hover:bg-[#F9FAFB]">
                    <td className="px-4 py-3 font-medium text-[#111827]">{r.category}</td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#4B5563]">
                      {formatINR(r.lowINR)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#111827]">
                      {formatINR(r.midINR)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#4B5563]">
                      {formatINR(r.highINR)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs font-semibold tabular-nums text-[#0F5132]">
                      {formatINR(r.selectedINR)}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#6B7280]">
                      <span className="font-medium text-[#4B5563]">{r.basis}:</span> {r.assumption}
                    </td>
                  </tr>
                ))}
                <tr className="border-t-2 border-[#D1D5DB] bg-[#F9FAFB] font-semibold">
                  <td className="px-4 py-3.5 text-[#111827]">Total Initial Capital Requirement</td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                    {formatINR(capex.totalLowINR)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                    {formatINR(capex.totalMidINR)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                    {formatINR(capex.totalHighINR)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-sm text-[#0F5132] tabular-nums">
                    {formatINR(capex.totalSelectedINR)}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-normal text-[#6B7280]">
                    Includes refundable security deposit & working capital reserve.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* REVENUE & OPEX */}
      {tab === 'revenue' && (
        <div className="space-y-8">
          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] px-4 py-3">
              <h2 className="text-sm font-semibold text-[#111827]">
                Monthly Revenue Scenarios (Conservative / Base / Optimistic)
              </h2>
              <span className="text-xs text-[#6B7280]">
                Realistic attachment rates — avoids assuming every patient buys add-on services
              </span>
            </div>
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#4B5563]">
                  <th className="px-4 py-3">Revenue Stream</th>
                  <th className="px-4 py-3 text-right">Conservative</th>
                  <th className="px-4 py-3 text-right text-[#0F5132]">Base Case</th>
                  <th className="px-4 py-3 text-right">Optimistic</th>
                  <th className="px-4 py-3">Realistic Assumption</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {rev.streams.map((s) => (
                  <tr key={s.stream} className={!s.active ? 'opacity-50' : 'hover:bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-medium text-[#111827]">
                      {s.stream}
                      {!s.active && (
                        <span className="ml-2 text-xs font-normal text-[#6B7280]">(Not enabled)</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#4B5563]">
                      {formatINR(s.conservativeINR)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs font-semibold tabular-nums text-[#0F5132]">
                      {formatINR(s.baseINR)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#4B5563]">
                      {formatINR(s.optimisticINR)}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#6B7280]">{s.attachmentAssumption}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-[#D1D5DB] bg-[#F9FAFB] font-semibold">
                  <td className="px-4 py-3.5 text-[#111827]">Total Monthly Gross Revenue</td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                    {formatINR(rev.totals.conservativeINR)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-sm text-[#0F5132] tabular-nums">
                    {formatINR(rev.totals.baseINR)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                    {formatINR(rev.totals.optimisticINR)}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-normal text-[#6B7280] tabular-nums">
                    Base blended ticket: ₹{rev.blendedRevenuePerPatientINR} / visit
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB] bg-white">
            <div className="border-b border-[#E5E7EB] px-4 py-3">
              <h2 className="text-sm font-semibold text-[#111827]">
                Monthly Fixed & Semi-Variable Operating Expenses (OpEx)
              </h2>
            </div>
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#4B5563]">
                  <th className="px-4 py-3">Expense Head</th>
                  <th className="px-4 py-3">Cost Type</th>
                  <th className="px-4 py-3 text-right">Monthly Estimate (₹)</th>
                  <th className="px-4 py-3 text-right">Annualised (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {opex.items.map((item) => (
                  <tr key={item.label} className="hover:bg-[#F9FAFB]">
                    <td className="px-4 py-3 font-medium text-[#111827]">{item.label}</td>
                    <td className="px-4 py-3 text-xs text-[#6B7280]">{item.type}</td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#111827]">
                      {formatINR(item.monthlyINR)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#4B5563]">
                      {formatINR(item.monthlyINR * 12)}
                    </td>
                  </tr>
                ))}
                <tr className="border-t-2 border-[#D1D5DB] bg-[#F9FAFB] font-semibold">
                  <td className="px-4 py-3.5 text-[#111827]">Total Fixed Operating Cost Base</td>
                  <td className="px-4 py-3.5 text-xs font-normal text-[#6B7280]">Before variable payouts</td>
                  <td className="px-4 py-3.5 text-right font-mono text-sm text-[#111827] tabular-nums">
                    {formatINR(opex.fixedTotalINR)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-[#4B5563]">
                    {formatINR(opex.fixedTotalINR * 12)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5-YEAR PROJECTION */}
      {tab === 'projection' && (
        <div className="space-y-6">
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#111827]">
                Five-Year Annual Revenue vs. EBITDA
              </h2>
              <span className="text-xs text-[#6B7280]">
                Ramp assumption: Yr 1 68% · Yr 2 92% · Yr 3 112% · Yr 4 126% · Yr 5 138%
              </span>
            </div>
            <FiveYearChart years={proj.years} />
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB] bg-white">
            <table className="w-full min-w-[880px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#4B5563]">
                  <th className="px-4 py-3">Metric</th>
                  {proj.years.map((y) => (
                    <th key={y.year} className="px-4 py-3 text-right">
                      {y.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6] tabular-nums">
                <tr>
                  <td className="px-4 py-2.5 text-[#374151]">Monthly Patient Visits</td>
                  {proj.years.map((y) => (
                    <td key={y.year} className="px-4 py-2.5 text-right font-mono text-xs">
                      {y.monthlyPatients.toLocaleString('en-IN')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-[#374151]">Blended Avg Revenue / Visit</td>
                  {proj.years.map((y) => (
                    <td key={y.year} className="px-4 py-2.5 text-right font-mono text-xs">
                      {formatINR(y.avgTicketINR)}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#F9FAFB] font-medium">
                  <td className="px-4 py-2.5 text-[#111827]">Annual Gross Revenue</td>
                  {proj.years.map((y) => (
                    <td key={y.year} className="px-4 py-2.5 text-right font-mono text-xs text-[#111827]">
                      {formatCompactINR(y.revenueAnnualINR)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-[#4B5563]">Consumables & Direct Variable Costs</td>
                  {proj.years.map((y) => (
                    <td key={y.year} className="px-4 py-2.5 text-right font-mono text-xs text-[#6B7280]">
                      ({formatCompactINR(y.variableCostsAnnualINR)})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-[#111827] font-medium">Gross Margin %</td>
                  {proj.years.map((y) => (
                    <td key={y.year} className="px-4 py-2.5 text-right font-mono text-xs">
                      {y.grossMarginPct.toFixed(1)}%
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-[#4B5563]">Variable Doctor Revenue-Share Payout</td>
                  {proj.years.map((y) => (
                    <td key={y.year} className="px-4 py-2.5 text-right font-mono text-xs text-[#6B7280]">
                      ({formatCompactINR(y.doctorCompAnnualINR)})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-[#4B5563]">Fixed Operating Expenses (incl. rent & staff)</td>
                  {proj.years.map((y) => (
                    <td key={y.year} className="px-4 py-2.5 text-right font-mono text-xs text-[#6B7280]">
                      ({formatCompactINR(y.fixedOpExAnnualINR)})
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#EDF5F0]/60 font-semibold">
                  <td className="px-4 py-3 text-[#111827]">EBITDA</td>
                  {proj.years.map((y) => (
                    <td
                      key={y.year}
                      className={`px-4 py-3 text-right font-mono text-xs ${
                        y.ebitdaAnnualINR >= 0 ? 'text-[#0F5132]' : 'text-[#B45309]'
                      }`}
                    >
                      {formatCompactINR(y.ebitdaAnnualINR)} ({y.ebitdaMarginPct.toFixed(1)}%)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-[#374151]">Net Cash Flow (after est. tax & maint. capex)</td>
                  {proj.years.map((y) => (
                    <td
                      key={y.year}
                      className={`px-4 py-2.5 text-right font-mono text-xs ${
                        y.netCashFlowAnnualINR >= 0 ? 'text-[#111827]' : 'text-[#B45309]'
                      }`}
                    >
                      {formatCompactINR(y.netCashFlowAnnualINR)}
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-[#D1D5DB] font-medium">
                  <td className="px-4 py-3 text-[#111827]">Cumulative Cash Position (from -{formatCompactINR(proj.initialCapExINR)})</td>
                  {proj.years.map((y) => (
                    <td
                      key={y.year}
                      className={`px-4 py-3 text-right font-mono text-xs ${
                        y.cumulativeCashINR >= 0 ? 'text-[#0F5132]' : 'text-[#B45309]'
                      }`}
                    >
                      {formatCompactINR(y.cumulativeCashINR)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* BREAK-EVEN & SENSITIVITY */}
      {tab === 'breakeven' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 lg:col-span-5 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#111827]">Sensitivity Stress-Test</h2>
                <button
                  type="button"
                  onClick={() => setSensitivity({ volumePct: 0, feePct: 0, opexPct: 0 })}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-[#374151]">Patient Volume Change</span>
                  <span className="font-mono text-[#0F5132] tabular-nums">
                    {sensitivity.volumePct >= 0 ? '+' : ''}
                    {sensitivity.volumePct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={-30}
                  max={40}
                  step={5}
                  value={sensitivity.volumePct}
                  onChange={(e) => setSensitivity({ ...sensitivity, volumePct: Number(e.target.value) })}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-[#374151]">Consultation Fee / Ticket Change</span>
                  <span className="font-mono text-[#0F5132] tabular-nums">
                    {sensitivity.feePct >= 0 ? '+' : ''}
                    {sensitivity.feePct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={-20}
                  max={30}
                  step={5}
                  value={sensitivity.feePct}
                  onChange={(e) => setSensitivity({ ...sensitivity, feePct: Number(e.target.value) })}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-[#374151]">Fixed Operating Expense Change</span>
                  <span className="font-mono text-[#0F5132] tabular-nums">
                    {sensitivity.opexPct >= 0 ? '+' : ''}
                    {sensitivity.opexPct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={-15}
                  max={25}
                  step={5}
                  value={sensitivity.opexPct}
                  onChange={(e) => setSensitivity({ ...sensitivity, opexPct: Number(e.target.value) })}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="border-t border-[#E5E7EB] pt-4 space-y-2 text-xs text-[#4B5563]">
                <p className="font-semibold text-[#111827]">Break-Even Formula</p>
                <p className="font-mono text-[11px] bg-[#F9FAFB] p-3 rounded border border-[#E5E7EB] text-[#111827]">
                  BEP (visits/mo) = Fixed OpEx ÷ [Avg Ticket × (1 − Variable Cost %)]
                  <br />= {formatINR(proj.monthlyFixedINR)} ÷ [
                  {formatINR(Math.round(rev.blendedRevenuePerPatientINR * (1 + sensitivity.feePct / 100)))} × (1 −{' '}
                  {proj.variableCostPerPatientPct}%)]
                  <br />= <strong>{proj.breakEvenPatientsPerMonth} visits/mo</strong> ({proj.breakEvenPatientsPerDay} / day)
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 lg:col-span-7 flex flex-col justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#111827] mb-1">
                  Monthly Break-Even Crossover
                </h2>
                <p className="text-xs text-[#6B7280] mb-4">
                  Payback under active stress-test:{' '}
                  <strong className="font-mono text-[#111827]">
                    {proj.paybackMonths ? `${proj.paybackMonths} months` : 'Beyond 5 years'}
                  </strong>{' '}
                  · 5-yr net ROI:{' '}
                  <strong className="font-mono text-[#111827]">{proj.fiveYearROIPct}%</strong>
                </p>
                <BreakEvenChart
                  monthlyFixedINR={proj.monthlyFixedINR}
                  avgTicketINR={Math.round(rev.blendedRevenuePerPatientINR * (1 + sensitivity.feePct / 100))}
                  variableCostPct={proj.variableCostPerPatientPct}
                  currentPatients={Math.round(rev.monthlyPatientsBase * (1 + sensitivity.volumePct / 100))}
                  breakEvenPatients={proj.breakEvenPatientsPerMonth}
                />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-4 text-xs">
                <div>
                  <span className="text-[#6B7280]">Yr 2 EBITDA</span>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-[#111827] tabular-nums">
                    {formatCompactINR(proj.years[1].ebitdaAnnualINR)}
                  </div>
                </div>
                <div>
                  <span className="text-[#6B7280]">Yr 3 EBITDA</span>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-[#111827] tabular-nums">
                    {formatCompactINR(proj.years[2].ebitdaAnnualINR)}
                  </div>
                </div>
                <div>
                  <span className="text-[#6B7280]">Yr 5 EBITDA</span>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-[#0F5132] tabular-nums">
                    {formatCompactINR(proj.years[4].ebitdaAnnualINR)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
