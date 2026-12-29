import React, { useEffect, useState } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';

export interface AffiliateProduct {
  id: string;
  url: string;
  title: string;
  description: string;
  badge?: string;
  image?: string;
}

/**
 * Productos de afiliado de Mercado Libre México.
 * Edita aquí el título y la descripción exacta de cada enlace meli.la.
 */
export const MELI_AFFILIATE_PRODUCTS: AffiliateProduct[] = [
  {
    id: 'prod-1',
    url: 'https://meli.la/2JnCD5Q',
    title: 'Monitor de Presión Arterial Digital (Baumanómetro Kit)',
    description: 'Automático y fácil de usar para llevar el control de tu salud en casa.',
    badge: 'Salud',
    image: '/products/monitor-presion.webp',
  },
  {
    id: 'prod-2',
    url: 'https://meli.la/2tyyuDb',
    title: 'Tarjeta PlayStation Store $300 MXN (Digital)',
    description: 'Entrega digital inmediata para juegos, suscripciones y complementos en PS Store.',
    badge: 'Gaming',
    image: '/products/psn-300.webp',
  },
  {
    id: 'prod-3',
    url: 'https://meli.la/22YBPB1',
    title: 'Tarjeta PlayStation Store $500 MXN (Digital)',
    description: 'Código digital al instante para recargar tu cartera de PlayStation Store.',
    badge: 'Gaming',
    image: '/products/psn-500.webp',
  },
  {
    id: 'prod-4',
    url: 'https://meli.la/2Fu8jWt',
    title: 'Mesa Plegable Portátil 1.80m Tipo Portafolio SelectShop',
    description: 'Rectangular, resistente y fácil de guardar. Ideal para fiestas, jardín o interior.',
    badge: 'Hogar',
    image: '/products/mesa-plegable.webp',
  },
  {
    id: 'prod-5',
    url: 'https://meli.la/2DWrJTK',
    title: 'Bocina Bluetooth JBL Go 5 Resistente al Agua IP68',
    description: 'Portátil y recargable con hasta 10 horas de batería. Llévala a cualquier lugar.',
    badge: 'Audio',
    image: '/products/jbl-go5.webp',
  },
  {
    id: 'prod-6',
    url: 'https://meli.la/1LdQLRp',
    title: 'Cargador Rápido 45W USB-C (Cable 2m) para Samsung',
    description: 'Carga rápida PD 45W compatible con Galaxy S24/S25/S26 Ultra y serie A.',
    badge: 'Celulares',
    image: '/products/cargador-45w.webp',
  },
  {
    id: 'prod-7',
    url: 'https://meli.la/1wW6XDp',
    title: 'Carpa Toldo Plegable 2x2m Impermeable Styrka Azul',
    description: 'Estructura reforzada y lona impermeable para reuniones, patio o negocio.',
    badge: 'Exterior',
    image: '/products/carpa-toldo.webp',
  },
];

interface AffiliateBannerProps {
  variant?: 'banner' | 'native';
  offset?: number;
  intervalMs?: number;
  className?: string;
}

export const AffiliateBanner: React.FC<AffiliateBannerProps> = ({
  variant = 'banner',
  offset = 0,
  intervalMs = 8000,
  className = '',
}) => {
  const total = MELI_AFFILIATE_PRODUCTS.length;
  const [index, setIndex] = useState<number>(
    () => (Math.floor(Math.random() * total) + offset) % total
  );
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, intervalMs, total]);

  const product = MELI_AFFILIATE_PRODUCTS[index];

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  if (variant === 'native') {
    return (
      <div
        className={`w-full my-6 bg-white rounded-xl border border-amber-200/80 shadow-sm overflow-hidden ${className}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 sm:p-5 bg-gradient-to-r from-amber-50/80 via-white to-yellow-50/50">
          <div className="flex items-start gap-3.5 min-w-0">
            {product.image ? (
              <img
                src={product.image}
                alt={product.title}
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-xl bg-white border border-slate-200 p-1 shrink-0 shadow-sm"
                loading="lazy"
              />
            ) : (
              <div className="p-2.5 rounded-xl bg-amber-300/90 text-slate-900 shrink-0 shadow-sm">
                <ShoppingBag className="w-5 h-5" />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                  {product.badge || 'Recomendado'}
                </span>
                <span className="text-[10px] text-slate-400">
                  Enlace de afiliado · Mercado Libre
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-slate-800 truncate">
                {product.title}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                {product.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            <a
              href={product.url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm px-4 py-2 rounded-lg shadow-sm transition-colors"
            >
              Ver en Mercado Libre
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between px-4 py-1.5 bg-slate-50 border-t border-slate-100">
          <button
            type="button"
            onClick={handlePrev}
            className="p-1 text-slate-400 hover:text-slate-700 transition-colors"
            aria-label="Producto anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {MELI_AFFILIATE_PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-5 bg-amber-500' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Ver producto ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="p-1 text-slate-400 hover:text-slate-700 transition-colors"
            aria-label="Siguiente producto"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Compact banner variant
  return (
    <div
      className={`w-full max-w-2xl mx-auto bg-white rounded-xl border border-amber-200/80 shadow-sm px-4 py-3 flex items-center justify-between gap-3 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center gap-3 min-w-0">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="w-11 h-11 object-contain rounded-lg bg-white border border-slate-200 p-0.5 shrink-0"
            loading="lazy"
          />
        ) : (
          <div className="p-2 rounded-lg bg-amber-300/90 text-slate-900 shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-[10px] text-slate-400 leading-none mb-1">
            Enlace de afiliado · Mercado Libre ({index + 1}/{total})
          </p>
          <p className="text-xs sm:text-sm font-bold text-slate-800 truncate">
            {product.title}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <a
          href={product.url}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="inline-flex items-center gap-1 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
        >
          Ver oferta
          <ExternalLink className="w-3 h-3" />
        </a>
        <button
          type="button"
          onClick={handleNext}
          className="p-1 text-slate-400 hover:text-slate-700 transition-colors"
          aria-label="Siguiente producto"
          title="Siguiente producto"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
