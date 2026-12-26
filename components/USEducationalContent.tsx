import React from 'react';
import { BookOpen, HelpCircle, ShieldCheck, MapPin } from 'lucide-react';
import { US_STATES, getStateSlug } from '../services/usTaxService';

const StateLinksGrid: React.FC<{ isES: boolean }> = ({ isES }) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
    <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
      <MapPin className="w-5 h-5 text-blue-600" />
      {isES ? 'Calculadora de Salario Neto por Estado (USA)' : 'Paycheck Calculator by State (USA)'}
    </h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs sm:text-sm">
      {US_STATES.map((st) => (
        <a
          key={st.code}
          href={`/usa/${getStateSlug(st.name)}/`}
          className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors flex items-center justify-between"
        >
          <span className="truncate">{st.name}</span>
          <span className="text-[11px] text-slate-400 ml-1">{st.rate === 0 ? '0%' : `${(st.rate * 100).toFixed(1)}%`}</span>
        </a>
      ))}
    </div>
  </div>
);

export const USEducationalContent: React.FC<{ lang?: 'en' | 'es' }> = ({ lang = 'en' }) => {
  if (lang === 'es') {
    return (
      <div className="space-y-8 mt-12">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            Sobre esta Calculadora de Salario (USA)
          </h2>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-3">
            <p>
              Esta calculadora estima tu <strong>salario neto (Take-Home Pay)</strong> en Estados Unidos después de las retenciones federales del IRS, el impuesto estatal según el estado seleccionado y las contribuciones obligatorias de FICA para el año fiscal 2026.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Federal Income Tax (IRS):</strong> Impuesto progresivo calculado con los tramos federales oficiales 2026 y la deducción estándar (<em>Standard Deduction</em>: $16,100 soltero / $32,200 casado).
              </li>
              <li>
                <strong>State Income Tax:</strong> Varía por estado. Nueve estados como Texas, Florida, Washington, Nevada y Wyoming no cobran impuesto estatal sobre salarios (0%).
              </li>
              <li>
                <strong>FICA (Social Security y Medicare):</strong> Incluye <strong>6.2%</strong> de Social Security (hasta $184,500 anuales en 2026) y <strong>1.45%</strong> de Medicare (más 0.9% adicional para ingresos altos).
              </li>
              <li>
                <strong>401(k) Pre-tax:</strong> Tus aportaciones tradicionales al 401(k) se descuentan antes de calcular el impuesto federal y estatal, reduciendo tu base gravable.
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            Preguntas Frecuentes (USA)
          </h2>
          <div className="space-y-6 text-sm text-slate-600">
            <div>
              <h3 className="font-semibold text-slate-800 text-base mb-1">
                ¿Cuál es la diferencia entre Gross Pay y Net Pay?
              </h3>
              <p>
                <strong>Gross Pay</strong> es tu salario bruto antes de impuestos. <strong>Net Pay</strong> (o <em>Take-Home Pay</em>) es el dinero real que recibes en tu cuenta bancaria tras descontar Federal Tax, State Tax, Social Security, Medicare y deducciones como el 401(k).
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 text-base mb-1">
                ¿Por qué algunos estados muestran 0% de State Tax?
              </h3>
              <p>
                Estados como Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington y Wyoming no cobran impuesto estatal sobre salarios, por lo que solo se retiene el impuesto federal y FICA.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 text-base mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                ¿Aplica para empleados W-2 o contratistas 1099?
              </h3>
              <p>
                Esta estimación está pensada principalmente para empleados <strong>W-2</strong> (donde el empleador cubre la mitad de FICA). Si trabajas como contratista independiente (<strong>1099</strong>), debes considerar el <em>Self-Employment Tax</em> completo (15.3%).
              </p>
            </div>
          </div>
        </div>

        <StateLinksGrid isES={true} />
      </div>
    );
  }

  return (
    <div className="space-y-8 mt-12">
      {/* About US Tool */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          About This Paycheck Calculator (USA)
        </h2>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-3">
          <p>
            This calculator estimates your <strong>net pay (Take-Home Pay)</strong> in the United States after federal IRS withholdings, state income taxes based on your selected state, and mandatory FICA contributions for the 2026 tax year.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Federal Income Tax (IRS):</strong> Progressive tax calculated using official 2026 federal brackets and the <em>Standard Deduction</em> ($16,100 Single / $32,200 Married Filing Jointly).
            </li>
            <li>
              <strong>State Income Tax:</strong> Varies by state. States such as Texas, Florida, Washington, Nevada, and Wyoming do not levy a state income tax (0%), while others apply flat or progressive rates.
            </li>
            <li>
              <strong>FICA (Social Security & Medicare):</strong> Includes <strong>6.2%</strong> for Social Security (up to the $184,500 wage base in 2026) and <strong>1.45%</strong> for Medicare (plus an additional 0.9% for high earners).
            </li>
            <li>
              <strong>401(k) Pre-tax:</strong> Traditional 401(k) contributions are deducted before calculating federal and state income taxes, lowering your taxable income.
            </li>
          </ul>
        </div>
      </div>

      {/* US FAQ */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-blue-600" />
          Frequently Asked Questions (USA)
        </h2>
        <div className="space-y-6 text-sm text-slate-600">
          <div>
            <h3 className="font-semibold text-slate-800 text-base mb-1">
              What is the difference between Gross Pay and Net Pay?
            </h3>
            <p>
              <strong>Gross Pay</strong> is your total agreed salary before any taxes or deductions. <strong>Net Pay</strong> (or <em>Take-Home Pay</em>) is the actual amount deposited into your bank account after Federal Tax, State Tax, Social Security, Medicare, and pre-tax deductions like a 401(k).
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 text-base mb-1">
              Why do some states show 0% State Tax?
            </h3>
            <p>
              States including Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming do not charge a state personal income tax on wages, so only Federal Income Tax and FICA are withheld.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 text-base mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              Is this for W-2 employees or 1099 contractors?
            </h3>
            <p>
              This estimate is designed primarily for <strong>W-2</strong> employees (where your employer covers half of FICA). If you work as an independent contractor (<strong>1099</strong>), you must account for the full <em>Self-Employment Tax</em> (15.3%).
            </p>
          </div>
        </div>
      </div>

      <StateLinksGrid isES={false} />
    </div>
  );
};
