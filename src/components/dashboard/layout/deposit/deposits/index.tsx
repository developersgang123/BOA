import { BsArrowLeftShort } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const Deposits = () => {
    const navigate = useNavigate()

    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-[1100px] px-6 py-8 flex flex-col gap-6">
                <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard')} >
                    <BsArrowLeftShort />
                    <p>Dashboard</p>
                </span>
                <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Financial Service</p>
                <p className="w-full md:w-[70%] leading-normal text-[#9DB0C3]">
                    We offer investments to QuantumTrade members in various financial services. Select a service that interests you to start your investment.
                    Kindly note that the accrued interest on each service differs.
                </p>
                <div className="w-full md:w-[60%] rounded-[16px] flex flex-col bg-[#111A23] border border-[#263342] justify-center gap-4 p-6">
                    <button className="w-full md:w-[220px] h-[48px] bg-[#1F6B5B] rounded-[999px] text-white hover:bg-[#1A5B4E] transition-colors" onClick={() => navigate('/dashboard/bitcoin')}>
                        Bitcoin Plans
                    </button>
                    <button className="w-full md:w-[220px] h-[48px] bg-[#1F6B5B] rounded-[999px] text-white hover:bg-[#1A5B4E] transition-colors" onClick={() => navigate('/dashboard/oil')}>
                        Oil Plans
                    </button>
                    <button className="w-full md:w-[220px] h-[48px] bg-[#1F6B5B] rounded-[999px] text-white hover:bg-[#1A5B4E] transition-colors" onClick={() => navigate('/dashboard/agriculture')}>
                        Agriculture Plans
                    </button>
                </div>
            </div>
            {/* <Outlet /> */}
        </div>
    )
}

export default Deposits
