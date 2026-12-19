export type ClinicModelId =
  | 'gp'
  | 'family'
  | 'polyclinic'
  | 'preventive'
  | 'diabetes'
  | 'diagnostic'
  | 'women_child'
  | 'integrated_phc';

export type OwnershipModel = 'Doctor-owned' | 'Investor-owned' | 'Partnership';

export type TargetPopulation =
  | 'Urban Middle Class Families'
  | 'Affluent Residential & Expat'
  | 'IT & Corporate Corridor'
  | 'Senior & Chronic Care Catchment'
  | 'Tier-2 / Semi-Urban Growth Hub';

export interface ClinicConfig {
  clinicName: string;
  cityId: string;
  modelId: ClinicModelId;
  budgetLakhs: number;
  areaSqFt: number;
  ownership: OwnershipModel;
  targetPopulation: TargetPopulation;
  includePharmacy: boolean;
  includeLabCollection: boolean;
  operatingDaysPerMonth: number;
  consultationFeeOverride: number | null;
}

export interface CityProfile {
  id: string;
  city: string;
  state: string;
  tier: 'Tier 1 Metro' | 'Tier 1 Emerging' | 'Tier 2 Growth';
  rentPerSqFtLow: number;
  rentPerSqFtMid: number;
  rentPerSqFtHigh: number;
  gpFeeLow: number;
  gpFeeMid: number;
  gpFeeHigh: number;
  specialistFeeMid: number;
  depositMonths: number;
  ceaStatus: 'Adopted Central CEA' | 'Separate State Act' | 'State-Specific Registration';
  registrationAct: string;
  registrationAuthority: string;
  bmwAuthority: string;
  municipalAuthority: string;
  fireAuthority: string;
  marketNote: string;
  populationProfile: string;
  underservedSpecialities: string[];
  differentiationOpportunity: string;
  growthOutlook: string;
  sourceVerificationNote: string;
}

export interface ClinicModelSpec {
  id: ClinicModelId;
  name: string;
  shortName: string;
  tagline: string;
  minBudgetLakhs: number;
  idealBudgetLakhs: number;
  maxBudgetLakhs: number;
  minAreaSqFt: number;
  idealAreaSqFt: number;
  roomsDefault: number;
  feeMultiplier: number;
  dailyPatientsLow: number;
  dailyPatientsBase: number;
  dailyPatientsHigh: number;
  demandLevel: 'Very High' | 'High' | 'Moderate-High' | 'Targeted';
  profitabilityPotential: 'Moderate' | 'Good' | 'High' | 'Very High';
  operationalComplexity: 'Low' | 'Moderate' | 'High';
  clinicalSafetyFocus: string;
  scalability: 'High' | 'Very High' | 'Moderate';
  coreSpecialities: string[];
  expansionSpecialities: string[];
  bestFor: string;
  riskSummary: string;
  doctorPayoutRatio: number; // % of consultation revenue
  targetMarginPct: number;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: 'Essential before opening' | 'Recommended within six months' | 'Optional expansion';
  models: ClinicModelId[] | 'all';
  costINR: number;
  maintenanceAnnualINR: number;
  warranty: string;
  replacementYears: number;
  priorityBasis: string;
  supplierCriteria: string;
}

export interface RegulatoryItem {
  id: string;
  requirement: string;
  mandatory: 'Mandatory' | 'Service-Conditional' | 'Recommended';
  condition?: 'pharmacy' | 'lab' | 'always';
  authorityType: 'state_health' | 'bmw' | 'municipal' | 'fire' | 'medical_council' | 'pharmacy' | 'lab' | 'digital' | 'insurance';
  documents: string[];
  legalNote: string;
  officialReference: string;
  typicalTimeline: string;
}

export interface ModuleDefinition {
  id: number;
  slug: string;
  group: 'Strategy' | 'Infrastructure & Ops' | 'Finance & Compliance' | 'Growth & Scale';
  title: string;
  shortTitle: string;
  role: string;
  summary: string;
  keyDeliverables: string[];
  verifiedVsEstimate: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_modern_clinic_1797655863505.jpg';
export const CONSULTATION_IMAGE = '/src/assets/images/clinic_consultation_room_1797655863271.jpg';
export const EXTERIOR_IMAGE = '/src/assets/images/clinic_exterior_entrance_1797655864308.jpg';

export const CITIES: CityProfile[] = [
  {
    id: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    tier: 'Tier 1 Emerging',
    rentPerSqFtLow: 70,
    rentPerSqFtMid: 110,
    rentPerSqFtHigh: 165,
    gpFeeLow: 400,
    gpFeeMid: 600,
    gpFeeHigh: 900,
    specialistFeeMid: 950,
    depositMonths: 6,
    ceaStatus: 'Separate State Act',
    registrationAct: 'Maharashtra (Bombay) Nursing Homes Registration Act (amended) — Maharashtra is separate from states adopting the central Clinical Establishments Act, 2010',
    registrationAuthority: 'Pune Municipal Corporation (PMC) Health Department / Medical Officer of Health',
    bmwAuthority: 'Maharashtra Pollution Control Board (MPCB) — BMW Rules 2016 registration & authorisation + authorised CBWTF tie-up',
    municipalAuthority: 'PMC Gumasta / Shop & Establishment intimation, signage & property tax trade clearance',
    fireAuthority: 'PMC Fire Brigade NOC (based on floor height, built-up area & occupancy)',
    marketNote: 'Fast-expanding IT corridors (Hinjewadi, Baner, Kharadi, Wakad) alongside mature residential wards (Kothrud, Prabhat Road) support recurring family and lifestyle care.',
    populationProfile: 'Dual-income young families, migrant IT workforce, retirees in legacy suburbs; strong digital booking adoption.',
    underservedSpecialities: ['Diabetology & Metabolic Care', 'Geriatric & Preventive Care', 'Developmental Paediatrics', 'Women’s Endocrine Health'],
    differentiationOpportunity: 'Punctual appointment slots, transparent fee boards, ABDM-linked records, and evening/weekend specialist clinics for working professionals.',
    growthOutlook: 'Strong urban residential absorption and rising private insurance OPD riders over 2026–2031 (Estimate).',
    sourceVerificationNote: 'Statutory framework references MPCB & Maharashtra state rules (Verified Framework); rent and OPD fee bands reflect market estimates requiring local broker validation.',
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    tier: 'Tier 1 Metro',
    rentPerSqFtLow: 160,
    rentPerSqFtMid: 260,
    rentPerSqFtHigh: 420,
    gpFeeLow: 600,
    gpFeeMid: 900,
    gpFeeHigh: 1500,
    specialistFeeMid: 1500,
    depositMonths: 6,
    ceaStatus: 'Separate State Act',
    registrationAct: 'Maharashtra (Bombay) Nursing Homes Registration Act — separate from the central Clinical Establishments Act',
    registrationAuthority: 'BMC (Brihanmumbai Municipal Corporation) Ward Medical Officer of Health',
    bmwAuthority: 'Maharashtra Pollution Control Board (MPCB) — BMW registration, authorisation & authorised CBWTF agreement',
    municipalAuthority: 'BMC Shops & Establishments (Gumasta), society NOC & trade compliance',
    fireAuthority: 'Mumbai Fire Brigade compliance / NOC where applicable to building class',
    marketNote: 'Extremely high real-estate cost makes compact, high-throughput, specialist-led or extended-hours clinics vastly more viable than large idle footprints.',
    populationProfile: 'Dense high-rise neighbourhoods, ageing apartment societies, corporate executives, strong willingness to pay for zero-wait access.',
    underservedSpecialities: ['Geriatric Home-Integrated Care', 'Sleep & Lifestyle Medicine', 'Dermatology & Preventive Aesthetics', 'Evening Polyclinic Access'],
    differentiationOpportunity: 'Space-engineered acoustic privacy, strict 15-minute consultation guarantees, and senior-friendly ground-floor accessibility.',
    growthOutlook: 'Steady premium outpatient demand; real-estate discipline is the primary determinant of ROI (Estimate).',
    sourceVerificationNote: 'MPCB & Maharashtra state framework verified against official portals; micro-market rentals and consultation fees are planning estimates.',
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    tier: 'Tier 1 Metro',
    rentPerSqFtLow: 90,
    rentPerSqFtMid: 145,
    rentPerSqFtHigh: 230,
    gpFeeLow: 500,
    gpFeeMid: 700,
    gpFeeHigh: 1100,
    specialistFeeMid: 1100,
    depositMonths: 10,
    ceaStatus: 'Separate State Act',
    registrationAct: 'Karnataka Private Medical Establishments (KPME) Act',
    registrationAuthority: 'District Registration Authority / BBMP Health Officer under KPME',
    bmwAuthority: 'Karnataka State Pollution Control Board (KSPCB) — BMW authorisation & CBWTF tie-up',
    municipalAuthority: 'BBMP Trade Licence & Commercial Occupancy Verification',
    fireAuthority: 'Karnataka State Fire & Emergency Services NOC (as applicable)',
    marketNote: 'High security deposits (typically 8–10 months) inflate initial CapEx; digital-first patients reward seamless WhatsApp reminders and teleconsult follow-ups.',
    populationProfile: 'High concentration of salaried tech professionals, young parents, and health-conscious preventive care buyers.',
    underservedSpecialities: ['Musculoskeletal & Physiotherapy', 'Preventive Cardiology', 'Mental Wellness Integration', 'Paediatric Urgent OPD'],
    differentiationOpportunity: 'Integrated chronic care plans, seamless digital prescription history, and corporate employer wellness tie-ups.',
    growthOutlook: 'High OPD digitisation and employer-sponsored preventive health packages expanding rapidly (Estimate).',
    sourceVerificationNote: 'KPME & KSPCB frameworks verified; 10-month deposit norm and rent bands are illustrative market estimates.',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    tier: 'Tier 1 Emerging',
    rentPerSqFtLow: 65,
    rentPerSqFtMid: 100,
    rentPerSqFtHigh: 160,
    gpFeeLow: 400,
    gpFeeMid: 600,
    gpFeeHigh: 850,
    specialistFeeMid: 900,
    depositMonths: 6,
    ceaStatus: 'Separate State Act',
    registrationAct: 'Telangana Clinical Establishments (Registration and Regulation) Act',
    registrationAuthority: 'District Registering Authority / GHMC Health Wing',
    bmwAuthority: 'Telangana State Pollution Control Board (TSPCB) — BMW authorisation',
    municipalAuthority: 'GHMC Trade Licence & signage registration',
    fireAuthority: 'Telangana State Disaster Response & Fire Services NOC (size-dependent)',
    marketNote: 'Balanced rental economics in West Hyderabad (Gachibowli, Kondapur, Kokapet) and established pockets (Banjara Hills, Secunderabad).',
    populationProfile: 'Large pharmaceutical, IT, and returning diaspora households valuing structured multispeciality access without tertiary-hospital crowding.',
    underservedSpecialities: ['Diabetology & Obesity Medicine', 'Women’s Health & Fertility Screening', 'Orthopaedics & Rehab'],
    differentiationOpportunity: 'Clean hospital-grade hygiene inside accessible neighbourhood footprints with predictable transparent billing.',
    growthOutlook: 'One of India’s strongest clinic payback profiles due to favourable rent-to-fee ratios (Estimate).',
    sourceVerificationNote: 'State regulatory authorities noted as framework guidance; verify ward-level circulars locally.',
  },
  {
    id: 'delhi_ncr',
    city: 'Gurugram / Delhi NCR',
    state: 'Haryana / Delhi',
    tier: 'Tier 1 Metro',
    rentPerSqFtLow: 95,
    rentPerSqFtMid: 160,
    rentPerSqFtHigh: 260,
    gpFeeLow: 500,
    gpFeeMid: 800,
    gpFeeHigh: 1300,
    specialistFeeMid: 1200,
    depositMonths: 3,
    ceaStatus: 'State-Specific Registration',
    registrationAct: 'Delhi Nursing Homes Registration Act / Haryana Clinical Establishments Act (verify exact NCR municipal jurisdiction)',
    registrationAuthority: 'Chief Medical Officer / Directorate General of Health Services (DGHS) / Civil Surgeon Office',
    bmwAuthority: 'DPCC (Delhi) or HSPCB (Haryana) — BMW Rules 2016 authorisation',
    municipalAuthority: 'MCD / GMDA / MCG trade & commercial land-use confirmation',
    fireAuthority: 'Delhi Fire Services / Haryana Fire Department NOC',
    marketNote: 'Lower deposits (typically 3 months) ease startup liquidity, though competition from hospital-owned outpatient centres is intense.',
    populationProfile: 'High-income nuclear families, gated society catchments, heavy corporate insurance coverage.',
    underservedSpecialities: ['Respiratory & Allergy Care', 'Preventive Cardiology', 'Paediatric & Adolescent Clinics'],
    differentiationOpportunity: 'Community-embedded neighbourhood trust, cleaner air-filtered waiting rooms, and transparent non-commission diagnostics.',
    growthOutlook: 'Strong demand for air-quality-resilient respiratory and preventive health services (Estimate).',
    sourceVerificationNote: 'NCR spans three states (Delhi, Haryana, UP) — exact Act depends on plot jurisdiction. Always confirm with local counsel.',
  },
  {
    id: 'ahmedabad',
    city: 'Ahmedabad',
    state: 'Gujarat',
    tier: 'Tier 1 Emerging',
    rentPerSqFtLow: 55,
    rentPerSqFtMid: 85,
    rentPerSqFtHigh: 135,
    gpFeeLow: 350,
    gpFeeMid: 500,
    gpFeeHigh: 750,
    specialistFeeMid: 800,
    depositMonths: 3,
    ceaStatus: 'State-Specific Registration',
    registrationAct: 'Gujarat Clinical Establishments (Registration and Regulation) Act, 2021',
    registrationAuthority: 'District Registering Authority / AMC Health Department',
    bmwAuthority: 'Gujarat Pollution Control Board (GPCB) — BMW authorisation',
    municipalAuthority: 'AMC Shop & Establishment registration & commercial use verification',
    fireAuthority: 'AMC Fire & Emergency Services NOC (area-threshold based)',
    marketNote: 'Low rental overhead and strong entrepreneurial business community create disciplined unit economics and fast break-even.',
    populationProfile: 'Value-conscious multi-generational families, strong loyalty to trusted family doctors, rising diabetes prevalence.',
    underservedSpecialities: ['Metabolic & Cardiac Prevention', 'Orthopaedic & Physiotherapy', 'Senior Family Medicine'],
    differentiationOpportunity: 'Longitudinal family health records, Gujarati/Hindi/English staff fluency, and honest preventive screening bundles.',
    growthOutlook: 'Steady expansion along SG Highway, Prahladnagar, and South Bopal corridors (Estimate).',
    sourceVerificationNote: 'Framework verified against Gujarat Act nomenclature; rental and fee ranges are planning estimates.',
  },
  {
    id: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    tier: 'Tier 1 Metro',
    rentPerSqFtLow: 70,
    rentPerSqFtMid: 115,
    rentPerSqFtHigh: 175,
    gpFeeLow: 400,
    gpFeeMid: 600,
    gpFeeHigh: 900,
    specialistFeeMid: 950,
    depositMonths: 6,
    ceaStatus: 'Separate State Act',
    registrationAct: 'Tamil Nadu Clinical Establishments (Regulation) Act',
    registrationAuthority: 'Directorate of Medical and Rural Health Services (DMS) / District Authority',
    bmwAuthority: 'Tamil Nadu Pollution Control Board (TNPCB) — BMW authorisation',
    municipalAuthority: 'Greater Chennai Corporation (GCC) Trade Licence',
    fireAuthority: 'TNFRS Fire NOC as applicable',
    marketNote: 'Mature healthcare awareness with strong specialty loyalty; patients deeply appreciate credential clarity and calm, respectful care.',
    populationProfile: 'Educated urban households, significant senior population, strong emphasis on doctor pedigree and clinical continuity.',
    underservedSpecialities: ['Geriatric & Mobility Care', 'Endocrinology & Diabetes', 'Women’s Preventive Care'],
    differentiationOpportunity: 'Senior-first ergonomics, transparent lab partnerships, and disciplined appointment punctuality.',
    growthOutlook: 'Durable chronic care volume and referral-free family trust model (Estimate).',
    sourceVerificationNote: 'State regulatory authority verified as framework; verify latest GCC renewal norms locally.',
  },
  {
    id: 'jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    tier: 'Tier 2 Growth',
    rentPerSqFtLow: 40,
    rentPerSqFtMid: 65,
    rentPerSqFtHigh: 105,
    gpFeeLow: 300,
    gpFeeMid: 450,
    gpFeeHigh: 650,
    specialistFeeMid: 700,
    depositMonths: 3,
    ceaStatus: 'Adopted Central CEA',
    registrationAct: 'Clinical Establishments (Registration and Regulation) Act, 2010 (adopted by Rajasthan)',
    registrationAuthority: 'District Registering Authority (CMHO Office, Jaipur)',
    bmwAuthority: 'Rajasthan State Pollution Control Board (RSPCB) — BMW authorisation',
    municipalAuthority: 'Jaipur Municipal Corporation (Heritage / Greater) commercial licence',
    fireAuthority: 'Municipal Fire Safety NOC as per building norms',
    marketNote: 'High catchment growth in Vaishali Nagar, Malviya Nagar, and Mansarovar with very modest capital outlay compared to metros.',
    populationProfile: 'Middle-income urbanising households, regional referral patients from surrounding towns.',
    underservedSpecialities: ['Integrated Family Medicine', 'Women & Children’s Care', 'Preventive Diagnostics'],
    differentiationOpportunity: 'Metro-grade ambience, digital prescriptions, and transparent fee display at Tier-2 pricing.',
    growthOutlook: 'High ROI headroom for disciplined first-mover clinics offering structured modern outpatient care (Estimate).',
    sourceVerificationNote: 'Rajasthan follows the central Clinical Establishments Act registration pathway; confirm latest CMHO portal forms.',
  },
  {
    id: 'kochi',
    city: 'Kochi',
    state: 'Kerala',
    tier: 'Tier 2 Growth',
    rentPerSqFtLow: 50,
    rentPerSqFtMid: 80,
    rentPerSqFtHigh: 130,
    gpFeeLow: 350,
    gpFeeMid: 550,
    gpFeeHigh: 800,
    specialistFeeMid: 850,
    depositMonths: 4,
    ceaStatus: 'State-Specific Registration',
    registrationAct: 'Kerala Clinical Establishments (Registration and Regulation) Act, 2018',
    registrationAuthority: 'District Registering Authority (District Medical Officer)',
    bmwAuthority: 'Kerala State Pollution Control Board (KSPCB) — BMW authorisation',
    municipalAuthority: 'Kochi Municipal Corporation D&O / Trade Licence',
    fireAuthority: 'Kerala Fire & Rescue Services compliance where applicable',
    marketNote: 'Very high health literacy, ageing demographic profile, and strong demand for ethical, evidence-based chronic disease management.',
    populationProfile: 'Educated families, NRI-supported elderly parents requiring structured monitoring and home-care coordination.',
    underservedSpecialities: ['Elderly Home-Integrated Care', 'Diabetology & Hypertension', 'Preventive Screenings'],
    differentiationOpportunity: 'Remote family updates (with patient consent), meticulous EMR continuity, and transparent chronic care subscriptions.',
    growthOutlook: 'Robust recurring NCD (non-communicable disease) care demand (Estimate).',
    sourceVerificationNote: 'Kerala Clinical Establishments Act framework cited; local municipal rules require verification before lease execution.',
  },
  {
    id: 'kolkata',
    city: 'Kolkata',
    state: 'West Bengal',
    tier: 'Tier 1 Metro',
    rentPerSqFtLow: 55,
    rentPerSqFtMid: 95,
    rentPerSqFtHigh: 150,
    gpFeeLow: 350,
    gpFeeMid: 550,
    gpFeeHigh: 850,
    specialistFeeMid: 900,
    depositMonths: 4,
    ceaStatus: 'Separate State Act',
    registrationAct: 'West Bengal Clinical Establishments (Registration, Regulation and Transparency) Act, 2017',
    registrationAuthority: 'West Bengal Clinical Establishment Regulatory Commission / District Health Authority',
    bmwAuthority: 'West Bengal Pollution Control Board (WBPCB) — BMW authorisation',
    municipalAuthority: 'Kolkata Municipal Corporation (KMC) Certificate of Enlistment (Trade Licence)',
    fireAuthority: 'WB Fire & Emergency Services NOC (size/height dependent)',
    marketNote: 'Dense residential demand in South Kolkata, Salt Lake, and New Town; patients respond strongly to clean modern polyclinics with reliable punctuality.',
    populationProfile: 'Multi-generational middle-class families, high chronic care burden (diabetes, thyroid, cardiac), growing IT suburbs.',
    underservedSpecialities: ['Diabetology & Thyroid', 'Geriatric Medicine', 'Diagnostics + OPD Integration'],
    differentiationOpportunity: 'Eliminating long unscheduled waits with transparent digital queues and dignified air-conditioned waiting comfort.',
    growthOutlook: 'Consistent volume stability across core residential zones and strong New Town growth (Estimate).',
    sourceVerificationNote: 'WBCE Act 2017 transparency rules require displaying rate charts prominently inside the establishment.',
  },
];

export const CLINIC_MODELS: ClinicModelSpec[] = [
  {
    id: 'gp',
    name: 'General Physician Clinic',
    shortName: 'General Physician',
    tagline: 'Lean, high-trust neighbourhood primary consultation practice.',
    minBudgetLakhs: 10,
    idealBudgetLakhs: 18,
    maxBudgetLakhs: 30,
    minAreaSqFt: 450,
    idealAreaSqFt: 650,
    roomsDefault: 1,
    feeMultiplier: 1.0,
    dailyPatientsLow: 16,
    dailyPatientsBase: 26,
    dailyPatientsHigh: 38,
    demandLevel: 'Very High',
    profitabilityPotential: 'Moderate',
    operationalComplexity: 'Low',
    clinicalSafetyFocus: 'Basic emergency trolley, triage vitals, infection control, rational prescribing.',
    scalability: 'High',
    coreSpecialities: ['General Medicine', 'Acute Fever & Infection Care', 'Basic NCD Follow-up'],
    expansionSpecialities: ['Evening Diabetology', 'Sample Collection Tie-up'],
    bestFor: 'Solo MBBS/MD physician owner wanting fast payback and low fixed overhead.',
    riskSummary: 'Single-doctor dependency; revenue dips when the physician travels or falls ill.',
    doctorPayoutRatio: 0.35,
    targetMarginPct: 24,
  },
  {
    id: 'family',
    name: 'Family Healthcare Clinic',
    shortName: 'Family Clinic',
    tagline: 'Longitudinal care across children, adults, and seniors under one roof.',
    minBudgetLakhs: 18,
    idealBudgetLakhs: 32,
    maxBudgetLakhs: 50,
    minAreaSqFt: 750,
    idealAreaSqFt: 1050,
    roomsDefault: 2,
    feeMultiplier: 1.15,
    dailyPatientsLow: 24,
    dailyPatientsBase: 38,
    dailyPatientsHigh: 56,
    demandLevel: 'Very High',
    profitabilityPotential: 'Good',
    operationalComplexity: 'Moderate',
    clinicalSafetyFocus: 'Cold-chain monitoring for vaccines, paediatric dose double-checks, emergency readiness.',
    scalability: 'Very High',
    coreSpecialities: ['Family Medicine', 'General Paediatrics', 'Preventive Immunisation'],
    expansionSpecialities: ['Women’s Health', 'Nutrition & Lifestyle Counselling'],
    bestFor: 'Doctor partners or first-time entrepreneurs targeting residential apartments and townships.',
    riskSummary: 'Requires consistent continuity-of-care staffing and strong recall systems.',
    doctorPayoutRatio: 0.40,
    targetMarginPct: 23,
  },
  {
    id: 'polyclinic',
    name: 'Multispeciality Polyclinic',
    shortName: 'Multispeciality',
    tagline: 'Shared-infrastructure hub hosting visiting specialists across core OPDs.',
    minBudgetLakhs: 35,
    idealBudgetLakhs: 58,
    maxBudgetLakhs: 120,
    minAreaSqFt: 1300,
    idealAreaSqFt: 1800,
    roomsDefault: 4,
    feeMultiplier: 1.45,
    dailyPatientsLow: 38,
    dailyPatientsBase: 60,
    dailyPatientsHigh: 88,
    demandLevel: 'High',
    profitabilityPotential: 'Very High',
    operationalComplexity: 'High',
    clinicalSafetyFocus: 'Credential verification of visiting doctors, specialty SOPs, ECG/minor procedure governance.',
    scalability: 'Very High',
    coreSpecialities: ['Internal Medicine', 'Paediatrics', 'Gynaecology', 'Diabetology'],
    expansionSpecialities: ['Dermatology', 'Orthopaedics', 'Cardiology (Non-invasive)', 'Physiotherapy'],
    bestFor: 'Investors or partnerships building a scalable hub-and-spoke neighbourhood brand.',
    riskSummary: 'Higher fixed rent and specialist scheduling friction during months 1–9.',
    doctorPayoutRatio: 0.52,
    targetMarginPct: 22,
  },
  {
    id: 'preventive',
    name: 'Preventive Healthcare Centre',
    shortName: 'Preventive Care',
    tagline: 'Structured annual screenings, risk profiling, and corporate wellness.',
    minBudgetLakhs: 28,
    idealBudgetLakhs: 48,
    maxBudgetLakhs: 85,
    minAreaSqFt: 1100,
    idealAreaSqFt: 1500,
    roomsDefault: 3,
    feeMultiplier: 1.35,
    dailyPatientsLow: 14,
    dailyPatientsBase: 24,
    dailyPatientsHigh: 38,
    demandLevel: 'Moderate-High',
    profitabilityPotential: 'High',
    operationalComplexity: 'Moderate',
    clinicalSafetyFocus: 'Pre-test counselling, accurate phlebotomy, physician review before issuing risk reports.',
    scalability: 'Very High',
    coreSpecialities: ['Executive Health Check', 'Preventive Medicine', 'Nutrition Counselling'],
    expansionSpecialities: ['Corporate Wellness Camps', 'Occupational Health'],
    bestFor: 'Operators near IT parks, business districts, and affluent urban apartments.',
    riskSummary: 'Seasonal demand dips; relies heavily on repeat annual reminders and B2B contracts.',
    doctorPayoutRatio: 0.30,
    targetMarginPct: 26,
  },
  {
    id: 'diabetes',
    name: 'Diabetes & Lifestyle Disease Clinic',
    shortName: 'Diabetes & Lifestyle',
    tagline: 'High-retention chronic disease management for diabetes, BP, and thyroid.',
    minBudgetLakhs: 20,
    idealBudgetLakhs: 36,
    maxBudgetLakhs: 60,
    minAreaSqFt: 800,
    idealAreaSqFt: 1150,
    roomsDefault: 2,
    feeMultiplier: 1.28,
    dailyPatientsLow: 20,
    dailyPatientsBase: 32,
    dailyPatientsHigh: 48,
    demandLevel: 'Very High',
    profitabilityPotential: 'Very High',
    operationalComplexity: 'Moderate',
    clinicalSafetyFocus: 'Hypoglycaemia protocol, foot ulcer screening hygiene, calibrated point-of-care glucometers.',
    scalability: 'Very High',
    coreSpecialities: ['Diabetology', 'Hypertension & Lipid Care', 'Clinical Dietetics'],
    expansionSpecialities: ['Podiatry / Diabetic Foot Care', 'Retinal Screening Partner', 'CGM Monitoring'],
    bestFor: 'MD Internal Medicine / Diabetologists seeking predictable quarterly repeat revenue.',
    riskSummary: 'Lower acute walk-in volume initially; requires structured patient education programs.',
    doctorPayoutRatio: 0.38,
    targetMarginPct: 27,
  },
  {
    id: 'diagnostic',
    name: 'Diagnostic & Consultation Centre',
    shortName: 'Diagnostic + OPD',
    tagline: 'Integrated OPD chambers paired with licensed sample collection / basic lab.',
    minBudgetLakhs: 40,
    idealBudgetLakhs: 72,
    maxBudgetLakhs: 140,
    minAreaSqFt: 1400,
    idealAreaSqFt: 2000,
    roomsDefault: 3,
    feeMultiplier: 1.32,
    dailyPatientsLow: 30,
    dailyPatientsBase: 52,
    dailyPatientsHigh: 82,
    demandLevel: 'High',
    profitabilityPotential: 'Very High',
    operationalComplexity: 'High',
    clinicalSafetyFocus: 'NABL-aligned quality control, pathologist sign-off, strict BMW sharps segregation.',
    scalability: 'High',
    coreSpecialities: ['General & Specialty OPD', 'Licensed Pathology Collection / Lab', 'ECG & Spirometry'],
    expansionSpecialities: ['Ultrasound (strictly PCPNDT compliant)', 'Digital X-Ray (AERB compliant)'],
    bestFor: 'Well-capitalised partnerships seeking diversified lab + consultation cashflow.',
    riskSummary: 'Heavy statutory compliance (Pathologist supervision, PCPNDT/AERB if imaging added) and capex intensity.',
    doctorPayoutRatio: 0.34,
    targetMarginPct: 25,
  },
  {
    id: 'women_child',
    name: 'Women & Children’s Healthcare Clinic',
    shortName: 'Women & Children',
    tagline: 'Calm, dignified outpatient clinic tailored to mothers, women, and children.',
    minBudgetLakhs: 24,
    idealBudgetLakhs: 42,
    maxBudgetLakhs: 75,
    minAreaSqFt: 950,
    idealAreaSqFt: 1350,
    roomsDefault: 3,
    feeMultiplier: 1.38,
    dailyPatientsLow: 22,
    dailyPatientsBase: 36,
    dailyPatientsHigh: 52,
    demandLevel: 'High',
    profitabilityPotential: 'High',
    operationalComplexity: 'Moderate',
    clinicalSafetyFocus: 'Strict privacy, chaperoned examinations, vaccine cold-chain loggers, infection isolation.',
    scalability: 'High',
    coreSpecialities: ['Gynaecology & Obstetrics OPD', 'Paediatrics', 'Immunisation Clinic'],
    expansionSpecialities: ['Lactation Counselling', 'Adolescent Health', 'Pelvic Physiotherapy'],
    bestFor: 'Gynaecologist–Paediatrician duos or family-focused suburban launches.',
    riskSummary: 'Requires flawless hygiene perception and zero-tolerance privacy protocols.',
    doctorPayoutRatio: 0.44,
    targetMarginPct: 24,
  },
  {
    id: 'integrated_phc',
    name: 'Integrated Primary Healthcare Centre',
    shortName: 'Integrated PHC',
    tagline: 'Neighbourhood hub combining family OPD, nursing triage, pharmacy, and home care.',
    minBudgetLakhs: 45,
    idealBudgetLakhs: 78,
    maxBudgetLakhs: 150,
    minAreaSqFt: 1600,
    idealAreaSqFt: 2400,
    roomsDefault: 4,
    feeMultiplier: 1.30,
    dailyPatientsLow: 42,
    dailyPatientsBase: 68,
    dailyPatientsHigh: 98,
    demandLevel: 'High',
    profitabilityPotential: 'Very High',
    operationalComplexity: 'High',
    clinicalSafetyFocus: 'Licensed pharmacist oversight, triage escalation, structured nursing SOPs, home-care safety.',
    scalability: 'Very High',
    coreSpecialities: ['Family Medicine', 'Chronic Disease Care', 'Nursing Procedures', 'Licensed Pharmacy'],
    expansionSpecialities: ['Home Healthcare Team', 'Visiting Specialists', 'Telemedicine Desk'],
    bestFor: 'Multi-site healthcare entrepreneurs building a long-term regional primary care brand.',
    riskSummary: 'Working capital locked in pharmacy inventory and complex multi-shift HR operations.',
    doctorPayoutRatio: 0.36,
    targetMarginPct: 22,
  },
];

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: 'eq-vitals',
    name: 'Digital BP monitors, pulse oximeters, stethoscopes & infrared thermometers',
    category: 'Essential before opening',
    models: 'all',
    costINR: 38000,
    maintenanceAnnualINR: 4000,
    warranty: '2 years',
    replacementYears: 4,
    priorityBasis: 'Core clinical triage and patient safety across every consultation.',
    supplierCriteria: 'CDSCO/CE-marked calibration accuracy, local replacement cuff stock.',
  },
  {
    id: 'eq-exam-table',
    name: 'Hydraulic / adjustable examination couches, curtains & step stools',
    category: 'Essential before opening',
    models: 'all',
    costINR: 85000,
    maintenanceAnnualINR: 6000,
    warranty: '3 years',
    replacementYears: 8,
    priorityBasis: 'Ergonomic patient comfort, privacy screens, and wipeable infection-safe upholstery.',
    supplierCriteria: 'Antibacterial seamless vinyl, stainless steel frame, 180 kg load rating.',
  },
  {
    id: 'eq-scale',
    name: 'Medical weighing scale, stadiometer & infant length board',
    category: 'Essential before opening',
    models: 'all',
    costINR: 24000,
    maintenanceAnnualINR: 2500,
    warranty: '2 years',
    replacementYears: 6,
    priorityBasis: 'Mandatory growth/BMI baseline before prescriptions.',
    supplierCriteria: 'IS/metrology-verified accuracy with annual recalibration certificate.',
  },
  {
    id: 'eq-emergency',
    name: 'Emergency crash kit (Ambu bag, oxygen cylinder, suction, nebuliser, glucometer)',
    category: 'Essential before opening',
    models: 'all',
    costINR: 72000,
    maintenanceAnnualINR: 9000,
    warranty: '1–2 years',
    replacementYears: 5,
    priorityBasis: 'Critical legal & life-safety readiness for anaphylaxis, asthma, or syncope.',
    supplierCriteria: 'Refill SLA within 24 hrs, pressure regulator certification.',
  },
  {
    id: 'eq-ecg',
    name: '12-lead digital ECG machine with interpretation printout',
    category: 'Essential before opening',
    models: ['polyclinic', 'preventive', 'diabetes', 'diagnostic', 'integrated_phc', 'family'],
    costINR: 95000,
    maintenanceAnnualINR: 8000,
    warranty: '2 years',
    replacementYears: 6,
    priorityBasis: 'Rapid chest-pain triage and strong fee-generating minor diagnostic ROI.',
    supplierCriteria: 'DICOM/PDF export into EMR, disposable electrode availability.',
  },
  {
    id: 'eq-steril',
    name: 'Tabletop autoclave / sterilisation unit & stainless instrument trolley',
    category: 'Essential before opening',
    models: 'all',
    costINR: 58000,
    maintenanceAnnualINR: 7500,
    warranty: '2 years',
    replacementYears: 7,
    priorityBasis: 'Zero-compromise infection prevention for dressing & minor procedures.',
    supplierCriteria: 'Class B/N validated cycle log, pressure gauge certification.',
  },
  {
    id: 'eq-bmw-bins',
    name: 'Colour-coded biomedical waste bins (Yellow, Red, White, Blue) & needle destroyer',
    category: 'Essential before opening',
    models: 'all',
    costINR: 18000,
    maintenanceAnnualINR: 2000,
    warranty: '1 year',
    replacementYears: 3,
    priorityBasis: 'Mandatory statutory compliance under Biomedical Waste Management Rules, 2016.',
    supplierCriteria: 'Foot-operated non-chlorinated lids, puncture-proof sharps containers.',
  },
  {
    id: 'eq-vaccine-fridge',
    name: 'Medical-grade ILR / vaccine refrigerator with digital data logger',
    category: 'Essential before opening',
    models: ['family', 'women_child', 'integrated_phc', 'polyclinic'],
    costINR: 68000,
    maintenanceAnnualINR: 7000,
    warranty: '2 years',
    replacementYears: 7,
    priorityBasis: 'Cold-chain integrity (2°C–8°C) with excursion alarm for vaccines.',
    supplierCriteria: 'Continuous USB/cloud temp logger and voltage stabiliser included.',
  },
  {
    id: 'eq-aed',
    name: 'Automated External Defibrillator (AED) wall unit',
    category: 'Recommended within six months',
    models: 'all',
    costINR: 125000,
    maintenanceAnnualINR: 12000,
    warranty: '5 years',
    replacementYears: 8,
    priorityBasis: 'Gold-standard cardiac emergency preparedness for senior and high-volume OPDs.',
    supplierCriteria: 'Voice prompts in English/Hindi, adult + paediatric pads stocked locally.',
  },
  {
    id: 'eq-hba1c',
    name: 'Point-of-care HbA1c & lipid analyser',
    category: 'Recommended within six months',
    models: ['diabetes', 'preventive', 'diagnostic', 'integrated_phc', 'polyclinic'],
    costINR: 165000,
    maintenanceAnnualINR: 18000,
    warranty: '1 year',
    replacementYears: 5,
    priorityBasis: 'Same-visit metabolic counselling boosts adherence and chronic-care ROI.',
    supplierCriteria: 'Reagent shelf life ≥ 6 months, QC control liquid pricing contract.',
  },
  {
    id: 'eq-biochem',
    name: 'Semi-automated biochemistry & haematology analysers (licensed lab)',
    category: 'Recommended within six months',
    models: ['diagnostic'],
    costINR: 480000,
    maintenanceAnnualINR: 48000,
    warranty: '2 years',
    replacementYears: 6,
    priorityBasis: 'Core internal lab throughput where qualified pathologist oversees reporting.',
    supplierCriteria: 'CMC/AMC slab locked for 3 years, engineer turnaround < 12 hrs.',
  },
  {
    id: 'eq-ent-opth',
    name: 'LED otoscope, ophthalmoscope & handheld Doppler kit',
    category: 'Recommended within six months',
    models: ['gp', 'family', 'women_child', 'diabetes', 'polyclinic'],
    costINR: 46000,
    maintenanceAnnualINR: 4500,
    warranty: '3 years',
    replacementYears: 7,
    priorityBasis: 'Elevates clinical examination quality and diabetic neuropathy screening.',
    supplierCriteria: 'Rechargeable handles, sterilisation-ready specula supply.',
  },
  {
    id: 'eq-spirometry',
    name: 'Digital spirometer with disposable bacterial-viral filters',
    category: 'Optional expansion',
    models: ['polyclinic', 'preventive', 'integrated_phc', 'diagnostic', 'gp'],
    costINR: 88000,
    maintenanceAnnualINR: 8000,
    warranty: '2 years',
    replacementYears: 6,
    priorityBasis: 'High demand in metro air-quality/asthma/COPD corporate screenings.',
    supplierCriteria: 'ATS/ERS guideline compliance, low per-test disposable mouthpiece cost.',
  },
  {
    id: 'eq-physio',
    name: 'Physiotherapy expansion kit (IFT, ultrasound therapy, TENS, traction)',
    category: 'Optional expansion',
    models: ['polyclinic', 'integrated_phc', 'diabetes'],
    costINR: 240000,
    maintenanceAnnualINR: 22000,
    warranty: '2 years',
    replacementYears: 6,
    priorityBasis: 'Adds repeat multi-session ortho/rehab revenue utilizing idle morning rooms.',
    supplierCriteria: 'Electrical safety certification (IEC 60601), qualified BPT/MPT staffing.',
  },
  {
    id: 'eq-fundus',
    name: 'Non-mydriatic handheld retinal fundus camera',
    category: 'Optional expansion',
    models: ['diabetes', 'preventive', 'polyclinic'],
    costINR: 340000,
    maintenanceAnnualINR: 26000,
    warranty: '2 years',
    replacementYears: 7,
    priorityBasis: 'Differentiator for diabetic retinopathy screening with ophthalmologist review.',
    supplierCriteria: 'Cloud report export, easy non-mydriatic capture by trained optometrist/nurse.',
  },
];

export const REGULATORY_CHECKLIST: RegulatoryItem[] = [
  {
    id: 'reg-cea',
    requirement: 'Healthcare Establishment / Clinical Registration',
    mandatory: 'Mandatory',
    condition: 'always',
    authorityType: 'state_health',
    documents: ['Proof of premises ownership/lease', 'Layout sketch', 'Doctor NMC/SMC registration certificates', 'Staff list & biomedical waste agreement'],
    legalNote: 'Crucial: Compliance depends on state law. States like Maharashtra enforce separate state legislation rather than the central Clinical Establishments Act, 2010.',
    officialReference: 'State Health Dept Portal / clinicalestablishments.gov.in (for adopted states)',
    typicalTimeline: '30–60 days',
  },
  {
    id: 'reg-nmc',
    requirement: 'Doctor Professional Registrations (NMC / State Medical Council)',
    mandatory: 'Mandatory',
    condition: 'always',
    authorityType: 'medical_council',
    documents: ['MBBS/MD/MS degree certificates', 'Valid SMC/NMC registration & renewal', 'Specialist qualification endorsements'],
    legalNote: 'Verify every full-time and visiting doctor before first consultation; display registration numbers on prescriptions per NMC guidelines.',
    officialReference: 'nmc.org.in & respective State Medical Council',
    typicalTimeline: '1–2 weeks verification',
  },
  {
    id: 'reg-municipal',
    requirement: 'Municipal Commercial Permission / Shops & Establishments',
    mandatory: 'Mandatory',
    condition: 'always',
    authorityType: 'municipal',
    documents: ['Commercial electricity bill', 'Rental agreement + owner NOC', 'PAN/Aadhaar of entity/promoters', 'Trade signage specification'],
    legalNote: 'Confirm residential-to-commercial zoning permissions before signing a long lock-in lease.',
    officialReference: 'City Municipal Corporation Portal',
    typicalTimeline: '15–30 days',
  },
  {
    id: 'reg-bmw',
    requirement: 'Biomedical Waste (BMW) Registration, Authorisation & CBWTF Tie-Up',
    mandatory: 'Mandatory',
    condition: 'always',
    authorityType: 'bmw',
    documents: ['Agreement with authorised Common Bio-Medical Waste Treatment Facility (CBWTF)', 'Form II application', 'Segregation zone photos', 'Annual return register'],
    legalNote: 'Mandatory even for single-doctor clinics generating sharps or swabs. In Maharashtra, MPCB handles BMW registration and authorisation separately.',
    officialReference: 'CPCB BMW Rules 2016 / State PCB Portal (e.g., mpcb.gov.in)',
    typicalTimeline: '20–45 days',
  },
  {
    id: 'reg-fire',
    requirement: 'Fire & Building Safety Compliance / NOC',
    mandatory: 'Mandatory',
    condition: 'always',
    authorityType: 'fire',
    documents: ['Building occupancy certificate', 'Fire extinguisher placement plan', 'Exit signage & evacuation map'],
    legalNote: 'Thresholds vary by city, floor height, and built-up sq ft; small ground-floor units may qualify for self-declaration while larger floors need formal NOC.',
    officialReference: 'State / Municipal Fire Brigade Department',
    typicalTimeline: '15–30 days',
  },
  {
    id: 'reg-pharmacy',
    requirement: 'Retail Drug / Pharmacy Licence (Form 20 / 21)',
    mandatory: 'Service-Conditional',
    condition: 'pharmacy',
    authorityType: 'pharmacy',
    documents: ['Registered Pharmacist registration certificate & affidavit', 'Dedicated ≥10 sq m (check state norm) air-conditioned space', 'Refrigerator purchase invoice', 'Commercial lease proof'],
    legalNote: 'Required only if operating a retail pharmacy. Dispensing without a registered pharmacist is illegal under the Drugs & Cosmetics Act.',
    officialReference: 'State Food & Drug Administration (FDA) / Drugs Control Dept',
    typicalTimeline: '45–75 days',
  },
  {
    id: 'reg-lab',
    requirement: 'Clinical Laboratory Standards & Imaging Permissions (PCPNDT / AERB)',
    mandatory: 'Service-Conditional',
    condition: 'lab',
    authorityType: 'lab',
    documents: ['Pathologist/Microbiologist supervision record', 'EQAS/internal QC logs', 'MoU with NABL-accredited partner lab (if collection centre only)'],
    legalNote: 'Adding ultrasound strictly triggers PCPNDT registration; adding X-ray requires AERB e-LORA approval. Flag for local legal counsel.',
    officialReference: 'NABL / PCPNDT Authority / aerb.gov.in',
    typicalTimeline: '30–90 days',
  },
  {
    id: 'reg-consent',
    requirement: 'Patient Consent, Medical Records & DPDP Act 2023 Data Privacy',
    mandatory: 'Mandatory',
    condition: 'always',
    authorityType: 'digital',
    documents: ['Informed consent forms (procedures, teleconsult, data sharing)', 'Privacy notice aligned with DPDP Act 2023', 'Record retention policy (minimum 3 years IPD/OPD standard, longer for medico-legal/paediatrics)'],
    legalNote: 'Keep role-based EMR access logs and obtain explicit patient consent before WhatsApp reminders or sharing reports with relatives.',
    officialReference: 'MeitY DPDP Act 2023 & NMC Record Regulations',
    typicalTimeline: 'Before launch',
  },
  {
    id: 'reg-abdm',
    requirement: 'ABDM Health Facility Registry (HFR) & Healthcare Professionals Registry (HPR)',
    mandatory: 'Recommended',
    condition: 'always',
    authorityType: 'digital',
    documents: ['Establishment proof & geo-coordinates', 'Facility manager Aadhaar/mobile', 'Doctor HPR IDs'],
    legalNote: 'Voluntary national digital infrastructure enabling ABHA-linked patient records and interoperable prescriptions.',
    officialReference: 'facility.abdm.gov.in · hpr.abdm.gov.in',
    typicalTimeline: '7–14 days',
  },
  {
    id: 'reg-insurance',
    requirement: 'Professional Indemnity, Clinic Establishment & Public Liability Insurance',
    mandatory: 'Mandatory',
    condition: 'always',
    authorityType: 'insurance',
    documents: ['List of medical staff & specialities', 'Facility sum insured valuation (equipment + interiors)', 'Previous claims declaration'],
    legalNote: 'Ensure every consulting doctor holds individual indemnity AND the clinic entity carries establishment/public liability cover.',
    officialReference: 'IRDAI-licensed General Insurers',
    typicalTimeline: '3–7 days',
  },
];

export const BRAND_CONCEPTS = {
  names: [
    { name: 'PranaWell Clinic', rationale: 'Blends Indian warmth with modern evidence-based preventive wellbeing.' },
    { name: 'ArogyaTree Health', rationale: 'Family continuity metaphor suitable for longitudinal residential care.' },
    { name: 'Samanvay Care', rationale: 'Evokes coordinated multispeciality medicine without hospital crowding.' },
    { name: 'Nirmal Outpatient', rationale: 'Directly signals hygiene, clinical clarity, and transparent pricing.' },
    { name: 'CuraRoot Clinics', rationale: 'Root-cause lifestyle and metabolic positioning for Tier-1 metros.' },
    { name: 'Swasthya Harbor', rationale: 'Calm neighbourhood anchor evoking trust and quiet sanctuary.' },
    { name: 'Saanjh Family Clinic', rationale: 'Distinctive warm cultural resonance for evening/weekend family access.' },
    { name: 'EkaHealth Clinic', rationale: 'Single unified medical record and family doctor relationship.' },
    { name: 'VedaLine Outpatient', rationale: 'Clean modern typography-friendly name with understated authority.' },
    { name: 'SevaPoint Primary', rationale: 'Direct, accessible primary care identity strong for hub-and-spoke scale.' },
  ],
  mission: 'To deliver unhurried, ethical, evidence-based outpatient healthcare inside calm, neighbourhood spaces with complete transparency in diagnosis, records, and pricing.',
  vision: 'To become the city’s most trusted primary and chronic-care network—reducing avoidable hospitalisations through timely diagnosis and continuity of care.',
  taglines: [
    'Primary care, given proper time.',
    'Honest medicine. Calm spaces. Closer to home.',
    'Your family’s first stop for lasting health.',
    'Clear diagnoses. Transparent care.',
  ],
  palette: [
    { label: 'Clinical Forest', hex: '#0F5132', usage: 'Primary wordmark, signage, key actions' },
    { label: 'Porcelain White', hex: '#FFFFFF', usage: 'Walls, consultation interiors, digital canvas' },
    { label: 'Warm Oak', hex: '#C6A984', usage: 'Reception desk accents, waiting seating' },
    { label: 'Slate Ink', hex: '#1E293B', usage: 'Wayfinding typography, clinical documents' },
  ],
  signageGuidelines: [
    'Clean sans-serif fascia letters visible from 30m in daylight with warm 3000K indirect backlighting.',
    'Mandatory exterior board stating clinic timings, emergency disclaimer (no 24x7 trauma/ICU), and duty doctor registration numbers.',
    'Bilingual interior wayfinding (English + regional language) at 1.4m eye level with tactile contrast.',
    'Zero promotional superlatives ("Best", "No.1", "Guaranteed Cure") to maintain strict NMC ethics compliance.',
  ],
};

export const LAUNCH_ROADMAP = [
  { phase: 1, days: 'Days 1–15', title: 'Business Feasibility & Market Validation', owner: 'Founder / Consultant', budgetPct: 1, gate: 'Catchment demand & fee benchmark verified' },
  { phase: 2, days: 'Days 16–30', title: 'Investment Planning & Entity Structuring', owner: 'CA / Founder', budgetPct: 2, gate: 'Capital committed + LLP/Pvt Ltd/Proprietorship formed' },
  { phase: 3, days: 'Days 20–45', title: 'Location Finalisation & Commercial Lease', owner: 'Founder / Legal Counsel', budgetPct: 22, gate: 'Zoning verified, parking/ramp checked, deposit released' },
  { phase: 4, days: 'Days 35–85', title: 'Regulatory Filings & Statutory Approvals', owner: 'Compliance Officer', budgetPct: 4, gate: 'Health registration filed, BMW CBWTF signed, municipal done' },
  { phase: 5, days: 'Days 40–60', title: 'Clinic Architecture & MEP Drawings', owner: 'Healthcare Architect', budgetPct: 3, gate: 'Patient flow, acoustic privacy & plumbing signed off' },
  { phase: 6, days: 'Days 61–115', title: 'Construction, Interiors & Signage', owner: 'Turnkey Contractor', budgetPct: 32, gate: 'Snag list closed, wipeable surfaces & air filtration tested' },
  { phase: 7, days: 'Days 90–130', title: 'Medical Equipment & IT Procurement', owner: 'Procurement Lead', budgetPct: 18, gate: 'Calibration certs logged, EMR & ABDM HFR configured' },
  { phase: 8, days: 'Days 100–140', title: 'Doctor & Staff Recruitment', owner: 'Medical Director / HR', budgetPct: 2, gate: 'SMC/NMC verified, indemnity policies active' },
  { phase: 9, days: 'Days 135–155', title: 'Clinical Safety, SOPs & Mock Drills', owner: 'Medical Director / Nurse Lead', budgetPct: 1, gate: 'Emergency drill passed, BMW segregation audit cleared' },
  { phase: 10, days: 'Days 135–165', title: 'Ethical Pre-Launch Marketing & GBP', owner: 'Growth Lead', budgetPct: 4, gate: 'Google Business Profile live, website & booking flow tested' },
  { phase: 11, days: 'Days 155–170', title: 'Soft Launch (Friends, Apartments, Pilot)', owner: 'Full Clinic Team', budgetPct: 2, gate: '25+ live test consultations, zero billing/EMR blockers' },
  { phase: 12, days: 'Days 171–180', title: 'Full-Scale Operations & Review Cadence', owner: 'Clinic Administrator', budgetPct: 9, gate: 'Daily patient KPI dashboard & cash buffer tracking live' },
];

export const MARKETING_90_DAY = [
  { window: 'Days 1–30', channel: 'Google Business Profile & Local SEO', action: 'Verify exact pin, authentic clinic photos, doctor credentials, specialties, OPD hours, and ethical review-request QR.', estBudgetPct: 22, kpi: '1,500+ profile views, 40+ calls/direction clicks' },
  { window: 'Days 1–30', channel: 'Clinic Website & Online Booking', action: 'Mobile-first fast site with transparent fee guide, doctor bios, FAQ articles, and instant slot booking.', estBudgetPct: 28, kpi: '100+ monthly online booking starts' },
  { window: 'Days 15–60', channel: 'Residential Society Health Talks', action: 'Educational preventive sessions (BP, diabetes awareness, paediatric fever care) with RWAs—zero aggressive sales pitches.', estBudgetPct: 18, kpi: '4–6 apartment partnerships, 150+ attendees' },
  { window: 'Days 30–75', channel: 'Educational Health Content', action: 'Short doctor-authored Hindi/regional/English guides answering real local questions (monsoon infections, HbA1c, vaccines).', estBudgetPct: 12, kpi: '800+ organic readers, 15%+ bookmark/share' },
  { window: 'Days 45–90', channel: 'Local Corporate Wellness Tie-Ups', action: 'Non-commission preventive screening camps and priority OPD slots for offices within 3 km radius.', estBudgetPct: 12, kpi: '2–3 signed employer MoUs' },
  { window: 'Days 60–90', channel: 'Patient Follow-Up & Referral Loop', action: 'Consent-based WhatsApp follow-up check-ins 72 hours post-visit and structured chronic care recall reminders.', estBudgetPct: 8, kpi: '35%+ repeat follow-up rate, ≥45 NPS' },
];

export const MODULES_LIST: ModuleDefinition[] = [
  { id: 1, slug: 'business-plan', group: 'Strategy', title: 'Complete Healthcare Clinic Business Plan', shortTitle: '01. Business Plan', role: 'Healthcare Entrepreneur & Hospital Administrator', summary: 'End-to-end commercial blueprint covering demand thesis, target segments, CapEx/OpEx, revenue streams, risks, and 5-year scaling.', keyDeliverables: ['Executive thesis', 'Financial tables', 'Risk register', '5-year strategy'], verifiedVsEstimate: 'Financials dynamically scaled using transparent Indian outpatient unit-economics assumptions (Estimate).' },
  { id: 2, slug: 'market-research', group: 'Strategy', title: 'Healthcare Market Research', shortTitle: '02. Market Research', role: 'Healthcare Market Research Specialist', summary: 'City-level demographic breakdown, rent & consultation benchmarks, underserved specialties, and differentiation whitespace.', keyDeliverables: ['Demographics', 'Fee benchmarks', 'Competition lens', 'Growth outlook'], verifiedVsEstimate: 'Regulatory structures cite official acts; rent and consultation fee bands are planning estimates requiring field survey.' },
  { id: 3, slug: 'clinic-model', group: 'Strategy', title: 'Selecting the Right Clinic Model', shortTitle: '03. Clinic Model Selection', role: 'Healthcare Business Strategist', summary: 'Side-by-side evaluation of all 8 outpatient clinic formats across capital, demand, margin, complexity, safety, and scalability.', keyDeliverables: ['8-model matrix', 'Budget fit scorer', 'Trade-off analysis'], verifiedVsEstimate: 'Model economics calibrated to Indian urban/Tier-2 outpatient averages.' },
  { id: 4, slug: 'capex', group: 'Finance & Compliance', title: 'Clinic Setup Cost Estimation', shortTitle: '04. Setup Cost & CapEx', role: 'Healthcare Financial Planning Consultant', summary: 'Detailed 12-line CapEx budget comparing Low-Cost, Mid-Range, and Premium builds including deposits, interiors, equipment, IT, and working capital.', keyDeliverables: ['3-tier CapEx matrix', 'Deposit formula', 'Contingency & buffer'], verifiedVsEstimate: 'All INR line items are planning estimates—collect 3 written vendor quotations before committing.' },
  { id: 5, slug: 'floor-plan', group: 'Infrastructure & Ops', title: 'Clinic Floor Plan and Infrastructure', shortTitle: '05. Floor Plan & Infra', role: 'Healthcare Outpatient Architect', summary: 'Functional sq ft allocations across reception, waiting, consultation chambers, exam room, nursing, lab, pharmacy, toilets, storage, and BMW zone.', keyDeliverables: ['Room-wise sq ft table', 'Dynamic SVG layout', 'Flow & IPC zones'], verifiedVsEstimate: 'Conceptual architectural guide only; licensed healthcare architect sign-off required before construction.' },
  { id: 6, slug: 'equipment', group: 'Infrastructure & Ops', title: 'Medical Equipment Planning', shortTitle: '06. Equipment Plan', role: 'Medical Equipment Procurement Specialist', summary: 'Itemised procurement plan split into Essential Before Opening, Recommended in 6 Months, and Optional Expansion with maintenance and warranty specs.', keyDeliverables: ['Phased equipment list', 'AMC planning', 'Supplier criteria'], verifiedVsEstimate: 'Indicative procurement costs; validate GST, installation, and AMC terms with authorised dealers.' },
  { id: 7, slug: 'staffing', group: 'Infrastructure & Ops', title: 'Doctors and Healthcare Staffing', shortTitle: '07. Doctors & Staffing', role: 'Healthcare HR Consultant', summary: 'Role-based staffing model scaled to consultation rooms covering doctors, nurses, reception, admin, lab tech, housekeeping, shifts, and KPIs.', keyDeliverables: ['Headcount & shifts', 'Salary budget', 'Qualification checks'], verifiedVsEstimate: 'Compensation varies by city micro-market and visiting vs full-time engagement terms.' },
  { id: 8, slug: 'licensing', group: 'Finance & Compliance', title: 'Clinic Licensing and Legal Compliance', shortTitle: '08. Licensing & Legal', role: 'Indian Healthcare Compliance Consultant', summary: 'State-aware statutory checklist covering Clinical Establishment Acts (with Maharashtra/MPCB distinction), BMW Rules, municipal, fire, pharmacy, lab, DPDP, and indemnity.', keyDeliverables: ['State-specific matrix', 'Interactive tracker', 'Official portal refs'], verifiedVsEstimate: 'Verified against statutory frameworks; always confirm municipal amendments with local legal counsel.' },
  { id: 9, slug: 'revenue', group: 'Finance & Compliance', title: 'Clinic Revenue Model', shortTitle: '09. Revenue Model', role: 'Healthcare Financial Analyst', summary: 'Realistic multi-stream revenue calculator across Conservative, Base-Case, and Optimistic cases without inflating cross-sell assumptions.', keyDeliverables: ['8 revenue streams', '3-case forecast', 'Conversion assumptions'], verifiedVsEstimate: 'Realistic conservative attachment rates applied to avoid optimistic revenue bias.' },
  { id: 10, slug: 'profitability', group: 'Finance & Compliance', title: 'Profitability and Break-Even Analysis', shortTitle: '10. 5-Year P&L & ROI', role: 'Healthcare CFO', summary: 'Five-year projection with fixed/variable costs, doctor compensation, gross margin, EBITDA, cash flow, break-even volume formula, and sensitivity sliders.', keyDeliverables: ['5-year P&L', 'Break-even formula', 'Sensitivity sliders'], verifiedVsEstimate: 'Illustrative financial model; consult a Chartered Accountant for taxation & depreciation schedules.' },
  { id: 11, slug: 'marketing', group: 'Growth & Scale', title: 'Patient Acquisition and Marketing', shortTitle: '11. Patient Acquisition', role: 'Ethical Healthcare Marketing Strategist', summary: '90-day ethical acquisition roadmap covering GBP, SEO, website, educational talks, corporate wellness, and referrals compliant with NMC rules.', keyDeliverables: ['90-day plan', 'Budget allocation', 'Measurable KPIs'], verifiedVsEstimate: 'Strict adherence to medical ethics: zero misleading claims, cure guarantees, or paid referral cuts.' },
  { id: 12, slug: 'branding', group: 'Growth & Scale', title: 'Clinic Branding and Positioning', shortTitle: '12. Brand Identity', role: 'Healthcare Brand Strategist', summary: 'Ten clinic name options, mission, vision, taglines, color palette, website messaging, and dignified signage standards.', keyDeliverables: ['10 clinic names', 'Colour palette', 'Signage rules'], verifiedVsEstimate: 'Conduct trademark (IP India) and domain availability searches prior to finalising name.' },
  { id: 13, slug: 'sops', group: 'Infrastructure & Ops', title: 'Clinic Operations and SOPs', shortTitle: '13. Operations & SOPs', role: 'Healthcare Operations Director', summary: 'Standard Operating Procedure framework covering registration, ID check, triage, infection control, drug storage, emergencies, waste, and closing.', keyDeliverables: ['13 core SOPs', 'Clinical sign-off flags', 'Audit cadence'], verifiedVsEstimate: 'Clinical SOPs require formal sign-off by the Medical Director prior to live patient care.' },
  { id: 14, slug: 'experience', group: 'Growth & Scale', title: 'Patient Experience Strategy', shortTitle: '14. Patient Experience', role: 'Patient Experience Consultant', summary: 'End-to-end journey mapping from booking to 72-hour follow-up, targeting wait-time reduction, privacy, billing transparency, and feedback loops.', keyDeliverables: ['8-stage journey', 'KPI targets', 'Fix levers'], verifiedVsEstimate: 'Target wait-time and satisfaction KPIs reflect best-in-class urban outpatient benchmarks.' },
  { id: 15, slug: 'digital', group: 'Infrastructure & Ops', title: 'Digital Healthcare Clinic & ABDM', shortTitle: '15. Digital & ABDM', role: 'Digital Health Transformation Consultant', summary: 'Technology stack roadmap covering EMR, scheduling, e-Rx, billing, teleconsult, lab integration, cybersecurity, DPDP privacy, and ABDM HFR/HPR.', keyDeliverables: ['Tech stack table', 'Cost vs value', 'ABDM HFR guide'], verifiedVsEstimate: 'Verify NHA-certified ABDM-compliant EMR vendor status before annual SaaS purchase.' },
  { id: 16, slug: 'launch', group: 'Infrastructure & Ops', title: '180-Day Clinic Launch Plan', shortTitle: '16. 180-Day Launch Plan', role: 'Healthcare Project Manager', summary: 'Phased 12-stage implementation schedule from feasibility through lease, approvals, fit-out, recruitment, mock drills, soft launch, and go-live.', keyDeliverables: ['12 milestones', 'Budget phasing', 'Go/no-go gates'], verifiedVsEstimate: 'Regulatory approval durations vary by municipal ward—add a 30-day rent-free fit-out buffer.' },
  { id: 17, slug: 'multispeciality', group: 'Strategy', title: 'Multispeciality Clinic Planning', shortTitle: '17. Multispeciality Mix', role: 'Multispeciality Polyclinic Consultant', summary: 'Commercial and clinical comparison of 8 core OPD specialities recommending Wave 1 launch choices versus Wave 2 expansion additions.', keyDeliverables: ['8-specialty matrix', 'Phase 1 vs 2 mix', 'Governance notes'], verifiedVsEstimate: 'Demand mix assumes urban/suburban neighbourhood polyclinic positioning.' },
  { id: 18, slug: 'partnerships', group: 'Growth & Scale', title: 'Healthcare Partnerships', shortTitle: '18. Partnerships', role: 'Healthcare BD Director', summary: 'Ethical partnership playbook across hospitals, labs, pharmacies, corporates, insurers, TPAs, home care, and community organisations.', keyDeliverables: ['8 partner tracks', 'Ethical guardrails', 'Outcome KPIs'], verifiedVsEstimate: 'Zero kickback/fee-splitting structures permitted under NMC Professional Conduct Regulations.' },
  { id: 19, slug: 'risk', group: 'Finance & Compliance', title: 'Risk Management and Quality Assurance', shortTitle: '19. Risk & Quality', role: 'Patient Safety & Quality Consultant', summary: 'Comprehensive matrix covering clinical, emergency, infection, medication, patient ID, equipment, staffing, data, financial, and regulatory risks.', keyDeliverables: ['10-domain risk matrix', 'Controls & owners', 'Monthly audit KPIs'], verifiedVsEstimate: 'Adapted from NABH SHCO / outpatient primary safety principles.' },
  { id: 20, slug: 'expansion', group: 'Growth & Scale', title: 'Five-Year Clinic Expansion Strategy', shortTitle: '20. 5-Year Expansion', role: 'Healthcare Investment Strategist', summary: 'Multi-phase growth roadmap transitioning from one profitable unit into hub-and-spoke clinics, corporate care, home health, and disciplined funding.', keyDeliverables: ['Year 1–5 roadmap', 'Capital triggers', 'Quality safeguards'], verifiedVsEstimate: 'Do not open Site 2 until Site 1 sustains positive cash flow for ≥6 consecutive months.' },
];

export const MULTISPECIALITY_MATRIX = [
  { specialty: 'General / Internal Medicine', phase: 'Launch (Wave 1)', demand: 'Very High', capex: 'Low', equipment: 'Basic vitals, ECG', governance: 'NMC/SMC MD/MBBS', note: 'Core anchor generating repeat cross-family footfall.' },
  { specialty: 'Paediatrics', phase: 'Launch (Wave 1)', demand: 'Very High', capex: 'Low–Moderate', equipment: 'ILR vaccine fridge, infant scale', governance: 'Cold-chain & dose checks', note: 'Highest family lifetime value and trust driver.' },
  { specialty: 'Diabetology & Metabolic Care', phase: 'Launch (Wave 1)', demand: 'Very High', capex: 'Moderate', equipment: 'HbA1c POC, monofilament, Doppler', governance: 'HbA1c protocol, hypo kit', note: 'Predictable 90-day recurring visit cycle.' },
  { specialty: 'Gynaecology & Obstetrics OPD', phase: 'Launch (Wave 1)', demand: 'High', capex: 'Moderate', equipment: 'Dedicated exam privacy, chaperone SOP', governance: 'PCPNDT N/A unless USG', note: 'Strong referrals for family and preventive health.' },
  { specialty: 'Dermatology', phase: 'Expand (Wave 2)', demand: 'High', capex: 'Moderate–High', equipment: 'Dermatoscope; lasers only later', governance: 'Informed consent & patch test', note: 'Add once core cashflow covers specialist room rent.' },
  { specialty: 'Orthopaedics', phase: 'Expand (Wave 2)', demand: 'High', capex: 'Low (OPD only)', equipment: 'Splint kit, X-ray partner tie-up', governance: 'Red-flag fracture escalation', note: 'Pairs seamlessly with physiotherapy expansion.' },
  { specialty: 'Physiotherapy', phase: 'Expand (Wave 2)', demand: 'Moderate–High', capex: 'Moderate', equipment: 'IFT, ultrasound, TENS, plinths', governance: 'Qualified BPT/MPT staff', note: 'Monetises morning low-traffic chambers effectively.' },
  { specialty: 'Non-Invasive Cardiology', phase: 'Expand (Wave 2)', demand: 'Moderate–High', capex: 'High (if Echo/TMT)', equipment: 'ECG initially; Echo/TMT later', governance: 'Strict emergency transfer SLA', note: 'Introduce initially via visiting clinic + partner diagnostics.' },
];

export const RISK_MATRIX = [
  { domain: 'Clinical & Diagnostic', risk: 'Missed red-flag deterioration (ACS, stroke, sepsis)', control: 'Mandatory nurse vitals triage, red-flag poster, ambulance MoU (<10 min SLA)', kpi: '100% emergency escalation review' },
  { domain: 'Medical Emergencies', risk: 'Anaphylaxis or syncope during injection/procedure', control: 'Stocked emergency trolley, expiry checklist weekly, quarterly BLS mock drill', kpi: 'Zero expired emergency drugs' },
  { domain: 'Infection Control', risk: 'Cross-infection in waiting lounge or exam room', control: 'HEPA/ventilation exchange, surface disinfectant logs, alcohol rubs at every desk', kpi: 'Weekly hand-hygiene compliance ≥90%' },
  { domain: 'Medication Safety', risk: 'Look-alike sound-alike or paediatric dose errors', control: 'Tall-man labelling, generic + dose double check, digital e-Rx interaction alerts', kpi: 'Zero dispensing error incidents' },
  { domain: 'Patient Identification', risk: 'Wrong prescription or lab sample assigned', control: 'Dual identifier check (Full Name + DOB/Phone) prior to phlebotomy & billing', kpi: 'Zero mislabelled samples' },
  { domain: 'Equipment Failure', risk: 'ECG/autoclave/vaccine fridge downtime', control: 'AMC contracts, daily temp logger alarm, backup glucometer/BP units', kpi: '≥98% critical uptime' },
  { domain: 'Staff Shortages', risk: 'Single-doctor or nurse absence disrupting OPD', control: 'Cross-trained front desk, pre-vetted locum doctor panel, structured SOP binder', kpi: '<3% cancelled sessions' },
  { domain: 'Data Security & Privacy', risk: 'EMR breach or unauthorised WhatsApp disclosures', control: 'Role-based logins, encrypted cloud backup, explicit DPDP consent logs', kpi: 'Zero unconsented disclosures' },
  { domain: 'Financial & Cash Flow', risk: 'Slower ramp-up draining working capital', control: '6-month OpEx buffer preserved intact, conservative revenue targets, monthly P&L review', kpi: 'Runway ≥6 months cash reserve' },
  { domain: 'Regulatory Compliance', risk: 'Lapsed BMW agreement or state licence renewal', control: 'Compliance calendar with 60-day advance alerts, annual CA & legal audit', kpi: '100% active permits on display' },
];

export const SOP_LIST = [
  { name: 'Appointment Scheduling & Slot Allocation', owner: 'Front Desk / EMR', clinicalApproval: false, detail: '15-min GP / 20-min specialist buffers; reserve 20% same-day acute walk-in slots.' },
  { name: 'Patient Registration & DPDP Consent', owner: 'Reception', clinicalApproval: false, detail: 'Verify mobile/ID, collect explicit consent for records & follow-up messages.' },
  { name: 'Dual-Identifier Verification', owner: 'Reception / Nurse', clinicalApproval: true, detail: 'Confirm full name + DOB/mobile before consultation, sample draw, or medication handover.' },
  { name: 'Clinical Triage & Vitals Recording', owner: 'Staff Nurse', clinicalApproval: true, detail: 'BP, pulse, SpO2, temp, weight, and red-flag screening before entering chamber.' },
  { name: 'Consultation & Chaperone Workflow', owner: 'Consulting Doctor', clinicalApproval: true, detail: 'Mandatory female chaperone offered for sensitive examinations; calm unhurried summary.' },
  { name: 'Infection Prevention & Surface Hygiene', owner: 'Nurse / Housekeeping', clinicalApproval: true, detail: 'Wipe couch between patients, daily sterilisation log, proper PPE for swabs/dressings.' },
  { name: 'Medicine Storage & Cold-Chain Logs', owner: 'Pharmacist / Nurse', clinicalApproval: true, detail: 'FEFO expiry tracking; 2°C–8°C temperature logged twice daily with escalation rule.' },
  { name: 'Clinical Documentation & e-Prescribing', owner: 'Consulting Doctor', clinicalApproval: true, detail: 'Complete diagnosis, allergies, generic molecule, dose, duration, and red-flag return advice.' },
  { name: 'Emergency Escalation & Transfer Protocol', owner: 'Duty Doctor / Nurse', clinicalApproval: true, detail: 'Immediate vitals stabilisation, oxygen/first aid, pre-arranged nearest hospital ambulance.' },
  { name: 'Billing, Receipts & Fee Transparency', owner: 'Front Desk', clinicalApproval: false, detail: 'Itemised digital/GST-compliant invoice matching displayed rate card; UPI/card/cash options.' },
  { name: 'Complaints & Service Recovery', owner: 'Clinic Administrator', clinicalApproval: false, detail: 'Acknowledge within 24 hrs, escalate clinical grievances to Medical Director immediately.' },
  { name: 'Biomedical Waste Segregation & Handover', owner: 'Nurse / Housekeeping', clinicalApproval: true, detail: '4-colour bins weighed, barcoded, and logged daily with authorised CBWTF pickup.' },
  { name: 'Daily Closing, Cash Reconciliation & Security', owner: 'Administrator', clinicalApproval: false, detail: 'Reconcile UPI/card/cash ledger, back up EMR sync, secure drug fridge & lock sharps zone.' },
];

export const DIGITAL_STACK = [
  { layer: 'Electronic Medical Records (EMR)', toolType: 'ABDM-ready cloud clinic SaaS', estCostMonthly: '₹2,500–₹6,000', security: 'Role-based access, TLS/AES-256, audit logs', benefit: 'Structured longitudinal records & faster repeat visits.' },
  { layer: 'Scheduling & Queue Display', toolType: 'Integrated booking + token screen', estCostMonthly: 'Included / ₹1,000', security: 'Minimal waiting-room PII (initials/token only)', benefit: 'Cuts perceived wait anxiety and front-desk calls.' },
  { layer: 'Digital Prescriptions (e-Rx)', toolType: 'SNOMED/ABDM-friendly templates', estCostMonthly: 'Included in EMR', security: 'Doctor digital signature + reg number stamp', benefit: 'Eliminates handwriting errors and speeds pharmacy fill.' },
  { layer: 'Billing & Accounting', toolType: 'UPI/POS + Tally/Zoho Books export', estCostMonthly: '₹1,200–₹2,500', security: 'Dual-entry reconciliation, immutable invoice IDs', benefit: 'Leakage control and effortless GST/CA audits.' },
  { layer: 'Patient Communication', toolType: 'Official WhatsApp Business API', estCostMonthly: '₹1,500–₹3,500', security: 'Explicit DPDP opt-in, zero promo spam', benefit: 'Reduces no-shows by 25–40% via automated reminders.' },
  { layer: 'Teleconsultation', toolType: 'MoHFW-compliant video module', estCostMonthly: '₹1,000–₹2,000', security: 'Encrypted stream, recorded consent notice', benefit: 'Monetises follow-up report reviews for remote patients.' },
  { layer: 'Lab & Pharmacy Integration', toolType: 'HL7/FHIR or API bridge', estCostMonthly: '₹1,500–₹4,000', security: 'Signed PDF delivery, encrypted API tokens', benefit: 'Auto-attaches pathology trends directly inside chart.' },
  { layer: 'Cybersecurity & Backups', toolType: 'Endpoint protection + 2FA + Wi-Fi VLAN', estCostMonthly: '₹1,000–₹2,000', security: 'Separate guest vs clinical Wi-Fi, 3-2-1 backup', benefit: 'Prevents ransomware disruption of daily OPD.' },
];

export const PARTNERSHIPS_DATA = [
  { partner: 'Tertiary / Multi-Speciality Hospitals', structure: 'Non-commission clinical transfer MoU for emergencies & inpatient admissions', financialNote: 'Zero referral fees; value comes from seamless reciprocal follow-up trust', kpi: '<15 min emergency acceptance SLA' },
  { partner: 'Diagnostic Laboratories (NABL)', structure: 'Transparent service-level agreement for outsourced sample processing', financialNote: 'Published B2B lab processing cost with patient-visible billing transparency', kpi: '≥95% same-day report turnaround' },
  { partner: 'Independent Pharmacies', structure: 'Co-located licensed lease OR independent walk-out e-Rx fulfillment', financialNote: 'Fixed fair market rent or internal licensed unit—never prescription cuts', kpi: '≥98% essential molecule availability' },
  { partner: 'Local Employers & IT Offices', structure: 'Annual corporate preventive check-up & employee OPD retainer', financialNote: 'Per-employee package pricing billed transparently to employer HR', kpi: 'Annual renewal rate ≥75%' },
  { partner: 'Insurers & TPAs (OPD Riders)', structure: 'Cashless outpatient empanelment for approved diagnostic/OPD plans', financialNote: 'Standardised negotiated tariffs; factor 15–30 day receivable cycle', kpi: '<10% claim query/rejection rate' },
  { partner: 'Home Healthcare Providers', structure: 'Co-branded elderly nursing, physio, and home phlebotomy visits', financialNote: 'Revenue share on actual clinical service delivered under written protocol', kpi: '≥90% on-time arrival rate' },
  { partner: 'Community & RWA Organisations', structure: 'Monthly preventive health literacy sessions & screening awareness camps', financialNote: 'Allocated inside ethical marketing budget; free educational value', kpi: 'Convert organic trust into family registrations' },
  { partner: 'Academic / CME Medical Bodies', structure: 'Local continuing medical education & case-review circles', financialNote: 'Minimal venue cost; builds peer respect among specialists', kpi: '2–4 quarterly visiting specialist introductions' },
];

export const EXPANSION_ROADMAP = [
  { year: 'Year 1', stage: 'Stabilise Flagship Unit', sites: '1', focus: 'Reach break-even by Month 8–12, achieve ≥4.6 patient satisfaction, complete ABDM HFR/HPR & SOP audits.', funding: 'Initial equity / promoter capital', safeguard: 'Zero expansion until operating cashflow is positive ≥3 months.' },
  { year: 'Year 2', stage: 'Deepen Share of Wallet', sites: '1 (+ Corporate Desk)', focus: 'Add Wave 2 visiting specialists, chronic-care annual plans, corporate health contracts, and home collection.', funding: 'Internal retained earnings', safeguard: 'Quarterly clinical outcome & antibiotic-stewardship audit.' },
  { year: 'Year 3', stage: 'Hub-and-Spoke Launch', sites: '2–3', focus: 'Open 1–2 lean 650–900 sq ft neighbourhood spokes feeding specialist/diagnostic volume to Flagship Hub.', funding: 'Cashflow + modest equipment debt', safeguard: 'Centralised Medical Director oversight & unified EMR.' },
  { year: 'Year 4', stage: 'Cluster Scale & Systems', sites: '4–5', focus: 'Centralise HR credentialing, procurement bulk rates, automated follow-up desk, and TPA empanelments.', funding: 'Bank term loan or strategic angel equity', safeguard: 'Standardised SOP scoring across every spoke quarterly.' },
  { year: 'Year 5', stage: 'Regional Network / Managed Franchise', sites: '6–10', focus: 'Selective doctor-partner JV or brand-and-SOP-licensed model only after 3+ consecutive profitable clinics.', funding: 'Series A / healthcare PE / JV capital', safeguard: 'Retain strict clinical quality veto & trademark control.' },
];

export function buildTailoredPrompt(moduleId: number, config: ClinicConfig): string {
  const city = CITIES.find((c) => c.id === config.cityId) ?? CITIES[0];
  const model = CLINIC_MODELS.find((m) => m.id === config.modelId) ?? CLINIC_MODELS[0];
  const mod = MODULES_LIST.find((m) => m.id === moduleId);
  const rooms = Math.max(1, Math.min(6, Math.round(config.areaSqFt / 360)));

  const common = `Location: ${city.city}, ${city.state} | Clinic Model: ${model.name} | Budget: ₹${config.budgetLakhs} Lakhs | Area: ${config.areaSqFt} sq ft | Rooms: ${rooms} | Ownership: ${config.ownership} | Target Patients: ${config.targetPopulation} | Pharmacy: ${config.includePharmacy ? 'Yes' : 'No'} | Sample Collection/Lab: ${config.includeLabCollection ? 'Yes' : 'No'}.`;

  if (moduleId === 0) {
    return `MASTER PROMPT: STARTING A SUCCESSFUL HEALTHCARE CLINIC\n\nAct as a team of five experts: Healthcare Business Consultant, Medical Director, Healthcare Financial Analyst, Hospital Operations Specialist, and Healthcare Marketing Strategist.\n\nObjective: Plan, establish, launch, and scale a profitable, patient-centric outpatient clinic in India.\n\nRequirements:\n${common}\n\nDeliver a complete report covering:\nPart A: Strategy (market opportunity, competitive analysis, ideal model, customer segments, UVP)\nPart B: Infrastructure (location, floor plan, equipment, technology/ABDM, renovation budget)\nPart C: Clinical Operations (specialities, staffing, patient flow, clinical governance, SOPs)\nPart D: Financial Planning (CapEx, OpEx, revenue projections, cash flow, break-even, 5-year profitability)\nPart E: Business Development (branding, ethical marketing, patient acquisition, partnerships, retention)\nPart F: Execution (regulatory checklist tailored to ${city.state}, 180-day launch roadmap, risk assessment, launch readiness, 5-year expansion strategy).\n\nExplicitly distinguish verified official rules from planning estimates and comply with NMC ethical advertising and anti-referral-incentive rules.`;
  }

  return `${mod?.title ?? 'Healthcare Clinic Module'}\n\nAct as a ${mod?.role ?? 'healthcare consultant'}.\n\nContext:\n${common}\n\nTask:\nProvide a practical, India-specific, structured deliverable for "${mod?.title}". Include realistic assumptions, clear tables, official regulatory distinctions (${city.registrationAct}; ${city.bmwAuthority}), ethical clinical safeguards, and clearly distinguish verified requirements from estimates.\n\nKey focus areas: ${mod?.keyDeliverables.join(', ')}.`;
}
