import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMutation } from 'react-query';
import { userSignup } from "../../../api/mutation";
import toast from "react-hot-toast";
import { IErrorResponse } from "../../../interface";
import { FaEye, FaEyeSlash } from 'react-icons/fa';


const CreateAccount = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [referralCode, setReferralCode] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('')
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const ref = queryParams.get("ref");
        if (ref) {
            setReferralCode(ref);
        }
    }, [location.search]);

    const { mutate, isLoading } = useMutation(userSignup, {
        onSuccess: async () => {
            localStorage.setItem('verify_email', email);
            navigate('/verify');
        },
        onError: (err: IErrorResponse) => {
            console.log(err);

            toast.error(err?.response?.data?.message);
        }
    });

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const userData = {
            firstName,
            lastName,
            email,
            password,
            referralCode,
            phoneNumber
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
                <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div className="flex flex-col gap-6">
                        <img src="/quantum.png" alt="" className="w-[200px]" />
                        <div className="inline-flex items-center gap-2 text-[#F3E9D2] text-xs uppercase tracking-[0.3em]">
                            <span className="w-8 h-[1px] bg-[#F3E9D2]" />
                            New Member Onboarding
                        </div>
                        <h1 className="text-[#F7F3EA] text-4xl md:text-6xl leading-[1.05] font-semibold font-serif">
                            Join Bitcoin, Oil, and Agriculture plans built for focus.
                        </h1>
                        <p className="text-[#CAD3DF] text-base md:text-lg max-w-[520px]">
                            Create your account in minutes. Get access to structured plans with clear ranges and target returns.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-[#9DB0C3]">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#1F6B5B]" />
                                Secure onboarding
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#CFA85A]" />
                                Fast verification
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#4D5F78]" />
                                Live dashboard access
                            </span>
                        </div>
                        <div className="flex flex-col gap-2 text-xs text-[#7F8B99]">
                            <span>Step 1: Create your profile</span>
                            <span>Step 2: Verify your email</span>
                            <span>Step 3: Choose a plan and fund</span>
                        </div>
                    </div>

                    <div className="w-full bg-[#111A23] border border-[#263342] rounded-[20px] p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                        <div className="flex flex-col gap-2 mb-6">
                            <p className="text-[#F7F3EA] text-2xl font-semibold">Become a Member</p>
                            <p className="text-[#9DB0C3] text-sm">Complete the form to access the QuantumTrade platform.</p>
                        </div>

                        <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <span className="w-full flex flex-col gap-2">
                                    <label className="text-xs uppercase tracking-[0.15em] text-[#7F8B99]">First Name</label>
                                    <input
                                        type="text"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        placeholder="First Name"
                                        className="w-full h-[44px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-[14px] text-white placeholder:text-[#526173]"
                                        required
                                    />
                                </span>
                                <span className="w-full flex flex-col gap-2">
                                    <label className="text-xs uppercase tracking-[0.15em] text-[#7F8B99]">Last Name</label>
                                    <input
                                        type="text"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        placeholder="Last Name"
                                        className="w-full h-[44px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-[14px] text-white placeholder:text-[#526173]"
                                        required
                                    />
                                </span>
                            </div>

                            <span className="w-full flex flex-col gap-2">
                                <label className="text-xs uppercase tracking-[0.15em] text-[#7F8B99]">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email"
                                    className="w-full h-[44px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-[14px] text-white placeholder:text-[#526173]"
                                    required
                                />
                            </span>

                            <span className="w-full flex flex-col gap-2">
                                <label className="text-xs uppercase tracking-[0.15em] text-[#7F8B99]">Phone Number</label>
                                <input
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    placeholder="Phone Number"
                                    className="w-full h-[44px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-[14px] text-white placeholder:text-[#526173]"
                                    required
                                />
                            </span>

                            <span className="w-full flex flex-col gap-2 relative">
                                <label className="text-xs uppercase tracking-[0.15em] text-[#7F8B99]">Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Password"
                                    className="w-full h-[44px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-[14px] text-white placeholder:text-[#526173]"
                                />
                                <span
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-[38px] cursor-pointer text-[#7F8B99]"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </span>

                            <span className="w-full flex flex-col gap-2">
                                <label className="text-xs uppercase tracking-[0.15em] text-[#7F8B99]">Referral Code</label>
                                <input
                                    type="text"
                                    value={referralCode}
                                    onChange={(e) => setReferralCode(e.target.value)}
                                    placeholder="Optional"
                                    className="w-full h-[44px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-[14px] text-white placeholder:text-[#526173]"
                                />
                            </span>

                            <button
                                type="submit"
                                className="w-full h-[48px] bg-[#CFA85A] text-[#0B1118] rounded-[999px] font-medium tracking-wide hover:bg-[#B68F48] transition-colors"
                            >
                                {isLoading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </form>

                        <span className="w-full flex gap-1 items-center justify-center text-sm text-[#9DB0C3] mt-6">
                            <p>Already have an account?</p>
                            <p className="text-[#F7F3EA] cursor-pointer underline underline-offset-4" onClick={() => navigate('/login')}>Login</p>
                        </span>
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

export default CreateAccount;
