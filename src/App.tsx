import { useEffect, useState } from 'react';
import FinancialsView from './components/FinancialsView';
import FloorPlanView from './components/FloorPlanView';
import Header, { type NavTab } from './components/Header';
import MasterReportView from './components/MasterReportView';
import ModulesView from './components/ModulesView';
import OverviewView from './components/OverviewView';
import ProfileBar, { type SavedScenario } from './components/ProfileBar';
import { CLINIC_MODELS, type ClinicConfig, type ClinicModelId } from './data/clinicData';

const STORAGE_CONFIG = 'clinicplan_india_config_v1';
const STORAGE_SCENARIOS = 'clinicplan_india_scenarios_v1';
const STORAGE_CHECKS = 'clinicplan_india_checks_v1';

const DEFAULT_CONFIG: ClinicConfig = {
  clinicName: 'PranaWell Clinic',
  cityId: 'pune',
  modelId: 'polyclinic',
  budgetLakhs: 56,
  areaSqFt: 1650,
  ownership: 'Partnership',
  targetPopulation: 'Urban Middle Class Families',
  includePharmacy: true,
  includeLabCollection: true,
  operatingDaysPerMonth: 26,
  consultationFeeOverride: null,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [selectedModuleId, setSelectedModuleId] = useState<number>(1);
  const [config, setConfig] = useState<ClinicConfig>(() => readStorage(STORAGE_CONFIG, DEFAULT_CONFIG));
  const [scenarios, setScenarios] = useState<SavedScenario[]>(() => readStorage(STORAGE_SCENARIOS, []));
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() =>
    readStorage(STORAGE_CHECKS, {})
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CONFIG, JSON.stringify(config));
    } catch {
      // ignore storage quota issues
    }
  }, [config]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SCENARIOS, JSON.stringify(scenarios));
    } catch {
      // ignore
    }
  }, [scenarios]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CHECKS, JSON.stringify(checkedItems));
    } catch {
      // ignore
    }
  }, [checkedItems]);

  const handleSelectModel = (modelId: ClinicModelId) => {
    const spec = CLINIC_MODELS.find((m) => m.id === modelId);
    setConfig((prev) => ({
      ...prev,
      modelId,
      budgetLakhs: spec ? spec.idealBudgetLakhs : prev.budgetLakhs,
      areaSqFt: spec ? spec.idealAreaSqFt : prev.areaSqFt,
      consultationFeeOverride: null,
    }));
  };

  const handleSaveScenario = (label: string) => {
    const item: SavedScenario = {
      id: `${Date.now()}`,
      label,
      savedAt: new Date().toLocaleDateString('en-IN'),
      config: { ...config },
    };
    setScenarios((prev) => [item, ...prev].slice(0, 8));
  };

  const handleToggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleOpenModule = (id: number) => {
    setSelectedModuleId(id);
    setActiveTab('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    if (activeTab !== 'report') {
      setActiveTab('report');
      setTimeout(() => window.print(), 180);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111827] flex flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPrint={handlePrint}
      />

      <ProfileBar
        config={config}
        onChange={setConfig}
        onReset={() => setConfig(DEFAULT_CONFIG)}
        scenarios={scenarios}
        onSaveScenario={handleSaveScenario}
        onLoadScenario={(s) => setConfig(s.config)}
        onDeleteScenario={(id) => setScenarios((prev) => prev.filter((s) => s.id !== id))}
      />

      <main className="mx-auto w-full max-w-[1360px] flex-1 px-5 pt-8 lg:px-8">
        {activeTab === 'overview' && (
          <OverviewView
            config={config}
            onSelectModel={handleSelectModel}
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenModule={handleOpenModule}
          />
        )}

        {activeTab === 'financials' && <FinancialsView config={config} />}

        {activeTab === 'floorplan' && (
          <FloorPlanView
            config={config}
            onToggleService={(field) =>
              setConfig((prev) => ({ ...prev, [field]: !prev[field] }))
            }
          />
        )}

        {activeTab === 'modules' && (
          <ModulesView
            config={config}
            selectedModuleId={selectedModuleId}
            onSelectModule={setSelectedModuleId}
            checkedItems={checkedItems}
            onToggleCheck={handleToggleCheck}
          />
        )}

        {activeTab === 'report' && (
          <MasterReportView config={config} onPrint={handlePrint} />
        )}
      </main>

      <footer className="app-footer border-t border-[#E5E7EB] bg-white no-print">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 py-5 text-xs text-[#6B7280] lg:px-8">
          <p>ClinicPlan India · Outpatient Business Feasibility & Planning Studio</p>
          <p>Saved locally in your browser · Verify statutory & financial estimates with qualified advisors.</p>
        </div>
      </footer>
    </div>
  );
}
