import React from 'react';
import { BookOpen, HelpCircle, ShieldCheck } from 'lucide-react';

export const USEducationalContent: React.FC = () => {
  return (
    <div className="space-y-8 mt-12">
      {/* About US Tool */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          Sobre esta herramienta (USA)
        </h2>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-3">
          <p>
            Esta calculadora estima tu <strong>salario neto (Take-Home Pay)</strong> en Estados Unidos después de aplicar las retenciones federales del IRS, impuestos estatales según el estado seleccionado y las contribuciones obligatorias de FICA para el año fiscal 2026.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Federal Income Tax (IRS):</strong> Impuesto progresivo calculado con los tramos federales vigentes y la deducción estándar (<em>Standard Deduction</em>) según tu estado civil (<em>Single</em> o <em>Married Filing Jointly</em>).
            </li>
            <li>
              <strong>State Income Tax:</strong> Varía según el estado. Estados como Texas, Florida, Washington, Nevada o Wyoming no cobran impuesto estatal sobre el ingreso (0%), mientras que otros aplican tasas fijas o progresivas.
            </li>
            <li>
              <strong>FICA (Social Security y Medicare):</strong> Incluye el <strong>6.2%</strong> de Social Security (hasta el tope salarial anual) y el <strong>1.45%</strong> de Medicare (más 0.9% adicional para ingresos altos).
            </li>
            <li>
              <strong>401(k) Pre-tax:</strong> Si aportas a un plan de retiro 401(k) tradicional, ese porcentaje se descuenta antes de calcular el impuesto federal y estatal, reduciendo tu base gravable.
            </li>
          </ul>
        </div>
      </div>

      {/* US FAQ */}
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
              El <strong>Gross Pay</strong> es tu salario bruto pactado antes de impuestos. El <strong>Net Pay</strong> (o <em>Take-Home Pay</em>) es el dinero real que llega a tu cuenta bancaria después de descontar Federal Tax, State Tax, Social Security, Medicare y deducciones como el 401(k).
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 text-base mb-1">
              ¿Por qué algunos estados muestran 0% de State Tax?
            </h3>
            <p>
              Estados como Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington y Wyoming no cobran impuesto estatal sobre salarios (<em>State Income Tax</em>), por lo que en esos estados solo se retiene el impuesto federal y FICA.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 text-base mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              ¿Aplica para empleados W-2 o contratistas 1099?
            </h3>
            <p>
              Esta estimación está pensada principalmente para empleados con formulario <strong>W-2</strong> (donde el empleador cubre la mitad de FICA). Si trabajas como contratista independiente (<strong>1099</strong>), debes considerar el <em>Self-Employment Tax</em> completo (15.3%).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
