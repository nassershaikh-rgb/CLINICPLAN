import { ArrowRight, Check } from 'lucide-react';
import {
  CLINIC_MODELS,
  HERO_IMAGE,
  type ClinicConfig,
  type ClinicModelId,
} from '@/src/data/clinicData';
import {
  calculateCapEx,
  calculateFiveYearModel,
  calculateRevenueScenarios,
  formatCompactINR,
  getCity,
  getConsultationRooms,
  getModel,
} from '@/src/lib/financialEngine';
import type { NavTab } from './Header';

interface OverviewViewProps {
  config: ClinicConfig;
  onSelectModel: (id: ClinicModelId) => void;
  onNavigate: (tab: NavTab) => void;
  onOpenModule: (moduleId: number) => void;
}

const PLAN_PARTS = [
  { part: 'Part A', title: 'Strategy & Market Research', desc: 'City demographics, competition benchmarks, model choice, target segments.', moduleId: 2 },
  { part: 'Part B', title: 'Infrastructure & Layout', desc: 'Floor plan schematics, equipment tiers, IT & ABDM stack, CapEx budget.', moduleId: 5 },
  { part: 'Part C', title: 'Clinical Operations', desc: 'Specialities, staffing roster, patient flow, governance, and 13 SOPs.', moduleId: 7 },
  { part: 'Part D', title: 'Financial Planning', desc: 'Revenue scenarios, monthly OpEx, break-even formula, 5-year projections.', moduleId: 10 },
  { part: 'Part E', title: 'Branding & Growth', desc: '10 clinic names, ethical 90-day marketing, partnerships, experience KPIs.', moduleId: 12 },
  { part: 'Part F', title: 'Compliance & Launch', desc: 'State-specific licensing, 180-day roadmap, risk matrix, 5-year scale.', moduleId: 8 },
];

export default function OverviewView({
  config,
  onSelectModel,
  onNavigate,
  onOpenModule,
}: OverviewViewProps) {
  const city = getCity(config);
  const model = getModel(config);
  const rooms = getConsultationRooms(config);
  const capex = calculateCapEx(config);
  const rev = calculateRevenueScenarios(config);
  const model5y = calculateFiveYearModel(config);

  const recommendedModel = [...CLINIC_MODELS]
    .filter((m) => config.budgetLakhs >= m.minBudgetLakhs)
    .sort((a, b) => Math.abs(a.idealBudgetLakhs - config.budgetLakhs) - Math.abs(b.idealBudgetLakhs - config.budgetLakhs))[0] ?? CLINIC_MODELS[0];

  return (
    <div className="space-y-12 pb-16">
      {/* Asymmetric Editorial Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
          <div>
            <p className="text-xs font-medium text-[#0F5132]">
              India Outpatient Feasibility Blueprint · {city.city}, {city.state}
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-[1.12] tracking-tight text-[#111827] sm:text-5xl">
              {config.clinicName.trim() || model.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4B5563]">
              A complete commercial, clinical, architectural, and regulatory planning workspace for
              establishing a profitable, patient-centric {model.name.toLowerCase()} in {city.city}.
              Every figure updates dynamically as you adjust location, budget, area, or service mix.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
              <span>{config.ownership}</span>
              <span aria-hidden="true">·</span>
              <span>{config.targetPopulation}</span>
              <span aria-hidden="true">·</span>
              <span>{rooms} consultation chambers</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('report')}
              className="inline-flex items-center gap-2 rounded-md bg-[#0F5132] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B3D26] cursor-pointer"
            >
              Open Master Report
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('financials')}
              className="inline-flex items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F3F4F6] cursor-pointer"
            >
              Model 5-Year Financials
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#EDF5F0]">
            <img
              src={HERO_IMAGE}
              alt="Modern sunlit outpatient clinic reception and waiting lounge in India"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Full-width 4-column executive KPI strip below the hero split */}
      <section aria-label="Executive financial summary" className="border-y border-[#E5E7EB] bg-white">
        <div className="grid grid-cols-2 divide-x divide-y divide-[#E5E7EB] lg:grid-cols-4 lg:divide-y-0">
          <div className="px-5 py-5">
            <p className="text-xs font-medium text-[#6B7280]">Estimated Setup CapEx</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#111827] tabular-nums">
              {formatCompactINR(capex.totalSelectedINR)}
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">
              Mid benchmark: {formatCompactINR(capex.totalMidINR)}
            </p>
          </div>

          <div className="px-5 py-5">
            <p className="text-xs font-medium text-[#6B7280]">Base Monthly Revenue</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#111827] tabular-nums">
              {formatCompactINR(rev.totals.baseINR)}
            </p>
            <p className="mt-1 text-xs text-[#6B7280] tabular-nums">
              {rev.monthlyPatientsBase.toLocaleString('en-IN')} visits/mo · ₹{rev.blendedRevenuePerPatientINR} avg
            </p>
          </div>

          <div className="px-5 py-5">
            <p className="text-xs font-medium text-[#6B7280]">Break-Even Volume</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#111827] tabular-nums">
              {model5y.breakEvenPatientsPerDay} pts/day
            </p>
            <p className="mt-1 text-xs text-[#6B7280] tabular-nums">
              {model5y.breakEvenPatientsPerMonth.toLocaleString('en-IN')} monthly visits to cover fixed costs
            </p>
          </div>

          <div className="px-5 py-5">
            <p className="text-xs font-medium text-[#6B7280]">Est. Capital Payback</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#0F5132] tabular-nums">
              {model5y.paybackMonths ? `${model5y.paybackMonths} months` : 'Beyond 5 yrs'}
            </p>
            <p className="mt-1 text-xs text-[#6B7280] tabular-nums">
              5-yr net ROI: {model5y.fiveYearROIPct}% (estimate)
            </p>
          </div>
        </div>
      </section>

      {/* City Market Snapshot & Compliance Flag */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#111827]">
            Market & Location Brief: {city.city}, {city.state}
          </h2>
          <p className="text-sm leading-relaxed text-[#4B5563]">{city.marketNote}</p>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            <strong className="font-medium text-[#111827]">Population Profile:</strong> {city.populationProfile}
          </p>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            <strong className="font-medium text-[#111827]">Differentiation Lever:</strong> {city.differentiationOpportunity}
          </p>
          <p className="text-xs text-[#6B7280] pt-1">
            <strong className="font-medium text-[#374151]">Verification note:</strong> {city.sourceVerificationNote}
          </p>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-[#E5E7EB] bg-white p-6 space-y-4">
          <h3 className="text-sm font-semibold text-[#111827]">
            Key Benchmarks & State Regulatory Flag
          </h3>
          <dl className="divide-y divide-[#F3F4F6] text-sm">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#6B7280]">Commercial Rent Range</dt>
              <dd className="font-mono font-medium text-[#111827] tabular-nums">
                ₹{city.rentPerSqFtLow}–₹{city.rentPerSqFtHigh}/sq ft
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#6B7280]">GP Consultation Benchmark</dt>
              <dd className="font-mono font-medium text-[#111827] tabular-nums">
                ₹{city.gpFeeLow}–₹{city.gpFeeHigh}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#6B7280]">Typical Lease Deposit</dt>
              <dd className="font-mono font-medium text-[#111827] tabular-nums">
                {city.depositMonths} months
              </dd>
            </div>
            <div className="py-2.5">
              <dt className="text-[#6B7280] text-xs mb-1">Clinical Establishment Act Status</dt>
              <dd className="text-xs font-medium text-[#111827] leading-relaxed">
                {city.ceaStatus} — {city.registrationAct}
              </dd>
            </div>
            <div className="py-2.5">
              <dt className="text-[#6B7280] text-xs mb-1">Biomedical Waste Authority</dt>
              <dd className="text-xs text-[#374151] leading-relaxed">{city.bmwAuthority}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Six-part Master Plan Directory */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#111827]">
              Six-Part Master Feasibility Structure
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Jump directly into any part of the 20-module toolkit or read the unified Master Report.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('modules')}
            className="text-sm font-medium text-[#0F5132] hover:underline cursor-pointer"
          >
            Browse all 20 modules →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-3">
          {PLAN_PARTS.map((item) => (
            <button
              key={item.part}
              type="button"
              onClick={() => onOpenModule(item.moduleId)}
              className="group flex flex-col items-start justify-between bg-white p-5 text-left transition-colors hover:bg-[#F9FAFB] cursor-pointer"
            >
              <div>
                <span className="text-xs font-medium text-[#6B7280]">{item.part}</span>
                <h3 className="mt-1 text-base font-semibold text-[#111827] group-hover:text-[#0F5132]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">{item.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0F5132]">
                Explore module
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 8 Clinic Models Comparison Table (Prompt 3) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#111827]">
              Selecting the Right Clinic Model
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Strongest budget fit for ₹{config.budgetLakhs} Lakhs:{' '}
              <strong className="font-medium text-[#0F5132]">{recommendedModel.name}</strong>. Click any row to recalculate your plan.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#E5E7EB] bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#4B5563]">
                <th className="px-4 py-3">Clinic Model</th>
                <th className="px-4 py-3 text-right">Investment Band</th>
                <th className="px-4 py-3 text-right">Ideal Area</th>
                <th className="px-4 py-3">Patient Demand</th>
                <th className="px-4 py-3">Profitability</th>
                <th className="px-4 py-3">Complexity</th>
                <th className="px-4 py-3">Scalability</th>
                <th className="px-4 py-3 text-right">Select</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {CLINIC_MODELS.map((m) => {
                const isSelected = m.id === config.modelId;
                const isRec = m.id === recommendedModel.id;
                return (
                  <tr
                    key={m.id}
                    onClick={() => onSelectModel(m.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#EDF5F0]/70' : 'hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <td className="px-4 py-3.5">
                      <div className="font-medium text-[#111827]">
                        {m.name}
                        {isRec && (
                          <span className="ml-2 text-xs font-medium text-[#0F5132]">
                            (Best budget fit)
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-xs text-[#6B7280]">{m.tagline}</div>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs text-[#111827] tabular-nums whitespace-nowrap">
                      ₹{m.minBudgetLakhs}L–₹{m.maxBudgetLakhs}L
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs text-[#374151] tabular-nums whitespace-nowrap">
                      {m.idealAreaSqFt.toLocaleString('en-IN')} sq ft
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#374151] whitespace-nowrap">{m.demandLevel}</td>
                    <td className="px-4 py-3.5 text-xs text-[#374151] whitespace-nowrap">{m.profitabilityPotential}</td>
                    <td className="px-4 py-3.5 text-xs text-[#374151] whitespace-nowrap">{m.operationalComplexity}</td>
                    <td className="px-4 py-3.5 text-xs text-[#374151] whitespace-nowrap">{m.scalability}</td>
                    <td className="px-4 py-3.5 text-right">
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132]">
                          <Check className="h-3.5 w-3.5" /> Active
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-[#4B5563]">Apply</span>
                      )}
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
}
