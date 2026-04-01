import { RiDashboardFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { HiMiniUserGroup } from "react-icons/hi2";
import { BiLogOut } from "react-icons/bi";
import { FaLock } from "react-icons/fa";
import { FiSettings } from "react-icons/fi";

interface SideBarProps {
    setShowSidebar?: React.Dispatch<React.SetStateAction<boolean>>;
}

const SideBar: React.FC<SideBarProps> = ({ setShowSidebar }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('client/token');
        navigate('/');
        if (setShowSidebar) {
            setShowSidebar(false);
        }
    };

    const handleNavigation = (path: string) => {
        navigate(path);
        if (setShowSidebar) {
            setShowSidebar(false);
        }
    };

    return (
        <div className="w-full h-full">
            <div className="w-full flex flex-col gap-8">
                <img src="/quantum.png" alt="logo" className="w-[180px]" />
                <div className="w-full flex flex-col gap-8">
                    <div className="w-full flex flex-col items-center gap-4">
                        <p className="w-[90%] text-[11px] uppercase tracking-[0.3em] text-[#9DB0C3]">Member Account</p>
                        <span className="flex items-center gap-2 w-[90%] text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA] transition-colors" onClick={() => handleNavigation('/dashboard')}>
                            <RiDashboardFill />
                            <p>Dashboard</p>
                        </span>
                        <span className="flex items-center gap-2 w-[90%] text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA] transition-colors" onClick={() => handleNavigation('/dashboard/affiliate')}>
                            <HiMiniUserGroup />
                            <p>Affiliate</p>
                        </span>
                    </div>
                    <div className="w-full flex flex-col items-center gap-4">
                        <p className="w-[90%] text-[11px] uppercase tracking-[0.3em] text-[#9DB0C3]">Finance</p>
                        <span className="flex items-center gap-2 w-[90%] text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA] transition-colors" onClick={() => handleNavigation('/dashboard/deposit-history')}>
                            <RiDashboardFill />
                            <p>Deposits</p>
                        </span>
                        <span className="flex items-center gap-2 w-[90%] text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA] transition-colors" onClick={() => handleNavigation('/dashboard/deposit')}>
                            <HiMiniUserGroup />
                            <p>Our Packages</p>
                        </span>
                        <span className="flex items-center gap-2 w-[90%] text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA] transition-colors" onClick={() => handleNavigation('/dashboard/withdraw-history')}>
                            <HiMiniUserGroup />
                            <p>Withdrawals</p>
                        </span>
                    </div>
                    <div className="w-full flex flex-col items-center gap-4">
                        <p className="w-[90%] text-[11px] uppercase tracking-[0.3em] text-[#9DB0C3]">Settings</p>
                        <span className="flex items-center gap-2 w-[90%] text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA] transition-colors" onClick={() => handleNavigation('/dashboard/update-wallet')}>
                            <FiSettings />
                            <p>Withdrawal Gateway</p>
                        </span>
                        <span className="flex items-center gap-2 w-[90%] text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA] transition-colors" onClick={() => handleNavigation('/dashboard/update-password')}>
                            <FaLock />
                            <p>Password</p>
                        </span>
                        <span className="flex items-center gap-2 w-[90%] text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA] transition-colors" onClick={handleLogout}>
                            <BiLogOut />
                            <p>Log out</p>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SideBar
