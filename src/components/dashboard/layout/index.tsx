import { useEffect, useState } from "react"
import { HiMenuAlt2 } from "react-icons/hi"
import { ImUser } from "react-icons/im"
import { Outlet } from "react-router-dom"
import { getUser } from "../../../api/query"
import { useQuery } from "react-query"
import SideBar from "../sidebar"
import { FaTimes } from "react-icons/fa"
const { VITE_TOKEN_CLIENT } = import.meta.env;

const Layout = () => {
    const [showSideBar, setShowSidebar] = useState<boolean>(false)
    const handleResize = () => {
        if (window.innerWidth >= 768) {
            setShowSidebar(false); 
        }
    };

    useEffect(() => {
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize); 
        };
    }, []);

    const {
        data
    } = useQuery(["getUser"], getUser, {
        enabled: !!localStorage.getItem(VITE_TOKEN_CLIENT),
        onSuccess: () => {
        },
        onError: () => {

        },
    });
    const firstName = data?.data?.data?.first_name
    return (
        <div className="w-full min-h-screen text-white overflow-hidden">
            <div className="w-full border-b border-[#263342] bg-[#111A23]/80 backdrop-blur-sm px-6 py-4 flex items-center justify-between sticky top-0 z-20">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="h-10 w-10 rounded-full border border-[#263342] bg-[#0F1720] text-[#F7F3EA] flex items-center justify-center min-[650px]:hidden"
                        onClick={() => setShowSidebar(!showSideBar)}
                    >
                        <HiMenuAlt2 className="text-[22px]" />
                    </button>
                </div>

                {showSideBar && (
                    <div className="absolute flex top-0 left-0 bg-[#0B1118]/70 h-[100vh] w-[100%] overflow-hidden z-[100] min-[768px]:hidden">
                        <div className="w-[80%] mb-[10px] h-full bg-[#0F1720] border-r border-[#263342] p-[18px]">
                            <SideBar setShowSidebar={setShowSidebar} />
                        </div>
                        <div className="p-[10px] h-full w-[20%] flex justify-end" onClick={() => setShowSidebar(!showSideBar)}>
                            <FaTimes className="text-[20px]" />
                        </div>
                    </div>
                )}

                <span className="flex items-center gap-3">
                    <span className="h-10 w-10 rounded-full bg-[#1F6B5B]/30 border border-[#1F6B5B]/60 flex items-center justify-center">
                        <ImUser className="text-[18px] text-[#F3E9D2]" />
                    </span>
                    <span className="flex flex-col">
                        <p className="text-xs text-[#9DB0C3]">Welcome back</p>
                        <p className="text-[16px] text-[#F7F3EA]">{firstName}</p>
                    </span>
                </span>
            </div>
            <div className="w-full h-full overflow-hidden">
                <Outlet />
            </div>

            <style>
                {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap');

          .font-serif {
            font-family: 'Playfair Display', serif;
          }

          .font-sans {
            font-family: 'Space Grotesk', sans-serif;
          }
        `}
            </style>
        </div>
    )
}

export default Layout;
