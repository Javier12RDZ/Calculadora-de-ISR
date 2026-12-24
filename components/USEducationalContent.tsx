import React from 'react';
import { BookOpen, HelpCircle, ShieldCheck } from 'lucide-react';

export const USEducationalContent: React.FC = () => {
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
              <strong>Federal Income Tax (IRS):</strong> Progressive tax calculated using current federal brackets and the <em>Standard Deduction</em> based on your filing status (<em>Single</em> or <em>Married Filing Jointly</em>).
            </li>
            <li>
              <strong>State Income Tax:</strong> Varies by state. States such as Texas, Florida, Washington, Nevada, and Wyoming do not levy a state income tax (0%), while others apply flat or progressive rates.
            </li>
            <li>
              <strong>FICA (Social Security & Medicare):</strong> Includes <strong>6.2%</strong> for Social Security (up to the annual wage base limit) and <strong>1.45%</strong> for Medicare (plus an additional 0.9% for high earners).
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
    </div>
  );
};
