import React, { useEffect, useRef } from 'react';

interface BannerProps {
  adKey: string;
  width: number;
  height: number;
  className?: string;
}

export const AdsterraBanner: React.FC<BannerProps> = ({ adKey, width, height, className = '' }) => {
  const srcDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; overflow: hidden; }
        </style>
      </head>
      <body>
        <script>
          atOptions = {
            'key' : '${adKey}',
            'format' : 'iframe',
            'height' : ${height},
            'width' : ${width},
            'params' : {}
          };
        </script>
        <script data-cfasync="false" src="https://bauval.org/22/${adKey}"></script>
      </body>
    </html>
  `;

  return (
    <div className={`flex justify-center ${className}`}>
      <iframe
        title={`ad-${adKey}`}
        srcDoc={srcDoc}
        width={width}
        height={height}
        style={{ border: 'none', overflow: 'hidden', width: `${width}px`, height: `${height}px` }}
        scrolling="no"
      />
    </div>
  );
};

export const AdsterraNativeBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Avoid duplicate script injection in StrictMode
    if (container.querySelector('script[src*="0e14b166575864e245af5cb456f3f482"]')) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://bauval.org/21/0e14b166575864e245af5cb456f3f482';
    container.appendChild(script);
  }, []);

  return (
    <div ref={containerRef} className={`w-full my-6 ${className}`}>
      <div id="container-0e14b166575864e245af5cb456f3f482"></div>
    </div>
  );
};
