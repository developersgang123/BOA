import { motion } from 'framer-motion';
import Value from '../value';
import { useNavigate } from 'react-router-dom';

const Bitcoin = () => {
    const navigate = useNavigate()
    return (
        <>
            <div className="w-full h-[100vh] max-[650px]:w-[100%] relative flex justify-center items-center">
                {/* Video Background */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/cryptovideo.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Overlay */}
                <div className="absolute inset-0 bg-[#0B1118] opacity-80"></div>

                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="w-[60%] bg-[#111A23] border border-[#263342] p-[60px] flex flex-col items-center justify-center rounded-[18px] relative max-[650px]:w-[100%]"
                >
                    <div className="w-[100%] flex items-center flex-col justify-center">
                        <h1 className="text-[56px] w-[90%] text-[#F7F3EA] font-semibold max-w-[1000px] text-center max-[650px]:text-[36px] max-[650px]:w-full">
                            Bitcoin
                        </h1>
                        <p className='text-[#9DB0C3] text-center max-[650px]:w-full'>
                            Focused Bitcoin strategies designed for both beginners and experienced investors.
                        </p>
                    </div>
                </motion.div>
            </div>
            <section className="container mx-auto mt-[50px] mb-[50px] flex items-center justify-between max-[650px]:w-full max-[650px]:flex-col">
                <div className="w-1/2 max-[650px]:w-full p-[20px]">
                    <p className='text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]'>About Bitcoin</p>
                    <h1 className="text-[36px] font-semibold mb-6 text-[#F7F3EA]">Start Investing Confidently In Bitcoin</h1>
                    <p className="text-[15px] mb-6 text-[#9DB0C3]">
                        Bitcoin is a digital asset built on a decentralized network and secured by cryptography. Its transparent supply
                        schedule and global liquidity make it a unique asset class for long-term and tactical strategies.
                    </p>
                    <p className="text-[15px] mb-6 text-[#9DB0C3]">
                        At QuantumTrade, we simplify access to Bitcoin investments with clear plans, managed risk, and a focus on consistent returns.
                    </p>
                    <button className="bg-[#CFA85A] text-[#0B1118] px-6 py-3 rounded-full transition duration-300 hover:bg-[#B68F48]" onClick={() => navigate('/signup')}>
                        Start Membership now
                    </button>
                </div>

                {/* Image Section */}
                <div className="w-[40%] max-[650px]:w-full">
                    <img
                        src="/crypto.jpg"
                        alt="Bitcoin investment"
                        className="rounded-[16px] border border-[#263342] shadow-lg"
                    />
                </div>
            </section>
            <Value />
        </>
    )
}

export default Bitcoin;
