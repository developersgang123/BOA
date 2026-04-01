import { BsArrowLeftShort } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const GateWay = () => {
    const navigate = useNavigate();

    const [bitcoinAddress, setBitcoinAddress] = useState('');
    const [ethereumAddress, setEthereumAddress] = useState('');
    const [usdtAddress, setUsdtAddress] = useState('');
    const [solAddress, setSolAddress] = useState('');

    useEffect(() => {
        const savedBitcoinAddress = localStorage.getItem('bitcoinAddress');
        const savedEthereumAddress = localStorage.getItem('ethereumAddress');
        const savedUsdtAddress = localStorage.getItem('usdtAddress');
        const savedSolAddress = localStorage.getItem('solAddress');

        if (savedBitcoinAddress) setBitcoinAddress(savedBitcoinAddress);
        if (savedEthereumAddress) setEthereumAddress(savedEthereumAddress);
        if (savedUsdtAddress) setUsdtAddress(savedUsdtAddress);
        if (savedSolAddress) setSolAddress(savedSolAddress);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.setItem('bitcoinAddress', bitcoinAddress);
        localStorage.setItem('ethereumAddress', ethereumAddress);
        localStorage.setItem('usdtAddress', usdtAddress);
        localStorage.setItem('solAddress', solAddress);

        toast.success('Wallet address saved successfully ');
    };

    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-[900px] px-6 py-8 flex flex-col gap-6">
                <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <BsArrowLeftShort />
                    <p>Dashboard</p>
                </span>
                <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Add Wallet Address</p>
                <p className="w-full md:w-[80%] leading-normal text-[#9DB0C3]">
                    Fill the form below to add your wallet addresses.
                </p>
                <form
                    className="w-full md:w-[70%] rounded-[16px] flex flex-col bg-[#111A23] border border-[#263342] gap-6 p-6"
                    onSubmit={handleSubmit}
                >
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Bitcoin Address</label>
                        <input
                            type="text"
                            className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            value={bitcoinAddress}
                            onChange={(e) => setBitcoinAddress(e.target.value)}
                            required
                        />
                        <p className="w-full leading-normal text-[12px] text-[#7F8B99]">
                            Enter your Bitcoin Address that will be used to withdraw your funds.
                        </p>
                    </span>
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Ethereum Address</label>
                        <input
                            type="text"
                            className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            value={ethereumAddress}
                            onChange={(e) => setEthereumAddress(e.target.value)}
                            required
                        />
                        <p className="w-full leading-normal text-[12px] text-[#7F8B99]">
                            Enter your Ethereum Address that will be used to withdraw your funds.
                        </p>
                    </span>
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">USDT Address</label>
                        <input
                            type="text"
                            className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            value={usdtAddress}
                            onChange={(e) => setUsdtAddress(e.target.value)}
                            required
                        />
                        <p className="w-full leading-normal text-[12px] text-[#7F8B99]">
                            Enter your USDT Address that will be used to withdraw your funds.
                        </p>
                    </span>
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Solana Address</label>
                        <input
                            type="text"
                            className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            value={solAddress}
                            onChange={(e) => setSolAddress(e.target.value)}
                            required
                        />
                        <p className="w-full leading-normal text-[12px] text-[#7F8B99]">
                            Enter your Solana Address that will be used to withdraw your funds.
                        </p>
                    </span>
                    <div className="w-full">
                        <button
                            type="submit"
                            className="w-full md:w-[70%] h-[48px] text-[#0B1118] rounded-[999px] bg-[#CFA85A] hover:bg-[#B68F48] transition-colors"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default GateWay;
