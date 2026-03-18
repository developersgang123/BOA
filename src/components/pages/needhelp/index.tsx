import { motion } from 'framer-motion'
import bgImage from '../../../assets/bgimage.jpg'

const NeedHelp = () => {
    return (
        <div className="w-full flex items-center justify-center mt-[60px] bg-cover bg-center relative bg-no-repeat" style={{ backgroundImage: `url(${bgImage})` }}>
            <div className="absolute inset-0 bg-[#0B1118] opacity-80"></div>
            <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="w-[95%] relative z-10 flex justify-center"
            >
                <div
                    className="w-[700px] max-[650px]:w-[100%] bg-[#111A23] border border-[#263342] p-[24px] rounded-[18px] flex flex-col gap-[12px]"
                >
                    <p className='text-[42px] text-[#F7F3EA] font-semibold max-[650px]:text-[32px]'>Need help?</p>
                    <span className='w-[120px] h-[3px] bg-[#CFA85A] flex'></span>
                    <p className='text-[16px] text-[#9DB0C3]'>Don&apos;t hesitate to contact us. We respond quickly and clearly.</p>
                    <button className="p-[10px] w-[200px] text-[#0B1118] bg-[#CFA85A] rounded-full font-medium hover:bg-[#B68F48] transition-colors">
                        Contact us
                    </button>
                </div>
            </motion.div>
        </div>
    )
}

export default NeedHelp
