import React, { useState, useMemo, useEffect } from 'react';
import { DollarSign, MapPin, Wallet, Percent, ShieldCheck } from 'lucide-react';
import { CurrencyInput } from './CurrencyInput';
import { AdsterraBanner } from './AdsterraAd';
import {
  US_STATES,
  USPeriodicity,
  USFilingStatus,
  calculateUSTaxes,
  getStateSlug,
  getStateBySlug,
} from '../services/usTaxService';

const formatUSD = (val: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);

const US_STORAGE_KEY = 'nominamx_us_state';

export const USCalculator: React.FC<{ lang?: 'en' | 'es' }> = ({ lang = 'en' }) => {
  const isES = lang === 'es';
  const saved = useMemo(() => {
    try {
      const pathMatch = window.location.pathname.toLowerCase().match(/^\/usa\/([^/]+)\/?$/);
      const urlState = pathMatch ? getStateBySlug(pathMatch[1]) : undefined;
      const params = new URLSearchParams(window.location.search);
      if (params.get('c') === 'US') {
        return {
          stateCode: params.get('st') || urlState?.code || 'TX',
          periodicity: (params.get('p') as USPeriodicity) || USPeriodicity.BIWEEKLY,
          grossSalary: parseFloat(params.get('g') || '0') || 0,
          filingStatus: (params.get('fs') as USFilingStatus) || 'single',
          k401Percent: parseFloat(params.get('k') || '0') || 0,
        };
      }
      const raw = localStorage.getItem(US_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (urlState) {
        return { ...(parsed || {}), stateCode: urlState.code };
      }
      return parsed;
    } catch {
      return null;
    }
  }, []);

  const [stateCode, setStateCode] = useState<string>(saved?.stateCode ?? 'TX');
  const [periodicity, setPeriodicity] = useState<USPeriodicity>(saved?.periodicity ?? USPeriodicity.BIWEEKLY);
  const [grossSalary, setGrossSalary] = useState<number>(saved?.grossSalary ?? 0);
  const [filingStatus, setFilingStatus] = useState<USFilingStatus>(saved?.filingStatus ?? 'single');
  const [k401Percent, setK401Percent] = useState<number>(saved?.k401Percent ?? 0);

  useEffect(() => {
    try {
      localStorage.setItem(
        US_STORAGE_KEY,
        JSON.stringify({ stateCode, periodicity, grossSalary, filingStatus, k401Percent })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [stateCode, periodicity, grossSalary, filingStatus, k401Percent]);

  const result = useMemo(
    () =>
      calculateUSTaxes({
        grossSalary,
        periodicity,
        stateCode,
        filingStatus,
        k401Percent,
      }),
    [grossSalary, periodicity, stateCode, filingStatus, k401Percent]
  );

  const selectedState = US_STATES.find((s) => s.code === stateCode);

  const handleStateChange = (newCode: string) => {
    setStateCode(newCode);
    const st = US_STATES.find((s) => s.code === newCode);
    if (st) {
      const slug = getStateSlug(st.name);
      const newPath = `/usa/${slug}/`;
      if (window.location.pathname !== newPath) {
        window.history.replaceState(null, '', `${newPath}${window.location.search}`);
      }
      document.title = isES
        ? `Calculadora de Salario Neto ${st.name} 2026 | Impuestos y Taxes`
        : `${st.name} Paycheck Calculator 2026 | Tax Rate & Take-Home Pay`;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Inputs */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-blue-600" />
            {isES ? 'Ingresos y Estado (USA)' : 'Income & State (USA)'}
          </h2>

          <div className="space-y-5">
            {/* State Dropdown */}
            <div className="flex flex-col space-y-1">
              <label htmlFor="us-state-select" className="text-sm font-medium text-slate-600 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-600" />
                {isES ? 'Estado (State)' : 'State'}
              </label>
              <select
                id="us-state-select"
                value={stateCode}
                onChange={(e) => handleStateChange(e.target.value)}
                className="block w-full rounded-md border-slate-300 py-2.5 px-3 text-slate-900 bg-white ring-1 ring-slate-300 focus:ring-2 focus:ring-blue-600 focus:outline-none sm:text-sm transition-all"
              >
                {US_STATES.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.name} ({st.code}) {st.rate === 0 ? '— 0% State Tax' : `— ~${(st.rate * 100).toFixed(2)}%`}
                  </option>
                ))}
              </select>
            </div>

            {/* Periodicity Selector */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-slate-600">
                {isES ? 'Frecuencia de Pago (Pay Frequency)' : 'Pay Frequency'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.values(USPeriodicity).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriodicity(p)}
                    className={`py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-all ${
                      periodicity === p
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Gross Salary */}
            <CurrencyInput
              label={isES ? `Salario Bruto (${periodicity}) — USD` : `Gross Pay (${periodicity}) — USD`}
              value={grossSalary}
              onChange={setGrossSalary}
              placeholder={isES ? 'Ej. 3000' : 'e.g. 3000'}
            />

            {/* Filing Status */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-slate-600">
                {isES ? 'Estado Civil (Filing Status)' : 'Filing Status'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFilingStatus('single')}
                  className={`py-2 px-3 text-sm font-medium rounded-md transition-all ${
                    filingStatus === 'single'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {isES ? 'Soltero (Single)' : 'Single'}
                </button>
                <button
                  type="button"
                  onClick={() => setFilingStatus('married')}
                  className={`py-2 px-3 text-sm font-medium rounded-md transition-all ${
                    filingStatus === 'married'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {isES ? 'Casado (Jointly)' : 'Married Filing Jointly'}
                </button>
              </div>
            </div>

            {/* 401(k) Pre-tax */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-slate-600 flex items-center gap-1.5">
                <Percent className="w-4 h-4 text-slate-500" />
                {isES ? 'Aportación 401(k) Pre-tax (%)' : '401(k) Pre-tax Contribution (%)'}
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={k401Percent === 0 ? '' : k401Percent}
                onChange={(e) => setK401Percent(parseFloat(e.target.value) || 0)}
                placeholder="0"
                className="block w-full rounded-md border-slate-300 px-3 py-2 text-slate-900 ring-1 ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-none sm:text-sm transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Dashboard */}
      <div className="lg:col-span-7 space-y-6">
        {/* Hero Net Pay Card */}
        <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-blue-100 text-sm font-medium uppercase tracking-wider">
                {isES ? `Salario Neto Estimado (${periodicity})` : `Estimated Net Pay (${periodicity})`}
              </p>
              <p className="text-4xl sm:text-5xl font-extrabold mt-1">
                {formatUSD(result.netPay)}
              </p>
              <p className="text-blue-200 text-xs mt-2">
                {selectedState ? `${selectedState.name} (${selectedState.code})` : stateCode} · {isES ? 'Tasa efectiva de impuestos' : 'Effective tax rate'}: {result.effectiveTaxRate.toFixed(1)}%
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 min-w-[180px]">
              <p className="text-xs text-blue-100 uppercase font-medium">
                {isES ? 'Total Deducciones' : 'Total Deductions'}
              </p>
              <p className="text-2xl font-bold text-red-200 mt-1">
                -{formatUSD(result.totalDeductions)}
              </p>
            </div>
          </div>
        </div>

        {/* Summary Table + Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">
              {isES ? 'Salario Bruto y Neto por Periodo' : 'Gross & Net Pay by Period'}
            </h3>
            <div className="w-full">
              <div className="grid grid-cols-3 text-[11px] font-semibold text-slate-400 uppercase pb-1.5 border-b border-slate-100">
                <span>{isES ? 'Periodo' : 'Period'}</span>
                <span className="text-right">{isES ? 'Bruto' : 'Gross'}</span>
                <span className="text-right">{isES ? 'Neto' : 'Net'}</span>
              </div>
              <div className="divide-y divide-slate-50 text-xs">
                {[
                  { label: isES ? 'Por Hora' : 'Hourly', div: 2080 },
                  { label: isES ? 'Por Día' : 'Daily', div: 260 },
                  { label: isES ? 'Semanal' : 'Weekly', div: 52 },
                  { label: isES ? 'Bisemanal' : 'Bi-weekly', div: 26 },
                  { label: isES ? 'Mensual' : 'Monthly', div: 12 },
                  { label: isES ? 'Anual' : 'Annual', div: 1 },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-3 py-2">
                    <span className="text-slate-600 font-medium">{row.label}</span>
                    <span className="text-right text-slate-700">{formatUSD(result.annualGross / row.div)}</span>
                    <span className="text-right font-semibold text-green-600">{formatUSD(result.annualNet / row.div)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              {isES ? `Desglose de Impuestos (${periodicity})` : `Tax & Deduction Breakdown (${periodicity})`}
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">{isES ? 'Salario Bruto' : 'Gross Pay'}</span>
                <span className="font-semibold text-slate-800">{formatUSD(result.grossPay)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Federal Income Tax (IRS)</span>
                <span className="font-medium text-red-600">-{formatUSD(result.federalTax)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">State Income Tax ({stateCode})</span>
                <span className="font-medium text-orange-600">-{formatUSD(result.stateTax)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Social Security (6.2%)</span>
                <span className="font-medium text-blue-600">-{formatUSD(result.socialSecurity)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Medicare (1.45%)</span>
                <span className="font-medium text-blue-600">-{formatUSD(result.medicare)}</span>
              </div>
              {result.k401 > 0 && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-600">401(k) Pre-tax</span>
                  <span className="font-medium text-purple-600">-{formatUSD(result.k401)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 font-bold text-base">
                <span className="text-slate-800">Net Pay</span>
                <span className="text-green-600">{formatUSD(result.netPay)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ad Unit */}
        <div className="my-6">
          <AdsterraBanner
            adKey="2a27ed484f7971063ef0733255226657"
            width={728}
            height={90}
            className="hidden md:flex"
          />
          <AdsterraBanner
            adKey="f7cef9e5397794027f949ff453b3ec31"
            width={300}
            height={250}
            className="flex md:hidden"
          />
        </div>

        {/* Annual Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Wallet className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase">
                {isES ? 'Ingreso Neto Anual (Estimado)' : 'Estimated Annual Net Pay'}
              </p>
              <p className="text-lg font-bold text-slate-800">{formatUSD(result.annualNet)}</p>
              <p className="text-[11px] text-slate-400 mt-1">
                {isES ? 'Bruto anual' : 'Annual Gross'}: {formatUSD(result.annualGross)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
