import {
  ISR_TABLE_2026_MONTHLY,
  UMA_2026_DAILY,
  SUBSIDIO_2026_LIMIT,
  SUBSIDIO_2026_MONTHLY,
  MIN_WAGE_2027_GENERAL,
  MIN_WAGE_2027_BORDER,
} from '../constants';
import { CalculationResult, IsrBracket, Periodicity, TaxInputs, AguinaldoResult, PrimaVacacionalResult } from '../types';

export const getPeriodFactor = (period: Periodicity): number => {
  switch (period) {
    case Periodicity.WEEKLY: return 4.33; // Average weeks in a month
    case Periodicity.BIWEEKLY: return 2;
    case Periodicity.MONTHLY: return 1;
    default: return 1;
  }
};

export const getDaysInPeriod = (period: Periodicity): number => {
  switch (period) {
    case Periodicity.WEEKLY: return 7;
    case Periodicity.BIWEEKLY: return 15;
    case Periodicity.MONTHLY: return 30;
    default: return 30;
  }
};

// Helper to calculate monthly ISR and scale it back to the period
const calculateIsrForAmount = (taxableAmount: number, periodFactor: Periodicity): number => {
  if (taxableAmount <= 0) return 0;

  const factor = getPeriodFactor(periodFactor);
  // Normalize to Monthly for Table Lookup
  const monthlyTaxableIncome = taxableAmount * factor;

  const applicableBracket = ISR_TABLE_2026_MONTHLY.find(
    (b) => monthlyTaxableIncome >= b.lowerLimit && monthlyTaxableIncome <= b.upperLimit
  ) || ISR_TABLE_2026_MONTHLY[ISR_TABLE_2026_MONTHLY.length - 1];

  const surplus = monthlyTaxableIncome - applicableBracket.lowerLimit;
  const marginalTax = surplus * (applicableBracket.percent / 100);
  const monthlyIsr = marginalTax + applicableBracket.fixedQuota;

  // Scale ISR back to period
  return monthlyIsr / factor;
};

export const calculateTaxes = (inputs: TaxInputs): CalculationResult => {
  const { 
    grossSalary, 
    periodicity, 
    savingsFundPercent, 
    employerSavingsFundMatch,
    savingsBoxAmount, 
    otherDeductionsList, 
    imssOverride, 
    overtimeHours,
    holidaysWorked,
    sundaysWorked,
    aguinaldoDays = 15,
    vacationDays = 12,
    vacationPremiumPercent = 25,
    minWageZone = 'general',
  } = inputs;

  const daysInPeriod = getDaysInPeriod(periodicity);
  
  // --- 1. Calculate Daily Salary & Hourly Rate ---
  const dailySalary = grossSalary > 0 ? grossSalary / daysInPeriod : 0;
  const hourlyRate = dailySalary > 0 ? dailySalary / 8 : 0;

  // --- 2. Overtime Calculation ---
  let weeksInPeriod = 1;
  if (periodicity === Periodicity.BIWEEKLY) weeksInPeriod = 2;
  if (periodicity === Periodicity.MONTHLY) weeksInPeriod = 4.33;

  const doubleHourLimit = 9 * weeksInPeriod;
  const doubleHours = Math.min(overtimeHours, doubleHourLimit);
  const tripleHours = Math.max(0, overtimeHours - doubleHourLimit);

  const amountDouble = doubleHours * hourlyRate * 2;
  const amountTriple = tripleHours * hourlyRate * 3;
  const totalOvertimePay = amountDouble + amountTriple;

  const potentialExemption = amountDouble * 0.50;
  const exemptionCap = (5 * UMA_2026_DAILY) * weeksInPeriod;
  const exemptOvertime = Math.min(potentialExemption, exemptionCap);
  const taxableOvertime = totalOvertimePay - exemptOvertime;

  // --- 3. Holiday & Sunday Pay ---
  const holidayPay = holidaysWorked * dailySalary * 2; // Additional pay
  const sundayPremium = sundaysWorked * dailySalary * 0.25;
  const exemptSundayPremium = Math.min(sundayPremium, sundaysWorked * UMA_2026_DAILY);
  const taxableSundayPremium = sundayPremium - exemptSundayPremium;

  // --- 4. Minimum Wage Legal Exemption (Art. 96 LISR & Art. 36 LSS) ---
  const minWageDaily = minWageZone === 'border' ? MIN_WAGE_2027_BORDER : MIN_WAGE_2027_GENERAL;
  const isMinWageExempt = dailySalary > 0 && dailySalary <= minWageDaily + 0.01;

  // --- 5. Tax Calculation & Subsidio ---
  const taxableIncomeRegular = grossSalary + taxableOvertime + holidayPay + taxableSundayPremium;
  const rawIsrRegular = isMinWageExempt ? 0 : calculateIsrForAmount(taxableIncomeRegular, periodicity);
  
  // Calculate Subsidio al Empleo (proportional to periodicity based on monthly limit)
  const factor = getPeriodFactor(periodicity);
  const monthlyTaxableIncome = taxableIncomeRegular * factor;
  const monthlySubsidio = !isMinWageExempt && monthlyTaxableIncome <= SUBSIDIO_2026_LIMIT ? SUBSIDIO_2026_MONTHLY : 0;
  const periodSubsidio = monthlySubsidio / factor;
  
  // Apply subsidio to ISR (it can only reduce ISR to zero, no cash refund)
  const finalIsrRegular = isMinWageExempt ? 0 : Math.max(0, rawIsrRegular - periodSubsidio);

  // --- 6. IMSS Worker Contribution (Cuota Obrera) via SBC (Ley del Seguro Social) ---
  const integrationFactor = 1 + (aguinaldoDays / 365) + ((vacationDays * (vacationPremiumPercent / 100)) / 365);
  const maxSbcDaily = 25 * UMA_2026_DAILY;
  const sbcDaily = dailySalary > 0
    ? Math.min(Math.max(dailySalary * integrationFactor, minWageDaily), maxSbcDaily)
    : 0;

  let calculatedImss = 0;
  if (sbcDaily > 0 && !isMinWageExempt) {
    // Excedente de 3 UMAs (Enfermedad y Maternidad - obrero 0.40%)
    const excessThreeUmas = Math.max(0, sbcDaily - 3 * UMA_2026_DAILY) * 0.004;
    // Prestaciones en dinero (0.25%)
    const cashBenefits = sbcDaily * 0.0025;
    // Gastos médicos pensionados (0.375%)
    const medicalPensioners = sbcDaily * 0.00375;
    // Invalidez y vida (0.625%)
    const disabilityLife = sbcDaily * 0.00625;
    // Cesantía en edad avanzada y vejez (1.125%)
    const retirement = sbcDaily * 0.01125;

    const dailyImss = excessThreeUmas + cashBenefits + medicalPensioners + disabilityLife + retirement;
    calculatedImss = dailyImss * daysInPeriod;
  }

  const periodImss = imssOverride !== undefined && imssOverride !== null && !isNaN(imssOverride)
    ? imssOverride
    : calculatedImss;

  const otherDeductionsTotal = otherDeductionsList.reduce((sum, d) => sum + d.amount, 0);

  const periodSavingsFund = grossSalary * (savingsFundPercent / 100);
  const employerSavingsFund = employerSavingsFundMatch ? periodSavingsFund : 0;
  const totalDeductionsRegular = finalIsrRegular + periodImss + periodSavingsFund + savingsBoxAmount + otherDeductionsTotal;

  // --- 7. Net Results ---
  const totalIncome = grossSalary + totalOvertimePay + holidayPay + sundayPremium;
  const netRegular = totalIncome - totalDeductionsRegular;

  return {
    grossSalary,
    overtimePay: totalOvertimePay,
    taxableOvertime,
    exemptOvertime,

    holidayPay,
    sundayPremium,
    taxableSundayPremium,
    exemptSundayPremium,
    
    taxableIncomeRegular,
    
    isrRegular: finalIsrRegular,
    subsidioRegular: periodSubsidio,
    
    imss: Math.max(0, periodImss),
    sbcDaily,
    integrationFactor,
    isMinWageExempt,
    savingsFund: periodSavingsFund,
    employerSavingsFund: employerSavingsFund,
    savingsBox: savingsBoxAmount,
    otherDeductionsTotal,
    totalDeductionsRegular,
    
    netRegular: Math.max(0, netRegular),
    
    effectiveTaxRate: totalIncome > 0 ? (finalIsrRegular / totalIncome) * 100 : 0,
  };
};

export const calculateAguinaldo = (dailySalary: number, aguinaldoDays: number): AguinaldoResult => {
  if (dailySalary <= 0 || aguinaldoDays <= 0) return {
    aguinaldoPay: 0,
    exemptAguinaldo: 0,
    taxableAguinaldo: 0,
    isrAguinaldo: 0,
    netAguinaldo: 0
  };

  const aguinaldoPay = dailySalary * aguinaldoDays;
  const aguinaldoExemptionLimit = 30 * UMA_2026_DAILY;
  const exemptAguinaldo = Math.min(aguinaldoPay, aguinaldoExemptionLimit);
  const taxableAguinaldo = aguinaldoPay - exemptAguinaldo;
  
  // Simplified ISR calculation for aguinaldo.
  const isrAguinaldo = taxableAguinaldo * (ISR_TABLE_2026_MONTHLY[ISR_TABLE_2026_MONTHLY.length - 1].percent / 100);
  const netAguinaldo = aguinaldoPay - isrAguinaldo;

  return {
    aguinaldoPay,
    exemptAguinaldo,
    taxableAguinaldo,
    isrAguinaldo,
    netAguinaldo
  };
}

export const calculatePrimaVacacional = (dailySalary: number, vacationDays: number, vacationPremiumPercent: number): PrimaVacacionalResult => {
  if (dailySalary <= 0 || vacationDays <= 0) return {
    primaVacacionalPay: 0,
    exemptPrimaVacacional: 0,
    taxablePrimaVacacional: 0,
    isrPrimaVacacional: 0,
    netPrimaVacacional: 0
  };

  const salaryForVacationDays = dailySalary * vacationDays;
  const primaVacacionalPay = salaryForVacationDays * (vacationPremiumPercent / 100);
  const primaExemptionLimit = 15 * UMA_2026_DAILY;
  const exemptPrimaVacacional = Math.min(primaVacacionalPay, primaExemptionLimit);
  const taxablePrimaVacacional = primaVacacionalPay - exemptPrimaVacacional;

  // Simplified ISR calculation.
  const isrPrimaVacacional = taxablePrimaVacacional * (ISR_TABLE_2026_MONTHLY[ISR_TABLE_2026_MONTHLY.length - 1].percent / 100);
  const netPrimaVacacional = primaVacacionalPay - isrPrimaVacacional;

  return {
    primaVacacionalPay,
    exemptPrimaVacacional,
    taxablePrimaVacacional,
    isrPrimaVacacional,
    netPrimaVacacional
  };
}