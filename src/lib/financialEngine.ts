import {
  CITIES,
  CLINIC_MODELS,
  type CityProfile,
  type ClinicConfig,
  type ClinicModelSpec,
} from '@/src/data/clinicData';

export interface CapExRow {
  category: string;
  lowINR: number;
  midINR: number;
  highINR: number;
  selectedINR: number;
  assumption: string;
  basis: 'Estimate' | 'Benchmark Formula';
}

export interface StaffingRow {
  role: string;
  count: number;
  qualification: string;
  shift: string;
  monthlyUnitINR: number;
  monthlyTotalINR: number;
  kpi: string;
  clinical: boolean;
}

export interface RevenueStream {
  stream: string;
  conservativeINR: number;
  baseINR: number;
  optimisticINR: number;
  attachmentAssumption: string;
  active: boolean;
}

export interface YearProjection {
  year: number;
  label: string;
  monthlyPatients: number;
  avgTicketINR: number;
  revenueAnnualINR: number;
  variableCostsAnnualINR: number;
  doctorCompAnnualINR: number;
  fixedOpExAnnualINR: number;
  grossProfitAnnualINR: number;
  grossMarginPct: number;
  ebitdaAnnualINR: number;
  ebitdaMarginPct: number;
  netCashFlowAnnualINR: number;
  cumulativeCashINR: number;
}

export interface SensitivityInputs {
  volumePct: number; // -30 to +40
  feePct: number; // -20 to +30
  opexPct: number; // -15 to +25
}

export interface FloorRoom {
  id: string;
  name: string;
  sqFt: number;
  pct: number;
  zone: 'Public' | 'Clinical' | 'Support' | 'Restricted';
  privacyNote: string;
  infectionNote: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export function getCity(config: ClinicConfig): CityProfile {
  return CITIES.find((c) => c.id === config.cityId) ?? CITIES[0];
}

export function getModel(config: ClinicConfig): ClinicModelSpec {
  return CLINIC_MODELS.find((m) => m.id === config.modelId) ?? CLINIC_MODELS[0];
}

export function getConsultationRooms(config: ClinicConfig): number {
  const model = getModel(config);
  const byArea = Math.floor((config.areaSqFt - (config.includePharmacy ? 130 : 0) - (config.includeLabCollection ? 110 : 0)) / 310);
  return Math.max(1, Math.min(6, Math.max(model.roomsDefault > byArea ? byArea : model.roomsDefault, byArea)));
}

export function getEffectiveConsultationFee(config: ClinicConfig): number {
  if (config.consultationFeeOverride && config.consultationFeeOverride >= 200) {
    return config.consultationFeeOverride;
  }
  const city = getCity(config);
  const model = getModel(config);
  const tierFactor = config.budgetLakhs >= 65 ? 1.12 : config.budgetLakhs <= 20 ? 0.9 : 1.0;
  return Math.round((city.gpFeeMid * model.feeMultiplier * tierFactor) / 50) * 50;
}

export function calculateCapEx(config: ClinicConfig): {
  rows: CapExRow[];
  totalLowINR: number;
  totalMidINR: number;
  totalHighINR: number;
  totalSelectedINR: number;
  budgetGapINR: number;
  monthlyRentMidINR: number;
} {
  const city = getCity(config);
  const model = getModel(config);
  const area = config.areaSqFt;
  const rooms = getConsultationRooms(config);
  const targetBudgetINR = config.budgetLakhs * 100000;

  const rentLow = city.rentPerSqFtLow * area;
  const rentMid = city.rentPerSqFtMid * area;
  const rentHigh = city.rentPerSqFtHigh * area;

  const depLow = rentLow * Math.min(city.depositMonths, 4);
  const depMid = rentMid * city.depositMonths;
  const depHigh = rentHigh * Math.max(city.depositMonths, 6);

  const interiorLow = area * 950;
  const interiorMid = area * 1650;
  const interiorHigh = area * 2600;

  const roomsLow = rooms * 110000;
  const roomsMid = rooms * 195000;
  const roomsHigh = rooms * 310000;

  const receptionLow = 120000;
  const receptionMid = 260000;
  const receptionHigh = 480000;

  const labAdd = config.includeLabCollection || model.id === 'diagnostic' ? (model.id === 'diagnostic' ? 420000 : 120000) : 0;
  const pharmAdd = config.includePharmacy || model.id === 'integrated_phc' ? 180000 : 0;

  const equipLow = (model.minBudgetLakhs * 100000) * 0.14 + labAdd * 0.6;
  const equipMid = (model.idealBudgetLakhs * 100000) * 0.16 + labAdd;
  const equipHigh = (model.idealBudgetLakhs * 100000) * 0.24 + labAdd * 1.4;

  const furnLow = area * 210 + pharmAdd * 0.5;
  const furnMid = area * 340 + pharmAdd * 0.85;
  const furnHigh = area * 520 + pharmAdd * 1.2;

  const itLow = 95000 + rooms * 25000;
  const itMid = 165000 + rooms * 40000;
  const itHigh = 280000 + rooms * 60000;

  const softwareLow = 28000;
  const softwareMid = 65000;
  const softwareHigh = 140000;

  const licLow = 65000 + (config.includePharmacy ? 28000 : 0) + (config.includeLabCollection ? 20000 : 0);
  const licMid = 115000 + (config.includePharmacy ? 45000 : 0) + (config.includeLabCollection ? 38000 : 0);
  const licHigh = 195000 + (config.includePharmacy ? 70000 : 0) + (config.includeLabCollection ? 75000 : 0);

  const mktLow = 95000;
  const mktMid = 195000;
  const mktHigh = 390000;

  const preContLow = depLow + interiorLow + roomsLow + receptionLow + equipLow + furnLow + itLow + softwareLow + licLow + mktLow;
  const preContMid = depMid + interiorMid + roomsMid + receptionMid + equipMid + furnMid + itMid + softwareMid + licMid + mktMid;
  const preContHigh = depHigh + interiorHigh + roomsHigh + receptionHigh + equipHigh + furnHigh + itHigh + softwareHigh + licHigh + mktHigh;

  const contLow = preContLow * 0.08;
  const contMid = preContMid * 0.1;
  const contHigh = preContHigh * 0.12;

  // Working capital (3 mo low, 5 mo mid, 6 mo high rough OpEx proxy)
  const wcLow = Math.max(250000, rentLow * 3 + rooms * 120000);
  const wcMid = Math.max(550000, rentMid * 4.5 + rooms * 210000);
  const wcHigh = Math.max(1050000, rentHigh * 6 + rooms * 310000);

  const baseRaw = [
    {
      category: 'Property Security Deposit (refundable)',
      lowINR: Math.round(depLow),
      midINR: Math.round(depMid),
      highINR: Math.round(depHigh),
      assumption: `${city.depositMonths} months deposit norm at ₹${city.rentPerSqFtMid}/sq ft mid rent`,
      basis: 'Benchmark Formula' as const,
    },
    {
      category: 'Civil Fit-out, Interiors & MEP',
      lowINR: Math.round(interiorLow),
      midINR: Math.round(interiorMid),
      highINR: Math.round(interiorHigh),
      assumption: '₹950 / ₹1,650 / ₹2,600 per sq ft incl. flooring, lighting, plumbing, HVAC',
      basis: 'Estimate' as const,
    },
    {
      category: `Consultation Chambers (${rooms} rooms)`,
      lowINR: Math.round(roomsLow),
      midINR: Math.round(roomsMid),
      highINR: Math.round(roomsHigh),
      assumption: 'Acoustic partitions, handwash basins, privacy curtains & storage',
      basis: 'Estimate' as const,
    },
    {
      category: 'Reception, Waiting Lounge & Signage',
      lowINR: Math.round(receptionLow),
      midINR: Math.round(receptionMid),
      highINR: Math.round(receptionHigh),
      assumption: 'Accessible ramp/counter, seating, token screen & NMC-compliant board',
      basis: 'Estimate' as const,
    },
    {
      category: 'Medical Equipment & Emergency Kit',
      lowINR: Math.round(equipLow),
      midINR: Math.round(equipMid),
      highINR: Math.round(equipHigh),
      assumption: 'Triage vitals, exam couches, ECG, autoclave, BMW bins, cold chain if applicable',
      basis: 'Estimate' as const,
    },
    {
      category: 'Clinical & Waiting Furniture',
      lowINR: Math.round(furnLow),
      midINR: Math.round(furnMid),
      highINR: Math.round(furnHigh),
      assumption: 'Wipeable patient seating, doctor desks, pharmacy shelving if active',
      basis: 'Estimate' as const,
    },
    {
      category: 'IT Hardware, Networking & Security',
      lowINR: Math.round(itLow),
      midINR: Math.round(itMid),
      highINR: Math.round(itHigh),
      assumption: 'Desktops/tablets, printers, CCTV, UPS inverter, isolated Wi-Fi VLAN',
      basis: 'Estimate' as const,
    },
    {
      category: 'EMR & Clinic Management Software (Yr 1)',
      lowINR: Math.round(softwareLow),
      midINR: Math.round(softwareMid),
      highINR: Math.round(softwareHigh),
      assumption: 'Onboarding, ABDM-ready e-Rx, billing, WhatsApp reminders & migration',
      basis: 'Estimate' as const,
    },
    {
      category: 'Licences, Legal & Registrations',
      lowINR: Math.round(licLow),
      midINR: Math.round(licMid),
      highINR: Math.round(licHigh),
      assumption: `${city.state} health act, BMW CBWTF tie-up, municipal, fire, indemnity`,
      basis: 'Estimate' as const,
    },
    {
      category: 'Pre-Launch & 90-Day Initial Marketing',
      lowINR: Math.round(mktLow),
      midINR: Math.round(mktMid),
      highINR: Math.round(mktHigh),
      assumption: 'Website, Google Business Profile, photography, community health talks',
      basis: 'Estimate' as const,
    },
    {
      category: 'Contingency Buffer (8–12%)',
      lowINR: Math.round(contLow),
      midINR: Math.round(contMid),
      highINR: Math.round(contHigh),
      assumption: 'Covers material escalation, landlord delays & statutory rework',
      basis: 'Benchmark Formula' as const,
    },
    {
      category: 'Initial Working Capital Reserve',
      lowINR: Math.round(wcLow),
      midINR: Math.round(wcMid),
      highINR: Math.round(wcHigh),
      assumption: 'Covers salaries, rent & consumables during early ramp-up months',
      basis: 'Benchmark Formula' as const,
    },
  ];

  const totalLowINR = baseRaw.reduce((s, r) => s + r.lowINR, 0);
  const totalMidINR = baseRaw.reduce((s, r) => s + r.midINR, 0);
  const totalHighINR = baseRaw.reduce((s, r) => s + r.highINR, 0);

  // Interpolate selectedINR toward user budget gently while keeping deposit/licences anchored
  const scaleFactor = Math.max(0.55, Math.min(2.2, targetBudgetINR / Math.max(1, totalMidINR)));
  const rows: CapExRow[] = baseRaw.map((r) => {
    const fixedAnchor = r.category.includes('Deposit') || r.category.includes('Licences');
    const selectedINR = fixedAnchor
      ? Math.round(r.midINR * (0.85 + 0.15 * scaleFactor))
      : Math.round(r.midINR * scaleFactor);
    return { ...r, selectedINR };
  });

  const totalSelectedINR = rows.reduce((s, r) => s + r.selectedINR, 0);

  return {
    rows,
    totalLowINR,
    totalMidINR,
    totalHighINR,
    totalSelectedINR,
    budgetGapINR: targetBudgetINR - totalSelectedINR,
    monthlyRentMidINR: Math.round(rentMid),
  };
}

export function calculateStaffing(config: ClinicConfig): {
  rows: StaffingRow[];
  totalHeadcount: number;
  fixedMonthlyPayrollINR: number;
} {
  const city = getCity(config);
  const rooms = getConsultationRooms(config);
  const cityFactor = city.tier === 'Tier 1 Metro' ? 1.18 : city.tier === 'Tier 1 Emerging' ? 1.0 : 0.78;

  const gpCount = rooms >= 4 ? 2 : 1;
  const nurses = rooms >= 4 ? 2 : rooms >= 2 ? 1 : 1;
  const receptionists = rooms >= 3 ? 2 : 1;
  const admin = rooms >= 3 ? 1 : 0;
  const labTech = config.includeLabCollection || config.modelId === 'diagnostic' ? 1 : 0;
  const pharmacist = config.includePharmacy || config.modelId === 'integrated_phc' ? 1 : 0;
  const housekeeping = rooms >= 3 ? 2 : 1;

  const rows: StaffingRow[] = [
    {
      role: 'General Physician (Fixed Retainer / Anchor)',
      count: gpCount,
      qualification: 'MBBS / MD Family or Internal Med (SMC/NMC Reg.)',
      shift: gpCount > 1 ? 'Split AM (8–2) & PM (4–9)' : '9 AM–1 PM & 5 PM–9 PM',
      monthlyUnitINR: Math.round(75000 * cityFactor),
      monthlyTotalINR: Math.round(75000 * cityFactor) * gpCount,
      kpi: 'Consultation punctuality, e-Rx completeness, repeat trust',
      clinical: true,
    },
    {
      role: 'Visiting Specialists (Revenue-share basis)',
      count: Math.max(1, rooms - (gpCount > 1 ? 1 : 0)),
      qualification: 'MD / MS / DNB Specialists (verified SMC/NMC)',
      shift: 'Scheduled 2–3 hr evening / weekend blocks',
      monthlyUnitINR: 0,
      monthlyTotalINR: 0,
      kpi: 'Modelled as variable payout (% of specialist fee) in P&L',
      clinical: true,
    },
    {
      role: 'Staff Nurse / Triage & Procedure Support',
      count: nurses,
      qualification: 'B.Sc Nursing / GNM (State Nursing Council Reg.)',
      shift: nurses > 1 ? 'Rotating 8-hr shifts' : 'Peak OPD shift (9–1, 5–9)',
      monthlyUnitINR: Math.round(24000 * cityFactor),
      monthlyTotalINR: Math.round(24000 * cityFactor) * nurses,
      kpi: 'Triage <4 min, cold-chain logs, zero infection incidents',
      clinical: true,
    },
    {
      role: 'Patient Care Coordinator / Receptionist',
      count: receptionists,
      qualification: 'Graduate, bilingual, EMR & empathetic communication',
      shift: receptionists > 1 ? 'AM + PM overlapping shifts' : 'Full split OPD shift',
      monthlyUnitINR: Math.round(20000 * cityFactor),
      monthlyTotalINR: Math.round(20000 * cityFactor) * receptionists,
      kpi: 'Answer <3 rings, accurate billing, wait-time updates',
      clinical: false,
    },
    ...(admin > 0
      ? [
          {
            role: 'Clinic Administrator / Centre Manager',
            count: admin,
            qualification: 'MHA / BBA Healthcare with 3+ yrs OPD ops',
            shift: 'General day shift + Saturday',
            monthlyUnitINR: Math.round(45000 * cityFactor),
            monthlyTotalINR: Math.round(45000 * cityFactor) * admin,
            kpi: 'SOP compliance, cash reconciliation, doctor utilisation',
            clinical: false,
          },
        ]
      : []),
    ...(labTech > 0
      ? [
          {
            role: 'Phlebotomist / Lab Technician',
            count: labTech,
            qualification: 'DMLT / B.Sc MLT (qualified phlebotomy)',
            shift: 'Morning fasting peak (7 AM–3 PM)',
            monthlyUnitINR: Math.round(22000 * cityFactor),
            monthlyTotalINR: Math.round(22000 * cityFactor) * labTech,
            kpi: 'First-stick success, zero sample mislabelling, TAT',
            clinical: true,
          },
        ]
      : []),
    ...(pharmacist > 0
      ? [
          {
            role: 'Registered Pharmacist',
            count: pharmacist,
            qualification: 'D.Pharm / B.Pharm (State Pharmacy Council Reg.)',
            shift: 'Full OPD coverage (relief arrang. required)',
            monthlyUnitINR: Math.round(26000 * cityFactor),
            monthlyTotalINR: Math.round(26000 * cityFactor) * pharmacist,
            kpi: 'Zero expiry loss, FEFO compliance, patient counselling',
            clinical: true,
          },
        ]
      : []),
    {
      role: 'Housekeeping & BMW Handling Support',
      count: housekeeping,
      qualification: 'Trained in colour-coded BMW & surface disinfection',
      shift: housekeeping > 1 ? 'AM + PM shifts' : 'Daily opening & closing',
      monthlyUnitINR: Math.round(14500 * cityFactor),
      monthlyTotalINR: Math.round(14500 * cityFactor) * housekeeping,
      kpi: 'Restroom hygiene checklist, hourly wipe-downs',
      clinical: false,
    },
  ];

  const totalHeadcount = rows.reduce((s, r) => s + r.count, 0);
  const fixedMonthlyPayrollINR = rows.reduce((s, r) => s + r.monthlyTotalINR, 0);
  return { rows, totalHeadcount, fixedMonthlyPayrollINR };
}

export function calculateRevenueScenarios(config: ClinicConfig): {
  streams: RevenueStream[];
  totals: { conservativeINR: number; baseINR: number; optimisticINR: number };
  monthlyPatientsBase: number;
  effectiveFeeINR: number;
  blendedRevenuePerPatientINR: number;
} {
  const model = getModel(config);
  const fee = getEffectiveConsultationFee(config);
  const days = config.operatingDaysPerMonth || 26;
  const rooms = getConsultationRooms(config);
  const capacityBoost = 1 + (rooms - model.roomsDefault) * 0.14;

  const pLow = Math.round(model.dailyPatientsLow * capacityBoost * days);
  const pBase = Math.round(model.dailyPatientsBase * capacityBoost * days);
  const pHigh = Math.round(model.dailyPatientsHigh * capacityBoost * days);

  // Realistic conversion rates — never assume every patient buys additional services!
  const followUpRatio = 0.28; // discounted follow-up visits
  const newVisitRatio = 0.72;
  const followUpFee = Math.round(fee * 0.55);

  const labActive = config.includeLabCollection || model.id === 'diagnostic' || model.id === 'preventive';
  const pharmActive = config.includePharmacy || model.id === 'integrated_phc';

  const make = (
    stream: string,
    fn: (patients: number) => number,
    attachmentAssumption: string,
    active = true
  ): RevenueStream => ({
    stream,
    conservativeINR: active ? Math.round(fn(pLow)) : 0,
    baseINR: active ? Math.round(fn(pBase)) : 0,
    optimisticINR: active ? Math.round(fn(pHigh)) : 0,
    attachmentAssumption,
    active,
  });

  const streams: RevenueStream[] = [
    make(
      'Primary & Specialist Consultations',
      (p) => p * newVisitRatio * fee,
      `72% of visits billed at ₹${fee} weighted average fee`
    ),
    make(
      'Follow-Up Consultations',
      (p) => p * followUpRatio * followUpFee,
      `28% of visits billed at ₹${followUpFee} follow-up fee`
    ),
    make(
      'Preventive Health Screenings',
      (p) => p * (model.id === 'preventive' ? 0.18 : 0.04) * 2800,
      model.id === 'preventive'
        ? '18% uptake on ₹2,800 average screening package'
        : 'Only 4% of OPD patients opt for ₹2,800 screening'
    ),
    make(
      'Chronic Disease Management Plans',
      (p) => p * (model.id === 'diabetes' ? 0.14 : 0.035) * 1800,
      model.id === 'diabetes'
        ? '14% enrolled in quarterly/monthly diabetes monitoring (~₹1,800 eq.)'
        : '3.5% recurring metabolic/BP monitoring enrolment'
    ),
    make(
      'Minor Procedures (ECG, Dressing, Nebulisation, Vaccines)',
      (p) => p * (model.id === 'women_child' || model.id === 'family' ? 0.12 : 0.09) * 650,
      '9–12% clinically indicated visits averaging ₹650'
    ),
    make(
      'Corporate Healthcare Programmes',
      (p) => p * 0.025 * 2200,
      'Small B2B wellness/camp tranche (~2.5% eq. patient volume)',
      true
    ),
    make(
      'Home Healthcare & Remote Follow-Ups',
      (p) => p * 0.03 * 1200,
      '3% elderly/home-visit or teleconsult add-on at ₹1,200 avg'
    ),
    make(
      'Licensed Diagnostic Services / Collection Margin',
      (p) => p * (model.id === 'diagnostic' ? 0.42 : 0.22) * (model.id === 'diagnostic' ? 950 : 380),
      model.id === 'diagnostic'
        ? '42% of footfall uses lab panel at ₹950 avg gross billing'
        : '22% patient uptake via licensed collection desk (₹380 avg margin/share)',
      labActive
    ),
    make(
      'In-House Licensed Pharmacy (Gross Margin)',
      (p) => p * 0.34 * 165,
      '34% prescription fill-rate at ₹165 avg net retail margin (~22% GM)',
      pharmActive
    ),
  ];

  const conservativeINR = streams.reduce((s, r) => s + r.conservativeINR, 0);
  const baseINR = streams.reduce((s, r) => s + r.baseINR, 0);
  const optimisticINR = streams.reduce((s, r) => s + r.optimisticINR, 0);

  return {
    streams,
    totals: { conservativeINR, baseINR, optimisticINR },
    monthlyPatientsBase: pBase,
    effectiveFeeINR: fee,
    blendedRevenuePerPatientINR: pBase > 0 ? Math.round(baseINR / pBase) : fee,
  };
}

export function calculateMonthlyOpEx(config: ClinicConfig): {
  items: { label: string; monthlyINR: number; type: 'Fixed' | 'Semi-Variable' }[];
  fixedTotalINR: number;
} {
  const capex = calculateCapEx(config);
  const staffing = calculateStaffing(config);
  const rent = capex.monthlyRentMidINR;
  const utilities = Math.round(config.areaSqFt * 14 + 6500);
  const bmwAndAMC = 8500 + (config.includeLabCollection ? 6000 : 0);
  const software = 6500 + (config.includePharmacy ? 2000 : 0);
  const marketing = Math.round(Math.max(18000, config.budgetLakhs * 650));
  const housekeepingSupplies = 9000 + getConsultationRooms(config) * 3500;
  const adminInsuranceLegal = 11500;

  const items: { label: string; monthlyINR: number; type: 'Fixed' | 'Semi-Variable' }[] = [
    { label: 'Premises Lease Rent (Est. mid market)', monthlyINR: rent, type: 'Fixed' },
    { label: 'Fixed Clinical & Support Payroll', monthlyINR: staffing.fixedMonthlyPayrollINR, type: 'Fixed' },
    { label: 'Electricity, Water, Internet & HVAC', monthlyINR: utilities, type: 'Semi-Variable' },
    { label: 'Ongoing Ethical Marketing & Local SEO', monthlyINR: marketing, type: 'Fixed' },
    { label: 'EMR, Billing, WhatsApp & Cloud Software', monthlyINR: software, type: 'Fixed' },
    { label: 'Biomedical Waste (CBWTF) & Equipment AMC', monthlyINR: bmwAndAMC, type: 'Fixed' },
    { label: 'Sanitation, Linen & Office Consumables', monthlyINR: housekeepingSupplies, type: 'Semi-Variable' },
    { label: 'Indemnity Insurance, CA & Misc Compliance', monthlyINR: adminInsuranceLegal, type: 'Fixed' },
  ];

  const fixedTotalINR = items.reduce((s, i) => s + i.monthlyINR, 0);
  return { items, fixedTotalINR };
}

export function calculateFiveYearModel(
  config: ClinicConfig,
  sensitivity: SensitivityInputs = { volumePct: 0, feePct: 0, opexPct: 0 }
): {
  years: YearProjection[];
  breakEvenPatientsPerMonth: number;
  breakEvenPatientsPerDay: number;
  variableCostPerPatientPct: number;
  paybackMonths: number | null;
  fiveYearROIPct: number;
  initialCapExINR: number;
  monthlyFixedINR: number;
} {
  const model = getModel(config);
  const capex = calculateCapEx(config);
  const rev = calculateRevenueScenarios(config);
  const opex = calculateMonthlyOpEx(config);

  const initialCapExINR = capex.totalSelectedINR;
  const monthlyFixedINR = Math.round(opex.fixedTotalINR * (1 + sensitivity.opexPct / 100));

  // Variable costs: consumables + lab reagents/partner payout + visiting specialist revenue share
  const doctorSharePct = model.doctorPayoutRatio * 0.58; // incremental visiting variable component
  const clinicalConsumablesPct = 0.08 + (config.includeLabCollection || model.id === 'diagnostic' ? 0.06 : 0);
  const variableCostPct = Math.min(0.55, doctorSharePct + clinicalConsumablesPct);

  const rampByYear = [0.68, 0.92, 1.12, 1.26, 1.38];
  const feeInflationByYear = [1.0, 1.05, 1.10, 1.16, 1.22];
  const opexInflationByYear = [1.0, 1.06, 1.12, 1.19, 1.26];

  const baseTicket = rev.blendedRevenuePerPatientINR * (1 + sensitivity.feePct / 100);
  const basePatients = rev.monthlyPatientsBase * (1 + sensitivity.volumePct / 100);

  let cumulativeCash = -initialCapExINR;
  let paybackMonths: number | null = null;
  const years: YearProjection[] = [];

  for (let i = 0; i < 5; i++) {
    const monthlyPatients = Math.round(basePatients * rampByYear[i]);
    const avgTicketINR = Math.round(baseTicket * feeInflationByYear[i]);
    const revenueAnnualINR = Math.round(monthlyPatients * avgTicketINR * 12);
    const variableCostsAnnualINR = Math.round(revenueAnnualINR * clinicalConsumablesPct);
    const doctorCompAnnualINR = Math.round(revenueAnnualINR * doctorSharePct);
    const fixedOpExAnnualINR = Math.round(monthlyFixedINR * opexInflationByYear[i] * 12);

    const grossProfitAnnualINR = revenueAnnualINR - variableCostsAnnualINR;
    const grossMarginPct = revenueAnnualINR > 0 ? (grossProfitAnnualINR / revenueAnnualINR) * 100 : 0;
    const ebitdaAnnualINR = revenueAnnualINR - variableCostsAnnualINR - doctorCompAnnualINR - fixedOpExAnnualINR;
    const ebitdaMarginPct = revenueAnnualINR > 0 ? (ebitdaAnnualINR / revenueAnnualINR) * 100 : 0;

    // Simple cashflow approximation (tax ~22% on positive EBITDA minus small annual maintenance capex)
    const maintCapex = i === 0 ? 0 : Math.round(initialCapExINR * 0.025);
    const tax = ebitdaAnnualINR > 0 ? Math.round(ebitdaAnnualINR * 0.22) : 0;
    const netCashFlowAnnualINR = ebitdaAnnualINR - tax - maintCapex;

    const prevCum = cumulativeCash;
    cumulativeCash += netCashFlowAnnualINR;

    if (paybackMonths === null && cumulativeCash >= 0 && netCashFlowAnnualINR > 0) {
      const fractionOfYear = Math.abs(prevCum) / netCashFlowAnnualINR;
      paybackMonths = Math.round((i + fractionOfYear) * 12);
    }

    years.push({
      year: i + 1,
      label: `Year ${i + 1}`,
      monthlyPatients,
      avgTicketINR,
      revenueAnnualINR,
      variableCostsAnnualINR,
      doctorCompAnnualINR,
      fixedOpExAnnualINR,
      grossProfitAnnualINR,
      grossMarginPct,
      ebitdaAnnualINR,
      ebitdaMarginPct,
      netCashFlowAnnualINR,
      cumulativeCashINR: cumulativeCash,
    });
  }

  const contributionPerPatient = Math.max(1, baseTicket * (1 - variableCostPct));
  const breakEvenPatientsPerMonth = Math.ceil(monthlyFixedINR / contributionPerPatient);
  const breakEvenPatientsPerDay = Number((breakEvenPatientsPerMonth / (config.operatingDaysPerMonth || 26)).toFixed(1));
  const fiveYearProfitTotal = years.reduce((s, y) => s + y.netCashFlowAnnualINR, 0);
  const fiveYearROIPct = initialCapExINR > 0 ? Math.round(((fiveYearProfitTotal - initialCapExINR) / initialCapExINR) * 100) : 0;

  return {
    years,
    breakEvenPatientsPerMonth,
    breakEvenPatientsPerDay,
    variableCostPerPatientPct: Math.round(variableCostPct * 100),
    paybackMonths,
    fiveYearROIPct,
    initialCapExINR,
    monthlyFixedINR,
  };
}

export function calculateFloorPlan(config: ClinicConfig): FloorRoom[] {
  const area = config.areaSqFt;
  const rooms = getConsultationRooms(config);
  const hasPharm = config.includePharmacy || config.modelId === 'integrated_phc';
  const hasLab = config.includeLabCollection || config.modelId === 'diagnostic';

  // Fixed proportional weights summing to 100%
  const rawWeights: { id: string; name: string; weight: number; zone: FloorRoom['zone']; privacy: string; ipc: string }[] = [
    { id: 'reception', name: 'Reception & Billing', weight: 10, zone: 'Public', privacy: 'Acoustic separation from consultation doors', ipc: 'Sneeze guard optional; sanitiser dispenser' },
    { id: 'waiting', name: 'Patient Waiting Lounge', weight: 20, zone: 'Public', privacy: 'Token display shows numbers only, no diagnoses', ipc: '1.2m seating clearance & cross-ventilation' },
    { id: 'consult', name: `Consultation Chambers (${rooms})`, weight: Math.min(34, 14 + rooms * 5), zone: 'Clinical', privacy: 'STC-40 acoustic partitions & solid-core doors', ipc: 'Handwash basin + elbow tap inside every room' },
    { id: 'exam', name: 'Exam & Minor Procedure Room', weight: 11, zone: 'Clinical', privacy: 'Curtained exam zone with chaperone access', ipc: 'Wipeable epoxy/vinyl floor, autoclave zone' },
    { id: 'nursing', name: 'Nursing Station & Triage', weight: 8, zone: 'Clinical', privacy: 'Semi-screened vitals desk away from main door', ipc: 'Crash trolley & clean/dirty utility split' },
    ...(hasLab ? [{ id: 'lab', name: 'Sample Collection / Lab', weight: 8, zone: 'Restricted' as const, privacy: 'Seated private draw chair, frosted glass', ipc: 'Non-porous counter, sharp needle destroyer' }] : []),
    ...(hasPharm ? [{ id: 'pharmacy', name: 'Licensed Pharmacy', weight: 9, zone: 'Public' as const, privacy: 'Dedicated dispensing window; counsel slot', ipc: '24x7 HVAC temp log + vaccine fridge' }] : []),
    { id: 'toilets', name: 'Accessible & Staff Toilets', weight: 7, zone: 'Support', privacy: 'Separated lobby vestibule entry', ipc: 'Grab bars, exhaust fan, hands-free tap' },
    { id: 'storage', name: 'Clean Linen & Supply Store', weight: 4, zone: 'Support', privacy: 'Locked staff-only access', ipc: 'Elevated racks 15 cm above floor' },
    { id: 'bmw', name: 'BMW Waste Segregation Area', weight: 3, zone: 'Restricted', privacy: 'Rear service corridor / out of patient view', ipc: '4 colour-coded lidded bins, washable tile floor' },
  ];

  const sumW = rawWeights.reduce((s, r) => s + r.weight, 0);
  const items = rawWeights.map((r) => {
    const pct = Math.round((r.weight / sumW) * 100);
    return { ...r, sqFt: Math.round((r.weight / sumW) * area), pct };
  });

  // Ensure sqFt sum matches exact total area
  const diff = area - items.reduce((s, r) => s + r.sqFt, 0);
  if (items.length > 1) items[1].sqFt += diff;

  // Map clean conceptual grid coordinates on a 1000 x 620 blueprint canvas
  const layoutMap: Record<string, { x: number; y: number; w: number; h: number }> = {
    waiting: { x: 40, y: 40, w: 340, h: 240 },
    reception: { x: 40, y: 300, w: 210, h: 150 },
    pharmacy: { x: 40, y: 470, w: 210, h: 110 },
    nursing: { x: 270, y: 300, w: 180, h: 150 },
    lab: { x: 270, y: 470, w: 180, h: 110 },
    consult: { x: 400, y: 40, w: 360, h: 240 },
    exam: { x: 470, y: 300, w: 290, h: 150 },
    toilets: { x: 780, y: 40, w: 180, h: 190 },
    storage: { x: 780, y: 250, w: 180, h: 160 },
    bmw: { x: 780, y: 430, w: 180, h: 150 },
  };

  // Stretch reception & nursing subtly if pharmacy/lab hidden
  return items.map((r) => {
    const box = layoutMap[r.id] ?? { x: 470, y: 470, w: 290, h: 110 };
    if (r.id === 'reception' && !hasPharm) {
      return { ...r, x: 40, y: 300, w: 210, h: 280, privacyNote: r.privacy, infectionNote: r.ipc };
    }
    if (r.id === 'nursing' && !hasLab) {
      return { ...r, x: 270, y: 300, w: 180, h: 280, privacyNote: r.privacy, infectionNote: r.ipc };
    }
    return { ...r, ...box, privacyNote: r.privacy, infectionNote: r.ipc };
  });
}

export function formatINR(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = abs.toLocaleString('en-IN');
  return `${amount < 0 ? '-' : ''}₹${formatted}`;
}

export function formatCompactINR(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  if (abs >= 10000000) {
    return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
  }
  if (abs >= 100000) {
    return `${sign}₹${(abs / 100000).toFixed(1)} L`;
  }
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
}
