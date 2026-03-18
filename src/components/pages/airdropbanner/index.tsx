import workSpace from '../../../assets/workplace.jpg'
import { motion } from "framer-motion";
const AirDropBanner = () => {
    return (
        <div className='bg-[#0B1118]' >
            <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full h-[300px]">
                <div className="w-full h-full bg-cover bg-center bg-no-repeat relative box-border flex items-center justify-center flex-col " style={{ backgroundImage: `url(${workSpace})` }}>
                    <div className="absolute inset-0 bg-[#0B1118] opacity-80"></div>
                    <div className="w-[90%] z-[2] flex items-center justify-center flex-col gap-[20px]">
                        <p className="text-[#7F8B99] text-[12px] uppercase tracking-[0.35em] max-[650px]:text-[10px]">Server Airdrop Active</p>
                        <p className="text-[40px] text-[#F7F3EA] max-[650px]:text-[25px] text-center">Register now to claim your airdrops. Offer ends soon.</p>
                        <button className="p-[10px] w-[200px] text-[#0B1118] bg-[#CFA85A] rounded-full font-medium hover:bg-[#B68F48] transition-colors">Claim Airdrops</button>
                    </div>
                </div>
            </motion.div>
            <div className='w-full flex items-center justify-center'>
                <div className='w-[60%] p-[40px] bg-[#111A23] border border-[#263342] rounded-[18px] shadow-lg flex flex-col items-center justify-center gap-3 max-[650px]:w-full '>
                    <p className="text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]">Overview</p>
                    <p className="text-[42px] text-[#F7F3EA] font-semibold max-[650px]:text-[30px]">Start a Good Plan</p>
                    <p className='text-[14px] text-[#9DB0C3] max-[650px]:text-center'>Think about what you want, make the best out of it by starting with us today. We are always available to make the right choice for you.</p>
                    <p className='text-[14px] text-[#9DB0C3] max-[650px]:text-center'>Our experts are focused on Bitcoin, Oil, and Agriculture markets with disciplined strategies and clear guidance.</p>
                </div>
            </div>
        </div>
    )
}

export default AirDropBanner
