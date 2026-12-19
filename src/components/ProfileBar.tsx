import { BookmarkPlus, ChevronDown, ChevronUp, RotateCcw, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  CITIES,
  CLINIC_MODELS,
  type ClinicConfig,
  type ClinicModelId,
  type OwnershipModel,
  type TargetPopulation,
} from '@/src/data/clinicData';
import { getCity, getConsultationRooms, getEffectiveConsultationFee, getModel } from '@/src/lib/financialEngine';

export interface SavedScenario {
  id: string;
  label: string;
  savedAt: string;
  config: ClinicConfig;
}

interface ProfileBarProps {
  config: ClinicConfig;
  onChange: (next: ClinicConfig) => void;
  onReset: () => void;
  scenarios: SavedScenario[];
  onSaveScenario: (label: string) => void;
  onLoadScenario: (scenario: SavedScenario) => void;
  onDeleteScenario: (id: string) => void;
}

const OWNERSHIP_OPTIONS: OwnershipModel[] = ['Doctor-owned', 'Investor-owned', 'Partnership'];
const POPULATION_OPTIONS: TargetPopulation[] = [
  'Urban Middle Class Families',
  'Affluent Residential & Expat',
  'IT & Corporate Corridor',
  'Senior & Chronic Care Catchment',
  'Tier-2 / Semi-Urban Growth Hub',
];

export default function ProfileBar({
  config,
  onChange,
  onReset,
  scenarios,
  onSaveScenario,
  onLoadScenario,
  onDeleteScenario,
}: ProfileBarProps) {
  const [expanded, setExpanded] = useState(false);
  const [saveName, setSaveName] = useState('');

  const city = getCity(config);
  const model = getModel(config);
  const rooms = getConsultationRooms(config);
  const effFee = getEffectiveConsultationFee(config);

  const handleSave = () => {
    const label = saveName.trim() || `${city.city} · ${model.shortName} (₹${config.budgetLakhs}L)`;
    onSaveScenario(label);
    setSaveName('');
  };

  return (
    <section
      aria-label="Clinic configuration brief"
      className="border-b border-[#E5E7EB] bg-white no-print"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-3.5 lg:px-8">
        {/* Compact single-row summary & quick selectors */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <label className="flex items-center gap-2 text-[#4B5563]">
              <span className="text-xs font-medium text-[#6B7280]">Location</span>
              <select
                value={config.cityId}
                onChange={(e) => onChange({ ...config, cityId: e.target.value, consultationFeeOverride: null })}
                className="rounded-md border border-[#D1D5DB] bg-[#F9FAFB] px-2.5 py-1.5 text-sm font-medium text-[#111827] focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
              >
                {CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.city}, {c.state}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-[#4B5563]">
              <span className="text-xs font-medium text-[#6B7280]">Model</span>
              <select
                value={config.modelId}
                onChange={(e) => {
                  const nextModel = CLINIC_MODELS.find((m) => m.id === e.target.value);
                  onChange({
                    ...config,
                    modelId: e.target.value as ClinicModelId,
                    budgetLakhs: nextModel ? Math.max(config.budgetLakhs, nextModel.minBudgetLakhs) : config.budgetLakhs,
                    areaSqFt: nextModel ? Math.max(config.areaSqFt, nextModel.minAreaSqFt) : config.areaSqFt,
                    consultationFeeOverride: null,
                  });
                }}
                className="rounded-md border border-[#D1D5DB] bg-[#F9FAFB] px-2.5 py-1.5 text-sm font-medium text-[#111827] focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
              >
                {CLINIC_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="hidden xl:flex items-center gap-2 text-xs text-[#6B7280] tabular-nums">
              <span>₹{config.budgetLakhs} L budget</span>
              <span aria-hidden="true">·</span>
              <span>{config.areaSqFt.toLocaleString('en-IN')} sq ft</span>
              <span aria-hidden="true">·</span>
              <span>{rooms} chambers</span>
              <span aria-hidden="true">·</span>
              <span>₹{effFee} avg fee</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] hover:bg-[#F3F4F6] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              {expanded ? 'Hide Parameters' : 'Adjust Brief'}
              {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Expandable parameter grid */}
        {expanded && (
          <div className="mt-4 border-t border-[#E5E7EB] pt-5 pb-2">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4B5563]">
                  Clinic Working Name
                </label>
                <input
                  type="text"
                  value={config.clinicName}
                  onChange={(e) => onChange({ ...config, clinicName: e.target.value })}
                  placeholder="e.g. PranaWell Clinic"
                  className="w-full rounded-md border border-[#D1D5DB] px-3 py-2 text-sm text-[#111827] focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label className="font-medium text-[#4B5563]">Investment Budget</label>
                  <span className="font-mono font-medium text-[#0F5132] tabular-nums">
                    ₹{config.budgetLakhs} Lakhs
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={180}
                  step={2}
                  value={config.budgetLakhs}
                  onChange={(e) => onChange({ ...config, budgetLakhs: Number(e.target.value) })}
                  className="w-full cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#6B7280] font-mono">
                  <span>₹10L</span>
                  <span>₹95L</span>
                  <span>₹180L</span>
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label className="font-medium text-[#4B5563]">Clinic Area</label>
                  <span className="font-mono font-medium text-[#0F5132] tabular-nums">
                    {config.areaSqFt.toLocaleString('en-IN')} sq ft
                  </span>
                </div>
                <input
                  type="range"
                  min={450}
                  max={3600}
                  step={50}
                  value={config.areaSqFt}
                  onChange={(e) => onChange({ ...config, areaSqFt: Number(e.target.value) })}
                  className="w-full cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#6B7280] font-mono">
                  <span>450 sq ft</span>
                  <span>2,000</span>
                  <span>3,600 sq ft</span>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4B5563]">
                  Ownership Structure
                </label>
                <select
                  value={config.ownership}
                  onChange={(e) => onChange({ ...config, ownership: e.target.value as OwnershipModel })}
                  className="w-full rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                >
                  {OWNERSHIP_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4B5563]">
                  Target Patient Segment
                </label>
                <select
                  value={config.targetPopulation}
                  onChange={(e) =>
                    onChange({ ...config, targetPopulation: e.target.value as TargetPopulation })
                  }
                  className="w-full rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                >
                  {POPULATION_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4B5563]">
                  Consultation Fee Override (₹)
                </label>
                <input
                  type="number"
                  min={200}
                  max={3000}
                  step={50}
                  value={config.consultationFeeOverride ?? ''}
                  placeholder={`Auto: ₹${effFee}`}
                  onChange={(e) => {
                    const val = e.target.value;
                    onChange({
                      ...config,
                      consultationFeeOverride: val === '' ? null : Number(val),
                    });
                  }}
                  className="w-full rounded-md border border-[#D1D5DB] px-3 py-2 text-sm font-mono text-[#111827] focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                />
              </div>

              <div className="flex flex-col justify-center gap-2">
                <label className="flex items-center gap-2 text-sm text-[#374151] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.includePharmacy}
                    onChange={(e) => onChange({ ...config, includePharmacy: e.target.checked })}
                    className="h-4 w-4 rounded border-[#D1D5DB] accent-[#0F5132]"
                  />
                  Include Licensed Pharmacy
                </label>
                <label className="flex items-center gap-2 text-sm text-[#374151] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.includeLabCollection}
                    onChange={(e) => onChange({ ...config, includeLabCollection: e.target.checked })}
                    className="h-4 w-4 rounded border-[#D1D5DB] accent-[#0F5132]"
                  />
                  Include Sample Collection / Lab
                </label>
              </div>

              <div className="flex flex-col justify-end gap-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={saveName}
                    onChange={(e) => setSaveName(e.target.value)}
                    placeholder="Scenario name..."
                    className="min-w-0 flex-1 rounded-md border border-[#D1D5DB] px-2.5 py-1.5 text-xs focus:border-[#0F5132] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-1 rounded-md bg-[#0F5132] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0B3D26] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookmarkPlus className="h-3.5 w-3.5" />
                    Save
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] px-3 py-1.5 text-xs font-medium text-[#4B5563] hover:bg-[#F3F4F6] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Defaults
                </button>
              </div>
            </div>

            {scenarios.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F3F4F6] pt-3">
                <span className="text-xs font-medium text-[#6B7280] mr-1">Saved Scenarios:</span>
                {scenarios.map((sc) => (
                  <div
                    key={sc.id}
                    className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-[#F9FAFB] text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => onLoadScenario(sc)}
                      className="px-2.5 py-1 font-medium text-[#111827] hover:text-[#0F5132] cursor-pointer"
                    >
                      {sc.label}
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${sc.label}`}
                      onClick={() => onDeleteScenario(sc.id)}
                      className="border-l border-[#E5E7EB] px-1.5 py-1 text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
