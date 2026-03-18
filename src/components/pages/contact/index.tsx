import { motion } from 'framer-motion';
import React from 'react';
import bgImage from '../../../assets/bgimage.jpg'
import { FaLocationDot } from "react-icons/fa6";
import { FaEnvelope } from 'react-icons/fa';
import Value from '../value';

const Contact: React.FC = () => {
    return (
        <div className='w-full'>
            <div className="w-full h-[100vh] max-[650px]:w-[100%] bg-cover bg-center bg-no-repeat relative flex justify-center items-center " style={{ backgroundImage: `url(${bgImage})` }}>
                <div className="absolute inset-0 bg-[#0B1118] opacity-80"></div>
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="w-[60%] bg-[#111A23] border border-[#263342] p-[60px] flex flex-col items-center justify-center rounded-[18px] relative max-[650px]:w-[100%]">
                    <div className="w-[100%] flex items-center flex-col justify-center">
                        <h1 className="text-[56px] w-[90%] text-[#F7F3EA] font-semibold max-w-[1000px] text-center max-[650px]:text-[36px]">
                            Contact Us
                        </h1>
                        <p className='text-[#9DB0C3] text-center'>Do you have any queries or suggestions? Please contact us about all enquiries using the form below.</p>
                    </div>
                </motion.div>
            </div>
            <section className="container mx-auto mt-12 flex items-center justify-between max-[650px]:flex-col max-[650px]:gap-[20px] ">
                <div className="w-1/2 max-[650px]:w-full max-[650px]:p-[20px]">
                    <p className='text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]'>Let's Talk</p>
                    <h1 className="text-4xl font-semibold mb-4 text-[#F7F3EA]">Get in Touch.</h1>
                    <p className="text-[15px] mb-8 text-[#9DB0C3]">
                        Having troubles, suggestions or information you would like to share? Drop a message.
                    </p>
                    <div className="space-y-4 max-[650px]:w-full" >
                        <div className="flex items-center gap-[10px]">
                            <span className='w-[40px] h-[40px] rounded-full bg-[#0F1720] border border-[#263342] flex items-center justify-center '>
                                <FaLocationDot className='text-[#CFA85A] text-[18px]' />
                            </span>
                            <span className="material-icons text-lg mr-2">
                                <p className='text-[18px] font-semibold text-[#F7F3EA]'>Head Office:</p>
                                <p className='text-[#9DB0C3]'>55 Roman Way Hanham, Bristol, United Kingdom.</p>
                            </span>
                        </div>
                        <div className="flex items-center gap-[10px]">
                            <span className='w-[40px] h-[40px] rounded-full bg-[#0F1720] border border-[#263342] flex items-center justify-center '>
                                <FaEnvelope className='text-[#CFA85A] text-[18px]' />
                            </span>
                            <span className="material-icons text-lg mr-2">
                                <p className='text-[18px] font-semibold text-[#F7F3EA]'>Email Us:</p>
                                <p className='text-[#9DB0C3]'>QuantumTradehq@gmail.com</p>
                            </span>
                        </div>
                    </div>
                </div>

                <div className="w-1/2 max-[650px]:w-full">
                    <img
                        src="/customer.jpg"
                        alt="Customer support"
                        className="w-full h-auto rounded-[16px] border border-[#263342] shadow-lg"
                    />
                </div>
            </section>
            <Value />
        </div>

    );
};

export default Contact;
