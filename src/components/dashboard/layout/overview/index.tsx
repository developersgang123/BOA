import { useNavigate } from "react-router-dom";
import TickerTap from "./Ticker-Tape"
import { IoCloudDownloadOutline, IoCloudUploadOutline } from "react-icons/io5";
import TradingViewWidget from "./TrandingViewWiddget";
import { useQuery } from "react-query";
import { getUser } from "../../../../api/query";
import { useState } from "react";
const { VITE_TOKEN_CLIENT } = import.meta.env;

const Overview = () => {
    const navigate = useNavigate()
    const [copied, setCopied] = useState(false)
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
    const total_balance = data?.data?.data?.total_balance || 0;
    const withdrawable_balance = data?.data?.data?.withdrawable_balance || 0;
    const total_invest = data?.data?.data?.total_invest || 0;
    const total_withdrawal = data?.data?.data?.total_withdrawal || 0

    const referral_code = data?.data?.data?.referral_code

    const referralLink = `https://QuantumTrade.com/signup?ref=${referral_code}`;

    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralLink).then(() => {
            setCopied(true);  // Show feedback after copying
            setTimeout(() => setCopied(false), 3000);  // Reset after 3 seconds
        }).catch(err => {
            console.error("Failed to copy text: ", err);
        });
    };
    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-[1200px] px-6 py-8 flex flex-col gap-6">
                <div className="mt-2 w-full">
                    <TickerTap />
                </div>

                <div className="w-full flex flex-wrap items-center gap-6">
                    <div className="flex-1 min-w-[240px]">
                        <p className="text-xs uppercase tracking-[0.3em] text-[#9DB0C3]">Dashboard</p>
                        <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA] mt-2">
                            Welcome {firstName}!
                        </p>
                        <p className="text-[#9DB0C3] mt-2">What would you like to do today?</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/dashboard/deposit')}
                            className="h-[44px] px-4 border border-[#263342] text-[13px] rounded-[999px] flex items-center gap-2 text-[#F3E9D2] hover:border-[#CFA85A] hover:text-[#CFA85A] transition-colors"
                        >
                            Deposit <IoCloudDownloadOutline />
                        </button>
                        <button
                            onClick={() => navigate('withdraw')}
                            className="h-[44px] px-4 bg-[#CFA85A] text-[#0B1118] rounded-[999px] text-[13px] flex items-center gap-2 hover:bg-[#B68F48] transition-colors"
                        >
                            Withdraw <IoCloudUploadOutline />
                        </button>
                    </div>
                </div>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#111A23] border border-[#263342] rounded-[16px] p-5">
                        <p className="text-sm text-[#9DB0C3]">Account Balance</p>
                        <p className="text-2xl md:text-3xl font-semibold text-[#F7F3EA] mt-2">${withdrawable_balance}</p>
                    </div>
                    <div className="bg-[#111A23] border border-[#263342] rounded-[16px] p-5">
                        <p className="text-sm text-[#9DB0C3]">Total Deposit</p>
                        <p className="text-2xl md:text-3xl font-semibold text-[#F7F3EA] mt-2">${total_invest}</p>
                    </div>
                    <div className="bg-[#111A23] border border-[#263342] rounded-[16px] p-5">
                        <p className="text-sm text-[#9DB0C3]">Total Withdrawals</p>
                        <p className="text-2xl md:text-3xl font-semibold text-[#F7F3EA] mt-2">${total_withdrawal}</p>
                    </div>
                    <div className="bg-[#111A23] border border-[#263342] rounded-[16px] p-5">
                        <p className="text-sm text-[#9DB0C3]">Accumulated Interest</p>
                        <p className="text-2xl md:text-3xl font-semibold text-[#F7F3EA] mt-2">${total_balance}</p>
                    </div>
                </div>

                <div className="w-full flex flex-col gap-4 bg-[#111A23] border border-[#263342] rounded-[16px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                    <span>
                        <p className="text-lg font-medium text-[#F7F3EA]">Market Price</p>
                        <p className="text-sm text-[#9DB0C3]">Live market prices as seen on TradingView</p>
                    </span>
                    <TradingViewWidget width="100%" />
                </div>

                <div className="w-full flex flex-col gap-3 bg-[#0F1720] border border-[#263342] rounded-[16px] p-6">
                    <p className="text-lg text-[#F7F3EA] font-medium">
                        Invite members to QuantumTrade and earn more
                    </p>
                    <p className="text-[#9DB0C3] text-sm">
                        Your unique link can be used to invite new members. Click below to copy.
                    </p>
                    <div className="w-full flex flex-col gap-2">
                        <p className="text-xs uppercase tracking-[0.2em] text-[#7F8B99]">Affiliate Link</p>
                        <span className="w-full h-[50px] border border-[#263342] rounded-[10px] flex items-center px-3 text-[#CAD3DF] bg-[#0B1118]">
                            <p className="truncate">{referralLink}</p>
                        </span>
                    </div>
                    <button
                        onClick={copyToClipboard}
                        className="w-full sm:w-[240px] bg-[#1F6B5B] h-[44px] text-white rounded-[999px] hover:bg-[#1A5B4E] transition-colors"
                    >
                        {copied ? "Copied!" : "Copy your affiliate link"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Overview 
