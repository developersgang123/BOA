import SideBar from "./sidebar";
import Layout from "./layout";


const DashboardMain = () => {
    return (
        <div className="relative min-h-screen w-full bg-[#0B1118] text-white font-sans overflow-hidden">
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B1118] via-[#0B1118] to-[#0F2A24]" />
                <div className="absolute -top-32 -left-24 w-[340px] h-[340px] rounded-full bg-[#1F6B5B] opacity-25 blur-[90px]" />
                <div className="absolute bottom-[-140px] right-[-120px] w-[420px] h-[420px] rounded-full bg-[#C28F3C] opacity-20 blur-[100px]" />
            </div>
            <div className="relative z-10 w-full min-h-screen flex">
                <div className="w-[22%] max-[900px]:w-[26%] max-[650px]:hidden">
                    <div className="w-full h-[100vh] bg-[#0F1720] border-r border-[#263342] p-[18px]">
                        <SideBar />
                    </div>
                </div>
                <div className="w-[78%] max-[900px]:w-[74%] flex justify-center max-[650px]:w-full">
                    <Layout />
                </div>
            </div>
        </div>
    );
};

export default DashboardMain;
