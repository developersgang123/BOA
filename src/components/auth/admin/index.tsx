const { VITE_TOKEN_ADMIN } = import.meta.env;
import { useState } from "react";
import toast from "react-hot-toast";
import { useMutation } from "react-query";
import { useNavigate } from "react-router-dom";


import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { adminLogin } from "../../../api/mutation";
import { IResponseData, IErrorResponse } from "../../../interface";
const AdminLoginPage = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const { mutate, isLoading } = useMutation(adminLogin, {
        onSuccess: async (data: IResponseData) => {
            toast.success(data?.data?.message);
            navigate('/admin-dashboard');
            localStorage.setItem(VITE_TOKEN_ADMIN, data?.data?.token);
        },
        onError: (err: IErrorResponse) => {
            toast.error(err.response?.data?.message || "Login failed");
        }
    });

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const userData = {
            email,
            password,
        };
        mutate(userData);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#0B0F14] px-4 py-10">
            <div className="absolute inset-0 bg-[radial-gradient(35%_35%_at_15%_10%,rgba(245,158,11,0.18),transparent_60%),radial-gradient(40%_40%_at_90%_15%,rgba(34,197,94,0.16),transparent_60%),radial-gradient(45%_45%_at_50%_100%,rgba(14,165,233,0.14),transparent_60%)]" />
            <div className="relative z-10 w-full max-w-[980px] grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-6">
                <div className="rounded-[24px] border border-[#1F2A37] bg-[#0E141B] p-8 md:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center gap-3">
                        <img src="/quantum.png" alt="QuantumTrade" className="h-10 w-auto" />
                        <span className="text-xs uppercase tracking-[0.4em] text-[#AAB4C2]">Admin Access</span>
                    </div>
                    <h2 className="mt-8 text-3xl md:text-4xl font-serif text-[#F7F3EA] leading-tight">
                        Securely manage the trading floor.
                    </h2>
                    <p className="mt-4 text-sm md:text-base text-[#9AA4B2]">
                        Review deposits, resolve disputes, and keep operations smooth with verified admin access.
                    </p>
                    <div className="mt-10 grid grid-cols-2 gap-3 text-xs text-[#AAB4C2]">
                        <span className="rounded-[999px] border border-[#223142] px-3 py-2 text-center">Real-time approvals</span>
                        <span className="rounded-[999px] border border-[#223142] px-3 py-2 text-center">Audit-ready logs</span>
                        <span className="rounded-[999px] border border-[#223142] px-3 py-2 text-center">Instant alerts</span>
                        <span className="rounded-[999px] border border-[#223142] px-3 py-2 text-center">Role-based access</span>
                    </div>
                </div>

                <div className="rounded-[24px] border border-[#243142] bg-[#0F1720] p-8 md:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.4em] text-[#9DB0C3]">Sign In</p>
                            <h3 className="mt-2 text-2xl font-serif text-[#F7F3EA]">Welcome back</h3>
                        </div>
                        <div className="h-10 w-10 rounded-full border border-[#223142] bg-[#0B1118]" />
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-[#9DB0C3]">Email</label>
                            <input
                                type="email"
                                placeholder="admin@quantumtrade.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="h-[52px] w-full rounded-[12px] border border-[#223142] bg-[#0B1118] px-4 text-[#F7F3EA] placeholder:text-[#4A5665] outline-none focus:border-[#CFA85A]"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-2 relative">
                            <label className="text-sm text-[#9DB0C3]">Password</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="h-[52px] w-full rounded-[12px] border border-[#223142] bg-[#0B1118] px-4 pr-12 text-[#F7F3EA] placeholder:text-[#4A5665] outline-none focus:border-[#CFA85A]"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-[44px] text-[#9DB0C3] hover:text-[#F7F3EA]"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="h-[52px] w-full rounded-[999px] bg-[#CFA85A] text-[#0B1118] font-semibold shadow-[0_12px_30px_rgba(207,168,90,0.35)] hover:bg-[#B68F48] disabled:opacity-70"
                        >
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>
                    <div className="mt-6 text-center">
                        <p
                            className="text-xs text-[#9DB0C3] cursor-pointer hover:text-[#F7F3EA]"
                            onClick={() => navigate('/admin-forgot-password')}
                        >
                            Forgot Password
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLoginPage;
