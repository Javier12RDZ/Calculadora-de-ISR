import React from 'react';

export const PrivacyPolicy: React.FC<{ country?: 'MX' | 'US' }> = ({ country = 'MX' }) => {
  if (country === 'US') {
    return (
      <div className="bg-slate-100 p-8 rounded-xl border border-slate-200 text-sm text-slate-600 mt-12">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Privacy Policy</h2>
        <div className="space-y-4">
          <p>
            <strong>Last updated:</strong> {new Date().toLocaleDateString('en-US')}
          </p>
          <p>
            At <strong>NominaMX / US Paycheck Calculator</strong>, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we handle data when you visit our website.
          </p>
          <h3 className="font-semibold text-slate-800">1. Information We Collect</h3>
          <p>
            We do not collect personally identifiable information (such as your name, address, or Social Security Number) through our calculator. All salary and tax calculations are performed locally in your browser and are not stored on our servers.
          </p>
          <h3 className="font-semibold text-slate-800">2. Cookies and Advertising</h3>
          <p>
            We use cookies and similar technologies to improve your experience and analyze traffic (such as Google Analytics), as well as third-party advertising networks (such as Adsterra) to display ads.
          </p>
          <h3 className="font-semibold text-slate-800">3. Changes to This Policy</h3>
          <p>
            We may update our Privacy Policy from time to time. Any changes will be posted on this page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-100 p-8 rounded-xl border border-slate-200 text-sm text-slate-600 mt-8">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Política de Privacidad</h2>
      <div className="space-y-4">
        <p>
          <strong>Última actualización: Noviembre 2025</strong>
        </p>
        <p>
          En <strong>NominaMX</strong>, respetamos su privacidad y estamos comprometidos a protegerla mediante el cumplimiento de esta política.
        </p>
        
        <h3 className="font-semibold text-slate-800">1. Información que recopilamos</h3>
        <p>
          Nuestra calculadora funciona completamente en su navegador (lado del cliente). <strong>No almacenamos, guardamos ni transmitimos</strong> los datos salariales, montos o información personal que usted ingresa en los formularios a nuestros servidores. Los cálculos se realizan localmente en su dispositivo.
        </p>

        <h3 className="font-semibold text-slate-800">2. Cookies y Tecnologías de Rastreo</h3>
        <p>
          Utilizamos cookies y tecnologías similares para mejorar su experiencia y analizar nuestro tráfico. También utilizamos servicios de terceros, como Google AdSense y Google Analytics.
        </p>
        <ul className="list-disc pl-5">
          <li>
            <strong>Google AdSense:</strong> Utilizamos Google AdSense para mostrar anuncios. Google utiliza cookies para mostrar anuncios basados en las visitas anteriores del usuario a su sitio web o a otros sitios web. Los usuarios pueden inhabilitar la publicidad personalizada visitando la Configuración de anuncios de Google.
          </li>
        </ul>

        <h3 className="font-semibold text-slate-800">3. Uso de la Información</h3>
        <p>
          La información ingresada en la calculadora se utiliza exclusivamente para mostrarle los resultados de la estimación de impuestos en tiempo real. Estos datos se borran al cerrar o recargar la página.
        </p>

        <h3 className="font-semibold text-slate-800">4. Contacto</h3>
        <p>
          Si tiene preguntas sobre esta política de privacidad, puede contactarnos a través de los medios facilitados en este sitio web.
        </p>
      </div>
    </div>
  );
};
