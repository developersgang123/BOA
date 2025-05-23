import { FaRegUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { TypeAnimation } from "react-type-animation"

export default function HeroSection() {
    const navigate = useNavigate()
    const handleNavigation = (path: string) => {
        console.log(`Navigate to: ${path}`);
        navigate(path);
    };

    type ButtonType = 'primary' | 'secondary' | 'outline';
    interface HeroButton {
        text: string;
        action: () => void;
        type: ButtonType;
        icon?: boolean;
    }

    const heroData: {
        backgroundImage: string;
        subtitle: string;
        title: string[];
        buttons: HeroButton[];
        showLine: boolean;
    } = {
        backgroundImage: '/stocks.jpg',
        subtitle: 'Get on the right way',
        title: [
            'Financial Assistance\nWith True Purpose',
            'Grow Your Wealth With Us',
            'Expert Guidance For Investors'
        ],
        buttons: [
            { text: 'Login', action: () => handleNavigation('/login'), type: 'primary' },
            { text: 'Create account', action: () => handleNavigation('/signup'), type: 'secondary', icon: true }
        ],
        showLine: true
    };

    return (
        <div className="relative w-full h-screen overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(${heroData.backgroundImage})`
                }}
            />

            <div className="relative z-10 w-full h-full flex items-center justify-center flex-col bg-black bg-opacity-50">
                <div className="w-4/5 lg:w-3/5 h-4/5 flex flex-col justify-center px-4">

                    <div className="relative mb-4">
                        <h5 className="text-base lg:text-xl leading-7 font-normal text-white uppercase mt-5 font-sans">
                            {heroData.subtitle}
                        </h5>
                        {heroData.showLine && (
                            <div className="absolute top-3 left-48 lg:left-64 w-11 h-0.5 bg-white hidden lg:block" />
                        )}
                    </div>

                    <p className="text-5xl max-[650px]:text-[25px] leading-tight lg:leading-snug font-bold text-white mb-4 uppercase relative mt-10">
                        <TypeAnimation
                            sequence={[
                                heroData.title[0], 2000,
                                heroData.title[1], 2000,
                                heroData.title[2], 2000,
                                ''
                            ]}
                            speed={50}
                            style={{
                                fontFamily: 'Arimo, sans-serif',
                                display: 'inline-block',
                                color: 'white',
                                lineHeight: '3rem'
                            }}
                            repeat={Infinity}
                        />
                    </p>

                    <div className="w-full flex gap-8 mt-8 flex-col lg:flex-row items-start">
                        {heroData.buttons.map((button, index) => {
                            if (button.type === 'primary') {
                                return (
                                    <button
                                        key={index}
                                        className="px-10 py-3 text-lg rounded-lg mt-2 lg:text-xl bg-slate-700 text-white border-none cursor-pointer hover:bg-slate-600 transition-colors transform hover:scale-105 duration-300 w-fit"
                                        onClick={button.action}
                                        style={{
                                            animation: 'slideInUp 1s ease-out',
                                            fontFamily: 'Arimo, sans-serif'
                                        }}
                                    >
                                        {button.text}
                                    </button>
                                );
                            } else if (button.type === 'secondary') {
                                return (
                                    <div
                                        key={index}
                                        className="flex items-center gap-5 cursor-pointer transition-all duration-1000 opacity-100"
                                        onClick={button.action}
                                        style={{
                                            animation: 'slideInUp 1s ease-out 0.2s both'
                                        }}
                                    >
                                        {button.icon && (
                                            <span className="w-15 h-15 p-4 border border-white rounded-full text-white flex items-center justify-center text-2xl">
                                                <FaRegUser />
                                            </span>
                                        )}
                                        <p className="text-lg lg:text-xl text-white underline cursor-pointer" style={{ fontFamily: 'Arimo, sans-serif' }}>
                                            {button.text}
                                        </p>
                                    </div>
                                );
                            } else if (button.type === 'outline') {
                                return (
                                    <div
                                        key={index}
                                        className="px-5 py-4 flex items-center justify-center cursor-pointer border border-white w-52 hover:bg-white hover:text-black transition-all duration-300 group"
                                        onClick={button.action}
                                        style={{
                                            animation: 'slideInUp 1s ease-out'
                                        }}
                                    >
                                        <p className="text-lg lg:text-xl text-white group-hover:text-black cursor-pointer transition-colors" style={{ fontFamily: 'Arimo, sans-serif' }}>
                                            {button.text}
                                        </p>
                                    </div>
                                );
                            }
                            return null;
                        })}
                    </div>
                </div>
            </div>

            <style>
                {`
                @import url('https://fonts.googleapis.com/css2?family=Arimo:wght@400;700&display=swap');
                
                @keyframes slideInUp {
                    from {
                        transform: translateY(30px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
                
                /* Mobile responsive adjustments */
                @media (max-width: 900px) {
                    .hero-mobile-adjust h5::after {
                        left: 200px !important;
                    }
                    
                    .hero-mobile-adjust h1 {
                        font-size: 2.25rem !important;
                        line-height: 3rem !important;
                    }
                    
                    .hero-mobile-adjust .hero-button {
                        width: 200px;
                        height: 50px;
                        padding: 10px;
                    }
                }
                `}
            </style>
        </div>
    );
}