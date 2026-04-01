import DashLeftMain from "./DashboardLeft";
import Layout from "./layout";

const AdminDashboard = () => {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-[#0B0F14] text-[#E2E8F0]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_40%_at_15%_10%,rgba(14,165,233,0.18),transparent_60%),radial-gradient(45%_45%_at_85%_0%,rgba(99,102,241,0.18),transparent_60%),radial-gradient(45%_45%_at_50%_100%,rgba(34,197,94,0.14),transparent_65%)]" />
            <div className="relative z-10 mx-auto flex w-full max-w-[1600px] gap-6 px-4 py-6 lg:px-8">
                <aside className="hidden lg:flex w-[270px] shrink-0">
                    <div className="flex h-[calc(100vh-48px)] w-full flex-col rounded-[24px] border border-[#1E293B] bg-[#0F172A]/90 p-4 shadow-[0_30px_80px_rgba(2,6,23,0.6)] backdrop-blur">
                        <DashLeftMain />
                    </div>
                </aside>
                <main className="flex-1">
                    <div className="h-[calc(100vh-48px)] w-full rounded-[28px] border border-white/60 bg-[#F8FAFC] text-[#0F172A] shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
                        <Layout />
                    </div>
                </main>
            </div>
        </div>
    );
}

export default AdminDashboard
