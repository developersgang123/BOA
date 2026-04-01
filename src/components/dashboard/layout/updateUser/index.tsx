import { BsArrowLeftShort } from "react-icons/bs"
import { useNavigate } from "react-router-dom";

const UpdateUserProfile = () => {
    const navigate = useNavigate();

    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-[900px] px-6 py-8 flex flex-col gap-6">
                <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <BsArrowLeftShort />
                    <p>Dashboard</p>
                </span>
                <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Update profile</p>
                <p className="w-full md:w-[80%] leading-normal text-[#9DB0C3]">
                    Ensure that your profile is up to date. Complete the necessary information and submit.
                </p>

                <form className="w-full md:w-[70%] rounded-[16px] flex flex-col bg-[#111A23] border border-[#263342] gap-6 p-6">
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Email</label>
                        <input
                            type="password"
                            className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            required
                        />
                    </span>
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Full name</label>
                        <input
                            type="password"
                            className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            required
                        />
                    </span>
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Create New Password</label>
                        <input
                            type="password"
                            className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            required
                        />
                    </span>
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Confirm New Password</label>
                        <input
                            type="password"
                            className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            required
                        />
                    </span>
                    <div className="w-full">
                        <button
                            type="submit"
                            className="w-full md:w-[70%] h-[48px] text-[#0B1118] rounded-[999px] bg-[#CFA85A] hover:bg-[#B68F48] transition-colors"
                        >
                            Update Password
                        </button>
                    </div>
                </form>
                <div></div>
            </div>
        </div>
    )
}

export default UpdateUserProfile
