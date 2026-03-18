
const ForYou = () => {
  return (
    <div className='w-[100%] flex items-center justify-center mt-[60px] bg-[#0B1118]'>
        <div className='w-[90%] flex h-[320px] max-[650px]:flex-col max-[650px]:h-auto'>
            <div className="w-[50%] flex items-center justify-center flex-col gap-[20px] max-[650px]:w-[100%]">
                <p className="w-[100%] text-[46px] font-semibold text-[#F7F3EA] max-[650px]:text-[30px]">Let Us Work For You.</p>
                <p className="w-full text-[14px] text-[#9DB0C3]">
                    We help individuals, businesses and institutions build, preserve and manage wealth with clear, focused strategies.
                </p>
                <span className="w-full">
                    <button className="bg-[#CFA85A] text-[#0B1118] px-[22px] py-[12px] rounded-full font-medium hover:bg-[#B68F48] transition-colors max-[650px]:w-[200px] max-[650px]:h-[40px] max-[650px]:p-0 max-[650px]:text-[14px]">
                        Create Your account
                    </button>
                </span>
            </div>
            <div className="w-[50%] max-[650px]:w-[100%] max-[650px]:mt-[30px]">
                <img src="/tour.jpg" alt="" className="rounded-[16px] border border-[#263342]" />
            </div>
        </div>
    </div>
  )
}

export default ForYou
