import { BsArrowLeftShort } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const Withdraw = () => {
    const navigate = useNavigate()

    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-[1100px] px-6 py-8 flex flex-col gap-6">
                <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard')} >
                    <BsArrowLeftShort />
                    <p>Dashboard</p>
                </span>
                <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Withdraw</p>
                <p className="w-full md:w-[70%] leading-normal text-[#9DB0C3]">
                  You can withdraw your balance anytime, but profit withdrawals require the investment cycle to complete.
                </p>
                <div className="w-full md:w-[60%] rounded-[16px] flex flex-col bg-[#111A23] border border-[#263342] justify-center gap-4 p-6">
                    <button
                        className="w-full md:w-[200px] h-[48px] bg-[#1F6B5B] rounded-[999px] text-white hover:bg-[#1A5B4E] transition-colors"
                        onClick={() => navigate('/dashboard/withdraw-profit')}
                    >
                        Profit
                    </button>
                    <button
                        className="w-full md:w-[220px] h-[48px] bg-[#CFA85A] rounded-[999px] text-[#0B1118] hover:bg-[#B68F48] transition-colors"
                        onClick={() => navigate('/dashboard/withdraw-balance')}
                    >
                        Balance
                    </button>
                </div>
            </div>
            {/* <Outlet /> */}
        </div>
    )
}

export default Withdraw
