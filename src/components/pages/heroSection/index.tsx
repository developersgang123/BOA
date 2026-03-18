import { FaRegUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
    const navigate = useNavigate();

    const handleNavigation = (path: string) => {
        console.log(`Navigate to: ${path}`);
        navigate(path);
    };


    const heroData = {
        backgroundImage: "/banner-2.jpg",
        subtitle: "Built for Focused Growth",
        buttons: [
            { text: "Get Started", action: () => handleNavigation("/signup"), type: "primary" },
            { text: "Member Login", action: () => handleNavigation("/login"), type: "secondary", icon: true },
        ],
    };

    return (
        <div className="relative w-full overflow-hidden  font-sans bg-[#0B1118]">
            {/* Background Image */}
            <div className="absolute inset-0">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40"
                    style={{ backgroundImage: `url(${heroData.backgroundImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B1118] via-[#0B1118] to-[#0F2A24]" />
            </div>

            {/* Decorative Orbs */}
            <div className="absolute -top-24 -left-24 w-[300px] h-[300px] rounded-full bg-[#1F6B5B] opacity-30 blur-[60px]" />
            <div className="absolute bottom-[-120px] right-[-120px] w-[380px] h-[380px] rounded-full bg-[#C28F3C] opacity-25 blur-[70px]" />

            {/* Overlay */}
            <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-6 md:px-12 pt-[90px] pb-[90px]">
                <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-10 items-start md:items-center">
                    <div className="text-left flex flex-col gap-6">
                        <div className="inline-flex items-center gap-2 text-[#F3E9D2] text-xs uppercase tracking-[0.3em]">
                            <span className="w-8 h-[1px] bg-[#F3E9D2]" />
                            {heroData.subtitle}
                        </div>
                        <h1 className="text-[#F7F3EA] text-4xl md:text-6xl leading-[1.05] font-semibold font-serif">
                            <span className="block">Focused on</span>
                            <span className="block text-[#CFA85A]">Bitcoin, Oil & Agriculture</span>
                        </h1>
                        <p className="text-[#CAD3DF] text-base md:text-lg max-w-[520px]">
                            Build disciplined positions across three resilient markets with clear plans, transparent ranges, and
                            target returns designed for consistent growth.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 items-start">
                            <button
                                className="bg-[#CFA85A] text-[#0B1118] px-8 py-3 rounded-full font-medium tracking-wide hover:bg-[#B68F48] transition-colors"
                                onClick={heroData.buttons[0].action}
                            >
                                {heroData.buttons[0].text}
                            </button>
                            <button
                                className="flex items-center gap-3 text-[#F7F3EA] hover:text-white transition-colors"
                                onClick={heroData.buttons[1].action}
                            >
                                <span className="border border-[#F7F3EA] p-3 rounded-full text-lg">
                                    <FaRegUser />
                                </span>
                                <span className="text-base underline underline-offset-4">{heroData.buttons[1].text}</span>
                            </button>
                        </div>

                        <div className="flex items-center gap-6 text-[#9DB0C3] text-sm">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#1F6B5B]" />
                                24/7 Market Access
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#CFA85A]" />
                                Clear Target Returns
                            </span>
                        </div>
                    </div>

                    <div className="relative flex items-center justify-center md:justify-end mt-6 md:mt-0 pb-8">
                        <div className="w-full max-w-[480px] bg-[#111A23] border border-[#263342] rounded-[20px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                            <p className="text-xs uppercase tracking-[0.25em] text-[#7F8B99]">Market Focus</p>
                            <div className="mt-4 flex flex-col gap-4">
                                {[
                                    { name: "Bitcoin", desc: "Liquidity-driven strategies" },
                                    { name: "Oil", desc: "Energy cycles & momentum" },
                                    { name: "Agriculture", desc: "Project-based investments" },
                                ].map((item) => (
                                    <div key={item.name} className="flex items-center justify-between bg-[#0F1720] border border-[#1F2A36] rounded-[14px] px-4 py-3">
                                        <div>
                                            <p className="text-[#F7F3EA] text-base font-medium">{item.name}</p>
                                            <p className="text-[#7F8B99] text-xs">{item.desc}</p>
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-[#16212C] border border-[#263342] flex items-center justify-center text-[#CFA85A]">
                                            {item.name[0]}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 flex items-center justify-between text-xs text-[#7F8B99]">
                                <span>Structured Plans</span>
                                <span className="text-[#CFA85A]">Updated Weekly</span>
                            </div>
                        </div>
                        <div className="absolute -bottom-3 -left-6 w-[120px] h-[120px] rounded-[20px] bg-[#1A2B26] border border-[#27423B] items-center justify-center text-[#CFA85A] text-xs tracking-[0.2em] rotate-[-6deg] hidden sm:flex">
                            GROWTH
                        </div>
                    </div>
                </div>
            </div>

            {/* Font Import and Animations */}
            <style>
                {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap');

          .font-serif {
            font-family: 'Playfair Display', serif;
          }

          .font-sans {
            font-family: 'Space Grotesk', sans-serif;
          }
        `}
            </style>
        </div>
    );
}
