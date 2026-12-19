import { Check, Copy, FileJson, Printer } from 'lucide-react';
import { useState } from 'react';
import {
  BRAND_CONCEPTS,
  EXPANSION_ROADMAP,
  LAUNCH_ROADMAP,
  MARKETING_90_DAY,
  REGULATORY_CHECKLIST,
  RISK_MATRIX,
  SOP_LIST,
  buildTailoredPrompt,
  type ClinicConfig,
} from '@/src/data/clinicData';
import {
  calculateCapEx,
  calculateFiveYearModel,
  calculateFloorPlan,
  calculateMonthlyOpEx,
  calculateRevenueScenarios,
  calculateStaffing,
  formatCompactINR,
  formatINR,
  getCity,
  getConsultationRooms,
  getModel,
} from '@/src/lib/financialEngine';

interface MasterReportViewProps {
  config: ClinicConfig;
  onPrint: () => void;
}

export default function MasterReportView({ config, onPrint }: MasterReportViewProps) {
  const [copiedMaster, setCopiedMaster] = useState(false);

  const city = getCity(config);
  const model = getModel(config);
  const rooms = getConsultationRooms(config);
  const capex = calculateCapEx(config);
  const opex = calculateMonthlyOpEx(config);
  const rev = calculateRevenueScenarios(config);
  const proj = calculateFiveYearModel(config);
  const staffing = calculateStaffing(config);
  const floorRooms = calculateFloorPlan(config);

  const regItems = REGULATORY_CHECKLIST.filter((r) => {
    if (r.condition === 'pharmacy') return config.includePharmacy || config.modelId === 'integrated_phc';
    if (r.condition === 'lab') return config.includeLabCollection || config.modelId === 'diagnostic';
    return true;
  });

  const handleCopyMaster = async () => {
    try {
      await navigator.clipboard.writeText(buildTailoredPrompt(0, config));
    } catch {
      // ignore fallback
    }
    setCopiedMaster(true);
    setTimeout(() => setCopiedMaster(false), 2000);
  };

  const handleExportJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      config,
      city,
      model,
      capex,
      monthlyOpEx: opex,
      revenueScenarios: rev,
      fiveYearProjection: proj,
      staffing,
      floorPlan: floorRooms,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clinicplan-master-report-${city.id}-${model.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[960px] space-y-10 pb-20">
      {/* Toolbar (hidden in print) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4 no-print">
        <p className="text-xs font-medium text-[#6B7280]">
          Unified Master Feasibility Report · Parts A through F
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyMaster}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
          >
            {copiedMaster ? <Check className="h-3.5 w-3.5 text-[#0F5132]" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedMaster ? 'Master Prompt Copied' : 'Copy Master Prompt'}
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
          >
            <FileJson className="h-3.5 w-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5132] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#0B3D26] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Report Cover Header */}
      <article className="space-y-12 rounded-lg border border-[#E5E7EB] bg-white p-8 sm:p-12 print:border-0 print:p-0">
        <header className="border-b-2 border-[#111827] pb-8 print-avoid-break">
          <p className="text-xs font-medium text-[#0F5132]">
            Feasibility & Implementation Report · Prepared for {config.ownership} Launch
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#111827] sm:text-5xl">
            {config.clinicName.trim() || model.name}
          </h1>
          <p className="mt-3 text-base text-[#4B5563]">
            Comprehensive Business Plan — {city.city}, {city.state}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#E5E7EB] pt-5 text-xs sm:grid-cols-4 tabular-nums">
            <div><dt className="text-[#6B7280]">Investment Target</dt><dd className="mt-0.5 font-mono font-semibold text-[#111827]">₹{config.budgetLakhs} Lakhs</dd></div>
            <div><dt className="text-[#6B7280]">Carpet Area</dt><dd className="mt-0.5 font-mono font-semibold text-[#111827]">{config.areaSqFt.toLocaleString('en-IN')} sq ft</dd></div>
            <div><dt className="text-[#6B7280]">Consultation Chambers</dt><dd className="mt-0.5 font-mono font-semibold text-[#111827]">{rooms} rooms</dd></div>
            <div><dt className="text-[#6B7280]">Break-Even Volume</dt><dd className="mt-0.5 font-mono font-semibold text-[#0F5132]">{proj.breakEvenPatientsPerDay} pts/day</dd></div>
          </dl>
        </header>

        {/* PART A */}
        <section className="space-y-4 print-avoid-break">
          <h2 className="font-display text-2xl font-medium text-[#111827] border-b border-[#E5E7EB] pb-2">
            Part A: Strategy & Market Opportunity
          </h2>
          <p className="text-sm leading-relaxed text-[#374151]">
            {city.marketNote} Serving <strong>{config.targetPopulation}</strong> via the{' '}
            <strong>{model.name}</strong> model creates a strong balance between accessible primary care
            and recurring specialty demand. {city.populationProfile}
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
            <div>
              <h3 className="font-semibold text-[#111827]">Underserved Specialities</h3>
              <p className="mt-1 text-[#4B5563]">{city.underservedSpecialities.join(', ')}</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#111827]">Unique Value Proposition</h3>
              <p className="mt-1 text-[#4B5563]">{city.differentiationOpportunity}</p>
            </div>
          </div>
        </section>

        {/* PART B */}
        <section className="space-y-4 print-avoid-break">
          <h2 className="font-display text-2xl font-medium text-[#111827] border-b border-[#E5E7EB] pb-2">
            Part B: Infrastructure, Floor Plan & Technology
          </h2>
          <table className="w-full text-left text-xs border border-[#E5E7EB] tabular-nums">
            <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
              <tr>
                <th className="px-3 py-2">Functional Space</th>
                <th className="px-3 py-2">Zone</th>
                <th className="px-3 py-2 text-right">Area (sq ft)</th>
                <th className="px-3 py-2">IPC / Privacy Requirement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {floorRooms.map((r) => (
                <tr key={r.id}>
                  <td className="px-3 py-2 font-medium text-[#111827]">{r.name}</td>
                  <td className="px-3 py-2 text-[#4B5563]">{r.zone}</td>
                  <td className="px-3 py-2 text-right font-mono">{r.sqFt}</td>
                  <td className="px-3 py-2 text-[#6B7280]">{r.infectionNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-[#6B7280]">
            Technology note: Adopt an ABDM-ready cloud EMR registered on the Health Facility Registry (HFR) with DPDP Act 2023 consent logs. Final architectural drawings require licensed healthcare architect approval before construction.
          </p>
        </section>

        {/* PART C */}
        <section className="space-y-4 print-avoid-break">
          <h2 className="font-display text-2xl font-medium text-[#111827] border-b border-[#E5E7EB] pb-2">
            Part C: Clinical Operations, Staffing & SOPs
          </h2>
          <table className="w-full text-left text-xs border border-[#E5E7EB] tabular-nums">
            <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
              <tr>
                <th className="px-3 py-2">Role</th>
                <th className="px-3 py-2 text-center">Qty</th>
                <th className="px-3 py-2">Mandatory Qualification</th>
                <th className="px-3 py-2 text-right">Monthly Payroll</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {staffing.rows.map((r) => (
                <tr key={r.role}>
                  <td className="px-3 py-2 font-medium text-[#111827]">{r.role}</td>
                  <td className="px-3 py-2 text-center font-mono">{r.count}</td>
                  <td className="px-3 py-2 text-[#4B5563]">{r.qualification}</td>
                  <td className="px-3 py-2 text-right font-mono">
                    {r.monthlyTotalINR > 0 ? formatINR(r.monthlyTotalINR) : 'Rev-share'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-[#4B5563] leading-relaxed">
            <strong>Core SOPs requiring Medical Director sign-off:</strong>{' '}
            {SOP_LIST.filter((s) => s.clinicalApproval).map((s) => s.name).join(' · ')}.
          </p>
        </section>

        {/* PART D */}
        <section className="space-y-4 print-break-before print-avoid-break">
          <h2 className="font-display text-2xl font-medium text-[#111827] border-b border-[#E5E7EB] pb-2">
            Part D: Financial Planning & Five-Year Projections
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-xs border border-[#E5E7EB] rounded p-4 bg-[#F9FAFB] tabular-nums">
            <div><span className="text-[#6B7280]">CapEx Plan</span><p className="mt-0.5 font-mono font-semibold text-[#111827]">{formatCompactINR(capex.totalSelectedINR)}</p></div>
            <div><span className="text-[#6B7280]">Fixed Monthly OpEx</span><p className="mt-0.5 font-mono font-semibold text-[#111827]">{formatCompactINR(opex.fixedTotalINR)}</p></div>
            <div><span className="text-[#6B7280]">Base Monthly Revenue</span><p className="mt-0.5 font-mono font-semibold text-[#0F5132]">{formatCompactINR(rev.totals.baseINR)}</p></div>
            <div><span className="text-[#6B7280]">Capital Payback</span><p className="mt-0.5 font-mono font-semibold text-[#0F5132]">{proj.paybackMonths ? `${proj.paybackMonths} months` : '>5 yrs'}</p></div>
          </div>

          <table className="w-full text-left text-xs border border-[#E5E7EB] tabular-nums">
            <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
              <tr>
                <th className="px-3 py-2">Projection Metric</th>
                {proj.years.map((y) => (
                  <th key={y.year} className="px-3 py-2 text-right">{y.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              <tr>
                <td className="px-3 py-2 font-medium text-[#111827]">Annual Revenue</td>
                {proj.years.map((y) => <td key={y.year} className="px-3 py-2 text-right font-mono">{formatCompactINR(y.revenueAnnualINR)}</td>)}
              </tr>
              <tr>
                <td className="px-3 py-2 text-[#4B5563]">Gross Margin %</td>
                {proj.years.map((y) => <td key={y.year} className="px-3 py-2 text-right font-mono">{y.grossMarginPct.toFixed(1)}%</td>)}
              </tr>
              <tr className="bg-[#EDF5F0]/60 font-semibold">
                <td className="px-3 py-2 text-[#111827]">EBITDA</td>
                {proj.years.map((y) => <td key={y.year} className="px-3 py-2 text-right font-mono text-[#0F5132]">{formatCompactINR(y.ebitdaAnnualINR)}</td>)}
              </tr>
              <tr>
                <td className="px-3 py-2 text-[#4B5563]">Cumulative Cash Position</td>
                {proj.years.map((y) => <td key={y.year} className="px-3 py-2 text-right font-mono">{formatCompactINR(y.cumulativeCashINR)}</td>)}
              </tr>
            </tbody>
          </table>
        </section>

        {/* PART E */}
        <section className="space-y-4 print-avoid-break">
          <h2 className="font-display text-2xl font-medium text-[#111827] border-b border-[#E5E7EB] pb-2">
            Part E: Branding, Marketing & Ethical Growth
          </h2>
          <p className="text-sm text-[#374151] leading-relaxed">
            <strong>Mission:</strong> {BRAND_CONCEPTS.mission}
          </p>
          <p className="text-xs text-[#4B5563]">
            <strong>Top name candidates:</strong> {BRAND_CONCEPTS.names.slice(0, 6).map((n) => n.name).join(' · ')}.
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
            {MARKETING_90_DAY.map((m) => (
              <div key={m.channel} className="rounded border border-[#E5E7EB] p-3">
                <p className="font-semibold text-[#111827]">{m.window} — {m.channel}</p>
                <p className="mt-1 text-[#6B7280]">{m.action}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#6B7280]">
            All marketing and partner tie-ups strictly forbid misleading claims, cure guarantees, or referral kickbacks under NMC Professional Conduct Regulations.
          </p>
        </section>

        {/* PART F */}
        <section className="space-y-4 print-avoid-break">
          <h2 className="font-display text-2xl font-medium text-[#111827] border-b border-[#E5E7EB] pb-2">
            Part F: Regulatory Compliance, Launch Roadmap & 5-Year Scale
          </h2>
          <div className="rounded border border-[#E5E7EB] bg-[#F9FAFB] p-3.5 text-xs text-[#374151] leading-relaxed">
            <strong>{city.state} Statutory Framework:</strong> {city.registrationAct}. Biomedical waste authority: {city.bmwAuthority}. Mandatory pre-opening approvals tracked ({regItems.length} active items): {regItems.map((r) => r.requirement).join('; ')}.
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
            <div>
              <h3 className="font-semibold text-[#111827] mb-2">180-Day Key Milestones</h3>
              <ul className="space-y-1 text-[#4B5563]">
                {LAUNCH_ROADMAP.slice(0, 6).map((l) => (
                  <li key={l.phase}><strong className="font-mono text-[#111827]">{l.days}:</strong> {l.title}</li>
                ))}
                {LAUNCH_ROADMAP.slice(6).map((l) => (
                  <li key={l.phase}><strong className="font-mono text-[#111827]">{l.days}:</strong> {l.title}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-[#111827] mb-2">Five-Year Expansion & Top Risks</h3>
              <ul className="space-y-1.5 text-[#4B5563]">
                {EXPANSION_ROADMAP.map((e) => (
                  <li key={e.year}><strong className="font-mono text-[#111827]">{e.year}:</strong> {e.stage} ({e.sites} sites) — {e.safeguard}</li>
                ))}
              </ul>
              <p className="mt-3 text-[#6B7280]">
                Key risk controls verified across {RISK_MATRIX.length} domains including medical emergencies, infection control, DPDP privacy, and cash runway.
              </p>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#E5E7EB] pt-5 text-xs text-[#6B7280]">
          Disclaimer: Financial tables, rental benchmarks, and consultation fee bands are planning estimates calibrated for India. Statutory notes highlight official frameworks (including Maharashtra/MPCB distinct arrangements) and must be validated with local healthcare legal counsel, a Chartered Accountant, and a licensed architect prior to execution.
        </footer>
      </article>
    </div>
  );
}
