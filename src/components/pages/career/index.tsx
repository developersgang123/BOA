import { motion } from 'framer-motion';
import React from 'react';
import bgImage from '../../../assets/bgimage.jpg'
import Value from '../value';

const CareerSection: React.FC = () => {
    return (
        <>
            <div className="w-full h-[100vh] max-[650px]:w-[100%] bg-cover bg-center bg-no-repeat relative flex justify-center items-center " style={{ backgroundImage: `url(${bgImage})` }}>
                <div className="absolute inset-0 bg-[#0B1118] opacity-80"></div>
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="w-[60%] bg-[#111A23] border border-[#263342] p-[60px] flex flex-col items-center justify-center rounded-[18px] relative max-[650px]:w-[100%]">
                    <div className="w-[100%] flex items-center flex-col justify-center">
                        <h1 className="text-[56px] w-[90%] text-[#F7F3EA] font-semibold max-w-[1000px] text-center max-[650px]:text-[36px] max-[650px]:w-full">
                            Join
                        </h1>
                        <h1 className="text-[56px] w-[90%] text-[#F7F3EA] font-semibold max-w-[1000px] text-center max-[650px]:text-[36px] max-[650px]:w-full">
                            QuantumTrade
                        </h1>
                        <p className='text-[#9DB0C3] text-center max-[650px]:w-full'>Help us build the future by empowering everyday people to generate income and control their wealth.</p>
                    </div>
                </motion.div>
            </div>
            <section className="container mx-auto mt-[50px] mb-[50px] flex items-center justify-between max-[650px]:w-full max-[650px]:flex-col">
                <div className="w-1/2 max-[650px]:w-full p-[20px]">
                    <p className='text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]'>Work With Us</p>
                    <h1 className="text-[36px] font-semibold mb-6 text-[#F7F3EA]">Become a QuantumTrade staff</h1>
                    <p className="text-[14px] mb-6 text-[#9DB0C3]">
                        At QuantumTrade , each of us is a captain of our spaceship and free to come up
                        with new ideas to improve our journey. We’re empowered to make decisions for
                        ourselves, for our team, and even for our leaders in order to innovate and build trust.
                        Join us in our mission to give our customers greater choice, independence, and opportunity.
                    </p>
                    <p className="text-[14px] mb-6 text-[#9DB0C3]">
                        Submit your application through our site. If your skills appear to be a good match for the role,
                        you’ll hear from us regarding next steps. If you don’t move forward in the process at this time,
                        there are always other opportunities!
                    </p>
                </div>

                {/* Image Section */}
                <div className="w-[40%] max-[650px]:w-full">
                    <img
                        src="/career.jpg"
                        alt="Investify Globe staff"
                        className="rounded-[16px] border border-[#263342] shadow-lg"
                    />
                </div>
            </section>
            <Value />
        </>

    );
};

export default CareerSection;
