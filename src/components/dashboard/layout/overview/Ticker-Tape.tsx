import React, { useEffect, useRef } from 'react';

interface TickerSymbol {
  proName: string;
  title: string;
}

interface TickerTapProps {
  colorTheme?: 'light' | 'dark';
  height?: number;
  symbols?: TickerSymbol[];
}

const defaultSymbols: TickerSymbol[] = [
  { proName: 'NYMEX:CL1!', title: 'Crude Oil' },
  { proName: 'TVC:USOIL', title: 'US Oil' },
  { proName: 'TVC:UKOIL', title: 'Brent (UK Oil)' },
  { proName: 'COINBASE:BTCUSD', title: 'Bitcoin' },
  { proName: 'COINBASE:ETHUSD', title: 'Ethereum' },
  { proName: 'BINANCE:BNBUSDT', title: 'BNB' },
  { proName: 'BINANCE:SOLUSDT', title: 'Solana' },
  { proName: 'BINANCE:ADAUSDT', title: 'Cardano' },
  { proName: 'BINANCE:XRPUSDT', title: 'XRP' },
  { proName: 'BINANCE:DOGEUSDT', title: 'Dogecoin' },
  { proName: 'BINANCE:AVAXUSDT', title: 'Avalanche' },
];

const TickerTap: React.FC<TickerTapProps> = ({
  colorTheme = 'dark',
  height = 62,
  symbols = defaultSymbols,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scriptAddedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || scriptAddedRef.current) return;

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols,
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: 'adaptive',
      colorTheme,
      locale: 'en',
    });

    container.appendChild(script);
    scriptAddedRef.current = true;

    return () => {
      if (container) {
        container.innerHTML = '';
        scriptAddedRef.current = false;
      }
    };
  }, [colorTheme, symbols]);

  return (
    <div
      style={{
        height: `${height}px`,
        backgroundColor: colorTheme === 'dark' ? '#111A23' : '#F6F6F6',
        overflow: 'hidden',
        boxSizing: 'border-box',
        borderRadius: '8px',
        padding: '2px',
        width: '100%',
        border: colorTheme === 'dark' ? '1px solid #263342' : 'none',
      }}
    >
      <div
        ref={containerRef}
        className="tradingview-widget-container"
        style={{ height: '100%', width: '100%' }}
      >
        <div className="tradingview-widget-container__widget"></div>
      </div>
    </div>
  );
};

export default TickerTap;
