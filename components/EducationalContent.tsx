import React from 'react';
import { BookOpen, TrendingUp, ShieldCheck, AlertCircle } from 'lucide-react';

export const EducationalContent: React.FC = () => {
  return (
    <div className="mt-12 space-y-12">
      
      {/* ISR Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-blue-100 rounded-lg">
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">¿Qué es el ISR y cómo se calcula en 2027?</h2>
            <p className="text-slate-500 mt-1">Impuesto Sobre la Renta en México</p>
          </div>
        </div>
        
        <div className="prose prose-slate max-w-none text-slate-600">
          <p>
            El <strong>Impuesto Sobre la Renta (ISR)</strong> es una contribución directa que se aplica a las ganancias obtenidas durante el ejercicio fiscal. Para los trabajadores asalariados, este impuesto es retenido directamente por el empleador y reportado al SAT (Servicio de Administración Tributaria).
          </p>
          <h3 className="text-lg font-semibold text-slate-800 mt-4">El Proceso de Cálculo</h3>
          <p>
            El cálculo del ISR no es lineal; es progresivo. Esto significa que mientras más ganas, mayor es el porcentaje que pagas. El proceso se basa en las <strong>Tablas de ISR 2027</strong> publicadas en el Diario Oficial de la Federación (DOF).
          </p>
          <ol className="list-decimal pl-5 space-y-2 mt-2">
            <li><strong>Identificar el Ingreso Gravable:</strong> Se toma tu salario bruto y se restan los conceptos exentos de impuestos.</li>
            <li><strong>Ubicar el Rango:</strong> Se busca tu ingreso gravable en la tabla de ISR correspondiente a tu periodo de pago (semanal, quincenal o mensual).</li>
            <li><strong>Aplicar la Tasa:</strong> Se identifica el límite inferior, la cuota fija y el porcentaje excedente de tu rango.</li>
            <li><strong>Fórmula:</strong> <em>(Ingreso - Límite Inferior) × Porcentaje + Cuota Fija = ISR a Retener.</em></li>
          </ol>
        </div>
      </div>

      {/* IMSS Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-green-100 rounded-lg">
            <ShieldCheck className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Cuotas del IMSS: Tu Seguridad Social</h2>
            <p className="text-slate-500 mt-1">Instituto Mexicano del Seguro Social</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600">
          <p>
            Las cuotas del IMSS son las aportaciones tripartitas (Trabajador, Patrón y Estado) que garantizan tu acceso a la salud y prestaciones sociales. Como trabajador, se te descuenta una parte de tu salario para cubrir ciertos rubros.
          </p>
          <h3 className="text-lg font-semibold text-slate-800 mt-4">Conceptos que paga el trabajador:</h3>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li><strong>Enfermedades y Maternidad:</strong> Cubre atención médica y prestaciones en dinero.</li>
            <li><strong>Invalidez y Vida:</strong> Protección ante contingencias que te impidan trabajar.</li>
            <li><strong>Cesantía en Edad Avanzada y Vejez:</strong> Aportaciones para tu fondo de retiro (Afore).</li>
            <li><strong>Gastos Médicos para Pensionados:</strong> Cobertura futura.</li>
          </ul>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mt-4 flex gap-3">
            <AlertCircle className="w-6 h-6 text-slate-400 flex-shrink-0" />
            <p className="text-sm">
              <strong>Nota Importante:</strong> El Salario Base de Cotización (SBC) suele ser mayor a tu salario diario nominal, ya que integra prestaciones como aguinaldo y prima vacacional. Nuestra calculadora estima el IMSS basándose en un factor de integración estándar mínimo.
            </p>
          </div>
        </div>
      </div>

      {/* Subsidio Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-orange-100 rounded-lg">
            <BookOpen className="w-8 h-8 text-orange-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Subsidio para el Empleo 2027</h2>
            <p className="text-slate-500 mt-1">Apoyo para salarios bajos</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600">
          <p>
            El <strong>Subsidio para el Empleo</strong> es un beneficio fiscal diseñado para apoyar a los trabajadores con menores ingresos. Si tu salario es bajo, se aplica un crédito fiscal que reduce el ISR que te corresponde pagar.
          </p>
          <p className="mt-2">
            En 2027, este subsidio se calcula como el 15.02% del valor de la UMA mensual vigente ($535.65 MXN mensuales hasta $11,492.66 de ingreso gravable mensual; se actualizará en febrero en cuanto el INEGI publique la UMA 2027 en enero). Si el subsidio supera al ISR calculado, el remanente ya no se entrega en efectivo, sino que reduce el impuesto retenido a cero. Además, quienes perciben hasta el <strong>salario mínimo 2027</strong> ($348.12/día general o $462.91/día Zona Libre de la Frontera Norte) quedan <strong>exentos de retención de ISR y cuota obrera del IMSS</strong> conforme al Art. 96 de la LISR y Art. 36 de la LSS.
          </p>
        </div>
      </div>

    </div>
  );
};
