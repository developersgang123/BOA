import { motion } from 'framer-motion';
import Value from '../value';
import { useNavigate } from 'react-router-dom';

const Agriculture = () => {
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
                    <source src="/video16.mp4" type="video/mp4" />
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
                            Agriculture
                        </h1>
                        <p className='text-[#9DB0C3] text-center max-[650px]:w-full'>
                            Agricultural investment opportunities built on real projects and steady demand.
                        </p>
                    </div>
                </motion.div>
            </div>
            <section className="container mx-auto mt-[50px] mb-[50px] flex items-center justify-between max-[650px]:w-full max-[650px]:flex-col">
                <div className="w-1/2 max-[650px]:w-full p-[20px]">
                    <p className='text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]'>About Agriculture</p>
                    <h1 className="text-[36px] font-semibold mb-6 text-[#F7F3EA]">Invest In Agricultural Growth</h1>
                    <p className="text-[15px] mb-6 text-[#9DB0C3]">
                        Agriculture supports global food demand and offers resilient long-term opportunities. Our approach focuses on projects
                        with clear timelines and measurable outcomes.
                    </p>
                    <p className="text-[15px] mb-6 text-[#9DB0C3]">
                        QuantumTrade helps you access agricultural investments with defined ranges and target returns, guided by experienced professionals.
                    </p>
                    <button className="bg-[#CFA85A] text-[#0B1118] px-6 py-3 rounded-full transition duration-300 hover:bg-[#B68F48]" onClick={() => navigate('/signup')}>
                        Start Membership now
                    </button>
                </div>

                {/* Image Section */}
                <div className="w-[40%] max-[650px]:w-full">
                    <img
                        src="/tour.jpg"
                        alt="Agriculture investment"
                        className="rounded-[16px] border border-[#263342] shadow-lg"
                    />
                </div>
            </section>
            <Value />
        </>
    )
}

export default Agriculture;
