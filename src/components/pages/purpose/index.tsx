import { motion } from "framer-motion";
import bgImage from '../../../assets/bgimage.jpg'
import frequncy from '../../../assets/frequency.jpg'
import explore from '../../../assets/explore.jpg'
import wealth from '../../../assets/wealth.jpg'

const Purpose = () => {
    return (
        <div className="w-full flex items-center justify-center overflow-hidden mt-[40px] bg-[#0B1118] text-white">
            <div className="w-[90%] flex justify-between max-[650px]:flex-col">
                <motion.div
                    className="flex flex-col w-[30%] font-bold max-[650px]:w-[100%]"
                    initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]">Our Purpose</p>
                    <p className="text-[46px] max-[650px]:text-[30px] text-[#F7F3EA] font-semibold">Focused markets. Clear growth paths.</p>
                    <p className="text-[14px] text-[#9DB0C3] mt-3 mb-4 font-normal">
                        We concentrate on Bitcoin, Oil, and Agriculture to deliver disciplined strategies with transparent targets.
                    </p>
                </motion.div>
                <div className="flex w-[60%] max-[650px]:flex-col max-[650px]:w-[100%]">
                    <div className="flex flex-col w-[50%] gap-[20px] max-[650px]:w-[100%]">
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col gap-[10px] items-center justify-center w-[320px] h-[400px] bg-[#111A23] border border-[#263342] rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.25)] max-[650px]:w-[100%] ">
                            <motion.div
                                whileHover={{ scale: 1.02, boxShadow: "0px 8px 15px rgba(0, 0, 0, 0.2)" }}
                                className="w-full h-[50%]">
                                <img src={explore} alt="" className="w-[100%] h-[100%] object-fill" />
                            </motion.div>
                            <div className="p-[20px] gap-[10px] h-[50%] flex flex-col items-center justify-center">
                                <p className="text-[22px] font-semibold max-[650px]:text-[20px] text-[#F7F3EA]">Bitcoin Focus</p>
                                <p className="text-center text-[12px] text-[#9DB0C3]">Participate in Bitcoin strategies designed for consistent performance and clear targets.</p>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col gap-[10px] items-center justify-center w-[320px] h-[400px] bg-[#111A23] border border-[#263342] rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.25)] max-[650px]:w-[100%] ">
                            <motion.div
                                whileHover={{ scale: 1.02, boxShadow: "0px 8px 15px rgba(0, 0, 0, 0.2)" }}
                                className="w-full h-[50%]">
                                <img src={frequncy} alt="" className="w-[100%] h-[100%] object-fill" />
                            </motion.div>
                            <div className=" w-[100%] p-[20px] gap-[10px] h-[50%] flex flex-col items-center justify-center">
                                <p className="text-[22px] font-semibold max-[650px]:text-[20px] text-[#F7F3EA]">Energy Insights</p>
                                <p className="text-center text-[12px] text-[#9DB0C3]">Navigate Crude Oil cycles with structured trading and disciplined risk management.</p>
                            </div>
                        </motion.div>
                    </div>
                    <div className="flex flex-col w-[50%] gap-[20px] mt-[40px] max-[650px]:w-[100%]">
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col gap-[10px] items-center justify-center w-[320px] h-[400px] bg-[#111A23] border border-[#263342] rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.25)] max-[650px]:w-[100%]">
                            <motion.div
                                whileHover={{ scale: 1.02, boxShadow: "0px 8px 15px rgba(0, 0, 0, 0.2)" }}
                                className="w-full h-[50%]">
                                <img src={bgImage} alt="" className="w-[100%] h-[100%] object-fill" />
                            </motion.div>
                            <div className="p-[20px] gap-[10px] h-[50%] flex flex-col items-center justify-center">
                                <p className="text-[22px] font-semibold max-[650px]:text-[20px] text-[#F7F3EA]">Agriculture Projects</p>
                                <p className="text-center text-[12px] text-[#9DB0C3]">Access agricultural investments with defined timelines and transparent outcomes.</p>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col gap-[10px] items-center justify-center w-[320px] h-[400px] bg-[#111A23] border border-[#263342] rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.25)] max-[650px]:w-[100%]">
                            <motion.div
                                whileHover={{ scale: 1.02, boxShadow: "0px 8px 15px rgba(0, 0, 0, 0.2)" }}
                                className="w-full h-[50%]">
                                <img src={wealth} alt="" className="w-[100%] h-[100%] object-fill" />
                            </motion.div>
                            <div className="p-[20px] gap-[10px] h-[50%] flex flex-col items-center justify-center">
                                <p className="text-[22px] font-semibold max-[650px]:text-[20px] text-[#F7F3EA]">Risk Management</p>
                                <p className="text-center text-[12px] text-[#9DB0C3]">Clear allocation rules and disciplined execution to protect capital.</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Purpose
