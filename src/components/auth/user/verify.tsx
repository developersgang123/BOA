import { useState } from "react";
import { useMutation } from "react-query";
import { useNavigate } from "react-router-dom";
import { verifyUser } from "../../../api/mutation";
import { IErrorResponse } from "../../../interface";
import toast from "react-hot-toast";

const Verify = () => {
    const navigate = useNavigate();
    // State variable for verification code input
    const [verificationCode, setVerificationCode] = useState('');

    // React-query mutation hook
    const { mutate, isLoading } = useMutation(verifyUser, {
        onSuccess: async () => {
            toast.success('Account verified successfully!');
            navigate('/login');
        },
        onError: (err: IErrorResponse) => {
            toast.error(err.response?.data?.message || 'Verification failed');
        }
    });

    const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const code = e.target.value;
        setVerificationCode(code);
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const email = localStorage.getItem('verify_email');
        if (!email) {
            toast.error('Email not found. Please sign up again.');
            return;
        }
        const verificationCodeNumber = Number(verificationCode);
        if (Number.isNaN(verificationCodeNumber)) {
            toast.error('Please enter a valid verification code.');
            return;
        }
        const userData = {
            email,
            verifyCode: verificationCodeNumber
        };
        mutate(userData);
    };

    return (
        <div className="relative w-full min-h-screen bg-[#0B1118] text-white overflow-hidden font-sans">
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B1118] via-[#0B1118] to-[#0F2A24]" />
                <div className="absolute -top-24 -left-24 w-[320px] h-[320px] rounded-full bg-[#1F6B5B] opacity-30 blur-[70px]" />
                <div className="absolute bottom-[-120px] right-[-120px] w-[380px] h-[380px] rounded-full bg-[#C28F3C] opacity-25 blur-[80px]" />
            </div>

            <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-[1050px] grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div className="flex flex-col gap-6">
                        <img src="/quantum.png" alt="" className="w-[200px]" />
                        <div className="inline-flex items-center gap-2 text-[#F3E9D2] text-xs uppercase tracking-[0.3em]">
                            <span className="w-8 h-[1px] bg-[#F3E9D2]" />
                            Email Verification
                        </div>
                        <h1 className="text-[#F7F3EA] text-4xl md:text-6xl leading-[1.05] font-semibold font-serif">
                            Verify your account to continue.
                        </h1>
                        <p className="text-[#CAD3DF] text-base md:text-lg max-w-[520px]">
                            Check your email for a verification code and enter it below to activate your account.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-[#9DB0C3]">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#1F6B5B]" />
                                Secure activation
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#CFA85A]" />
                                Immediate access
                            </span>
                        </div>
                    </div>

                    <div className="w-full bg-[#111A23] border border-[#263342] rounded-[20px] p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                        <div className="flex flex-col gap-2 mb-6">
                            <p className="text-[#F7F3EA] text-2xl font-semibold">Verify Your Account</p>
                            <p className="text-[#9DB0C3] text-sm">Enter the verification code sent to your email.</p>
                        </div>
                        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
                            <span className="w-full flex flex-col gap-2">
                                <label className="text-xs uppercase tracking-[0.15em] text-[#7F8B99]">Verification Code</label>
                                <input
                                    type="text"
                                    placeholder="Verification code"
                                    value={verificationCode}
                                    onChange={handleCodeChange}
                                    className="w-full h-[44px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-[14px] text-white placeholder:text-[#526173]"
                                    required
                                />
                            </span>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-[48px] bg-[#CFA85A] text-[#0B1118] rounded-[999px] font-medium tracking-wide hover:bg-[#B68F48] transition-colors"
                            >
                                {isLoading ? 'Verifying...' : 'Verify'}
                            </button>
                        </form>
                        <div className="mt-6 text-center text-sm text-[#9DB0C3]">
                            <p>
                                Don't have an account?{" "}
                                <span className="text-[#F7F3EA] cursor-pointer underline underline-offset-4" onClick={() => navigate('/signup')}>
                                    Create Account
                                </span>
                            </p>
                            <p className="mt-2">
                                Forgot Password?{" "}
                                <span className="text-[#F7F3EA] cursor-pointer underline underline-offset-4" onClick={() => navigate('/forgot-password')}>
                                    Reset here
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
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
    );
};

export default Verify;
