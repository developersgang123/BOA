import { BsArrowLeftShort } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import { useMutation, useQueryClient } from 'react-query';
import { PaymentMethod, IErrorResponse } from "../../../../../interface";
import { withdrawBalance } from "../../../../../api/mutation";


const Balance = () => {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [amount, setAmount] = useState<string>('');
  const [walletAddress, setWalletAddress] = useState<string>('');
  
  const queryClient = useQueryClient();

  const paymentMethods: PaymentMethod[] = [
    { name: 'BITCOIN', img: '/bit.png', address: 'bc1q9h792w9e53tda85zzfr9qh8sdnu9q6zccptfj6' },
    { name: 'DOGECOIN', img: '/dogecoin.jpeg', address: 'DKPVGJDTtorF5k98eAZyvxnTgp87zCmWic' },
    { name: 'XRP', img: '/xrp.png', address: 'ru1q2W729V5xcZGwbAK2wD663EFjDr5bv' },
    { name: 'SOLANA', img: '/sol.jpeg', address: 'EQzDFKH34W8w1fjSGCwhJeDYwhsSBfCYR3JXCThv1ovu' }
  ];

  // Mutation for handling withdrawal
  const mutation = useMutation(
    (data: { amount: number; payment_channel: string; wallet_address: string }) =>
      withdrawBalance(data),
    {
      onSuccess: () => {
        toast.success('Withdrawal successful!');
        queryClient.invalidateQueries('transactionHistory');
        queryClient.invalidateQueries('getWithdrawalHistory');
        setAmount('');
        setWalletAddress('');
        navigate('/dashboard')
      },
      onError: (error: IErrorResponse) => {
        toast.error(error?.response?.data?.message, { style: { textAlign: 'center', width: '100%' } });
      },
    }
  );

  const handlePaymentMethodClick = (method: PaymentMethod) => {
    setSelectedMethod(method);
    toast.success(`${method.name} is selected`);
  };

  const handleProceedClick = () => {
    if (selectedMethod && amount && walletAddress) {
      const amountNumber = parseFloat(amount);
      if (isNaN(amountNumber) || amountNumber <= 0) {
        toast.error('Please enter a valid amount.');
        return;
      }
      
      mutation.mutate({
        amount: amountNumber,
        payment_channel: selectedMethod.name,
        wallet_address: walletAddress
      });
    } else {
      toast.error('Please select a payment method, enter an amount, and provide a wallet address.');
    }
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[1100px] px-6 py-8 flex flex-col gap-6">
        <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard/withdraw')}>
          <BsArrowLeftShort />
          <p>Withdraw</p>
        </span>
        <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Withdraw Balance</p>
        <div className="w-full md:w-[70%] rounded-[16px] flex flex-col bg-[#111A23] border border-[#263342] gap-6 p-6">
          <p className="w-full leading-normal text-[#9DB0C3]">
            Withdrawals take less than 24 hours to be authorized and completed.
          </p>
          <span className="w-full flex flex-col gap-2">
            <label className="text-sm text-[#9DB0C3]">Enter Amount to withdraw ($)</label>
            <input
              type="text"
              placeholder="Amount"
              className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={mutation.isLoading}
            />
          </span>
          <div className="w-full flex flex-col gap-3">
            <p className="text-sm text-[#9DB0C3]">Choose Payment Method</p>
            <div className="w-full flex flex-wrap gap-3">
              {paymentMethods.map((method) => (
                <span
                  key={method.name}
                  className={`max-[650px]:w-full w-[200px] h-[70px] flex items-center justify-between px-4 bg-[#0F1720] border border-[#263342] rounded-[12px] cursor-pointer transition-colors ${selectedMethod?.name === method.name ? 'border-[#1F6B5B]' : 'hover:border-[#3A4B60]'}`}
                  onClick={() => handlePaymentMethodClick(method)}
                >
                  <p className="text-[#F7F3EA]">{method.name}</p>
                  <input
                    type="checkbox"
                    checked={selectedMethod?.name === method.name}
                    readOnly
                  />
                </span>
              ))}
            </div>
          </div>
          <span className="w-full flex flex-col gap-2">
            <label className="text-sm text-[#9DB0C3]">Enter Wallet Address</label>
            <input
              type="text"
              placeholder="Wallet Address"
              className="w-full h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              disabled={mutation.isLoading}
            />
            <p className="w-full leading-normal text-[12px] text-[#7F8B99]">
              Please enter the correct wallet address to receive your funds.
            </p>
          </span>
          <div className="w-full">
            <button
              className="w-full h-[48px] text-[#0B1118] rounded-[999px] bg-[#CFA85A] hover:bg-[#B68F48] transition-colors"
              onClick={handleProceedClick}
              disabled={mutation.isLoading}
            >
              {mutation.isLoading ? 'Processing...' : 'Proceed to Payment'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Balance;
