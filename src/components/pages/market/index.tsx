import TickerTap from '../../dashboard/layout/overview/Ticker-Tape';
import TradingViewWidget from '../../dashboard/layout/overview/TrandingViewWiddget';

const MarketSection = () => {
  return (
    <section className="w-full flex items-center justify-center bg-[#0B1118] py-[50px]">
      <div className="w-[90%] flex flex-col gap-[20px]">
        <div className="flex flex-col gap-2">
          <p className="text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]">Market View</p>
          <p className="text-[32px] text-[#F7F3EA] font-semibold max-[650px]:text-[26px]">Live Market Snapshot</p>
          <p className="text-[14px] text-[#9DB0C3] max-w-[700px]">
            Real-time ticker and a market screener to track Bitcoin, Oil, and Agriculture-related movements.
          </p>
        </div>
        <div className="w-full">
          <TickerTap colorTheme="dark" />
        </div>
        <div className="w-full bg-[#111A23] border border-[#263342] rounded-[16px] p-4">
          <TradingViewWidget width="100%" height={420} colorTheme="dark" />
        </div>
      </div>
    </section>
  );
};

export default MarketSection;
