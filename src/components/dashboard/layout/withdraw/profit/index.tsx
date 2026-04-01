import { BsArrowLeftShort } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const Profit = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[900px] px-6 py-8 flex flex-col gap-6">
        <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard/withdraw')}>
          <BsArrowLeftShort />
          <p>Withdraw</p>
        </span>
        <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Withdraw Profit</p>
        <div className="w-full rounded-[16px] bg-[#111A23] border border-[#263342] p-6 text-[#9DB0C3]">
          Profit withdrawals will be available when your investment cycle completes.
        </div>
      </div>
    </div>
  )
}

export default Profit
