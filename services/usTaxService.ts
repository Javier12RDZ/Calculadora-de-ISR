export enum USPeriodicity {
  WEEKLY = 'Weekly',
  BIWEEKLY = 'Bi-weekly',
  SEMIMONTHLY = 'Semi-monthly',
  MONTHLY = 'Monthly',
  ANNUAL = 'Annual',
}

export type USFilingStatus = 'single' | 'married';

export interface USStateTax {
  code: string;
  name: string;
  /** Effective/flat state income tax rate (e.g. 0.05 = 5%) */
  rate: number;
}

export const US_STATES: USStateTax[] = [
  { code: 'AL', name: 'Alabama', rate: 0.045 },
  { code: 'AK', name: 'Alaska', rate: 0 },
  { code: 'AZ', name: 'Arizona', rate: 0.025 },
  { code: 'AR', name: 'Arkansas', rate: 0.039 },
  { code: 'CA', name: 'California', rate: 0.075 },
  { code: 'CO', name: 'Colorado', rate: 0.044 },
  { code: 'CT', name: 'Connecticut', rate: 0.05 },
  { code: 'DE', name: 'Delaware', rate: 0.052 },
  { code: 'DC', name: 'District of Columbia', rate: 0.065 },
  { code: 'FL', name: 'Florida', rate: 0 },
  { code: 'GA', name: 'Georgia', rate: 0.0539 },
  { code: 'HI', name: 'Hawaii', rate: 0.072 },
  { code: 'ID', name: 'Idaho', rate: 0.05695 },
  { code: 'IL', name: 'Illinois', rate: 0.0495 },
  { code: 'IN', name: 'Indiana', rate: 0.03 },
  { code: 'IA', name: 'Iowa', rate: 0.038 },
  { code: 'KS', name: 'Kansas', rate: 0.052 },
  { code: 'KY', name: 'Kentucky', rate: 0.04 },
  { code: 'LA', name: 'Louisiana', rate: 0.03 },
  { code: 'ME', name: 'Maine', rate: 0.058 },
  { code: 'MD', name: 'Maryland', rate: 0.0475 },
  { code: 'MA', name: 'Massachusetts', rate: 0.05 },
  { code: 'MI', name: 'Michigan', rate: 0.0425 },
  { code: 'MN', name: 'Minnesota', rate: 0.068 },
  { code: 'MS', name: 'Mississippi', rate: 0.044 },
  { code: 'MO', name: 'Missouri', rate: 0.047 },
  { code: 'MT', name: 'Montana', rate: 0.055 },
  { code: 'NE', name: 'Nebraska', rate: 0.052 },
  { code: 'NV', name: 'Nevada', rate: 0 },
  { code: 'NH', name: 'New Hampshire', rate: 0 },
  { code: 'NJ', name: 'New Jersey', rate: 0.055 },
  { code: 'NM', name: 'New Mexico', rate: 0.049 },
  { code: 'NY', name: 'New York', rate: 0.06 },
  { code: 'NC', name: 'North Carolina', rate: 0.0425 },
  { code: 'ND', name: 'North Dakota', rate: 0.0195 },
  { code: 'OH', name: 'Ohio', rate: 0.035 },
  { code: 'OK', name: 'Oklahoma', rate: 0.0475 },
  { code: 'OR', name: 'Oregon', rate: 0.0875 },
  { code: 'PA', name: 'Pennsylvania', rate: 0.0307 },
  { code: 'RI', name: 'Rhode Island', rate: 0.0475 },
  { code: 'SC', name: 'South Carolina', rate: 0.054 },
  { code: 'SD', name: 'South Dakota', rate: 0 },
  { code: 'TN', name: 'Tennessee', rate: 0 },
  { code: 'TX', name: 'Texas', rate: 0 },
  { code: 'UT', name: 'Utah', rate: 0.0455 },
  { code: 'VT', name: 'Vermont', rate: 0.066 },
  { code: 'VA', name: 'Virginia', rate: 0.052 },
  { code: 'WA', name: 'Washington', rate: 0 },
  { code: 'WV', name: 'West Virginia', rate: 0.048 },
  { code: 'WI', name: 'Wisconsin', rate: 0.053 },
  { code: 'WY', name: 'Wyoming', rate: 0 },
];

export function getStateSlug(name: string): string {
  return name.toLowerCase().trim().replace(/\s+/g, '-');
}

export function getStateBySlug(slug: string): USStateTax | undefined {
  const normalized = slug.toLowerCase().replace(/\/+$/, '');
  return US_STATES.find((s) => getStateSlug(s.name) === normalized);
}

export function getUSPeriodsPerYear(periodicity: USPeriodicity): number {
  switch (periodicity) {
    case USPeriodicity.WEEKLY:
      return 52;
    case USPeriodicity.BIWEEKLY:
      return 26;
    case USPeriodicity.SEMIMONTHLY:
      return 24;
    case USPeriodicity.MONTHLY:
      return 12;
    case USPeriodicity.ANNUAL:
      return 1;
  }
}

interface TaxBracket {
  upTo: number;
  rate: number;
}

const FEDERAL_BRACKETS_SINGLE: TaxBracket[] = [
  { upTo: 12400, rate: 0.10 },
  { upTo: 50400, rate: 0.12 },
  { upTo: 105700, rate: 0.22 },
  { upTo: 201775, rate: 0.24 },
  { upTo: 256225, rate: 0.32 },
  { upTo: 640600, rate: 0.35 },
  { upTo: Infinity, rate: 0.37 },
];

const FEDERAL_BRACKETS_MARRIED: TaxBracket[] = [
  { upTo: 24800, rate: 0.10 },
  { upTo: 100800, rate: 0.12 },
  { upTo: 211400, rate: 0.22 },
  { upTo: 403550, rate: 0.24 },
  { upTo: 512450, rate: 0.32 },
  { upTo: 768700, rate: 0.35 },
  { upTo: Infinity, rate: 0.37 },
];

function computeProgressiveTax(taxableIncome: number, brackets: TaxBracket[]): number {
  if (taxableIncome <= 0) return 0;
  let tax = 0;
  let prevLimit = 0;
  for (const bracket of brackets) {
    if (taxableIncome <= prevLimit) break;
    const taxableInBracket = Math.min(taxableIncome, bracket.upTo) - prevLimit;
    tax += taxableInBracket * bracket.rate;
    prevLimit = bracket.upTo;
  }
  return tax;
}

export interface USTaxResult {
  grossPay: number;
  federalTax: number;
  stateTax: number;
  socialSecurity: number;
  medicare: number;
  k401: number;
  totalDeductions: number;
  netPay: number;
  annualGross: number;
  annualNet: number;
  effectiveTaxRate: number;
}

export function calculateUSTaxes(params: {
  grossSalary: number;
  periodicity: USPeriodicity;
  stateCode: string;
  filingStatus: USFilingStatus;
  k401Percent: number;
}): USTaxResult {
  const { grossSalary, periodicity, stateCode, filingStatus, k401Percent } = params;
  const periods = getUSPeriodsPerYear(periodicity);
  const annualGross = Math.max(0, grossSalary * periods);

  const clamped401k = Math.min(100, Math.max(0, k401Percent)) / 100;
  const annual401k = annualGross * clamped401k;

  const standardDeduction = filingStatus === 'married' ? 32200 : 16100;
  const federalTaxable = Math.max(0, annualGross - annual401k - standardDeduction);
  const brackets = filingStatus === 'married' ? FEDERAL_BRACKETS_MARRIED : FEDERAL_BRACKETS_SINGLE;
  const annualFederal = computeProgressiveTax(federalTaxable, brackets);

  // FICA (Social Security 6.2% up to $184,500 in 2026; Medicare 1.45% + 0.9% over threshold)
  const ssWageBase = 184500;
  const annualSS = Math.min(annualGross, ssWageBase) * 0.062;
  const additionalMedicareThreshold = filingStatus === 'married' ? 250000 : 200000;
  const annualMedicare =
    annualGross * 0.0145 + Math.max(0, annualGross - additionalMedicareThreshold) * 0.009;

  // State Income Tax
  const stateInfo = US_STATES.find((s) => s.code === stateCode);
  const stateRate = stateInfo ? stateInfo.rate : 0;
  const stateTaxable = Math.max(0, annualGross - annual401k);
  const annualState = stateTaxable * stateRate;

  const annualTotalDeductions = annualFederal + annualState + annualSS + annualMedicare + annual401k;
  const annualNet = Math.max(0, annualGross - annualTotalDeductions);
  const effectiveTaxRate =
    annualGross > 0 ? ((annualFederal + annualState + annualSS + annualMedicare) / annualGross) * 100 : 0;

  return {
    grossPay: grossSalary,
    federalTax: annualFederal / periods,
    stateTax: annualState / periods,
    socialSecurity: annualSS / periods,
    medicare: annualMedicare / periods,
    k401: annual401k / periods,
    totalDeductions: annualTotalDeductions / periods,
    netPay: annualNet / periods,
    annualGross,
    annualNet,
    effectiveTaxRate,
  };
}
