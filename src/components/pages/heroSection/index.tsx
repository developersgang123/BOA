import { FaRegUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";

export default function HeroSection() {
    const navigate = useNavigate();

    const handleNavigation = (path: string) => {
        console.log(`Navigate to: ${path}`);
        navigate(path);
    };


    const heroData = {
        backgroundImage: "/banner-1.jpg",
        subtitle: "Welcome to",
        buttons: [
            { text: "Login", action: () => handleNavigation("/login"), type: "primary" },
            { text: "Create account", action: () => handleNavigation("/signup"), type: "secondary", icon: true },
        ],
        showLine: true,
    };

    return (
        <div className="relative w-full h-screen overflow-hidden font-sans">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heroData.backgroundImage})` }}
            />

            {/* Overlay */}
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center bg-black bg-opacity-60 px-4 text-center">
                <h5 className="text-white text-base md:text-xl uppercase tracking-widest mb-4 relative inline-block">
                    {heroData.subtitle}
                    {heroData.showLine && (
                        <span className="absolute left-full ml-4 top-1/2 transform -translate-y-1/2 w-16 h-0.5 bg-white hidden lg:inline-block"></span>
                    )}
                </h5>

                <h1 className="text-white text-3xl md:text-5xl font-bold uppercase leading-tight mb-6">
                    <TypeAnimation
                        sequence={[
                            "QuantumTrade",
                            2000,
                            "Trade Smart, Trade Secure",
                            2000,
                            "Grow with QuantumTrade",
                            2000,
                            "",
                        ]}
                        speed={50}
                        repeat={Infinity}
                        wrapper="span"
                        style={{ display: "inline-block" }}
                    />
                </h1>

                {/* CTA Buttons */}
                <div className="flex flex-col md:flex-row gap-6 mt-8 items-center">
                    {heroData.buttons.map((button, index) => {
                        const commonClasses =
                            "text-lg px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105";
                        if (button.type === "primary") {
                            return (
                                <button
                                    key={index}
                                    className={`bg-blue-600 text-white hover:bg-blue-500 ${commonClasses}`}
                                    onClick={button.action}
                                >
                                    {button.text}
                                </button>
                            );
                        } else if (button.type === "secondary") {
                            return (
                                <div
                                    key={index}
                                    className="flex items-center gap-4 cursor-pointer text-white hover:text-blue-400 transition-all duration-300"
                                    onClick={button.action}
                                >
                                    {button.icon && (
                                        <span className="border border-white p-3 rounded-full text-xl">
                                            <FaRegUser />
                                        </span>
                                    )}
                                    <p className="underline text-lg">{button.text}</p>
                                </div>
                            );
                        }
                        return null;
                    })}
                </div>
            </div>

            {/* Font Import and Animations */}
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
        `}
            </style>
        </div>
    );
}
