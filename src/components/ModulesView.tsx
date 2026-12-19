import { Check, CheckSquare, Copy, Search, Square } from 'lucide-react';
import { useState } from 'react';
import {
  BRAND_CONCEPTS,
  CLINIC_MODELS,
  DIGITAL_STACK,
  EQUIPMENT_CATALOG,
  EXPANSION_ROADMAP,
  LAUNCH_ROADMAP,
  MARKETING_90_DAY,
  MODULES_LIST,
  MULTISPECIALITY_MATRIX,
  PARTNERSHIPS_DATA,
  REGULATORY_CHECKLIST,
  RISK_MATRIX,
  SOP_LIST,
  buildTailoredPrompt,
  type ClinicConfig,
} from '@/src/data/clinicData';
import {
  calculateCapEx,
  calculateFloorPlan,
  calculateRevenueScenarios,
  calculateStaffing,
  formatCompactINR,
  formatINR,
  getCity,
  getModel,
} from '@/src/lib/financialEngine';

interface ModulesViewProps {
  config: ClinicConfig;
  selectedModuleId: number;
  onSelectModule: (id: number) => void;
  checkedItems: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
}

const GROUPS = ['All', 'Strategy', 'Infrastructure & Ops', 'Finance & Compliance', 'Growth & Scale'] as const;

export default function ModulesView({
  config,
  selectedModuleId,
  onSelectModule,
  checkedItems,
  onToggleCheck,
}: ModulesViewProps) {
  const [groupFilter, setGroupFilter] = useState<(typeof GROUPS)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const city = getCity(config);
  const model = getModel(config);
  const activeMod = MODULES_LIST.find((m) => m.id === selectedModuleId) ?? MODULES_LIST[0];
  const capex = calculateCapEx(config);
  const staffing = calculateStaffing(config);
  const rev = calculateRevenueScenarios(config);
  const floorRooms = calculateFloorPlan(config);

  const filteredModules = MODULES_LIST.filter((m) => {
    const matchGroup = groupFilter === 'All' || m.group === groupFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.summary.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q);
    return matchGroup && matchSearch;
  });

  const handleCopyPrompt = async (id: number) => {
    const text = buildTailoredPrompt(id, config);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard fallback
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const renderCheckRow = (id: string, primary: string, secondary: string, meta?: string) => {
    const done = !!checkedItems[id];
    return (
      <button
        key={id}
        type="button"
        onClick={() => onToggleCheck(id)}
        className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
          done ? 'bg-[#EDF5F0]/50' : 'hover:bg-[#F9FAFB]'
        }`}
      >
        {done ? (
          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5132]" />
        ) : (
          <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#9CA3AF]" />
        )}
        <div className="min-w-0 flex-1">
          <p className={`text-sm font-medium ${done ? 'text-[#0F5132] line-through' : 'text-[#111827]'}`}>
            {primary}
          </p>
          <p className="mt-0.5 text-xs text-[#6B7280] leading-relaxed">{secondary}</p>
        </div>
        {meta && <span className="shrink-0 font-mono text-xs text-[#4B5563] tabular-nums">{meta}</span>}
      </button>
    );
  };

  const renderModuleBody = () => {
    switch (activeMod.id) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-y border-[#E5E7EB] py-4">
              <div>
                <p className="text-xs text-[#6B7280]">Recommended Capital</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#111827] tabular-nums">
                  {formatCompactINR(capex.totalSelectedINR)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280]">Target Monthly Revenue (Base)</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#0F5132] tabular-nums">
                  {formatCompactINR(rev.totals.baseINR)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280]">Total Core Staff Headcount</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#111827] tabular-nums">
                  {staffing.totalHeadcount} personnel
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 text-sm leading-relaxed text-[#374151]">
              <div>
                <h3 className="font-semibold text-[#111827] mb-1.5">Commercial Thesis</h3>
                <p>{model.tagline} Anchored in {city.city} ({city.tier}) serving {config.targetPopulation.toLowerCase()}, structured as a {config.ownership.toLowerCase()} venture across {config.areaSqFt.toLocaleString('en-IN')} sq ft.</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#111827] mb-1.5">Primary Risk & Mitigation</h3>
                <p>{model.riskSummary} Mitigate by holding a dedicated working capital reserve, hiring cross-trained support, and reviewing monthly unit economics.</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#111827] mb-1.5">Core Launch Specialities</h3>
                <p>{model.coreSpecialities.join(' · ')}</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#111827] mb-1.5">Wave 2 Expansion Options</h3>
                <p>{model.expansionSpecialities.join(' · ')}</p>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
              <div className="rounded-lg border border-[#E5E7EB] p-4 space-y-1.5">
                <p className="text-xs font-medium text-[#6B7280]">Population & Demand</p>
                <p className="text-[#111827] leading-relaxed">{city.populationProfile}</p>
              </div>
              <div className="rounded-lg border border-[#E5E7EB] p-4 space-y-1.5">
                <p className="text-xs font-medium text-[#6B7280]">Growth Outlook (Estimate)</p>
                <p className="text-[#111827] leading-relaxed">{city.growthOutlook}</p>
              </div>
            </div>
            <div className="rounded-lg border border-[#E5E7EB] overflow-hidden">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-[#F3F4F6]">
                  <tr><td className="px-4 py-3 font-medium text-[#4B5563]">Rent Benchmark</td><td className="px-4 py-3 font-mono text-xs tabular-nums">₹{city.rentPerSqFtLow} – ₹{city.rentPerSqFtHigh} / sq ft / mo (Estimate)</td></tr>
                  <tr><td className="px-4 py-3 font-medium text-[#4B5563]">GP Consultation Fee</td><td className="px-4 py-3 font-mono text-xs tabular-nums">₹{city.gpFeeLow} – ₹{city.gpFeeHigh} (Estimate)</td></tr>
                  <tr><td className="px-4 py-3 font-medium text-[#4B5563]">Specialist Fee Midpoint</td><td className="px-4 py-3 font-mono text-xs tabular-nums">₹{city.specialistFeeMid} (Estimate)</td></tr>
                  <tr><td className="px-4 py-3 font-medium text-[#4B5563]">Underserved Specialities</td><td className="px-4 py-3 text-xs text-[#111827]">{city.underservedSpecialities.join(', ')}</td></tr>
                  <tr><td className="px-4 py-3 font-medium text-[#4B5563]">Differentiation Opportunity</td><td className="px-4 py-3 text-xs text-[#111827]">{city.differentiationOpportunity}</td></tr>
                  <tr><td className="px-4 py-3 font-medium text-[#4B5563]">Clinical Act Framework</td><td className="px-4 py-3 text-xs text-[#111827]">{city.registrationAct} (Verified Framework)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                <tr>
                  <th className="px-3.5 py-2.5">Model</th>
                  <th className="px-3.5 py-2.5 text-right">Budget Band</th>
                  <th className="px-3.5 py-2.5">Demand</th>
                  <th className="px-3.5 py-2.5">Margin Target</th>
                  <th className="px-3.5 py-2.5">Clinical Safety Focus</th>
                  <th className="px-3.5 py-2.5">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {CLINIC_MODELS.map((m) => (
                  <tr key={m.id} className={m.id === model.id ? 'bg-[#EDF5F0]/70' : ''}>
                    <td className="px-3.5 py-3 font-semibold text-[#111827]">{m.name}</td>
                    <td className="px-3.5 py-3 text-right font-mono tabular-nums whitespace-nowrap">₹{m.minBudgetLakhs}L–₹{m.maxBudgetLakhs}L</td>
                    <td className="px-3.5 py-3">{m.demandLevel}</td>
                    <td className="px-3.5 py-3 font-mono tabular-nums">{m.targetMarginPct}%</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{m.clinicalSafetyFocus}</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{m.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 4:
        return (
          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
            <table className="w-full min-w-[660px] text-left text-xs">
              <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                <tr>
                  <th className="px-3.5 py-2.5">Category</th>
                  <th className="px-3.5 py-2.5 text-right">Low</th>
                  <th className="px-3.5 py-2.5 text-right">Mid</th>
                  <th className="px-3.5 py-2.5 text-right">Premium</th>
                  <th className="px-3.5 py-2.5 text-right text-[#0F5132]">Your Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6] tabular-nums">
                {capex.rows.map((r) => (
                  <tr key={r.category}>
                    <td className="px-3.5 py-2.5 font-medium text-[#111827]">{r.category}</td>
                    <td className="px-3.5 py-2.5 text-right font-mono">{formatINR(r.lowINR)}</td>
                    <td className="px-3.5 py-2.5 text-right font-mono">{formatINR(r.midINR)}</td>
                    <td className="px-3.5 py-2.5 text-right font-mono">{formatINR(r.highINR)}</td>
                    <td className="px-3.5 py-2.5 text-right font-mono font-semibold text-[#0F5132]">{formatINR(r.selectedINR)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <p className="text-xs text-[#6B7280]">
              Allocated for {config.areaSqFt.toLocaleString('en-IN')} sq ft. Visit the dedicated <strong>Floor Plan</strong> tab to view the interactive SVG blueprint and patient flow diagram.
            </p>
            <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                  <tr>
                    <th className="px-3.5 py-2.5">Room / Space</th>
                    <th className="px-3.5 py-2.5">Zone</th>
                    <th className="px-3.5 py-2.5 text-right">sq ft</th>
                    <th className="px-3.5 py-2.5">Infection Prevention Spec</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6]">
                  {floorRooms.map((r) => (
                    <tr key={r.id}>
                      <td className="px-3.5 py-2.5 font-medium text-[#111827]">{r.name}</td>
                      <td className="px-3.5 py-2.5 text-[#4B5563]">{r.zone}</td>
                      <td className="px-3.5 py-2.5 text-right font-mono tabular-nums">{r.sqFt}</td>
                      <td className="px-3.5 py-2.5 text-[#6B7280]">{r.infectionNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 6: {
        const applicable = EQUIPMENT_CATALOG.filter(
          (e) => e.models === 'all' || e.models.includes(config.modelId)
        );
        const categories = ['Essential before opening', 'Recommended within six months', 'Optional expansion'] as const;
        return (
          <div className="space-y-6">
            {categories.map((cat) => {
              const items = applicable.filter((e) => e.category === cat);
              if (items.length === 0) return null;
              return (
                <div key={cat} className="overflow-hidden rounded-lg border border-[#E5E7EB]">
                  <div className="flex items-center justify-between bg-[#F9FAFB] border-b border-[#E5E7EB] px-4 py-2.5">
                    <h3 className="text-xs font-semibold text-[#111827]">{cat}</h3>
                    <span className="font-mono text-xs text-[#4B5563] tabular-nums">
                      Est. {formatINR(items.reduce((s, i) => s + i.costINR, 0))}
                    </span>
                  </div>
                  <div className="divide-y divide-[#F3F4F6]">
                    {items.map((item) =>
                      renderCheckRow(
                        item.id,
                        item.name,
                        `${item.priorityBasis} Warranty: ${item.warranty} · Replace: ${item.replacementYears} yrs · AMC ~${formatINR(item.maintenanceAnnualINR)}/yr. Supplier check: ${item.supplierCriteria}`,
                        formatINR(item.costINR)
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      case 7:
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5563]">
              <span>Total Recommended Headcount: <strong className="text-[#111827]">{staffing.totalHeadcount}</strong></span>
              <span className="font-mono tabular-nums">Fixed Monthly Payroll: <strong className="text-[#0F5132]">{formatINR(staffing.fixedMonthlyPayrollINR)}</strong></span>
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
              <table className="w-full min-w-[700px] text-left text-xs">
                <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                  <tr>
                    <th className="px-3.5 py-2.5">Role</th>
                    <th className="px-3.5 py-2.5 text-center">Qty</th>
                    <th className="px-3.5 py-2.5">Qualification & Registration</th>
                    <th className="px-3.5 py-2.5">Shift Plan</th>
                    <th className="px-3.5 py-2.5 text-right">Monthly Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6]">
                  {staffing.rows.map((r) => (
                    <tr key={r.role}>
                      <td className="px-3.5 py-3 font-medium text-[#111827]">{r.role}</td>
                      <td className="px-3.5 py-3 text-center font-mono">{r.count}</td>
                      <td className="px-3.5 py-3 text-[#4B5563]">{r.qualification}</td>
                      <td className="px-3.5 py-3 text-[#6B7280]">{r.shift}</td>
                      <td className="px-3.5 py-3 text-right font-mono tabular-nums">
                        {r.monthlyTotalINR > 0 ? formatINR(r.monthlyTotalINR) : 'Rev-share'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 8: {
        const regItems = REGULATORY_CHECKLIST.filter((r) => {
          if (r.condition === 'pharmacy') return config.includePharmacy || config.modelId === 'integrated_phc';
          if (r.condition === 'lab') return config.includeLabCollection || config.modelId === 'diagnostic';
          return true;
        });
        return (
          <div className="space-y-4">
            <div className="rounded-md bg-[#F9FAFB] border border-[#E5E7EB] p-4 text-xs leading-relaxed text-[#374151]">
              <strong className="text-[#111827]">State Compliance Profile ({city.city}, {city.state}):</strong>{' '}
              {city.registrationAct}. BMW Oversight: <strong>{city.bmwAuthority}</strong>. Municipal: {city.municipalAuthority}. Fire: {city.fireAuthority}. Always engage local healthcare legal counsel before signing lease terms.
            </div>
            <div className="overflow-hidden rounded-lg border border-[#E5E7EB] divide-y divide-[#F3F4F6]">
              {regItems.map((item) =>
                renderCheckRow(
                  `${config.cityId}-${item.id}`,
                  `${item.requirement} (${item.mandatory})`,
                  `${item.legalNote} Docs: ${item.documents.join('; ')}. Ref: ${item.officialReference}`,
                  item.typicalTimeline
                )
              )}
            </div>
          </div>
        );
      }

      case 9:
      case 10:
        return (
          <div className="space-y-4">
            <p className="text-sm text-[#4B5563]">
              Open the dedicated <strong>Financials</strong> tab for interactive 3-case revenue modeling, OpEx schedules, SVG charts, break-even crossover graphs, sensitivity stress-test sliders, and CSV export.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border border-[#E5E7EB] rounded-lg p-4 bg-[#F9FAFB]">
              <div>
                <p className="text-xs text-[#6B7280]">Conservative Monthly</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#111827] tabular-nums">{formatCompactINR(rev.totals.conservativeINR)}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280]">Base-Case Monthly</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#0F5132] tabular-nums">{formatCompactINR(rev.totals.baseINR)}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280]">Optimistic Monthly</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#111827] tabular-nums">{formatCompactINR(rev.totals.optimisticINR)}</p>
              </div>
            </div>
          </div>
        );

      case 11:
        return (
          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
            <table className="w-full min-w-[660px] text-left text-xs">
              <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                <tr>
                  <th className="px-3.5 py-2.5">Window</th>
                  <th className="px-3.5 py-2.5">Channel</th>
                  <th className="px-3.5 py-2.5">Ethical Action Plan</th>
                  <th className="px-3.5 py-2.5 text-right">Budget %</th>
                  <th className="px-3.5 py-2.5">Target KPI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {MARKETING_90_DAY.map((m) => (
                  <tr key={m.channel}>
                    <td className="px-3.5 py-3 font-mono whitespace-nowrap">{m.window}</td>
                    <td className="px-3.5 py-3 font-medium text-[#111827]">{m.channel}</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{m.action}</td>
                    <td className="px-3.5 py-3 text-right font-mono tabular-nums">{m.estBudgetPct}%</td>
                    <td className="px-3.5 py-3 text-[#374151]">{m.kpi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 12:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-[#E5E7EB] p-4 space-y-2 text-sm">
                <p className="text-xs font-semibold text-[#6B7280]">Brand Mission</p>
                <p className="text-[#111827] leading-relaxed">{BRAND_CONCEPTS.mission}</p>
              </div>
              <div className="rounded-lg border border-[#E5E7EB] p-4 space-y-2 text-sm">
                <p className="text-xs font-semibold text-[#6B7280]">Brand Vision</p>
                <p className="text-[#111827] leading-relaxed">{BRAND_CONCEPTS.vision}</p>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-[#111827] mb-3">10 Recommended Clinic Name Options</h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BRAND_CONCEPTS.names.map((n) => (
                  <div key={n.name} className="rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-xs">
                    <span className="font-semibold text-[#111827]">{n.name}</span>
                    <p className="mt-0.5 text-[#6B7280]">{n.rationale}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {BRAND_CONCEPTS.palette.map((c) => (
                <div key={c.hex} className="rounded-md border border-[#E5E7EB] p-2.5 text-xs">
                  <div className="h-8 w-full rounded border border-[#E5E7EB]" style={{ background: c.hex }} />
                  <p className="mt-2 font-semibold text-[#111827]">{c.label}</p>
                  <p className="font-mono text-[11px] text-[#6B7280]">{c.hex}</p>
                </div>
              ))}
            </div>
            <ul className="space-y-1.5 text-xs text-[#4B5563] list-disc pl-5">
              {BRAND_CONCEPTS.signageGuidelines.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        );

      case 13:
        return (
          <div className="overflow-hidden rounded-lg border border-[#E5E7EB] divide-y divide-[#F3F4F6]">
            {SOP_LIST.map((sop) =>
              renderCheckRow(
                `sop-${sop.name}`,
                `${sop.name}${sop.clinicalApproval ? ' · Requires Clinical Sign-Off' : ''}`,
                `Owner: ${sop.owner}. ${sop.detail}`
              )
            )}
          </div>
        );

      case 14:
        return (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              ['1. Appointment Booking', 'Sub-60s mobile booking with SMS/WhatsApp confirmation & fee transparency. KPI: ≥35% digital bookings.'],
              ['2. Arrival & Wayfinding', 'Step-free ramp, calm greeting within 20 seconds, bilingual signage. KPI: Check-in <3 min.'],
              ['3. Waiting Experience', 'Live token screen without names, clean seating, water, proactive delay updates. KPI: Avg wait <15 min.'],
              ['4. Triage & Privacy', 'Screened vitals desk; dual-identifier verification. KPI: Triage completed <4 min.'],
              ['5. Consultation Time', 'Unhurried 12–15 min GP slot; clear diagnosis summary & chaperone option. KPI: ≥4.7/5 listening score.'],
              ['6. Transparent Billing', 'Digital invoice matching wall rate board; zero surprise consumables. KPI: Zero billing disputes.'],
              ['7. Exit & Records', 'Instant e-Rx PDF + optional ABHA link + next follow-up slot booked before leaving.'],
              ['8. 72-Hr Follow-Up', 'Consent-based nurse/WhatsApp check-in on symptom recovery & feedback QR. KPI: ≥45 NPS.'],
            ].map(([stage, body]) => (
              <div key={stage} className="rounded-md border border-[#E5E7EB] p-4">
                <h3 className="text-sm font-semibold text-[#111827]">{stage}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{body}</p>
              </div>
            ))}
          </div>
        );

      case 15:
        return (
          <div className="space-y-4">
            <div className="rounded-md bg-[#EDF5F0] border border-[#C6DFD0] p-4 text-xs leading-relaxed text-[#1F2937]">
              <strong>ABDM Readiness (India):</strong> Register on the <strong>Health Facility Registry (HFR)</strong> at facility.abdm.gov.in and verify doctors on the <strong>Healthcare Professionals Registry (HPR)</strong>. Choose an NHA-certified EMR supporting ABHA creation & HL7/FHIR consent-based record exchange under the DPDP Act 2023.
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
              <table className="w-full min-w-[660px] text-left text-xs">
                <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                  <tr>
                    <th className="px-3.5 py-2.5">Tech Layer</th>
                    <th className="px-3.5 py-2.5">Recommended Type</th>
                    <th className="px-3.5 py-2.5">Est. Monthly Cost</th>
                    <th className="px-3.5 py-2.5">Security & Benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6]">
                  {DIGITAL_STACK.map((t) => (
                    <tr key={t.layer}>
                      <td className="px-3.5 py-3 font-medium text-[#111827]">{t.layer}</td>
                      <td className="px-3.5 py-3 text-[#4B5563]">{t.toolType}</td>
                      <td className="px-3.5 py-3 font-mono whitespace-nowrap">{t.estCostMonthly}</td>
                      <td className="px-3.5 py-3 text-[#6B7280]">{t.security} — {t.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 16:
        return (
          <div className="overflow-hidden rounded-lg border border-[#E5E7EB] divide-y divide-[#F3F4F6]">
            {LAUNCH_ROADMAP.map((step) =>
              renderCheckRow(
                `launch-p${step.phase}`,
                `${step.days} · ${step.title}`,
                `Owner: ${step.owner} · Go/No-Go Gate: ${step.gate}`,
                `${step.budgetPct}% CapEx`
              )
            )}
          </div>
        );

      case 17:
        return (
          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                <tr>
                  <th className="px-3.5 py-2.5">Speciality</th>
                  <th className="px-3.5 py-2.5">Recommended Wave</th>
                  <th className="px-3.5 py-2.5">Demand</th>
                  <th className="px-3.5 py-2.5">CapEx</th>
                  <th className="px-3.5 py-2.5">Governance & Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {MULTISPECIALITY_MATRIX.map((sp) => (
                  <tr key={sp.specialty}>
                    <td className="px-3.5 py-3 font-medium text-[#111827]">{sp.specialty}</td>
                    <td className={`px-3.5 py-3 font-medium ${sp.phase.includes('Wave 1') ? 'text-[#0F5132]' : 'text-[#4B5563]'}`}>{sp.phase}</td>
                    <td className="px-3.5 py-3">{sp.demand}</td>
                    <td className="px-3.5 py-3">{sp.capex}</td>
                    <td className="px-3.5 py-3 text-[#6B7280]">{sp.governance}. {sp.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 18:
        return (
          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                <tr>
                  <th className="px-3.5 py-2.5">Partner Category</th>
                  <th className="px-3.5 py-2.5">Ethical Structure</th>
                  <th className="px-3.5 py-2.5">Financial Guardrail</th>
                  <th className="px-3.5 py-2.5">Outcome KPI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {PARTNERSHIPS_DATA.map((p) => (
                  <tr key={p.partner}>
                    <td className="px-3.5 py-3 font-medium text-[#111827]">{p.partner}</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{p.structure}</td>
                    <td className="px-3.5 py-3 text-[#6B7280]">{p.financialNote}</td>
                    <td className="px-3.5 py-3 font-mono text-[#0F5132]">{p.kpi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 19:
        return (
          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                <tr>
                  <th className="px-3.5 py-2.5">Risk Domain</th>
                  <th className="px-3.5 py-2.5">Primary Exposure</th>
                  <th className="px-3.5 py-2.5">Preventive Control</th>
                  <th className="px-3.5 py-2.5">Monthly Audit KPI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {RISK_MATRIX.map((r) => (
                  <tr key={r.domain}>
                    <td className="px-3.5 py-3 font-medium text-[#111827]">{r.domain}</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{r.risk}</td>
                    <td className="px-3.5 py-3 text-[#6B7280]">{r.control}</td>
                    <td className="px-3.5 py-3 font-medium text-[#0F5132]">{r.kpi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 20:
        return (
          <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#4B5563]">
                <tr>
                  <th className="px-3.5 py-2.5">Year</th>
                  <th className="px-3.5 py-2.5">Stage</th>
                  <th className="px-3.5 py-2.5 text-center">Sites</th>
                  <th className="px-3.5 py-2.5">Strategic Focus</th>
                  <th className="px-3.5 py-2.5">Quality Safeguard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {EXPANSION_ROADMAP.map((e) => (
                  <tr key={e.year}>
                    <td className="px-3.5 py-3 font-mono font-semibold text-[#111827]">{e.year}</td>
                    <td className="px-3.5 py-3 font-medium text-[#0F5132]">{e.stage}</td>
                    <td className="px-3.5 py-3 text-center font-mono">{e.sites}</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{e.focus}</td>
                    <td className="px-3.5 py-3 text-[#6B7280]">{e.safeguard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 pb-16">
      <div>
        <p className="text-xs font-medium text-[#0F5132]">20-Module Strategic Toolkit</p>
        <h1 className="mt-1 font-display text-3xl font-medium text-[#111827] sm:text-4xl">
          Interactive Healthcare Planning Modules
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4B5563]">
          Work through each domain independently, track checklist progress automatically in your browser,
          and copy pre-populated expert prompts for any module.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EBEEF0] p-1">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroupFilter(g)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                groupFilter === g ? 'bg-white text-[#111827] shadow-sm' : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <label className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#9CA3AF]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter 20 modules..."
            className="w-60 rounded-md border border-[#D1D5DB] bg-white py-1.5 pl-9 pr-3 text-sm focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sidebar Directory */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="max-h-[680px] overflow-y-auto rounded-lg border border-[#E5E7EB] bg-white divide-y divide-[#F3F4F6]">
            {filteredModules.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#6B7280]">
                No modules match your search filter.
              </div>
            ) : (
              filteredModules.map((m) => {
                const active = m.id === activeMod.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelectModule(m.id)}
                    className={`flex w-full flex-col items-start px-4 py-3 text-left transition-colors cursor-pointer ${
                      active ? 'bg-[#EDF5F0] text-[#0F5132]' : 'hover:bg-[#F9FAFB] text-[#111827]'
                    }`}
                  >
                    <span className="text-[11px] text-[#6B7280]">{m.group}</span>
                    <span className="mt-0.5 text-sm font-medium leading-snug">{m.shortTitle}</span>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Active Module Workspace */}
        <div className="lg:col-span-8 xl:col-span-9 rounded-lg border border-[#E5E7EB] bg-white p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EB] pb-5">
            <div>
              <p className="text-xs font-medium text-[#6B7280]">
                Module {String(activeMod.id).padStart(2, '0')} · {activeMod.group} · Role: {activeMod.role}
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#111827]">
                {activeMod.title}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4B5563]">
                {activeMod.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleCopyPrompt(activeMod.id)}
              className="inline-flex items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-medium text-[#111827] hover:bg-[#F3F4F6] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedId === activeMod.id ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0F5132]" />
                  Prompt Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Tailored Prompt
                </>
              )}
            </button>
          </div>

          {renderModuleBody()}

          <div className="border-t border-[#F3F4F6] pt-4 text-xs text-[#6B7280]">
            <strong className="font-medium text-[#374151]">Verification & Source Basis:</strong>{' '}
            {activeMod.verifiedVsEstimate}
          </div>
        </div>
      </div>
    </div>
  );
}
