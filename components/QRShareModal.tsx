import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, X, Copy, Check, Download } from 'lucide-react';

interface QRShareModalProps {
  url: string;
  country: 'MX' | 'US';
  onClose: () => void;
}

export const QRShareModal: React.FC<QRShareModalProps> = ({ url, country, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const isUS = country === 'US';

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        url,
        {
          width: 220,
          margin: 2,
          color: {
            dark: '#1e293b',
            light: '#ffffff',
          },
        },
        (err) => {
          if (err) console.error('QR generation error:', err);
        }
      );
    }
  }, [url]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `calculadoradesalarioneto-${country.toLowerCase()}-qr.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-sm w-full p-6 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-blue-50 rounded-lg">
            <QrCode className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">
            {isUS ? 'Open on Mobile (QR)' : 'Abrir en Celular (QR)'}
          </h3>
        </div>

        <p className="text-xs text-slate-500 mb-4">
          {isUS
            ? 'Scan this QR code to open the calculator on your phone with your current numbers pre-loaded.'
            : 'Escanea este código QR para abrir la calculadora en tu celular con los datos que ingresaste.'}
        </p>

        <div className="flex justify-center bg-slate-50 p-4 rounded-xl border border-slate-100 mb-4">
          <canvas ref={canvasRef} />
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            {copied ? (isUS ? 'Copied!' : '¡Copiado!') : (isUS ? 'Copy Link' : 'Copiar Enlace')}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            {isUS ? 'Download QR' : 'Descargar QR'}
          </button>
        </div>
      </div>
    </div>
  );
};
